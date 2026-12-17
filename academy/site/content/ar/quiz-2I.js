// Section quiz for AR 2I.
(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, type: scenario ? 'scenario' : 'mcq', level, topic, scenario, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src });
FFA.quizzes['ar/2I'] = [
  Q('q-ar-2i-001', 'ar-2i-1', 'basic', 'Which role handles receiving and applying customer payments?', ['Billing Specialist Segregated Role', 'Accounts Receivable Specialist', 'Credit Manager', 'Billing Manager Segregated Role'], 1, 'Including cash handling and remittance advice.', 'oafrm', 'Accounts Receivable Specialist (Job Role)'),
  Q('q-ar-2i-002', 'ar-2i-1', 'basic', 'Which role sets credit limits and authorizes credit exceptions?', ['Accounts Receivable Manager', 'Credit Manager', 'Billing Manager Segregated Role', 'AR Specialist'], 1, 'Also defines credit policies.', 'oafrm', 'Credit Manager (Job Role)'),
  Q('q-ar-2i-003', 'ar-2i-1', 'intermediate', 'Which role creates and manages receivables transactions in the segregated set?', ['AR Specialist Segregated Role', 'Billing Manager Segregated Role', 'AR Manager Segregated Role', 'Credit Manager'], 1, 'The AR Manager segregated role covers receipts and setup.', 'oafrm', 'Billing Manager Segregated Role (Job Role)'),
  Q('q-ar-2i-004', 'ar-2i-1', 'advanced', 'Does the standard Accounts Receivable Specialist inherit Billing Management?', ['No', 'Yes', 'Only with a profile option', 'Only in some business units'], 1, 'Use the segregated roles to split billing from cash.', 'oafrm', 'Accounts Receivable Specialist (Job Role)', 'Vision India wants billing and cash separated.'),
  Q('q-ar-2i-005', 'ar-2i-1', 'intermediate', 'What does the Accounts Receivable Manager Segregated Role cover?', ['Billing only', 'Receipts, customer setup, accounting and receivables setup', 'Credit', 'Revenue only'], 1, 'Transactions sit with the billing segregated roles.', 'oafrm', 'Accounts Receivable Manager Segregated Role (Job Role)'),
  Q('q-ar-2i-006', 'ar-2i-1', 'basic', 'What is the Billing Specialist Segregated Role responsible for?', ['Customer payments', 'Customer billing', 'Credit', 'Setup'], 1, 'Oracle describes it as managing customer billing.', 'oafrm', 'Billing Specialist Segregated Role (Job Role)'),
];
})();
