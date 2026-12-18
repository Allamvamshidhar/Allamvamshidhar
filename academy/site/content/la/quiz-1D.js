(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, topic, level, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src, scenario });
FFA.quizzes['la/1D'] = [
  Q('q-la-1d-001', 'la-1d-1', 'basic', 'What is the primary accounting classification of a revenue lease?', ['Operating Lease', 'Finance Lease', 'Exempt', 'Sales-type Lease'], 0, 'The asset type is Property.', 'faula', 'Create Revenue Leases'),
  Q('q-la-1d-002', 'la-1d-1', 'intermediate', 'Nonlease revenue is calculated over which dates?', ['Payment start to payment end', 'Lease start to lease end', 'Amortization start to lease end', 'Invoice date to due date'], 0, 'Lease revenue uses the lease dates.', 'faula', 'Create Payment Terms for Revenue Leases'),
  Q('q-la-1d-003', 'la-1d-1', 'basic', 'Where do revenue lease payments go for billing?', ['Receivables, through AutoInvoice import', 'Payables', 'Cash Management', 'Fixed Assets'], 0, 'Then run Create Accounting.', 'faula', 'Process Payments for Property Revenue Leases'),
  Q('q-la-1d-004', 'la-1d-1', 'intermediate', 'Which is NOT a default account for revenue lease payment terms?', ['Payables Clearing', 'Accrued Asset', 'Receivables Clearing', 'Revenue'], 0, 'Payables Clearing belongs to expense leases.', 'faula', 'Create Payment Terms for Revenue Leases'),
  Q('q-la-1d-005', 'la-1d-1', 'advanced', 'Receivables invoices don\'t show on an active revenue lease\'s schedules. What is missing?', ['Process Properties and Revenue Lease Actions from the payments and tieback links', 'A Payables supplier', 'The Reclassify Lease Liability option', 'A sweep run'], 0, 'Run it from both side-panel links.', 'faula', 'Generate Lease Schedules'),
  Q('q-la-1d-006', 'la-1d-1', 'intermediate', 'How long can a property code be?', ['11 characters', '30 characters', '5 characters', 'Unlimited'], 0, 'Unique for its parent.', 'faula', 'Import Properties'),
  Q('q-la-1d-007', 'la-1d-1', 'intermediate', 'Can you change the amortization start date of a new revenue lease?', ['No, it defaults to the lease start date', 'Yes, any date', 'Only to before lease start', 'Only by import'], 0, 'Stated on the revenue lease page.', 'faula', 'Create Revenue Leases'),
  Q('q-la-1d-008', 'la-1d-1', 'advanced', 'Which process type does Process Accruals for Property Revenue Leases use?', ['Revenue Accruals', 'Accruals', 'Lease Payments', 'Sweep Accounting'], 0, 'With To Period and Accrual Date.', 'faula', 'Process Accruals for Property Revenue Leases'),
];
})();
