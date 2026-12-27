// Fills sections that some topics lacked (concept, example or gotchas). Each addition cites 26D; a source the topic
// didn't list yet is appended to its sources so the citation numbers stay in order.
(function () {
const S = FFA.S;
const add = (id, src, fn) => {
  const t = FFA.topics[id]; if (!t) throw new Error('no topic ' + id);
  const c = k => {
    const s = src[k]; if (!s) throw new Error('cite ' + k + ' not in ' + id);
    let i = t.sources.findIndex(x => x.url === s.url);
    if (i < 0) { t.sources.push(s); i = t.sources.length - 1; }
    return `<a class="cite" href="${s.url}" target="_blank" rel="noopener" title="${s.label}">[${i + 1}]</a>`;
  };
  for (const [f, v] of Object.entries(fn(c))) { if (t[f]) throw new Error(id + ' already has ' + f); t[f] = v; }
};
const GL = t => S('faigl', t), UGL = t => S('faugl', t), ES = t => S('faesc', t);
const UR = t => S('faofc', t), IR = t => S('fairp', t), UP = t => S('fappp', t), IP = t => S('faipp', t);

// ---------- General Ledger ----------
add('gl-1h-5', { ws: UGL('Overview of Financial Reporting Web Studio'), basic: UGL('Define a Basic Financial Report Using the Reporting Web Studio') }, c => ({
  concept: `<p>A financial report in Financial Reporting Web Studio is a layout of reusable objects: grids, text boxes, images and charts${c('ws')}. The grid holds the numbers. It reads one data source, and each combination of chart of accounts and accounting calendar has its own cube${c('basic')}.</p>
    <p>You drag dimensions onto the grid, and each dimension can sit in only one place: row, column, page or point of view${c('ws')}. Rows and columns can hold data, formulas or text.</p>`,
  gotchas: `<ul><li>Pick the data source carefully: the cube is per chart of accounts and calendar, so Vision India (April to March) and Vision US (January to December) read different cubes if their calendars differ${c('basic')}.</li>
    <li>A dimension placed on rows can't also be on the page or point of view${c('ws')}. Decide where each one goes before you build.</li>
    <li>Oracle's best practice is to turn suppression on for the whole grid, then turn it off for rows and columns that must always show${c('basic')}. Without it, reports fill with empty rows.</li>
    <li>Leave space on the canvas for the logo and title before you draw the grid${c('basic')}.</li></ul>`,
}));
add('gl-2a-7', { div: ES('Divisions'), cc: ES('Cost Centers and Departments') }, c => ({
  gotchas: `<ul><li>A division only shows up in reports if it's represented in the chart of accounts${c('div')}. Decide early whether divisions are product lines, brands or regions.</li>
    <li>Cost center and department aren't the same thing. HCM assigns workers to departments; the general ledger collects costs by cost center. One department can be tracked by several cost centers${c('cc')}.</li>
    <li>Two ways to identify cost centers: unique values per cost center, or a standard value combined with the balancing segment. The second needs fewer values but stops you building cost center hierarchies across ledgers${c('cc')}.</li></ul>`,
}));
add('gl-2a-8', { diag: GL('Overview of Diagnostic Tests for Enterprise Structures Setup'), rpt: GL('Enterprise Structures Setup Report'), imp: GL('Setup Data Import and Export for Oracle Fusion Financials') }, c => ({
  concept: `<p>Three tools check or move an enterprise structure:</p>
    <ul><li><b>Diagnostic tests</b> run a health check on the chart of accounts, value sets, account hierarchy versions, calendars, legal entities and ledgers${c('diag')}.</li>
    <li>The <b>Enterprise Structures Setup Report</b> lists the chart of accounts, segments, value sets, ledgers, legal entities, business units and hierarchies, in HTML, PDF, RTF, Excel, PowerPoint or CSV${c('rpt')}.</li>
    <li><b>Setup data import and export</b> copies setup from one instance to another. Some tasks must be done before export, some before import, and some by hand after import because their data isn't imported${c('imp')}.</li></ul>`,
  example: `<p>Before go-live, Vision Group runs the Enterprise Structures Setup Report for its chart of accounts and sends the Excel output to the finance controllers of India, US and Gulf to sign off. It then exports setup from the test instance and imports it into production, and works through the list of manual after-import tasks${c('rpt')}${c('imp')}.</p>`,
}));
add('gl-2c-4', { dep: GL('Overview of Flexfield Deployment'), st: GL('How Flexfield Deployment Status is Calculated') }, c => ({
  example: `<p>Vision Group adds a new value set to the Cost Center segment of its chart of accounts. The flexfield status changes to Edited, because any change, even to a value set it uses, makes the saved definition differ from the deployed one${c('st')}. The implementer deploys it to a sandbox, tests journal entry, then deploys to the mainline${c('dep')}. Users see the change only after that deployment.</p>`,
}));
add('gl-2e-8', { ex: GL('Examples of Ledger Sets'), cls: GL('Ledger Set Classifications'), das: GL('Data Access Set Security') }, c => ({
  gotchas: `<ul><li>Every ledger in a set must share the same chart of accounts, calendar and period type${c('ex')}. Vision India (April to March) can't join a set with Vision US (January to December).</li>
    <li>Use the Currency-specific classification when the set is for reporting and every ledger must have the same currency. Leave it blank for processing sets with mixed currencies${c('cls')}.</li>
    <li>A data access set can limit a user to some primary balancing segment values, which is how you secure access to one legal entity inside a shared ledger${c('das')}.</li></ul>`,
}));
add('gl-2f-7', { ps: GL('Create and Use a Processing Schedule That\'s Based on an Accounting Calendar') }, c => ({
  gotchas: `<ul><li>Processing schedules are for nonstandard calendars, such as a 4-4-5 calendar, where a monthly schedule wouldn't line up with period ends${c('ps')}.</li>
    <li>The schedule appears only in the Scheduled Processes page after you save it on Manage Processing Schedules${c('ps')}.</li></ul>`,
}));

// ---------- Cash Management ----------
add('cm-1a-1', { dash: UR('Overview of the Cash Management Dashboard'), cube: UR('Why can\'t I see the bank accounts for some transactions in the Cash Balances work area?') }, c => ({
  gotchas: `<ul><li>The Cash Balance, At Risk and 5 Day Forecast infotiles read the cash position cube${c('dash')}. They stay empty until the Cash Position Data Extraction program runs${c('cube')}.</li></ul>`,
}));
add('cm-1a-2', { acct: IR('Considerations When You Create Accounts') }, c => ({
  example: `<p>Vision India's payroll account gets its own GL cash account, separate from the operating account, so each bank statement reconciles to exactly one GL balance${c('acct')}. If both accounts posted to one cash account, the month-end book-to-bank check couldn't tell which bank a difference came from.</p>`,
}));
add('cm-1b-2', { acct: IR('Considerations When You Create Accounts') }, c => ({
  concept: `<p>A bank account is created once and then shared: the bank account model can grant access to several business units, functions and users${c('acct')}. Two rules matter most: give each account its own GL cash account, and grant bank account security (use, access, and user and role security)${c('acct')}.</p>
    <p>Optionally, access to bank account setup can follow the user's legal entity data access, so a cash manager only creates and maintains accounts for legal entities they're given${c('acct')}.</p>`,
}));
add('cm-1b-3', { jp: UR('Bulk Maintenance of Banks and Bank Branches in Japan'), addr: UR('How You Upload Addresses for Existing Banks and Bank Branches') }, c => ({
  concept: `<p>Two bulk tools save keying banks one by one:</p>
    <ul><li><b>Japan (Zengin)</b>: the Upload Banks, Branches, and Accounts process compares the Japanese Bankers Association monthly files with the banks and branches in the application, then adds or updates them. Banks are matched by bank code and branches by branch number${c('jp')}.</li>
    <li><b>Addresses</b>: new addresses for existing banks and branches are loaded through Import Management${c('addr')}.</li></ul>`,
  example: `<p>Vision Group has no Japanese operations, so Zengin doesn't apply. When Vision US's main bank moves its head office, the cash team loads the new addresses for that bank and its branches through Import Management instead of editing each one${c('addr')}.</p>`,
}));
add('cm-1f-2', { fc: UR('Considerations for Cash Forecasting') }, c => ({
  gotchas: `<ul><li>Overdue Payables and Receivables invoices appear in the current date column, not on their old due dates. Drill down to see the invoice and due dates${c('fc')}.</li>
    <li>Unpaid and partially paid invoices are both included, so the forecast shows the full outflow${c('fc')}.</li>
    <li>The forecast starts from the prior day bank statement. Without it, the position has no opening balance${c('fc')}.</li></ul>`,
}));
add('cm-1f-3', { cube: UR('Why can\'t I see the bank accounts for some transactions in the Cash Balances work area?'), prior: UR('Why are system transactions available but the bank accounts aren\'t displayed on the Cash Balances work area or the Cash Position page?'), cur: UR('How can I change the reporting currency for the Cash Management infotiles, Cash Balances work area, and 5 Day Forecast after creating the cash position cube?'), rate: UR('Why does the Cash Position Data Extraction program show error messages for missing conversion rates in the log file?') }, c => ({
  gotchas: `<ul><li>No bank accounts in Cash Balances? Run Cash Position Data Extraction first${c('cube')}.</li>
    <li>Transactions show but the account doesn't? The account needs a prior day statement with a closing balance${c('prior')}.</li>
    <li>The reporting currency is locked once the cube exists. Run Cash Position Data Deletion, change it, then extract again${c('cur')}.</li>
    <li>A missing conversion rate drops that transaction from the cube. Add the rate and rerun the extraction${c('rate')}.</li></ul>`,
}));
add('cm-1g-2', { sa: UR('Cash Management Subject Areas, Folders, and Attributes') }, c => ({
  gotchas: `<ul><li>The four Cash Management subject areas are all real time: Bank Statement Balances, Bank Statement Line Charges, Bank Statements and External Cash Transactions${c('sa')}.</li>
    <li>Numbers live in the fact folder, usually at the end of the folder list and named after the subject area; descriptive columns live in dimension folders${c('sa')}.</li></ul>`,
}));
add('cm-2b-3', { pay: IR('How You Set Up Oracle Fusion Payments for Cash Management'), ucm: IR('How You Set Up Wildcard Support for Bank Statement Processing Using UCM Protocol') }, c => ({
  concept: `<p>Ad hoc payments from Cash Management need their own payee, created in Cash Management and separate from Procurement suppliers. You also review the Cash Management usage rules and defaulting rules for payment methods in Payments${c('pay')}.</p>
    <p>For bank statements, a Universal Content Management transmission configuration with a wildcard lets one run of Process Electronic Bank Statements pick up several statement files at once${c('ucm')}.</p>`,
}));
add('cm-2e-1', { set: IR('How You Set Up Cash Positioning and Forecasting') }, c => ({
  concept: `<p>Two setup tasks drive cash positioning: Specify Cash Positioning and Forecasting Options, and Manage Cash Positioning and Forecasting Transaction Grouping${c('set')}. The options page sets the extraction duration (default: last 2 years), which decides which transaction dates go into the Essbase cube, and the GL calendar that lays out its time dimension${c('set')}.</p>`,
}));

// ---------- Payables ----------
add('ap-1h-3', { tb: UP('Overview of Payables Trial Balance Report'), rev: UP('Overview of Payables Open Items Revaluation Report') }, c => ({
  gotchas: `<ul><li>The trial balance lists only invoices already transferred to the general ledger${c('tb')}. Unaccounted invoices make it differ from the GL liability balance: account and transfer them first.</li>
    <li>Run the trial balance during close to cross-check the liability account with GL${c('tb')}. Run Open Items Revaluation before close, so you know which open items need revaluing${c('rev')}.</li></ul>`,
}));
add('ap-1i-1', { pre: UP('Oracle Fusion Payables Predefined Reports') }, c => ({
  gotchas: `<ul><li>Predefined reports run from the Scheduled Processes work area, not from the Invoices work area${c('pre')}.</li>
    <li>Check each report's parameters, such as business unit and date range, before you compare totals with GL.</li></ul>`,
}));
add('ap-1i-2', { ppr: UP('Payment Process Request Status Reports') }, c => ({
  gotchas: `<ul><li>The Payment Process Request Status report covers one payment process request. Use it to check the payments that request created before you release them${c('ppr')}.</li></ul>`,
}));
add('ap-2d-7', { aud: IP('Auditing Payables Business Objects') }, c => ({
  gotchas: `<ul><li>For transaction objects such as invoices, auditing records changes and removals, not creation${c('aud')}. Use the invoice's own history for who created it.</li>
    <li>Nothing is recorded until you enable the object and its attributes in Manage Audit Policies, with Product set to Payables${c('aud')}. Changes made before that aren't recoverable.</li></ul>`,
}));
add('ap-2d-8', { lease: IP('Accounting Configuration for Lease Accounting Invoices') }, c => ({
  gotchas: `<ul><li>Lease sources such as Lease Number, Lease Type and Property Code only help if your Payables accounting rules use them. Otherwise the invoice is accounted like any other${c('lease')}.</li>
    <li>The goal is Payables entries that stay consistent with the upstream Lease Accounting transactions${c('lease')}.</li></ul>`,
}));
add('ap-2h-1', { rap: IP('Overview of Invoice and Payment Configuration for Rapid Implementation') }, c => ({
  gotchas: `<ul><li>Invoice and payment options are created with default values when you define the common options for a new business unit${c('rap')}. Review them; don't assume they're blank.</li>
    <li>Setups not in the rapid implementation task list are reached through the standard implementation template${c('rap')}.</li></ul>`,
}));
add('ap-2i-1', { sp: S('oafrm', 'Accounts Payable Specialist (Job Role)'), sup: S('oafrm', 'Accounts Payable Supervisor (Job Role)'), mgr: S('oafrm', 'Accounts Payable Manager (Job Role)') }, c => ({
  gotchas: `<ul><li>The Specialist enters and matches invoices${c('sp')}. Pay runs and nondata entry holds belong to the Supervisor${c('sup')}. Giving everyone the Supervisor role removes that separation.</li>
    <li>Income tax and withholding reports sit with the Accounts Payable Manager${c('mgr')}.</li></ul>`,
}));

// ---------- Receivables ----------
add('ar-1c-6', { sus: UR('Overview of the Invoices Posted to Suspense Report'), doc: UR('Document Number Audit Report') }, c => ({
  gotchas: `<ul><li>Anything on the Invoices Posted to Suspense report has revenue in a suspense account${c('sus')}. Clear it before close, or revenue is understated.</li>
    <li>The Document Number Audit report finds gaps in a document sequence for a business unit and number range${c('doc')}.</li></ul>`,
}));
})();
