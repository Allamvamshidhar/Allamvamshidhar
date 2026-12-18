// Expenses section 1B (ex-1b-1 … ex-1b-3).
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const U = t => S('fawde', t), I = t => S('faiex', t);
const SRC = {
  ca: U('Cash Advances'),
  caman: U('Apply Cash Advances Manually to Expense Report'),
  caacc: U('How Accounting Entries for Cash Advances Are Distributed'),
  who: I('Options for Deciding Who Pays the Corporate Card Issuer'),
  file: U('How Corporate Card Transaction Files Are Processed'),
  cpay: U('How Corporate Card Issuer Payment Requests for Company Pay Transactions Are Processed'),
  ccacc: U('How Accounting Entries for Corporate Card Transactions Are Distributed'),
  use: U('How can I enforce corporate card usage policies?'),
  sa: U('Overview of Spend Authorizations'),
  sarel: U('Release Funds from Unused Spend Authorization Reservations'),
};
const L = (h, t) => `<a href="#t--${h}">${t}</a>`;

FFA.topics['ex-1b-1'] = T(['ca', 'caman', 'caacc'], c => ({
  learn: `<ul><li>The cash advance lifecycle.</li><li>Automatic and manual application to expense reports.</li><li>The clearing account entries.</li></ul>`,
  usecases: `<ul><li>A Vision US employee needs 500 USD up front for a site visit.</li></ul>`,
  concept: `<p>A <b>cash advance</b> is money paid to an employee ahead of time for incidental travel or business costs; it is later recovered by applying it to expense reports${c('ca')}.</p>`,
  process: `<ol><li>The employee requests the advance from the Cash Advances infotile; if the business unit allows, they choose cash, electronic or check${c('ca')}.</li>
    <li>The manager approves, then the expense auditor approves and sets the date by which the advance must be applied${c('ca')}.</li>
    <li>The advance goes to Payables as a payment request and is paid${c('ca')}${c('caacc')}.</li>
    <li>The employee submits expense reports; the advance is applied automatically, or manually at submit if the business unit enables manual application${c('caman')}.</li>
    <li>The reimbursement process nets the advance off what the employee is owed${c('ca')}${c('caacc')}.</li></ol>`,
  accounting: `<table><tr><th>Event</th><th>Debit</th><th>Credit</th></tr>
    <tr><td>Advance 500 USD processed in Payables</td><td>Cash Advance Clearing 500</td><td>Employee Liability 500</td></tr>
    <tr><td>Report 700 USD with the advance applied</td><td>Expense 700; Employee Liability (reclaim advance) 500</td><td>Cash Advance Clearing 500; Employee Liability (report) 700</td></tr></table>
    <p>Oracle's example, paraphrased${c('caacc')}. The employee is finally owed 200 USD.</p>`,
  config: `<table><tr><th>Setting</th><th>Effect</th></tr>
    <tr><td>Cash Advance Clearing account (Manage Expenses System Options, business unit level)</td><td>Its natural account is overlaid on the employee's default expense account to get the clearing account${c('caacc')}</td></tr>
    <tr><td>Manual application of cash advances (business unit)</td><td>The employee picks advances at submit${c('caman')}</td></tr></table>`,
  flow: [['Request', 'Infotile'], ['Manager', 'Approve'], ['Auditor', 'Approve + due date'], ['Payables', 'Pay advance'], ['Expense report', 'Apply advance']],
  example: `<p>Vision US (illustrative) advances 500 USD; the trip costs 700 USD; after application the reimbursement is 200 USD${c('caacc')}.</p>`,
  gotchas: `<ul><li>Manual application only lists advances in the same business unit and the reimbursement currency${c('caman')}.</li>
    <li>Choosing not to apply any advance needs a justification${c('caman')}.</li>
    <li>Reports submitted through REST APIs apply advances automatically even if manual application is enabled${c('caman')}.</li>
    <li>If a report is withdrawn or returned, the applied amount goes back to the advance's available balance${c('caman')}.</li></ul>`,
  reports: `<p>The applied advances list on the expense report: after submit for manual application, after reimbursement processing for automatic${c('caman')}.</p>`,
  security: `<p>Manager and expense auditor approvals both apply${c('ca')}.</p>`,
  takeaways: `<ul><li>Advance → clearing account; report → reclaim.</li><li>Manual application is a business unit choice.</li></ul>`,
}));

FFA.topics['ex-1b-2'] = T(['who', 'file', 'cpay', 'ccacc', 'use'], c => ({
  learn: `<ul><li>Individual, Company and Both Pay.</li><li>How card files become expense items.</li><li>Paying the card issuer.</li></ul>`,
  usecases: `<ul><li>Vision US wants the company to pay the bank for business charges but have employees pay their own personal charges.</li></ul>`,
  concept: `<p>The payment option on the card's company account decides who pays the issuer${c('who')}:</p>
    <ul><li><b>Individual Pay</b>: the employee pays the issuer for everything.</li><li><b>Company Pay</b>: the company pays the issuer for everything.</li><li><b>Both Pay</b>: the employee pays personal charges and the company pays business charges.</li></ul>`,
  process: `<ol><li>Obtain the transaction file from the issuer, upload and validate it${c('file')}.</li>
    <li>Transactions appear as expense items; the employee adds them to a report and marks lines business or personal${c('file')}.</li>
    <li>For Company Pay, run <b>Create Corporate Card Issuer Payment Requests</b> at any time, independent of report submission: it writes one invoice per card to the Payables open interface and runs Import Payables Invoices${c('cpay')}.</li>
    <li>Approved expense reports reimburse the employee through Payables${c('ccacc')}.</li></ol>`,
  accounting: `<table><tr><th>Option</th><th>Due employee</th><th>Due issuer</th></tr>
    <tr><td>Individual Pay</td><td>1,150</td><td>0</td></tr>
    <tr><td>Both Pay</td><td>500</td><td>650</td></tr>
    <tr><td>Company Pay</td><td>201</td><td>949</td></tr></table>
    <p>Oracle's example: 500 USD cash, 650 USD business card charges, 299 USD personal card charges, so 949 USD on the card. Under Company Pay the employee's 201 USD is cash 500 minus personal 299. Card lines go through the expenses clearing account${c('ccacc')}.</p>`,
  config: `<table><tr><th>Setting</th><th>Where</th></tr>
    <tr><td>Expense Clearing Account and Payment Option</td><td>Create Company Account dialog box${c('cpay')}</td></tr>
    <tr><td>Corporate Card Issuer Payment Liability Account</td><td>Payables${c('cpay')}</td></tr>
    <tr><td>Employee Liability Account</td><td>Edit Expenses System Options: Payables default or a business unit value${c('cpay')}</td></tr>
    <tr><td>Cash limits by expense category</td><td>Manage Corporate Card Usage Policies: warning or error above the limit${c('use')}</td></tr></table>`,
  flow: [['Issuer file', 'Upload'], ['Validate', 'Expense items'], ['Report', 'Business / personal'], ['Company Pay', 'Issuer payment requests'], ['Payables', 'Pay']],
  example: `<p>Vision US (illustrative) on Both Pay: Oracle's figures give the employee 500 USD and the issuer 650 USD${c('ccacc')}.</p>`,
  gotchas: `<ul><li>Tax isn't processed on card issuer payment requests${c('cpay')}.</li>
    <li>The clearing account is cleared when the reports holding the card lines are processed by Payables${c('cpay')}.</li>
    <li>No cash limits defined means cash expenses of any amount can be submitted${c('use')}.</li></ul>`,
  reports: `<p>Payables import results for issuer payment requests${c('cpay')}.</p>`,
  security: `<p>Card program setup is an administrator task; see ${L('ex--ex-1c-1', 'Setup')}.</p>`,
  takeaways: `<ul><li>Payment option = who pays the issuer.</li><li>Company Pay pays the issuer on its own schedule.</li></ul>`,
}));

FFA.topics['ex-1b-3'] = T(['sa', 'sarel'], c => ({
  learn: `<ul><li>What a spend authorization is.</li><li>Attaching it to reports.</li><li>Closing it to release funds.</li></ul>`,
  usecases: `<ul><li>A Vision India employee needs approval for a conference trip before booking.</li></ul>`,
  concept: `<p>A <b>spend authorization</b> asks approval for estimated expenses of a future activity${c('sa')}.</p>`,
  process: `<ol><li>The employee requests it from the Authorizations infotile${c('sa')}.</li>
    <li>The manager approves, rejects or asks for more information${c('sa')}.</li>
    <li>After the trip, the employee submits the expense report; the company may require the authorization attached at the header or lines${c('sa')}.</li>
    <li>Close the authorization from the Actions menu to release unused funds${c('sarel')}.</li></ol>`,
  flow: [['Request', 'Authorizations infotile'], ['Manager', 'Approve'], ['Expense report', 'Attach'], ['Close', 'Release funds']],
  example: `<p>Vision India (illustrative) authorizes INR 80,000; the report comes in at INR 65,000; closing releases the rest${c('sarel')}.</p>`,
  gotchas: `<ul><li>With budgetary control, the employee may be warned about entries that contradict the authorization; managers and auditors see the violations${c('sa')}. See ${L('bc--bc-1a-1', 'Budgetary Control')}.</li>
    <li>Close fails if budgetary control validation fails or a linked report is still outstanding (for example, pending approval or awaiting receipts)${c('sarel')}.</li></ul>`,
  reports: `<p>Comparing authorized estimates with incurred expenses on the report${c('sa')}.</p>`,
  security: `<p>Manager approval${c('sa')}.</p>`,
  takeaways: `<ul><li>Authorize before; attach after; close to release.</li></ul>`,
}));
})();
