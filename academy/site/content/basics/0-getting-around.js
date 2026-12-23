// Fusion Basics section 0: getting around Fusion (fb-0-1 … fb-0-8). Navigation paths are quoted from the cited 26D pages only.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const C = t => S('oacpr', t), M = t => S('oafsm', t), F = t => S('fafcf', t), G = t => S('faugl', t), Q = t => S('facsf', t);
const SRC = {
  cfg: M('Overview of Configuring Offerings'), optin: M('Opt In To New Features After Update'), fupd: M('Review Feature Updates'), fsmwa: M('Functional Setup Manager Work Areas'),
  signin: C('Sign In and Get Started'), wa: C('Overview of Work Areas'), redwood: C("How's user personalization enabled in Redwood application pages?"), hide: C('How can I show or hide work area icons on my home page?'),
  gad: G('General Accounting Dashboard'), close: G('Overview of Close Monitor'), frc: G('Overview of Financial Reporting Center'), sol: G('Financial Reporting Solutions'),
  fa: M('How You Use Functional Areas to Manage Setup'), scope: M('Set Up an Offering with Scope'), conf: M('Configure Offerings'), find: M("How can I find a task when I don't know which functional area it's related to?"),
  sp: C('What are scheduled processes?'), ps: C('Process Sets'), submit: C('Submit Scheduled Processes and Process Sets'), stat: C('Statuses of Scheduled Processes'), out: C('View Output from Scheduled Processes'),
  di: C('Set Up Desktop Integration for Excel'), dig: C('Guidelines for Using Desktop Integrated Excel Workbooks'), jwb: G('How You Create Journals in Workbooks'),
  edis: F('Overview of External Data Integration Services for Importing Data'), tmpl: F('Use Excel Integration Templates to Generate Data Files'), lif: F('Load Interface File for Import Process'), imp: F('Import Data into Application Tables'),
  otbi: Q('Oracle Transactional Business Intelligence Reporting'),
};
const L = (h, t) => `<a href="#t--${h}">${t}</a>`;

FFA.topics['fb-0-1'] = T(['cfg', 'fsmwa', 'optin', 'fupd'], c => ({
  learn: `<ul><li>What an ERP is, in one paragraph.</li><li>What "26D" means on every page of this course.</li><li>Where new features show up after an update, and why you opt in.</li></ul>`,
  usecases: `<ul><li>Vision India's controller asks whether a new Payables feature is "on" after the latest update.</li><li>A new joiner sees "26D" in a document and wants to know if it applies to them.</li></ul>`,
  concept: `<h3>ERP</h3><p>An ERP (enterprise resource planning) system keeps finance, purchasing, sales and other processes in one application with one set of data, so an invoice entered in Payables lands in the same ledger the controller closes. Oracle Fusion Cloud Financials is the finance part of Oracle's cloud ERP.</p>
    <div class="note">This paragraph is general background, not taken from an Oracle page.</div>
    <h3>Offerings, functional areas and features</h3><p>You switch on what you use. An <b>offering</b> (for example Financials) is enabled first; its core functional areas and features are then enabled automatically, and you opt in to optional ones${c('cfg')}. Some opt-ins can't be reversed once enabled${c('cfg')}.</p>
    <h3>Updates</h3><p>Fusion is updated by Oracle, and each update can add features. They appear in the <b>New Features</b> work area, where you review them and opt in${c('optin')}. Features whose behaviour will change later are listed in <b>Feature Updates</b>${c('fupd')}.</p>
    <p>Updates are named by year and letter: this course follows <b>26D</b>. ⚠ Unverified — field knowledge: Oracle ships four updates a year, A to D.</p>`,
  process: `<ol><li>Navigator › My Enterprise › New Features${c('optin')}.</li><li>New Features tab: features from the last update. Available Features tab: everything available from earlier updates too${c('optin')}.</li><li>Read Learn More, then opt in where it fits your business${c('optin')}.</li><li>Check Navigator › My Enterprise › Feature Updates for features about to change or become obsolete${c('fupd')}.</li></ol>`,
  accounting: `<p>No accounting: this is about how the application is switched on and updated.</p>`,
  flow: [['Offering', 'Enable'], ['Functional areas', 'Core on, optional opt in'], ['Update arrives', 'New Features'], ['Opt in', 'If useful'], ['Feature Updates', 'What will change']],
  example: `<p>Vision Group (illustrative) enables the Financials offering, opts in to Payables, Receivables, Assets and Cash Management, and leaves Lease Accounting off until the lease portfolio is ready. After each update, the finance systems lead reviews New Features with each module owner.</p>`,
  gotchas: `<ul><li>An opt-in may be locked once enabled; read before ticking${c('cfg')}.</li><li>A feature can change from optional to always enabled, or become obsolete; Feature Updates tells you in advance${c('fupd')}.</li><li>The work areas for this sit under My Enterprise: Offerings, New Features, Feature Updates, Enterprise, Setup and Maintenance${c('fsmwa')}.</li></ul>`,
  reports: `<p>See ${L('gl--gl-3-1', 'GL 3.1')} for the GL release timeline.</p>`,
  security: `<p>Reviewing and opting in needs the Review Applications Offering and Configure Oracle Fusion Applications Offering privileges${c('optin')}.</p>`,
  takeaways: `<ul><li>Offering → functional areas → features.</li><li>New Features after each update; opt in deliberately.</li><li>Feature Updates warns of changes ahead.</li></ul>`,
}));

FFA.topics['fb-0-2'] = T(['signin', 'hide', 'redwood'], c => ({
  learn: `<ul><li>The parts of the home page and global header.</li><li>Navigator vs the Apps icons.</li><li>Where Redwood pages fit.</li></ul>`,
  usecases: `<ul><li>A Vision Gulf clerk can't find the Payables icon on the home page.</li><li>A user wants to jump straight to a page they use daily.</li></ul>`,
  concept: `<p>Every page has a <b>global header</b> with the Navigator, global search, Watchlist, Favorites and your user image or name, which opens <b>Settings and Actions</b> (preferences, help icons, sign out)${c('signin')}.</p>
    <p>The home page shows <b>tabs</b> and, under <b>Apps</b>, work area icons for the selected tab; the tabs match the groups in the Navigator${c('signin')}. The <b>Navigator</b> holds the full list of work areas you can access, so if an icon is missing from Apps, look there${c('signin')}.</p>
    <p>Redwood pages can personalize choice lists and Ask Oracle search from the items you use most and most recently, kept consistent across browsers and devices, where the page supports it${c('redwood')}. ⚠ Unverified — field knowledge: Redwood is Oracle's newer page design; some pages are still classic.</p>`,
  process: `<ol><li>Sign in with your user ID, or your company's single sign-on button${c('signin')}.</li><li>Fastest way to a page: type in global search; if that fails, open the Navigator and pick the work area. Show More lists every category${c('signin')}.</li><li>Return home with the Home icon or the logo${c('signin')}.</li><li>Show or hide Apps icons with Personalize Springboard${c('signin')}${c('hide')}.</li></ol>`,
  accounting: `<p>No accounting.</p>`,
  flow: [['Sign in', 'User ID or SSO'], ['Global search', 'First try'], ['Navigator', 'Full list'], ['Work area', 'Landing page']],
  example: `<p>A Vision India accountant hides icons they never use and keeps Journals, Period Close and Financial Reporting Center on the first tab (illustrative).</p>`,
  gotchas: `<ul><li>No icon in Apps doesn't mean no access: check the Navigator${c('signin')}.</li><li>What you see depends on the selected tab${c('signin')}.</li></ul>`,
  reports: `<p>None.</p>`,
  security: `<p>The Navigator only shows work areas your roles allow${c('signin')}.</p>`,
  takeaways: `<ul><li>Global search first, Navigator second.</li><li>Tabs = Navigator groups.</li><li>Personalize Springboard to tidy Apps.</li></ul>`,
}));

FFA.topics['fb-0-3'] = T(['wa', 'gad', 'close', 'frc'], c => ({
  learn: `<ul><li>What a work area and landing page are.</li><li>The finance work areas you'll use most.</li></ul>`,
  usecases: `<ul><li>Month-end at Vision US: which screen shows what is still open?</li><li>The CFO wants one place for every report.</li></ul>`,
  concept: `<p>A <b>work area</b> is a set of pages with everything for a business goal; it opens on a <b>landing page</b> that summarizes data and lets you drill down, filter, search, use infotiles and run Actions${c('wa')}.</p>
    <table><tr><th>Work area</th><th>What it's for</th></tr>
    <tr><td>General Accounting Dashboard</td><td>Infolets for outstanding journals and intercompany, AP and AR reconciliation differences, revenue and expense performance, unallocated balances, open subledgers and the close calendar${c('gad')}</td></tr>
    <tr><td>Close Monitor</td><td>Period close status across products and ledgers in a ledger set hierarchy, with manager contacts and summary income statement results${c('close')}</td></tr>
    <tr><td>Financial Reporting Center</td><td>The main place for finance users to open every report type${c('frc')}</td></tr></table>
    <p>Journals and Period Close are covered in ${L('gl--gl-1b-1', 'GL 1B')} and ${L('gl--gl-1c-1', 'GL 1C')}.</p>`,
  process: `<ol><li>Open the work area from Apps or the Navigator${c('wa')}.</li><li>Read the landing page: infotiles or infolets first${c('wa')}${c('gad')}.</li><li>Drill from an infolet to the page that fixes the issue${c('gad')}.</li></ol>`,
  accounting: `<p>No postings happen here; the dashboards read the ledger.</p>`,
  flow: [['Work area', 'Landing page'], ['Infolet', 'What needs attention'], ['Drill', 'Fix the item']],
  example: `<p>On working day 2, Vision US's GL lead opens the General Accounting Dashboard, sees Receivables still open in Open Subledgers, and drills to the Close Monitor${c('gad')}.</p>`,
  gotchas: `<ul><li>Budgetary Control infolets only show for the Budget Manager role${c('gad')}.</li><li>Financial reports are read from Shared › Custom › Financials and My Folders${c('frc')}.</li></ul>`,
  reports: `<p>Financial Reporting Center: see fb-0-8.</p>`,
  security: `<p>Infolets respect your data access set.</p>`,
  takeaways: `<ul><li>Work area = landing page + tasks.</li><li>Dashboard for priorities, Close Monitor for status, Financial Reporting Center for reports.</li></ul>`,
}));

FFA.topics['fb-0-4'] = T(['fa', 'scope', 'conf', 'find'], c => ({
  learn: `<ul><li>Offering, functional area, task and scope.</li><li>How to enter setup in the right order.</li></ul>`,
  usecases: `<ul><li>Setting up Vision India's Payables options for its business unit.</li><li>A consultant can't find a task.</li></ul>`,
  concept: `<p>In Setup and Maintenance, pick an offering; its enabled functional areas are listed in the order to set them up, mandatory ones marked with an asterisk, shared ones marked shared${c('fa')}. Each functional area has a sequenced task list; only required tasks show by default${c('fa')}. Some functional areas offer <b>Quick Setup</b>${c('fa')}.</p>
    <p><b>Scope</b> is the context a task needs, for example a business unit or ledger. Once picked, it's reused for all tasks with the same scope until you change it${c('scope')}.</p>`,
  process: `<ol><li>Navigator › My Enterprise › Setup and Maintenance${c('scope')}.</li><li>Select the offering, then functional areas in listed order${c('scope')}.</li><li>Missing functional area? It isn't enabled: configure the offering first${c('scope')}${c('conf')}.</li><li>Open a task; select the scope if asked, then Apply and Go to Task${c('scope')}.</li><li>Show › All Tasks to see optional tasks${c('scope')}.</li></ol>`,
  accounting: `<p>Setup decides accounting later (ledgers, accounts, rules), but entering setup posts nothing.</p>`,
  flow: [['Offering', 'Financials'], ['Functional area', 'In order'], ['Task', 'Required first'], ['Scope', 'BU / ledger'], ['Enter data', 'Save and close']],
  example: `<p>Vision India (illustrative): Financials › Payables › Manage Invoice Options, scope = the Vision India business unit.</p>`,
  gotchas: `<ul><li>A wrong scope value silently sets up the wrong business unit; check the Scope column${c('scope')}.</li><li>Searching for a task when you don't know its functional area is possible${c('find')}.</li></ul>`,
  reports: `<p>None.</p>`,
  security: `<p>Functional Setups User role, plus task privileges${c('scope')}.</p>`,
  takeaways: `<ul><li>Follow the listed order.</li><li>Check scope every time.</li><li>All Tasks for optional setup.</li></ul>`,
}));

FFA.topics['fb-0-5'] = T(['sp', 'ps', 'submit', 'stat', 'out'], c => ({
  learn: `<ul><li>What a scheduled process and a process set are.</li><li>How to submit one and read its status.</li><li>Where the output and log are.</li></ul>`,
  usecases: `<ul><li>Running Create Accounting for Payables at Vision US.</li><li>A process shows Error and you need the log.</li></ul>`,
  concept: `<p>Scheduled processes do work too big for a page, such as imports or mass updates; they can recur and send notifications${c('sp')}. A <b>process set</b> runs several processes, or other sets, in one submission${c('ps')}.</p>
    <table><tr><th>Status</th><th>Meaning</th><th>Action?</th></tr>
    <tr><td>Wait, Ready, Running, Blocked</td><td>Queued or running; Blocked clears itself</td><td>No${c('stat')}</td></tr>
    <tr><td>Succeeded</td><td>Done</td><td>No (final)${c('stat')}</td></tr>
    <tr><td>Warning</td><td>Done with a warning, for example a notification not sent</td><td>No (final)${c('stat')}</td></tr>
    <tr><td>Error</td><td>Ended with errors</td><td>No (final)${c('stat')}</td></tr>
    <tr><td>Hold</td><td>Someone must release it</td><td>Yes${c('stat')}</td></tr>
    <tr><td>Error Manual Recovery</td><td>An administrator must move it to a final state</td><td>Yes${c('stat')}</td></tr></table>`,
  process: `<ol><li>Navigator › Tools › Scheduled Processes › Schedule New Process; type Job; pick the process${c('submit')}.</li><li>Enter required parameters; Advanced for schedule, notifications and output${c('submit')}.</li><li>Submit, then refresh to watch status${c('out')}.</li><li>Select it › Process Details › Output; click the output name. Republish to change format without rerunning${c('out')}.</li><li>No Output subsection? Look under Log and Output${c('out')}.</li></ol>`,
  accounting: `<p>Many accounting steps are scheduled processes, for example Create Accounting and Post Journals; see ${L('sla--sla-1c-1', 'SLA 1C.1')}.</p>`,
  flow: [['Schedule New Process', 'Pick job'], ['Parameters', 'Required first'], ['Submit', 'Get process ID'], ['Status', 'Succeeded?'], ['Output / log', 'Read it']],
  example: `<p>Vision US (illustrative) submits Create Accounting for Payables. It ends in Warning; the log shows two invoices without accounts, which go to the exceptions review.</p>`,
  gotchas: `<ul><li>Succeeded doesn't mean every record was processed; read the output.</li><li>Completed is not final: postprocessing is still running${c('stat')}.</li></ul>`,
  reports: `<p>Some processes are reports you can also run from Reports and Analytics${c('submit')}.</p>`,
  security: `<p>Seeing everyone's processes needs a role with ESS Monitor or ESS Operator${c('stat')}.</p>`,
  takeaways: `<ul><li>Navigator › Tools › Scheduled Processes.</li><li>Read the output, not just the status.</li><li>Republish instead of rerunning.</li></ul>`,
}));

FFA.topics['fb-0-6'] = T(['di', 'dig', 'jwb'], c => ({
  learn: `<ul><li>Installing the Excel add-in.</li><li>Rules that keep uploads working.</li><li>Reading the Status Viewer.</li></ul>`,
  usecases: `<ul><li>Vision India loads a 200-line accrual journal from Excel.</li></ul>`,
  concept: `<p>Desktop-integrated workbooks let you create or edit records in Excel; nothing changes in the application until you upload${c('dig')}. They need the ADF Desktop Integration add-in${c('di')}.</p>`,
  process: `<ol><li>Close Excel; Navigator › Tools › Download Desktop Integration; run the installer; open Excel once${c('di')}.</li><li>Download the workbook from the page that offers it, for example journals${c('jwb')}.</li><li>Enter data; columns marked [..] open a list on double-click${c('dig')}.</li><li>Upload, then use Status Viewer for sheet and row status${c('dig')}.</li></ol>`,
  accounting: `<p>A journal workbook creates journals that post like any other; see ${L('gl--gl-1b-6', 'GL 1B.6')}.</p>`,
  flow: [['Install add-in', 'Once'], ['Download workbook', 'From the page'], ['Enter', 'Excel'], ['Upload', 'Sign in'], ['Status Viewer', 'Fix rows']],
  example: `<p>Vision India (illustrative) uploads 200 lines; three rows fail on an inactive cost centre, are corrected in place and uploaded again.</p>`,
  gotchas: `<ul><li>Don't rename sheets, add or delete columns, or hide required and status columns${c('dig')}.</li><li>Don't end Excel from Task Manager; it can disable the add-in${c('dig')}.</li><li>Searches inside the workbook need you to sign in${c('dig')}.</li></ul>`,
  reports: `<p>None.</p>`,
  security: `<p>Downloading the installer needs the Download Desktop Integrator privilege${c('di')}.</p>`,
  takeaways: `<ul><li>Install once, from Tools.</li><li>Never change the template structure.</li><li>Status Viewer after every upload.</li></ul>`,
}));

FFA.topics['fb-0-7'] = T(['edis', 'tmpl', 'lif', 'imp'], c => ({
  learn: `<ul><li>The three FBDI steps: template, load, import.</li><li>Where it fails and what to check.</li></ul>`,
  usecases: `<ul><li>Vision US migrates 20,000 open supplier invoices at go-live.</li></ul>`,
  concept: `<p>File-based data import (FBDI) loads data from legacy or third-party systems: templates format the file, a load process puts it into interface tables, and an import process moves it into application tables${c('edis')}. Interface tables hold data while format and structure are validated${c('imp')}.</p>`,
  process: `<ol><li>Download the template from the File Based Data Import guide; one worksheet per interface table${c('tmpl')}.</li><li>Fill it, then generate the CSV/ZIP from the template${c('tmpl')}${c('lif')}.</li><li>Transfer the file to the content repository${c('lif')}.</li><li>Navigator › Tools › Scheduled Processes › Load Interface File for Import; choose the import process and data file${c('imp')}.</li><li>Succeeded → interface tables are loaded; Error → fix the file${c('imp')}.</li><li>Run the import process for the data, for example Journal Import${c('imp')}.</li></ol>`,
  accounting: `<p>Imported transactions are accounted like entered ones once imported; see the module topics.</p>`,
  flow: [['Template', 'Fill'], ['Generate ZIP', 'From template'], ['Upload', 'Content repository'], ['Load Interface File', 'Interface tables'], ['Import process', 'Application tables']],
  example: `<p>Vision US (illustrative): the invoice template loads cleanly, but the import rejects 40 invoices for a closed period; they're corrected and reimported.</p>`,
  gotchas: `<ul><li>Hide unused columns, but never reorder or delete them, or the load fails${c('tmpl')}.</li><li>The data file stays in the content repository after the process${c('imp')}.</li><li>Run loads when the system isn't busy${c('lif')}.</li></ul>`,
  reports: `<p>Each import process produces its own execution report.</p>`,
  security: `<p>The roles needed come from duty roles; check them in the Security Console${c('lif')}.</p>`,
  takeaways: `<ul><li>Template → ZIP → Load Interface File for Import → import process.</li><li>Two processes, two places to fail.</li></ul>`,
}));

FFA.topics['fb-0-8'] = T(['sol', 'frc', 'otbi'], c => ({
  learn: `<ul><li>Which reporting tool for which need.</li><li>Where to open them.</li></ul>`,
  usecases: `<ul><li>Vision Group's board pack, a daily AP report and an ad hoc balance check: three tools.</li></ul>`,
  concept: `<table><tr><th>Need</th><th>Tool</th></tr>
    <tr><td>Board-ready financial statements with drill-down</td><td>Financial Reporting Studio reports, viewed in the Financial Reporting Center${c('sol')}</td></tr>
    <tr><td>Spreadsheet analysis with pivoting and drill-down</td><td>Smart View${c('sol')}</td></tr>
    <tr><td>Key account monitoring</td><td>Account Groups and Sunburst${c('sol')}</td></tr>
    <tr><td>Fixed-format, high-volume output (cheques, invoices, tax forms)</td><td>Oracle Analytics Publisher (BI Publisher), run as scheduled processes${c('sol')}</td></tr>
    <tr><td>Real-time transactional analysis</td><td>OTBI analyses on subject areas; dashboards built from them${c('sol')}</td></tr></table>
    <p>The Financial Reporting Center opens all these report types and works on tablets and phones${c('frc')}.</p>`,
  process: `<ol><li>Open the Financial Reporting Center${c('frc')}.</li><li>Find the report; mark favourites and tags${c('frc')}.</li><li>Run Publisher reports from Scheduled Processes or the work area${c('sol')}.</li></ol>`,
  accounting: `<p>Reports read data; they post nothing.</p>`,
  flow: [['Statements', 'Financial Reporting'], ['Analysis', 'Smart View / OTBI'], ['Documents', 'Publisher']],
  example: `<p>Vision India (illustrative): the board pack is a Financial Reporting Studio report; the AP aging is a Publisher report; the controller checks balances in Smart View.</p>`,
  gotchas: `<ul><li>OTBI applies all your data access together; GL subject area uses your current data access set${c('otbi')}.</li><li>Keep user-defined content in Shared › Custom${c('frc')}.</li></ul>`,
  reports: `<p>Module report topics: ${L('gl--gl-1h-4', 'GL 1H.4')}, ${L('gl--gl-1h-7', 'GL 1H.7')}.</p>`,
  security: `<p>Reports respect data access sets and segment value security${c('otbi')}.</p>`,
  takeaways: `<ul><li>Statements: Financial Reporting. Analysis: Smart View or OTBI. Documents: Publisher.</li><li>Start from the Financial Reporting Center.</li></ul>`,
}));
})();
