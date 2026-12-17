// Section 1H: Inquiry and reporting (gl-1h-1 to gl-1h-7).
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const SRC = {
  cubeov: S('faigl', 'Overview of Oracle General Ledger Balances Cubes'),
  essb: S('faugl', 'Overview of Oracle Essbase Balances Cubes'),
  rebuild: S('faigl', 'When do I rebuild the GL balances cubes?'),
  refresh: S('faigl', 'How can I refresh balances in the GL balances cubes?'),
  cubesec: S('faigl', 'How can I secure the data in GL balances cubes?'),
  scen: S('faigl', 'Considerations for GL Balance Cube Dimension Values That Are Customer-Specific'),
  inqgl: S('faugl', 'Inquire on GL Balances'),
  inq: S('faugl', 'How You Inquire on Detail Balances'),
  sv: S('faugl', 'Overview of Smart View'),
  svadhoc: S('faugl', 'Creating an Ad Hoc Analysis in Smart View'),
  sol: S('faugl', 'Financial Reporting Solutions'),
  frc: S('faugl', 'Overview of Financial Reporting Center'),
  fws: S('faugl', 'Overview of Financial Reporting Web Studio'),
  rws: S('faugl', 'Overview of Reporting Web Studio'),
  gen: S('faugl', 'How Financial Reporting Reports and Account Groups Are Generated'),
  narr: S('faigl', 'How to Access EPM Narrative Reporting Reports in Financial Reporting Center'),
  basic: S('faugl', 'Define a Basic Financial Report Using the Reporting Web Studio'),
  form: S('faugl', 'Add Formulas to a Financial Reporting Report'),
  pov: S('faugl', 'Set User and Grid Points of View for a Financial Reporting Report'),
  sched: S('faugl', 'Schedule Financial Reporting Reports'),
  pre: S('faugl', 'Oracle General Ledger Predefined Reports'),
  tb: S('faugl', 'General Ledger Trial Balance Report'),
  otbi: S('faugl', 'General Ledger Subject Areas, Folders, and Attributes'),
};

FFA.topics['gl-1h-1'] = T(['cubeov', 'essb', 'rebuild', 'refresh', 'cubesec', 'scen'], c => ({
  learn: `<ul><li>What a GL balances cube is and when one is created.</li><li>Its dimensions.</li><li>Refresh vs rebuild.</li></ul>`,
  concept: `
    <p><b>The idea.</b> Reports need totals at every level: company, region, all companies; month, quarter, year. Calculating these on the fly from millions of lines is slow, so GL stores them preaggregated in an Oracle Essbase multidimensional database: the [[GL balances cube]]${c('cubeov')}.</p>
    <ul><li>Created by the accounting configuration process when a ledger uses a <b>new unique combination of chart of accounts and calendar</b>; named after the chart of accounts${c('cubeov')}.</li>
      <li>Updated automatically by posting, open period and translation${c('cubeov')}.</li>
      <li>Average balances are in a separate cube${c('cubeov')}.</li>
      <li>Shown as the application or database connection in Financial Reports, Smart View and Calculation Manager${c('cubeov')}.</li></ul>`,
  config: `<table><tr><th>Dimension</th><th>Holds</th></tr>
    <tr><td>Accounting Period</td><td>Years, quarters, periods from the calendar${c('essb')}</td></tr>
    <tr><td>Ledger or Ledger Set</td><td>Ledgers sharing the cube${c('essb')}</td></tr>
    <tr><td>One dimension per segment</td><td>Values and published account hierarchies${c('essb')}</td></tr>
    <tr><td>Scenario</td><td>Actual, budgets from the [[Accounting Scenario]] value set${c('scen')}</td></tr>
    <tr><td>Balance Amount</td><td>Beginning balance, period activity, ending balance (Dr, Cr, Net)${c('essb')}</td></tr>
    <tr><td>Amount Type</td><td>Base, PTD, QTD, YTD${c('essb')}</td></tr>
    <tr><td>Currency / Currency Type</td><td>ISO currency; Total, Entered, Converted From${c('essb')}</td></tr></table>`,
  process: `<ul><li><b>Refresh balances</b>: General Ledger Transfer Balances to Essbase (Ledger or Ledger Set, Starting Period)${c('refresh')}.</li><li><b>Rebuild</b>: Create Cubes (Chart of Accounts, Accounting Calendar, Starting Period). Rebuilds standard and average cubes; work with Oracle Support first and prefer on-demand member and balance refresh processes${c('rebuild')}.</li></ul>`,
  example: `<p>Vision India and Vision US share one cube only if they share both chart of accounts and calendar. With an April–March calendar in India and January–December in the US, the group gets two cubes even on a common chart.</p>`,
  gotchas: `<ul><li>Only hierarchies published with Publish Account Hierarchies appear in the cube (2C)${c('essb')}.</li><li>Segment security hides data for secured values but doesn't stop users picking those values in a report POV${c('cubesec')}.</li></ul>`,
  security: `<p>Data access sets and segment value security secure cube data${c('cubesec')}.</p>`,
  takeaways: `<ul><li>One cube per chart of accounts + calendar.</li><li>Posting updates it in real time.</li><li>Refresh before thinking of a rebuild.</li></ul>`,
}));

FFA.topics['gl-1h-2'] = T(['inqgl', 'inq', 'frc'], c => ({
  learn: `<ul><li>Account Monitor and Account Inspector.</li><li>Inquire on Detail Balances.</li><li>Drilling to journals and transactions.</li></ul>`,
  concept: `<p>Balances are preaggregated at every hierarchy level and updated on posting${c('inqgl')}. Two online tools:</p>
    <ul><li><b>Account Monitor / Account Inspector</b> (Financial Reporting Center): watch key accounts in an [[Account group|account group]], then expand any dimension and drill down${c('inqgl')}${c('frc')}.</li>
      <li><b>Inquire on Detail Balances</b> (Period Close or General Accounting Dashboard): search detail balances by period and account, drill to journal lines then the journal or subledger transaction${c('inq')}.</li></ul>`,
  process: `<ol><li>Financial Reporting Center → select an account in Account Monitor → <b>Inquire and Analyze Balances</b>.</li><li>Set segment values (e.g. All Cost Center Values), period, Refresh.</li><li>Expand Cost Center to see the breakdown; change the period to compare${c('inqgl')}.</li></ol>`,
  example: `<p>Vision Gulf's controller sees the travel account group turn red on Account Monitor, opens Account Inspector, expands Cost Center and finds one department doubled its spend, then drills to the journal lines.</p>`,
  gotchas: `<ul><li>The drill link appears only when every segment and the row/column/page level is at detail level${c('inqgl')}.</li><li>Inquire on Detail Balances searches by period only, not years or quarters${c('inq')}.</li></ul>`,
  security: `<p>Your data access sets decide which ledgers and ledger sets you can search${c('inq')}.</p>`,
  takeaways: `<ul><li>Account Inspector for analysis; Detail Balances for search and drill.</li><li>Drill needs detail-level values.</li></ul>`,
}));

FFA.topics['gl-1h-3'] = T(['sv', 'svadhoc', 'frc'], c => ({
  learn: `<ul><li>What Smart View does for GL users.</li><li>Connecting to the cube and running an ad hoc query.</li><li>Sharing queries.</li></ul>`,
  concept: `<p>[[Smart View]] brings real-time GL balances into Excel, Word and PowerPoint. In Excel you can pivot, drill from parent to child and from child to detail balances, journal lines and subledger transactions, compare actual, budget and forecast, and apply date-effective hierarchies${c('sv')}.</p>`,
  process: `<ol><li>Financial Reporting Center → Open Workspace for Financial Reports; copy the URL without /index.jsp.</li><li>Excel → Smart View → Options → Advanced → Shared Connections URL = that URL + /workspace/SmartViewProviders.</li><li>Panel → Shared Connections → sign in → Oracle@Essbase → choose your cube → db → Connect → Ad Hoc Analysis.</li><li>Set the POV (Scenario, Balance Amount, Amount Type, Currency…), pick members, Refresh; use Zoom In, Keep Only, Cascade${c('svadhoc')}.</li></ol>`,
  example: `<p>Vision US's FP&A analyst keeps a Smart View sheet with Actual and Budget FY27 by cost centre for Mar-27. Each morning she refreshes it; posted journals from yesterday are already in.</p>`,
  usecases: `<ul><li>Budget vs actual and forecast comparisons${c('sv')}.</li><li>Reorganisation analysis with date-effective hierarchies${c('sv')}.</li></ul>`,
  gotchas: `<ul><li>Turn on row suppression; columns can't be suppressed${c('sv')}.</li><li>The Financial Reporting Center only stores Smart View files for upload and download${c('frc')}.</li></ul>`,
  takeaways: `<ul><li>Smart View = live cube in Excel.</li><li>Connect through the workspace SmartViewProviders URL.</li></ul>`,
}));

FFA.topics['gl-1h-4'] = T(['sol', 'frc', 'fws', 'rws', 'gen', 'narr'], c => ({
  learn: `<ul><li>The reporting tools and which need each serves.</li><li>The seven report types in Financial Reporting Center.</li><li>Sample reports and Narrative Reporting access.</li></ul>`,
  concept: `<table><tr><th>Need</th><th>Tool</th></tr>
    <tr><td>Boardroom financial statements with drill-down</td><td>Financial Reporting Web Studio reports, viewed in Financial Reporting Center${c('sol')}</td></tr>
    <tr><td>Exception monitoring of key accounts</td><td>Account groups and Sunburst${c('sol')}</td></tr>
    <tr><td>Spreadsheet analysis</td><td>Smart View${c('sol')}</td></tr>
    <tr><td>High-volume fixed-format output</td><td>Oracle Analytics Publisher (scheduled)${c('sol')}</td></tr>
    <tr><td>Real-time transactional analysis, dashboards</td><td>OTBI analyses and dashboards${c('sol')}</td></tr>
    <tr><td>Mobile</td><td>BI Mobile Apps${c('sol')}</td></tr></table>
    <p>The <b>[[Financial Reporting Center]]</b> is the main place to run all seven types, with favourites and tags, on desktop or mobile${c('frc')}.</p>`,
  process: `<ul><li><b>Web Studio</b>: from Financial Reporting Center → Open Workspace for Financial Reports → Tools → Launch Financial Reporting Web Studio${c('rws')}.</li><li><b>Sample reports</b>: run <b>Generate Financial Reports and Account Groups</b> with chart of accounts, calendar, Top Revenue, Top Operating Expenses and optional Top Cost of Sales accounts. It creates Income Statement, Consolidated Income Statement, Rolling Quarterly and Monthly Income Statements, Trial Balances by Ledger and Entered Currency, plus Revenues, Expenses and Close Monitor Summary Income Statement account groups${c('gen')}.</li><li><b>Narrative Reporting</b>: an administrator adds EPM as a third-party application in Manage Integration of Additional Applications (URL with context root epm/rest/v1, policy oracle/wss_http_token_over_ssl_client_policy)${c('narr')}.</li></ul>`,
  example: `<p>Vision India runs the generate process right after go-live, edits the Income Statement in Web Studio to add the INR logo and segment pages, and saves it in Shared > Custom > Financials.</p>`,
  gotchas: `<ul><li>Financial Reports are read only from Shared > Custom > Financials and My Folders${c('frc')}.</li><li>Sample reports are generated for primary ledgers only; resubmitting doesn't recreate reports unless originals were renamed or deleted, but account groups are created again each time${c('gen')}.</li><li>Each dimension sits in one place only: row, column, page or POV${c('fws')}.</li></ul>`,
  takeaways: `<ul><li>Pick the tool by need.</li><li>Financial Reporting Center is the front door.</li><li>Generate sample reports to start fast.</li></ul>`,
}));

FFA.topics['gl-1h-5'] = T(['basic', 'form', 'pov', 'sched', 'fws'], c => ({
  learn: `<ul><li>The steps to build a basic income statement.</li><li>Formulas and points of view.</li><li>Scheduling reports.</li></ul>`,
  process: `<ol>
    <li>Open Web Studio → File → New → Report → Grid; draw the grid${c('basic')}.</li>
    <li>Pick the data source (the cube for your chart of accounts and calendar)${c('basic')}.</li>
    <li>Dimension Layout: Accounting Period on Columns, Account on Rows, Company on Page${c('basic')}.</li>
    <li>Select members for revenue and expense parents; insert text rows for spacing${c('basic')}.</li>
    <li>Add formula rows/columns (e.g. net income, variance)${c('form')}.</li>
    <li>Set user and grid points of view for the remaining dimensions${c('pov')}.</li>
    <li>Schedule batches of reports for delivery${c('sched')}.</li></ol>`,
  config: `<p>Best practice: turn on suppression at the database connection level and for the whole grid, then switch it off for rows or columns that must always show${c('basic')}.</p>`,
  example: `<p>Vision US builds a monthly P&L: columns Mar-27 Actual, Mar-27 Budget, Variance (formula); rows revenue and expense parents; page = Company so each company prints separately.</p>`,
  usecases: `<ul><li>Board packs, balance sheets, cash flow layouts${c('basic')}.</li><li>Reusable objects across reports${c('fws')}.</li></ul>`,
  takeaways: `<ul><li>Grid + layout + members + formulas + POV.</li><li>Suppress empty rows.</li></ul>`,
}));

FFA.topics['gl-1h-6'] = T(['pre', 'tb'], c => ({
  learn: `<ul><li>The predefined GL reports by area.</li><li>How to run them.</li></ul>`,
  concept: `<table><tr><th>Area</th><th>Reports</th></tr>
    <tr><td>Account analysis</td><td>Account Analysis, General Ledger Account Details, Account Analysis for Contra Account, Average Balance Audit Account Analysis${c('pre')}</td></tr>
    <tr><td>Journals</td><td>Journals Report, General Journals, Journals Batch Summary, Journals Details (unposted), Journals Day Book, Reconciled/Unreconciled Transactions, Journal and Transaction Details${c('pre')}</td></tr>
    <tr><td>Trial balance</td><td>Trial Balance Report, Trial Balance - Average Balances${c('pre')}${c('tb')}</td></tr>
    <tr><td>Reconciliation</td><td>Cash to GL, Payables to Ledger, Receivables to Ledger${c('pre')}</td></tr>
    <tr><td>Chart of accounts</td><td>Balancing Segment Value Assignments, Chart of Accounts Mapping Rules${c('pre')}</td></tr></table>`,
  process: `<p>Scheduled Processes → Schedule New Process → search the report → parameters → Submit. Some can also be opened in Reports and Analytics / BI Catalog${c('pre')}.</p>`,
  example: `<p>At month-end Vision India runs Trial Balance Report by balancing segment, then Journals Day Book for the statutory day book required locally.</p>`,
  gotchas: `<ul><li>Journals Batch Summary doesn't report budget or encumbrance balances${c('pre')}.</li><li>With Summarize options in SLA, Day Book can't show subledger document numbers${c('pre')}.</li><li>Run Balancing Segment Value Assignments: overlapping assignments aren't checked online${c('pre')}.</li><li>Journal and Transaction Details runs only from Oracle Analytics Publisher${c('pre')}.</li></ul>`,
  takeaways: `<ul><li>Most GL reports run from Scheduled Processes.</li><li>Use reconciliation reports at close.</li></ul>`,
}));

FFA.topics['gl-1h-7'] = T(['otbi', 'sol'], c => ({
  learn: `<ul><li>What OTBI is.</li><li>The six GL subject areas.</li><li>Folders and attributes.</li></ul>`,
  concept: `<p>OTBI analyses query transactional tables in real time through <b>[[Subject area|subject areas]]</b>${c('sol')}. GL has six${c('otbi')}:</p>
    <ul><li>General Ledger - Average Daily Balances Real Time</li><li>General Ledger - Balances Real Time</li><li>General Ledger - Journals Real Time</li><li>General Ledger - Period Status Real Time</li><li>General Ledger - Transactional Average Daily Balances Real Time</li><li>General Ledger - Transactional Balances Real Time</li></ul>
    <p>Each has one fact folder (measures such as Accounted Debit) and dimension folders (attributes such as journal name, period)${c('otbi')}.</p>`,
  example: `<p>Vision Gulf builds an OTBI analysis on Journals Real Time listing unposted manual journals by preparer for the close checklist.</p>`,
  usecases: `<ul><li>Balances with drill to journals: combine Transactional Balances Real Time and Journals Real Time${c('otbi')}.</li><li>Period status across ledgers (Period Status Real Time)${c('otbi')}.</li></ul>`,
  gotchas: `<ul><li>Avoid analyses that cross other subject areas: slow and hard to maintain${c('otbi')}.</li><li>Need pixel-perfect output? Use Analytics Publisher instead${c('sol')}.</li></ul>`,
  takeaways: `<ul><li>OTBI = real-time transactional analysis.</li><li>Six GL subject areas; pick one per analysis.</li></ul>`,
}));
})();
