// Section 1E: GL budgets (gl-1e-1 to gl-1e-3).
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const SRC = {
  ovw: S('faugl', 'Overview of Budget Uploads'),
  flat: S('faugl', 'Import Budget Data from a Flat File'),
  proc: S('faugl', 'How General Ledger Budget Balance Import Data Is Processed'),
  sheet: S('faugl', 'Import Budget Data from a Spreadsheet'),
  corr: S('faugl', 'Correct Budget Import Errors Using a Spreadsheet'),
  zero: S('faugl', 'How You Change Budget Amounts to Zero'),
  inq: S('faugl', 'How You Inquire on Detail Balances'),
  scen: S('faigl', 'Considerations for GL Balance Cube Dimension Values That Are Customer-Specific'),
  dims: S('faigl', 'Dimensions for Standard Balance Cubes'),
  epm: S('faups', 'Loading Budget from EPM to Cloud Financials'),
  load: S('faups', 'Load Budgets'),
  bscen: S('faups', 'Budget Scenario'),
};

FFA.topics['gl-1e-1'] = T(['ovw', 'flat', 'proc', 'sheet', 'corr', 'zero', 'scen'], c => ({
  learn: `<ul><li>Why GL holds budgets and where they are stored.</li><li>The two ways to load: flat file (FBDI) and the Create Budgets spreadsheet.</li><li>How to correct errors, reload and zero out amounts.</li></ul>`,
  concept: `
    <p><b>The accounting idea.</b> A budget is the plan; actuals are what happened. Comparing the two (variance analysis) tells managers where spending or revenue is off track. A GL budget is a reporting figure only: it isn't a journal and doesn't change any account balance.</p>
    <p>In Fusion, budget amounts are loaded only into the [[GL balances cube]] for variance reporting. They are not written to the GL_BALANCES table${c('flat')}. Each budget has a name, such as <i>Budget 2027</i>, held as a value in the [[Accounting Scenario]] value set; that value becomes a member of the cube's Scenario dimension${c('scen')}.</p>
    <p>If you use a third-party budgeting tool or none at all, there are two ways to load${c('ovw')}:</p>
    <table><tr><th>Method</th><th>Best for</th></tr>
      <tr><td><b>Flat file</b>: Import General Ledger Budget Balances FBDI template</td><td>Large exports from another budgeting application${c('ovw')}</td></tr>
      <tr><td><b>Spreadsheet</b>: Create Budgets in Spreadsheet task on the General Accounting Dashboard</td><td>Entering or pasting budgets with lists of values and on-sheet validation${c('sheet')}</td></tr></table>`,
  process: `
    <p><b>Flat file</b>${c('proc')}</p>
    <ol><li>Download the Import General Ledger Budget Balances template from the FBDI guide (General Ledger section) and fill it in.</li>
      <li>Click <b>Generate CSV File</b> on the instructions tab and save the .zip.</li>
      <li>In Scheduled Processes, run <b>Load Interface File for Import</b> with Import Process = <i>Validate and Upload Budgets</i> and your file.</li>
      <li>Run <b>Validate and Upload Budgets</b> with the Run Name.</li>
      <li>If it ends in error or warning, read the log and output, then use <b>Correct Budget Import Errors</b> on the General Accounting Dashboard, fix rows and resubmit.</li></ol>
    <p><b>Spreadsheet</b>: open <b>Create Budgets in Spreadsheet</b>, enter rows, upload. The Row Status column shows success or error for each row; correct errors in the same spreadsheet${c('sheet')}.</p>`,
  accounting: `<p>No journal, no posting and no balance change. Budget amounts sit beside actuals in the cube under their own Scenario member, so reports can show Actual, Budget and the difference${c('flat')}${c('scen')}.</p>`,
  config: `
    <p>Required columns in the flat file (GL_BUDGET_INTERFACE)${c('flat')}:</p>
    <table><tr><th>Column</th><th>What to enter</th><th>Rule</th></tr>
      <tr><td>RUN_NAME</td><td>A name for this data set</td><td>Also used to find error rows in the correction sheet${c('corr')}</td></tr>
      <tr><td>STATUS</td><td>NEW</td><td>For new budget data</td></tr>
      <tr><td>LEDGER_ID</td><td>The ledger's ID (Manage Primary Ledgers, hidden column)</td><td>All ledgers in one run must share a chart of accounts</td></tr>
      <tr><td>BUDGET_NAME</td><td>A value from the Accounting Scenario value set</td><td>Define the value first</td></tr>
      <tr><td>PERIOD_NAME</td><td>The period</td><td>Never Opened, Future Enterable or Open periods only</td></tr>
      <tr><td>CURRENCY_CODE</td><td>Budget currency</td><td></td></tr>
      <tr><td>SEGMENT1–SEGMENT30</td><td>Account values</td><td>Valid and enabled</td></tr>
      <tr><td>BUDGET_AMOUNT</td><td>The amount</td><td></td></tr>
      <tr><td>OBJECT_VERSION_NUMBER</td><td>Leave blank in Oracle Cloud</td><td>Populated automatically</td></tr></table>
    <p>Columns such as CHART_OF_ACCOUNTS_ID, CODE_COMBINATION_ID and ERROR_MESSAGE stay blank${c('flat')}.</p>
    <p><b>Before the first load:</b> add the budget name to the Accounting Scenario value set. Best practice is to do this before creating your first ledger; if the cubes already exist, run <b>Create Scenario Dimension Members</b> to add the new member${c('scen')}.</p>`,
  flow: [['Define budget name', 'Accounting Scenario value set'], ['Create Scenario Dimension Members', 'If cubes exist'], ['Prepare data', 'FBDI or spreadsheet'], ['Validate and Upload Budgets'], ['Correct errors', 'Correction worksheet'], ['Report', 'Smart View / Financial Reporting']],
  example: `<p>Vision India's FY2027 opex budget is built in a third-party tool. Finance adds <i>Budget FY27</i> to the Accounting Scenario value set, runs Create Scenario Dimension Members, exports 4,800 rows (12 periods × 400 accounts) to the FBDI template and loads it. Twelve rows fail because a cost centre was disabled; the analyst downloads the correction worksheet for that run name, maps them to the new cost centre and resubmits.</p>`,
  usecases: `<ul><li>Annual budget and quarterly forecasts as separate scenarios (Budget, Forecast)${c('scen')}.</li><li>One load for several ledgers with the same chart of accounts${c('flat')}.</li><li>Entered-currency budgets in the spreadsheet as well as ledger currency${c('sheet')}.</li></ul>`,
  gotchas: `<ul>
    <li>Reloading with the same criteria <b>overwrites</b> amounts; it doesn't add to them${c('ovw')}.</li>
    <li>To remove a budget, export it from Inquire on Detail Balances, set amounts to zero and upload again${c('zero')}.</li>
    <li>Budgets go to detail accounts only, unless budgetary control is set up to allow summary accounts${c('ovw')}.</li>
    <li>Rebuilding the cube keeps only budgets loaded through the GL budget interface. Check with Smart View or Financial Reporting after a rebuild${c('ovw')}.</li>
    <li>Closed periods can't receive budget data${c('flat')}.</li></ul>`,
  reports: `<ul><li>Create Budgets spreadsheet and correction worksheet${c('sheet')}${c('corr')}.</li><li>Validate and Upload Budgets log and output${c('proc')}.</li></ul>`,
  security: `<p>The spreadsheet needs the <b>Budget Entry</b> role, and values are secured by [[Data access set|data access sets]]${c('sheet')}. The correction worksheet uses segment labels based on the data access set${c('corr')}.</p>`,
  takeaways: `<ul><li>GL budgets live in the balances cube, not GL_BALANCES, and never post.</li><li>Define the budget name in Accounting Scenario first.</li><li>Reloads overwrite; zero out to remove.</li></ul>`,
}));

FFA.topics['gl-1e-2'] = T(['inq', 'ovw', 'dims', 'scen'], c => ({
  learn: `<ul><li>How budget sits next to actuals in the cube.</li><li>Where to compare budget and actual.</li><li>What you can and can't drill on.</li></ul>`,
  concept: `<p>The cube's <b>Scenario</b> dimension tells whether a balance is actual or budget; predefined members include Actual, and your budget names are added from the Accounting Scenario value set${c('dims')}${c('scen')}. Any report that picks two Scenario members side by side gives a budget vs actual view.</p>`,
  process: `
    <ol><li><b>Inquire on Detail Balances</b> (Period Close or General Accounting Dashboard): search by period and account, including parent levels of published hierarchies${c('inq')}.</li>
      <li><b>Smart View</b> or <b>Financial Reporting</b>: build the variance report; Oracle recommends these to confirm budget loads${c('ovw')}.</li></ol>`,
  example: `<p>Vision US's controller runs a Smart View grid: rows = expense accounts under parent 6000, columns = Actual, Budget FY27 and a difference formula for Mar-27. Travel is 18% over budget; she drills on the actual to the journal lines to see which trips drove it.</p>`,
  usecases: `<ul><li>Monthly cost-centre variance packs.</li><li>Zeroing a budget: export from detail balances, then reload as zero${c('inq')}.</li></ul>`,
  gotchas: `<ul><li>You can drill to journal lines on actual balances, but drilling on budget data isn't supported${c('inq')}.</li><li>The inquiry searches by accounting period only, not years or quarters${c('inq')}.</li><li>Parent-level searches need the hierarchy published to the cube${c('inq')}.</li></ul>`,
  reports: `<ul><li>Inquire on Detail Balances with Export to Excel and saved searches${c('inq')}.</li><li>Smart View and Financial Reporting (1H)${c('ovw')}.</li></ul>`,
  security: `<p>Ledgers and ledger sets you can query come from your data access set assignments${c('inq')}.</p>`,
  takeaways: `<ul><li>Budget vs actual = two Scenario members in the cube.</li><li>Drill works on actuals only.</li><li>Use Smart View or Financial Reporting for variance reports.</li></ul>`,
}));

FFA.topics['gl-1e-3'] = T(['epm', 'load', 'bscen'], c => ({
  learn: `<ul><li>How budgets built in Oracle EPM Planning reach Fusion.</li><li>GL budgets vs Budgetary Control budgets.</li><li>The budget scenario needed for EPM sync.</li></ul>`,
  concept: `
    <p>Many groups plan in Oracle EPM Planning. The budget can go to two places in Fusion${c('load')}:</p>
    <table><tr><th>Target</th><th>Purpose</th></tr><tr><td>General Ledger</td><td>Analysis and reporting of the enterprise budget, revenue and expense</td></tr><tr><td>Budgetary Control (1F)</td><td>Check spending against the budget (expense budget)</td></tr></table>
    <p>For a GL-only reporting budget, EPM's Data Exchange runs an integration from the Planning application to General Ledger${c('epm')}.</p>`,
  process: `
    <table><tr><th>Budget step</th><th>EPM feature</th><th>How it reaches Fusion</th></tr>
      <tr><td>Original or revised budget</td><td>Planning</td><td>Data Exchange integration to Budgetary Control (online validation) and/or to General Ledger (reporting)${c('epm')}</td></tr>
      <tr><td>Revise budget</td><td>Budget Revisions</td><td>Data Exchange integration to Budgetary Control; Funds Reserve from Manage Revisions updates both Budgetary Control and GL${c('epm')}</td></tr></table>
    <p>If the budget goes to a control budget of source type <i>EPM Financials module</i>, it synchronizes to GL, so a separate GL load can be skipped${c('epm')}${c('load')}.</p>`,
  config: `<table><tr><th>Setup</th><th>Detail</th></tr>
    <tr><td>Budget scenario${c('bscen')}</td><td>For EPM Financials module control budgets, GL receives the budget into a scenario with the <b>same name as the control budget</b>. Create it with <b>Define Budget Scenarios</b> (add the value to Accounting Scenario), then run <b>Create Scenario Dimension Members</b>.</td></tr>
    <tr><td>Control budget source type${c('load')}</td><td>EPM Financials module (syncs to GL) or Hyperion Planning (no sync if loaded from EPM)</td></tr></table>`,
  flow: [['Plan in EPM'], ['Data Exchange', 'To GL and/or Budgetary Control'], ['Budget scenario in GL', 'Same name as control budget'], ['Report budget vs actual']],
  example: `<p>Vision Gulf plans in EPM Planning. Group finance only needs reporting, so a Data Exchange integration pushes the approved budget to the Gulf ledger under <i>Budget FY27</i>. Vision India, which uses budgetary control, loads through an EPM Financials module control budget and gets GL synchronization without a second load.</p>`,
  usecases: `<ul><li>Single planning tool for the group, GL used for variance reporting${c('epm')}.</li><li>Spending control plus reporting from one EPM load${c('load')}.</li></ul>`,
  gotchas: `<ul><li>The EPM-side setup lives in EPM guides (Integrating Oracle ERP Cloud Oracle General Ledger Applications, Integrating Budgetary Control)${c('epm')}.</li><li>Budget account combinations for Budgetary Control can differ from transaction combinations${c('load')}.</li></ul>`,
  takeaways: `<ul><li>EPM budgets reach GL through Data Exchange.</li><li>EPM Financials module control budgets sync to GL into a same-named scenario.</li><li>Create the scenario and its cube member first.</li></ul>`,
}));
})();
