// Section 1D: Intercompany transactions (gl-1d-1 to gl-1d-8).
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const SRC = {
  ictx: S('faugl', 'Intercompany Transactions'),
  icgen: S('faugl', 'Example of Generating Intercompany Receivables and Intercompany Payables Accounts for Manual Transactions'),
  out: S('faugl', 'Manage Intercompany Outbound Transactions'),
  inb: S('faugl', 'Manage Intercompany Inbound Transactions'),
  wd: S('faugl', 'Withdraw Intercompany Outbound Transactions'),
  resub: S('faugl', 'How can I resubmit rejected intercompany transactions?'),
  prevent: S('faugl', 'How to Prevent a General Ledger Period from Closing When Open Subledger Periods Exist'),
  imp: S('faugl', 'Import Intercompany Transactions'),
  tad: S('faugl', 'Example of Setting Up Transaction Account Definition for Intercompany'),
  tadar: S('faugl', 'Example of Setting Up TAD Using Receivables Transaction Type for Creation of Credit Memo or Invoice for Intercompany'),
  rev: S('faugl', 'Intercompany Reversals and Credit Memo Processing'),
  rec: S('faugl', 'Intercompany Reconciliation'),
  recprep: S('faugl', 'Prepare Intercompany Reconciliation Reporting Information'),
  xla: S('faugl', 'Cross-Ledger Allocations'),
  xlaex: S('faugl', 'Examples of Cross-Ledger Allocations'),
  mtagr: S('faugl', 'Intercompany Agreement'),
  mtta: S('faugl', 'Create an Intercompany Transfer Authorization'),
  mttx: S('faugl', 'Multitier Intercompany Transactions'),
  dash: S('faugl', 'General Accounting Dashboard'),
  elim: S('faugl', 'Examples of Elimination Entries'),
  sysopt: S('faigl', 'Intercompany System Options'),
  ictypes: S('faigl', 'Intercompany Transaction Types'),
  icbal: S('faigl', 'Intercompany Balancing Rules'),
};

FFA.topics['gl-1d-1'] = T(['ictx', 'icgen', 'elim', 'icbal', 'mtagr'], c => ({
  learn: `<ul><li>What intercompany means and why it must net to zero in group accounts.</li><li>Intercompany transactions vs intercompany balancing.</li><li>How Fusion builds the receivable and payable lines.</li></ul>`,
  concept: `
    <p><b>The accounting idea.</b> When Vision US charges Vision Gulf for services, the US books revenue and a receivable; Gulf books expense and a payable. For the group these are internal: on consolidation they must cancel out exactly, or group profit and balances are overstated${c('elim')}.</p>
    <p>Fusion has two tools:</p>
    <table><tr><th>Tool</th><th>When</th></tr>
      <tr><td><b>Intercompany transactions</b> (this section)</td><td>A deliberate charge between legal entities, with provider and receiver, approval and optional invoicing${c('ictx')}</td></tr>
      <tr><td><b>Intercompany balancing</b> (2G.3)</td><td>A journal that is out of balance by balancing segment; GL adds due-to/due-from lines automatically using balancing rules${c('icbal')}</td></tr></table>`,
  process: `<p>For a manual transaction you enter provider and receiver distributions whose net equals the transaction amount; on submit, Intercompany adds a <b>receivable</b> line for the provider and a <b>payable</b> line for the receiver${c('ictx')}. The accounts come from intercompany balancing rules, evaluated in order: primary balancing segment rules, legal entity, ledger, chart of accounts. A specific transaction type rule beats All Other${c('icgen')}.</p>`,
  accounting: `<table><tr><th>Entity</th><th>Account</th><th class="num">Dr USD</th><th class="num">Cr USD</th></tr>
    <tr><td>Vision US (provider)</td><td>Intercompany receivable</td><td class="num">10,000</td><td></td></tr><tr><td>Vision US</td><td>Intercompany revenue</td><td></td><td class="num">10,000</td></tr>
    <tr><td>Vision Gulf (receiver)</td><td>Consulting expense</td><td class="num">10,000</td><td></td></tr><tr><td>Vision Gulf</td><td>Intercompany payable</td><td></td><td class="num">10,000</td></tr></table>`,
  flow: [['Provider enters', 'Batch + distributions'], ['Submit', 'IC receivable/payable lines added'], ['Receiver approves', 'Adds distributions if needed'], ['Transfer', 'To GL or AR/AP'], ['Reconcile + eliminate']],
  example: `<p>Vision US provides IT support to Vision India and Vision Gulf each month. Each month it raises an intercompany batch with two transactions; receivers approve; amounts are invoiced or sent straight to GL depending on the transaction type.</p>`,
  usecases: `<ul><li>Management fees, IT recharges, cost sharing${c('ictx')}.</li><li>Loans and fund transfers (multitier, 1D.8)${c('mtagr')}.</li></ul>`,
  gotchas: `<ul><li>Set a chart of accounts rule for every chart so a rule is always found${c('icgen')}.</li><li>The first provider and first receiver distribution decide the balancing segment used to build the IC accounts${c('icgen')}.</li></ul>`,
  takeaways: `<ul><li>Intercompany must net to zero for the group.</li><li>Transactions = deliberate charges; balancing = automatic fix of unbalanced journals.</li><li>Rules are found from most specific (balancing segment) to chart of accounts.</li></ul>`,
}));

FFA.topics['gl-1d-2'] = T(['out', 'inb', 'wd', 'resub', 'prevent', 'sysopt', 'ictypes', 'dash'], c => ({
  learn: `<ul><li>Outbound vs inbound transactions.</li><li>The life cycle and statuses.</li><li>Withdraw and resubmit rules.</li></ul>`,
  concept: `<p><b>Outbound</b>: what the provider submits (UI, spreadsheet, FBDI, import); track it on Manage Intercompany Outbound Transactions${c('out')}. <b>Inbound</b>: what the receiver gets to add distributions and approve${c('inb')}. System options and transaction types control numbering, approval and whether invoicing is needed (2G)${c('sysopt')}${c('ictypes')}.</p>`,
  process: `
    <table><tr><th>Status</th><th>Meaning</th></tr>
      <tr><td>New</td><td>Saved, not submitted; also where a fully withdrawn batch returns${c('wd')}</td></tr>
      <tr><td>Sent / Received</td><td>Submitted to the receiver; can be withdrawn${c('wd')}</td></tr>
      <tr><td>Approved</td><td>Receiver approved; ready to transfer${c('prevent')}</td></tr>
      <tr><td>Rejected</td><td>Receiver rejected or a single transaction withdrawn from a multi-transaction batch${c('wd')}</td></tr>
      <tr><td>Rejection Reviewed</td><td>Rejected transaction copied to a new batch${c('resub')}</td></tr>
      <tr><td>Transferred to provider/receiver GL, Transferred to Receivables</td><td>Sent on; must complete before GL close${c('prevent')}</td></tr>
      <tr><td>Complete</td><td>Finished${c('wd')}</td></tr>
      <tr><td>Error</td><td>Needs correction${c('prevent')}</td></tr></table>
    <h3>Withdraw</h3><p>Only after submitting. A batch is withdrawable from Manage Outbound when Submitted with all transactions Received or Sent; it returns to New. A single transaction is withdrawn from the Overview page › Others › Pending Approval${c('wd')}.</p>
    <h3>Rejected?</h3><p>Rejected transactions can't be resubmitted; copy to a new batch instead${c('resub')}.</p>`,
  flow: [['New'], ['Submit → Sent/Received'], ['Approve'], ['Transfer'], ['Complete']],
  example: `<p>Vision Gulf rejects a recharge because the cost centre is wrong. Vision US copies it to a new batch (the old one shows Rejection Reviewed), fixes and resubmits.</p>`,
  usecases: `<ul><li>Receiver-controlled approval of charges${c('inb')}.</li></ul>`,
  gotchas: `<ul><li>You need update privilege for the provider organization to withdraw${c('wd')}.</li><li>Pending statuses block the GL close${c('prevent')}.</li></ul>`,
  reports: `<ul><li>Intercompany Transactions infolet on the General Accounting Dashboard${c('dash')}.</li></ul>`,
  takeaways: `<ul><li>Outbound = provider view; inbound = receiver view.</li><li>Withdraw only Sent/Received; rejected = copy to new batch.</li></ul>`,
}));

FFA.topics['gl-1d-3'] = T(['imp'], c => ({
  learn: `<ul><li>Importing intercompany transactions with FBDI.</li><li>Interface tables, corrections and onward transfer.</li></ul>`,
  concept: `<p>Use import for external systems or history${c('imp')}. Template: File-Based Data Import guide › Financials Common Module › Intercompany Transaction Import${c('imp')}.</p>`,
  process: `<ol><li>Set up system options, transaction types, organizations, and (recommended) balancing rules; open the intercompany period if you use an intercompany calendar${c('imp')}.</li><li>Fill tabs FUN_INTERFACE_CONTROLS, _BATCHES, _HEADERS, _DIST_LINES, _BATCHDISTS; Load Interface File for Import${c('imp')}.</li><li>Run <b>Import Intercompany Transactions</b>; review the rejection report${c('imp')}.</li><li>Correct via the Import Errors tab or <b>Correct Import Errors</b> spreadsheet, then upload${c('imp')}.</li><li>Approve if needed, then transfer: <b>Transfer Intercompany Transactions to General Ledger</b> (no invoicing), or to Receivables then Payables (invoicing), then Create Accounting${c('imp')}.</li></ol>`,
  flow: [['Template'], ['Load interface'], ['Import'], ['Correct'], ['Approve'], ['Transfer']],
  example: `<p>Vision Group loads 12 months of historical recharges from its old ERP at go-live with the import template.</p>`,
  usecases: `<ul><li>External billing systems; history at go-live${c('imp')}.</li></ul>`,
  gotchas: `<ul><li>Don't reorder or delete template columns${c('imp')}.</li></ul>`,
  takeaways: `<ul><li>FBDI → Import Intercompany Transactions → correct → approve → transfer.</li></ul>`,
}));

FFA.topics['gl-1d-4'] = T(['imp', 'ictypes', 'tad', 'tadar'], c => ({
  learn: `<ul><li>When intercompany needs invoices.</li><li>Transfer to Receivables and Payables.</li><li>Transaction account definitions for default distributions.</li></ul>`,
  concept: `<p>The transaction type decides whether a transaction needs invoicing${c('ictypes')}. If yes, it goes to Receivables (provider invoice) and Payables (receiver invoice); if no, straight to GL${c('imp')}. <b>Transaction account definitions (TAD)</b> default provider and receiver distribution accounts using account rules and mapping sets${c('tad')}.</p>`,
  process: `<h3>TAD setup${c('tadar')}</h3><ol><li>Mapping sets for provider and receiver (e.g. by Receivables transaction type).</li><li>Account rules using those mapping sets.</li><li><b>Manage Transaction Account Definitions</b>: provider and receiver rules; Activate.</li><li><b>Manage Subledger Accounting Options</b>: assign the TAD to the ledger for Financials Common Module.</li><li>On a transaction, <b>Assign Distributions</b> fills the accounts.</li></ol>`,
  flow: [['IC transaction'], ['Invoicing?'], ['Yes: AR + AP invoices'], ['No: GL journals'], ['Create Accounting / post']],
  example: `<p>Suppose Vision India's tax team needs an invoice for services from Vision US (illustrative): that transaction type is set to require invoicing; Vision US to Vision Gulf cost sharing goes straight to GL.</p>`,
  usecases: `<ul><li>Statutory invoice requirements${c('ictypes')}.</li><li>Defaulting accounts to cut errors${c('tad')}.</li></ul>`,
  gotchas: `<ul><li>TAD only works once assigned to the ledger${c('tadar')}.</li></ul>`,
  takeaways: `<ul><li>Transaction type decides invoicing.</li><li>TAD defaults distributions.</li></ul>`,
}));

FFA.topics['gl-1d-5'] = T(['wd', 'rev', 'resub'], c => ({
  learn: `<ul><li>Withdrawing vs reversing.</li><li>Credit memo options on reversal.</li></ul>`,
  concept: `<p><b>Withdraw</b> recalls a submitted, not yet approved transaction${c('wd')}. <b>Reverse</b> undoes a processed one; for invoiced transactions, Intercompany can create a credit memo against the original Receivables invoice${c('rev')}.</p>
    <table><tr><th>Credit memo type</th><th>Effect${c('rev')}</th></tr><tr><td>Standard</td><td>Applied directly to the original invoice</td></tr><tr><td>On-account</td><td>Unapplied; apply manually in Receivables</td></tr></table>`,
  process: `<p>The default credit memo type comes from setup; you can change it when reversing. Applies to batch-based, multitier and cross-charge reversals, and only to transactions that require invoicing${c('rev')}.</p>`,
  flow: [['Not approved?', 'Withdraw'], ['Rejected?', 'Copy to new batch'], ['Processed?', 'Reverse (+credit memo)']],
  example: `<p>Vision US overcharged Vision India USD 2,000 on an invoiced recharge. It reverses the transaction with a standard credit memo applied to the original invoice.</p>`,
  usecases: `<ul><li>Correcting invoiced recharges${c('rev')}.</li></ul>`,
  gotchas: `<ul><li>Credit memos only for invoiced transactions${c('rev')}.</li></ul>`,
  takeaways: `<ul><li>Withdraw before approval; reverse after; credit memo standard or on-account.</li></ul>`,
}));

FFA.topics['gl-1d-6'] = T(['rec', 'recprep', 'dash'], c => ({
  learn: `<ul><li>Running intercompany reconciliation.</li><li>What the reports include and exclude.</li></ul>`,
  concept: `<p>Reports compare intercompany receivables and payables for a provider and receiver legal entity pair, in entered amounts, optionally converted to a common currency${c('rec')}.</p>`,
  process: `<ol><li>Run <b>Prepare Intercompany Reconciliation Reporting Information</b> (Intercompany › Reconciliation › Actions › Run)${c('rec')}${c('recprep')}.</li><li>Review the <b>Reconciliation Period Summary</b>; drill to Summary by Source, then Journal Lines, then journal and transaction${c('rec')}.</li></ol>`,
  flow: [['Prepare process'], ['Period summary'], ['By source'], ['Journal lines'], ['Fix']],
  example: `<p>US shows USD 30,000 due from Gulf; Gulf shows USD 28,000 due to US. Drill-down finds a USD 2,000 transaction still unposted in Gulf.</p>`,
  usecases: `<ul><li>Month-end IC agreement before eliminations${c('rec')}.</li></ul>`,
  gotchas: `<ul><li>Excludes ledger balancing lines for second/third balancing segments and clearing company balancing lines${c('rec')}.</li><li>Accounted amounts can differ if rates differ${c('rec')}.</li></ul>`,
  reports: `<ul><li>Intercompany Reconciliation infolet${c('dash')}.</li></ul>`,
  takeaways: `<ul><li>Prepare → summary → drill.</li></ul>`,
}));

FFA.topics['gl-1d-7'] = T(['xla', 'xlaex'], c => ({
  learn: `<ul><li>Allocations across ledgers.</li><li>GL allocations vs intercompany allocations.</li></ul>`,
  concept: `<p>Allocation rules can create lines in several ledgers of a ledger set${c('xla')}.</p>
    <table><tr><th>Process</th><th>Result${c('xla')}</th></tr><tr><td>Generate General Ledger Allocations</td><td>Journals per ledger, balanced with intercompany balancing rules</td></tr><tr><td>Generate Intercompany Allocations</td><td>Intercompany batch and transactions (provider = single side, receivers = other side), with a chosen intercompany transaction type</td></tr></table>`,
  process: `<p>Each rule must produce only one debit line or one credit line; the other side can have many${c('xla')}. Each primary balancing segment value can be on only one side${c('xla')}.</p>`,
  flow: [['Rule', 'One side single'], ['Generate GL or IC allocations'], ['Balanced per ledger']],
  example: `<p>Vision US allocates group IT cost to India and Gulf: one credit to US IT, debits to India and Gulf. With Generate Intercompany Allocations, India and Gulf receive intercompany transactions to approve.</p>`,
  usecases: `<ul><li>Group recharges by driver${c('xlaex')}.</li></ul>`,
  gotchas: `<ul><li>Break the one-single-side rule and the process can't build the transactions${c('xla')}.</li></ul>`,
  takeaways: `<ul><li>One debit or one credit per rule; IC allocations create real IC transactions.</li></ul>`,
}));

FFA.topics['gl-1d-8'] = T(['mtagr', 'mtta', 'mttx'], c => ({
  learn: `<ul><li>Agreements, transfer authorizations and routes.</li><li>Settlement currency and clearing organizations.</li></ul>`,
  concept: `<p>Multitier intercompany moves funds along a route: provider → up to two clearing organizations → receiver${c('mtagr')}. An <b>agreement</b> authorizes the route; a <b>transfer authorization</b> is one transfer under it; Fusion generates a transaction for each leg${c('mtta')}${c('mttx')}.</p>`,
  config: `<table><tr><th>Agreement attribute${c('mtagr')}</th><th>Purpose</th></tr><tr><td>Intercompany transaction type</td><td>Purpose and onward flow (invoice or GL); defaults approval flow</td></tr><tr><td>Approval flow</td><td>Manual Approval or Autoapproval</td></tr><tr><td>Transaction currency / Settlement currency basis</td><td>Settle in provider, clearing or receiver ledger currency</td></tr><tr><td>Conversion rate type</td><td>Changeable per transaction</td></tr><tr><td>Status</td><td>Draft until Active; only Active agreements can transfer</td></tr><tr><td>Route</td><td>Provider, receiver, up to two clearing organizations (optional)</td></tr></table>`,
  process: `<ol><li>Create the agreement (draft → active)${c('mtagr')}.</li><li>Create a transfer authorization${c('mtta')}.</li><li>Review generated leg transactions; edit settlement options or accounts (or use transaction account builder); Continue to generate clearing lines${c('mttx')}.</li></ol>`,
  flow: [['Agreement'], ['Transfer authorization'], ['Leg transactions'], ['Approve/auto'], ['Invoice or GL']],
  example: `<p>Vision US lends USD 500,000 working capital to Vision Gulf through Vision India as clearing org (illustrative route), mirroring Oracle's US → UK → Singapore example${c('mtagr')}.</p>`,
  usecases: `<ul><li>Treasury loans and fund transfers through hubs${c('mtagr')}.</li></ul>`,
  gotchas: `<ul><li>Clearing organizations are optional${c('mtagr')}.</li></ul>`,
  takeaways: `<ul><li>Agreement → transfer authorization → legs.</li></ul>`,
}));
})();
