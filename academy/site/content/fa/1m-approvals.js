// Section 1M (Approvals and Transaction Console): fa-1m-1, fa-1m-2.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const A = t => S('faalm', t);
const SRC = {
  ov: A('Overview of Oracle Assets Approvals'),
  how: A('How Oracle Assets Transactions Are Approved'),
  en: A('Enable Approvals'),
  wf: A('Create a Workflow in a Spreadsheet'),
  dl: A('Download the Rules Template for the First Time'),
  mod: A('Download the Template to Modify Your Rules'),
  ind: A('How You Initiate Approvals for Individual Asset Transactions'),
  mass: A('Initiate Approvals for Mass Additions'),
  mtr: A('How You Initiate Approvals for Mass Adjustments, Transfers, and Retirements'),
  tpl: A('Overview of the Asset Transactions Approval Rule Creation Template'),
  def: A('Define Approval Rules'),
  ops: A('Supported Operators for Approval Conditions'),
  ex: A('Examples of Rules in the Asset Transactions Approval Rule Creation Template'),
  ds: A('Data Sets'),
  err: A('How You Correct Errors Caused During the Approval Process'),
  tce: A('Enable the Transaction Console'),
  find: A('How You Find Transactions in the Transaction Console'),
  act: A('Actions for Managing Transactions'),
};

FFA.topics['fa-1m-1'] = T(['ov', 'how', 'en', 'wf', 'dl', 'mod', 'ind', 'mass', 'mtr', 'tpl', 'def', 'ops', 'ex', 'ds'], c => ({
  learn: `<ul><li>Which asset transactions can need approval, and when approval starts.</li><li>Writing approval rules in the spreadsheet template.</li><li>Approvals for single and mass transactions.</li></ul>`,
  usecases: `<ul><li>Vision US wants retirements over 10,000 approved by the controller and CFO.</li><li>Vision India auto-approves additions below a threshold and routes the rest to the cost center manager.</li></ul>`,
  concept: `<p>Approvals cover additions, transfers, retirements, reclassifications and cost or method adjustments. Routine transactions can be auto-approved while exceptions go to managers${c('ov')}.</p>
    <ul><li><b>Single transactions:</b> approval starts on Submit. Each transaction gets its own notification${c('how')}.</li>
    <li><b>Mass transactions:</b> approval starts when the queue is Post. One notification goes per transaction group, and the whole group is approved${c('how')}${c('mtr')}.</li>
    <li>Approvers respond by email, from the worklist or in the app. Approved transactions post automatically, and the history is on Asset Inquiry${c('how')}.</li>
    <li>Only Change Category and Cost and Rule Change adjustments trigger approval${c('ind')}.</li></ul>`,
  process: `<ol><li>Before enabling, finish legacy migration and clear pending transactions in the infotiles${c('en')}.</li>
    <li>Manage Asset Books > Edit Book > Enable Approvals: Additions, Adjustments, Transfers, Retirements or All${c('en')}.</li>
    <li>Setup and Maintenance > Manage Workflow Rules in Spreadsheet. Select Asset Transactions Approval Workflow and download the template (Excel 2016 or later, macros on)${c('wf')}${c('dl')}.</li>
    <li>Fill the Addition, Adjustment, Transfer, Retirement and Mass sheets, and Data Sets if approvers vary by attribute. Click Generate Rule File, upload it and verify${c('tpl')}${c('wf')}.</li>
    <li>To change rules later, download the file in the Last Successful Upload column, edit and re-upload${c('mod')}.</li>
    <li>Mass additions: create a transaction group (Prepare Source Lines > Manage Transaction Groups). In Add Assets in Spreadsheet set Approval Group = Mass, the transaction group and queue Post, then click Post${c('mass')}.</li></ol>`,
  accounting: `<p>Approval changes no accounting. A transaction is posted only when fully approved, and its normal accounting follows (see 1A.2)${c('how')}.</p>`,
  config: `<table><tr><th>Approval Routing</th><th>Who gets it</th></tr>
    <tr><td>Supervisory Hierarchy / Job Level Hierarchy</td><td>Up the hierarchy from the first approver${c('def')}</td></tr>
    <tr><td>Group in Parallel / Group in Serial / Group First Responder</td><td>All must act; one at a time; first response wins${c('def')}</td></tr>
    <tr><td>User / Role</td><td>A named user, or users with a role${c('def')}</td></tr>
    <tr><td>Auto Approve / Auto Reject / Skip Approval</td><td>No notifications${c('def')}</td></tr>
    <tr><td>FYI</td><td>Information only${c('def')}</td></tr></table>
    <p>Each rule also has a Rule Priority (default Medium) and approval conditions. Operators include In, Between, Starts with, Contains, Matches, On or before, and Not as a prefix. Dates use DD-MMM-YYYY or DD/MMM/YYYY${c('def')}${c('ops')}.</p>`,
  flow: [['Enable on book', 'Transaction types'], ['Rule spreadsheet', 'Generate and upload'], ['Submit or Post', 'Approval starts'], ['Approvers respond', 'In sequence'], ['Auto post', 'History on Asset Inquiry']],
  example: `<p>Oracle's sample retirement rule has three bands: below 1,000 needs a senior accountant; 1,000 to 10,000 a manager and director; above 10,000 a manager, director and CFO. Vision US copies this pattern for its own book, with one rule per band so every amount is covered${c('ex')}${c('tpl')}.</p>`,
  gotchas: `<ul><li>Rules must cover every possible condition. A gap makes transactions fail after they're submitted${c('tpl')}${c('mtr')}.</li>
    <li>Don't define multiple rules for the same asset book, and give each mass transaction a unique batch name${c('tpl')}.</li>
    <li>Every upload replaces all existing rules. Don't drop rules you still need${c('wf')}${c('mod')}.</li>
    <li>Don't enable Default status to Post for Payables invoice lines where additions need approval${c('en')}.</li>
    <li>A transaction saved for later starts approval only when submitted${c('how')}.</li></ul>`,
  reports: `<p>Approval history is on Asset Inquiry. In-flight approvals are tracked in the Transaction Console (1M.2)${c('how')}.</p>`,
  security: `<p>If Manage Workflow Rules in Spreadsheet isn't visible, a Financial Application Administrator enables Approval Routing Administration under Offerings > Financials > Opt in Features${c('wf')}.</p>`,
  takeaways: `<ul><li>Enable per book and transaction type.</li><li>Rules live in one spreadsheet; each upload replaces them.</li><li>Make rules exhaustive or transactions fail.</li></ul>`,
}));

FFA.topics['fa-1m-2'] = T(['err', 'tce', 'find', 'act'], c => ({
  learn: `<ul><li>Enabling the Transaction Console for Assets.</li><li>Finding stuck or failed approval transactions.</li><li>Actions such as reassign, recover and withdraw.</li></ul>`,
  usecases: `<ul><li>A Vision US retirement has waited a week because the approver is on leave.</li><li>A Vision India addition failed approval because no rule matched.</li></ul>`,
  concept: `<p>The Transaction Console shows each approval transaction's status and current assignee. It explains errors through diagnostic logs, which can show the rule conditions that caused a failure, and lets you act on the transaction${c('err')}.</p>`,
  process: `<ol><li>Enable it: in Manage Standard Lookups create lookup type FA_ADVANCE_DEV_CODE (module Assets) with lookup code FA_ENABLE_TAC, enabled${c('tce')}.</li>
    <li>Open Navigator > Tools > Transaction Console > Transaction Summary. Check Last Refresh and click Refresh if needed${c('find')}.</li>
    <li>Filter by status, such as Failed, or search by Name (asset number – book) or Process Name, such as Asset Adjustments Approval${c('find')}.</li>
    <li>Open a transaction for its diagnostics, or act on it from the results table${c('find')}.</li>
    <li>A rejected transaction can be resubmitted. If it shouldn't be processed, set it to Delete${c('find')}.</li></ol>`,
  accounting: `<p>No accounting until the transaction is approved and posted (see 1M.1)${c('err')}.</p>`,
  config: `<table><tr><th>Action</th><th>Use</th></tr>
    <tr><td>Reassign</td><td>Send the task to another approver, the submitter or someone else${c('act')}</td></tr>
    <tr><td>Recover</td><td>Restart from where it stopped after you fix the cause${c('act')}</td></tr>
    <tr><td>Withdraw</td><td>Remove the task so the submitter can resubmit${c('act')}</td></tr>
    <tr><td>Terminate Process</td><td>End it completely${c('act')}</td></tr>
    <tr><td>Approve / Reject</td><td>If the task is assigned to you${c('act')}</td></tr>
    <tr><td>Alert Initiator on Error, Add Comment, Download</td><td>Notify, annotate, export${c('act')}</td></tr></table>`,
  flow: [['Enable lookup', 'FA_ENABLE_TAC'], ['Transaction Summary', 'Filter Failed'], ['Diagnostics', 'See failing condition'], ['Fix rule', 'Upload rules'], ['Recover', 'Continues']],
  example: `<p>A Vision India addition shows Failed. The diagnostic log shows its cost fell in a gap between two rules. The admin adds the missing band to the rule spreadsheet, uploads it, and uses Recover on the transaction${c('err')}${c('act')}.</p>`,
  gotchas: `<ul><li>Statuses refresh hourly through Refresh Transaction Administrator Console Transaction Status. Schedule it more often or open the transaction to refresh it${c('find')}.</li>
    <li>The actions available depend on the transaction status and your roles${c('act')}.</li></ul>`,
  reports: `<p>Download exports the selected transactions to a spreadsheet${c('act')}.</p>`,
  security: `<p>Actions depend on your assigned roles${c('act')}.</p>`,
  takeaways: `<ul><li>Enable with FA_ADVANCE_DEV_CODE / FA_ENABLE_TAC.</li><li>Diagnose failures from the log.</li><li>Fix, then Recover.</li></ul>`,
}));
})();
