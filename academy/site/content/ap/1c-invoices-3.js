// Section 1C (part 3): invoices ap-1c-13 to ap-1c-17.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const P = t => S('fappp', t), IP = t => S('faipp', t);
const SRC = {
  def: P('Deferred Expenses'),
  defx: P('Example of Deferred Expenses Using Multiperiod Accounting'),
  asset: P('Track as Asset'),
  proj: P('Recording and Transferring Projects Information'),
  cost: P('Transferring Costs to Cost Management'),
  lc: P('Overview of Invoices for Landed Cost'),
  ic: P('Automated Intercompany Cross Charge of Payables Invoices'),
  preq: IP('Payment Requests'),
  otp: P('Overview of One Time Payments'),
  preqimp: P('How Payables Payment Request Import Data is Processed'),
  agent: P('Overview of Payables Agent'),
  idr: P('Intelligent Document Recognition'),
};

FFA.topics['ap-1c-13'] = T(['def', 'defx'], c => ({
  learn: `<ul><li>How multiperiod accounting spreads one invoice's expense over several periods.</li><li>The three fields you enter and the process you run each month.</li></ul>`,
  concept: `<p><b>Deferred expenses</b> let you recognize an expense across several GL periods. Multiperiod accounting creates entries in more than one period for a single accounting event${c('def')}. Payables treats an invoice as multiperiod when the multiperiod start and end dates are on its line or distributions${c('def')}.</p>`,
  config: `<table><tr><th>Field</th><th>Meaning</th></tr>
      <tr><td>Start Date</td><td>When recognition begins${c('def')}</td></tr>
      <tr><td>End Date</td><td>When recognition ends${c('def')}</td></tr>
      <tr><td>Accrual Account</td><td>Holds the expense until it's recognized${c('def')}</td></tr></table>
    <p>These columns are in the hidden-by-default multiperiod accounting column group. Line values default to the distributions (except recoverable tax), where you can override them${c('def')}. The predefined rules prorate by <b>number of periods</b>; a days-based formula is also predefined, but you must configure the rules to use it${c('def')}.</p>`,
  process: `<ol><li>Create the invoice with start date, end date and accrual account${c('defx')}.</li>
    <li>Validate and account it${c('defx')}.</li>
    <li>At each period end, submit the <b>Multiperiod Accounting Program</b>${c('defx')}.</li>
    <li>Review the basic and recognition entries${c('defx')}.</li></ol>`,
  accounting: `<p>Oracle's example: a 12,000 USD, three-month lease invoice dated 10 Jan${c('defx')}.</p>
    <table><tr><th>Date</th><th>Debit</th><th>Credit</th><th>Amount</th></tr>
      <tr><td>10 Jan (invoice)</td><td>Prepaid Expense</td><td>Liability</td><td>12,000</td></tr>
      <tr><td>31 Jan, 28 Feb, 31 Mar</td><td>Rental Expense</td><td>Prepaid Expense</td><td>4,000 each</td></tr></table>
    <p>Extend the end date to 30 Apr after January is accounted and the remaining 8,000 is spread over Feb–Apr: 2,000, 3,000 and 3,000 in Oracle's example. Accounted entries don't change${c('defx')}.</p>`,
  flow: [['Invoice', 'Start, end, accrual account'], ['Account invoice', 'Dr accrual, Cr liability'], ['Multiperiod Accounting Program', 'Each period end'], ['Recognition', 'Dr expense, Cr accrual']],
  example: `<p>Vision India books Sunrise IT Services' INR 12,00,000 annual software support invoice with start 1 April and end 31 March, matching its April–March fiscal year. Each month the Multiperiod Accounting Program moves INR 1,00,000 to expense${c('defx')}.</p>`,
  usecases: `<ul><li>Annual software support and subscriptions.</li><li>Insurance premiums.</li><li>Advance rent.</li></ul>`,
  gotchas: `<ul><li>Recognition entries are only created after the invoice is accounted${c('def')}.</li>
    <li>You can't move the end date earlier than the last recognition journal date, and you can't edit the dates once fully recognized${c('def')}.</li>
    <li>Changing the accrual account after the invoice is accounted has no effect on it${c('def')}.</li>
    <li>Cancelling a line or distribution is accounted on the first day of the next open period after the last recognition date${c('def')}.</li></ul>`,
  takeaways: `<ul><li>Three fields: start, end, accrual account.</li><li>Run the Multiperiod Accounting Program every period.</li><li>Default proration is by periods.</li></ul>`,
}));

FFA.topics['ap-1c-14'] = T(['asset', 'proj', 'cost', 'lc'], c => ({
  learn: `<ul><li>Sending invoice costs to Assets, Project Costing, Cost Management and Landed Cost Management.</li><li>The flag or field each one needs and the process that transfers it.</li></ul>`,
  concept: `<table><tr><th>Target</th><th>Mark on the invoice</th><th>Transfer process</th></tr>
      <tr><td>Assets</td><td>Track as Asset on the distribution${c('asset')}</td><td>Create Mass Additions${c('asset')}</td></tr>
      <tr><td>Project Costing</td><td>Project, task and expenditure details on the line, distribution or distribution set${c('proj')}</td><td>Submit Import and Process Cost Transactions, source Payables${c('proj')}</td></tr>
      <tr><td>Cost Management</td><td>PO-matched invoice${c('cost')}</td><td>Transfer Costs to Cost Management${c('cost')}</td></tr>
      <tr><td>Landed Cost Management</td><td>Landed cost option on the line, with Charge References${c('lc')}</td><td>Transfer Costs to Cost Management${c('lc')}</td></tr></table>`,
  process: `<ol><li>Enter the invoice with the right flag or project details.</li>
    <li>Validate and account it: project, cost and landed cost transfers all start after accounting${c('proj')}${c('cost')}${c('lc')}.</li>
    <li>Run the transfer process and review the results in the receiving module${c('proj')}.</li></ol>`,
  config: `<p><b>Track as Asset</b> is set automatically on distributions with an Asset account type, including those from a distribution set. For an Expense account, enable it on the line and the distributions inherit it${c('asset')}. You can still enable it on a distribution until the accounting is transferred to GL${c('asset')}.</p>`,
  example: `<p>Vision US buys 20 laptops from Lakeside Office Supply on an expense account. The specialist ticks Track as Asset on the line, so its distributions are flagged and Create Mass Additions picks them up for Assets${c('asset')}. A consultant's invoice for a client implementation carries project and task, and is sent to Project Costing after accounting${c('proj')}.</p>`,
  gotchas: `<ul><li>A Track as Asset distribution may still not reach Assets: Create Mass Additions checks other conditions too${c('asset')}.</li>
    <li>Freight, miscellaneous and recoverable tax aren't sent to Cost Management. Item cost, IPV, nonrecoverable tax and corrections to PO-matched invoices are${c('cost')}.</li>
    <li>Project information can be captured for negative PO lines too${c('proj')}.</li></ul>`,
  takeaways: `<ul><li>Account first, then transfer.</li><li>Assets: Track as Asset + Create Mass Additions.</li><li>Cost and landed cost: Transfer Costs to Cost Management.</li></ul>`,
}));

FFA.topics['ap-1c-15'] = T(['ic'], c => ({
  learn: `<ul><li>Turning a Payables invoice into intercompany transactions automatically.</li></ul>`,
  concept: `<p>When a parent pays a supplier for costs that belong to subsidiaries, it charges them on using intercompany transactions. The paying entity marks the invoice with <b>Intercompany Cross Charge</b> in the invoice header${c('ic')}. After the invoice is accounted, its data goes to Intercompany, which creates receivables for the payer and payables for the beneficiaries${c('ic')}.</p>`,
  process: `<ol><li>Create the invoice and select Intercompany Cross Charge (on the page, or during FBDI, ADFDI or web service import)${c('ic')}.</li>
    <li>Validate and account it${c('ic')}.</li>
    <li>Intercompany generates the transactions${c('ic')}.</li>
    <li>From Invoice Actions, use <b>View Intercompany Cross Charge References</b> to see the references for each distribution${c('ic')}.</li></ol>`,
  flow: [['Supplier invoice', 'Cross Charge selected'], ['Accounting', 'Triggers transfer'], ['Intercompany', 'AR for payer, AP for beneficiary'], ['References', 'From Invoice Actions']],
  example: `<p>Vision US pays a group-wide software subscription and charges part of it to Vision India and Vision Gulf. Marking the invoice as a cross charge means Intercompany raises the charges after accounting, with no separate entry${c('ic')}.</p>`,
  gotchas: `<ul><li>Nothing goes to Intercompany until the invoice is accounted${c('ic')}.</li></ul>`,
  security: `<p>Any Payables user who can open the Create, Edit or View Invoices pages can view the cross charge references on a qualifying invoice${c('ic')}.</p>`,
  takeaways: `<ul><li>One checkbox on the header.</li><li>Accounting triggers the intercompany transactions.</li></ul>`,
}));

FFA.topics['ap-1c-16'] = T(['preq', 'otp', 'preqimp'], c => ({
  learn: `<ul><li>What a payment request is and where it comes from.</li><li>One Time Payments through FBDI.</li></ul>`,
  concept: `<p>A <b>payment request</b> pays someone who isn't set up as a supplier. Internal requests come from Receivables (customer refunds) and Expenses (expense reports). External ones are imported with FBDI as <b>One Time Payments</b>; payees, parties and bank accounts are created automatically on import${c('preq')}.</p>`,
  config: `<ul><li><b>Invoice options</b>: defaults such as payment terms, pay group and payment priority${c('preq')}.</li>
    <li><b>Document sequence</b>: the predefined Payment Request category${c('preq')}.</li>
    <li><b>Common Options for Payables and Procurement</b>: default Liability and Expense accounts for One Time Payments${c('preq')}${c('otp')}.</li>
    <li>In Payments: payment method controls and default rules, formats and validations, to handle requests separately${c('preq')}.</li>
    <li>The import Source must exist in Payables lookups (type SOURCE) and in Trading Community source systems${c('preqimp')}.</li></ul>`,
  process: `<ol><li>Prepare the Import Payment Requests XLSM and generate the CSV${c('preqimp')}.</li>
    <li>Load with Load Interface File for Import${c('preqimp')}.</li>
    <li>Run <b>Import Payables Payment Requests</b>; imported requests are validated automatically${c('preqimp')}${c('otp')}.</li>
    <li>Pay them, optionally with a PPR template limited to that source${c('otp')}.</li></ol>`,
  example: `<p>Vision Gulf's claims system issues refunds to individuals who aren't suppliers. It imports them as One Time Payments, and a PPR template for that source pays them in their own run${c('otp')}.</p>`,
  gotchas: `<ul><li>Only Payment Request invoices can go in this FBDI template${c('otp')}.</li>
    <li>Reusing one Party Original System Reference across rows creates one party, named from the first row${c('preqimp')}.</li>
    <li>One Time Payments don't change how Receivables and Expenses payment requests work${c('otp')}.</li></ul>`,
  reports: `<p>After approval: Payables Invoice Aging, Payables Invoice Audit by Voucher Number Listing, Payables Open Items Revaluation, Payables Cash Requirement${c('preq')}.</p>`,
  takeaways: `<ul><li>Payment request = payee who isn't a supplier.</li><li>External ones arrive by FBDI as One Time Payments.</li><li>Set default accounts in Common Options.</li></ul>`,
}));

FFA.topics['ap-1c-17'] = T(['agent', 'idr'], c => ({
  learn: `<ul><li>What Payables Agent is and where its setup is documented.</li></ul>`,
  concept: `<p><b>Payables Agent</b> is an AI-driven AP assistant for automating invoice processing toward touchless payables. It covers invoice capture, data extraction, document recognition, monitoring, training and exception handling in one experience${c('agent')}.</p>`,
  config: `<p>The Payables guide refers you to <b>Detailed Adoption Guidance: Payables Agent</b> for adopting, configuring, validating and operating it${c('agent')}. That guidance isn't part of the 26D Help Center books used here, so this course doesn't describe its setup screens.</p>`,
  example: `<p>Vision US, already on IDR (1C.12), reviews Payables Agent as its next step toward touchless invoices${c('agent')}${c('idr')}.</p>`,
  gotchas: `<ul><li>The 26D guide gives only an overview. Check the release's What's New (section 3) before planning.</li></ul>`,
  takeaways: `<ul><li>AI assistant for capture through exceptions.</li><li>Setup is in separate adoption guidance.</li></ul>`,
}));
})();
