// Section 2H: GL security (gl-2h-1 to gl-2h-3).
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const I = t => S('faigl', t), R = t => S('oafrm', t);
const SRC = {
  ov: I('Overview of General Ledger Security'),
  das: I('Overview of Data Access Set Security'),
  dasex: I('Examples of Data Access Set Security'),
  dasro: I('Read-Only Data Access Sets with Segment Value Security'),
  svs: I('Overview of Segment Value Security'),
  key: I('Key Steps for Configuring Chart of Accounts Segment Value Security'),
  bf: I('Select Business Functions That Enforce Segment Value Security'),
  en: I('Enable Security for a Value Set'),
  dep: I('Deploy the Accounting Flexfield and Publish Account Hierarchies'),
  open: I('Open the Manage Segment Value Security Rules Spreadsheet'),
  use: I('Using the Manage Segment Value Security Rules Spreadsheet'),
  rules: I('Create Rules'),
  ra: I('Create Rule Assignments'),
  bp: I('Best Practices for Creating Segment Value Security Roles'),
  asg: I('Assign Segment Value Security Roles to Users'),
  hier: I('Segment Value Security Rules Based on Account Hierarchies'),
  ga: R('General Accountant (Job Role)'),
  gam: R('General Accounting Manager (Job Role)'),
  fa: R('Financial Analyst (Job Role)'),
  faa: R('Financial Application Administrator (Job Role)'),
};

FFA.topics['gl-2h-1'] = T(['ov', 'das', 'dasex', 'dasro'], c => ({
  learn: `<ul><li>The three layers of GL security.</li><li>How to build data access sets by ledger or balancing segment value.</li></ul>`,
  concept: `<p>GL security has three layers${c('ov')}: <b>job roles</b> (what you can do), <b>data access sets</b> (which ledgers or balancing segment values) and <b>segment value security</b> (which account values).</p>
    <p>A [[Data access set|data access set]] has an <b>access set type</b> (Full Ledger or Primary Balancing Segment Value) and an <b>access level</b> (Read Only or Read and Write)${c('das')}. One is created automatically, with full read and write, whenever you create a ledger or ledger set${c('das')}.</p>`,
  process: `<ol><li>Setup and Maintenance → <b>Manage Data Access Sets</b> → create; choose the chart of accounts and calendar (ledgers and ledger sets in one set must share them)${c('das')}.</li><li>Pick the type; for Primary Balancing Segment Value, add parent or detail values (parents from the primary balancing segment's tree secure all descendants) with an access level each${c('das')}.</li><li>Assign to users with <b>Manage Data Access Set Data Access for Users</b>, paired with their GL job role${c('ov')}.</li></ol>`,
  config: `<table><tr><th>Field</th><th>Values</th><th>Effect</th></tr>
    <tr><td>Access Set Type</td><td>Full Ledger; Primary Balancing Segment Value</td><td>Whole ledger/ledger set vs specific legal entity values${c('das')}</td></tr>
    <tr><td>Access Level</td><td>Read Only; Read and Write (mix per value allowed)</td><td>View vs create journals and update balances${c('dasex')}</td></tr>
    <tr><td>Ledger / Ledger Set</td><td>Same COA and calendar</td><td>Scope${c('das')}</td></tr></table>`,
  example: `<p>Vision Group: "Vision US Full" (Full Ledger, Read and Write) for US accountants; "Group Review" containing the Jan–Dec ledger set, Read Only, for the group controller in India. Vision India's ledger is on a different calendar, so it needs its own set.</p>`,
  gotchas: `<ul><li>In financial reporting preview, ledger names aren't secured, but secured data doesn't show${c('dasex')}.</li><li>A read-only data access set makes the whole ledger read-only, whatever segment value security grants${c('dasro')}.</li></ul>`,
  takeaways: `<ul><li>Data access set = ledger + type + level.</li><li>Use balancing segment value sets to secure legal entities.</li></ul>`,
}));

FFA.topics['gl-2h-2'] = T(['svs', 'key', 'bf', 'en', 'dep', 'open', 'use', 'rules', 'ra', 'bp', 'asg', 'hier'], c => ({
  learn: `<ul><li>How segment value security by business function works.</li><li>The setup steps and the Manage Segment Value Security Rules spreadsheet.</li><li>Role design best practices.</li></ul>`,
  concept: `<p>[[Segment value security]] restricts which chart of accounts values a user can view or use. With the business function model, everyone gets <b>all values by default</b>, and only users with a matching rule assignment are restricted: management by exception${c('svs')}. Enforcement can be enabled for General Ledger, Payables, Receivables, Intercompany and Assets; Subledger Accounting is included automatically${c('bf')}.</p>`,
  process: `<ol>
    <li><b>Manage Chart of Accounts Configurations</b> (Financial Reporting Structures) → <b>Manage Segment Value Security by Business Function</b> → select business functions${c('bf')}.</li>
    <li>Same page → select the COA → segment row → Value Set tab → <b>Enable security</b> → Save. Don't use Manage Value Set pages for this${c('en')}.</li>
    <li><b>Deploy All Charts of Accounts</b>; then <b>Publish Account Hierarchies</b> so the balances cube applies security${c('dep')}.</li>
    <li>Create empty segment value security roles (Role Category Default) in the Security Console${c('bp')}.</li>
    <li>Value Set tab → <b>Manage Data Security</b> opens the spreadsheet. Rules sheet first, upload; then Rule Assignments, upload. One value set per session${c('open')}${c('use')}.</li>
    <li>Assign the roles to users${c('asg')}.</li></ol>`,
  config: `
    <p><b>Rules sheet</b>${c('rules')}</p>
    <table><tr><th>Column</th><th>Required</th><th>Updatable</th></tr>
      <tr><td>Policy Name (unique per value set)</td><td>Yes</td><td>No</td></tr><tr><td>Policy Description</td><td>No</td><td>Yes</td></tr>
      <tr><td>Segment Value Security Role Name</td><td>Yes</td><td>No</td></tr><tr><td>Operator</td><td>Yes</td><td>Yes</td></tr>
      <tr><td>From Value / To Value</td><td>Yes (To for Between)</td><td>Yes</td></tr><tr><td>Tree Code / Tree Version</td><td>Hierarchical operators</td><td>Yes</td></tr>
      <tr><td>Policy Start Date</td><td>Yes</td><td>No</td></tr><tr><td>Policy End Date</td><td>No</td><td>If active</td></tr><tr><td>Mark for Deletion</td><td>No</td><td>Yes</td></tr></table>
    <p>Operators: All Values, Equal to, Not equal to, Between, Contains, Ends with, Starts with, Is descendant of, Is last descendant of. Rows of one policy combine with OR${c('rules')}. Trees used in rules must be flattened${c('hier')}.</p>
    <p><b>Rule Assignments sheet</b>${c('ra')}</p>
    <table><tr><th>Column</th><th>Values</th></tr>
      <tr><td>User Name</td><td>Select specific, or Select all assigned to the policy role</td></tr>
      <tr><td>Business Function</td><td>Assets, General Ledger, Payables, Provider intercompany, Receivables, Receiver intercompany, or All</td></tr>
      <tr><td>Security Context / Value</td><td>GL → Data access set; Payables/Receivables → Business unit; Assets → Asset books; Intercompany → Intercompany organization; or All security contexts</td></tr>
      <tr><td>Access Level</td><td>Read only, or Read and write</td></tr>
      <tr><td>Start Date / End Date</td><td>Start required, not updatable</td></tr></table>`,
  flow: [['Business functions', 'Choose where to enforce'], ['Enable value set', 'Manage COA Configurations'], ['Deploy + publish', 'Flexfield and hierarchies'], ['Rules', 'Policy + role + conditions'], ['Assignments', 'User + function + context + level'], ['Assign role', 'Security Console']],
  example: `<p>Vision Group secures the Cost Centre value set for General Ledger only. Policy "VUS_SALES_CC" (role "SVS Vision US Sales") grants Is descendant of parent 2000 in the cost centre tree. Rule assignment: all users assigned the role, business function General Ledger, context Data access set = Vision US Full, Read and write. Those users see only sales cost centres in Vision US GL; in Payables they still see all.</p>`,
  gotchas: `<ul>
    <li>The business function model is only available if no value sets were secured when the instance was evaluated; otherwise the older model continues${c('bf')}.</li>
    <li>Security applies per value set: every COA segment using it is secured${c('en')}.</li>
    <li>Use only the Manage Segment Value Security Rules spreadsheet; mixing with Edit Data Security or the rapid implementation spreadsheet causes serious inconsistencies${c('open')}.</li>
    <li>Avoid Not equal to in several rows of one policy: conditions cancel out${c('rules')}.</li>
    <li>Don't copy segment value security roles with Role Copy; don't put policies on job roles; don't build role hierarchies${c('bp')}.</li>
    <li>Turning security off also needs a redeploy of the GL# flexfield${c('en')}.</li></ul>`,
  security: `<p>Setup needs Application Implementation Consultant or Financial Application Administrator plus IT Security Manager roles, and a custom role with Manage Advanced Chart of Accounts Segment Value Security${c('key')}.</p>`,
  takeaways: `<ul><li>Default all-access; restrict by exception.</li><li>Rules then assignments, by spreadsheet only.</li><li>Dedicated roles per security profile.</li></ul>`,
}));

FFA.topics['gl-2h-3'] = T(['ov', 'ga', 'gam', 'fa', 'faa'], c => ({
  learn: `<ul><li>The predefined GL job roles and who should get them.</li><li>How roles pair with data access sets.</li></ul>`,
  concept: `<p>Functional security comes from job roles, each with direct privileges and duty roles${c('ov')}.</p>
    <table><tr><th>Job role</th><th>Purpose</th></tr>
      <tr><td>General Accounting Manager</td><td>Manages general accounting: GL, subsidiary ledgers, cost accounting${c('gam')}; comprehensive GL access for managers, controllers, CFO${c('ov')}</td></tr>
      <tr><td>General Accountant</td><td>Records and reports transactions; adjustments, accruals, allocations, revaluation, translation${c('ga')}</td></tr>
      <tr><td>Financial Analyst</td><td>Analyzes financial performance${c('fa')}</td></tr>
      <tr><td>Financial Application Administrator</td><td>Maintains financial setup, rules and access${c('faa')}</td></tr></table>`,
  process: `<ol><li>Assign job roles in the Security Console${c('ov')}.</li><li>Assign a data access set as the security context with <b>Manage Data Access Set Data Access for Users</b>${c('ov')}.</li><li>Add segment value security roles where needed (2H.2).</li></ol>`,
  example: `<p>Vision US: AP/GL clerk → General Accountant + "Vision US Full"; US controller → General Accounting Manager + "Vision US Full"; group FP&amp;A in India → Financial Analyst + "Group Review" (read only); implementer → Financial Application Administrator.</p>`,
  gotchas: `<ul><li>Data access sets are assigned as the security context paired with GL job roles${c('ov')}. ⚠ Unverified — field knowledge: a GL job role with no data access set shows no ledger data.</li></ul>`,
  reports: `<p>Full duty and privilege lists for each role are in the Security Reference for Financials (oafrm), linked under Sources.</p>`,
  takeaways: `<ul><li>Role = what; data access set = which ledger; SVS = which accounts.</li></ul>`,
}));
})();
