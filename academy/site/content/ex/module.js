// Expenses topic map. Sources: Using Expenses (fawde) and Implementing Expenses (faiex) 26D. Topics: [id, title, level].
FFA.modules.push({
  id: 'ex', title: 'Expenses', order: 11, release: '26D',
  summary: 'Employee expense reports from entry to reimbursement through Payables: approval, audit, receipts and holds, cash advances, corporate cards, spend authorizations, policies and expense accounting.',
  sections: [
    { id: '1A', title: 'Expense reports', path: 'process', topics: [
      ['ex-1a-1', 'Entering expenses: templates, types, itemizing, splitting, duplicates', 'basic'],
      ['ex-1a-2', 'Approval, audit, receipts and payment holds', 'intermediate'],
      ['ex-1a-3', 'Reimbursement: from expense report to Payables payment request', 'intermediate'],
    ] },
    { id: '1B', title: 'Advances, cards and authorizations', path: 'process', topics: [
      ['ex-1b-1', 'Cash advances', 'intermediate'],
      ['ex-1b-2', 'Corporate cards: Individual, Company and Both Pay', 'advanced'],
      ['ex-1b-3', 'Spend authorizations', 'basic'],
    ] },
    { id: '1C', title: 'Setup', path: 'config', topics: [
      ['ex-1c-1', 'Expense policies, approval rules and audit selection rules', 'intermediate'],
      ['ex-1c-2', 'How expense item accounting is derived', 'advanced'],
    ] },
  ],
});
