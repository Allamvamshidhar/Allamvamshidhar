// Section 1F: Budgetary Control and encumbrance accounting (gl-1f-1 to gl-1f-8). Source: Using Financials for the Public Sector (faups).
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const P = t => S('faups', t);
const SRC = {
  ovw: P('Overview of Budgetary Control and Encumbrance Accounting'),
  diff: P('Difference between Budgetary Control and Encumbrance Accounting'),
  impl: P('Implementation Options'),
  decide: P('Deciding Between Budgetary Control and Encumbrance Accounting'),
  enab: P('Enabling Budgetary Control and Encumbrance Accounting'),
  entopt: P('Overview of Enterprise Options'),
  liq: P('Additional Budgetary Control Liquidation Validation'),
  enbc: P('Enable Budgetary Control'),
  cb: P('Control Budgets'),
  chg: P('Change Budgetary Control Validations'),
  load: P('Load Budgets'),
  ffl: P('Import Budget Data from a Flat File for Budgetary Control'),
  both: P('Import Budget Data for Budgetary Control and General Ledger'),
  sht: P('Import Budget Data from a Spreadsheet for Budgetary Control'),
  xfer: P('Budget Transfer'),
  imprep: P('Budget Import Results Report'),
  rev: P('Automated Funding of Expense Budgets from Revenue'),
  revp: P('Create Budget Entry from Revenue Process'),
  applic: P('How You Determine Applicable Control Budgets'),
  opts: P('Control Budget Options'),
  bps: P('Budget Period Status Options'),
  res: P('Budgetary Control Results'),
  fail: P('Budgetary Control Validation Failures and Corrective Actions'),
  cash: P('Revenue and Cash Controls'),
  cashacc: P('Accounts in Journals Subject to Cash Controls'),
  inqov: P('Overview of Budgetary Control Inquiry and Reporting'),
  mon: P('Budget Monitor'),
  rbcb: P('Review Budgetary Control Balances'),
  pre: P('Oracle Fusion Budgetary Control Predefined Reports'),
  clear: P('Clear Budgetary Control Funds Check or Failures Requests'),
  ena: P('Enable Encumbrance Accounting'),
  bcea: P('Budgetary Control and Encumbrance Accounting'),
  inv: P('Overview of Invoice Encumbrance Accounting'),
  bend: P('Overview of Budget End Process'),
  cbi: P('Control Budget Implementation'),
  nocf: P('Accounts and Transactions That Should Not Be Carried Forward'),
  surp: P('Surplus Funds to Carry Forward'),
  pocf: P('Purchase Order Carry Forward'),
  apocf: P('Automated Purchase Order Carry Forward'),
  yeenc: P('Encumbrance Accounting'),
  vision: P('Budgetary Control Implementation: Vision City'),
};

FFA.topics['gl-1f-1'] = T(['ovw', 'diff', 'impl', 'decide', 'enab'], c => ({
  learn: `<ul><li>The difference between controlling spend and accounting for commitments.</li><li>When you need Budgetary Control, encumbrance accounting, both or neither.</li><li>How to switch the feature on.</li></ul>`,
  concept: `
    <p><b>The accounting idea.</b> Budget vs actual reporting tells you <i>after</i> the fact that you overspent. Some organisations, especially public sector bodies, must stop overspending <i>before</i> it happens, and must show money already promised (purchase orders) as well as money spent.</p>
    <p>In Fusion these are two independent features${c('ovw')}:</p>
    <table><tr><th></th><th>Budgetary Control</th><th>[[Encumbrance]] accounting</th></tr>
      <tr><td>What it does</td><td>Checks transactions against budget in real time (funds check and funds reservation) to prevent overspending${c('diff')}</td><td>Creates GL journals for requisitions and purchase orders that later become expenditures${c('ovw')}</td></tr>
      <tr><td>Balances</td><td>Budget, consumption (commitments, obligations, expenditures) and funds available, by budget calendar and control budget segments, <b>without journals</b>${c('diff')}</td><td>Encumbrance and actual balances in GL by ledger calendar and chart of accounts${c('diff')}</td></tr>
      <tr><td>Account types</td><td>Expense; revenue, liability and equity not supported${c('diff')}</td><td>Any journal account</td></tr>
      <tr><td>Funds available</td><td>Maintained automatically</td><td>Not maintained automatically in GL${c('diff')}</td></tr></table>`,
  process: `
    <table><tr><th>Question</th><th>Budgetary Control?</th><th>Encumbrance?</th></tr>
      <tr><td>Validate requisitions, POs, invoices, receipts and journals against budget in real time?</td><td>Yes</td><td>No</td></tr>
      <tr><td>Show PO obligations or requisition commitments as GL journals?</td><td>No</td><td>Yes</td></tr>
      <tr><td>Report obligation or commitment balances from GL?</td><td>No</td><td>Yes</td></tr>
      <tr><td>Report budget vs actual only?</td><td>No</td><td>No</td></tr></table>
    <p>The outcome can be either, both, or none${c('decide')}. For budget vs actual reporting alone you need only General Ledger (1E)${c('impl')}.</p>`,
  config: `<p><b>Turn it on:</b> Functional Setup Manager → Financials → Actions → Go to Offerings → <b>Opt In Features</b> → enable the <b>Budgetary Control and Encumbrance Accounting</b> functional area → Done. The task <b>Manage Budgetary Control and Encumbrance Accounting</b> then appears in your implementation project${c('enab')}.</p>`,
  flow: [['Decide', 'BC, encumbrance, both, none'], ['Opt in', 'Functional area'], ['Configure', 'Manage Budgetary Control and Encumbrance Accounting'], ['Control budgets', '1F.2'], ['Load budget', '1F.3']],
  example: `<p>Vision India's government grants division must not spend beyond sanctioned budget and must report open POs. It enables both. Vision US only needs monthly variance reports, so it uses GL budgets (1E) and neither feature.</p>`,
  usecases: `<ul><li>Public sector and grant-funded spend control${c('ovw')}.</li><li>Commercial capex control on POs${c('decide')}.</li></ul>`,
  gotchas: `<ul><li>Budgetary Control balances aren't GL balances; funds available lives only in Budgetary Control${c('diff')}.</li></ul>`,
  takeaways: `<ul><li>Budgetary Control prevents; encumbrance accounting records.</li><li>They are independent: choose per requirement.</li><li>Opt in to the functional area first.</li></ul>`,
}));

FFA.topics['gl-1f-2'] = T(['cb', 'opts', 'applic', 'enbc', 'entopt', 'liq', 'chg', 'bps'], c => ({
  learn: `<ul><li>What a control budget is and its two processing types.</li><li>Control levels, tolerance, overrides and supplemental rules.</li><li>How a transaction finds its control budgets.</li><li>Budget period statuses and changing settings later.</li></ul>`,
  concept: `
    <p>A <b>control budget</b> holds the budget and checks spending against it. It defines the segments (budget accounts), budget periods, currency, control level and tolerance${c('cb')}. Two processing types${c('cb')}:</p>
    <ul><li><b>Procure to pay</b>: validates expense spending.</li><li><b>Cash</b>: validates payments against a cash budget (1F.5).</li></ul>
    <p>Budget can sit at detail or parent values. A tree with <b>labels</b> marks the parent values at which budget is recorded and controlled; each controlled detail value must roll up to exactly one labelled parent${c('cb')}. A detail control budget (e.g. monthly) can feed a summary control budget (e.g. yearly) that controls at a higher level${c('cb')}.</p>`,
  process: `
    <p><b>Which control budgets apply?</b> With Control Budget Filter = <i>Ledger only</i>, the engine matches ledger and budget date; with <i>Project</i> or <i>Ledger or project</i> it also matches the project${c('applic')}. Project control budgets are created automatically when a project budget is baselined${c('applic')}.</p>
    <table><tr><th>Budget period status</th><th>Result</th></tr>
      <tr><td>Never opened</td><td>Fail: budget period not open${c('bps')}</td></tr>
      <tr><td>Available for budgeting</td><td>Pass for budget entries only${c('bps')}</td></tr>
      <tr><td>Open</td><td>Pass${c('bps')}</td></tr>
      <tr><td>Close pending</td><td>Passes GL and subledger journals, budget revisions and PO final close; fails new subledger transactions and initial budget imports. Use during month or year-end close${c('bps')}</td></tr>
      <tr><td>Closed</td><td>Fail: budget period closed${c('bps')}</td></tr>
      <tr><td>Permanently closed</td><td>Fail${c('bps')}</td></tr></table>`,
  config: `
    <table><tr><th>Field</th><th>What it does</th><th>Values</th><th>Change after use</th></tr>
      <tr><td>Control level${c('opts')}</td><td>What happens when funds are short after tolerance</td><td><b>Absolute</b> stops; <b>Advisory</b> warns; <b>Track</b> records only; <b>None</b> no validation (often with supplemental rules)</td><td>Yes, while In use${c('chg')}</td></tr>
      <tr><td>Tolerance${c('opts')}</td><td>Amount or % allowed over budget</td><td>Amount / percent</td><td>Yes, while In use${c('chg')}</td></tr>
      <tr><td>Allow overrides${c('cb')}</td><td>Lets an overrider reserve an insufficient-funds or closed-period failure, up to a maximum override amount; optional Budget Override Request / Taken notifications</td><td>On/off, maximum amount</td><td>In Redefining status${c('chg')}</td></tr>
      <tr><td>Supplemental rules${c('cb')}</td><td>Exceptions by business unit, segment values, business function, journal source/category, natural account type, receiving destination type. If several apply: highest control level, lowest tolerance</td><td>Rules list</td><td>In Redefining status${c('chg')}</td></tr>
      <tr><td>Transaction Value Not in Tree${c('cb')}</td><td>Default value for distributions that don't roll up to a labelled parent, or fail them</td><td>Segment value / Failed transaction</td><td>In Redefining status (tree details)${c('chg')}</td></tr>
      <tr><td>Control Budget Filter${c('enbc')}</td><td>How the engine picks control budgets</td><td>Ledger only, Project, Ledger or project</td><td></td></tr>
      <tr><td>Default Date Rule${c('liq')}</td><td>Budget date for liquidations</td><td>System date, current transaction budget date, prior related transaction budget date</td><td></td></tr>
      <tr><td>Additional Budgetary Control Liquidation Validation${c('liq')}</td><td>Fails validation if a liquidation hits a different control budget than the reservation</td><td>On by default for new customers</td><td><b>Can't be disabled once enabled</b></td></tr></table>
    <p>Other enterprise options: Secure Control Budget Definitions, Synchronize Hierarchy Maintenance, Budget to Summary Accounts in GL${c('entopt')}.</p>
    <p><b>To redefine:</b> Edit Control Budget → Action: Close and save → Action: Redefine → change and save. Changes only affect new transactions${c('chg')}.</p>`,
  flow: [['Define tree + labels', 'If controlling at parent'], ['Create control budget', 'Segments, calendar, level'], ['Put in use'], ['Open budget periods'], ['Redefine when needed', 'Close → Redefine']],
  example: `<p>Vision India's grants control budget: segments Company + Cost centre (labelled parent "Programme"), yearly calendar, <b>Absolute</b> with 2% tolerance. A supplemental rule makes journal entries from source <i>Spreadsheet</i> <b>Advisory</b>, so year-end reclasses aren't blocked.</p>`,
  usecases: `<ul><li>Hard stop on capex, advisory on travel (supplemental rules)${c('cb')}.</li><li>Close pending during year-end so only journals can consume funds${c('bps')}.</li></ul>`,
  gotchas: `<ul>
    <li>Budget balances are kept at the labelled level, so you can't report below it; an annual calendar gives no monthly balances${c('cb')}.</li>
    <li>Updating a tree used by an in-use control budget needs the budget closed or redefining and the Refresh Tree for Budgetary Control process, except for simple additions when Transaction Value Not in Tree = Failed transaction${c('cb')}.</li>
    <li>A supplemental rule with a business unit won't apply to journals (no business unit)${c('cb')}.</li></ul>`,
  security: `<p>Secure Control Budget Definitions controls who can edit control budgets${c('entopt')}.</p>`,
  takeaways: `<ul><li>Control level + tolerance decide stop, warn or track.</li><li>Supplemental rules handle exceptions.</li><li>Many changes need the Redefining status; liquidation validation is one-way.</li></ul>`,
}));

FFA.topics['gl-1f-3'] = T(['load', 'ffl', 'both', 'sht', 'xfer', 'imprep', 'rev', 'revp'], c => ({
  learn: `<ul><li>Ways to load budget into Budgetary Control.</li><li>Loading Budgetary Control and GL together.</li><li>Budget transfers and revenue-based funding.</li></ul>`,
  concept: `<p>Budgetary Control balances are classified as <b>initial budget</b> or <b>budget adjustment</b>. The method and the budget entry classification decide which${c('load')}. Budget account combinations can differ from transaction combinations${c('load')}.</p>
    <table><tr><th>FBDI template</th><th>Process</th><th>Updates</th></tr>
      <tr><td>Budgetary Control Budget Import</td><td>Import Budget Amounts</td><td>Budgetary Control only${c('ffl')}</td></tr>
      <tr><td>Budgetary Control Budget Import</td><td>Import Budget for Budgetary Control and General Ledger</td><td>Both${c('ffl')}</td></tr>
      <tr><td>Import General Ledger Budget Balances</td><td>Validate and Upload Budgets</td><td>GL only${c('ffl')}</td></tr></table>`,
  process: `
    <ul><li><b>Spreadsheet</b>: Enter Budgets in Spreadsheet (Budgetary Control Dashboard). Retrieve a new sheet for each budget entry; enter at the control budget's budget account (the labelled parent if a tree is used). Choose replace or add/subtract${c('sht')}.</li>
      <li><b>Budget transfer</b>: Review Budgetary Control Balances → Transfer Budget; Allocation Method updates the first period or all periods equally; can update GL budget too${c('xfer')}.</li>
      <li><b>From revenue</b>: Create Budget Entry from Revenue process funds expense budgets from revenue; parameters Ledger, Accounting Period, Budget Usage, Budget Entry Classification${c('rev')}${c('revp')}.</li></ul>`,
  config: `<p>To load GL budgets at summary level from Budgetary Control: assign a hierarchy to the control budget segment, enable <b>Budget to Summary Account in General Ledger</b> on Manage Budgetary Control, and republish the hierarchy. If budget omits segments GL needs, map them in Chart of Accounts and Budget Accounts Mapping${c('both')}.</p>`,
  flow: [['Prepare budget'], ['Import / spreadsheet / transfer'], ['Budget Import Results Report'], ['Review balances']],
  example: `<p>Vision India imports the FY27 grants budget once with Import Budget for Budgetary Control and General Ledger, so the same file feeds spend control and GL variance reports. In June the programme head moves INR 5 lakh from Training to Travel with a budget transfer spread over all remaining periods.</p>`,
  usecases: `<ul><li>Grant-funded spend where expense budget equals revenue received${c('rev')}.</li><li>Mid-year reallocations by budget transfer${c('xfer')}.</li></ul>`,
  gotchas: `<ul><li>The Budget Import Results Report shows success and failures, not resulting balances; use analysis reports or the dashboard for those${c('imprep')}.</li><li>Spreadsheet entry in Budgetary Control and in GL are independent tasks${c('sht')}.</li></ul>`,
  reports: `<ul><li>Budget Import Results Report${c('imprep')}.</li></ul>`,
  takeaways: `<ul><li>Initial budget vs adjustment matters for reporting.</li><li>One FBDI can update Budgetary Control and GL together.</li><li>Transfers and revenue funding keep budgets current.</li></ul>`,
}));

FFA.topics['gl-1f-4'] = T(['vision', 'res', 'fail', 'cb', 'clear', 'chg'], c => ({
  learn: `<ul><li>Funds check vs funds reservation.</li><li>Reading budgetary control results.</li><li>Common failures and how overrides work.</li></ul>`,
  concept: `<p><b>Funds check</b> tests whether funds are available without consuming them; it's optional. <b>Funds reservation</b> consumes funds and happens automatically at control points such as requisition or PO approval, invoice validation, receipt distributions or posting a manual journal${c('vision')}.</p>`,
  process: `
    <p>Open <b>View Budgetary Control Results</b> from the funds status link or the Actions menu${c('res')}. Two views:</p>
    <ul><li><b>Transaction view</b>: control budget, period, account, requested and consumed amounts; for everyone with access to the transaction.</li><li><b>Budget view</b>: balances and other transactions hitting the same budget; needs the Review Budget Impact privilege${c('res')}.</li></ul>
    <table><tr><th>Status</th><th>What to do</th></tr>
      <tr><td>Insufficient funds</td><td>Reduce the amount or ask the budget manager for more funds${c('fail')}</td></tr>
      <tr><td>Pending lines exceeds funds available</td><td>Temporary; resubmit later${c('fail')}</td></tr>
      <tr><td>You can override the insufficient funds</td><td>Override, or reduce the amount${c('fail')}</td></tr>
      <tr><td>Override available by others for insufficient funds</td><td>Request an override${c('fail')}</td></tr>
      <tr><td>Override exceeds maximum balance allowed</td><td>Reduce below funds available + remaining override${c('fail')}</td></tr></table>`,
  accounting: `<p>Funds available = budget − (commitments + obligations + expenditures + other anticipated expenditures)${c('res')}. No GL journal is created by Budgetary Control itself.</p>`,
  flow: [['Enter transaction'], ['Check funds', 'Optional'], ['Submit / approve', 'Reserve funds'], ['Pass / warn / fail'], ['Fix or override']],
  example: `<p>A Vision India buyer approves a PO for INR 12 lakh against a programme with INR 10 lakh available and 2% tolerance. The PO fails with <i>Override available by others</i>. The programme head, an assigned overrider, overrides within the maximum override amount and the PO proceeds.</p>`,
  usecases: `<ul><li>Preview funds before submitting a large PO${c('vision')}.</li><li>Controlled exceptions with overrides${c('cb')}.</li></ul>`,
  gotchas: `<ul><li>Changes to control levels don't reprocess earlier transactions${c('chg')}.</li><li>Purge old funds-check attempts with Clear Budgetary Control Funds Check or Failures Requests${c('clear')}.</li></ul>`,
  security: `<p>Budget view needs Review Budget Impact (XCC_REVIEW_BUDGET_IMPACT_PRIV) and respects control budget data security${c('res')}.</p>`,
  takeaways: `<ul><li>Check = preview; reserve = consume.</li><li>Use Budget view to see what is using the budget.</li><li>Overrides are capped by a maximum amount.</li></ul>`,
}));

FFA.topics['gl-1f-5'] = T(['cash', 'cashacc', 'cb'], c => ({
  learn: `<ul><li>What cash controls do.</li><li>The automatic cash control budget.</li><li>Which GL accounts consume cash budget.</li></ul>`,
  concept: `<p>Cash controls fund a cash control budget from receipts and allow invoice payment only when cash budget is available${c('cash')}.</p>`,
  config: `
    <table><tr><th>Setting</th><th>Effect</th></tr>
      <tr><td>Receivables receipt funds the cash budget</td><td>Receipts add cash budget; only for ledgers whose business units use Multifund Accounting${c('cash')}</td></tr>
      <tr><td>Payables payment consumes the cash budget</td><td>Payments validated; if you don't control expenses you must still enable Budgetary Control for the ledger and Payables invoicing for the business unit${c('cash')}</td></tr>
      <tr><td>Accounts in Journals Subject to Cash Controls</td><td>Cash accounts whose journal lines hit the cash budget (debits increase, credits decrease funds available)${c('cashacc')}</td></tr></table>
    <p>Defaults of the auto-created cash control budget: one budget period for the ledger date range, control level Absolute, project "Any or no project", budget segment = balancing segment, status Not ready for use${c('cb')}.</p>`,
  flow: [['Enable cash controls'], ['Review cash control budget', 'Not ready for use'], ['Add accounts subject to cash controls'], ['Put in use']],
  example: `<p>A Vision India public-sector unit can pay suppliers only from collected funds. Receipts fund the cash budget; payment batches above available cash fail validation.</p>`,
  gotchas: `<ul><li>Use separate natural accounts for receipt confirmation, remittance, unapplied, unidentified and on-account receipts, or the cash budget is overstated${c('cashacc')}.</li><li>Reserved transactions aren't reprocessed when you change the account list${c('cashacc')}.</li></ul>`,
  takeaways: `<ul><li>Cash control = pay only what you've collected.</li><li>Check the auto-created budget before use.</li></ul>`,
}));

FFA.topics['gl-1f-6'] = T(['inqov', 'mon', 'rbcb', 'pre', 'clear'], c => ({
  learn: `<ul><li>Where to see budget, consumption and funds available.</li><li>Predefined Budgetary Control reports.</li><li>Housekeeping.</li></ul>`,
  concept: `<table><tr><th>Tool</th><th>Use</th></tr>
    <tr><td>Budget Monitor</td><td>Dashboard drill down a hierarchy with colour coding (e.g. red above 90% consumed)${c('mon')}</td></tr>
    <tr><td>Review Budgetary Control Balances</td><td>Direct search at lowest recorded level; drill to budget entries and transactions; transfer budget${c('rbcb')}</td></tr>
    <tr><td>Infolets</td><td>Budget Consumed and Funds Available${c('inqov')}</td></tr>
    <tr><td>Predefined reports</td><td>Budgetary Control Analysis, Results, Exception Analysis${c('inqov')}${c('pre')}</td></tr>
    <tr><td>OTBI</td><td>Balances and Transactions Real Time subject areas${c('inqov')}</td></tr>
    <tr><td>Financial Reporting, Smart View</td><td>Chart of accounts based balances${c('inqov')}</td></tr></table>`,
  process: `<p>Run <b>Clear Budgetary Control Funds Check or Failures Requests</b> to purge activity that doesn't affect balances (old funds checks, optionally failed reservations)${c('clear')}.</p>`,
  example: `<p>Vision India's budget manager starts each week on Budget Monitor, drills from the programme to cost centres, and opens Review Budgetary Control Balances to see the POs consuming the Travel budget.</p>`,
  gotchas: `<ul><li>Review Budgetary Control Balances doesn't drill down a hierarchy; start from Budget Monitor for that${c('rbcb')}.</li><li>Award and project balances aren't on Budget Monitor or infolets${c('inqov')}.</li></ul>`,
  reports: `<ul><li>Budgetary Control Results Report by Transaction / for Batch${c('pre')}.</li><li>Budget Import Analysis Report${c('pre')}.</li></ul>`,
  takeaways: `<ul><li>Budget Monitor for overview, Review Balances for detail.</li><li>Purge old funds checks regularly.</li></ul>`,
}));

FFA.topics['gl-1f-7'] = T(['ena', 'bcea', 'inv', 'diff'], c => ({
  learn: `<ul><li>How encumbrance journals are created.</li><li>Which accounting method to assign.</li><li>Invoice encumbrance.</li></ul>`,
  concept: `<p>Encumbrance accounting records requisitions (commitments) and POs (obligations) as encumbrance journals in GL. Subledger Accounting creates them and the actuals that reverse them; GL stores the balances. Basic encumbrance journals and balance types are in 1B.17${c('bcea')}.</p>`,
  config: `<table><tr><th>Enable encumbrance</th><th>Accounting method</th><th>Req/PO journals created</th><th>Manual encumbrance allowed</th></tr>
    <tr><td>No</td><td>Standard accrual</td><td>No</td><td>No</td></tr>
    <tr><td>Yes</td><td>Accrual with encumbrance accounting</td><td>Yes</td><td>Yes</td></tr>
    <tr><td>Yes</td><td>Standard accrual</td><td>No</td><td>Yes</td></tr></table>
    <p>Enable per ledger, business unit and transaction type${c('ena')}.</p>`,
  accounting: `<table><tr><th>Event</th><th>Journal</th></tr>
    <tr><td>PO approved</td><td>Dr Expense / Cr Encumbrance reserve (encumbrance balance type)</td></tr>
    <tr><td>Invoice accounted</td><td>Reverse the PO encumbrance; Dr Expense / Cr Liability (actual)</td></tr></table>
    <p class="small">⚠ Unverified — field knowledge: typical lines shown; actual accounts come from your SLA rules${c('bcea')}.</p>`,
  example: `<p>Vision India assigns <i>Accrual with encumbrance accounting</i> to its grants ledger. An INR 8 lakh PO creates an obligation in GL; when the invoice is accounted the obligation is reversed and expense recorded.</p>`,
  usecases: `<ul><li><b>Invoice encumbrance</b>: show actual expense at payment, not invoice validation; the invoice creates an invoice encumbrance that payment liquidates${c('inv')}.</li></ul>`,
  gotchas: `<ul><li>Budgetary Control balances aren't GL balances; budget and funds available aren't stored in GL${c('bcea')}.</li><li>Invoice encumbrance needs custom SLA rules (copy the predefined method if you haven't one)${c('inv')}.</li></ul>`,
  takeaways: `<ul><li>The accounting method decides whether PO/requisition journals are created.</li><li>SLA creates, GL stores.</li></ul>`,
}));

FFA.topics['gl-1f-8'] = T(['bend', 'cbi', 'nocf', 'surp', 'pocf', 'apocf', 'yeenc'], c => ({
  learn: `<ul><li>The year-end steps for control budgets.</li><li>Carrying forward surplus funds and open POs.</li><li>Encumbrance steps after carry forward.</li></ul>`,
  concept: `<p>At budget year-end you set up next year's control budget and decide what happens to surplus funds and open transactions. Rules depend on your jurisdiction: funds may lapse or carry forward${c('bend')}.</p>
    <p><b>New control budget or extend?</b> New if managers, control levels, rules or security change, or you want a clean cutoff; extend the end date if they stay the same and you analyse across years${c('cbi')}.</p>`,
  process: `<ol>
    <li><b>Clean up</b>: commitments aren't carried forward; cancel open requisitions or convert them to POs${c('nocf')}.</li>
    <li><b>Surplus funds</b>: confirm commitment = 0 and obligations are only what you'll carry; run <b>Carry Forward Funds Available Balances</b> from the Budgetary Control Dashboard (imports funds available as budget into the target period; not for project or EPM budgets)${c('surp')}.</li>
    <li><b>Open POs</b>: run <b>Carry Forward Purchase Order Budgetary Control Balances</b>: it final closes and reopens POs with a new budget date and can carry forward budget. Parameters include Ledger, PO Charge Account Filter, Finally Close Through Budget Date, Reopen Budget Date${c('apocf')}.</li>
    <li><b>Encumbrance</b>: run Create Accounting after the PO carry forward to move encumbrance journals to the new period${c('yeenc')}.</li></ol>`,
  config: `<p>Target control budget for funds carry forward must have the same budget chart of accounts, a calendar interval equal or larger, and hierarchies at the same or higher level${c('surp')}.</p>`,
  flow: [['Next year control budget'], ['Clean requisitions/POs'], ['Carry forward funds'], ['Carry forward POs'], ['Create Accounting', 'If encumbrance']],
  example: `<p>On 31-Mar-27 Vision India cancels 14 stale requisitions, carries INR 30 lakh surplus into FY28 and runs PO carry forward with Reopen Budget Date 01-Apr-27 for 220 open POs.</p>`,
  gotchas: `<ul><li>Report year-end obligation balances before PO carry forward: the prior-year obligation is zeroed if Default Date Rule isn't system date${c('pocf')}.</li><li>Account all matched invoices first or Payables accounting can error after PO reopen${c('pocf')}.</li><li>Budget periods must be open for both the close and reopen dates${c('apocf')}.</li></ul>`,
  takeaways: `<ul><li>Clean, carry funds, carry POs, account.</li><li>Commitments never carry forward automatically.</li></ul>`,
}));
})();
