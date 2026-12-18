// Section quiz for FA 2I.
(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, type: scenario ? 'scenario' : 'mcq', level, topic, scenario, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src });
const t = 'fa-2i-1';
FFA.quizzes['fa/2I'] = [
  Q('q-fa-2i-001', t, 'basic', 'Which security context applies to Assets?', ['Business unit', 'Data access set', 'Asset book', 'Ledger'], 2, 'Business units apply to Payables and Receivables.', 'faser', 'Data Access'),
  Q('q-fa-2i-002', t, 'intermediate', 'Which duty does Asset Accounting Manager have that Asset Accountant lacks?', ['Fixed Asset Transaction Management', 'Fixed Asset Administration', 'Fixed Asset Inquiry', 'Import Fixed Asset'], 1, 'Administration covers Assets setups.', 'oafrm', 'Asset Accounting Manager (Job Role)'),
  Q('q-fa-2i-003', t, 'intermediate', 'A user has Asset Accountant but sees no books. Likely cause?', ['Wrong ledger', 'No asset book data access granted', 'Depreciation not run', 'Missing CGU'], 1, 'Grant it in Manage Asset Book Data Access for Users.', 'faalm', 'Access Requirements for Transferring Assets to Another Book', 'New Vision US user.'),
  Q('q-fa-2i-004', t, 'advanced', 'After uploading book access, which process do you run?', ['Calculate Depreciation', 'Retrieve Latest LDAP Changes', 'Create Accounting', 'Post Mass Additions'], 1, 'Also Import User and Role Application Security Data.', 'faalm', 'Access Requirements for Transferring Assets to Another Book'),
  Q('q-fa-2i-005', t, 'basic', 'Which duty lets an Asset Accountant create accounting?', ['Subledger Accounting Manager', 'Functional Setups', 'Fixed Asset Reporting', 'Financials Folder Reporting'], 0, 'It also reviews journals and runs close exception reports.', 'oafrm', 'Asset Accountant (Job Role)'),
];
})();
