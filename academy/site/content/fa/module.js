// Fixed Assets topic map (approved 2026-12-17, see docs/FA_SLA_SCENARIOS_TOPIC_MAP.md). Topics: [id, title, level].
FFA.modules.push({
  id: 'fa', title: 'Fixed Assets', order: 6, release: '26D',
  summary: 'Asset books, additions and Mass Additions from Payables, adjustments, depreciation, transfers, tax books, retirements, CIP, group assets, leases, impairment, revaluation, physical inventory, approvals and period close in Oracle Fusion Cloud Assets.',
  sections: [
    { id: '1A', title: 'Assets foundations', path: 'process', topics: [
      ['fa-1a-1', 'Asset lifecycle, the Assets landing page and the watchlist', 'basic'],
      ['fa-1a-2', 'How Assets accounting works: Create Accounting for Assets, SLA, journal review', 'intermediate'],
    ] },
    { id: '1B', title: 'Adding assets', path: 'process', topics: [
      ['fa-1b-1', 'Adding assets manually: CIP, capitalized, expensed, draft mode', 'basic'],
      ['fa-1b-2', 'Mass Additions from Payables: queues, split, merge, post', 'intermediate'],
      ['fa-1b-3', 'Assets from receipts (expense and inventory) and from Project Costing', 'advanced'],
      ['fa-1b-4', 'Legacy conversion and source line preparation in workbooks', 'intermediate'],
      ['fa-1b-5', 'Fixing posting errors', 'intermediate'],
      ['fa-1b-6', 'Assets in secondary ledgers and reporting currencies', 'advanced'],
    ] },
    { id: '1C', title: 'Adjustments', path: 'process', topics: [
      ['fa-1c-1', 'Adjusting cost, life, method and category', 'intermediate'],
      ['fa-1c-2', 'Source lines and source line transfers (CIP to capitalized)', 'intermediate'],
      ['fa-1c-3', 'Suspending depreciation, unplanned depreciation, units of production', 'advanced'],
      ['fa-1c-4', 'Mass adjustments, depreciation rules and descriptive details', 'intermediate'],
    ] },
    { id: '1D', title: 'Depreciation', path: 'process', topics: [
      ['fa-1d-1', 'How depreciation is calculated and reviewed; transactions after depreciation', 'intermediate'],
      ['fa-1d-2', 'Deferred depreciation, subcomponents and depreciation override', 'advanced'],
      ['fa-1d-3', 'What-if depreciation analysis', 'intermediate'],
      ['fa-1d-4', 'Worked example: first-year depreciation by days, then every period to end of life', 'basic'],
    ] },
    { id: '1E', title: 'Transfers', path: 'process', topics: [
      ['fa-1e-1', 'Transfers, assignment changes and unit adjustments', 'basic'],
      ['fa-1e-2', 'Transferring assets to another book (same or different ledger)', 'advanced'],
    ] },
    { id: '1F', title: 'Tax books', path: 'process', topics: [
      ['fa-1f-1', 'Tax books: initial and periodic mass copy, previous-year tax import', 'intermediate'],
    ] },
    { id: '1G', title: 'Retirements', path: 'process', topics: [
      ['fa-1g-1', 'Retiring assets: full, partial, cost and units; gain or loss', 'basic'],
      ['fa-1g-2', 'Reinstating retirements', 'intermediate'],
      ['fa-1g-3', 'Mass retirements and installed base synchronization', 'advanced'],
    ] },
    { id: '1H', title: 'Construction in process', path: 'process', topics: [
      ['fa-1h-1', 'CIP: capitalize and reverse capitalize', 'intermediate'],
    ] },
    { id: '1I', title: 'Group assets', path: 'process', topics: [
      ['fa-1i-1', 'Group assets and member assets', 'advanced'],
    ] },
    { id: '1J', title: 'Leases', path: 'process', topics: [
      ['fa-1j-1', 'Leased assets: create, classify, interest', 'advanced'],
      ['fa-1j-2', 'Lease payment invoices and lease termination', 'advanced'],
    ] },
    { id: '1K', title: 'Impairment and revaluation', path: 'process', topics: [
      ['fa-1k-1', 'Impairments and impairment reversals', 'advanced'],
      ['fa-1k-2', 'Revaluation', 'advanced'],
    ] },
    { id: '1L', title: 'Physical inventory', path: 'process', topics: [
      ['fa-1l-1', 'Physical inventory', 'intermediate'],
    ] },
    { id: '1M', title: 'Approvals and Transaction Console', path: 'process', topics: [
      ['fa-1m-1', 'Asset transaction approvals', 'advanced'],
      ['fa-1m-2', 'Transaction Console', 'intermediate'],
    ] },
    { id: '1N', title: 'Reports and period close', path: 'process', topics: [
      ['fa-1n-1', 'Reports, reconciliation reports and OTBI', 'intermediate'],
      ['fa-1n-2', 'Assets period close: depreciation, accounting, reconciliation to GL', 'intermediate'],
    ] },
    { id: '2A', title: 'Rapid implementation and flexfields', path: 'config', topics: [
      ['fa-2a-1', 'Rapid implementation and the three key flexfields (category, asset key, location)', 'intermediate'],
      ['fa-2a-2', 'Descriptive flexfields and assignment attributes', 'advanced'],
    ] },
    { id: '2B', title: 'Locations', path: 'config', topics: [
      ['fa-2b-1', 'Asset locations and deriving location from the Payables ship-to', 'intermediate'],
    ] },
    { id: '2C', title: 'System controls and asset books', path: 'config', topics: [
      ['fa-2c-1', 'System controls, corporate and tax books, rule-based invoice transfer', 'intermediate'],
      ['fa-2c-2', 'Group asset setup in the corporate book', 'advanced'],
    ] },
    { id: '2D', title: 'Calendars and conventions', path: 'config', topics: [
      ['fa-2d-1', 'Fiscal years, asset calendars, prorate and retirement conventions', 'intermediate'],
    ] },
    { id: '2E', title: 'Capitalization thresholds', path: 'config', topics: [
      ['fa-2e-1', 'Capitalization and low-value thresholds', 'intermediate'],
    ] },
    { id: '2F', title: 'Depreciation methods', path: 'config', topics: [
      ['fa-2f-1', 'Depreciation methods, including life in periods and annuity', 'advanced'],
    ] },
    { id: '2G', title: 'Asset categories', path: 'config', topics: [
      ['fa-2g-1', 'Asset categories, lease categories, cash-generating units, price indexes', 'intermediate'],
    ] },
    { id: '2H', title: 'Profile options and controls', path: 'config', topics: [
      ['fa-2h-1', 'Profile options, segregation of duties, enabling override and revaluation, aliases', 'advanced'],
    ] },
    { id: '2I', title: 'Security', path: 'config', topics: [
      ['fa-2i-1', 'Security: Asset Accountant and Asset Accounting Manager roles', 'intermediate'],
    ] },
    { id: '3', title: "What's New 26A–27A", path: 'whatsnew', topics: [
      ['fa-3-1', "What's New 26A–26D, 27A and opt-in expirations for Assets", 'intermediate'],
    ] },
  ],
});
