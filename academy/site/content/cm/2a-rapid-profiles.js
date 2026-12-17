// Section 2A (rapid implementation and profile options): cm-2a-1, cm-2a-2.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const I = t => S('fairp', t);
const SRC = {
  rapid: I('Overview of Cash Management Rapid Implementation'),
  prof: I('Cash Management Profile Options'),
};

FFA.topics['cm-2a-1'] = T(['rapid'], c => ({
  learn: `<ul><li>Loading banks, branches and accounts with the rapid implementation spreadsheet.</li></ul>`,
  concept: `<p>Rapid implementation uses an Excel template to create banks, bank branches and bank accounts in bulk${c('rapid')}. The tasks are in the <b>Define Financials Configuration for Rapid Implementation</b> task list of an implementation project${c('rapid')}.</p>`,
  process: `<ol><li><b>Create Banks, Branches, and Accounts in Spreadsheet</b>: download the template and enter the data${c('rapid')}.</li>
    <li>Click <b>Generate Banks, Branches, and Accounts File</b> and save the XML${c('rapid')}.</li>
    <li><b>Upload Banks, Branches, and Accounts</b>: launches the upload process with that file. Check Process Monitor, then review what was created${c('rapid')}.</li></ol>`,
  config: `<table><tr><th>Object</th><th>Data needed</th></tr>
    <tr><td>Bank</td><td>Country, name, number${c('rapid')}</td></tr>
    <tr><td>Branch</td><td>Name, number, BIC code, alternate name${c('rapid')}</td></tr>
    <tr><td>Account</td><td>Name, number, currency, legal entity, type, IBAN${c('rapid')}</td></tr></table>`,
  example: `<p>Vision Group loads its four accounts (1A.2) in one spreadsheet. For VUS Operating the cash account is entered as a full combination such as 01-000-1110-0000-000${c('rapid')}.</p>`,
  gotchas: `<ul><li>Each account's legal entity must be associated with a primary ledger${c('rapid')}.</li>
    <li>Decide each account's use (Payables, Receivables or both) and its Cash and Cash Clearing accounts before loading${c('rapid')}.</li></ul>`,
  takeaways: `<ul><li>Spreadsheet → XML → Upload Banks, Branches, and Accounts.</li></ul>`,
}));

FFA.topics['cm-2a-2'] = T(['prof'], c => ({
  learn: `<ul><li>The four Cash Management profile options and their defaults.</li></ul>`,
  config: `<table><tr><th>Profile option</th><th>Display name</th><th>Applies to</th><th>Default</th><th>Effect</th></tr>
    <tr><td>CE_DISABLE_BANK_VAL</td><td>Disable Country Specific Bank Validations</td><td>Internal and external bank accounts</td><td>No (site)</td><td>Yes switches off country checks on bank code, branch number, account number, check digit and IBAN. Uniqueness checks and the required account number still apply${c('prof')}</td></tr>
    <tr><td>CE_GL_RECON_ENABLED</td><td>Journal Reconciliation Enabled</td><td>Bank reconciliation</td><td>Yes (site)</td><td>Allows manual and automatic reconciliation of statement lines to GL manual journal entries. No removes the journal source from matching rules, the Manual Reconciliation page and the processes${c('prof')}</td></tr>
    <tr><td>CE_MASK_INTERNAL_BANK_ACCT_NUM</td><td>Mask Internal Bank Account Numbers</td><td>Internal bank accounts</td><td>No Masking (site)</td><td>Display first four or last four digits, for example XXXX8012${c('prof')}</td></tr>
    <tr><td>CE_USE_EXISTING_BANK_BRANCH</td><td>Use Existing Banks and Branches</td><td>Employee and payee bank accounts</td><td>No</td><td>Yes lists existing banks and branches when employee or ad hoc payee accounts are created. No means free-text entry, which creates a new bank and branch${c('prof')}</td></tr></table>`,
  concept: `<p>Internal bank accounts are set up in Cash Management: disbursement accounts for Payables, remit-to accounts for Receivables. External bank accounts belong to suppliers, customers, ad hoc payees and employees${c('prof')}.</p>`,
  example: `<p>Vision US masks internal account numbers to the last four digits for all users. Vision India sets Use Existing Banks and Branches to Yes, so employees pick their bank from a list instead of creating duplicates${c('prof')}.</p>`,
  gotchas: `<ul><li>Journal Reconciliation Enabled can be set to No only if no journal entries have been reconciled${c('prof')}.</li>
    <li>With Use Existing Banks and Branches at No, a blank bank name becomes CE_EMP_UNSPECIFIED_BANK and a blank branch becomes CE_EMP_UNSPECIFIED_BRANCH${c('prof')}.</li></ul>`,
  takeaways: `<ul><li>Validation, journal reconciliation, masking and bank pre-load are the four levers.</li></ul>`,
}));
})();
