// Section 1E (transfers and ad hoc payments): cm-1e-1 to cm-1e-3.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const U = t => S('faofc', t);
const SRC = {
  xfer: U('How You Transfer Funds Between Bank Accounts'),
  canc: U('Cancel Bank Account Transfers'),
  adhoc: U('How Ad Hoc Payments Are Made'),
  gov: U('Additional Governance for Bank Account Transfers and Ad Hoc Payments'),
  xacc: U('When does the accounting for bank transfers take place?'),
  aacc: U('When does the accounting for ad hoc payments take place?'),
};
const STAT = c => `<table><tr><th>Payment status</th><th>Type</th><th>Meaning</th></tr>
    <tr><td>Formatted</td><td>Nonactionable</td><td>Formatted, no transmission needed</td></tr>
    <tr><td>Transmitted</td><td>Nonactionable</td><td>Formatted and transmitted</td></tr>
    <tr><td>Terminated</td><td>Nonactionable</td><td>Terminated by the user</td></tr>
    <tr><td>Pending action to address document / payment validation errors; Failed validation and pending action; Failed formatting and pending action; Transmission failed</td><td>Actionable</td><td>Correction or missing data needed</td></tr>
    <tr><td>Formatted and ready for transmission</td><td>Actionable</td><td>Passed validation, ready to transmit${c}</td></tr></table>`;

FFA.topics['cm-1e-1'] = T(['xfer', 'canc', 'xacc'], c => ({
  learn: `<ul><li>Moving funds between two internal bank accounts.</li><li>Transfer and payment statuses.</li><li>Cancelling a transfer.</li></ul>`,
  concept: `<p>Use <b>Manage Bank Account Transfers</b> to transfer funds between two internal bank accounts${c('xfer')}. A transfer creates two external transactions: an outflow (payables) for the From Bank Account and an inflow (receivables) for the To Bank Account${c('xacc')}. Transfers can be intercompany or intracompany${c('xacc')}.</p>`,
  config: `<table><tr><th>Field</th><th>Meaning</th></tr>
    <tr><td>Transfer Number</td><td>Generated reference${c('xfer')}</td></tr>
    <tr><td>From Account / To Account</td><td>Initiating and receiving internal accounts${c('xfer')}</td></tr>
    <tr><td>Transfer Date, Amount, Currency</td><td>The transfer details${c('xfer')}</td></tr>
    <tr><td>Status</td><td>Pending Approval, Approved, Rejected, Validated, Invalid, Settlement in Process, Failed, Completed, Voided, Canceled${c('xfer')}</td></tr>
    <tr><td>Business Unit, Payment Profile, Payment Method, Payment File</td><td>Shown when <b>Settle transaction through Payments</b> is selected${c('xfer')}</td></tr></table>
    ${STAT(c('xfer'))}`,
  process: `<p><b>Cancel a transfer</b>${c('canc')}:
    <ol><li>Navigator &gt; Cash Management &gt; Cash Balances. In Tasks, click Manage Bank Account Transfers.</li>
    <li>Select the transfer, choose Actions &gt; Cancel, then click Yes.</li>
    <li>The status becomes Canceled, and both external cash transactions are voided automatically.</li></ol></p>`,
  example: `<p>Vision India moves INR 20,00,000 from VIN Operating to VIN Payroll two days before payday. The transfer creates an outflow on Operating and an inflow on Payroll${c('xacc')}.</p>`,
  gotchas: `<ul><li>You can cancel only if both external transactions are unreconciled and no action is pending in the payment process${c('canc')}.</li>
    <li>The Action icon is enabled only for an actionable payment status${c('xfer')}.</li></ul>`,
  takeaways: `<ul><li>One transfer creates two external transactions.</li><li>Reconciled transfers can't be cancelled.</li></ul>`,
}));

FFA.topics['cm-1e-2'] = T(['adhoc', 'aacc'], c => ({
  learn: `<ul><li>Paying an external payee straight from Cash Management.</li></ul>`,
  concept: `<p>Use <b>Manage Ad Hoc Payments</b> to pay funds from an internal bank account to an external payee bank account. Ad hoc payments can need approval, and they're validated for formatting before transmission${c('adhoc')}. Only one external transaction is created, for the From Bank Account${c('aacc')}.</p>`,
  config: `<table><tr><th>Field</th><th>Required</th><th>Meaning</th></tr>
    <tr><td>Payment Number</td><td>Yes (generated)</td><td>Unique payment reference${c('adhoc')}</td></tr>
    <tr><td>Payee, Payee Account</td><td>Yes</td><td>The payee and their receiving bank account${c('adhoc')}</td></tr>
    <tr><td>Payment Date</td><td>Yes</td><td>Defaults to the application date${c('adhoc')}</td></tr>
    <tr><td>Amount, Currency</td><td>Yes</td><td>${c('adhoc')}</td></tr>
    <tr><td>Status</td><td>If approvals enabled</td><td>Same values as transfers, without Canceled${c('adhoc')}</td></tr></table>
    ${STAT(c('adhoc'))}`,
  example: `<p>Vision Gulf pays a one-off government fee to an external payee account. There's no supplier invoice, so treasury records an ad hoc payment from VGF Operating${c('adhoc')}.</p>`,
  gotchas: `<ul><li>To fix validation errors, Cash Management opens Payments' <b>Resolve Document Validation Errors</b> page${c('adhoc')}.</li></ul>`,
  takeaways: `<ul><li>Ad hoc payments are for payees outside Payables invoices. One outflow external transaction.</li></ul>`,
}));

FFA.topics['cm-1e-3'] = T(['gov', 'xacc', 'aacc'], c => ({
  learn: `<ul><li>Attachments, parallel approval, payment attributes and memo.</li><li>When transfers and ad hoc payments are accounted.</li></ul>`,
  concept: `<p>Additional governance for transfers and ad hoc payments covers attachments, parallel approval workflows, initiating transfers in the From bank account currency, and additional attributes (payment attributes and a memo field)${c('gov')}.</p>`,
  process: `<p><b>Parallel approval</b>${c('gov')}:
    <ol><li>Open the task configuration in BPM Worklist and select the <b>BankAcctTransferRequestForAction</b> task.</li>
    <li>On the Assignees tab, add a participant with assignment type <b>Parallel</b>. Define a group or rule-based approvers, optionally with voting percentage rules.</li></ol></p>`,
  accounting: `<ul><li>Transfers and ad hoc payments are accounted when Create Accounting is submitted from Cash Management to Subledger Accounting${c('xacc')}${c('aacc')}.</li>
    <li>Transfer external transactions must be reconciled before they're accounted${c('xacc')}.</li>
    <li>Gains or losses from different currencies are handled by Subledger Accounting${c('xacc')}${c('aacc')}.</li></ul>`,
  example: `<p>Vision US requires two treasury approvers to approve any transfer at the same time. The admin configures BankAcctTransferRequestForAction with a Parallel participant group${c('gov')}.</p>`,
  gotchas: `<ul><li>Initiating transfers in the From bank account currency is a controlled release. You request it through a service request${c('gov')}.</li>
    <li>Payment attributes (service level, delivery channel, payment reason) are optional and depend on the payment format. They're used when you settle through Payments${c('gov')}.</li></ul>`,
  takeaways: `<ul><li>Approval through BPM. Accounting through Create Accounting in Cash Management.</li></ul>`,
}));
})();
