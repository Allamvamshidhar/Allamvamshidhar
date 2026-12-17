// Section quizzes for CM 2E, 2F and 2G.
(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, type: scenario ? 'scenario' : 'mcq', level, topic, scenario, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src });
const C = 'How You Set Up Cash Positioning and Forecasting';
FFA.quizzes['cm/2E'] = [
  Q('q-cm-2e-001', 'cm-2e-1', 'basic', 'What is the default Extraction Duration?', ['Last 6 months', 'Last 1 year', 'Last 2 years', 'Last 3 years'], 2, 'Transactions dated within the duration are extracted.', 'fairp', C),
  Q('q-cm-2e-002', 'cm-2e-1', 'intermediate', 'What does Balance Date Threshold Days control?', ['Extraction days', 'Days before a missing bank statement is reported', 'Float days', 'Forecast horizon'], 1, 'The default is 2.', 'fairp', C),
  Q('q-cm-2e-003', 'cm-2e-1', 'intermediate', 'No transaction calendar is set. Which days are business days?', ['Monday to Friday', 'All 7 days', 'None', 'From the GL calendar'], 1, 'Every day is considered a business day.', 'fairp', C),
];
FFA.quizzes['cm/2F'] = [
  Q('q-cm-2f-001', 'cm-2f-1', 'intermediate', 'Embedded Banking Services is available for which customers?', ['Global', 'US and Canada', 'EU only', 'India'], 1, 'It\'s in controlled availability with a promotion code.', 'facsf', 'Embedded Banking Services'),
  Q('q-cm-2f-002', 'cm-2f-1', 'advanced', 'For which accounts are real-time balances shown?', ['All', 'Accounts with prior-day bank statements', 'Payroll only', 'Intraday accounts'], 1, 'Real-time balances need a prior-day statement for the account.', 'facsf', 'Embedded Banking Services'),
];
FFA.quizzes['cm/2G'] = [
  Q('q-cm-2g-001', 'cm-2g-1', 'intermediate', 'Which duty role covers lookups and profile options for Cash Management?', ['Bank Statement and Reconciliation', 'Cash Management Administration', 'Cash Position Inquiry Assistant', 'Import Bank Statement'], 1, 'It also covers system parameters and descriptive flexfields.', 'oafrm', 'Cash Manager (Job Role)'),
  Q('q-cm-2g-002', 'cm-2g-1', 'intermediate', 'What is the default of Secure Bank Account by Users and Roles?', ['Yes', 'No', 'By BU', 'Null'], 1, 'Changing it needs CE_MANAGE_BANK_ACCOUNT_SECURITY_PRIV.', 'fairp', 'Considerations When You Create Accounts'),
];
})();
