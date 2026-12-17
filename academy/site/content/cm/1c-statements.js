// Section 1C (bank statements and external transactions): cm-1c-1 to cm-1c-4.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const U = t => S('faofc', t);
const SRC = {
  ebs: U('How You Process Electronic Bank Statements'),
  trb: U('Overview of Bank Statement Processing and Troubleshooting'),
  imp: U('How Bank Statements Import Data is Processed'),
  ext: U('Overview of External Cash Transactions'),
  eimp: U('How External Transactions Import Data is Processed'),
};

FFA.topics['cm-1c-1'] = T(['ebs'], c => ({
  learn: `<ul><li>Which statement formats Cash Management reads.</li><li>The retrieve, load and import phases.</li><li>Automatic import compared with manual import, and how prior-day and intraday statements are validated.</li></ul>`,
  concept: `<p>The electronic [[Bank statement|bank statement]] process brings bank files into Cash Management${c('ebs')}. Supported formats are BAI2, SWIFT MT940, EDIFACT FINSTA and ISO 20022 CAMT052 V1 and CAMT053 V1–V3. The file extensions accepted are .txt, .dat, .csv, .xml and .ack${c('ebs')}.</p>
    <p>The process runs in three phases${c('ebs')}:
    <ol><li><b>Retrieve</b>: gets the file or stream from a remote or local source and stores it in the database.</li>
    <li><b>Load</b>: fills the bank statement interface (staging) tables.</li>
    <li><b>Import</b>: validates the staged data and creates the bank statements. Parsing rules run in this phase.</li></ol></p>`,
  process: `<p><b>Prerequisites</b>${c('ebs')}:
    <ul><li>In Cash Management: bank account, balance codes (lookup CE_INTERNAL_BALANCE_CODES), transaction codes, and parsing rules (optional, but used in reconciliation).</li>
    <li>In Payments: a code map group that maps the file's balance and transaction codes to internal codes and is assigned to a format, plus the format itself. SWIFT940 needs no balance code mapping because it's position-based.</li></ul></p>
    <p><b>Automatic import</b>${c('ebs')}:
    <ol><li>Set up a payment system that represents the bank.</li>
    <li>Set up a transmission configuration with the bank's connection details. The supported protocols are SFTP_GET (user name and password, or SSH key) and HTTPS GET (no dynamic tokens).</li>
    <li>Schedule the <b>Process Electronic Bank Statement</b> request. It connects to the bank, retrieves the file and loads it.</li></ol></p>
    <p><b>Manual import</b>${c('ebs')}:
    <ol><li>Zip the bank file.</li>
    <li>Use File Import and Export to put it in the account fin/cashManagement/import.</li>
    <li>Run <b>Load and Import Bank Statement</b> with the parameters Format, Data File and Intraday (Cumulative or Incremental). Optionally set Submit Autoreconciliation, which isn't available for intraday.</li>
    <li>Check for errors on the Bank Statements and Reconciliation Overview page, then review the statement on Manage Bank Statements.</li></ol></p>`,
  config: `<table><tr><th>Parameter (Load and Import Bank Statement)</th><th>Meaning</th></tr>
    <tr><td>Format</td><td>Statement file format, for example BAI2${c('ebs')}</td></tr>
    <tr><td>Data File</td><td>The .zip in fin$/cashManagement$/import$${c('ebs')}</td></tr>
    <tr><td>Intraday</td><td>Select for intraday statements: Cumulative or Incremental${c('ebs')}</td></tr>
    <tr><td>Submit Autoreconciliation</td><td>Runs automatic reconciliation after a successful import. Not available with Intraday${c('ebs')}</td></tr></table>`,
  flow: [
    ['Retrieve', 'File fetched from the bank (SFTP_GET or HTTPS GET) or picked up from UCM.'],
    ['Load', 'Interface (staging) tables populated.'],
    ['Import', 'Functional validations and parsing rules; statements created.'],
    ['Review', 'Errors on the Overview page; statements on Manage Bank Statements.'],
  ],
  example: `<p>Vision US receives a BAI2 prior-day file every morning over SFTP. Treasury schedules Process Electronic Bank Statement before the start of business. Vision Gulf's bank can't use SFTP yet, so its team zips the MT940 file, uploads it to fin/cashManagement/import and runs Load and Import Bank Statement with Submit Autoreconciliation selected${c('ebs')}.</p>`,
  usecases: `<ul><li>Daily prior-day statements for reconciliation.</li><li>Intraday statements for same-day cash visibility.</li></ul>`,
  gotchas: `<ul><li>Statement ID must be unique within a bank account within a calendar year, for both prior-day and intraday statements${c('ebs')}.</li>
    <li>Several prior-day statements are allowed in a date range. Only one intraday statement is allowed per day${c('ebs')}.</li>
    <li>A cumulative intraday statement replaces the existing intraday statement. An incremental one is appended to an imported intraday statement. If a <i>manual</i> intraday statement exists in the same date range, the import ends in Import Error${c('ebs')}.</li>
    <li>After an import error, fix it and rerun only the import phase. After a load error, purge the error data and resubmit${c('ebs')}.</li></ul>`,
  takeaways: `<ul><li>Retrieve → load → import.</li><li>Codes in the file are mapped through Payments code map groups.</li><li>Prefer automatic retrieval through a transmission configuration.</li></ul>`,
}));

FFA.topics['cm-1c-2'] = T(['trb', 'imp'], c => ({
  learn: `<ul><li>What Load Error, Import Error and Import Warning mean.</li><li>How Retry behaves.</li><li>How to load a non-standard statement with the spreadsheet template.</li></ul>`,
  concept: `<p>When statement processing hits a problem, the results show in the Processing Errors and Warnings region of the Bank Statements and Reconciliation work area${c('trb')}.</p>
    <table><tr><th>Status</th><th>Level</th><th>Meaning</th></tr>
    <tr><td>Load Error</td><td>File</td><td>The data couldn't be fetched or parsed into the interface tables, usually because it isn't compliant with its standard${c('trb')}.</td></tr>
    <tr><td>Import Error</td><td>Statement and file</td><td>The data loaded but failed functional validation, for example a duplicate statement or a transaction code that isn't set up. At file level it means at least one statement failed${c('trb')}.</td></tr>
    <tr><td>Import Warning</td><td>Statement</td><td>Imported, with harmless validation failures${c('trb')}.</td></tr></table>`,
  process: `<p><b>Retry</b> restarts the program from where it failed${c('trb')}:
    <ul><li>Load error with no hyperlink on the File ID (fetch failed): all submission parameters appear, and the program starts again from the fetch phase.</li>
    <li>Load error with a hyperlink on the File ID (already fetched): only Format is shown, and the program restarts from load.</li>
    <li>Import error: the program reruns the import phase for the file or the statement.</li></ul></p>
    <p><b>Spreadsheet import for non-standard formats</b>${c('imp')}:
    <ol><li>Get the Create Bank Statements in Spreadsheet template from the File-Based Data Import guide (Import Bank Statements).</li>
    <li>Fill it in and click <b>Generate CSV File</b>. This produces a .zip with six CSV files.</li>
    <li>Upload the .zip to fin$/cashManagement$/import$ through Tools &gt; File Import and Export.</li>
    <li>Run <b>Load Interface File for Import</b> with Import Process <b>Import Bank Statements from a Spreadsheet</b>.</li>
    <li>Review the statements on Manage Bank Statements. The entry type is spreadsheet. Then reconcile.</li></ol></p>`,
  config: `<table><tr><th>Template rule</th><th>Detail</th></tr>
    <tr><td>Columns</td><td>Don't reorder or delete them. You can hide unused ones${c('imp')}</td></tr>
    <tr><td>Dates</td><td>MM/DD/YYYY${c('imp')}</td></tr>
    <tr><td>Amounts</td><td>No thousands separator. Period as the decimal point. Positive values, with the Debit or Credit indicator giving the sign${c('imp')}</td></tr>
    <tr><td>Balance Code</td><td>From CE_INTERNAL_BALANCE_CODES: CLAV, CLBD, OPAV, OPBD${c('imp')}</td></tr>
    <tr><td>Transaction Type</td><td>Meaning from CE_TRX_TYPE, for example ACH, BKA, BKF, CHK, EFT, INT, LBX, MSC, ZBA${c('imp')}</td></tr>
    <tr><td>Transaction Code</td><td>A code from Manage Bank Statement Transaction Codes${c('imp')}</td></tr></table>`,
  example: `<p>Vision India's bank sends a corrected file that also repeats two statements that already imported. Treasury processes it anyway. The duplicates are marked Import Error, and the corrected statement imports${c('trb')}.</p>`,
  gotchas: `<ul><li>Once a file is fetched, Retry doesn't fetch it again from its source. To process an edited file, purge the fetched file and resubmit${c('trb')}.</li>
    <li>A new code map group does nothing until you assign it to the format in Payments${c('trb')}.</li>
    <li>A missing transaction code causes an Import Error. A missing balance code doesn't: the balance imports with an empty description${c('trb')}.</li>
    <li>In the spreadsheet import, an error after a successful load fails the whole import. Purge the load from the dashboard, fix the spreadsheet and start again${c('imp')}.</li></ul>`,
  reports: `<p>The Cash Management Bank Statement Report is covered in 1G.</p>`,
  takeaways: `<ul><li>Load errors concern the file. Import errors concern validation.</li><li>Reprocessing a file is safe because duplicates are detected.</li></ul>`,
}));

FFA.topics['cm-1c-3'] = T(['ext'], c => ({
  learn: `<ul><li>What an external cash transaction is and where it comes from.</li><li>Which account receives reconciliation differences.</li></ul>`,
  concept: `<p>External cash transactions are cash activity that isn't recorded anywhere else in the applications${c('ext')}. Their sources${c('ext')}:
    <ul><li>Manual entry</li><li>Import (1C.4)</li>
    <li>Balancing transactions created during reconciliation for differences caused by bank fees, conversion rates or other charges</li>
    <li>Bank statement: the transaction creation program makes them from unreconciled lines, such as charges and interest (2D)</li>
    <li>Bank account transfer, ad hoc payment (1E) and reversal reconciliation</li></ul></p>`,
  accounting: `<ul><li>For 1-1 reconciliation of payments and receipts, the difference can be split automatically into exchange gain or loss and bank charges, using the accounts on the bank account's business unit access${c('ext')}.</li>
    <li>For 1-M, M-1 and M-M matching, and for payroll, external transactions or journals, the reconciliation differences account from the bank account setup is used${c('ext')}.</li>
    <li>For foreign currency accounts, the accounting conversion rate type from the bank account setup sets the default rate type and rate${c('ext')}.</li></ul>`,
  example: `<p>Vision Gulf's USD account at a Dubai bank shows a USD 25 wire fee. No subledger records it, so treasury creates an external transaction. The rate type defaults from the bank account's accounting conversion rate type${c('ext')}.</p>`,
  gotchas: `<ul><li>To override the conversion rate when you create an external transaction, enable the opt-in feature <b>Assign User Exchange Rate for Cash External Transactions</b>${c('ext')}.</li></ul>`,
  takeaways: `<ul><li>External transactions cover cash with no other source.</li><li>The difference accounts depend on the matching type.</li></ul>`,
}));

FFA.topics['cm-1c-4'] = T(['eimp'], c => ({
  learn: `<ul><li>Importing external transactions in volume.</li><li>Fixing rows that fail.</li></ul>`,
  concept: `<p>The Cash Management External Transactions import creates transactions from external applications and for high-volume entries${c('eimp')}. The template has an Instructions and CSV Generation tab and a CE_EXTERNAL_TRANSACTIONS tab with fields such as bank account, amount, date, transaction type, reference, business unit, cash account and offset account${c('eimp')}.</p>`,
  process: `<ol><li>Fill in the template, or paste in data extracted with the same columns${c('eimp')}.</li>
    <li>Click <b>Generate CSV File</b>, then upload the .zip to fin$/cashManagement$/import$${c('eimp')}.</li>
    <li>Run <b>Load Interface File for Import</b> with Import Process <b>Import External Transactions</b>. When the load completes, Import External Transactions runs automatically${c('eimp')}.</li>
    <li>For errors: on the Bank Statement and Reconciliation page, click <b>Correct Import Errors</b>. The Manage External Transactions spreadsheet opens with the failed rows. Correct them, click <b>Upload and Import</b>, then <b>Download</b> to confirm none are left${c('eimp')}.</li></ol>`,
  flow: [
    ['Template', 'CE_EXTERNAL_TRANSACTIONS tab filled in.'],
    ['Load', 'Load Interface File for Import → Import External Transactions.'],
    ['Correct', 'Correct Import Errors spreadsheet → Upload and Import.'],
  ],
  example: `<p>Vision India's treasury platform records 300 interest accruals a month. They're pasted into the template and imported in one run${c('eimp')}.</p>`,
  gotchas: `<ul><li>Don't reorder or delete template columns${c('eimp')}.</li><li>An empty spreadsheet after Download means every row imported${c('eimp')}.</li></ul>`,
  takeaways: `<ul><li>Use the template for volume. Correct failures in the Correct Import Errors spreadsheet.</li></ul>`,
}));
})();
