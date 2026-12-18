// Advanced Collections topic map. Sources: Using Receivables Credit to Cash (faofc) ch. 10 and Implementing Receivables Credit to Cash (fairp) 26D. Topics: [id, title, level].
FFA.modules.push({
  id: 'co', title: 'Advanced Collections', order: 12, release: '26D',
  summary: 'Collecting overdue receivables: the collector work area, payments, disputes, promises to pay, dunning, scoring formulas, strategies, and collections metrics and reports.',
  sections: [
    { id: '1A', title: 'Collector work', path: 'process', topics: [
      ['co-1a-1', 'The Collections work area, dashboard and work statuses', 'basic'],
      ['co-1a-2', 'Taking payments, raising disputes and adjustments', 'basic'],
      ['co-1a-3', 'Promises to pay and case folders', 'intermediate'],
      ['co-1a-4', 'Dunning: aged and staged letters', 'intermediate'],
    ] },
    { id: '1B', title: 'Setup', path: 'config', topics: [
      ['co-1b-1', 'Collections preferences, aging methods and collectors', 'intermediate'],
      ['co-1b-2', 'Scoring formulas, strategies and tasks', 'advanced'],
      ['co-1b-3', 'Scoring and strategy assignments by segment', 'advanced'],
    ] },
    { id: '1C', title: 'Measure', path: 'process', topics: [
      ['co-1c-1', 'Metrics: CEI, DSO, weighted averages and promises', 'intermediate'],
      ['co-1c-2', 'Collections reports', 'basic'],
    ] },
  ],
});
