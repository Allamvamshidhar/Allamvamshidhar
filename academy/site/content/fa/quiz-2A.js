// Section quiz for FA 2A.
(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, type: scenario ? 'scenario' : 'mcq', level, topic, scenario, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src });
FFA.quizzes['fa/2A'] = [
  Q('q-fa-2a-001', 'fa-2a-1', 'basic', 'Which flexfield groups assets by financial information?', ['Asset Key', 'Asset Category', 'Location', 'Accounting'], 1, 'Asset Key groups by non-financial information.', 'faias', 'Asset Category Key Flexfield'),
  Q('q-fa-2a-002', 'fa-2a-1', 'intermediate', 'You don\'t plan to use the asset key. What must you still do?', ['Nothing', 'Define at least one segment without validation', 'Define seven segments', 'Disable it in system controls'], 1, 'System controls need the structure.', 'faias', 'Asset Key Flexfield'),
  Q('q-fa-2a-003', 'fa-2a-1', 'intermediate', 'Which segment is required in the Location flexfield?', ['Country', 'State', 'Building', 'Room'], 1, 'Plus up to six other segments.', 'faias', 'Location Flexfield'),
  Q('q-fa-2a-004', 'fa-2a-1', 'advanced', 'Which workbook task should you use to add categories after go-live?', ['Create Fixed Assets Configuration in Spreadsheet', 'Update Fixed Assets Configuration in Spreadsheet', 'Manage Asset Books only', 'FBDI'], 1, 'The Create workbook is for initial setup only.', 'faias', 'Overview of Assets Rapid Implementation'),
  Q('q-fa-2a-005', 'fa-2a-1', 'basic', 'Can you change the category flexfield after entering assets?', ['Yes', 'No', 'Only segment names', 'Only in tax books'], 1, 'Plan it carefully.', 'faias', 'Asset Category Key Flexfield'),
  Q('q-fa-2a-006', 'fa-2a-2', 'intermediate', 'What must the Asset Category DFF context value match?', ['The category description', 'The concatenated category combination exactly', 'The book name', 'Any text'], 1, 'Separator, spelling and case must match.', 'faias', 'Asset Category Descriptive Flexfield'),
  Q('q-fa-2a-007', 'fa-2a-2', 'advanced', 'Which flexfield code holds assignment-level attributes?', ['FA_ADDITIONS', 'FA_DISTRIBUTION_HISTORY', 'FA_CATEGORIES', 'FA_BOOKS'], 1, 'Deploy it after adding segments.', 'faias', 'Set Up Descriptive Flexfields for Asset Assignments'),
  Q('q-fa-2a-008', 'fa-2a-2', 'advanced', 'Required DFF segments must be entered before adding assets. Which option should stay off?', ['Allow amortized changes', 'Default status to Post for Payables invoice lines', 'Allow physical inventory', 'Allow revaluation'], 1, 'Lines would post without the required values.', 'faias', 'Assets Descriptive Flexfields'),
];
})();
