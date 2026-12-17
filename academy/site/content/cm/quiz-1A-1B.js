// Section quizzes for CM 1A and 1B.
(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, type: scenario ? 'scenario' : 'mcq', level, topic, scenario, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src });
const BA = 'How Bank, Branch, and Account Components Work Together', CA = 'Considerations When You Create Accounts';
FFA.quizzes['cm/1A'] = [
  Q('q-cm-1a-001', 'cm-1a-1', 'basic', 'Which dashboard infotile shows accounts below their target balance?', ['Cash Balance', 'At Risk', 'Unreconciled', 'Missing Statements'], 1, 'It shows the deficit and the number of accounts below target.', 'faofc', 'Overview of the Cash Management Dashboard'),
  Q('q-cm-1a-002', 'cm-1a-2', 'intermediate', 'Why give each bank account its own GL cash account?', ['Required by tax', 'It makes book-to-bank reconciliation easier', 'For payroll only', 'To avoid revaluation'], 1, 'Record all the account\'s cash transactions on it.', 'fairp', CA),
  Q('q-cm-1a-003', 'cm-1a-2', 'intermediate', 'How are Payroll bank accounts identified?', ['By business unit', 'By legal entity', 'By ledger', 'By user'], 1, 'Payables and Receivables accounts are identified by BU.', 'faofc', BA),
];
FFA.quizzes['cm/1B'] = [
  Q('q-cm-1b-001', 'cm-1b-1', 'basic', 'What is the setup order?', ['Account, branch, bank', 'Bank, branch, account', 'Branch, bank, account', 'Any order'], 1, 'The account is created on a branch.', 'faofc', BA),
  Q('q-cm-1b-002', 'cm-1b-1', 'intermediate', 'What must you add first for a Payables or Receivables bank account?', ['Payment documents', 'Business Unit Access', 'A GL date', 'A payment method'], 1, 'Then the BUs can use the account.', 'faofc', BA),
  Q('q-cm-1b-003', 'cm-1b-2', 'advanced', 'Which BUs can be given access to a bank account?', ['Any BU', 'Only BUs on the same ledger as the owning legal entity', 'Only the BU that created it', 'Only payment BUs'], 1, 'Access is checked against the ledger.', 'fairp', CA),
  Q('q-cm-1b-004', 'cm-1b-2', 'intermediate', 'Secure bank account by users and roles is No. Do Payables users still need the BU?', ['No', 'Yes', 'Only for payments', 'Only for transfers'], 1, 'BU access always applies for Payables and Receivables.', 'fairp', CA),
  Q('q-cm-1b-005', 'cm-1b-2', 'advanced', 'Which privilege is needed to change bank account user and role security?', ['CE_MANAGE_BANK_ACCOUNT_PRIV', 'CE_MANAGE_BANK_ACCOUNT_SECURITY_PRIV', 'AP_EDIT_PAYABLES_INVOICE_PRIV', 'None'], 1, 'Remove it from a copied duty role to hide the Security tab.', 'fairp', CA),
  Q('q-cm-1b-006', 'cm-1b-3', 'intermediate', 'A bank is in Fusion but not in the latest Zengin files. What does the upload do?', ['End dates it', 'Prefixes it Deleted', 'Leaves it; you decide whether to end date it', 'Deletes it'], 2, 'Review ZenginResults.txt.', 'faofc', 'Bulk Maintenance of Banks and Bank Branches in Japan'),
  Q('q-cm-1b-007', 'cm-1b-3', 'basic', 'What is the record limit per Import Management job?', ['5,000', '50,000', '500,000', 'No limit'], 1, 'Split larger files or use the External Cloud Data Loader Client.', 'faofc', 'How You Upload Addresses for Existing Banks and Bank Branches'),
];
})();
