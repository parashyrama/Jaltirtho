# জলতীর্থ | JALATIRTHA

Case Officer : Parashyrama

## Open the editor

Keep `index.html`, `style.css`, and `app.js` in the same folder. Open `index.html` directly in a browser with JavaScript enabled. The editor runs locally with no installation, build step, server, or internet connection.

## Translate the report into Bangla

On Windows, double-click `server.bat` to start the server and open the editor in your default browser. Leave the server window open while translating. If JALATIRTHA is already running, the launcher opens the editor using that server. You can also run `node server.cjs` from the project folder with Node.js 20 or later and open [the local editor](http://127.0.0.1:8765/). The server reads the VNAI Pro credential from `OPEN_AI_API` in the environment or in `.env.txt`. Keep the key file private. The server listens on loopback and serves only the editor assets.

- Use **বাংলা শিরোনাম** to switch report headings, field labels, and fixed report text between English and Bangla. This also controls labels in PDF and text exports.
- Use **বাংলায় অনুবাদ** beside a populated field in the preview to translate it. Highlight a sentence or paragraph within that field first to translate only the selection. Otherwise the button translates the whole field.
- Each translation request sends the chosen text to VNAI Pro and may count against your quota. The translation replaces the chosen text in your draft, so review it before sharing. Export the draft as JSON to save your translated text.

## Prepare and share a report

1. Review the generated case reference and local dates. Edit them as needed, and complete the required identification fields and purpose. Use the section links to move through the report.
2. Add an activity for each timeline entry. Record relevant authorized decisions there and place proposed actions in the recommendations section.
3. Review the declaration of responsibility and add any corrections or objections. Review the live preview and remove unnecessary personal information before sharing.
4. Select **Export draft** to save a JSON file, even if the report is incomplete. Use **Import draft** to restore a Jalatirtha JSON file. **Reset** starts a fresh case after confirmation.
5. Select **Print / Save PDF** to open the browser print dialog. Choose A4 and Save as PDF. Turn off browser headers and footers if they appear in the preview.
6. Select **Email report** to copy the subject and body or download both in a UTF-8 TXT file. If automatic copying is unavailable, the copy button selects the text so you can copy it manually. Paste the text into Proton Mail yourself or attach the PDF.

Fields with sample values offer **Use example**. **Load all examples** fills the report and adds a draft-preparation entry in one click on a fresh draft. It preserves the current case reference and asks before replacing existing edits. Check the sample dates and activity timestamp before using the report. The information date in the example refers to the 1946 judgment.

Use **Open in Google Docs** in the live preview to copy the report and open a blank Google Doc in a new tab. Paste the report there when ready. If the browser blocks clipboard access or the new tab, use the manual copy field or the link shown in the preview.

## Handling and limitations

- The editor does not automatically persist drafts or transmit reports. Exported files and copied text are handled by your browser and operating system.
- Evidence fields record document references and descriptions. Keep original evidence separately and share it through the appropriate authorized channel.
- PDF layout and Bangla glyph rendering depend on the browser, print settings, and installed fonts. A date and time entered in the timeline is a local wall-clock value. Include a timezone in the activity notes when needed.
- Case status describes case progress. Every generated report indicates pending presidential approval and reserves blank decision and signature fields. Review, approval, and signing take place independently outside the editor. The application has no authentication or digital signature verification.
- Tor Browser requires JavaScript and access to the three local files. Clipboard and download behavior may depend on its security settings.

## Verification

The application was tested in Chrome from a local file URL with fictional data. Checks covered required fields, reference editing, activity editing and removal, safe literal text rendering, live preview, email output, TXT and JSON payloads, draft import and rejection, reset, and layout at a 390 px viewport. Clipboard success and manual selection were exercised with simulated clipboard availability. Chrome generated a six-page A4 PDF, and the first and final pages were inspected for bilingual text and signature layout. The installed Tor Browser timed out during the headless smoke test, so Tor Browser compatibility remains unverified.
