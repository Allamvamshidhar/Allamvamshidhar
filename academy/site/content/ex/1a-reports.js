// Expenses section 1A (ex-1a-1 … ex-1a-3).
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const U = t => S('fawde', t);
const SRC = {
  wa: U('Overview of the Expenses Work Area'),
  tmpl: U("What's an expense template?"),
  typ: U("What's the difference between an expense type and an expense item?"),
  item: U('Example of Itemizing a Hotel Bill'),
  split: U('How You Split Expenses'),
  dup: U('Detection of Duplicate Expenses'),
  appr: U('Expense Report Approval'),
  aud: U('Overview of the Audit Expense Report'),
  act: U('Audit Actions'),
  short: U('Can I reject part of an expense report?'),
  miss: U('How Missing Receipts Are Processed'),
  hold: U('Expense Report Payment Hold Rules'),
  pay: U('How Expense Report Payment Requests Are Processed'),
};
const L = (h, t) => `<a href="#t--${h}">${t}</a>`;

FFA.topics['ex-1a-1'] = T(['wa', 'tmpl', 'typ', 'item', 'split', 'dup'], c => ({
  learn: `<ul><li>Templates, expense types and expense items.</li><li>Itemizing a hotel bill and splitting costs.</li><li>How duplicates are caught.</li></ul>`,
  usecases: `<ul><li>A Vision US employee back from a trip with a hotel bill that includes a personal movie.</li></ul>`,
  concept: `<p>An <b>expense template</b> groups expense types for a purpose; you pick one when entering expenses${c('tmpl')}. An <b>expense type</b> is a potential expense defined in setup; an <b>expense item</b> is the actual expense, always tied to a type${c('typ')}.</p>`,
  process: `<ol><li>Me › Expenses opens the Expenses work area; create the report${c('wa')}.</li>
    <li>Enter expense items (cash or corporate card) against the template's types${c('wa')}${c('typ')}${c('item')}.</li>
    <li>Itemize mixed bills into business and personal lines; card charges may arrive as one line or already itemized, depending on setup${c('item')}.</li>
    <li>Split shared costs across projects or accounts by percentage or amount, at item or itemization level, if your privileges allow${c('split')}.</li>
    <li>Submit${c('wa')}.</li></ol>`,
  flow: [['Template', 'Types'], ['Items', 'Cash / card'], ['Itemize', 'Business / personal'], ['Split', 'Projects / accounts'], ['Submit', 'Approval']],
  example: `<p>Oracle's own example itemizes a hotel bill into business and personal lines with one expense shared by two cost centers${c('item')}.</p>`,
  gotchas: `<ul><li>Personal itemization lines can't be split${c('split')}.</li>
    <li>Duplicate detection checks the employee's expenses from the last six months on amount, date, currency, type, merchant and more; only unsubmitted expenses are marked as duplicates of submitted ones${c('dup')}.</li></ul>`,
  reports: `<p>Expense Items infotile shows itemization indicators${c('item')}.</p>`,
  security: `<p>Split and account override depend on assigned privileges${c('split')}.</p>`,
  takeaways: `<ul><li>Template → type → item.</li><li>Itemize mixed bills; split shared costs.</li></ul>`,
}));

FFA.topics['ex-1a-2'] = T(['appr', 'aud', 'act', 'short', 'miss', 'hold'], c => ({
  learn: `<ul><li>Approval routing.</li><li>What auditors can do, including short pay.</li><li>Missing receipts and payment holds.</li></ul>`,
  usecases: `<ul><li>A report over policy needs partial rejection.</li><li>Receipts never arrive.</li></ul>`,
  concept: `<p>Submission starts approval; notifications go to the BPM Worklist or email. Routing can follow supervisor or position hierarchy, cost center or project managers, or the template's approver${c('appr')}.</p>
    <p>After approval, an auditor can complete, reject, request information, warn, waive receipts, release holds, confirm manager approval or return the report, and adjust types, itemizations, reimbursable amounts and accounting${c('aud')}.</p>`,
  process: `<ol><li>Employee submits; approvers act${c('appr')}.</li>
    <li>Auditor audits; with Expense Report Audit Approval set to In parallel with manager approval, audit can start before the manager approves${c('act')}.</li>
    <li>Short pay questionable lines with an audit issue; on Complete Audit the report splits into approved and short-paid reports${c('short')}.</li>
    <li>Process Overdue and Missing Receipts sends missing receipt or declaration notifications${c('miss')}.</li>
    <li>Process Expense Report Reimbursement checks hold rules and releases holds when receipts are received, waived or declared, or the auditor releases them${c('hold')}.</li></ol>`,
  flow: [['Submit'], ['Approve', 'Manager'], ['Audit', 'Adjust / short pay'], ['Receipts', 'Missing → declaration'], ['Holds', 'Release'], ['Pay']],
  example: `<p>A Vision US auditor short-pays a minibar line; the approved part goes to payment and the short-paid report returns to the employee to fix or delete${c('short')}.</p>`,
  gotchas: `<ul><li>Auditors can't change the type of mileage or per diem items, or project information${c('aud')}.</li>
    <li>A held report pays neither the employee nor the card issuer only when the card option is Both Pay and Apply Hold Rule To covers reports of both individuals and corporate card issuers${c('hold')}.</li>
    <li>Project-only reports aren't held by default; select Apply hold rules to expense reports to include them${c('hold')}.</li></ul>`,
  reports: `<p>Audit Expense Report page; notifications${c('act')}.</p>`,
  security: `<p>Expense auditor and approver roles.</p>`,
  takeaways: `<ul><li>Short pay splits the report.</li><li>Holds release on receipt, waiver, declaration or manually.</li></ul>`,
}));

FFA.topics['ex-1a-3'] = T(['pay'], c => ({
  learn: `<ul><li>How approved reports become Payables payment requests.</li><li>Both Pay card reports.</li></ul>`,
  usecases: `<ul><li>Weekly reimbursement run.</li></ul>`,
  concept: `<p>Auditors run Process Expense Reimbursement. It fills the Payables Open Invoice Interface, creates employee and card issuer payment requests, and handles processed and rejected reports${c('pay')}.</p>`,
  process: `<ol><li>Both Pay reports are processed automatically after approval: card transactions copy to a new card issuer report numbered .1, .2${c('pay')}.</li>
    <li>Run Process Expense Reimbursement: one interface header per report, one line per eligible item (amount, tax event class and classification codes, project and task, payment function and method)${c('pay')}.</li>
    <li>Payables imports and pays (see ${L('ap--ap-1a-1', 'AP')}).</li></ol>`,
  accounting: `<p>Card issuer reports are accounted against the expense clearing account for the card's company account${c('pay')}.</p>`,
  flow: [['Approved'], ['Both Pay split', '.1 report'], ['Reimbursement process', 'Interface'], ['Payables', 'Payment request'], ['Payments']],
  example: `<p>A Vision US report with cash and Both Pay card lines becomes the employee report plus report .1 for the card issuer${c('pay')}.</p>`,
  gotchas: `<ul><li>Only Business and Business - Employee Paid expenses are reimbursed${c('pay')}.</li>
    <li>Project, tax codes and distributions aren't copied to the card issuer report${c('pay')}.</li>
    <li>A payee is created in Payments if the employee has none${c('pay')}.</li></ul>`,
  reports: `<p>Payables import results.</p>`,
  security: `<p>Expense auditors run the process${c('pay')}.</p>`,
  takeaways: `<ul><li>Process Expense Reimbursement → Payables interface.</li><li>Both Pay creates card issuer reports.</li></ul>`,
}));
})();
