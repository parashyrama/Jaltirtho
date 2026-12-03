"""Local SQLite storage. Requests and responses use UTF-8 JSON over stdio."""

import argparse
from contextlib import closing
import json
from pathlib import Path
import sqlite3
import sys

TABLE_DEFINITIONS = (
    """CREATE TABLE IF NOT EXISTS cases (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        reference TEXT NOT NULL COLLATE NOCASE UNIQUE,
        title TEXT NOT NULL,
        draft TEXT NOT NULL
    )""",
)


def ensure_schema(db):
    for statement in TABLE_DEFINITIONS:
        db.execute(statement)


def handle(db, action, payload):
    if action == "search":
        query = payload["query"].strip()
        rows = db.execute(
            """SELECT id, reference, title FROM cases
               WHERE instr(lower(reference), lower(?)) OR instr(lower(title), lower(?))
               ORDER BY (reference = ? COLLATE NOCASE) DESC, id DESC LIMIT 30""",
            (query, query, query),
        )
        return 200, {"cases": [dict(row) for row in rows]}
    if action == "load":
        row = db.execute("SELECT draft FROM cases WHERE id = ?", (payload["id"],)).fetchone()
        return (200, {"draft": json.loads(row["draft"])}) if row else (404, {"error": "Case not found."})

    draft = payload.get("draft")
    fields = draft.get("fields") if isinstance(draft, dict) else None
    if not isinstance(fields, dict) or draft.get("version") != 1:
        return 400, {"error": "Invalid draft."}
    reference, title = fields.get("reference"), fields.get("title")
    if not all(isinstance(value, str) and value.strip() for value in (reference, title)):
        return 400, {"error": "Enter a case reference and title before saving."}
    fields["reference"] = reference.strip()
    values = (fields["reference"], title.strip(), json.dumps(draft, ensure_ascii=False))
    case_id = payload.get("id")
    try:
        if case_id is None:
            case_id = db.execute("INSERT INTO cases(reference, title, draft) VALUES (?, ?, ?)", values).lastrowid
        elif not db.execute(
            "UPDATE cases SET reference = ?, title = ?, draft = ? WHERE id = ?", (*values, case_id)
        ).rowcount:
            return 404, {"error": "Case not found."}
    except sqlite3.IntegrityError:
        return 409, {"error": "That case reference already exists. Find and open the saved case before updating it."}
    return 200, {"id": case_id}


def main():
    parser = argparse.ArgumentParser(description="Initialize or access the local JALATIRTHA database.")
    parser.add_argument("action", nargs="?", default="init", choices=("init", "search", "load", "save"))
    action = parser.parse_args().action
    path = Path(__file__).resolve().with_name("cases.sqlite3")
    payload = None if action == "init" else json.load(sys.stdin)
    with closing(sqlite3.connect(path)) as db, db:
        db.row_factory = sqlite3.Row
        db.execute("BEGIN IMMEDIATE")
        ensure_schema(db)
        if action == "init":
            status, result = 200, {"message": "Local database is ready."}
        else:
            status, result = handle(db, action, payload)
    print(json.dumps({"status": status, "result": result}))


if __name__ == "__main__":
    main()
