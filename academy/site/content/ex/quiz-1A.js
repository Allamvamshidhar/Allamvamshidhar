(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, topic, level, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src, scenario });
FFA.quizzes['ex/1A'] = [
  Q('q-ex-1a-001', 'ex-1a-1', 'basic', 'What supplies the list of expense types on a report?', ['The expense template', 'The ledger', 'The supplier', 'The bank'], 0, 'Picked at entry.', 'fawde', "What's an expense template?"),
  Q('q-ex-1a-002', 'ex-1a-1', 'intermediate', 'Can a personal itemization line be split across projects?', ['No', 'Yes', 'Only by amount', 'Only by percent'], 0, 'Business lines only.', 'fawde', 'How You Split Expenses'),
  Q('q-ex-1a-003', 'ex-1a-1', 'intermediate', 'How far back does duplicate detection look?', ['Six months of the employee\'s expenses', 'One week', 'All history', 'Current report only'], 0, 'Amount, date, currency, type, merchant…', 'fawde', 'Detection of Duplicate Expenses'),
  Q('q-ex-1a-004', 'ex-1a-2', 'intermediate', 'What happens on Complete Audit with short-paid lines?', ['The report splits into approved and short-paid reports', 'The whole report is rejected', 'Nothing', 'It is paid in full'], 0, 'Short-paid returns to the employee.', 'fawde', 'Can I reject part of an expense report?'),
  Q('q-ex-1a-005', 'ex-1a-2', 'advanced', 'Can an auditor change the expense type of a mileage item?', ['No', 'Yes', 'Only with approval', 'Only for per diem'], 0, 'Nor project information.', 'fawde', 'Overview of the Audit Expense Report'),
  Q('q-ex-1a-006', 'ex-1a-2', 'intermediate', 'Which process checks and releases payment holds?', ['Process Expense Report Reimbursement', 'Create Accounting', 'Import Payables Invoices', 'Close Period'], 0, 'Receipts received, waived or declared.', 'fawde', 'Expense Report Payment Hold Rules'),
  Q('q-ex-1a-007', 'ex-1a-2', 'advanced', 'Which setting lets auditing start before manager approval?', ['Expense Report Audit Approval = In parallel with manager approval', 'Receipt required', 'Wait days', 'Both Pay'], 0, 'Manage Expenses System Options.', 'fawde', 'Audit Actions'),
  Q('q-ex-1a-008', 'ex-1a-3', 'basic', 'Where does Process Expense Reimbursement put payment requests?', ['Payables Open Invoice Interface', 'GL interface', 'Receivables', 'Cash Management'], 0, 'Header per report, line per item.', 'fawde', 'How Expense Report Payment Requests Are Processed'),
  Q('q-ex-1a-009', 'ex-1a-3', 'intermediate', 'A Both Pay report has card lines for two cards. Which reports are created?', ['.1 and .2 card issuer reports', 'One combined', 'None', 'A credit memo'], 0, 'One per card.', 'fawde', 'How Expense Report Payment Requests Are Processed'),
];
})();
