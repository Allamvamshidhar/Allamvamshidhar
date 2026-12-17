// Section quiz for AP 1I Reports and analytics.
(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, type: scenario ? 'scenario' : 'mcq', level, topic, scenario, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src });
const PR = 'Oracle Fusion Payables Predefined Reports';
FFA.quizzes['ap/1I'] = [
  Q('q-ap-1i-001', 'ap-1i-1', 'basic', 'Which report lists unpaid invoices by aging period?', ['Payables Invoice Aging', 'Payables Invoice Register', 'Key Indicators', 'Cash Requirement'], 0, 'Supplier Balance Aging gives the supplier view.', 'fappp', PR),
  Q('q-ap-1i-002', 'ap-1i-1', 'intermediate', 'Which report finds receipts changed after invoices were matched to them?', ['Matching Detail', 'Matched and Modified Receipts', 'Credit Memo Matching', 'Matching Hold Detail'], 1, 'Useful when matched invoices suddenly go on hold.', 'fappp', PR),
  Q('q-ap-1i-003', 'ap-1i-2', 'basic', 'Which report forecasts immediate cash needs for payments?', ['Payment Register', 'Cash Requirement', 'Selected Installments', 'Discounts Taken and Lost'], 1, 'Run it against a PPR template before the run.', 'fappp', PR),
  Q('q-ap-1i-004', 'ap-1i-2', 'intermediate', 'Where do you make the PPR Status report run automatically?', ['Payment process profile', 'Manage Disbursement System Options', 'Manage Payment Options', 'Scheduled Processes only'], 1, 'Choose the format and Automatically submit at payment process request completion.', 'fappp', 'Payment Process Request Status Reports'),
  Q('q-ap-1i-005', 'ap-1i-3', 'intermediate', 'What should you run before the US 1099 Report?', ['US 1099 Invoice Exceptions (after accounting)', 'Cash Requirement', 'Trial Balance', 'Nothing'], 0, 'It lists paid distributions with wrong or missing 1099 data.', 'fappp', 'Overview of US 1099 Invoice Exceptions Report'),
  Q('q-ap-1i-006', 'ap-1i-3', 'advanced', 'How do you file one 1099 return for a tax reporting entity with several BUs?', ['Run once per BU and add up', 'Leave Business Unit blank when submitting', 'Merge the BUs', 'Use OTBI'], 1, 'Recurring schedules must be recreated with the new parameters.', 'fappp', 'Submit a Single 1099 Return for a Tax Reporting Entity'),
  Q('q-ap-1i-007', 'ap-1i-4', 'basic', 'Which subject area would you use to analyse unpaid amounts by due date?', ['Payables Payments - Disbursements Real Time', 'Payables Invoices - Installments Real Time', 'Payables Invoices - Withholding Real Time', 'GL Balances'], 1, 'Installments hold due dates and unpaid amounts.', 'fappp', 'Payables Subject Areas, Folders, and Attributes'),
];
})();
