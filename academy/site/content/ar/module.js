// Receivables topic map (approved 2026-12-17, see docs/AR_TOPIC_MAP.md). Topics: [id, title, level].
FFA.modules.push({
  id: 'ar', title: 'Receivables', order: 5, release: '26D',
  summary: 'Customers, transactions, AutoInvoice, credit memos, receipts, lockbox, automatic receipts and funds capture, billing, revenue, credit management and period close in Oracle Fusion Cloud Receivables.',
  sections: [
    { id: '1A', title: 'Receivables foundations', path: 'process', topics: [
      ['ar-1a-1', 'Receivables overview and the credit-to-cash flow', 'basic'],
      ['ar-1a-2', 'Vision Group receivables setup: BUs, reference data sets, legal entity on transactions and receipts', 'basic'],
      ['ar-1a-3', 'How Receivables accounting works: the event model and SLA', 'intermediate'],
    ] },
    { id: '1B', title: 'Customers', path: 'process', topics: [
      ['ar-1b-1', 'Customers, parties, accounts and sites', 'basic'],
      ['ar-1b-2', 'Customer profile classes', 'intermediate'],
      ['ar-1b-3', 'Account relationships, hierarchies and paying relationships', 'intermediate'],
      ['ar-1b-4', 'Customer import, spreadsheet upload and merge', 'advanced'],
    ] },
    { id: '1C', title: 'Transactions', path: 'process', topics: [
      ['ar-1c-1', 'Creating invoices: requirements, lines, distributions, salespersons', 'basic'],
      ['ar-1c-2', 'Foreign currency, installments and structured payment references', 'intermediate'],
      ['ar-1c-3', 'Control of transaction completion', 'advanced'],
      ['ar-1c-4', 'Printing and delivering transactions: print, email, attachments, portal', 'intermediate'],
      ['ar-1c-5', 'B2B XML and UBL 2.1 e-invoicing', 'advanced'],
      ['ar-1c-6', 'Transaction reports: register, details, suspense, document number audit', 'intermediate'],
    ] },
    { id: '1D', title: 'AutoInvoice', path: 'process', topics: [
      ['ar-1d-1', 'AutoInvoice: import and validation', 'intermediate'],
      ['ar-1d-2', 'Correcting AutoInvoice errors', 'intermediate'],
      ['ar-1d-3', 'AutoInvoice: credit memos, distributions, flexfields, accounting date', 'advanced'],
      ['ar-1d-4', 'Grouping and line ordering rules', 'advanced'],
    ] },
    { id: '1E', title: 'Credit memos and adjustments', path: 'process', topics: [
      ['ar-1e-1', 'Adjustments: manual and automatic', 'intermediate'],
      ['ar-1e-2', 'Credit memos: crediting paid, partial and tax amounts; credit and rebill', 'intermediate'],
      ['ar-1e-3', 'Credit memo request workflow and approval limits', 'advanced'],
      ['ar-1e-4', 'Credit memo accounting with invoicing rules and installments', 'advanced'],
    ] },
    { id: '1F', title: 'Receipts', path: 'process', topics: [
      ['ar-1f-1', 'Receipt classes, receipt methods, remittance and clearance methods', 'intermediate'],
      ['ar-1f-2', 'Applying receipts: recommendations and AutoMatch', 'intermediate'],
      ['ar-1f-3', 'AutoCash rules and application rule sets', 'advanced'],
      ['ar-1f-4', 'Receipt-to-receipt applications, write-offs, cross-currency receipts', 'advanced'],
      ['ar-1f-5', 'Miscellaneous receipts, chargebacks and refunds', 'intermediate'],
      ['ar-1f-6', 'Reversing receipts and debit memo reversals', 'intermediate'],
    ] },
    { id: '1G', title: 'Lockbox', path: 'process', topics: [
      ['ar-1g-1', 'Lockbox processing', 'intermediate'],
      ['ar-1g-2', 'Lockbox formats, Match Receipts By, underpayments, Zengin lockbox', 'advanced'],
    ] },
    { id: '1H', title: 'Automatic receipts, remittance and funds capture', path: 'process', topics: [
      ['ar-1h-1', 'Automatic receipts: create, approve, confirm, reverse', 'intermediate'],
      ['ar-1h-2', 'Remittance and clearing (resolves the CM 1D.5 open item)', 'intermediate'],
      ['ar-1h-3', 'Credit card authorization and settlement batches', 'advanced'],
      ['ar-1h-4', 'ISO 20022 direct debit, SEPA mandates, customer bank accounts', 'advanced'],
    ] },
    { id: '1I', title: 'Billing', path: 'process', topics: [
      ['ar-1i-1', 'Recurring billing', 'intermediate'],
      ['ar-1i-2', 'Consolidated billing', 'intermediate'],
      ['ar-1i-3', 'Balance forward billing', 'intermediate'],
      ['ar-1i-4', 'Late charges', 'advanced'],
      ['ar-1i-5', 'Customer statements', 'basic'],
    ] },
    { id: '1J', title: 'Prepayments and bills receivable', path: 'process', topics: [
      ['ar-1j-1', 'Prepayments', 'intermediate'],
      ['ar-1j-2', 'Bills receivable: creating and accepting', 'advanced'],
      ['ar-1j-3', 'Bills receivable: remittance, risk, unpaid bills, accounting', 'advanced'],
    ] },
    { id: '1K', title: 'Revenue', path: 'process', topics: [
      ['ar-1k-1', 'Revenue scheduling rules and revenue recognition', 'intermediate'],
      ['ar-1k-2', 'Revenue policies and contingencies', 'advanced'],
    ] },
    { id: '1L', title: 'Credit Management', path: 'process', topics: [
      ['ar-1l-1', 'Credit Management: case folders and periodic reviews', 'advanced'],
      ['ar-1l-2', 'Credit profiles and scoring models', 'advanced'],
    ] },
    { id: '1M', title: 'Close, reconciliation and reporting', path: 'process', topics: [
      ['ar-1m-1', 'Receivables to GL reconciliation and period close', 'intermediate'],
      ['ar-1m-2', 'Aging, revaluation and projected gains and losses', 'intermediate'],
      ['ar-1m-3', 'Customer account status, bad debt provision, account activity', 'intermediate'],
      ['ar-1m-4', 'Reports and OTBI subject areas', 'intermediate'],
    ] },
    { id: '2A', title: 'System options and activities', path: 'config', topics: [
      ['ar-2a-0', 'Setup roadmap: every Receivables setup step in order', 'basic'],
      ['ar-2a-1', 'Receivables system options', 'intermediate'],
      ['ar-2a-2', 'Receivables activities, GL account source, document sequencing', 'intermediate'],
    ] },
    { id: '2B', title: 'Transaction types, sources and memo lines', path: 'config', topics: [
      ['ar-2b-1', 'Transaction types', 'intermediate'],
      ['ar-2b-2', 'Transaction sources and numbering', 'intermediate'],
      ['ar-2b-3', 'Memo lines and remit-to addresses', 'basic'],
    ] },
    { id: '2C', title: 'Payment terms', path: 'config', topics: [
      ['ar-2c-1', 'Payment terms and discounts', 'intermediate'],
    ] },
    { id: '2D', title: 'AutoAccounting', path: 'config', topics: [
      ['ar-2d-1', 'AutoAccounting', 'advanced'],
    ] },
    { id: '2E', title: 'Receipt setup', path: 'config', topics: [
      ['ar-2e-1', 'Receipt sources, batch numbering and the shared service model', 'intermediate'],
    ] },
    { id: '2F', title: 'Funds capture setup', path: 'config', topics: [
      ['ar-2f-1', 'Funds capture: payment systems, transmission, process profiles', 'advanced'],
      ['ar-2f-2', 'Settlement, routing rules and payment codes', 'advanced'],
    ] },
    { id: '2G', title: 'Payment data security', path: 'config', topics: [
      ['ar-2g-1', 'Payment data security: encryption, PCI DSS, tokenization', 'advanced'],
    ] },
    { id: '2H', title: 'Bills receivable setup', path: 'config', topics: [
      ['ar-2h-1', 'Bills receivable setup', 'advanced'],
    ] },
    { id: '2I', title: 'Security', path: 'config', topics: [
      ['ar-2i-1', 'Receivables security: AR Manager, AR Specialist, Billing and Credit roles', 'intermediate'],
    ] },
    { id: '3', title: "What's New 26A–27A", path: 'whatsnew', topics: [
      ['ar-3-1', 'Receivables, billing and credit: 26A–26D, 27A upcoming', 'intermediate'],
    ] },
  ],
});
