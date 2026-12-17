// Section 2J: Setup administration (gl-2j-1 to gl-2j-3).
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const F = t => S('oafsm', t), I = t => S('faigl', t);
const SRC = {
  off: F('Overview of Configuring Offerings'),
  cfg: F('Configure Offerings'),
  fa: F('How You Use Functional Areas to Manage Setup'),
  ip: F('How You Use Implementation Projects to Manage Setup'),
  ov: F('Overview of Setup Data Export and Import'),
  key: F('Key Information About Setup Data Export and Import Processes'),
  exp: F('Export Setup Data Using Offering or Functional Area'),
  csv: F('Export and Import CSV File Packages'),
  ap: I('Overview of Accounting Data Archive and Purge'),
  aphow: I('How You Archive and Purge Accounting Data'),
  apbef: I('Before You Archive and Purge Accounting Data'),
  appol: I('Set Up the Archive and Purge Policies'),
  apen: I('Enable the Business Object for Archive'),
  apval: I('Validate the Accounting Data'),
  aparc: I('Archive the Accounting Data'),
  appur: I('Purge the Archived Accounting Data'),
  apnew: I('(Optional) Enable Archiving for a New Fiscal Year'),
};

FFA.topics['gl-2j-1'] = T(['off', 'cfg', 'fa', 'ip'], c => ({
  learn: `<ul><li>Offerings, functional areas and features.</li><li>Two ways to run setup: functional areas or implementation projects.</li></ul>`,
  concept: `<p>You opt in to an <b>offering</b> (e.g. Financials); its core functional areas and features are enabled automatically, and you opt in to optional ones. Some opt-ins lock once enabled${c('off')}. Configure offerings in Navigator → My Enterprise → <b>Offerings</b>; you need the Configure Oracle Fusion Applications Offering privilege${c('cfg')}.</p>
    <table><tr><th>Approach</th><th>Best for</th></tr>
      <tr><td>Functional areas ("adopt as you go")</td><td>Simpler implementations following best-practice order; mandatory areas marked with an asterisk; Quick Setup where available${c('fa')}</td></tr>
      <tr><td>Implementation project</td><td>Changing the default task list, assigning tasks to many people and monitoring progress${c('ip')}</td></tr></table>`,
  process: `<ol><li>Enable Financials and opt in to General Ledger features${c('off')}.</li><li>Either work down the General Ledger functional area task list in order${c('fa')}, or create an implementation project for one offering${c('ip')}.</li><li>Revisit opt-ins after each quarterly update for new features${c('off')}.</li></ol>`,
  example: `<p>Vision Group's implementer uses one implementation project, "Vision Financials", for the Financials offering, assigning COA tasks to the design lead and ledger tasks to the GL lead.</p>`,
  gotchas: `<ul><li>An implementation project with more than one offering can't be used for export and import${c('ip')}.</li><li>Once created, a project has no link to the offering; changing its task list needs care with dependencies${c('ip')}.</li></ul>`,
  takeaways: `<ul><li>Opt in deliberately; some choices lock.</li><li>One offering per implementation project.</li></ul>`,
}));

FFA.topics['gl-2j-2'] = T(['ov', 'key', 'exp', 'csv'], c => ({
  learn: `<ul><li>How setup moves from test to production.</li><li>Configuration packages, scope and CSV packages.</li></ul>`,
  concept: `<p>Setup is usually built in test and moved to production with export and import, either by offering/functional area or by implementation project. The two methods can't be mixed${c('ov')}. A <b>configuration package</b> holds the task list, business objects and exported data; download it as .zip and upload it in the target${c('key')}.</p>`,
  process: `<ol><li>Setup and Maintenance → offering → Actions → <b>Export</b> (or the functional area's Actions menu) → Create New${c('exp')}.</li><li>Optionally set Scope values to limit data${c('exp')}${c('key')}.</li><li>Download the package; in the target, upload and import, optionally importing feature opt-ins (not available for implementation projects)${c('key')}.</li><li>For bulk changes of one task, use Actions → <b>Export to CSV File</b> / Import from CSV File${c('csv')}.</li></ol>`,
  config: `<table><tr><th>Item</th><th>Rule</th></tr>
    <tr><td>Role</td><td>Export Import Functional Setups User, plus the task's administrator privileges${c('exp')}${c('csv')}</td></tr>
    <tr><td>Ready-to-use data</td><td>Exported only if modified (lookups, value sets, flexfields, trees…)${c('key')}</td></tr>
    <tr><td>Flexfields</td><td>Deploy them in the target${c('key')}</td></tr>
    <tr><td>Profile values</td><td>User-level values are never exported${c('key')}</td></tr>
    <tr><td>CSV packages</td><td>No seeded data; translations need the XML method${c('csv')}${c('key')}</td></tr></table>`,
  example: `<p>After UAT, Vision Group exports the General Ledger functional area from test with scope Ledger = Vision India, Vision US, Vision Gulf, imports it into production, then deploys the accounting flexfield and reviews results.</p>`,
  gotchas: `<ul><li>Opt-ins aren't imported unless you choose to${c('key')}.</li></ul>`,
  takeaways: `<ul><li>Export and import by the same method.</li><li>Redeploy flexfields after import.</li></ul>`,
}));

FFA.topics['gl-2j-3'] = T(['ap', 'aphow', 'apbef', 'appol', 'apen', 'apval', 'aparc', 'appur', 'apnew'], c => ({
  learn: `<ul><li>Why and how to archive and purge accounting data.</li><li>Policies, validations and the irreversible steps.</li></ul>`,
  concept: `<p>Retention laws require keeping data for a set number of years. The <b>Accounting Data</b> business object (GL journals, GL balances, subledger journals, subledger balances) can be archived out of the main tables and later purged${c('ap')}.</p>`,
  process: `<ol>
    <li><b>Manage Archive and Purge Policies</b> (Financials → Financial Reporting Structures): set retention years${c('appol')}.</li>
    <li>Enable for Archive: Prepare then Enable each embedded object; do it early, ideally in low-usage time${c('apen')}${c('aphow')}.</li>
    <li>Validate a calendar + fiscal year (stage Ready to validate)${c('apval')}.</li>
    <li>Archive (Ready to archive)${c('aparc')}.</li>
    <li>Optionally extract archived data from Financials data stores; then Purge with preview (Ready to purge)${c('aphow')}${c('appur')}.</li>
    <li>For each new fiscal year, Enable for Archive when you add the year${c('apnew')}.</li></ol>`,
  config: `<table><tr><th>Field</th><th>Rule</th></tr>
    <tr><td>Retention Duration in Fiscal Years Until Archive</td><td>Years before data can be archived</td></tr>
    <tr><td>Retention Duration in Fiscal Years Until Purge</td><td>≥ the archive value</td></tr>
    <tr><td>Policy Override</td><td>Purge duration per primary or secondary ledger, or ledger + primary balancing segment value; reporting currencies inherit</td></tr></table>
    <p>Fields from${c('appol')}. <b>Validation checks</b>${c('apval')}${c('ap')}: retention met; prior periods archived; all periods Never Opened or Permanently Closed; no unposted journals, pending imports, unaccounted transactions, untransferred accounting, outstanding SLA reversals or incomplete multiperiod entries.</p>`,
  example: `<p>Vision US keeps 7 years before archive and 10 before purge; Vision India overrides purge to 12 years for ledger Vision India (values are illustrative; take legal advice for each country).</p>`,
  gotchas: `<ul><li><b>Archive is irreversible</b>: data can't be restored into Cloud ERP${c('aparc')}${c('ap')}.</li><li>Needs the Archive Financials Business Objects privilege (Financial Application Administrator); audit policies via Manage Audit Policies${c('apbef')}.</li></ul>`,
  takeaways: `<ul><li>Policy → enable → validate → archive → purge.</li><li>Archive can't be undone.</li></ul>`,
}));
})();
