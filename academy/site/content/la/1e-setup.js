// Lease Accounting section 1E (la-1e-1 … la-1e-2): configuration path.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const U = t => S('faula', t), I = t => S('faila', t);
const SRC = {
  ovi: I('Overview of Lease Implementation'),
  fsm: I('Functional Setup Manager File Upload'),
  ui: I('User Interface Setup'),
  rap: I('Rapid Implementation'),
  feat: I('Enable Lease Accounting Features'),
  roles: I('Assign Job Roles for Lease Accounting Users'),
  duty: I('Manage Duties'),
  road: I('Road Map for Setting Up'),
  apfo: I('Set Up Payables Financials Option'),
  cal: I('Set Up General Ledger Calendars'),
  sup: I('Set Up Payables Suppliers and Sites'),
  seq: I('Set Up Document Sequencing'),
  pt: I('Set Up Payment Terms'),
  bf: I('Set Up Business Functions'),
  api: I('Set Up Payables Integration'),
  sla: I('Set Up Subledger Accounting'),
  imp: U('Import Expense Leases'),
  bulk: U('Bulk Leases'),
  bamd: U('Bulk Amendments'),
  dash: U('Viewing Lease Accounting Dashboard'),
  lla: U('Generate Lease Liability Analysis Report'),
  ltb: U('Generate Lease Transactions and Balances Report'),
  abs: U('Generate Lease Abstraction Report for Expense Leases'),
  disc: U('Generate Lease Disclosures Report'),
};
const L = (h, t) => `<a href="#t--${h}">${t}</a>`;

FFA.topics['la-1e-1'] = T(['ovi', 'fsm', 'ui', 'rap', 'feat', 'roles', 'duty', 'road', 'apfo', 'cal', 'sup', 'seq', 'pt', 'bf', 'api', 'sla'], c => ({
  learn: `<ul><li>The three setup methods.</li><li>Features to opt in to.</li><li>System options, discount rate indexes and payment term templates.</li><li>Prerequisites in Payables, GL and organization setup.</li></ul>`,
  usecases: `<ul><li>Vision India goes live on Lease Accounting under IFRS 16 for business unit 101.</li><li>Vision US must report under ASC 842 and IFRS 16 with a secondary ledger.</li></ul>`,
  concept: `<p>Three setup methods: Functional Setup Manager File Upload (CSV), the User Interface in Manage Lease Accounting Configuration, and Rapid Implementation${c('ovi')}. The configuration covers system options, discount rate indexes and payment term templates${c('ui')}.</p>
    <p>All Lease Accounting features are delivered disabled; you opt in from Setup and Maintenance > Financials > Lease Accounting > Change Feature Opt In${c('feat')}.</p>`,
  process: `<ol><li>Opt in to features such as Create Property and Equipment Lease, Lease Contract Activation and Payment Processing${c('feat')}.</li>
    <li>Payables Financials Options first, before system options${c('apfo')}.</li>
    <li>GL calendars, suppliers and sites, document sequencing, currency conversions, payment terms, inventory organizations and the master item list${c('road')}.</li>
    <li>Assign Oracle Lease Accounting to the business unit in Assign Business Unit Business Function${c('bf')}.</li>
    <li>In Manage Lease Accounting Configuration: system options, discount rate indexes, payment term templates${c('ui')}.</li>
    <li>Turn on Payables Integration in system options if needed${c('api')}; set up SLA${c('sla')}.</li>
    <li>Rapid Implementation: Download Upload Configuration > Download Configuration Template, fill, upload${c('rap')}.</li></ol>`,
  config: `<table><tr><th>System option</th><th>Detail</th></tr>
    <tr><td>Primary Accounting Standard</td><td>IFRS16 or ASC842${c('ui')}</td></tr>
    <tr><td>Secondary Accounting Standard / Secondary Ledger</td><td>Only if you must comply with both standards${c('ui')}</td></tr>
    <tr><td>Amortization Calculation Frequency</td><td>Daily or Periodic; interest method Daily Compound Interest${c('ui')}</td></tr>
    <tr><td>Auto Lease / Asset Numbering</td><td>Needs a document sequence on Lease Accounting Lease Sequence Category, assigned to the business unit${c('ui')}${c('seq')}</td></tr>
    <tr><td>Lease Transactions Approval / Import Preference</td><td>Auto approval choices for imported leases${c('ui')}</td></tr>
    <tr><td>Payables Integration</td><td>Payables accounting integration${c('ui')}</td></tr>
    <tr><td>Reclassify Liability</td><td>Short / long-term reclass; From Period is read-only and set by the system${c('ui')}</td></tr></table>
    <p>Discount rate index: Business Unit, Index Name, Effective From. Payment term template: Template Type payment or option, supplier, Liability / Right-of-Use flags, tax and distributions${c('ui')}.</p>`,
  accounting: `<p>SLA components are seeded in Standard Accrual; a custom method needs the lease event classes added${c('sla')}. See ${L('la--la-1b-3', 'accounting events')}.</p>`,
  flow: [['Opt in', 'Features'], ['Prerequisites', 'Payables, GL, BU'], ['System options', 'Standards, ledgers'], ['Indexes + templates', 'Rates, accounts'], ['SLA', 'Accounting method']],
  example: `<p>Vision US (illustrative): primary standard ASC842, secondary IFRS16 with a secondary ledger, Daily amortization, auto lease numbering with a document sequence assigned to business unit 201.</p>`,
  gotchas: `<ul><li>You can set up a daily calendar only for calculations and use the GL calendar for reporting${c('cal')}.</li>
    <li>Assigning suppliers and sites to business units needs the Procurement Buyer role${c('sup')}.</li>
    <li>Create payment terms after the payment term templates, and use them in the templates${c('pt')}.</li>
    <li>Users who launch Payables invoice import also need Payables roles${c('bf')}.</li>
    <li>The Using guide calls the system option "Reclassify Lease Liability"; the setup screen field is "Reclassify Liability".</li></ul>`,
  reports: `<p>Not described for setup.</p>`,
  security: `<p>Financial Application Administrator holds the setup privileges${c('roles')}${c('duty')}. Create a job role (Oracle names it Manage Lease Contract) with the Lease Contract Duty for lease users${c('duty')}.</p>`,
  takeaways: `<ul><li>Opt in first; all off by default.</li><li>Payables options before system options.</li><li>Three configuration objects.</li></ul>`,
}));

FFA.topics['la-1e-2'] = T(['imp', 'bulk', 'bamd', 'dash', 'lla', 'ltb', 'abs', 'disc'], c => ({
  learn: `<ul><li>Loading leases and changes in bulk with FBDI.</li><li>The Lease Accounting Dashboard tabs.</li><li>The lease reports and what each answers.</li></ul>`,
  usecases: `<ul><li>Vision India converts 400 midlife leases from a legacy system.</li><li>Auditors ask for IFRS 16 disclosures and a liability maturity analysis.</li></ul>`,
  concept: `<p>Import Expense Leases is both an implementation tool and the way to convert midlife leases from legacy systems${c('imp')}. Import types: Lease Amendments, Lease Impairments, Manage Options and Terminations, Miscellaneous Payments, New Leases${c('imp')}.</p>`,
  process: `<ol><li>Fill the FBDI spreadsheet and use Generate CSV on the first tab${c('bulk')}.</li>
    <li>Run Load Interface File for Import with the Process Lease Actions parameter${c('bulk')}.</li>
    <li>Run Import Leases from the side panel (Action Type Import Leases, Import Type, Business Unit, load request)${c('bulk')}.</li>
    <li>Post Import to take leases to the finalized stage; Process Lease Actions attaches the Lease Details report${c('bulk')}.</li>
    <li>Check errors in the dashboard's Import Exceptions tab${c('bulk')}.</li></ol>`,
  config: `<table><tr><th>Report</th><th>Shows</th></tr>
    <tr><td>Lease Liability Analysis</td><td>Discounted liability split current / noncurrent; undiscounted cash flows in buckets${c('lla')}</td></tr>
    <tr><td>Lease Transactions and Balances</td><td>ROU and liability by portfolio, movements, scheduled vs accounted${c('ltb')}</td></tr>
    <tr><td>Lease Abstraction (expense)</td><td>Lease abstract for a lease, Draft or Current version${c('abs')}</td></tr>
    <tr><td>Lease Disclosures</td><td>Lease and nonlease expense and cash, ROU movement, weighted average term and rate, 5-year cash projections${c('disc')}</td></tr></table>`,
  accounting: `<p>Transactions and Balances derives scheduled liability as beginning + interest − payments ± adjustments − reductions, and ROU as beginning − amortization ± adjustments − reductions. A gap from accounted balances points to pending user activity${c('ltb')}.</p>`,
  flow: [['FBDI spreadsheet', 'Generate CSV'], ['Load Interface File', 'Process Lease Actions'], ['Import Leases', 'Side panel'], ['Post Import', 'Finalize'], ['Dashboard', 'Import Exceptions']],
  example: `<p>Vision India (illustrative): one CSV with a fundamental error is rejected whole at load; after fixing it, Import Leases with New Leases loads the batch, and two leases with validation errors show in Import Exceptions.</p>`,
  gotchas: `<ul><li>Any fundamental data error rejects the whole CSV at load${c('bulk')}.</li>
    <li>Bulk amendments support Edit Nonfinancial Information, Scope Increase, Scope Decrease and Scope No Change${c('bamd')}.</li>
    <li>Transactions and Balances runs from the start of the fiscal year to the selected period${c('ltb')}.</li></ul>`,
  reports: `<p><b>Dashboard</b> (side panel or Navigator > Lease Accounting > Lease Accounting Dashboard): Leases: Booking (Requiring Attention, Recently Finalized, Import Exceptions); Terminations and Options (Approaching Expiration, Upcoming Options, Recently Terminated); Payables Transactions Requiring Attention; Milestones (Upcoming Milestones, Recently Notified); Process Requests${c('dash')}.</p>`,
  security: `<p>Not described for these topics.</p>`,
  takeaways: `<ul><li>Load, import, post import.</li><li>Watch Import Exceptions.</li><li>Disclosures report for IFRS 16 / ASC 842 notes.</li></ul>`,
}));
})();
