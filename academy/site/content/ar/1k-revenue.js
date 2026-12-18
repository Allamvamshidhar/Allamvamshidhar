// Section 1K (Revenue in Receivables): ar-1k-1 to ar-1k-2. Oracle Revenue Management (ASC 606 contracts) has its own module (rm).
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const U = t => S('faofc', t), I = t => S('fairp', t);
const SRC = {
  rmar: S('fafrm', 'Guidelines for Integrating Revenue Management with Receivables'),
  rsr: U('How Revenue Scheduling Rules Are Used'),
  rr: U('How You Recognize Revenue on Transactions'),
  defx: U('Examples of Deferred and Non-Deferred Revenue Scheduling Rules'),
  manual: U('Why do transactions require manual scheduling?'),
  impl: U('Implementation Settings for Revenue Recognition'),
  mod: U('Modifications to Invoices with Deferred Revenue'),
  xfer: U('How You Transfer Sales Credits'),
  scaa: U('Sales Credits and AutoAccounting'),
  sched: U("What's the difference between scheduled revenue and unscheduled revenue?"),
  accdt: U('What happens if I change the accounting date?'),
  nonrev: U("What's the difference between revenue and nonrevenue sales credits?"),
  scupd: U('Can I update sales credits on the transaction?'),
  pol: U('How does my revenue policy affect revenue recognition?'),
  expire: U('When do I expire a revenue contingency?'),
  multi: U('How Multiple Contingencies Are Processed'),
  rcpt: U('Examples of Revenue Recognition after Receipt Application'),
  cmx: U('Examples of Accounting for Credit Memos Against Invoices with Revenue Contingencies'),
  gpol: I('Guidelines for Defining Revenue Policies'),
  ebrm: I('How Event-Based Revenue Management Works'),
  cont: I('Revenue Contingencies'),
  pay: I('Payment-Based Revenue Contingencies'),
  rem: I('Revenue Contingency Removal Events'),
  rules: I('Revenue Contingency Assignment Rules'),
  what: I("What's a revenue contingency?"),
  whenr: I('When do I create revenue contingency assignment rules?'),
};

FFA.topics['ar-1k-1'] = T(['rsr', 'rr', 'defx', 'manual', 'impl', 'sched', 'accdt', 'xfer', 'scaa', 'nonrev', 'scupd', 'rmar'], c => ({
  learn: `<ul><li>The four revenue scheduling rule types.</li><li>What Recognize Revenue does and how to read its report.</li><li>Deferred rules, and sales credits.</li></ul>`,
  usecases: `<ul><li>Vision US invoices a 12-month support contract up front and recognizes it monthly.</li><li>Vision India defers revenue until a project is signed off.</li></ul>`,
  concept: `<p>Revenue scheduling rules decide which periods revenue lands in, line by line. Invoicing rules (In Advance, In Arrears) decide when the receivable is recognized${c('rsr')}${c('rr')}.</p>
    <table><tr><th>Rule type</th><th>How revenue is spread${c('rsr')}</th></tr>
    <tr><td>Daily Revenue Rate, All Periods</td><td>Daily rate × days in each period; most precise; needs rule start and end dates</td></tr>
    <tr><td>Daily Revenue Rate, Partial Periods</td><td>Daily rate for partial periods only, even split for full periods</td></tr>
    <tr><td>Fixed Schedule</td><td>Set number of periods and percentages totalling 100</td></tr>
    <tr><td>Variable Schedule</td><td>Periods entered on the line; optional first-period percentage</td></tr></table>
    <p><b>Scheduled</b> revenue has distribution records for all periods, not necessarily earned; <b>unscheduled</b> revenue sits in unearned revenue until you schedule it or an event triggers it${c('sched')}.</p>`,
  process: `<ol><li>Assign an invoicing rule and a revenue scheduling rule (with dates or periods) to each line${c('rsr')}.</li>
    <li>Run Recognize Revenue: it creates revenue distributions from AutoAccounting, plus receivable, tax, freight and AutoInvoice clearing accounts. Deferred rules post one distribution per line to unearned revenue${c('rr')}${c('defx')}.</li>
    <li>Review the Revenue Recognition Execution report: Unprocessed or Partially Processed Transactions, and (Summary mode) Transactions with Invalid Accounts${c('rr')}.</li>
    <li>Schedule deferred revenue manually on Manage Revenue Adjustments when it's earned${c('manual')}.</li></ol>`,
  config: `<table><tr><th>Setting</th><th>Why</th></tr>
    <tr><td>Require salesperson (system option)</td><td>Revenue accounting needs sales credits; use No Sales Credit if you don't track them${c('impl')}</td></tr>
    <tr><td>Sales Credit Percent Limit</td><td>Caps revenue plus non-revenue credit per salesperson${c('impl')}</td></tr>
    <tr><td>Revenue Adjustment Reason lookup</td><td>Your adjustment reasons${c('impl')}</td></tr>
    <tr><td>Deferred Revenue option on the rule</td><td>Only with the In Advance invoicing rule${c('defx')}</td></tr>
    <tr><td>AutoAccounting from Salesperson (revenue account)</td><td>Needed for sales credit transfers to have accounting impact${c('scaa')}</td></tr></table>`,
  example: `<p>Vision US bills USD 1,200 for a 90-day service from 14 January to 13 April. With Daily Revenue Rate, All Periods, the rate is 1,200 / 90, about 13.33 a day: January gets 18 days, February 28, March 31 and April 13, with rounding caught up in April. With a Fixed Schedule over four periods, each month gets 300${c('rsr')}.</p>`,
  gotchas: `<ul><li>When a transaction source is enabled for Oracle Revenue Management, revenue for its transactions is managed there${c('rmar')}; see <a href="#t--rm--rm-1d-1">Revenue Management integration</a>.</li><li>Recognize Revenue puts amounts for Closed or Close Pending periods into the next Open, Future or Not Open period${c('rr')}.</li>
    <li>Changing the accounting date resets the revenue start only with no rule or a single-period rule${c('accdt')}.</li>
    <li>If AutoAccounting uses Standard Line, lines must be inventory items or standard memo lines${c('impl')}.</li>
    <li>After posting, or after revenue recognition on rule-based transactions, change sales credits only on Manage Revenue Adjustments${c('scupd')}${c('scaa')}.</li>
    <li>Non-revenue credits are extra credit above the line (for example a bonus)${c('nonrev')}. A partial transfer is prorated across existing salespersons${c('xfer')}.</li></ul>`,
  reports: `<p>Revenue Recognition Execution report, produced by each run${c('rr')}.</p>`,
  takeaways: `<ul><li>Invoicing rule = when the receivable; scheduling rule = when the revenue.</li><li>Deferred rule = unearned until you schedule it.</li></ul>`,
}));

FFA.topics['ar-1k-2'] = T(['gpol', 'ebrm', 'cont', 'pay', 'rem', 'rules', 'what', 'whenr', 'pol', 'expire', 'multi', 'rcpt', 'cmx', 'mod', 'manual'], c => ({
  learn: `<ul><li>How a revenue policy assigns contingencies.</li><li>Time-based vs payment-based contingencies and their removal events.</li><li>What credit memos, adjustments and reversals do to deferred revenue.</li></ul>`,
  usecases: `<ul><li>Vision Gulf sells to a customer flagged high risk: revenue waits for cash.</li><li>Vision US gives a 90-day refund right, beyond its 30-day standard.</li></ul>`,
  concept: `<p>A revenue contingency is a contract term that stops immediate recognition${c('what')}. Event-based revenue management defers revenue to unearned revenue when contingencies exist and recognizes it when the removal event happens${c('ebrm')}.</p>
    <table><tr><th>Contingency</th><th>Removal event${c('cont')}</th></tr>
    <tr><td>Customer Creditworthiness, Extended Payment Terms, Doubtful Collectibility</td><td>Receipt application</td></tr>
    <tr><td>Cancellation, Refund, Forfeitures, Compliance Deferral</td><td>Expiration date or period</td></tr>
    <tr><td>Explicit Acceptance, Installation</td><td>Customer acceptance</td></tr>
    <tr><td>Delivery</td><td>Proof of delivery</td></tr>
    <tr><td>Milestone, Prior Billing Acceptance</td><td>Invoicing</td></tr></table>`,
  process: `<ol><li>Define a revenue policy per business unit: up to three credit classifications, Refund Policy Threshold (days), Payment Terms Threshold (days)${c('gpol')}.</li>
    <li>Optionally add assignment rules (parameters such as transaction source, bill-to customer, profile class, memo line, transaction type)${c('rules')}.</li>
    <li>Enter or import transactions; contingencies are assigned and revenue deferred${c('ebrm')}.</li>
    <li>Receipts, expiry or acceptance remove contingencies and trigger recognition; you can also expire a contingency manually${c('rem')}${c('expire')}.</li></ol>`,
  config: `<table><tr><th>Policy check</th><th>Result${c('pol')}</th></tr>
    <tr><td>Customer credit classification matches the policy</td><td>Creditworthiness contingency; whole transaction deferred until paid</td></tr>
    <tr><td>Contract refund period exceeds the threshold</td><td>Refund contingency on the line; recognized after the period</td></tr>
    <tr><td>Payment terms or any installment exceed the threshold</td><td>Extended Payment Terms; whole transaction deferred until paid${c('gpol')}</td></tr>
    <tr><td>AR_CONT_INV_INARREARS_RULE in AR_FEATURES</td><td>Allows payment-based contingencies on In Arrears lines${c('pay')}</td></tr></table>`,
  accounting: `<p>Payment-based: each receipt moves unearned to earned revenue, prorated across lines by a weighted average; never more than the amount due less credits${c('pay')}${c('rcpt')}. With time-based contingencies still open, the receipt amount is marked pending recognition instead${c('multi')}.</p>
    <p>Credit memos (with Invoice Accounting Used for Credit Memos = Yes): payment-based deferrals debit unearned revenue for the full credit; time-based deferrals prorate between earned and unearned${c('mod')}${c('cmx')}.</p>`,
  example: `<p>Vision US's policy has a 180-day payment terms threshold. An invoice with installments at 60, 90, 120 and 200 days is fully deferred because the last one exceeds the limit${c('gpol')}. A USD 350 invoice (lines 50, 100, 200) gets a 100 receipt: revenue of 14.28, 28.57 and 57.15 is recognized by weighted average${c('rcpt')}.</p>`,
  gotchas: `<ul><li>Any manual revenue adjustment stops automatic contingency monitoring on that transaction${c('ebrm')}${c('manual')}.</li>
    <li>Adjust with a credit memo, not an adjustment using Revenue on Invoice, if you want monitoring to continue; invoices with active contingencies can't be made Incomplete${c('mod')}.</li>
    <li>A line with several contingencies is recognized only after the last one is removed${c('multi')}.</li>
    <li>Miscellaneous receipts and receipts on manually deferred invoices don't trigger recognition${c('pay')}.</li>
    <li>Payment-based contingencies can't go on lines with a Deferred Revenue scheduling rule${c('pay')}.</li>
    <li>You don't need assignment rules for policy violations or deferred rules${c('whenr')}.</li></ul>`,
  takeaways: `<ul><li>Policy + rules assign contingencies; events remove them.</li><li>Payment-based waits for cash, time-based for the date.</li><li>Manual adjustment ends automation.</li></ul>`,
}));
})();
