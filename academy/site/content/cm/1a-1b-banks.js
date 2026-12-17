// Sections 1A (foundations) and 1B (banks, branches and accounts): cm-1a-1 to cm-1b-3.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const U = t => S('faofc', t), I = t => S('fairp', t);
const SRC = {
  dash: U('Overview of the Cash Management Dashboard'),
  model: U('How Bank, Branch, and Account Components Work Together'),
  auto: U('Automatic Reconciliation'),
  pos: U('Overview of Cash Positioning and Forecasting'),
  acct: I('Considerations When You Create Accounts'),
  jp: U('Bulk Maintenance of Banks and Bank Branches in Japan'),
  addr: U('How You Upload Addresses for Existing Banks and Bank Branches'),
  mgr: S('oafrm', 'Cash Manager (Job Role)'),
};

FFA.topics['cm-1a-1'] = T(['dash', 'model', 'auto', 'pos', 'mgr'], c => ({
  learn: `<ul><li>What Cash Management does and where it sits between the subledgers, the bank and GL.</li><li>The main daily jobs: statements, reconciliation, transfers and cash visibility.</li></ul>`,
  concept: `<p>Cash Management keeps all your company's bank accounts in one place and gives business units, functions and users explicit access to them${c('model')}. It brings in [[Bank statement|bank statements]], reconciles statement lines with system transactions from Payables, Receivables, Payroll and GL, and reports your cash position and forecast${c('auto')}${c('pos')}.</p>
    <p>The dashboard has five infotiles${c('dash')}:
    <ul><li><b>Cash Balance</b>: total balance across all accounts.</li>
    <li><b>Unreconciled</b>: month-to-date unreconciled statement amounts against system transactions.</li>
    <li><b>At Risk</b>: accounts below their target balance.</li>
    <li><b>5 Day Forecast</b>: projected balances for the next five days.</li>
    <li><b>Missing Statements</b>: accounts with missing statements.</li></ul></p>`,
  flow: [
    ['Set up', 'Banks, branches and accounts (1B); statement and reconciliation rules (2B–2D).'],
    ['Receive statements', 'Electronic or imported bank statements (1C).'],
    ['Reconcile', 'Automatic, manual or mass reconciliation of statement lines to system transactions (1D).'],
    ['Move cash', 'Bank account transfers and ad hoc payments (1E).'],
    ['See cash', 'Cash position and forecast (1F), reports and Cash to GL reconciliation (1G).'],
  ],
  example: `<p>Each morning Vision Group's treasury team opens the dashboard. Missing Statements shows that Vision Gulf FZE's AED account didn't receive yesterday's statement, and At Risk shows Vision India's payroll account below its target balance${c('dash')}.</p>`,
  security: `<p>The predefined <b>Cash Manager</b> job role covers this work. Its duties and privileges are in the Security Reference (2G)${c('mgr')}.</p>`,
  takeaways: `<ul><li>One bank account model, shared by business units through access grants.</li><li>Statements → reconciliation → cash position is the daily cycle.</li></ul>`,
}));

FFA.topics['cm-1a-2'] = T(['acct', 'model'], c => ({
  learn: `<ul><li>How the course's Vision Group bank accounts are set up, and why.</li></ul>`,
  concept: `<p>The examples in this module use one operating account per company, plus a payroll account for India. Each has its own general ledger cash account, which makes book-to-bank reconciliation easier, as Oracle recommends${c('acct')}.</p>
    <table><tr><th>Company</th><th>Account (illustrative)</th><th>Currency</th><th>Use</th><th>BU access</th></tr>
      <tr><td>Vision India Pvt Ltd (101)</td><td>VIN Operating</td><td>INR</td><td>Payables, Receivables</td><td>Vision India BU</td></tr>
      <tr><td>Vision India Pvt Ltd (101)</td><td>VIN Payroll</td><td>INR</td><td>Payroll (identified by legal entity)${c('model')}</td><td>—</td></tr>
      <tr><td>Vision US Inc (201)</td><td>VUS Operating</td><td>USD</td><td>Payables, Receivables</td><td>Vision US BU</td></tr>
      <tr><td>Vision Gulf FZE (301)</td><td>VGF Operating</td><td>AED</td><td>Payables, Receivables</td><td>Vision Gulf BU</td></tr></table>`,
  gotchas: `<ul><li>You can grant access only to business units that use the same ledger as the legal entity that owns the account${c('acct')}. Vision US's BU can't be given Vision India's INR account.</li>
    <li>Payables and Receivables accounts are identified by business unit, Payroll accounts by legal entity${c('model')}.</li></ul>`,
  takeaways: `<ul><li>One GL cash account per bank account.</li><li>Use + BU access decide where an account can be used.</li></ul>`,
}));

FFA.topics['cm-1b-1'] = T(['model'], c => ({
  learn: `<ul><li>The order of setup: bank, branch, account.</li><li>The matching option and inactivating unused banks.</li></ul>`,
  concept: `<p>In the bank account model you define every bank account once and grant access to several business units, functions and users. This avoids setting up the same account again in each BU${c('model')}.</p>`,
  process: `<ol><li><b>Bank</b>: search for an existing bank, or create one. If an existing party is found for the same bank, the matching option fills in its details${c('model')}.</li>
    <li><b>Branch</b>: create one or more branches for the bank, with or without matching${c('model')}.</li>
    <li><b>Account</b>: select the branch, assign the owner, then complete general information, control, security and access, and business unit assignment${c('model')}.</li></ol>`,
  example: `<p>Vision US adds its operating account at an illustrative bank, "Lakeshore National Bank", Chicago branch. When the treasury analyst creates the branch, a party with the same name already exists, so they use matching rather than creating a duplicate${c('model')}.</p>`,
  gotchas: `<ul><li>For a Payables or Receivables account, add Business Unit Access first${c('model')}.</li>
    <li>If an existing party is found and you don't use matching, a branch with the same party name is created${c('model')}.</li>
    <li>The program <b>Inactivates Banks and Bank Branches</b> inactivates banks and branches with no active internal or external accounts${c('model')}.</li></ul>`,
  takeaways: `<ul><li>Bank → branch → account.</li><li>Use matching to avoid duplicate parties.</li></ul>`,
}));

FFA.topics['cm-1b-2'] = T(['acct', 'model'], c => ({
  learn: `<ul><li>Account use, business unit access and user/role security.</li><li>Legal entity-based data access.</li><li>GL cash account segments for reconciliation.</li></ul>`,
  config: `<table><tr><th>Area</th><th>What to set</th></tr>
      <tr><td>Account Use</td><td>Payables, Receivables, Payroll: one or more${c('acct')}</td></tr>
      <tr><td>Business Unit Access</td><td>Needed for Payables and Receivables; only BUs on the same ledger as the owning legal entity${c('acct')}</td></tr>
      <tr><td>Secure bank account by users and roles</td><td>Default No. If Yes, users must be named or have a role assigned to the account${c('acct')}</td></tr>
      <tr><td>GL cash account</td><td>A unique cash account per bank account${c('acct')}</td></tr>
      <tr><td>GL Cash Account Segments</td><td>Reconcile journal lines on several cash account combinations that share the natural account and the chosen segments${c('acct')}</td></tr></table>`,
  process: `<ol><li>Opt in to <b>Legal Entity-Based Data Access for Bank Account Setup</b> if users should manage only their legal entities' accounts${c('acct')}.</li>
    <li>Manage Data Access for Users: user, role Cash Manager, security context legal entity, and the legal entity name${c('acct')}.</li></ol>`,
  example: `<p>Oracle's segment example: cash account 01-000-1110-0000-000, with Account and Subaccount selected as GL Cash Account Segments. Journal lines on other combinations with natural account 1110 and subaccount 0000 can then be reconciled${c('acct')}. Vision India could use this when its branches post to cash with different cost centres.</p>`,
  gotchas: `<ul><li>Even with user and role security set to No, Payables and Receivables users still need the business unit${c('acct')}.</li>
    <li>Changing User and Role Security needs the Manage Bank Account Security privilege (CE_MANAGE_BANK_ACCOUNT_SECURITY_PRIV). To hide the Security tab, copy the Cash Management Administration duty role without that privilege${c('acct')}.</li>
    <li>Once legal entity-based access is on, it applies in the UI and through REST${c('acct')}.</li></ul>`,
  security: `<p>A custom role that sets up banks, branches and accounts needs the Cash Management Administration duty${c('acct')}.</p>`,
  takeaways: `<ul><li>Use + BU access + optional user security.</li><li>Legal entity-based access is opt-in.</li></ul>`,
}));

FFA.topics['cm-1b-3'] = T(['jp', 'addr'], c => ({
  learn: `<ul><li>Uploading bank and branch addresses with Import Management.</li><li>Maintaining Japanese banks from Zengin files.</li></ul>`,
  process: `<h4>Upload addresses for existing banks or branches</h4><ol><li>On Manage Banks or Manage Bank Branches, show and export the BankPartyNumber or BranchPartyNumber column${c('addr')}.</li>
    <li>Build a CSV with the party number and address (Address 1, city, state, country)${c('addr')}.</li>
    <li>Tools › Import Management › Create Import Activity. Map the party number to OrganizationProfile.PartyNumber and the address fields to Address${c('addr')}.</li>
    <li>Validate, submit, then check the addresses on Manage Banks or Manage Bank Branches${c('addr')}.</li></ol>
    <h4>Japan Zengin bulk maintenance</h4><ol><li>Scheduled Processes › <b>Upload Banks, Branches, and Accounts</b>, File Type <b>Japan Zengin File</b>${c('jp')}.</li>
    <li>Upload the Zengin CSV files as supplied. There's no need to merge them, convert from Shift-JIS or remove sub-branch rows${c('jp')}.</li>
    <li>Review ZenginResults.txt and decide which banks or branches to end date${c('jp')}.</li></ol>`,
  gotchas: `<ul><li>Import Management accepts at most 50,000 records per job. Split bigger files${c('addr')}.</li>
    <li>Zengin: new banks and branches are created and changed names are updated. Banks missing from the files are not end dated automatically. Only branch rows with sequence code 1 are processed${c('jp')}.</li></ul>`,
  takeaways: `<ul><li>Import Management for addresses.</li><li>Zengin upload for Japan, with end dating done by you.</li></ul>`,
}));
})();
