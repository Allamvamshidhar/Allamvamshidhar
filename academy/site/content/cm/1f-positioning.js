// Section 1F (cash positioning and forecasting): cm-1f-1 to cm-1f-4.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const U = t => S('faofc', t);
const SRC = {
  ov: U('Overview of Cash Positioning and Forecasting'),
  pos: U('Cash Positioning'),
  cpi: U('How Cash Position Import Data is Processed'),
  fc: U('Considerations for Cash Forecasting'),
  dash: U('Overview of the Cash Management Dashboard'),
  q1: U("Why can't I see the bank accounts for some transactions in the Cash Balances work area?"),
  q2: U("Why are system transactions available but the bank accounts aren't displayed on the Cash Balances work area or the Cash Position page?"),
  q3: U('How can I change the reporting currency for the Cash Management infotiles, Cash Balances work area, and 5 Day Forecast after creating the cash position cube?'),
  q4: U('Why does the Cash Position Data Extraction program show error messages for missing conversion rates in the log file?'),
  pcf: U('Overview of Predictive Cash Forecasting'),
};

FFA.topics['cm-1f-1'] = T(['pos', 'ov', 'cpi'], c => ({
  learn: `<ul><li>What a cash position is and which dimensions it uses.</li><li>The three cube programs.</li><li>How external cash position data is imported.</li></ul>`,
  concept: `<p>Cash positioning is the planning tool for your daily cash position. It's based on actual cash flows from sources such as bank statements and external transactions${c('pos')}. It's stored in an Essbase cube and viewed in Excel through Smart View, with drill-down to the source transactions${c('pos')}.</p>
    <p>Dimensions include currency type (Reporting, Accounting, Transaction, Ledger), currency, flow indicator, reconciliation status, bank and bank account, legal entity, region, application, source, type (Balance or Transaction) and time${c('pos')}. You choose which bank balance type to use as the opening balance, for example opening ledger, opening available, or 1-day and 2-day float${c('pos')}.</p>`,
  process: `<table><tr><th>Program</th><th>What it does</th></tr>
    <tr><td>Cash Position Data Extraction</td><td>Extracts data from all sources for the Extraction Duration set in Specify Cash Positioning and Forecasting Options. It locks that page and Manage Cash Positioning and Forecasting Transaction Grouping${c('ov')}</td></tr>
    <tr><td>Cash Position Data Transfer</td><td>Runs automatically after a successful extraction. It keeps the cubes in sync and converts amounts into the four currencies: transaction, ledger, bank account and reporting${c('ov')}</td></tr>
    <tr><td>Cash Position Data Deletion</td><td>Deletes the interface data and the cubes, and unlocks the two setup pages${c('ov')}</td></tr></table>
    <p><b>Import from external systems</b>${c('cpi')}:
    <ol><li>Fill in the Cash Position Data Import template, which has tabs for Bank Statement Headers, Bank Statement Lines and System Transactions.</li>
    <li>Click Generate CSV File (three CSVs) and upload to fin$/cashManagement$/import$.</li>
    <li>Run Load Interface File for Import with Import Process <b>Cash Position Data Transfer</b>. It runs automatically after the load and imports into the cube.</li>
    <li>Fix failures from the Cash Balances dashboard task pane: <b>Correct Bank Statement Import Errors</b> or <b>Correct Transaction Import Errors</b>, then Upload and Import.</li></ol></p>`,
  config: `<table><tr><th>Conversion</th><th>Rate used</th></tr>
    <tr><td>Statement: bank account → ledger</td><td>Accounting Conversion Rate Type on the bank account${c('ov')}</td></tr>
    <tr><td>Statement or transaction → reporting</td><td>Default conversion type in Currency Rates Manager${c('ov')}</td></tr>
    <tr><td>Transaction → bank account</td><td>Bank Conversion Rate Type on the bank account${c('ov')}</td></tr>
    <tr><td>Transaction → ledger</td><td>The transaction's own rate${c('ov')}</td></tr>
    <tr><td>Missing rate for the date</td><td>Searches back up to 1 year for the closest rate${c('ov')}</td></tr></table>`,
  example: `<p>Vision Group reports cash in USD. After the INR, USD and AED prior-day statements load, treasury refreshes Smart View and drills from the Vision India outflow total to individual Payables payments${c('pos')}.</p>`,
  gotchas: `<ul><li>In the import template, use NO_BANK_VALUE, NO_BANK_ACCOUNT_VALUE, NO_LEGAL_ENTITY_VALUE, NO_CURR_VALUE or NO_TRANSACTION_TYPE_VALUE when you don't have a valid value${c('cpi')}.</li>
    <li>Smart View plugin must be later than 11.1.2.5.500${c('pos')}.</li></ul>`,
  takeaways: `<ul><li>Extraction → transfer builds the cube. Deletion resets it.</li></ul>`,
}));

FFA.topics['cm-1f-2'] = T(['fc', 'ov'], c => ({
  learn: `<ul><li>What a cash forecast includes.</li><li>How overdue invoices are shown.</li></ul>`,
  concept: `<p>Cash forecasting estimates the cash position from Payables invoices and payments, Receivables invoices and receipts, payroll payments and external transactions${c('fc')}. Cash positioning usually comes first, daily, to estimate closing bank balances with acceptable confidence, so investing and borrowing decisions are made on time${c('fc')}.</p>`,
  process: `<ul><li>Forecast reports include due and overdue Payables and Receivables invoices, including unpaid and partially paid invoices${c('fc')}.</li>
    <li>Overdue amounts show in the current date columns. Drill down to see the invoice and due dates${c('fc')}.</li>
    <li>The cube's source dimension separates Bank Statements, AP Invoices, AP Overdue Invoices, AP Payments, AR Invoices, AR Overdue Invoices, AR Receipts, Payroll and External Transactions${c('ov')}.</li></ul>`,
  example: `<p>Vision US's forecast for Monday shows USD 300,000 of overdue Receivables invoices in today's column. The treasurer delays a short-term investment until collections confirm${c('fc')}.</p>`,
  takeaways: `<ul><li>Forecast = position + expected subledger and payroll flows.</li></ul>`,
}));

FFA.topics['cm-1f-3'] = T(['dash', 'q1', 'q2', 'q3', 'q4'], c => ({
  learn: `<ul><li>Why bank accounts are missing from Cash Balances, and how to change the reporting currency.</li></ul>`,
  concept: `<p>The dashboard infotiles, the Cash Balances work area, the cash position and the forecast all read from the cash position cube${c('dash')}${c('q1')}.</p>`,
  process: `<table><tr><th>Question</th><th>Answer</th></tr>
    <tr><td>Bank accounts missing for some transactions</td><td>Run Cash Position Data Extraction from Scheduled Processes to create the cube${c('q1')}</td></tr>
    <tr><td>Transactions present but accounts not shown</td><td>Create or import a prior-day statement with a reported closing balance${c('q2')}</td></tr>
    <tr><td>Change the reporting currency</td><td>Before the first extraction, change it on Specify Cash Positioning and Forecasting Options. Afterwards: run Cash Position Data Deletion, change it, save, then run Cash Position Data Extraction (Transfer runs automatically)${c('q3')}</td></tr>
    <tr><td>Missing conversion rate errors in the extraction log</td><td>The cube holds four currencies. Add the missing rates and rerun the extraction${c('q4')}</td></tr></table>`,
  example: `<p>Vision Gulf's AED account isn't on the Cash Position page although payments exist. The bank had sent only intraday statements, so treasury imports the prior-day statement with a closing balance and the account appears${c('q2')}.</p>`,
  takeaways: `<ul><li>No cube, no balances. No prior-day closing balance, no account.</li></ul>`,
}));

FFA.topics['cm-1f-4'] = T(['pcf'], c => ({
  learn: `<ul><li>What Predictive Cash Forecasting is and how it relates to Cash Management.</li></ul>`,
  concept: `<p>Predictive Cash Forecasting is an EPM Planning application type for short-term tactical (about 10 days rolling) and mid-term operational (about 3–6 months, or 12–26 weeks) forecasting. Forecasts can be daily, weekly or monthly, for operational, financial and investing cash flow line items, using the direct method across legal entities${c('pcf')}.</p>
    <p>It integrates with Receivables, Payables and Cash Management, and gives near real-time consolidated cash visibility, drill-down to ERP transactions, continuous forecasting and scenario planning${c('pcf')}.</p>`,
  example: `<p>Vision Group's treasurer wants a 13-week rolling forecast by legal entity across India, US and Gulf, which is beyond the cube-based 5 Day Forecast. That points to Predictive Cash Forecasting${c('pcf')}.</p>`,
  gotchas: `<ul><li>It's a separate EPM Planning application, not a Cash Management setup${c('pcf')}.</li></ul>`,
  takeaways: `<ul><li>Cash Management cube = daily position. Predictive Cash Forecasting = rolling planning.</li></ul>`,
}));
})();
