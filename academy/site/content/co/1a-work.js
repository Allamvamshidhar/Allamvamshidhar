// Advanced Collections section 1A (co-1a-1 … co-1a-4).
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const U = t => S('faofc', t), I = t => S('fairp', t);
const SRC = {
  wa: U('Overview of Advanced Collections Work Area'),
  nodel: U('Why did my collections dashboard fail to display delinquent customers?'),
  ws: U('Delinquent Customers Work Status'),
  cust: U('Manage Customer Data'),
  pay: U('Overview of Processing Payments'),
  cc: U('Make Credit Card Payments'),
  eft: U('Make Electronic Fund Transfer Payments'),
  disp: U('Create a Dispute'),
  adj: U('Create an Adjustment Request'),
  dbal: U("How does the dispute apply to my customer's outstanding balance?"),
  ptp: U('Promise to Pay'),
  cptp: U('Create Promise to Pay'),
  ptpu: U('When does the customer account get updated with the promise to pay information?'),
  case: U('Manage Case Folder'),
  casew: U("What's a case folder?"),
  dun: U('Overview of Dunning'),
  dunerr: U('Why did my Dunning Process end in Error?'),
  ags: I('Aged or Staged Dunning'),
  agsd: I("What's the difference between an aged and staged dunning method?"),
  dopt: I('Customer Dunning Configuration Options'),
  mind: I("What's the difference between minimum dunning amount and minimum dunning invoice amount?"),
  strat: I('Collections Strategies'),
};
const L = (h, t) => `<a href="#t--${h}">${t}</a>`;

FFA.topics['co-1a-1'] = T(['wa', 'nodel', 'ws', 'cust'], c => ({
  learn: `<ul><li>What the Collections work area shows.</li><li>The processes that fill the dashboard.</li><li>The four work statuses.</li></ul>`,
  usecases: `<ul><li>A new Vision US collector opens Collections and sees no customers.</li></ul>`,
  concept: `<p>The work area shows open tasks and delinquent customers in infotiles: <b>Delinquent Customers</b>, <b>Promises</b>, <b>Strategy Tasks</b> and <b>Activities</b>${c('wa')}. From a customer you open the Transaction tab to create disputes, adjustments and promises or to take payments${c('wa')}.</p>`,
  process: `<ol><li>Make sure you are an employee set up as a collector, and assigned as collector on the customers' Profile tab${c('wa')}.</li>
    <li>Run the processes that feed the dashboard: Refresh Receivables Transactions for Customer Account Summaries, Collections Delinquency Management, Collections Scoring and Strategy Assignment, Update Collections Summary Data, Initialize and Load Collections Metrics, Incremental Load Collections Metrics${c('wa')}.</li>
    <li>Work each customer and set the work status with a date${c('ws')}.</li>
    <li>Keep profile and contacts current; record activities and notes${c('cust')}.</li></ol>`,
  config: `<table><tr><th>Work status</th><th>Meaning</th></tr>
    <tr><td>Open</td><td>Contact the customer now; new delinquencies, and Follow-up or Ignore items whose date has passed${c('ws')}</td></tr>
    <tr><td>Follow-up</td><td>Contact on a future date; reverts to Open if unresolved when the date passes${c('ws')}</td></tr>
    <tr><td>Ignore</td><td>Ignore until a future date; also reverts to Open${c('ws')}</td></tr>
    <tr><td>Hold</td><td>Keep the status unchanged; the date can't change until released${c('ws')}</td></tr></table>`,
  flow: [['Collector setup', 'Employee + collector'], ['Processes', 'Fill dashboard'], ['Infotiles', 'Customers, promises, tasks'], ['Customer', 'Transaction tab'], ['Work status', 'Open / follow-up']],
  example: `<p>Vision US (illustrative): a collector sets a customer to Follow-up for three days after a call. On day four the payment hasn't arrived, so the status returns to Open.</p>`,
  gotchas: `<ul><li>No delinquent customers on the dashboard: check the employee and collector setup and your assignment on the Profile tab, then run Update Collections Summary Data${c('nodel')}.</li>
    <li>Follow-up and Ignore dates must be today or later and within the Maximum Number of Days preference${c('ws')}.</li>
    <li>To take a fully paid customer off the dashboard, run Delinquency Identification, then set the Delinquency Method to Delete and run Update Collections Dashboard Summary${c('ws')}.</li>
    <li>Changing the preferred contact method changes the dunning method; changing the collector changes who works the customer${c('cust')}.</li>
    <li>The Activities table is independent of the Delinquent Customers table${c('wa')}.</li></ul>`,
  reports: `<p>The Collections Manager Dashboard gives KPIs; see ${L('co--co-1c-1', 'metrics')}.</p>`,
  security: `<p>You see only customers assigned to you or your collector group${c('wa')}.</p>`,
  takeaways: `<ul><li>No processes, no dashboard.</li><li>Follow-up and Ignore fall back to Open.</li></ul>`,
}));

FFA.topics['co-1a-2'] = T(['pay', 'cc', 'eft', 'disp', 'adj', 'dbal', 'case'], c => ({
  learn: `<ul><li>Taking card and EFT payments in Collections.</li><li>Raising a dispute.</li><li>Requesting an adjustment within your limit.</li></ul>`,
  usecases: `<ul><li>A Vision US customer on the phone wants to pay part of an overdue invoice and dispute the freight.</li></ul>`,
  concept: `<p>Collectors can record card and EFT payments, raise disputes that become credit memos once approved, and request adjustments that follow approval limits${c('pay')}${c('disp')}${c('adj')}.</p>`,
  process: `<ol><li>Search the customer account, select the transaction, and choose credit card or Electronic Funds Transfer; the full amount defaults and can be reduced for a partial payment${c('cc')}${c('eft')}.</li>
    <li>Use existing card or bank details, or create new ones from the payment page${c('cc')}${c('eft')}.</li>
    <li>Dispute: select the transaction, click Dispute, choose the dispute section and reason, enter quantity and amount, and submit; a dispute number is returned${c('disp')}.</li>
    <li>Adjustment: click Adjust, choose the Receivables Activity, adjustment type and reason, amount, dates and installment, and submit${c('adj')}.</li></ol>`,
  config: `<table><tr><th>Rule</th><th>Detail</th></tr>
    <tr><td>Payments</td><td>One transaction and one payment type at a time; no more than the amount due; no zero or negative amounts${c('pay')}</td></tr>
    <tr><td>Disputes</td><td>One dispute per section (tax and shipping are two disputes); amount and quantity can't exceed the current values; blank means the whole invoice${c('disp')}</td></tr>
    <tr><td>Adjustments</td><td>Within the submitter's approval limit by currency: approved automatically; above it: goes for approval${c('adj')}</td></tr></table>`,
  accounting: `<p>An approved dispute creates a credit memo, which is applied to the disputed transaction to reduce the balance${c('dbal')}${c('disp')}. Adjustments post to the Receivables Activity you choose${c('adj')}; see ${L('ar--ar-1e-1', 'Receivables adjustments')}.</p>`,
  flow: [['Customer', 'Transaction tab'], ['Pay', 'Card / EFT'], ['Dispute', 'Section + reason'], ['Approve', 'Credit memo'], ['Adjust', 'Within limit']],
  example: `<p>Vision US (illustrative): the customer pays 600 of a 1,000 USD invoice by card, and the collector disputes the 50 USD freight line. When the dispute is approved, a 50 USD credit memo is created and applied.</p>`,
  gotchas: `<ul><li>The dispute only reduces the balance after approval in Receivables creates the credit memo${c('dbal')}.</li>
    <li>Credit card services depend on PCI DSS compliant data centers; EFT is available to cloud customers${c('case')}.</li></ul>`,
  reports: `<p>The dispute number on confirmation; the transaction's Activity tab${c('disp')}.</p>`,
  security: `<p>Adjustment approval limits by user and currency${c('adj')}.</p>`,
  takeaways: `<ul><li>One transaction per payment.</li><li>Dispute → approval → credit memo.</li><li>Adjustments within your limit approve themselves.</li></ul>`,
}));

FFA.topics['co-1a-3'] = T(['ptp', 'cptp', 'ptpu', 'case', 'casew'], c => ({
  learn: `<ul><li>Recording and tracking promises.</li><li>Promise status versus state.</li><li>Grouping transactions in a case folder.</li></ul>`,
  usecases: `<ul><li>A Vision US customer promises to pay two overdue invoices next Friday.</li></ul>`,
  concept: `<p>A <b>promise to pay</b> records a customer's commitment to pay later and lets you track whether it was kept${c('ptp')}. A <b>case folder</b> groups related transactions so you can pay, promise and note them together${c('casew')}.</p>`,
  process: `<ol><li>Select one transaction (full or partial amount) or several (full amount only), click Promise, enter a future promise date and amount, optionally a payment method, and submit${c('cptp')}.</li>
    <li>The account updates at once; schedule the Promise Reconciliation program after cash application to set Fulfilled or Broken${c('ptp')}${c('ptpu')}.</li>
    <li>Cancel a promise entered in error before its due date${c('ptp')}.</li>
    <li>Case folder: select transactions, Actions › Create Case Folder; it opens with a case number; pay or promise for the group${c('case')}.</li></ol>`,
  config: `<table><tr><th>Status</th><th>Meaning</th></tr>
    <tr><td>Canceled</td><td>Entered in error${c('ptp')}</td></tr>
    <tr><td>Collectible</td><td>The promise date has been reached${c('ptp')}</td></tr>
    <tr><td>Fulfilled</td><td>Paid on the promised date${c('ptp')}</td></tr></table>
    <table><tr><th>State</th><th>Meaning</th></tr>
    <tr><td>Promise</td><td>Amount and date recorded${c('ptp')}</td></tr>
    <tr><td>Broken</td><td>Not paid on the promised date${c('ptp')}</td></tr></table>`,
  flow: [['Select', 'One or many'], ['Promise', 'Date + amount'], ['Cash applied', 'Receivables'], ['Promise Reconciliation', 'Fulfilled / broken'], ['Follow up']],
  example: `<p>Vision US (illustrative): two invoices of 2,000 and 3,000 USD go into one mass promise for 5,000 USD. Only 2,000 arrives, so after reconciliation the promise shows Broken and the collector follows up.</p>`,
  gotchas: `<ul><li>Partial promises are allowed only for a single transaction${c('cptp')}.</li>
    <li>Promise dates must be in the future and can be limited in preferences${c('cptp')}.</li>
    <li>Only credit cards and automatic fund transfers can be taken for immediate payment${c('cptp')}.</li>
    <li>Case folders need the same currency and bill-to customer, and only invoices, debit memos or chargebacks${c('case')}.</li>
    <li>Adding or removing transactions cancels open or collectible promises for the whole folder; enter a new promise${c('case')}.</li></ul>`,
  reports: `<p>Promises infotile; Promise Reconciliation Report (${L('co--co-1c-2', 'reports')})${c('ptp')}.</p>`,
  security: `<p>Collector access to the customer${c('ptp')}.</p>`,
  takeaways: `<ul><li>Promise Reconciliation sets Fulfilled or Broken.</li><li>Mass promises are full amount only.</li></ul>`,
}));

FFA.topics['co-1a-4'] = T(['dun', 'dunerr', 'ags', 'agsd', 'dopt', 'mind', 'strat'], c => ({
  learn: `<ul><li>Aged versus staged dunning.</li><li>What goes into a dunning letter.</li><li>Minimum dunning amounts.</li></ul>`,
  usecases: `<ul><li>Vision US wants reminder letters by email that escalate as debts age.</li></ul>`,
  concept: `<p>Dunning sends delinquent customers letters about overdue payments by email, fax or print, records each event, and can assign follow-up calls${c('dun')}.</p>
    <ul><li><b>Aged</b>: based on the oldest overdue transaction; letter content can change as it moves to the next aging bucket${c('ags')}.</li>
    <li><b>Staged</b>: based on days since the last letter, at intervals set in dunning configuration${c('ags')}${c('agsd')}.</li></ul>`,
  process: `<ol><li>Delinquency Identification finds the delinquent transactions${c('ags')}.</li>
    <li>Dunning configuration (Correspondence Configuration in Functional Setup Manager) sets letter method, delivery, configuration set and transactions to include${c('dopt')}.</li>
    <li>Letters go out through BI Publisher using the customer's dunning contact, address, template and method${c('dun')}.</li>
    <li>Rerun the process to fix errors or regenerate a letter the customer asks for again${c('dopt')}.</li></ol>`,
  config: `<table><tr><th>Option</th><th>Effect</th></tr>
    <tr><td>Levels</td><td>Customer, account or bill-to site${c('ags')}</td></tr>
    <tr><td>Include Disputed Invoices</td><td>Disputed items are shown and counted in the total${c('dopt')}</td></tr>
    <tr><td>Current invoices, credit memos, finance charges</td><td>Can be included${c('dopt')}</td></tr>
    <tr><td>Exclude from dunning (Profile tab)</td><td>Customer gets no letters${c('dopt')}</td></tr>
    <tr><td>Minimum dunning amount</td><td>Total overdue must reach it; 25 + 35 + 55 = 105 against 100 sends one letter with all three${c('mind')}</td></tr>
    <tr><td>Minimum dunning invoice amount</td><td>Each item must reach it; against 25, only the 50 and 75 items of 15/50/75 are listed${c('mind')}</td></tr></table>`,
  flow: [['Delinquency', 'Identify'], ['Configuration', 'Aged / staged'], ['Letter', 'BI Publisher'], ['Send', 'Email / fax / print'], ['History', 'Follow-up call']],
  example: `<p>Vision US (illustrative) uses aged dunning: a polite letter for 1–30 days and a firmer one for 31–60. One consolidated letter covers all of a customer's overdue invoices.</p>`,
  gotchas: `<ul><li>Dunning ended in error: check the BI Publisher setup and the customer's Profile data, and run the Validate Customer Dunning Setup Report${c('dunerr')}.</li>
    <li>Strategies and dunning plans are alternatives; use one, not both${c('strat')} (see ${L('co--co-1b-2', 'strategies')}).</li>
    <li>A consolidated letter avoids several letters to one customer${c('ags')}.</li></ul>`,
  reports: `<p>Validate Customer Dunning Setup Report${c('dunerr')}.</p>`,
  security: `<p>Correspondence configuration is a setup task${c('dopt')}.</p>`,
  takeaways: `<ul><li>Aged = age of oldest item; staged = time since last letter.</li><li>Two different minimums: total and per item.</li></ul>`,
}));
})();
