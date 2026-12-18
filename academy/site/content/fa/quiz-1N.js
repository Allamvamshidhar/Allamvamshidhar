// Section quiz for FA 1N.
(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, type: scenario ? 'scenario' : 'mcq', level, topic, scenario, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src });
FFA.quizzes['fa/1N'] = [
  Q('q-fa-1n-001', 'fa-1n-1', 'basic', 'Where do you run Assets predefined reports?', ['Asset Inquiry', 'Scheduled Processes', 'Manage Asset Books', 'Review Journal Entries'], 1, 'From the Navigator.', 'faalm', 'Oracle Assets Predefined Reports'),
  Q('q-fa-1n-002', 'fa-1n-1', 'intermediate', 'Which report shows additions with their invoice lines?', ['Asset Additions Report', 'Additions by Source Report', 'Cost Summary Report', 'Asset Register'], 1, 'Sorted and totalled by source.', 'faalm', 'Assets Transaction Reports'),
  Q('q-fa-1n-003', 'fa-1n-1', 'intermediate', 'Which report lists period depreciation by expense and reserve account?', ['Reserve Detail', 'Journal Entry Reserve Ledger', 'Cost Detail', 'CIP Summary'], 1, 'Grouped by balancing segment and cost center too.', 'faalm', 'Assets Reconciliation Reports'),
  Q('q-fa-1n-004', 'fa-1n-1', 'advanced', 'How do you reconcile Assets journals to GL batches?', ['Compare Cost Detail with GL', 'Match the GL Unposted Journals Report with the SLA Account Analysis report', 'Run Post Mass Additions Report', 'Not possible'], 1, 'Batch totals should agree.', 'faalm', 'Assets Reconciliation Reports'),
  Q('q-fa-1n-005', 'fa-1n-1', 'intermediate', 'Which report runs only for closed periods?', ['Cost Summary', 'Asset Cost and Reserve Report', 'Asset Additions', 'Journal Entry Reserve Ledger'], 1, 'At asset or cost center level.', 'faalm', 'Assets Reconciliation Reports'),
  Q('q-fa-1n-006', 'fa-1n-1', 'basic', 'Which group report supports Canadian CCA?', ['Group Asset Detail', 'Group Asset Listing', 'Group Asset Summary', 'Asset Register'], 1, 'Detail and Summary support Indian income tax.', 'faalm', 'Assets Group Reports'),
  Q('q-fa-1n-007', 'fa-1n-1', 'intermediate', 'Which OTBI subject area suits asset balances?', ['Fixed Assets - Asset Balances Real Time', 'General Ledger - Balances', 'Payables Invoices', 'Fixed Assets - Leases'], 0, 'Each subject area has one fact folder.', 'faalm', 'Assets Subject Areas, Folders, and Attributes'),
  Q('q-fa-1n-008', 'fa-1n-2', 'basic', 'Can a closed depreciation period be reopened?', ['Yes', 'No', 'Only by admin', 'Only in tax books'], 1, 'Enter all transactions before closing.', 'faalm', 'How Depreciation Is Calculated'),
  Q('q-fa-1n-009', 'fa-1n-2', 'intermediate', 'A book has leases. What must run before the period can close?', ['Generate Invoices', 'Calculate Lease Expenses', 'Terminate leases', 'Mass Copy'], 1, 'Lease interest and expense must be calculated for all lease assets.', 'faalm', 'Guidelines for Classifying Leases'),
  Q('q-fa-1n-010', 'fa-1n-2', 'advanced', 'You add a transaction after depreciation ran without close. What happens?', ['It\'s blocked', 'That asset\'s depreciation rolls back; run depreciation again', 'Next period only', 'GL is updated'], 1, 'Run again with close when complete.', 'faalm', 'How can I execute additional transactions after processing depreciation?'),
];
})();
