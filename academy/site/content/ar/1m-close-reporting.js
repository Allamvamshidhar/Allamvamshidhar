// Section 1M (Reconciliation, period close and reporting): ar-1m-1 to ar-1m-4.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const U = t => S('faofc', t);
const SRC = {
  guide: U('Guidelines for Receivables to General Ledger Reconciliation'),
  extract: U('Extract Reconciliation Data from Receivables to General Ledger'),
  rov: U('Overview of the Receivables to General Ledger Reconciliation Report'),
  ruse: U('Guidelines for Using the Receivables to General Ledger Reconciliation Report'),
  sweep: U('Sweep Subledger Transactions to Another Period'),
  pri: U('Potential Reconciling Items Report'),
  how: U('How are accounts reconciled to general ledger?'),
  per: U('What happens to accounting periods during reconciliation?'),
  vari: U("What's a variance amount?"),
  noclose: U("Why can't I close an accounting period?"),
  cvcp: U("What's the difference between a closed and close pending accounting period?"),
  pglov: U('Overview of the Projected Gains and Losses Report'),
  pgl: U('Projected Gains and Losses Report'),
  agov: U('Overview of the Receivables Aging by General Ledger Account Report'),
  aging: U('Receivables Aging by General Ledger Account Report'),
  oirov: U('Overview of the Receivables Open Items Revaluation Report'),
  oir: U('Receivables Open Items Revaluation Report'),
  cbr: U('Customer Balance Revaluation Report'),
  bdov: U('Overview of the Bad Debt Provision Report'),
  bd: U('Bad Debt Provision Report'),
  casov: U('Overview of the Customer Account Status Report'),
  cas: U('Customer Account Status Report'),
  risk: U('When is a receipt at risk?'),
  open: U("What's the total open receivables amount?"),
  last: U("What's the last transaction and last receipt?"),
  proj: U('How can I review project and contract information by customer account?'),
  act: U("What's the difference between account activity and transaction activity?"),
  pre: U('Oracle Receivables Predefined Reports'),
  sa: U('Receivables Subject Areas, Folders, and Attributes'),
  sync: U('Processes for Synchronizing Receivables Transaction Data'),
};

FFA.topics['ar-1m-1'] = T(['guide', 'extract', 'rov', 'ruse', 'sweep', 'pri', 'how', 'per', 'vari', 'noclose', 'cvcp'], c => ({
  learn: `<ul><li>Set up and run the Receivables to General Ledger reconciliation.</li><li>Read the summary, drill down and explain differences.</li><li>Close the Receivables period, sweep what can't be fixed, and clear close exceptions.</li></ul>`,
  usecases: `<ul><li>Vision India reconciles its trade receivables account to the [[Ledger|ledger]] every March year-end.</li><li>Vision US can't close June and needs to find out why.</li></ul>`,
  concept: `<p>The reconciliation covers accrual-basis accounting in [[Primary ledger|primary ledgers]] only. It reconciles invoices, debit and credit memos, on-account credit memos, chargebacks, adjustments, applied, on-account, unapplied and unidentified receipts, bills receivable and their applications, plus manual journals created in the Receivables subledger${c('how')}.</p>
    <p>You can reconcile by [[Business unit|business unit]] only when the business unit is implicitly mapped to the primary [[Balancing segment|balancing segment]] value; otherwise reconcile by ledger${c('how')}${c('guide')}.</p>
    <p>The report is an OTBI report with a summary and a Differences Detail drill-down, built from data the Prepare Receivables to General Ledger Reconciliation process extracts${c('rov')}${c('extract')}.</p>`,
  process: `<ol><li>Set the period to Close Pending or Closed so no new activity lands after the extract, and keep the next period open${c('per')}.</li>
    <li>Run Prepare Receivables to General Ledger Reconciliation (unique Request Name, Ledger, optional Business Unit, Accounting Period, include options, Account)${c('extract')}.</li>
    <li>Open the report; compare Receivables and accounting totals; drill into differences${c('rov')}${c('ruse')}.</li>
    <li>Fix the causes; sweep items that can't be fixed in this period${c('sweep')}.</li>
    <li>Close the period; if it won't close, set Close Pending and run Subledger Period Close Exceptions${c('noclose')}.</li></ol>`,
  accounting: `<p>Nothing is posted by the reconciliation itself. Differences come from unaccounted transactions, accounts outside the reconciled range, Receivables and accounting amounts that don't match, non-Receivables journals to receivables accounts, and journals not transferred or posted to GL${c('ruse')}.</p>
    <p>A variance line means data corruption: a receivables variance is in the Receivables tables, an accounting variance in Subledger Accounting or GL${c('vari')}.</p>`,
  config: `<table><tr><th>Setting</th><th>Why it matters${c('guide')}</th></tr>
    <tr><td>Accounts Receivable financial category on natural account values (receivables account class)</td><td>Without it the reconciliation selects no data</td></tr>
    <tr><td>Reconciliation Data Purge Frequency profile option</td><td>Days to keep extract data; older extracts are purged when the extract next runs</td></tr>
    <tr><td>Zero Amount Journal Lines Displayed profile option</td><td>Yes shows zero-amount lines in the Not Transferred to GL detail; doesn't block close</td></tr></table>
    <table><tr><th>Extract parameter</th><th>Note${c('extract')}</th></tr>
    <tr><td>Request Name</td><td>Must be unique</td></tr>
    <tr><td>Accounting Period</td><td>Defaults to the latest Close Pending period; a Closed period is best practice</td></tr>
    <tr><td>Include Intercompany Transactions / On-Account Items / Unapplied and Unidentified Receipts</td><td>Control what counts as receivables</td></tr>
    <tr><td>Account</td><td>Limit to particular receivables accounts</td></tr></table>`,
  flow: [['Freeze period', 'Close Pending or Closed'], ['Extract', 'Prepare Receivables to General Ledger Reconciliation'], ['Review', 'Summary and drill-down'], ['Resolve', 'Account, transfer, post or sweep'], ['Close', 'Clear exceptions, close period']],
  example: `<p>Vision US sets June to Close Pending and July Open, runs the extract for ledger Vision US, and finds a difference on the receivables account. The drill-down shows invoices that were never accounted and a manual GL journal to the receivables account. Vision US accounts and posts the invoices, explains the manual journal, and closes June${c('per')}${c('ruse')}.</p>`,
  gotchas: `<ul><li>Closed checks for incomplete invoices and orphan accounting lines; Close Pending doesn't, and still allows journals for activity already in the period${c('per')}${c('cvcp')}.</li>
    <li>You can't reopen a Receivables period once the GL period is closed${c('per')}.</li>
    <li>Miscellaneous receipts aren't part of the reconciliation${c('extract')}.</li>
    <li>Sweep's From Period must be Close Pending and the To Period Open or Future Enterable; run in Review mode first${c('sweep')}.</li>
    <li>Run the Potential Reconciling Items Report after go-live and after setup changes to catch postings to unexpected account types${c('pri')}.</li></ul>`,
  reports: `<p>Receivables to Ledger Reconciliation report (OTBI), Sweep Invalid and Unposted Distributions Report, Potential Reconciling Items Report, Subledger Period Close Exceptions report${c('rov')}${c('sweep')}${c('pri')}${c('noclose')}.</p>`,
  security: `<p>GL users are usually secured by [[Data access set|data access set]], Receivables users by business unit. Segment security applies to detail reports only, so without it summary and detail totals may not match. Extra FND grants can narrow what each side sees${c('guide')}.</p>`,
  takeaways: `<ul><li>Freeze the period, extract, drill down, fix or sweep, close.</li><li>No financial category, no data.</li><li>Variances mean corruption, not timing.</li></ul>`,
}));

FFA.topics['ar-1m-2'] = T(['pglov', 'pgl', 'agov', 'aging', 'oirov', 'oir', 'cbr', 'ruse'], c => ({
  learn: `<ul><li>Age receivables by GL account and match the aging to the reconciliation.</li><li>Revalue foreign-currency open items and customer balances.</li><li>See projected gains and losses before period end.</li></ul>`,
  usecases: `<ul><li>Vision Gulf (AED) holds USD invoices and wants the unrealized gain or loss at month end.</li><li>Vision India ages receivables by account for the year-end audit.</li></ul>`,
  concept: `<p>These are period-end reports. None of them posts accounting: revaluation results are booked by a manual GL journal that you reverse at the start of the next period${c('oir')}${c('cbr')}.</p>`,
  process: `<ol><li>Run Receivables Aging by General Ledger Account as of period end${c('aging')}.</li>
    <li>Compare it to the reconciliation, using the same settings for receipts at risk and open credits${c('ruse')}.</li>
    <li>Run Projected Gains and Losses for a preview of currency effects${c('pgl')}.</li>
    <li>Run Receivables Open Items Revaluation or Customer Balance Revaluation; enter the manual GL adjustment and reverse it next period${c('oir')}${c('cbr')}.</li></ol>`,
  accounting: `<p>Open Items Revaluation calculates the difference per accounting flexfield. You enter it manually in GL and reverse it at the start of the next period to keep Receivables and GL in step${c('oir')}.</p>`,
  config: `<table><tr><th>Report</th><th>Key parameters</th></tr>
    <tr><td>Receivables Aging by General Ledger Account</td><td>Balancing Segment, Transaction As-of Date, Report Summary, Report Format, Aging Bucket, Show Open Credits, Show Receipts at Risk${c('aging')}</td></tr>
    <tr><td>Projected Gains and Losses</td><td>Conversion Type and Conversion Date (together the revaluation rate), accounting date range, customer range${c('pgl')}</td></tr>
    <tr><td>Receivables Open Items Revaluation</td><td>Revaluation Period, Include up to Due Date, Rate Type (Period or Daily), Transferred to GL Only, Cleared Only, Balancing Segment${c('oir')}</td></tr>
    <tr><td>Customer Balance Revaluation</td><td>Revaluation Period, Include up to Due Date, Customer Balance (positive, negative or both)${c('cbr')}</td></tr></table>`,
  flow: [['Age', 'Aging by GL Account'], ['Tie out', 'Match to reconciliation'], ['Preview', 'Projected Gains and Losses'], ['Revalue', 'Open Items or Customer Balance Revaluation'], ['Book', 'Manual GL journal, reversed next period']],
  example: `<p>Vision Gulf runs Projected Gains and Losses with its period-end conversion type and date. USD invoices show an unrealized gain because the AED amount at the new rate is higher than at the invoice rate. At close it runs Open Items Revaluation with Rate Type Period, books the difference in GL, and reverses it on the first day of the next period${c('pgl')}${c('oir')}.</p>`,
  gotchas: `<ul><li>If a rate type and date don't exist for a currency, Projected Gains and Losses doesn't calculate that currency${c('pgl')}.</li>
    <li>Customer Balance Revaluation needs an end-of-period rate for each currency, and warns if one is missing${c('cbr')}.</li>
    <li>Receipts at risk are always excluded from the reconciliation, so set Show Receipts at Risk to Do Not Show when you compare; set Show Open Credits to Age or Summarize${c('ruse')}.</li>
    <li>Use this aging report, not the Advanced Collections aging, for reconciliation${c('ruse')}.</li>
    <li>Include up to Due Date splits receivables into short-, mid- and long-term${c('oir')}.</li></ul>`,
  reports: `<p>Projected Gains and Losses, Receivables Aging by General Ledger Account, Receivables Open Items Revaluation and Customer Balance Revaluation${c('pglov')}${c('agov')}${c('oirov')}${c('cbr')}.</p>`,
  security: `<p>Run from Scheduled Processes by users with Receivables reporting access.</p>`,
  takeaways: `<ul><li>Revaluation is reported, then booked by hand and reversed.</li><li>Match aging settings to reconciliation rules.</li></ul>`,
}));

FFA.topics['ar-1m-3'] = T(['bdov', 'bd', 'casov', 'cas', 'risk', 'open', 'last', 'proj', 'act'], c => ({
  learn: `<ul><li>Estimate bad debt from the profile's collectible percent.</li><li>Review account status and customer account details.</li><li>Know what's "at risk", "open" and "last".</li></ul>`,
  usecases: `<ul><li>Vision India's controller estimates bad debt exposure for the annual provision.</li><li>A Vision US collector reviews a customer's account before a call.</li></ul>`,
  concept: `<p>The Bad Debt Provision Report lists each customer's open debit items, unapplied receipts and on-account credits, and calculates a provision from the Collectible percent in the Credit and Collections section of the [[Customer account|customer account]] profile${c('bd')}${c('bdov')}.</p>
    <p>The Customer Account Status Report shows each customer's open debit and credit items and total balance due in ledger currency${c('cas')}${c('casov')}.</p>
    <p>A receipt is at risk when it is a standard receipt that is confirmed but not cleared, or a factored receipt whose risk isn't eliminated${c('risk')}.</p>`,
  process: `<ol><li>Set the Collectible percent on profiles${c('bd')}.</li>
    <li>Run Bad Debt Provision and Customer Account Status from Scheduled Processes${c('bd')}${c('cas')}.</li>
    <li>Review a customer on Review Customer Account Details; exclude receipts at risk on the Activities tab if needed${c('risk')}.</li></ol>`,
  accounting: `<p>The provision report doesn't post; any bad debt provision journal is entered separately${c('bd')}.</p>`,
  config: `<table><tr><th>Report or term</th><th>Detail</th></tr>
    <tr><td>Customer Account Status: Order By</td><td>Collector, Customer Name or Customer Account Number${c('cas')}</td></tr>
    <tr><td>Customer Account Status: From/To Account Status</td><td>Range in alphabetic order${c('cas')}</td></tr>
    <tr><td>Total open receivables</td><td>Total transaction due less pending application${c('open')}</td></tr>
    <tr><td>View Activities by Source</td><td>Choose Contracts and Projects to see project, contract and letter of credit numbers (invoices grouped by Associated Project only)${c('proj')}</td></tr></table>`,
  flow: [['Profile', 'Collectible percent'], ['Provision', 'Bad Debt Provision Report'], ['Status', 'Customer Account Status'], ['Detail', 'Review Customer Account Details']],
  example: `<p>Vision India sets Collectible to 80% on a risky customer's profile. With INR 10 lakh open, the Bad Debt Provision Report shows a provision of INR 2 lakh, the non-collectible 20%${c('bd')}.</p>`,
  gotchas: `<ul><li>Customers whose profile has no Collectible value are left out of the provision report${c('bd')}.</li>
    <li>Account activity is the invoices, memos, chargebacks, adjustments and receipts on the account; transaction activity is the history of one item${c('act')}.</li>
    <li>"Last transaction" and "last receipt" are the most recent by date; on a tie the largest amount wins, and the two may be in different business units or currencies${c('last')}.</li></ul>`,
  reports: `<p>Bad Debt Provision (Accounting group), Customer Account Status (Receivables Balances group)${c('bd')}${c('cas')}.</p>`,
  security: `<p>Account details follow the user's business unit data access.</p>`,
  takeaways: `<ul><li>No Collectible percent, no provision.</li><li>Receipts at risk can be excluded from account views.</li></ul>`,
}));

FFA.topics['ar-1m-4'] = T(['pre', 'sa', 'sync'], c => ({
  learn: `<ul><li>Find predefined Receivables reports and their groups.</li><li>Build real-time OTBI analyses from the Receivables subject areas.</li><li>Keep customer account summaries current.</li></ul>`,
  usecases: `<ul><li>Vision US builds an OTBI analysis of transactions by bill-to customer class.</li><li>After a data migration, Vision Gulf refreshes customer account summaries.</li></ul>`,
  concept: `<p>Predefined reports are grouped into Bill Presentment Templates, Accounting, Billing, Receivables Balances, Bills Receivable, Netting Settlement and Reconciliation, and you run them from Scheduled Processes${c('pre')}.</p>
    <p>OTBI analyses start from a [[Subject area|subject area]]. Receivables has fourteen, from Adjustments Real Time to Customer Account Site Tax Profile Real Time. Each has fact folders (measures such as line amounts) and dimension folders (attributes such as bill-to customer)${c('sa')}.</p>`,
  process: `<ol><li>Pick a subject area, for example Receivables - Transactions Real Time${c('sa')}.</li>
    <li>Add columns: dimension attributes (such as customer class) and fact measures (such as Line Amount)${c('sa')}.</li>
    <li>Schedule the account summary processes so Review Customer Account Details stays current${c('sync')}.</li></ol>`,
  accounting: `<p>Reporting only; nothing is accounted.</p>`,
  config: `<table><tr><th>Process</th><th>When to run${c('sync')}</th></tr>
    <tr><td>Refresh Receivables Transactions for Customer Account Summaries</td><td>During implementation, after migrated or corrected data, and when transactions are entered for new customers</td></tr>
    <tr><td>Process Receivables Transactions for Customer Account Summaries</td><td>On a regular schedule to update all summaries</td></tr>
    <tr><td>Update Receivables Past Due Transactions for Customer Account Summaries</td><td>On a regular schedule for past-due data</td></tr></table>
    <table><tr><th>Subject areas${c('sa')}</th></tr>
    <tr><td>Adjustments; Credit Memo Applications; Credit Memo Requests; Miscellaneous Receipts; Payment Schedules; Receipt Conversion Rate Adjustments; Receipts Details; Revenue Adjustments; Standard Receipts Application Details; Transactions; Bills Receivable; Customer; Customer Tax Profile; Customer Account Site Tax Profile (each "Receivables - … Real Time")</td></tr></table>`,
  flow: [['Choose', 'Predefined report or subject area'], ['Build', 'Facts and dimensions'], ['Refresh', 'Account summary processes']],
  example: `<p>Vision US picks Receivables - Transactions Real Time, adds Bill-to Customer Class Category from the Bill-to Customer folder and Line Amount from Line Amounts, and sees revenue by customer class${c('sa')}.</p>`,
  gotchas: `<ul><li>New customers or newly past-due items may not show on Review Customer Account Details until the summary processes run${c('sync')}.</li>
    <li>Common folders such as Time appear in several subject areas${c('sa')}.</li></ul>`,
  reports: `<p>Examples: Billing History, Import AutoInvoice Execution, Transaction Details, Automatic Receipt Creation and Remittance Execution, Bank Risk, Clear Receipts Automatically Execution, Customer Account Status, Potential Reconciling Items${c('pre')}.</p>`,
  security: `<p>OTBI shows what the user's roles and data access allow.</p>`,
  takeaways: `<ul><li>Seven predefined report groups.</li><li>Fourteen real-time subject areas.</li><li>Schedule the summary processes.</li></ul>`,
}));
})();
