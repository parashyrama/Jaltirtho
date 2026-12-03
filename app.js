'use strict';

const sections = [
  ['Case Identification', [
    ['reference', 'Case reference number', 'text', true],
    ['title', 'Case title', 'text', true],
    ['category', 'Case category', 'text', true],
    ['created', 'Creation date', 'date', true],
    ['reported', 'Reporting date', 'date', true],
    ['sadhak', 'Sadhak name or authorized identifier', 'text', true],
    ['status', 'Case status', ['Open', 'In progress', 'Under review', 'Closed'], true],
  ]],
  ['Purpose and Background', [
    ['purpose', 'Purpose of the case', 'long', true],
    ['background', 'Background and context'],
    ['problem', 'Problem statement'],
    ['expectedOutcome', 'Expected outcome'],
  ]],
  ['Information', [
    ['information', 'Collected information'], ['sources', 'Information sources'],
    ['informationDate', 'Date of information', 'date'],
    ['reliability', 'Source reliability'], ['verification', 'Verification status'],
    ['facts', 'Established facts'], ['claims', 'Unverified claims'],
  ]],
  ['Evidence', [
    ['documents', 'Supporting documents'], ['references', 'Evidence references'],
    ['evidence', 'Description of evidence'], ['verificationNotes', 'Verification notes'],
  ]],
  ['Observation and Analysis', [
    ['observations', 'Direct observations'], ['analysis', 'Analysis'], ['findings', 'Findings'],
    ['alternatives', 'Alternative explanations'], ['uncertainties', 'Uncertainties'],
    ['consequences', 'Potential consequences'], ['impact', 'Impact on people’s safety, dignity, and rights'],
  ]],
  ['Recommendations and Decisions', [
    ['recommendations', 'Sadhak’s recommendations'], ['actions', 'Proposed lawful actions'],
    ['justification', 'Justification'], ['expectedResults', 'Expected results'],
    ['authorization', 'Required authorization'],
  ], 'Proposals only. Record references to existing authorized decisions in the activity history.'],
  ['Activity History', null],
  ['Conclusion', [
    ['assessment', 'Final assessment'], ['actualOutcome', 'Actual outcome'],
    ['unresolved', 'Unresolved issues'], ['review', 'Further review required'], ['closing', 'Closing remarks'],
  ]],
  ['Declaration of Responsibility', [['corrections', 'Corrections and objections']],
    'I accept responsibility for the accuracy of my statements and for my own documented activities in this report.'],
  ['Presidential Approval', null, 'Pending independent review and signature.'],
];
const activityFields = [
  ['when', 'Date and time', 'datetime-local'], ['description', 'Activity description'],
  ['responsible', 'Responsible person', 'text'], ['decision', 'Relevant authorized decision'],
  ['progress', 'Progress'], ['outcome', 'Outcome'], ['notes', 'Additional observations'],
];
const approvalFields = ['President’s name', 'Decision', 'Approval or rejection', 'Decision justification',
  'Conditions of approval', 'Date', 'President’s signature'];
const examples = {
  title: 'Financial Infrastructure Handle',
  category: 'Land rights, displacement, and development finance',
  created: '2026-11-30', reported: '2026-11-30',
  sadhak: 'Parashurama', status: 'Under review',
  purpose: 'Create a case file to document allegations of forced displacement and ethnic cleansing in Jaltirtho, examine the role of capital and financial infrastructure, and inform lawful accountability measures.',
  background: [
    'The account submitted for review describes the historic Bhawal Raj estate as extending from the Buriganga River to Bhawal. Maps, cadastral surveys, and land records are needed to establish its boundaries.',
    'The colonial-era Bhawal litigation concerned the identity of Ramendra Narayan Roy and his claim to a share of the estate. The Privy Council dismissed the appeal in Bibhabati Devi v. Ramendra Narayan Roy in 1946. The account alleges that British expansion shaped the use of legal proceedings and psychological pressure and led to forced exile. Those claims require separate corroboration.',
    'Residents are reported to face continued displacement from lands associated with the former estate. The case will examine whether Bashundhara real-estate activity and its financing contributed to land loss or displacement, and whether any links to earlier patterns of dispossession can be established through land records, project and financing documents, and resident testimony.',
  ].join('\n\n'),
  problem: 'Communities on lands associated with the former Bhawal Raj estate report continuing oppression, suppression of their voices, loss of land, and forced displacement. Allegations of ethnic cleansing require independent investigation. The case will examine whether existing financing and investment practices contribute to these harms and identify where financial arrangements should be reformed or new ones created. The goal is to stop ongoing harm, protect residents’ rights, and support affected communities in restoring their dignity and control over decisions about their lives and land.',
  expectedOutcome: 'An independently reviewed case file establishes which communities are affected, documents the harms that can be verified, and assesses the role of financing and development decisions. The case produces a plan shaped with affected residents to prevent further displacement, pursue remedies for documented harm, and reform or create financial arrangements that protect residents’ land rights and give them a meaningful say in decisions affecting their homes.',
  information: 'The account submitted for review describes reported loss of land and pressure on residents to leave areas associated with the former Bhawal Raj estate. It raises questions about whether Bashundhara’s real-estate activities or related financing contributed to the reported displacement. The 1946 Privy Council judgment provides historical context on Ramendra Narayan Roy’s identity and claim to a share of the estate. The present-day allegations require corroboration through land records, project and financing documents, and firsthand resident accounts.',
  sources: [
    'Account submitted for review — source of the present-day concerns about land loss, displacement, and possible links to real-estate development or financing. The claims require independent corroboration.',
    '1946 Privy Council judgment, Bibhabati Devi v. Ramendra Narayan Roy — primary source for the historical dispute over Ramendra Narayan Roy’s identity and claim to a share of the Bhawal Raj estate. https://indiankanoon.org/doc/1710258/',
    'Sources still to obtain — land and title records, project approvals, financing documents, and firsthand accounts from affected residents.',
  ].join('\n\n'),
  informationDate: '1946-07-30',
  reliability: 'The 1946 Privy Council judgment is a primary source for what the court considered and decided in the Bhawal estate dispute. The submitted account provides leads about present-day land loss, displacement, and possible links to development or financing. Those claims have yet to be independently corroborated through land and title records, project and financing documents, and firsthand accounts from affected residents.',
  verification: 'Historical context documented in the 1946 Privy Council judgment. Verification is pending for the extent of any present-day land loss and displacement, the allegations of ethnic cleansing, and any role of Bashundhara’s real-estate activity or related financing. The next step is to cross-check land and title records, project and financing documents, and firsthand accounts from affected residents.',
  facts: 'In Bibhabati Devi v. Ramendra Narayan Roy, the Privy Council dismissed the appeal on 30 July 1946. The ruling left in place the lower court’s finding that the claimant was Ramendra Narayan Roy, the second son of the late Rajah of Bhawal, and its order granting him joint possession of an undivided one-third share of the properties at issue.',
  claims: 'The submitted account claims that the Bhawal Raj estate extended from the Buriganga River to Bhawal and that British colonial authorities used litigation and psychological pressure in pursuit of territorial expansion, resulting in forced exile. It also alleges continuing land loss and forced displacement, raises allegations of ethnic cleansing, and attributes some of the reported harm to Bashundhara’s real-estate activities or related financing. These claims require independent corroboration.',
  documents: 'Available for historical context: the 1946 Privy Council judgment and the account submitted for review. To obtain: historical maps, land and title records, land transfer or eviction notices, project approvals, financing records, and firsthand accounts from affected residents.',
  references: 'E-01 — Bibhabati Devi v. Ramendra Narayan Roy, Privy Council, 30 July 1946. https://indiankanoon.org/doc/1710258/\nE-02 — Account submitted for review. Record its date and how it was received when known.',
  evidence: 'E-01 records the ruling on Ramendra Narayan Roy’s identity and claim to a share of the estate. E-02 records allegations about the estate’s boundaries, colonial pressure, and present-day land loss and displacement, including a possible link to development or financing.',
  verificationNotes: 'Use E-01 for the historical ruling. Assess E-02 claim by claim. Cross-check historical boundaries against maps and land records. For present-day claims, match parcel identifiers and dates across title records, project approvals, financing documents, and firsthand accounts. Record discrepancies and protect source identities before sharing.',
  observations: 'The submitted account describes residents losing access to land and facing pressure to leave areas associated with the former Bhawal Raj estate. The case file currently contains no independently documented site visit, resident interview, or inspection of a specific parcel.',
  analysis: 'Use historical maps and current parcel records to test the claimed extent of the Bhawal Raj estate. For each reported loss of land or access, compare the resident’s timeline with title transfers, any notices to leave, project boundaries, and financing records. Where records identify a Bashundhara project, examine who made the relevant decisions and whether those decisions contributed to displacement.',
  findings: 'The 1946 judgment confirms that the Privy Council dismissed the appeal concerning Ramendra Narayan Roy’s identity and claim to a share of the estate. The submitted account raises present-day concerns about land loss and pressure to leave. The materials reviewed do not yet establish which households or parcels were affected, who was responsible, or whether there was a pattern of ethnic targeting.',
  alternatives: 'Differences between historical estate boundaries and current land records, overlapping inheritance or title claims, public land decisions, or acquisitions by other developers may explain particular changes in ownership or access. Test each explanation against the parcel records and firsthand accounts.',
  uncertainties: 'The claimed Buriganga-to-Bhawal boundaries remain unverified. For the present-day reports, the case still needs parcel identifiers, dates, the circumstances under which residents left or lost access, and records showing which projects or financing decisions were involved.',
  consequences: 'If residents are being pressured to leave, further displacement could interrupt housing, livelihoods, schooling, and access to community support. Later transfers or lost documents could make it harder to establish what happened or pursue a remedy.',
  impact: 'Assess whether residents can safely remain in their homes, reach essential services, and raise concerns without fear of retaliation. Ask affected residents which protections and remedies matter to them. Obtain consent before recording testimony, protect identifying details, and give residents a meaningful say in decisions about their homes and land.',
  recommendations: 'Commission an independent review of reported land loss and displacement in areas associated with the former Bhawal Raj estate. Involve affected residents in identifying remedies and designing financing safeguards that protect land rights and prevent further harm.',
  actions: 'Request relevant land, project, and financing records through authorized channels. Invite affected residents to share accounts voluntarily and confidentially. Refer any credible report of immediate housing or safety risks to an appropriate support service with the resident’s consent. Use verified findings to propose safeguards for future financing and development decisions.',
  justification: 'Comparing records and resident accounts can establish what happened, identify where financing or development decisions contributed to harm, and give affected residents a voice in shaping remedies.',
  expectedResults: 'An independently reviewed record of the claims and supporting evidence, a list of unresolved questions, and a plan shaped with residents for protection, remedies, and financial reform.',
  authorization: 'Obtain authorization from the responsible body before commissioning a review or accessing restricted records. Obtain informed consent before recording or sharing identifiable testimony. Refer proposed remedies and financial reforms to the competent decision-makers for review and approval.',
  assessment: 'The historical court ruling and submitted account provide a basis for independent review. Current displacement, the parties involved, and any links to specific projects or financing decisions remain to be established.',
  actualOutcome: 'The draft records the historical ruling, summarizes the submitted claims, and lists the materials needed for corroboration. Independent review and any remedies remain pending.',
  unresolved: 'The estate boundaries, affected parcels and households, circumstances of any displacement, and roles of developers and financiers remain unresolved.',
  review: 'An independent reviewer should compare historical maps and current title records, examine project and financing documents, and seek voluntary testimony before making findings or recommending remedies.',
  closing: 'Keep the case open for independent review. Update the case when evidence or corrections are received and give affected residents a meaningful opportunity to respond.',
  corrections: 'No corrections or objections are included in this draft. Record any received, with dates and supporting material, while protecting identifying details.',
};
const activityExample = {
  when: '2026-11-30T10:30', description: 'Prepared the draft case file using the 1946 judgment and the account submitted for review.',
  responsible: 'Parashurama', decision: 'Draft preparation. No separate authorized decision is recorded.',
  progress: 'Initial case documentation drafted. Independent verification pending.',
  outcome: 'Historical source, reported claims, and gaps in the evidence recorded for review.',
  notes: 'The sample timestamp is illustrative. Use the actual time when documenting a completed activity.',
};
const reportFields = sections.flatMap(([, fields]) => fields || []);
const get = (id) => document.getElementById(id);
const editor = get('editor');
const timeline = element('div');
const controls = new Map();
let nextActivity = 0;
let emailOpen = false;
const defaultLetterhead = 'জলতীর্থ | JALATIRTHA';
let banglaLabels = false;
let translations = new Map();
let savedCaseId = null;
let draftGeneration = 0;
let scheduleLocalSave = () => {};
const banglaHeadings = [
  'ঘটনার পরিচিতি', 'উদ্দেশ্য ও পটভূমি', 'তথ্য', 'প্রমাণ', 'পর্যবেক্ষণ ও বিশ্লেষণ',
  'সুপারিশ ও সিদ্ধান্ত', 'কার্যক্রমের বিবরণ', 'উপসংহার', 'দায়িত্বের ঘোষণা', 'সভাপতির অনুমোদন',
];
const banglaFields = [
  'ঘটনার রেফারেন্স নম্বর', 'ঘটনার শিরোনাম', 'ঘটনার শ্রেণি', 'তৈরির তারিখ', 'প্রতিবেদনের তারিখ',
  'সাধকের নাম বা অনুমোদিত পরিচয়', 'ঘটনার অবস্থা', 'ঘটনার উদ্দেশ্য', 'পটভূমি ও প্রেক্ষাপট',
  'সমস্যার বিবরণ', 'প্রত্যাশিত ফলাফল', 'সংগৃহীত তথ্য', 'তথ্যের উৎস', 'তথ্যের তারিখ',
  'উৎসের নির্ভরযোগ্যতা', 'যাচাইয়ের অবস্থা', 'প্রতিষ্ঠিত তথ্য', 'অযাচাইকৃত দাবি',
  'সহায়ক নথি', 'প্রমাণের সূত্র', 'প্রমাণের বর্ণনা', 'যাচাইসংক্রান্ত মন্তব্য',
  'প্রত্যক্ষ পর্যবেক্ষণ', 'বিশ্লেষণ', 'অনুসন্ধানের ফলাফল', 'বিকল্প ব্যাখ্যা', 'অনিশ্চয়তা',
  'সম্ভাব্য পরিণতি', 'মানুষের নিরাপত্তা, মর্যাদা ও অধিকারের ওপর প্রভাব', 'সাধকের সুপারিশ',
  'প্রস্তাবিত আইনসম্মত পদক্ষেপ', 'যৌক্তিকতা', 'প্রত্যাশিত ফল', 'প্রয়োজনীয় অনুমোদন',
  'চূড়ান্ত মূল্যায়ন', 'প্রকৃত ফলাফল', 'অমীমাংসিত বিষয়', 'প্রয়োজনীয় পরবর্তী পর্যালোচনা',
  'সমাপনী মন্তব্য', 'সংশোধন ও আপত্তি',
];
const banglaActivity = ['তারিখ ও সময়', 'কার্যক্রমের বিবরণ', 'দায়িত্বপ্রাপ্ত ব্যক্তি',
  'প্রাসঙ্গিক অনুমোদিত সিদ্ধান্ত', 'অগ্রগতি', 'ফলাফল', 'অতিরিক্ত পর্যবেক্ষণ'];
const banglaApproval = ['সভাপতির নাম', 'সিদ্ধান্ত', 'অনুমোদন বা প্রত্যাখ্যান',
  'সিদ্ধান্তের যৌক্তিকতা', 'অনুমোদনের শর্ত', 'তারিখ', 'সভাপতির স্বাক্ষর'];
const localizedFields = new Map(reportFields.map(([key], index) => [key, banglaFields[index]]));
const bilingual = (english, bangla) => banglaLabels ? bangla : english;

function element(tag, value, className) {
  const node = document.createElement(tag);
  if (value !== undefined) node.textContent = value;
  if (className) node.className = className;
  return node;
}

function field([key, label, type = 'long', required], prefix) {
  const wrapper = element('div', undefined, type === 'long' ? 'field wide' : 'field');
  const caption = element('label', required ? label + ' *' : label);
  const input = element(Array.isArray(type) ? 'select' : type === 'long' ? 'textarea' : 'input');
  input.id = prefix + key;
  caption.htmlFor = input.id;
  input.name = key;
  input.required = Boolean(required);
  if (Array.isArray(type)) {
    for (const option of type) input.add(new Option(option));
  } else if (type === 'long') {
    input.rows = 3;
  } else {
    input.type = type;
  }
  const example = prefix === 'report-' ? examples[key] : activityExample[key];
  wrapper.append(caption, input);
  if (example === undefined) return [wrapper, input];
  const suggestion = button('Use example', () => {
    input.value = example;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.focus();
  });
  suggestion.className = 'suggestion';
  suggestion.setAttribute('aria-label', 'Use example for ' + label);
  suggestion.title = example;
  wrapper.append(suggestion);
  return [wrapper, input];
}

function button(label, handler) {
  const node = element('button', label);
  node.type = 'button';
  node.addEventListener('click', handler);
  return node;
}

function renumberActivities() {
  [...timeline.children].forEach((entry, index) => {
    entry.querySelector('legend').textContent = 'Activity ' + (index + 1);
    entry.querySelector('.remove-activity').setAttribute('aria-label', 'Remove activity ' + (index + 1));
  });
}

function addActivity(data = {}, focus = false) {
  const entry = element('fieldset', undefined, 'activity');
  const fields = element('div', undefined, 'fields');
  const prefix = 'activity-' + (++nextActivity) + '-';
  for (const definition of activityFields) {
    const [wrapper, input] = field(definition, prefix);
    input.value = data[definition[0]] ?? '';
    fields.append(wrapper);
  }
  const remove = button('Remove activity', () => {
    const target = entry.nextElementSibling || entry.previousElementSibling;
    entry.remove();
    renumberActivities();
    render();
    (target?.querySelector('.remove-activity') || get('add-activity')).focus();
  });
  remove.className = 'remove-activity';
  entry.append(element('legend'), fields, remove);
  timeline.append(entry);
  renumberActivities();
  if (focus) fields.querySelector('input').focus();
}

function buildEditor() {
  sections.forEach(([title, fields, note], index) => {
    const section = element('section', undefined, 'editor-section');
    section.id = 'section-' + (index + 1);
    const link = element('a', title);
    link.href = '#' + section.id;
    get('section-nav').append(link);
    section.append(element('h2', String.fromCharCode(65 + index) + '. ' + title));
    if (note) section.append(element('p', note, 'section-note'));
    if (index === 0) section.append(element('p', 'Fields marked * are required for report export.', 'section-note'));
    if (fields) {
      const grid = element('div', undefined, 'fields');
      for (const definition of fields) {
        const [wrapper, input] = field(definition, 'report-');
        grid.append(wrapper);
        controls.set(definition[0], input);
      }
      section.append(grid);
    }
    if (index === 6) {
      const add = button('Add activity', () => { addActivity({}, true); render(); });
      add.id = 'add-activity';
      section.append(timeline, add);
    }
    if (index === 9) section.append(element('p', 'The exported report reserves space for the President to complete and sign.'));
    editor.append(section);
  });
}

function freshFields() {
  const now = new Date();
  const localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const random = new Uint16Array(2);
  crypto.getRandomValues(random);
  const suffix = [...random].map((value) => value.toString(16).padStart(4, '0')).join('').toUpperCase();
  return {
    reference: 'JT-' + localDate.replace(/-/g, '') + '-' + suffix,
    created: localDate, reported: localDate, status: 'Open',
  };
}

function setBanglaPreview(enabled) {
  banglaLabels = enabled;
  get('bangla-labels').setAttribute('aria-pressed', String(enabled));
  get('report').lang = enabled ? 'bn' : 'en';
}

function populate(fields, activities, letterhead = defaultLetterhead, savedTranslations = [], useBangla = false) {
  translations = new Map(savedTranslations);
  setBanglaPreview(useBangla);
  get('letterhead').value = letterhead;
  for (const [key, input] of controls) input.value = fields[key] ?? '';
  timeline.replaceChildren();
  for (const entry of activities) addActivity(entry);
  render();
}

function snapshot() {
  const fields = Object.fromEntries([...controls].map(([key, input]) => [key, input.value]));
  const activities = [...timeline.children].map((entry) => Object.fromEntries(
    [...entry.querySelectorAll('input, textarea')].map((input) => [input.name, input.value])
  ));
  const values = new Set([...Object.values(fields), ...activities.flatMap((entry) => Object.values(entry))]);
  return { version: 1, fields, activities, letterhead: get('letterhead').value, banglaLabels,
    translations: [...translations].filter(([source]) => values.has(source)) };
}

function reportValue(value) {
  return banglaLabels ? translations.get(value) ?? value : value;
}

function reportData({ fields, activities }) {
  return sections.map(([title, definitions, note], index) => {
    const pairs = definitions?.map(([key, label, type]) => [
      bilingual(label, localizedFields.get(key)), reportValue(fields[key]),
      (!type || type === 'long' || key === 'title' || key === 'category') ? controls.get(key) : null,
    ]) ?? [];
    if (index === 8) pairs.unshift([bilingual('Sadhak', 'সাধক'), fields.sadhak],
      [bilingual('Reporting date', 'প্রতিবেদনের তারিখ'), fields.reported]);
    if (index === 9) pairs.push(...approvalFields.map((label, position) => [bilingual(label, banglaApproval[position]), '']));
    const entries = index === 6 ? activities.map((entry, entryIndex) => activityFields.map(
      ([key, label], position) => [bilingual(label, banglaActivity[position]),
        key === 'when' ? entry[key].replace('T', ' ') : reportValue(entry[key]),
        key === 'when' || key === 'responsible' ? null : timeline.children[entryIndex].querySelector('[name="' + key + '"]')]
    )) : [];
    const translatedNotes = {
      5: 'শুধু প্রস্তাব। বিদ্যমান অনুমোদিত সিদ্ধান্তের সূত্র কার্যক্রমের বিবরণে লিখুন।',
      8: 'এই প্রতিবেদনে আমার বক্তব্যের যথার্থতা এবং আমার নিজের নথিভুক্ত কার্যক্রমের দায়িত্ব আমি গ্রহণ করছি।',
      9: 'স্বাধীন পর্যালোচনা ও স্বাক্ষরের অপেক্ষায়।',
    };
    return { heading: (index + 1) + '. ' + bilingual(title, banglaHeadings[index]),
      note: bilingual(note, translatedNotes[index]), pairs, entries, timeline: index === 6, approval: index === 9 };
  });
}

function translationControl(input, description) {
  const wrapper = element('div', undefined, 'translation-control');
  const status = element('span');
  status.setAttribute('role', 'status');
  let selection;
  function captureSelection() {
    const current = window.getSelection();
    selection = undefined;
    if (!current || current.isCollapsed || !current.rangeCount) return;
    const range = current.getRangeAt(0);
    if (!description.contains(range.startContainer) || !description.contains(range.endContainer)) return;
    const before = range.cloneRange();
    before.selectNodeContents(description);
    before.setEnd(range.startContainer, range.startOffset);
    selection = [before.toString().length, before.toString().length + range.toString().length];
  }
  description.addEventListener('pointerup', captureSelection);
  description.addEventListener('keyup', captureSelection);
  const translate = button('বাংলায় অনুবাদ', async () => {
    if (location.protocol === 'file:') {
      status.textContent = 'Open the editor through the local translation server.';
      return;
    }
    const source = input.value;
    const originals = translations;
    const previous = originals.get(source);
    const original = description.textContent;
    if (!selection && previous && original === source) {
      setBanglaPreview(true);
      render();
      return;
    }
    const [start, end] = selection || [0, original.length];
    const passage = original.slice(start, end);
    if (!passage.trim()) return;
    translate.disabled = true;
    status.textContent = 'অনুবাদ চলছে…';
    try {
      const response = await fetch('/api/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: passage }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Translation failed.');
      if (!input.isConnected || input.value !== source || translations !== originals || originals.get(source) !== previous) {
        status.textContent = 'The draft changed. Translate the passage again.';
        return;
      }
      const leading = passage.match(/^\s*/)[0];
      const trailing = passage.match(/\s*$/)[0];
      translations.set(source, original.slice(0, start) + leading + result.translation + trailing + original.slice(end));
      setBanglaPreview(true);
      render();
    } catch (error) {
      status.textContent = error.message;
    } finally {
      translate.disabled = false;
    }
  });
  translate.lang = 'bn';
  translate.addEventListener('pointerdown', captureSelection);
  wrapper.append(translate, status);
  return wrapper;
}

function details(pairs, approval) {
  const list = element('dl');
  for (const [label, value, input] of pairs) {
    const row = element('div', undefined, 'report-field');
    const description = element('dd', value.trim() ? value : approval ? '' : '—', approval ? 'signature-line' : '');
    description.dir = 'auto';
    row.append(element('dt', label), description);
    if (input && value.trim()) row.append(translationControl(input, description));
    list.append(row);
  }
  return list;
}

function render() {
  const data = snapshot();
  const { reference, title } = data.fields;
  const blocks = reportData(data);
  const heading = element('header', undefined, 'report-letterhead');
  const name = element('p', data.letterhead.trim() || defaultLetterhead, 'report-brand');
  name.dir = 'auto';
  const reportTitle = element('h2', reportValue(title).trim() || bilingual('Untitled case report', 'নামহীন প্রতিবেদন'));
  reportTitle.dir = 'auto';
  heading.append(name, element('p', bilingual('Case Officer : Parashyrama', 'কেস কর্মকর্তা : Parashyrama')), reportTitle,
    element('p', bilingual('Case reference: ', 'ঘটনার রেফারেন্স: ') + (reference.trim() || '—')),
    element('p', bilingual('Pending presidential approval', 'সভাপতির অনুমোদনের অপেক্ষায়'), 'approval-status'));
  const content = blocks.map(({ heading, note, pairs, entries, timeline, approval }) => {
    const section = element('section', undefined, approval ? 'approval' : 'report-section');
    section.append(element('h3', heading));
    if (note) section.append(element('p', note));
    if (pairs.length) section.append(details(pairs, approval));
    if (timeline && !entries.length) section.append(element('p', bilingual('No activities recorded.', 'কোনো কার্যক্রম নথিভুক্ত হয়নি।')));
    entries.forEach((entry, index) => {
      section.append(element('h4', bilingual('Activity ', 'কার্যক্রম ') + (index + 1)), details(entry));
    });
    return section;
  });
  get('report').replaceChildren(heading, ...content);
  if (emailOpen) renderEmail(data, blocks);
  scheduleLocalSave();
}

function textReport({ fields, letterhead }, blocks) {
  const reference = fields.reference.trim().replace(/\s+/g, ' ');
  const title = reportValue(fields.title).trim().replace(/\s+/g, ' ');
  const format = (pairs, approval) => pairs.map(([label, value]) => {
    if (!value.trim()) return label + ': ' + (approval ? '________________________' : '—');
    return label + ': ' + value.replace(/\n/g, '\n  ');
  });
  const brand = letterhead.trim() || defaultLetterhead;
  const lines = [brand, bilingual('Case Officer : Parashyrama', 'কেস কর্মকর্তা : Parashyrama'),
    '', title, bilingual('Case reference: ', 'ঘটনার রেফারেন্স: ') + reference,
    bilingual('Pending presidential approval', 'সভাপতির অনুমোদনের অপেক্ষায়')];
  for (const { heading, note, pairs, entries, timeline, approval } of blocks) {
    lines.push('', heading, '─'.repeat(heading.length));
    if (note) lines.push(note);
    lines.push(...format(pairs, approval));
    if (timeline && !entries.length) lines.push(bilingual('No activities recorded.', 'কোনো কার্যক্রম নথিভুক্ত হয়নি।'));
    entries.forEach((entry, index) => lines.push('', bilingual('Activity ', 'কার্যক্রম ') + (index + 1), ...format(entry)));
  }
  return {
    subject: (brand === defaultLetterhead ? 'JALATIRTHA' : brand) + ' | ' + reference + ' | ' + title,
    body: lines.join('\n') + '\n',
  };
}

function renderEmail(data, blocks) {
  const { subject, body } = textReport(data, blocks);
  get('subject').value = subject;
  get('body').value = body;
}

async function copyReportText() {
  const data = snapshot();
  const { body } = textReport(data, reportData(data));
  const fallback = get('docs-copy');
  const status = get('docs-status');
  fallback.hidden = true;
  fallback.value = '';
  get('docs-handoff').hidden = false;
  get('docs-link').hidden = true;
  try {
    await navigator.clipboard.writeText(body);
    status.textContent = 'Report text copied.';
  } catch {
    status.textContent = 'Automatic copying is unavailable. Copy the selected report text manually.';
    fallback.value = body;
    fallback.hidden = false;
    fallback.focus();
    fallback.select();
  }
}

async function openGoogleDocs() {
  if (!validate()) return;
  const data = snapshot();
  const { body } = textReport(data, reportData(data));
  const report = get('report').cloneNode(true);
  for (const control of report.querySelectorAll('.translation-control')) control.remove();
  for (const line of report.querySelectorAll('dd')) {
    line.style.whiteSpace = 'pre-wrap';
    if (line.classList.contains('signature-line')) line.textContent = '________________________';
  }
  const fallback = get('docs-copy');
  const status = get('docs-status');
  fallback.hidden = true;
  fallback.value = '';
  get('docs-handoff').hidden = false;
  get('docs-link').hidden = false;
  try {
    if (typeof ClipboardItem === 'function' && navigator.clipboard?.write) {
      await navigator.clipboard.write([new ClipboardItem({
        'text/html': new Blob([report.outerHTML], { type: 'text/html' }),
        'text/plain': new Blob([body], { type: 'text/plain' }),
      })]);
    } else {
      await navigator.clipboard.writeText(body);
    }
    status.textContent = 'Report copied. Paste it into the new Google Doc.';
    window.open('https://docs.new/', '_blank', 'noopener,noreferrer');
  } catch {
    status.textContent = 'Automatic copying is unavailable. Copy the selected report, then open a blank Google Doc and paste it.';
    fallback.value = body;
    fallback.hidden = false;
    fallback.focus();
    fallback.select();
  }
}

function setReportView(view) {
  get('workspace').dataset.view = view;
  for (const control of document.querySelectorAll('[data-report-view]')) {
    control.setAttribute('aria-pressed', String(control.dataset.reportView === view));
  }
}

function validate() {
  let invalid = false;
  for (const [key, label, , required] of reportFields) {
    const input = controls.get(key);
    input.setCustomValidity(required && !input.value.trim() ? 'Enter ' + label.toLowerCase() + '.' : '');
    invalid ||= !input.validity.valid;
  }
  if (invalid && get('workspace').dataset.view === 'preview') setReportView('split');
  if (editor.reportValidity()) return true;
  get('message').textContent = 'Complete the required fields before exporting your report.';
  return false;
}

function download(fileName, contents, type) {
  const url = URL.createObjectURL(new Blob([contents], { type }));
  const link = element('a');
  link.href = url;
  link.download = fileName;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}

function filename(extension) {
  const reference = controls.get('reference').value.trim().replace(/[^a-zA-Z0-9_-]+/g, '-').slice(0, 80);
  return 'Jalatirtha-' + (reference || 'case') + '.' + extension;
}

function validatedDraft(data) {
  const record = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);
  if (!record(data) || data.version !== 1 || !Array.isArray(data.activities)) throw new Error();
  function read(source, definitions) {
    if (!record(source)) throw new Error();
    return Object.fromEntries(definitions.map(([key, , type]) => {
      const value = source[key];
      if (typeof value !== 'string') throw new Error();
      if (Array.isArray(type) && !type.includes(value)) throw new Error();
      if (value && (type === 'date' || type === 'datetime-local')) {
        const probe = element('input');
        probe.type = type;
        probe.value = value;
        if (!probe.value) throw new Error();
      }
      return [key, value];
    }));
  }
  const letterhead = Object.hasOwn(data, 'letterhead') ? data.letterhead : defaultLetterhead;
  if (typeof letterhead !== 'string' || /[\r\n]/.test(letterhead)) throw new Error();
  const savedTranslations = data.translations ?? [];
  if (!Array.isArray(savedTranslations) || !savedTranslations.every((pair) =>
    Array.isArray(pair) && pair.length === 2 && pair.every((value) => typeof value === 'string'))) throw new Error();
  return { fields: read(data.fields, reportFields),
    activities: data.activities.map((entry) => read(entry, activityFields)), letterhead,
    translations: savedTranslations, banglaLabels: data.banglaLabels === true };
}

async function copy(id, label) {
  if (!validate()) return;
  const input = get(id);
  try {
    await navigator.clipboard.writeText(input.value);
    get('copy-message').textContent = label + ' copied.';
  } catch {
    input.focus();
    input.select();
    get('copy-message').textContent = 'Automatic copying is unavailable. Use Ctrl+C, Command+C, or the browser’s copy menu.';
  }
}

async function openEmailDraft() {
  if (!validate()) return;
  const subject = 'mailto:?subject=' + encodeURIComponent(get('subject').value);
  const body = get('body');
  const draft = subject + '&body=' + encodeURIComponent(body.value.replace(/\r?\n/g, '\r\n'));
  // Keep the link short enough for desktop mail handlers to open reliably.
  if (draft.length <= 1900) {
    get('copy-message').textContent = 'Add the recipient and review the draft before sending.';
    window.location.href = draft;
    return;
  }
  try {
    await navigator.clipboard.writeText(body.value);
    get('copy-message').textContent = 'Full report copied. Paste it into the draft, add the recipient, and review it before sending.';
    window.location.href = subject;
  } catch {
    body.focus();
    body.select();
    get('copy-message').textContent = 'Copy the selected report, then create a draft in your email app and paste it.';
  }
}

function hideEmail() {
  emailOpen = false;
  get('email-panel').hidden = true;
  get('email').setAttribute('aria-expanded', 'false');
  for (const id of ['subject', 'body']) get(id).value = '';
  get('copy-message').textContent = '';
}

async function localCaseRequest(url, options) {
  const response = await fetch(url, options);
  if (!response.headers.get('content-type')?.includes('application/json')) {
    throw new Error('Restart the local server to enable case storage.');
  }
  const result = await response.json();
  if (!response.ok) throw new Error(result.error);
  return result;
}

function usesLocalCaseStorage() {
  return location.protocol === 'http:' && location.hostname === '127.0.0.1';
}

function enableLocalCases() {
  const save = get('save-local');
  if (!usesLocalCaseStorage()) {
    save.addEventListener('click', () => {
      get('message').textContent = 'Open JALATIRTHA through server.bat to save cases locally. Use Export draft to save a JSON file from this page.';
    });
    return;
  }
  const search = get('case-search');
  const results = get('case-results');
  const status = get('case-storage-status');
  let searchTimer;
  let searchVersion = 0;
  let busy = false;
  let saveTimer;
  let savedSnapshot = JSON.stringify(snapshot());
  get('local-cases').hidden = false;

  scheduleLocalSave = () => {
    clearTimeout(saveTimer);
    const draft = snapshot();
    if (JSON.stringify(draft) === savedSnapshot) return;
    if (!draft.fields.reference.trim() || !draft.fields.title.trim()) {
      if (!busy && savedCaseId !== null) status.textContent = 'Autosave paused. Enter a case reference and title to save your changes.';
      return;
    }
    if (!busy) status.textContent = 'Unsaved changes. Autosave is queued.';
    saveTimer = setTimeout(() => saveCase(false), 800);
  };

  async function refresh(version, openExact = false) {
    const query = search.value.trim();
    try {
      const { cases } = await localCaseRequest('/api/cases?q=' + encodeURIComponent(query));
      if (version !== searchVersion) return;
      results.replaceChildren();
      let openMatch;
      for (const { id, reference, title } of cases) {
        const row = element('li');
        const openSavedCase = async () => {
          if (busy) {
            status.textContent = 'Wait for the current save or load to finish, then open the case again.';
            return;
          }
          const current = snapshot();
          const hasEdits = current.activities.length > 0 || current.letterhead !== defaultLetterhead ||
            Object.entries(current.fields).some(([key, value]) => value !== (freshDraft[key] ?? ''));
          if (hasEdits && JSON.stringify(current) !== savedSnapshot &&
              !window.confirm('Open this saved case and replace the current unsaved draft?')) return;
          const generation = draftGeneration;
          busy = true;
          try {
            const { draft } = await localCaseRequest('/api/cases/' + id);
            const data = validatedDraft(draft);
            if (generation !== draftGeneration || JSON.stringify(snapshot()) !== JSON.stringify(current)) {
              throw new Error('The draft changed while loading. Open the saved case again.');
            }
            hideEmail();
            populate(data.fields, data.activities, data.letterhead, data.translations, data.banglaLabels);
            savedCaseId = id;
            savedSnapshot = JSON.stringify(snapshot());
            draftGeneration++;
            clearTimeout(saveTimer);
            status.textContent = 'Opened local case ' + reference + '.';
          } catch (error) {
            status.textContent = error.message;
          } finally {
            busy = false;
            if (generation !== draftGeneration || JSON.stringify(snapshot()) !== JSON.stringify(current)) scheduleLocalSave();
          }
        };
        row.append(button(reference + ' · ' + title, openSavedCase));
        if (openExact && reference.toLowerCase() === query.toLowerCase()) openMatch = openSavedCase;
        results.append(row);
      }
      if (openMatch) await openMatch();
      else if (!cases.length && query) status.textContent = 'No saved cases match that search.';
      else if (openExact) status.textContent = 'No exact reference found. Choose a matching case below.';
    } catch (error) {
      if (version === searchVersion) status.textContent = error.message;
    }
  }

  search.addEventListener('input', () => {
    clearTimeout(searchTimer);
    status.textContent = '';
    results.replaceChildren();
    const version = ++searchVersion;
    searchTimer = setTimeout(() => refresh(version), 180);
  });
  function openByReference() {
    if (!search.value.trim()) {
      status.textContent = 'Enter a saved case reference.';
      search.focus();
      return;
    }
    clearTimeout(searchTimer);
    refresh(++searchVersion, true);
  }
  get('open-case').addEventListener('click', openByReference);
  search.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      openByReference();
    }
  });
  async function saveCase(manual) {
    if (busy) return;
    clearTimeout(saveTimer);
    const draft = snapshot();
    const serialized = JSON.stringify(draft);
    if (serialized === savedSnapshot && savedCaseId !== null) {
      if (manual) get('message').textContent = 'Case ' + draft.fields.reference.trim() + ' is already saved on this computer.';
      return;
    }
    if (!draft.fields.reference.trim() || !draft.fields.title.trim()) {
      if (manual) get('message').textContent = 'Enter a case reference and title before saving.';
      return;
    }
    busy = true;
    save.disabled = true;
    const draftId = savedCaseId;
    const generation = draftGeneration;
    status.textContent = manual ? 'Saving case…' : 'Autosaving case…';
    if (manual) get('message').textContent = status.textContent;
    try {
      const { id } = await localCaseRequest('/api/cases', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: draftId, draft }),
      });
      const unchanged = JSON.stringify(snapshot()) === serialized;
      if (generation === draftGeneration) {
        savedCaseId = id;
        savedSnapshot = serialized;
        status.textContent = 'Saved case ' + draft.fields.reference.trim() + ' on this computer.' +
          (unchanged ? '' : ' More changes are queued.');
        if (manual) get('message').textContent = status.textContent;
      }
      refresh(++searchVersion);
    } catch (error) {
      status.textContent = error.message;
      if (manual) get('message').textContent = error.message;
    } finally {
      busy = false;
      save.disabled = false;
      if (generation !== draftGeneration || JSON.stringify(snapshot()) !== serialized) scheduleLocalSave();
    }
  }
  save.addEventListener('click', () => saveCase(true));
  window.addEventListener('beforeunload', (event) => {
    const draft = snapshot();
    if (JSON.stringify(draft) !== savedSnapshot &&
        (draft.activities.length || Object.entries(draft.fields).some(([key, value]) => value !== (freshDraft[key] ?? '')) ||
         draft.letterhead !== defaultLetterhead)) {
      event.preventDefault();
      event.returnValue = '';
    }
  });
  refresh(++searchVersion);
}

buildEditor();
for (const control of document.querySelectorAll('[data-report-view]')) {
  control.addEventListener('click', () => setReportView(control.dataset.reportView));
}
get('letterhead').addEventListener('input', render);
get('bangla-labels').addEventListener('click', () => {
  setBanglaPreview(!banglaLabels);
  render();
});
let freshDraft = freshFields();
populate(freshDraft, []);
enableLocalCases();
editor.addEventListener('submit', (event) => event.preventDefault());
editor.addEventListener('input', (event) => {
  event.target.setCustomValidity('');
  get('message').textContent = '';
  render();
});
get('new-case').addEventListener('click', () => {
  const draft = snapshot();
  const hasWork = draft.activities.length > 0 || draft.letterhead !== defaultLetterhead ||
    Object.entries(draft.fields).some(([key, value]) => value !== (freshDraft[key] ?? ''));
  if (hasWork && !window.confirm('Start a new case? Unsaved changes in the current report will be discarded.')) return;
  hideEmail();
  freshDraft = freshFields();
  savedCaseId = null;
  draftGeneration++;
  populate(freshDraft, []);
  get('message').textContent = 'New case ' + freshDraft.reference + ' is ready. Enter a title to start.';
  controls.get('title').focus();
});
get('example').addEventListener('click', () => {
  const { fields, activities, letterhead } = snapshot();
  const hasEdits = activities.length > 0 ||
    Object.entries(fields).some(([key, value]) => value !== (freshDraft[key] ?? ''));
  if (hasEdits && !window.confirm('Replace the current draft with the Bhawal case example?')) return;
  hideEmail();
  populate({ ...examples, reference: fields.reference }, [activityExample], letterhead, [...translations], banglaLabels);
  get('message').textContent = 'Bhawal case example loaded. Review sample dates and details before sharing.';
});
get('save').addEventListener('click', () => {
  download(filename('json'), JSON.stringify(snapshot(), null, 2) + '\n', 'application/json;charset=utf-8');
  get('message').textContent = 'Draft export requested.';
});
get('import').addEventListener('click', () => get('file').click());
get('file').addEventListener('change', async (event) => {
  const file = event.target.files[0];
  event.target.value = '';
  if (!file) return;
  let draft;
  try {
    draft = validatedDraft(JSON.parse((await file.text()).replace(/^\uFEFF/, '')));
  } catch {
    get('message').textContent = 'Unable to import this file. Choose a valid Jalatirtha JSON draft.';
    return;
  }
  let matchingCase;
  const reference = draft.fields.reference.trim();
  if (usesLocalCaseStorage() && reference) {
    try {
      const { cases } = await localCaseRequest('/api/cases?q=' + encodeURIComponent(reference));
      matchingCase = cases.find((entry) => entry.reference.toLowerCase() === reference.toLowerCase());
    } catch (error) {
      get('message').textContent = 'Unable to check this draft against saved cases. ' + error.message;
      return;
    }
  }
  const confirmation = matchingCase
    ? 'Import this file and update saved case ' + matchingCase.reference + '? The imported report will replace its saved contents.'
    : 'Replace the current report in the editor with the selected draft?';
  if (!window.confirm(confirmation)) return;
  hideEmail();
  savedCaseId = matchingCase?.id ?? null;
  draftGeneration++;
  populate(draft.fields, draft.activities, draft.letterhead, draft.translations, draft.banglaLabels);
  get('message').textContent = 'Draft imported.';
});
get('print').addEventListener('click', () => {
  if (validate()) window.print();
});
get('google-docs').addEventListener('click', openGoogleDocs);
get('copy-report-text').addEventListener('click', copyReportText);
get('email').setAttribute('aria-controls', 'email-panel');
hideEmail();
get('email').addEventListener('click', () => {
  if (emailOpen) { hideEmail(); return; }
  if (!validate()) return;
  emailOpen = true;
  render();
  get('email-panel').hidden = false;
  get('email').setAttribute('aria-expanded', 'true');
  get('subject').focus();
});
get('copy-subject').addEventListener('click', () => copy('subject', 'Subject'));
get('open-email-draft').addEventListener('click', openEmailDraft);
get('copy-body').addEventListener('click', () => copy('body', 'Report'));
get('download').addEventListener('click', () => {
  if (!validate()) return;
  download(filename('txt'), '\uFEFFSubject: ' + get('subject').value + '\n\n' + get('body').value, 'text/plain;charset=utf-8');
  get('copy-message').textContent = 'Text download requested.';
});
