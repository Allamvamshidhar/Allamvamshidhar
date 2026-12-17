// Cash Management topic map (approved 2026-12-17, see docs/CM_TOPIC_MAP.md). Topics: [id, title, level].
// Receipts are taught in the later Receivables module; CM covers only how receipts reach the bank (1D.5).
FFA.modules.push({
  id: 'cm', title: 'Cash Management', order: 4, release: '26D',
  summary: 'Banks and bank accounts, bank statements, reconciliation, transfers and ad hoc payments, cash positioning and forecasting in Oracle Fusion Cloud Cash Management.',
  sections: [
    { id: '1A', title: 'Cash Management foundations', path: 'process', topics: [
      ['cm-1a-1', 'Cash Management in record to report: statements, reconciliation, cash visibility', 'basic'],
      ['cm-1a-2', 'Vision Group bank accounts: INR, USD and AED', 'basic'],
    ] },
    { id: '1B', title: 'Banks, branches and accounts', path: 'process', topics: [
      ['cm-1b-1', 'How banks, branches and accounts fit together', 'basic'],
      ['cm-1b-2', 'Creating bank accounts: use, access, GL accounts, reconciliation settings', 'intermediate'],
      ['cm-1b-3', 'Bulk maintenance: bank address upload and Japan Zengin data', 'advanced'],
    ] },
    { id: '1C', title: 'Bank statements', path: 'process', topics: [
      ['cm-1c-1', 'Electronic bank statement processing', 'intermediate'],
      ['cm-1c-2', 'Bank statement import and troubleshooting', 'intermediate'],
      ['cm-1c-3', 'External cash transactions', 'intermediate'],
      ['cm-1c-4', 'Importing external transactions', 'advanced'],
    ] },
    { id: '1D', title: 'Reconciliation', path: 'process', topics: [
      ['cm-1d-1', 'Automatic reconciliation', 'intermediate'],
      ['cm-1d-2', 'Manual reconciliation', 'basic'],
      ['cm-1d-3', 'Reconciliation exceptions', 'intermediate'],
      ['cm-1d-4', 'Mass reconciliation and reconciliation data import', 'advanced'],
      ['cm-1d-5', 'How receipts and payments reach the bank: remittance, clearing and reconciliation', 'intermediate'],
    ] },
    { id: '1E', title: 'Bank transfers and ad hoc payments', path: 'process', topics: [
      ['cm-1e-1', 'Bank account transfers and cancelling them', 'basic'],
      ['cm-1e-2', 'Ad hoc payments', 'intermediate'],
      ['cm-1e-3', 'Governance, approval and accounting for transfers and ad hoc payments', 'intermediate'],
    ] },
    { id: '1F', title: 'Cash positioning and forecasting', path: 'process', topics: [
      ['cm-1f-1', 'Cash positioning and cash position import', 'intermediate'],
      ['cm-1f-2', 'Cash forecasting', 'intermediate'],
      ['cm-1f-3', 'Cash Management dashboard and Cash Balances: common questions', 'intermediate'],
      ['cm-1f-4', 'Predictive cash forecasting', 'advanced'],
    ] },
    { id: '1G', title: 'Reports', path: 'process', topics: [
      ['cm-1g-1', 'Bank Statement, Cash in Transit and Cash to GL Reconciliation reports', 'intermediate'],
      ['cm-1g-2', 'Cash Management OTBI subject areas', 'intermediate'],
    ] },
    { id: '2A', title: 'Rapid implementation and profile options', path: 'config', topics: [
      ['cm-2a-1', 'Cash Management rapid implementation', 'basic'],
      ['cm-2a-2', 'Cash Management profile options', 'intermediate'],
    ] },
    { id: '2B', title: 'Statement processing setup', path: 'config', topics: [
      ['cm-2b-1', 'Parse rule sets', 'advanced'],
      ['cm-2b-2', 'Bank statement transaction codes and BAI2 mapping', 'intermediate'],
      ['cm-2b-3', 'Statement retrieval: Payments setup for Cash Management and UCM wildcards', 'advanced'],
    ] },
    { id: '2C', title: 'Reconciliation setup', path: 'config', topics: [
      ['cm-2c-1', 'Transaction type mapping and tolerance rules', 'intermediate'],
      ['cm-2c-2', 'Reconciliation matching rules and rule sets', 'advanced'],
    ] },
    { id: '2D', title: 'Transaction creation rules', path: 'config', topics: [
      ['cm-2d-1', 'Bank statement transaction creation rules', 'intermediate'],
    ] },
    { id: '2E', title: 'Cash positioning setup', path: 'config', topics: [
      ['cm-2e-1', 'Setting up cash positioning and forecasting', 'intermediate'],
    ] },
    { id: '2F', title: 'Embedded Banking Services', path: 'config', topics: [
      ['cm-2f-1', 'Embedded Banking Services overview', 'advanced'],
    ] },
    { id: '2G', title: 'Security', path: 'config', topics: [
      ['cm-2g-1', 'Cash Manager job role', 'intermediate'],
    ] },
    { id: '3', title: "What's New 26A–27A", path: 'whatsnew', topics: [
      ['cm-3-1', 'Cash Management and treasury: 26A–26D, 27A upcoming', 'intermediate'],
    ] },
  ],
});
