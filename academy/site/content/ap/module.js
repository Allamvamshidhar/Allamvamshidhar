// Payables topic map (approved 2026-12-17, see docs/AP_TOPIC_MAP.md). Topics: [id, title, level].
// A topic shows as "planned" until a content file registers FFA.topics[id].
FFA.modules.push({
  id: 'ap', title: 'Payables', order: 3, release: '26D',
  summary: 'Suppliers, invoices, validation and holds, approval, payments, accounting and period close in Oracle Fusion Cloud Payables.',
  sections: [
    // ---------- 1. HOW TO USE ----------
    { id: '1A', title: "Payables foundations", path: 'process', topics: [
      ['ap-1a-1', 'Invoice to pay in one picture: invoice \u2192 validate \u2192 approve \u2192 pay \u2192 account \u2192 close', 'basic'],
      ['ap-1a-2', 'How invoice components fit together: header, lines, distributions, installments', 'basic'],
      ['ap-1a-3', 'Vision Group in Payables: business units, ledgers, sample suppliers', 'basic'],
      ['ap-1a-4', 'Payables security: business unit access and data', 'intermediate'],
    ] },
    { id: '1B', title: "Suppliers", path: 'process', topics: [
      ['ap-1b-1', 'The supplier model: supplier, addresses, sites, site assignments, contacts', 'basic'],
      ['ap-1b-2', 'Create a supplier, profile change requests and approval', 'basic'],
      ['ap-1b-3', 'Import, merge and inactivate suppliers', 'intermediate'],
      ['ap-1b-4', 'Supplier bank accounts and bank account validation', 'intermediate'],
      ['ap-1b-5', 'Supplier registration and taxpayer ID sharing', 'intermediate'],
    ] },
    { id: '1C', title: "Invoices", path: 'process', topics: [
      ['ap-1c-1', 'Invoice types: standard, credit memo, debit memo, prepayment, withholding, interest\u2026', 'basic'],
      ['ap-1c-2', 'Create an invoice; the Invoices landing page', 'basic'],
      ['ap-1c-3', 'Invoice line types and distributions; distribution sets', 'basic'],
      ['ap-1c-4', 'Matching to purchase orders and receipts; Match in Full', 'intermediate'],
      ['ap-1c-5', 'Freight and miscellaneous charge allocations', 'intermediate'],
      ['ap-1c-6', 'Taxes and withholding tax on invoices', 'intermediate'],
      ['ap-1c-7', 'Payment terms and installments', 'basic'],
      ['ap-1c-8', 'Prepayments: create, apply, unapply', 'intermediate'],
      ['ap-1c-9', 'Invoice corrections: price, quantity, amount', 'intermediate'],
      ['ap-1c-10', 'Recurring invoices', 'intermediate'],
      ['ap-1c-11', 'Invoice import: spreadsheet, FBDI, interface tables, Import Payables Invoices', 'intermediate'],
      ['ap-1c-12', 'Scanned and electronic invoices: IDR, routing incomplete invoices, supplier portal', 'intermediate'],
      ['ap-1c-13', 'Deferred expenses and multiperiod accounting', 'advanced'],
      ['ap-1c-14', 'Invoices for assets, projects, cost management and landed cost', 'advanced'],
      ['ap-1c-15', 'Automated intercompany cross charge of Payables invoices', 'advanced'],
      ['ap-1c-16', 'Payment requests', 'intermediate'],
      ['ap-1c-17', 'Payables Agent (AI invoice processing)', 'advanced'],
    ] },
    { id: '1D', title: "Validation and holds", path: 'process', topics: [
      ['ap-1d-1', 'How invoices are validated', 'basic'],
      ['ap-1d-2', 'Invoice tolerances: price and quantity', 'intermediate'],
      ['ap-1d-3', 'Holds: types, how they work, releasing', 'basic'],
      ['ap-1d-4', 'Tax calculation holds and account holds', 'intermediate'],
      ['ap-1d-5', 'Hold routing and consolidated hold notifications', 'advanced'],
    ] },
    { id: '1E', title: "Invoice approval", path: 'process', topics: [
      ['ap-1e-1', 'How invoices are approved; approval actions', 'basic'],
      ['ap-1e-2', 'Approval rules in spreadsheet and workflow notifications', 'intermediate'],
      ['ap-1e-3', 'Excluding approval for imported invoices', 'intermediate'],
    ] },
    { id: '1F', title: "Payments", path: 'process', topics: [
      ['ap-1f-1', 'Payment process requests: selection, review, build, format', 'basic'],
      ['ap-1f-2', 'Pay through dates, payment dates, credits and Maximize Credits', 'intermediate'],
      ['ap-1f-3', 'Payment types (quick, manual, single, PPR), actions and statuses', 'basic'],
      ['ap-1f-4', 'Electronic and check payments, positive pay, remittance advice', 'intermediate'],
      ['ap-1f-5', 'Skipped and spoiled documents; payment file errors', 'intermediate'],
      ['ap-1f-6', 'Cross-currency and third-party payments', 'advanced'],
      ['ap-1f-7', 'Centralized payment processing; defaulting bank accounts and profiles', 'advanced'],
      ['ap-1f-8', 'Payment approval', 'intermediate'],
      ['ap-1f-9', 'Interest on overdue invoices', 'intermediate'],
      ['ap-1f-10', 'Voids, payment status changes and escheatment', 'intermediate'],
      ['ap-1f-11', 'ISO 20022 SEPA and CGI credit transfers', 'advanced'],
    ] },
    { id: '1G', title: "Accounting", path: 'process', topics: [
      ['ap-1g-1', 'How invoices and payments are accounted', 'basic'],
      ['ap-1g-2', 'Variance accounts, missing conversion rates, cross-currency payment accounting', 'advanced'],
      ['ap-1g-3', 'Payment accounting options: at payment issue or clearing', 'intermediate'],
    ] },
    { id: '1H', title: "Period close and reconciliation", path: 'process', topics: [
      ['ap-1h-1', 'Closing a Payables period: exceptions, sweep, cancelling unsubmitted invoices', 'basic'],
      ['ap-1h-2', 'Payables to GL reconciliation (links to GL 1C.11)', 'intermediate'],
      ['ap-1h-3', 'Trial balance, posted registers and open items revaluation', 'intermediate'],
    ] },
    { id: '1I', title: "Reports and analytics", path: 'process', topics: [
      ['ap-1i-1', 'Predefined invoice reports: aging, registers, audit listings, matching', 'basic'],
      ['ap-1i-2', 'Payments reports: cash requirement, discounts, payment register, PPR status', 'basic'],
      ['ap-1i-3', 'US 1099 and withholding tax reports', 'intermediate'],
      ['ap-1i-4', 'Payables OTBI subject areas', 'intermediate'],
    ] },
    // ---------- 2. CONFIGURATION ----------
    { id: '2A', title: "Common options for Payables and Procurement", path: 'config', topics: [
      ['ap-2a-1', 'Manage Common Options: default distributions, accrual, escheatment (field table)', 'intermediate'],
      ['ap-2a-2', 'Automatic offsets and offset segments', 'advanced'],
    ] },
    { id: '2B', title: "Invoice options", path: 'config', topics: [
      ['ap-2b-1', 'Manage Invoice Options (field table)', 'intermediate'],
      ['ap-2b-2', 'Document sequencing and attachment security', 'intermediate'],
      ['ap-2b-3', 'Discount and interest allocation methods', 'advanced'],
    ] },
    { id: '2C', title: "Payment options", path: 'config', topics: [
      ['ap-2c-1', 'Manage Payment Options and payment accounting (field table)', 'intermediate'],
    ] },
    { id: '2D', title: "Payables configuration", path: 'config', topics: [
      ['ap-2d-1', 'Payables calendar and period frequencies', 'basic'],
      ['ap-2d-2', 'Payment terms setup and reference data sharing', 'intermediate'],
      ['ap-2d-3', 'Distribution sets', 'basic'],
      ['ap-2d-4', 'Invoice tolerance setup and PO quantity tolerance', 'intermediate'],
      ['ap-2d-5', 'Hold and release names', 'intermediate'],
      ['ap-2d-6', 'Transaction account definition (TAD)', 'advanced'],
      ['ap-2d-7', 'Auditing Payables business objects', 'intermediate'],
      ['ap-2d-8', 'Lease accounting invoices', 'advanced'],
    ] },
    { id: '2E', title: "Tax reporting and withholding", path: 'config', topics: [
      ['ap-2e-1', 'Tax reporting and withholding tax options (field table)', 'intermediate'],
      ['ap-2e-2', 'Withholding tax codes, rate types, classifications, certificates', 'advanced'],
      ['ap-2e-3', 'US 1099 setup: income tax regions and reporting entities', 'intermediate'],
    ] },
    { id: '2F', title: "Invoice processing and approval setup", path: 'config', topics: [
      ['ap-2f-1', 'Automated invoice processing: imaging, email intake, IDR options', 'intermediate'],
      ['ap-2f-2', 'Invoice approval setup: rule attributes and rules', 'intermediate'],
    ] },
    { id: '2G', title: "Disbursements (Payments setup)", path: 'config', topics: [
      ['ap-2g-1', 'Payment methods, usage rules and defaulting', 'intermediate'],
      ['ap-2g-2', 'Payment process profiles (field table)', 'intermediate'],
      ['ap-2g-3', 'Formats, validations and Analytics Publisher templates', 'advanced'],
      ['ap-2g-4', 'Transmission configurations, payment systems and encryption (PGP)', 'advanced'],
      ['ap-2g-5', 'Payment approval setup and Granting Payment Function Access', 'intermediate'],
      ['ap-2g-6', 'Payments security: encryption, masking, PII removal', 'intermediate'],
    ] },
    { id: '2H', title: "Rapid implementation and business events", path: 'config', topics: [
      ['ap-2h-1', 'Invoice and payment configuration for rapid implementation', 'basic'],
      ['ap-2h-2', 'Business events for Payables and Payments', 'advanced'],
    ] },
    { id: '2I', title: "Security", path: 'config', topics: [
      ['ap-2i-1', 'Payables job roles and duties', 'intermediate'],
    ] },
    // ---------- 3. WHAT'S NEW ----------
    { id: '3', title: "What's New 26A–27A", path: 'whatsnew', topics: [
      ['ap-3-1', 'Payables and Payments: 26A\u201326D, 27A upcoming, opt-in expirations', 'intermediate'],
    ] },
  ],
});
