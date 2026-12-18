// Lease Accounting section 1B (la-1b-1 … la-1b-3).
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const U = t => S('faula', t), I = t => S('faila', t);
const SRC = {
  proc: U('Overview of the Lease Processes'),
  val: U('Validate Leases'),
  gen: U('Generate Lease Schedules'),
  act: U('Activate Leases'),
  pay: U('Process Expense Lease Payments'),
  mpay: U('Manage Expense Payments'),
  idx: U('Process Index-based Assessments'),
  accr: U('Process Expense Lease Accruals'),
  ca: U('Create Accounting'),
  adj: U('Create Adjustment Journal'),
  rev: U('Review Journal Entries'),
  err: U('Manage Accounting Errors'),
  swp: U('Sweep Lease Transactions'),
  pt: U('Create Payment Terms for Expense Leases'),
  sla: I('Set Up Subledger Accounting'),
};
const L = (h, t) => `<a href="#t--${h}">${t}</a>`;

FFA.topics['la-1b-1'] = T(['proc', 'val', 'gen', 'act'], c => ({
  learn: `<ul><li>The three actions: Validate, Generate Schedules, Activate.</li><li>How the daily discount rate is derived.</li><li>What happens on activation, and period-end lease expenses.</li></ul>`,
  usecases: `<ul><li>Vision India finishes entering a lease and needs it booked before month end.</li><li>An amendment must be reprocessed so gain or loss reconciles.</li></ul>`,
  concept: `<p>After you enter a lease, run Validate, Generate Schedules and Activate from the Actions menu. Run them again after every amendment, termination, impairment, and option cancel or exercise${c('proc')}.</p>
    <p>Schedules amortize liability and ROU between the amortization start and end dates using Daily Compounding Interest and daily amortization. The annual rate becomes a daily compounding rate: (1 + rate)^(1/365 or 360) − 1; Oracle's example turns 7% into 0.00018538${c('gen')}.</p>`,
  process: `<ol><li><b>Validate</b> (or <b>Generate Payment Increase</b> if increases apply). Errors and warnings show on the Validations tab; fix them and validate again. Status: Draft / Validated${c('val')}.</li>
    <li><b>Generate Schedules</b>. The Schedules tab shows amortization, payment and accrued schedules. Status: Draft / Completed${c('gen')}.</li>
    <li><b>Activate</b>. This creates a Lease Booking accounting event, unprocessed until accounting runs${c('act')}.</li>
    <li>Select <b>Attach Lease Details Report</b> to finalize the version${c('act')}.</li>
    <li>At each period end, run Process Lease Accounting with the Accruals parameter for amortization and interest expenses${c('act')}.</li></ol>`,
  config: `<table><tr><th>Schedule</th><th>Shown in the Lease Details report</th></tr>
    <tr><td>Right-of-Use</td><td>Yes${c('gen')}</td></tr>
    <tr><td>Lease Liability</td><td>Short term and long term${c('gen')}</td></tr>
    <tr><td>Interest, amortization, lease expense</td><td>Yes${c('gen')}</td></tr>
    <tr><td>Cash schedules</td><td>Yes${c('gen')}</td></tr></table>`,
  accounting: `<p>Activation books the lease through the Lease Booking event; the period-end accruals create the expense transactions${c('act')}. See ${L('la--la-1b-3', 'accounting events')}.</p>`,
  flow: [['Validate', 'Fix errors'], ['Generate Schedules', 'Review'], ['Activate', 'Lease Booking event'], ['Attach report', 'Finalized'], ['Accruals', 'Each period end']],
  example: `<p>Vision India (illustrative): index rate 8% gives a daily rate of (1.08)^(1/365) − 1 ≈ 0.00021087, using Oracle's formula.</p>`,
  gotchas: `<ul><li>Activation needs the Activate Lease Contract feature${c('act')}.</li>
    <li>With approval workflows on, a Submit for Approval action appears after schedules, and activation waits for approval${c('act')}.</li>
    <li>For daily calculations you can use an irregular calendar such as 4-4-5; daily amortization then varies by period${c('gen')}.</li>
    <li>Schedules are deleted when the Lease Details report is generated${c('gen')}.</li></ul>`,
  reports: `<p>The Lease Details report is attached to each version${c('gen')}.</p>`,
  security: `<p>Not described for these topics.</p>`,
  takeaways: `<ul><li>Validate, schedule, activate, attach.</li><li>Rerun after every change.</li><li>Accruals each period end.</li></ul>`,
}));

FFA.topics['la-1b-2'] = T(['pay', 'mpay', 'idx', 'accr'], c => ({
  learn: `<ul><li>Approving and exporting lease payments to Payables.</li><li>Miscellaneous and noncompliance payments.</li><li>Accruals and the short-term / long-term liability split.</li></ul>`,
  usecases: `<ul><li>Vision US must send next month's rent to Payables on time.</li><li>A restoration cost arrives after the lease has ended.</li></ul>`,
  concept: `<p>Process Expense Lease Payments approves, holds or releases payments, exports them to Payables and can launch the Payables invoice import${c('pay')}. Approving a payment that has Lease Liability enabled triggers an accounting event that reduces the liability${c('pay')}.</p>
    <p>Liabilities are split: short-term is the discounted liability for payments due in the next 12 months after the period end; long-term is the rest${c('accr')}.</p>`,
  process: `<ol><li>Run <b>Process Expense Lease Payments</b> from the side panel: Approve, then export to Payables and import invoices; then run Create Accounting${c('pay')}.</li>
    <li>Use <b>Manage Expense Payments</b> to search, approve, hold approval or export, add miscellaneous payments, update and reprocess${c('mpay')}.</li>
    <li>For index-based increases run <b>Process Index-based Assessments</b>, then Create Accounting${c('idx')}.</li>
    <li>At period end run <b>Process Expense Lease Accruals</b>; it also reclassifies liability; then Create Accounting${c('accr')}.</li></ol>`,
  config: `<table><tr><th>Rule</th><th>Detail</th></tr>
    <tr><td>Accounts Payables needs</td><td>Payables Clearing, Payables Liability, Noncompliance Expense, Accrued Liability; else invoice import fails${c('pay')}</td></tr>
    <tr><td>Purchase order payments</td><td>Can't be exported to Payables from Lease Accounting${c('pay')}</td></tr>
    <tr><td>Reclassification</td><td>Only with Reclassify Lease Liability ticked in system options; only Liability-flagged payments${c('accr')}</td></tr>
    <tr><td>Miscellaneous payment</td><td>One-time noncompliance payment; any lease status${c('mpay')}</td></tr></table>`,
  accounting: `<p>Payment approval reduces lease liability for Liability-flagged payments${c('pay')}. Reclassification uses the accruals transaction date; GL date follows normal rules; a backdated amendment reverses and recreates earlier reclassifications${c('accr')}.</p>`,
  flow: [['Approve', 'Liability event'], ['Export', 'To Payables'], ['Import', 'Invoices'], ['Accruals', 'Expense + reclass'], ['Create Accounting', 'Journals']],
  example: `<p>Vision US (illustrative): after a lease ends, a restoration cost is added through Create Miscellaneous Payment. It appears on the Schedules tab, not the Payments tab, as a one-time noncompliance payment.</p>`,
  gotchas: `<ul><li>Missing accounts: amend the lease or add them to the payment term template; export takes missing accounts from templates${c('pay')}.</li>
    <li>You need Payables access to launch the invoice import${c('pay')}.</li>
    <li>Payment amounts can be updated only for noncompliance payments${c('mpay')}.</li>
    <li>Without Payables integration, link Payables invoice numbers to lease payments manually or by API${c('mpay')}.</li>
    <li>You can select only a period after the latest Accruals period run for the business unit${c('accr')}.</li>
    <li>For a secondary ledger, reclassification follows the secondary ledger calendar${c('accr')}.</li></ul>`,
  reports: `<p>Manage Expense Payments results export to Excel${c('mpay')}. The Lease Liability Analysis report splits current and noncurrent; see ${L('la--la-1e-2', 'reports')}.</p>`,
  security: `<p>Launching the Payables invoice import needs access to the Payables function${c('pay')}.</p>`,
  takeaways: `<ul><li>Approve, export, import, account.</li><li>Keep template accounts complete.</li><li>Accruals also split liability.</li></ul>`,
}));

FFA.topics['la-1b-3'] = T(['pt', 'sla', 'ca', 'adj', 'rev', 'err', 'swp'], c => ({
  learn: `<ul><li>The lease accounting event classes.</li><li>Running Create Accounting with Lease Accounting as source.</li><li>Adjustment journals, errors and sweeping.</li></ul>`,
  usecases: `<ul><li>Vision India uses its own accounting method and must add lease event classes.</li><li>Lease entries are stuck in a closed period.</li></ul>`,
  concept: `<p>Lease Accounting seeds its SLA components and adds them to the Standard Accrual accounting method${c('sla')}. The Using guide lists five event classes: Lease Booking, Lease Expense, Lease Revision, Lease Payments Approval and Lease Termination${c('pt')}. The Implementing guide also lists Lease Impairment, and calls one class Lease Pay Approval${c('sla')}.</p>`,
  process: `<ol><li>Run <b>Create Accounting</b> with Lease Accounting as the source; it accounts for Lease Booking and Lease Expense transactions${c('ca')}.</li>
    <li>For manual entries use <b>Create Adjustment Journal</b> and Post; projected balances show as you post${c('adj')}.</li>
    <li>Review, edit, duplicate or delete with <b>Review Journal Entries</b>${c('rev')}.</li>
    <li>Use <b>Manage Accounting Errors</b> and View Journal Entry to find failures${c('err')}.</li>
    <li>If a GL period closed with entries unposted, run <b>Sweep Lease Transactions</b> (Review mode or Update mode), then Create Accounting${c('swp')}.</li></ol>`,
  config: `<table><tr><th>Setup</th><th>Detail</th></tr>
    <tr><td>Custom accounting method</td><td>Add the lease event classes and their journal entry rule sets in Manage Accounting Methods${c('sla')}</td></tr>
    <tr><td>After adding</td><td>Run Update Subledger Accounting Options${c('sla')}</td></tr>
    <tr><td>Changing accounts</td><td>Duplicate the predefined components and change default accounts${c('sla')}</td></tr>
    <tr><td>FX</td><td>SLA can derive rates to convert payment currency to functional currency${c('pt')}</td></tr></table>`,
  accounting: `<p>Accounts are set per payment term or option for primary and secondary ledgers${c('pt')}. Scope Decrease amendments create the Lease Revision event with gain or loss; see ${L('la--la-1c-1', 'amendments')}.</p>`,
  flow: [['Lease events', 'Booking, expense…'], ['Create Accounting', 'Source: Lease Accounting'], ['Errors', 'Manage Accounting Errors'], ['Sweep', 'If period closed']],
  example: `<p>Vision India (illustrative): it uses a copied accounting method, so the implementer adds the lease event classes and runs Update Subledger Accounting Options before the first Create Accounting.</p>`,
  gotchas: `<ul><li>The two guides list the event classes differently; check Lease Impairment in your method.</li>
    <li>Sweep Update mode changes the transaction dates in the stuck period to the next open period${c('swp')}.</li>
    <li>Run Create Accounting after sweeping${c('swp')}.</li></ul>`,
  reports: `<p>The Lease Transactions and Balances report compares scheduled and accounted balances; see ${L('la--la-1e-2', 'reports')}.</p>`,
  security: `<p>Not described for these topics.</p>`,
  takeaways: `<ul><li>Seeded in Standard Accrual.</li><li>Custom method: add the classes.</li><li>Sweep, then account again.</li></ul>`,
}));
})();
