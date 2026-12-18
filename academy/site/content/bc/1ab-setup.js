// Budgetary Control sections 1A and 1B (bc-1a-1 … bc-1b-2).
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const P = t => S('faups', t);
const SRC = {
  ov: P('Overview of Budgetary Control and Encumbrance Accounting'),
  diff: P('Difference between Budgetary Control and Encumbrance Accounting'),
  dec: P('Deciding Between Budgetary Control and Encumbrance Accounting'),
  en: P('Enable Budgetary Control'),
  cb: P('Control Budgets'),
  opt: P('Control Budget Options'),
  appl: P('How You Determine Applicable Control Budgets'),
  per: P('Budget Period Status Options'),
  jex: P('Budgetary Control Journal Exceptions'),
  cash: P('Revenue and Cash Controls'),
  chg: P('Change Budgetary Control Validations'),
};
const L = (h, t) => `<a href="#t--${h}">${t}</a>`;

FFA.topics['bc-1a-1'] = T(['ov', 'diff', 'dec'], c => ({
  learn: `<ul><li>What Budgetary Control does and what encumbrance accounting does.</li><li>How to decide which to enable.</li></ul>`,
  usecases: `<ul><li>Vision US wants purchase orders stopped when a department's budget runs out.</li><li>Vision India wants GL to show open purchase order obligations.</li></ul>`,
  concept: `<p>They are two independent features${c('ov')}.</p>
    <table><tr><th>Budgetary Control</th><th>Encumbrance accounting</th></tr>
    <tr><td>Checks whether transactions have enough funds and are subject to control; reserves funds on submit or approval${c('diff')}</td><td>Creates encumbrance journals for requisitions and purchase orders, and actual journals with the Standard Accrual with Encumbrances method${c('diff')}</td></tr>
    <tr><td>Keeps budget, funds reserved (commitments, obligations, expenditures) and funds available balances for expense accounts, without journals${c('diff')}</td><td>Keeps encumbrance and actual balances in GL by the ledger's calendar and chart of accounts${c('diff')}</td></tr>
    <tr><td>Revenue, liability and equity accounts aren't supported${c('diff')}</td><td>Doesn't maintain funds available in GL; only Budgetary Control does${c('diff')}</td></tr></table>`,
  process: `<ol><li>Real-time validation of requisitions, POs, invoices, receipts and journals against budget? → Budgetary Control${c('dec')}.</li>
    <li>GL journals or GL reports for commitments and obligations? → encumbrance accounting${c('dec')}.</li>
    <li>Budget versus actual reporting alone needs neither${c('dec')}.</li></ol>`,
  flow: [['Need spend control?', 'Budgetary Control'], ['Need GL obligations?', 'Encumbrance'], ['Both?', 'Enable both'], ['Neither', 'GL budgets only']],
  example: `<p>Vision US (illustrative) enables Budgetary Control only. Vision India enables both, so POs are funds checked and also appear as obligations in GL.</p>`,
  gotchas: `<ul><li>Budgetary Control balances aren't journals; they won't appear in GL${c('diff')}.</li>
    <li>Optional invoice encumbrances report actuals at payment instead of validation (see ${L('bc--bc-1d-1', '1D.1')})${c('diff')}.</li></ul>`,
  reports: `<p>See ${L('bc--bc-1d-2', '1D.2')}.</p>`,
  security: `<p>Budget manager roles for budgets; transaction roles for funds checks.</p>`,
  takeaways: `<ul><li>Budgetary Control = stop overspending.</li><li>Encumbrance = obligations in GL.</li></ul>`,
}));

FFA.topics['bc-1a-2'] = T(['en', 'appl', 'jex', 'cash'], c => ({
  learn: `<ul><li>Where Budgetary Control is enabled.</li><li>The Control Budget Filter and failure options.</li></ul>`,
  usecases: `<ul><li>Controlling by ledger accounts, by project, or both.</li></ul>`,
  concept: `<p>Enable Budgetary Control for ledgers, business units assigned to a ledger, projects, transaction types, and journal sources and categories${c('en')}. Key options: Control Budget Filter; Fail Budgetary Control for Budget Dates Not in Valid Budget Date Range; Default Date Rule${c('en')}.</p>`,
  process: `<ol><li>Choose the Control Budget Filter: Ledger only, Project, or Ledger or project${c('en')}.</li>
    <li>Decide whether budget dates outside all control budget periods should fail; by default they pass${c('en')}.</li>
    <li>Enable the transaction types and journal sources and categories to control${c('en')}.</li>
    <li>Project control budgets are created automatically when a project budget is baselined in Project Management${c('appl')}.</li></ol>`,
  config: `<table><tr><th>Option</th><th>Effect</th></tr>
    <tr><td>Control Budget Filter</td><td>Ledger only, Project, or Ledger or project; decides which control budget checks funds${c('en')}</td></tr>
    <tr><td>Transaction budget date falls outside of date range across all budgets</td><td>Yes fails such transactions; default lets them pass${c('en')}</td></tr></table>`,
  flow: [['Ledger / BU', 'Enable'], ['Filter', 'Ledger, project or both'], ['Failure options', 'Dates outside'], ['Transactions', 'Types, sources']],
  example: `<p>Vision US (illustrative) uses Ledger only and sets out-of-range budget dates to fail, so nothing slips through outside the fiscal year's budgets.</p>`,
  gotchas: `<ul><li>The options have critical effects on how transactions are handled; decide before go-live${c('en')}.</li>
    <li>Exclude a journal source and category from validation with the Journal Source and Category Exceptions table, or disable it for all journal sources and categories${c('jex')}.</li>
    <li>Cash controls fund a cash control budget from receipts and allow invoice payment only when cash funds are available${c('cash')}.</li></ul>`,
  reports: `<p>Budgetary Control and Encumbrance Accounting Enablement Diagnostic Test.</p>`,
  security: `<p>Setup access.</p>`,
  takeaways: `<ul><li>Filter decides ledger vs project control.</li><li>Out-of-range dates pass unless you say otherwise.</li></ul>`,
}));

FFA.topics['bc-1b-1'] = T(['opt', 'cb', 'chg'], c => ({
  learn: `<ul><li>Control levels, tolerance, override and supplemental rules.</li><li>When control budgets need trees.</li></ul>`,
  usecases: `<ul><li>Hard stop for travel, warning only for supplies.</li></ul>`,
  concept: `<table><tr><th>Control level</th><th>Effect</th></tr>
    <tr><td>Absolute</td><td>Stops the transaction if funds are insufficient after tolerance${c('opt')}</td></tr>
    <tr><td>Advisory</td><td>Warns if funds are insufficient after tolerance${c('opt')}</td></tr>
    <tr><td>Track</td><td>No warnings; reports consumption only${c('opt')}</td></tr>
    <tr><td>None</td><td>No validation; no reservation or tracking; often used with supplemental rules${c('opt')}</td></tr></table>
    <p><b>Tolerance</b>: amount or percentage allowed over budget. <b>Override</b>: lets a failed transaction continue (insufficient funds or closed period). <b>Supplemental rules</b>: exceptions to level and tolerance${c('opt')}.</p>`,
  process: `<ol><li>Create the control budget and choose segments to control by.</li>
    <li>If budget is controlled at parent values, use a tree with labels on those parents; detail-level budgets don't need trees${c('cb')}.</li>
    <li>Set control level, tolerance, override and supplemental rules${c('opt')}.</li></ol>`,
  flow: [['Segments', 'Control by'], ['Tree + label', 'If parent level'], ['Level', 'Absolute…None'], ['Tolerance', 'Over budget'], ['Rules', 'Exceptions']],
  example: `<p>Vision US (illustrative): Absolute for travel with 0 tolerance, Advisory for supplies with 5%.</p>`,
  gotchas: `<ul><li>Each detail value under control must roll up to exactly one parent with the label in each control budget${c('cb')}.</li>
    <li>Changes to validations (level, tolerance, overrides, rules) affect only new transactions; what you can change depends on the control budget status${c('chg')}.</li></ul>`,
  reports: `<p>Control Budget Validation Diagnostic.</p>`,
  security: `<p>Control budget definitions can be secured.</p>`,
  takeaways: `<ul><li>Absolute stops; Advisory warns; Track reports; None skips.</li><li>Trees for parent-level budgets.</li></ul>`,
}));

FFA.topics['bc-1b-2'] = T(['appl', 'per'], c => ({
  learn: `<ul><li>How a transaction finds its control budgets.</li><li>How budget period status changes the result.</li></ul>`,
  usecases: `<ul><li>Freezing spending during year-end close but allowing GL adjustments.</li></ul>`,
  concept: `<p>Ledger only: the ledger and budget date match the control budget's ledger and from–to periods. Project, or Ledger or project: ledger, project and budget date${c('appl')}.</p>`,
  config: `<table><tr><th>Period status</th><th>Result</th></tr>
    <tr><td>Never opened</td><td>Fail${c('per')}</td></tr>
    <tr><td>Available for budgeting</td><td>Pass for budget entries, fail for others${c('per')}</td></tr>
    <tr><td>Open</td><td>Pass${c('per')}</td></tr>
    <tr><td>Close pending</td><td>Fail for initial budget imports and subledger transactions (except PO final close); pass for budget revisions, GL and subledger journals and PO final close${c('per')}</td></tr>
    <tr><td>Closed, Permanently closed</td><td>Fail${c('per')}</td></tr></table>`,
  process: `<ol><li>Open periods for budgeting, load budgets, then open for transactions.</li>
    <li>At close, set Close pending so only journals and PO final close consume funds${c('per')}.</li><li>Close the period.</li></ol>`,
  flow: [['Never opened'], ['Available for budgeting'], ['Open'], ['Close pending'], ['Closed']],
  example: `<p>Vision US sets March to Close pending during close: new POs fail, accrual journals still pass${c('per')}.</p>`,
  gotchas: `<ul><li>Close pending also protects the initial budget from changes during close${c('per')}.</li></ul>`,
  reports: `<p>Budgetary Control Results.</p>`,
  security: `<p>Budget manager access.</p>`,
  takeaways: `<ul><li>Ledger + budget date (+ project) pick the budget.</li><li>Use Close pending at period end.</li></ul>`,
}));
})();
