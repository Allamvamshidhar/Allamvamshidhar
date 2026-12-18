// Expenses section 1C (ex-1c-1, ex-1c-2).
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const I = t => S('faiex', t);
const SRC = {
  pol: I('Options for Configuring Expense Policies'),
  appr: I('How You Configure Approval Rules'),
  aud: I('Audit Selection Rules'),
  acct: I('How Expense Item Accounting Is Derived'),
};
const L = (h, t) => `<a href="#t--${h}">${t}</a>`;

FFA.topics['ex-1c-1'] = T(['pol', 'appr', 'aud'], c => ({
  learn: `<ul><li>Receipt, card usage and conversion rate policies.</li><li>Expense approval rule sets in the BPM Worklist.</li><li>Audit selection rules.</li></ul>`,
  usecases: `<ul><li>Vision US wants receipts over a limit, card use for car rentals over 100 USD, and audits of large reports.</li></ul>`,
  concept: `<p>Policies warn or stop employees at entry; approval rules decide who approves; audit selection rules decide which reports an auditor checks${c('pol')}${c('appr')}${c('aud')}.</p>`,
  process: `<ol><li>Per expense type: receipt rule (cash only, or card and cash), amount over which a receipt is required, warning and error tolerances${c('pol')}.</li>
    <li>Card usage policy: cash limits per expense category with warning and error tolerances${c('pol')}.</li>
    <li>Conversion rates per business unit on Edit Conversion Rates and Policies: rate type (Corporate, Spot or User), default onto new reports, tolerances, optionally per currency${c('pol')}.</li>
    <li>Approval rules: Setup and Maintenance › Financials › Expenses › Manage Expense Approval Rules › Oracle BPM Worklist; Task Configuration tab; task FinExmWorkflowExpenseApproval; Assignees tab${c('appr')}.</li>
    <li>Audit selection rules on the Create Audit Selection Rule page, assigned to business units${c('aud')}.</li></ol>`,
  config: `<table><tr><th>Approval rule set</th><th>Approver</th></tr>
    <tr><td>ExpenseReportRuleSet</td><td>Supervisor; predefined: approval over 1000, automatic at or below${c('appr')}</td></tr>
    <tr><td>CostCenterRuleSet / SerialCostCenterRuleSet</td><td>Cost center owners, parallel / serial${c('appr')}</td></tr>
    <tr><td>ProjectManagerRuleSet / SerialProjectManagerRuleSet</td><td>Project managers, parallel / serial${c('appr')}</td></tr>
    <tr><td>ExpenseRuleSet / SerialExpenseRuleSet</td><td>A specialist by expense type, parallel / serial${c('appr')}</td></tr>
    <tr><td>CustomSerialParticipantRuleSet / CustomParallelParticipantRuleSet</td><td>Your own extra rules${c('appr')}</td></tr></table>
    <table><tr><th>Audit selection rule</th><th>Note</th></tr>
    <tr><td>Percentage of all reports</td><td>Random; 100 audits everything${c('aud')}</td></tr>
    <tr><td>Report greater than an amount</td><td>In a ledger currency, converted at the GL daily rate on submission date; no rate means the rule is ignored${c('aud')}</td></tr>
    <tr><td>Required receipts</td><td>Any line needing a receipt, provided or not${c('aud')}</td></tr>
    <tr><td>Missing imaged receipts, policy violations, audit list, expenses older than N days, individual status, keywords, commute distance variance</td><td>${c('aud')}</td></tr></table>`,
  flow: [['Policies', 'At entry'], ['Approval rules', 'BPM Worklist'], ['Audit selection', 'After approval'], ['Auditor', 'Audit']],
  example: `<p>Oracle's car rental example: cash limit 100 USD, warning tolerance 5%, error 10%. A 104 USD cash rental passes, 107 USD warns, and 112 USD blocks submission${c('pol')}.</p>`,
  gotchas: `<ul><li>With no audit selection rules, all reports are approved automatically, with no audit${c('aud')}.</li>
    <li>Warnings are tracked on the report; errors aren't, because they block submission${c('pol')}.</li>
    <li>Conversion rate policies apply to cash expenses only, not card expenses${c('pol')}.</li>
    <li>The audit list rule only selects people automatically if both the rule and an audit list rule are assigned to the same business unit${c('aud')}.</li></ul>`,
  reports: `<p>Policy warnings in the Expense Items section of Edit Expense Report${c('pol')}.</p>`,
  security: `<p>Approval rules in the BPM Worklist need the Financial Application Administrator role (FUN_FINANCIAL_APPLICATION_ADMINISTRATOR)${c('appr')}.</p>`,
  takeaways: `<ul><li>Policies at entry, approval rules after submit, audit selection after approval.</li><li>No audit rules means no audit.</li></ul>`,
}));

FFA.topics['ex-1c-2'] = T(['acct'], c => ({
  learn: `<ul><li>Where the expense account on each item comes from.</li><li>Partial and full override.</li></ul>`,
  usecases: `<ul><li>A Vision US employee charging a hotel night to another department.</li></ul>`,
  concept: `<p>The employee's default expense account comes from HR; the expense type supplies the natural account; privileges and a profile option decide what the employee may change${c('acct')}.</p>`,
  process: `<ol><li>HR holds the default expense account, for example 01-520-0000-0000-000${c('acct')}.</li>
    <li>The expense type overlays its natural account: Hotel 7670 gives 01-520-7670-0000-000${c('acct')}.</li>
    <li>With the <b>Override Expense Account Allocation</b> privilege, the employee can change company and department: 02-540-7670-0000-000${c('acct')}.</li>
    <li>With profile option <b>EXM_ALLOW_FULL_ACCT_OVERRIDE</b> enabled, any segment can change: 02-540-7670-3251-478${c('acct')}.</li>
    <li>On reimbursement, Payables pulls the item accounting from Expenses into the payment request${c('acct')}.</li></ol>`,
  accounting: `<p>The derived account is the debit on the payment request; the credit is the employee liability (see ${L('ex--ex-1b-1', 'cash advances')} for the liability entries)${c('acct')}.</p>`,
  config: `<table><tr><th>Control</th><th>Effect</th></tr>
    <tr><td>HR default expense account</td><td>Base account${c('acct')}</td></tr>
    <tr><td>Expense type natural account</td><td>Overlays the natural account segment${c('acct')}</td></tr>
    <tr><td>Override Expense Account Allocation privilege</td><td>Change company and department${c('acct')}</td></tr>
    <tr><td>EXM_ALLOW_FULL_ACCT_OVERRIDE</td><td>Change all segments${c('acct')}</td></tr></table>`,
  flow: [['HR default', '01-520-0000'], ['Expense type', '+7670'], ['Privilege', 'Company / dept'], ['Profile option', 'All segments'], ['Payables', 'Accounting']],
  example: `<p>Oracle's steps, paraphrased: 01-520-0000-0000-000 → 01-520-7670-0000-000 → 02-540-7670-0000-000 → 02-540-7670-3251-478${c('acct')}.</p>`,
  gotchas: `<ul><li>Segment changes on the item are applied to the accounting distributions in the background${c('acct')}.</li>
    <li>Without the privilege the employee can't change the account at all; the full-override profile option widens that to every segment${c('acct')}.</li></ul>`,
  reports: `<p>The Payables invoice distributions show the result${c('acct')}.</p>`,
  security: `<p>The privilege controls the partial override${c('acct')}.</p>`,
  takeaways: `<ul><li>HR account + type natural account = default.</li><li>Privilege for company and department; profile option for everything.</li></ul>`,
}));
})();
