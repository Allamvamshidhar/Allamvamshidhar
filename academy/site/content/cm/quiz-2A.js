// Section quiz for CM 2A.
(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, type: scenario ? 'scenario' : 'mcq', level, topic, scenario, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src });
const P = 'Cash Management Profile Options';
FFA.quizzes['cm/2A'] = [
  Q('q-cm-2a-001', 'cm-2a-1', 'basic', 'Which task list holds the bank rapid implementation tasks?', ['Define Cash Management', 'Define Financials Configuration for Rapid Implementation', 'Define Payables', 'Define Common Applications Configuration'], 1, 'Create… in Spreadsheet, then Upload Banks, Branches, and Accounts.', 'fairp', 'Overview of Cash Management Rapid Implementation'),
  Q('q-cm-2a-002', 'cm-2a-1', 'intermediate', 'What file does the rapid implementation spreadsheet generate?', ['CSV', 'XML', 'ZIP of CSVs', 'XLSX'], 1, 'Upload that XML.', 'fairp', 'Overview of Cash Management Rapid Implementation'),
  Q('q-cm-2a-003', 'cm-2a-2', 'intermediate', 'What is the default of Journal Reconciliation Enabled?', ['No', 'Yes', 'Null', 'By user'], 1, 'It can be set to No only if no journals have been reconciled.', 'fairp', P),
  Q('q-cm-2a-004', 'cm-2a-2', 'advanced', 'Disable Country Specific Bank Validations is set to Yes. Which check still applies?', ['IBAN check digit', 'Bank account number is required', 'Branch number format', 'Bank code format'], 1, 'Uniqueness and the required account number still apply.', 'fairp', P),
  Q('q-cm-2a-005', 'cm-2a-2', 'intermediate', 'An employee enters a bank account without a bank name, and Use Existing Banks and Branches is No. What name is used?', ['UNKNOWN', 'CE_EMP_UNSPECIFIED_BANK', 'Blank', 'The employer\'s bank'], 1, 'Branch: CE_EMP_UNSPECIFIED_BRANCH.', 'fairp', P),
];
})();
