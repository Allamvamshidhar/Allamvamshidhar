// Budgetary Control sections 1C and 1D (bc-1c-1 … bc-1d-3).
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const P = t => S('faups', t);
const SRC = {
  load: P('Load Budgets'),
  xfer: P('Budget Transfer'),
  fail: P('Budgetary Control Validation Failures and Corrective Actions'),
  pay: P('Budgetary Control Validation of Payables Payments'),
  res: P('Budgetary Control Results'),
  enc: P('Enable Encumbrance Accounting'),
  inv: P('Overview of Invoice Encumbrance Accounting'),
  invset: P('Setting Up Invoice Encumbrance Accounting'),
  mon: P('Budget Monitor'),
  rep: P('Oracle Fusion Budgetary Control Predefined Reports'),
  ana: P('Budgetary Control Analysis Report'),
  end: P('Overview of Budget End Process'),
  pocf: P('Purchase Order Carry Forward'),
  sprd: P('Import Budget Data from a Spreadsheet for Budgetary Control'),
  rcpt: P('Budgetary Control Validation of Receivables Receipts'),
  exc: P('Budgetary Control Exception Analysis Report'),
  surp: P('Surplus Funds to Carry Forward'),
  notcf: P('Accounts and Transactions That Should Not Be Carried Forward'),
};
const L = (h, t) => `<a href="#t--${h}">${t}</a>`;

FFA.topics['bc-1c-1'] = T(['load', 'xfer', 'sprd'], c => ({
  learn: `<ul><li>Loading budgets to GL and to Budgetary Control.</li><li>Transferring budget between accounts.</li></ul>`,
  usecases: `<ul><li>Loading the annual expense budget; moving funds from supplies to travel mid-year.</li></ul>`,
  concept: `<p>Load the enterprise budget to GL for reporting; with Budgetary Control, also load the expense budget to Budgetary Control. Budget account combinations differ from transaction combinations${c('load')}. How you load depends on the control budget's source budget type; some can be synchronized to GL${c('load')}.</p>`,
  process: `<ol><li>Pick the loading method for the source budget type: EPM (Data Exchange or budget revisions), file-based data import, or the Enter Budgets in Spreadsheet task${c('load')}.</li>
    <li>Check the Budget Import Results Report, submitted automatically by the import${c('xfer')}.</li>
    <li>For transfers: Review Budgetary Control Balances › Transfer Budget, choose accounts and the Allocation Method (First budget period or All budget periods equally)${c('xfer')}.</li></ol>`,
  flow: [['Source type', 'EPM, file, spreadsheet'], ['Load', 'BC (+ GL)'], ['Results report', 'Check'], ['Transfer', 'Between accounts']],
  example: `<p>Vision US (illustrative) transfers USD 20,000 from supplies to travel, spread over all remaining periods equally.</p>`,
  gotchas: `<ul><li>To transfer annual budget broken down by month, search year to date and last period first to get annual amounts${c('xfer')}.</li>
    <li>Budget usage and scenario on the transfer form update both BC and GL budgets where both are used${c('xfer')}.</li>
    <li>In the spreadsheet, enter at the control budget's budget account (the labeled parent if a tree is used); retrieve a new spreadsheet for each entry; use file-based import for detail-level amounts that roll up${c('sprd')}.</li></ul>`,
  reports: `<p>Budget Import Results Report${c('xfer')}.</p>`,
  security: `<p>Budget entry access for the segment values you load${c('load')}.</p>`,
  takeaways: `<ul><li>Method depends on source budget type.</li><li>Transfers from Review Budgetary Control Balances.</li></ul>`,
}));

FFA.topics['bc-1c-2'] = T(['fail', 'pay', 'res', 'rcpt'], c => ({
  learn: `<ul><li>Common funds check failures and Oracle's corrective actions.</li><li>How payments are controlled.</li></ul>`,
  usecases: `<ul><li>A requisition fails for insufficient funds.</li></ul>`,
  concept: `<p>A funds check compares the transaction with funds available for its budget account and period; results show on the Budgetary Control Results window and report${c('fail')}${c('res')}.</p>`,
  config: `<table><tr><th>Failure</th><th>Corrective action</th></tr>
    <tr><td>Insufficient funds</td><td>Reduce the amount below funds available (Budget view), or ask the budget manager for funds${c('fail')}</td></tr>
    <tr><td>Pending lines exceeds funds available</td><td>Temporary: resubmit later, after the other transaction finishes${c('fail')}</td></tr>
    <tr><td>You can override the insufficient funds</td><td>Override if the amount can't be reduced${c('fail')}</td></tr>
    <tr><td>Override available by others</td><td>Request an override, or reduce the amount${c('fail')}</td></tr></table>`,
  process: `<ol><li>Submit or approve the transaction; the funds check runs.</li><li>Open Budgetary Control Results; read the status and failure.</li><li>Apply the corrective action above${c('fail')}.</li></ol>`,
  accounting: `<p>Payables payments are controlled in Payables: the budget account uses the invoice distribution segments with the natural account replaced by the bank's cash account. Their journals show Reserved in Subledger in GL${c('pay')}.</p>`,
  flow: [['Submit', 'Funds check'], ['Result', 'Pass / fail'], ['Fail', 'Read reason'], ['Fix', 'Reduce, request, override']],
  example: `<p>A Vision US requisition fails with Pending lines exceeds funds available; the buyer resubmits ten minutes later and it passes${c('fail')}.</p>`,
  gotchas: `<ul><li>Some payment types, such as manual payments, aren't supported for cash controls in Payables; their funds are consumed when GL reserves the journals${c('pay')}.</li>
    <li>Receivables standard receipts with an application and miscellaneous receipts are controlled when saved and closed, updating the cash budget${c('rcpt')}.</li></ul>`,
  reports: `<p>Budgetary Control Results Report (by transaction type and number)${c('res')}.</p>`,
  security: `<p>Override needs the right access, or a request to someone who has it${c('fail')}.</p>`,
  takeaways: `<ul><li>Read the failure; the fix is on Oracle's table.</li><li>Pending-lines failures are temporary.</li></ul>`,
}));

FFA.topics['bc-1d-1'] = T(['enc', 'inv', 'invset'], c => ({
  learn: `<ul><li>Enabling encumbrance accounting.</li><li>Invoice encumbrance and when to use it.</li></ul>`,
  usecases: `<ul><li>Showing PO obligations in GL; reporting actuals at payment.</li></ul>`,
  concept: `<p>Enable for ledgers, business units and transaction types. Journals follow the ledger's method: Standard accrual (no requisition/PO journals, no manual encumbrance) or Accrual with encumbrance accounting (both)${c('enc')}.</p>
    <p><b>Invoice encumbrance</b>: no expense entry at invoice; validation liquidates the PO obligation and creates an invoice encumbrance, which is liquidated at payment when the expense is recorded${c('inv')}.</p>`,
  process: `<ol><li>Assign Accrual with encumbrance accounting to the ledger${c('enc')}.</li>
    <li>For invoice encumbrance, add SLA rules to your method and rule set, or copy the predefined ones and add them${c('invset')}.</li></ol>`,
  accounting: `<p>PO: encumbrance journal. Invoice validation: PO obligation liquidated, invoice encumbrance created. Payment: invoice encumbrance liquidated, expense recorded${c('inv')}.</p>`,
  flow: [['PO', 'Obligation'], ['Invoice', 'Liquidate PO, invoice encumbrance'], ['Payment', 'Liquidate, expense']],
  example: `<p>Vision India (illustrative) uses invoice encumbrance so expense appears only when invoices are paid.</p>`,
  gotchas: `<ul><li>Predefined methods can't take new rules directly; copy them first${c('invset')}.</li></ul>`,
  reports: `<p>GL encumbrance balances.</p>`,
  security: `<p>SLA setup access.</p>`,
  takeaways: `<ul><li>Accrual with encumbrance = PO journals.</li><li>Invoice encumbrance moves expense to payment.</li></ul>`,
}));

FFA.topics['bc-1d-2'] = T(['mon', 'rep', 'ana', 'res', 'exc'], c => ({
  learn: `<ul><li>The Budget Monitor.</li><li>Which predefined report answers which question.</li></ul>`,
  usecases: `<ul><li>Department heads watching budget use.</li></ul>`,
  concept: `<p>The Budget Monitor on the Budgetary Control Dashboard tracks consumption for chosen accounts, drills down hierarchies, colour-codes lines running low and drills to entries. Budget account groups can be private, or public from an administrator${c('mon')}.</p>`,
  reports: `<table><tr><th>Report</th><th>Shows</th></tr>
    <tr><td>Budget Import Analysis</td><td>Budgets, accounts and periods affected by imported lines${c('rep')}</td></tr>
    <tr><td>Budgetary Control Results Report by Transaction</td><td>Control budget, account and period affected by one transaction${c('rep')}</td></tr>
    <tr><td>Budgetary Control Exception Analysis</td><td>Funds reservation failures, filterable by period and failure type${c('exc')}</td></tr>
    <tr><td>Budgetary Control Analysis: Funds Available Trend, View Funds Available, Account Activities</td><td>Budget and consumption over periods; funds available by account; activity detail${c('ana')}</td></tr></table>`,
  process: `<ol><li>Build budget account groups in the Budget Monitor.</li><li>Set colour thresholds (for example red above 90%)${c('mon')}.</li><li>Run the analysis reports for detail${c('ana')}.</li></ol>`,
  flow: [['Monitor', 'Groups'], ['Drill', 'Hierarchy'], ['Report', 'Detail']],
  example: `<p>Vision US's CFO keeps a public group of travel accounts, highlighted above 90% consumed${c('mon')}.</p>`,
  gotchas: `<ul><li>Payables payment transaction numbers change: payment process request before completion, payment reference after${c('rep')}.</li></ul>`,
  security: `<p>Public groups are visible to users with access to the control budget${c('mon')}.</p>`,
  takeaways: `<ul><li>Monitor for overview; reports for detail.</li></ul>`,
}));

FFA.topics['bc-1d-3'] = T(['end', 'pocf', 'surp', 'notcf'], c => ({
  learn: `<ul><li>The budget end steps.</li><li>Carrying forward open purchase orders.</li></ul>`,
  usecases: `<ul><li>Year-end: unused funds and open POs.</li></ul>`,
  concept: `<p>At the end of a budget cycle you define next cycle's control budget and decide whether surplus funds and open transactions carry forward; rules vary by jurisdiction${c('end')}.</p>`,
  process: `<ol><li>Decide which accounts and transactions not to carry forward${c('end')}.</li><li>Decide whether surplus funds carry forward${c('end')}.</li>
    <li>Finish obligation reporting, then run Carry Forward Purchase Order Budgetary Control Balances${c('pocf')}.</li><li>Review the impact; process encumbrance balances if used${c('end')}.</li></ol>`,
  flow: [['Decide', 'What not to carry'], ['Surplus', 'Lapse or carry'], ['Carry forward', 'PO process'], ['Review', 'Impact'], ['Encumbrance', 'If used']],
  example: `<p>Vision US (illustrative) carries open POs into the new year and lets surplus lapse.</p>`,
  gotchas: `<ul><li>The prior-year obligation is zeroed unless Default Date Rule is system date${c('pocf')}.</li>
    <li>Make sure all invoices are accounted; closing and reopening a matched PO before accounting causes an accounting error${c('pocf')}.</li>
    <li>Commitments aren't carried forward automatically: cancel open requisitions or convert them to POs${c('notcf')}.</li>
    <li>Before measuring surplus, commitments should be zero and obligations should equal what will carry forward${c('surp')}.</li></ul>`,
  reports: `<p>Carry Forward Purchase Orders reports.</p>`,
  security: `<p>Budget manager access.</p>`,
  takeaways: `<ul><li>Report first, then carry forward.</li><li>Account all invoices before PO carry forward.</li></ul>`,
}));
})();
