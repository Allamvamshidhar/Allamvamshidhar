// Section quiz for 2J Setup administration.
(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, type: scenario ? 'scenario' : 'mcq', level, topic, scenario, q, options, answer, explain, source: S(book, src) });
FFA.quizzes['gl/2J'] = [
  Q('q-2j-001', 'gl-2j-1', 'basic', 'When you enable an offering, what is enabled automatically?', ['Everything', 'Core functional areas and features', 'Nothing', 'Only optional areas'], 1, 'Optional ones need explicit opt-in.', 'oafsm', 'Overview of Configuring Offerings'),
  Q('q-2j-002', 'gl-2j-1', 'intermediate', 'An implementation project with two offerings: what can\'t you do?', ['Assign tasks', 'Export and import setup data', 'Monitor progress', 'Add tasks'], 1, 'Export and import fails with more than one offering.', 'oafsm', 'How You Use Implementation Projects to Manage Setup'),
  Q('q-2j-003', 'gl-2j-2', 'intermediate', 'Setup exported by functional area can be imported using…', ['An implementation project', 'The same offering or functional area', 'Either', 'CSV only'], 1, 'Methods can\'t be mixed.', 'oafsm', 'Overview of Setup Data Export and Import'),
  Q('q-2j-004', 'gl-2j-2', 'advanced', 'Which profile values are never exported?', ['Site', 'User level', 'Product', 'All'], 1, 'User level profile values are never exported.', 'oafsm', 'Key Information About Setup Data Export and Import Processes'),
  Q('q-2j-005', 'gl-2j-3', 'basic', 'Can archived accounting data be restored to Cloud ERP?', ['Yes', 'No', 'Within 30 days', 'With a service request'], 1, 'Archive is irreversible.', 'faigl', 'Archive the Accounting Data'),
  Q('q-2j-006', 'gl-2j-3', 'intermediate', 'Which period status is required for archive validation?', ['Open', 'Closed', 'Never Opened or Permanently Closed', 'Future Enterable'], 2, 'All periods in the fiscal year must be Never Opened or Permanently Closed.', 'faigl', 'Overview of Accounting Data Archive and Purge'),
  Q('q-2j-007', 'gl-2j-3', 'intermediate', 'Retention until purge must be…', ['Less than archive', 'Equal to or more than archive', 'Exactly 7', 'Unlimited'], 1, 'Purge duration ≥ archive duration.', 'faigl', 'Set Up the Archive and Purge Policies'),
];
})();
