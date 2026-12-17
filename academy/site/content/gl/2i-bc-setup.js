// Section 2I: Budgetary control setup (gl-2i-1).
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const P = t => S('faups', t);
const SRC = {
  en: P('Enable Budgetary Control'),
  filt: P('Example of Setting the Control Budget Filter'),
  ent: P('Overview of Enterprise Options'),
  liq: P('Additional Budgetary Control Liquidation Validation'),
  sec: P('Secure Control Budget Definitions'),
  sync: P('Synchronize Hierarchy Maintenance'),
  sum: P('Budget to Summary Accounts in General Ledger'),
  map: P('Chart of Accounts and Budgets Accounts Mapping'),
  jex: P('Budgetary Control Journal Exceptions'),
  diag: P('Budgetary Control and Encumbrance Accounting Enablement Diagnostic Test'),
  cbdiag: P('Control Budget Validation Diagnostic'),
  enc: P('Enable Encumbrance Accounting'),
  inv: P('Setting Up Invoice Encumbrance Accounting'),
  cash: P('Revenue and Cash Controls'),
};

FFA.topics['gl-2i-1'] = T(Object.keys(SRC), c => ({
  learn: `<ul><li>The setup order for budgetary control and encumbrance accounting.</li><li>Enterprise options and their irreversible choices.</li><li>Journal exceptions, budget-to-GL mapping and diagnostics.</li></ul>`,
  concept: `<p>Concepts and daily use are in section 1F. This topic is the implementer's checklist. Budgetary control is enabled for ledgers, business units, projects, transaction types and journal sources and categories, and those choices strongly affect how transactions are handled${c('en')}.</p>`,
  process: `<ol>
    <li><b>Manage Budgetary Control and Encumbrance Accounting</b> → Enterprise Options (table below)${c('ent')}.</li>
    <li>Enable budgetary control for the ledger and business units: Control Budget Filter (Ledger only, Project, Ledger or project), budget date validation failure options, Default Date Rule${c('en')}${c('filt')}.</li>
    <li>Review Journal Source and Category Exceptions${c('jex')}.</li>
    <li>Enable encumbrance accounting if required${c('enc')}; for invoice encumbrances, add SLA journal line rules (copy the predefined method and rule set first if you don't have your own)${c('inv')}.</li>
    <li>Optionally enable cash controls (a cash control budget is created automatically)${c('cash')}.</li>
    <li>Create control budgets (1F.2); if the budget also updates GL, set the chart of accounts to budget accounts mapping${c('map')}.</li>
    <li>Run the enablement and control budget diagnostics to check the setup${c('diag')}${c('cbdiag')}.</li></ol>`,
  config: `
    <p><b>Enterprise options</b>${c('ent')}</p>
    <table><tr><th>Option</th><th>What it does</th><th>Change after use?</th></tr>
      <tr><td>Additional Budgetary Control Liquidation Validation</td><td>Fails validation ("Budget period doesn't exist in the control budget") when a liquidation hits a different control budget than the original reservation; on automatically for new customers</td><td><b>No</b>: can't be disabled once enabled${c('liq')}</td></tr>
      <tr><td>Secure Control Budget Definitions</td><td>Only the creator, the budget manager or users granted access can update a control budget; grant with Manage Control Budget Data Access for Users (security context Control budget)${c('sec')}</td><td>—</td></tr>
      <tr><td>Synchronize Hierarchy Maintenance</td><td>The account hierarchies program processes GL and budgetary control hierarchies together${c('sync')}</td><td>—</td></tr>
      <tr><td>Budget to Summary Accounts in GL</td><td>Summary budget accounts appear in GL; generates "_base" members in the balances cube. Disable if you already created such values${c('sum')}</td><td>—</td></tr></table>
    <p><b>Journal Source and Category Exceptions</b>${c('jex')}: predefined exceptions when a ledger is enabled: Closing Journal, Cost Accounting, Open Balances, Initial Balances, Receipt Accounting, Revaluation (all categories). Option <b>Disable budgetary control for all journal source and categories</b> excludes all journals.</p>
    <p><b>Chart of accounts and budget accounts mapping</b>${c('map')}: for GL segments missing from the control budget, choose <b>Use a specified value when not provided in budget data</b> and give the value; for others keep <b>Always budgeted, use segment values from budget data</b>.</p>`,
  flow: [['Enterprise options', 'Some irreversible'], ['Ledger / BU enablement', 'Filter, date rule'], ['Journal exceptions', 'Which journals skip control'], ['Encumbrance / cash', 'Optional'], ['Control budgets', '1F.2'], ['Diagnostics', 'Check setup']],
  example: `<p>Vision India's government grant unit: enterprise options with Secure Control Budget Definitions on so only the grant budget manager edits the grant budget; ledger filter Ledger or project; Default Date Rule = Prior related transaction budget date. The Revaluation source stays in exceptions so revaluation journals aren't funds-checked.</p>`,
  gotchas: `<ul><li>New predefined journal sources added after enablement aren't added to the exceptions automatically; add them yourself${c('jex')}.</li><li>Cash budget funding from receipts applies only to ledgers with business units enabled for Multifund Accounting${c('cash')}.</li></ul>`,
  reports: `<p>Diagnostics: run <b>Control Budget Validation Diagnostic</b> from Troubleshooting → Run Diagnostics Tests as the application diagnostics administrator; attach the result to a service request if needed${c('cbdiag')}.</p>`,
  takeaways: `<ul><li>Enterprise options first; liquidation validation is permanent.</li><li>Check journal exceptions after every update.</li><li>Use diagnostics before go-live.</li></ul>`,
}));
})();
