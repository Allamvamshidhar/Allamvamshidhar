// Budgetary Control and Encumbrance topic map. Source: Using Financials for the Public Sector (faups) 26D, Budgetary Control chapters. Topics: [id, title, level].
FFA.modules.push({
  id: 'bc', title: 'Budgetary Control and Encumbrance', order: 10, release: '26D',
  summary: 'Checking spending against budgets in real time (Budgetary Control) and recording commitments and obligations in GL (encumbrance accounting): setup, control budgets, funds checks, reporting and year-end carry forward.',
  sections: [
    { id: '1A', title: 'Concepts and enablement', path: 'config', topics: [
      ['bc-1a-1', 'Budgetary Control versus encumbrance accounting: which do you need?', 'basic'],
      ['bc-1a-2', 'Enabling Budgetary Control: filter, date rule, failure options', 'intermediate'],
    ] },
    { id: '1B', title: 'Control budgets', path: 'config', topics: [
      ['bc-1b-1', 'Control budget options and account hierarchies', 'intermediate'],
      ['bc-1b-2', 'Which control budget applies, and budget period statuses', 'advanced'],
    ] },
    { id: '1C', title: 'Budgets and funds checks', path: 'process', topics: [
      ['bc-1c-1', 'Loading budgets and budget transfers', 'intermediate'],
      ['bc-1c-2', 'Funds check results, failures and corrective actions', 'intermediate'],
    ] },
    { id: '1D', title: 'Encumbrance, reporting and year end', path: 'process', topics: [
      ['bc-1d-1', 'Encumbrance accounting and invoice encumbrance', 'intermediate'],
      ['bc-1d-2', 'Budget monitor and Budgetary Control reports', 'basic'],
      ['bc-1d-3', 'Budget end process and purchase order carry forward', 'advanced'],
    ] },
  ],
});
