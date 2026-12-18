// Lease Accounting topic map. Sources: Using Lease Accounting (faula) and Implementing Lease Accounting (faila) 26D. Topics: [id, title, level].
FFA.modules.push({
  id: 'la', title: 'Lease Accounting', order: 14, release: '26D',
  summary: 'IFRS 16 and ASC 842 leases in Oracle Lease Accounting: creating expense leases, schedules and activation, payments to Payables, accounting, amendments, options and terminations, revenue leases, setup and reports.',
  sections: [
    { id: '1A', title: 'Expense leases', path: 'process', topics: [
      ['la-1a-1', 'What Lease Accounting does and the lease statuses', 'basic'],
      ['la-1a-2', 'Creating an expense lease: classification, amortization and discount rate', 'intermediate'],
      ['la-1a-3', 'Assets, payment terms and payment increases', 'intermediate'],
      ['la-1a-4', 'Options, milestones, rights and obligations', 'basic'],
    ] },
    { id: '1B', title: 'Process and account', path: 'process', topics: [
      ['la-1b-1', 'Validate, generate schedules and activate', 'intermediate'],
      ['la-1b-2', 'Payments, accruals and liability reclassification', 'intermediate'],
      ['la-1b-3', 'Lease accounting events, Create Accounting and errors', 'advanced'],
    ] },
    { id: '1C', title: 'Lease lifecycle', path: 'process', topics: [
      ['la-1c-1', 'Lease amendments: scope increase, decrease and no change', 'advanced'],
      ['la-1c-2', 'Options, terminations, impairments and supplier changes', 'advanced'],
    ] },
    { id: '1D', title: 'Revenue leases', path: 'process', topics: [
      ['la-1d-1', 'Property revenue leases and properties', 'intermediate'],
    ] },
    { id: '1E', title: 'Setup and reports', path: 'config', topics: [
      ['la-1e-1', 'Setup: features, system options, discount rates and templates', 'intermediate'],
      ['la-1e-2', 'Bulk imports, the dashboard and lease reports', 'basic'],
    ] },
  ],
});
