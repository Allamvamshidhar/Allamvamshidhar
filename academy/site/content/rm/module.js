// Revenue Management topic map. Source: Using Revenue Management (fafrm) 26D. Topics: [id, title, level].
FFA.modules.push({
  id: 'rm', title: 'Revenue Management', order: 13, release: '26D',
  summary: 'ASC 606 and IFRS 15 revenue: contracts and performance obligations, standalone selling prices and allocation, recognition, contract changes, contract accounting, setup, integration and reports.',
  sections: [
    { id: '1A', title: 'How it works', path: 'process', topics: [
      ['rm-1a-1', 'What Revenue Management does: the five steps', 'basic'],
      ['rm-1a-2', 'Standalone selling prices and allocation', 'intermediate'],
      ['rm-1a-3', 'Recognizing revenue: satisfaction methods, models and events', 'intermediate'],
      ['rm-1a-4', 'Contract changes, revisions and discards', 'advanced'],
    ] },
    { id: '1B', title: 'Accounting', path: 'process', topics: [
      ['rm-1b-1', 'Contract asset, liability and clearing: the entries', 'intermediate'],
      ['rm-1b-2', 'Residual balance write-off and sweeping errors', 'advanced'],
    ] },
    { id: '1C', title: 'Setup', path: 'config', topics: [
      ['rm-1c-1', 'Source document types, system options and profile options', 'intermediate'],
      ['rm-1c-2', 'Pricing dimensions, SSP profiles and effective periods', 'advanced'],
      ['rm-1c-3', 'Identification rules, satisfaction plans and templates', 'advanced'],
    ] },
    { id: '1D', title: 'Integrate and report', path: 'process', topics: [
      ['rm-1d-1', 'Integration with Receivables, Order Management and data import', 'intermediate'],
      ['rm-1d-2', 'Contracts needing attention and Revenue Management reports', 'basic'],
    ] },
  ],
});
