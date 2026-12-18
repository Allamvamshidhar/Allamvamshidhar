// Tax topic map, see docs/TAX_TOPIC_MAP.md. Topics: [id, title, level].
FFA.modules.push({
  id: 'tx', title: 'Tax', order: 9, release: '26D',
  summary: 'Oracle Fusion Tax for transaction taxes and withholding: how tax is determined, the regime-to-rate setup, parties and products, tax rules, tax on Payables and Receivables, and tax reporting.',
  sections: [
    { id: '1A', title: 'How tax is decided', path: 'process', topics: [
      ['tx-1a-1', 'The tax determination process, step by step', 'basic'],
      ['tx-1a-2', 'Tax point basis: when tax is reported', 'intermediate'],
    ] },
    { id: '1B', title: 'Regime to rate', path: 'config', topics: [
      ['tx-1b-1', 'Tax regimes, taxes, statuses and jurisdictions', 'basic'],
      ['tx-1b-2', 'Tax rates and tax recovery rates', 'intermediate'],
      ['tx-1b-3', 'Minimum tax configuration and setup workbooks', 'intermediate'],
      ['tx-1b-4', 'Configuration options, controls and defaults, rounding, inclusive taxes', 'advanced'],
    ] },
    { id: '1C', title: 'Parties, products and exemptions', path: 'config', topics: [
      ['tx-1c-1', 'Party tax profiles and tax registrations', 'intermediate'],
      ['tx-1c-2', 'Fiscal classifications', 'advanced'],
      ['tx-1c-3', 'Tax exemptions and tax exceptions', 'intermediate'],
    ] },
    { id: '1D', title: 'Tax rules', path: 'config', topics: [
      ['tx-1d-1', 'Tax rule types, qualifiers and processing order', 'advanced'],
      ['tx-1d-2', 'Determining factor sets, condition sets and tax zones', 'advanced'],
      ['tx-1d-3', 'Testing with the Tax Simulator', 'intermediate'],
    ] },
    { id: '1E', title: 'Tax on transactions', path: 'process', topics: [
      ['tx-1e-1', 'Payables: recovery, self-assessment and overrides', 'intermediate'],
      ['tx-1e-2', 'Receivables: tax on invoices, credit memos and adjustments', 'intermediate'],
      ['tx-1e-3', 'Withholding tax', 'intermediate'],
      ['tx-1e-4', 'Tax accounting', 'intermediate'],
    ] },
    { id: '1F', title: 'Tax reporting', path: 'process', topics: [
      ['tx-1f-1', 'Tax Reporting Ledger, registers and reconciliation', 'intermediate'],
      ['tx-1f-2', 'Tax box allocations and returns', 'advanced'],
    ] },
  ],
});
