// Sections 2E (cash positioning setup), 2F (Embedded Banking Services), 2G (security): cm-2e-1, cm-2f-1, cm-2g-1.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const SRC = {
  cpf: S('fairp', 'How You Set Up Cash Positioning and Forecasting'),
  ov: S('faofc', 'Overview of Cash Positioning and Forecasting'),
  ebs: S('facsf', 'Embedded Banking Services'),
  ebq: S('facsf', 'Which embedded banking features are offered by the participating banks?'),
  mgr: S('oafrm', 'Cash Manager (Job Role)'),
  acct: S('fairp', 'Considerations When You Create Accounts'),
};

FFA.topics['cm-2e-1'] = T(['cpf', 'ov'], c => ({
  learn: `<ul><li>The cash positioning options and their defaults.</li><li>Creating configurable cube dimensions.</li></ul>`,
  config: `<p><b>Specify Cash Positioning and Forecasting Options</b>${c('cpf')}</p>
    <table><tr><th>Field</th><th>Values</th><th>Default</th></tr>
    <tr><td>Extraction Duration</td><td>Last 3 months, 6 months, 1 year, 2 years, 3 years</td><td>Last 2 years${c('cpf')}</td></tr>
    <tr><td>Reporting Currency</td><td>Currencies defined in the application</td><td>USD - US Dollars${c('cpf')}</td></tr>
    <tr><td>Balance Code</td><td>Internal balance code lookups</td><td>Closing booked${c('cpf')}</td></tr>
    <tr><td>Balance Date Threshold Days</td><td>Days before a missing statement is reported</td><td>2${c('cpf')}</td></tr>
    <tr><td>Transaction Calendar</td><td>Transaction calendars. If none, all 7 days are business days</td><td>None${c('cpf')}</td></tr>
    <tr><td>Time Periods</td><td>Accounting calendars, for the cube's time dimension</td><td>None${c('cpf')}</td></tr></table>
    <p><b>Manage Cash Positioning and Forecasting Transaction Grouping</b> (Create or Edit Cash Position Dimension)${c('cpf')}</p>
    <table><tr><th>Field</th><th>Rule</th></tr>
    <tr><td>Name</td><td>Required, unique${c('cpf')}</td></tr>
    <tr><td>Application</td><td>Oracle Fusion Applications or Other${c('cpf')}</td></tr>
    <tr><td>Source</td><td>Payables invoices, Payables payments, Receivables receipts, Receivables transactions, Bank statement, External cash transactions${c('cpf')}</td></tr>
    <tr><td>Source Table / Source Column</td><td>From the chosen application and source${c('cpf')}</td></tr></table>`,
  example: `<p>Vision Group sets Reporting Currency to USD, Extraction Duration to Last 1 year, and Time Periods to its accounting calendar. It adds a configurable dimension on Payables payments for payment method, then runs Cash Position Data Extraction${c('cpf')}${c('ov')}.</p>`,
  security: `<p>Transaction grouping needs ORA_CE_MANAGE_CASH_POSITIONING_AND_FORECASTING_TRANSACTION_GROUPING_PRIV${c('cpf')}.</p>`,
  gotchas: `<ul><li>Once the cube is created and locked, both pages are read-only until you run Cash Position Data Deletion${c('cpf')}.</li>
    <li>Vision India uses an April–March fiscal year. Choose the accounting calendar for Time Periods carefully, because changing it later means deleting the cube${c('cpf')}.</li></ul>`,
  takeaways: `<ul><li>Decide currency, duration, calendar and dimensions before the first extraction.</li></ul>`,
}));

FFA.topics['cm-2f-1'] = T(['ebs', 'ebq'], c => ({
  learn: `<ul><li>What Embedded Banking Services automates, and who can use it.</li></ul>`,
  concept: `<p>Embedded banking services give turnkey connectivity between Fusion ERP and participating banks, for US and Canada customers. This covers bank account master data synchronization, funds capture and disbursement setup, and continuous statement retrieval, processing and reconciliation${c('ebs')}.</p>
    <p>Business flows in the Banking Configurations functional area, depending on the bank${c('ebs')}:
    <ul><li><b>Banks and Bank Accounts</b>: onboarding file or turnkey spreadsheet. Business functions, business units, reconciliation setup and transaction creation rules are attached automatically.</li>
    <li><b>Funds Disbursement</b>: ISO 20022 CGI payment files (ACH, wire, check for US and Canada; SEPA for some banks), L0/L1/L2 acknowledgments, rejected payments set back to Unpaid, positive pay file in XML.</li>
    <li><b>Funds Capture</b>: ACH direct debits and acknowledgments (rejected settlements go from Remitted to Confirmed), and intraday lockbox with remittance services.</li>
    <li><b>Bank Statement Processing</b>: CAMT053 prior-day statements, automatic creation of transaction codes and creation rules, automatic handling of rejected payments and direct debits, and bell notifications.</li>
    <li><b>Real-time account balances</b>: shown only for accounts with prior-day statements.</li></ul></p>`,
  example: `<p>Vision US's US bank is a participating bank. After onboarding, the operating account appears with reconciliation rules already attached, and prior-day CAMT053 statements arrive and reconcile automatically${c('ebs')}.</p>`,
  gotchas: `<ul><li>It's in controlled availability and needs a promotion code, requested through a service request with your production pod names${c('ebs')}.</li>
    <li>Work with your bank's implementation team first to set up the accounts and scope${c('ebs')}.</li>
    <li>Features vary by participating bank. Check Oracle's FAQ table${c('ebq')}.</li>
    <li>Vision India and Vision Gulf can't use it, because it's for US and Canada customers${c('ebs')}.</li></ul>`,
  takeaways: `<ul><li>Bank-integrated onboarding, payments, receipts and statements. US and Canada only, controlled availability.</li></ul>`,
}));

FFA.topics['cm-2g-1'] = T(['mgr', 'acct'], c => ({
  learn: `<ul><li>What the Cash Manager job role covers.</li><li>The bank account security controls.</li></ul>`,
  concept: `<p>The <b>Cash Manager</b> job role protects and develops the company's liquid assets. That includes managing funds, allocating cash balances, reviewing forecasts and examining shortages or overages${c('mgr')}.</p>`,
  security: `<table><tr><th>Duty role</th><th>Purpose</th></tr>
    <tr><td>Bank Statement and Reconciliation</td><td>Reconcile statements and manage statement processing and reconciliation setup${c('mgr')}</td></tr>
    <tr><td>Bank Statement Reconciliation Assistant</td><td>Review autoreconciliation exceptions, evaluate matching recommendations, reconcile${c('mgr')}</td></tr>
    <tr><td>Bank Balance Transfer Assistant</td><td>Review transfer recommendations and initiate bank account transfers${c('mgr')}</td></tr>
    <tr><td>Cash Positioning and Forecasting Management</td><td>Manage cash positioning and forecasting, including cash flow analysis${c('mgr')}</td></tr>
    <tr><td>Cash Position Inquiry Assistant</td><td>View and analyze cash position data, shortfalls and surpluses${c('mgr')}</td></tr>
    <tr><td>Cash Management Administration</td><td>System parameters, lookups, profile options, flexfields${c('mgr')}</td></tr>
    <tr><td>Cash Position Administration</td><td>Cash position setups, including Predictive Cash Forecasting data${c('mgr')}</td></tr>
    <tr><td>Import Bank Statement; Upload data for Bank Statement Import; Download data for Cash Management Export</td><td>Statement import and data export${c('mgr')}</td></tr>
    <tr><td>Payments Disbursement Administration</td><td>Disbursement setups${c('mgr')}</td></tr></table>
    <p>Bank account security${c('acct')}: Secure Bank Account by Users and Roles defaults to No. Changing it needs CE_MANAGE_BANK_ACCOUNT_SECURITY_PRIV. Legal Entity-Based Data Access for Bank Account Setup is opt-in and is granted on Manage Data Access for Users (role Cash Manager, security context legal entity).</p>`,
  example: `<p>Vision Group gives its India treasury analyst Cash Manager with legal entity data access for Vision India Pvt Ltd only, so they can't edit Vision US or Vision Gulf accounts${c('acct')}.</p>`,
  gotchas: `<ul><li>Cash Manager also inherits Subledger Accounting Manager and Subledger Accounting Reporting through its cash positioning and reconciliation duties${c('mgr')}.</li></ul>`,
  takeaways: `<ul><li>Cash Manager covers statements, reconciliation, transfers and cash position.</li><li>Restrict account setup by legal entity where needed.</li></ul>`,
}));
})();
