// Section 2F: General Ledger options (gl-2f-1 to gl-2f-7).
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const I = t => S('faigl', t), G = t => S('faugl', t);
const SRC = {
  freeze: G('How can I prevent edits to journal entries created from journal import?'),
  excl: G('What happens when I set the option to exclude a category from manual journal entry?'),
  imp: G('How Journal Import Data Is Processed'),
  single: I('How You Limit a Journal to a Single Currency'),
  slo: I('Specify Ledger Options'),
  apcons: I('Considerations for Defining Journal Approval Rules'),
  wf: I('Configure Workflow Approvals and Notifications'),
  wfss: I('Create Workflow Rules Using a Spreadsheet'),
  wfmg: I('Manage Workflow Rules Using a Spreadsheet'),
  tmpl: I('Workflow Rule Templates for Journal Approval'),
  notif: I('Overview of Financials Configurable Workflow Notifications'),
  bip: I('Modify Journal Approval Notifications with Analytics Publisher'),
  apset: I('Create an AutoPost Criteria Set'),
  rev: I('Journal Reversals'),
  revw: I('When does a journal become reversible?'),
  seq: I('Overview of Accounting and Reporting Sequences'),
  seqm: I('How to Define Journal Sequences Manually'),
  seqr: I('What happens when I enable sequencing in the rapid implementation spreadsheet?'),
  auto: I('Accounting Automation'),
  autolog: I('How can I provide users access to the log and output files for the accounting automation child processes?'),
  lk: I('Overview of Lookups'),
  lkvs: I("What's the difference between a lookup type and a value set?"),
  dff: I('Overview of Descriptive Flexfields'),
  fdff: I('Financial Descriptive Flexfields'),
  jdff: I('Example of Additional Journal Information with Descriptive Flexfields Based on Ledger or Account Value'),
  dnv: I('Date and Number Validations for General Ledger Descriptive Flexfields'),
  po: I('Overview of Profile Options'),
  poh: I('Hierarchy in Profile Levels'),
  faa: S('oafrm', 'Financial Application Administrator (Job Role)'),
  sched: I("Create and Use a Processing Schedule That's Based on an Accounting Calendar"),
};

FFA.topics['gl-2f-1'] = T(['freeze', 'excl', 'imp', 'single', 'apcons', 'faa'], c => ({
  learn: `<ul><li>What journal sources and categories control.</li><li>The source and category options documented by Oracle.</li></ul>`,
  concept: `<p>A [[Journal source|journal source]] says where a journal came from (Manual, Spreadsheet, Payables…); a [[Journal category|journal category]] says what kind of entry it is (Accrual, Adjustment…). Setup lives in <b>Manage Journal Sources</b> and <b>Manage Journal Categories</b>. Many GL options key off them: approval, AutoPost, reversal criteria, sequencing and conversion rules.</p>`,
  process: `<ol><li>Review predefined sources and categories before creating new ones.</li><li>Create sources for each legacy or third-party feed you import${c('imp')}.</li><li>Create categories for your own entry types (e.g. Provision).</li><li>Set the options below.</li></ol>`,
  config: `
    <p><b>Manage Journal Sources</b></p>
    <table><tr><th>Option</th><th>What it does</th><th>Values</th><th>Downstream impact</th></tr>
      <tr><td>Freeze Journals</td><td>Stops edits to journals imported from this source${c('freeze')}</td><td>Yes; Partial - Allow Import Correction Only (no edits on journal pages, edits allowed in the import correction spreadsheet)</td><td>Keeps subledger and GL in step</td></tr>
      <tr><td>Import Using Key</td><td>Identifies the source by a language-independent key${c('imp')}</td><td>Check box</td><td>Recommended when importing in a foreign language</td></tr>
      <tr><td>Limit Journal to Single Currency</td><td>One currency per journal${c('single')}</td><td>Check box (also needs the ledger option)</td><td>Not available for Allocations, AutoCopy, Balance Transfer, Closing Journal, Revaluation</td></tr>
      <tr><td>Journal approval</td><td>Source must be enabled for approval as well as the ledger${c('apcons')}</td><td>Check box</td><td>Don't enable for subledger sources${c('apcons')}</td></tr></table>
    <p><b>Manage Journal Categories</b></p>
    <table><tr><th>Option</th><th>What it does</th><th>Downstream impact</th></tr>
      <tr><td>Exclude from Manual Journal Entry</td><td>Hides the category on Create Journal and the Create Journal spreadsheet${c('excl')}</td><td>Still usable for imported journals and visible on Manage Journals; you may need to sign out and back in</td></tr></table>`,
  example: `<p>Vision India creates source <b>Legacy Payroll</b> (Freeze Journals = Yes, Import Using Key on) and category <b>Provision</b>. Category <b>Payroll Accrual</b> is excluded from manual entry so only the payroll feed uses it.</p>`,
  gotchas: `<ul><li>The Partial option still lets users fix import errors in the correction spreadsheet${c('freeze')}.</li></ul>`,
  security: `<p>The Financial Application Administrator job role holds the General Accounting Functional Administration duty, with the Manage Journal Sources and Manage Journal Categories privileges${c('faa')} (see 2H.3).</p>`,
  takeaways: `<ul><li>Sources and categories drive many other options.</li><li>Freeze imported sources to protect reconciliation.</li></ul>`,
}));

FFA.topics['gl-2f-2'] = T(['slo', 'apcons', 'wf', 'wfss', 'wfmg', 'tmpl', 'notif', 'bip'], c => ({
  learn: `<ul><li>The setup steps for journal approval (usage is in 1B).</li><li>Spreadsheet-based workflow rules.</li><li>Configurable notifications.</li></ul>`,
  concept: `<p>Approval needs three things: ledger option <b>Enable journal approval</b>${c('slo')}, approval enabled on the journal source${c('apcons')}, and rules. Rules are managed in BPM Worklist or, more simply, with the <b>Simplified Workflow Rules Configuration</b> spreadsheet for General Ledger Journal Approval${c('wfss')}.</p>`,
  process: `<ol>
    <li>Opt in to <b>Approval Routing Administration</b>: Offerings → Financials → Opt In Features${c('wfmg')}; this makes Manage Task Configurations and Manage Approval Groups available in Application Extensions${c('wf')}.</li>
    <li>Setup and Maintenance → Financials → Application Extensions → <b>Manage Workflow Rules in Spreadsheet</b>${c('wfmg')}.</li>
    <li>Download a template: Journal Approval Basic Template, Sample Template 1 or Sample Template 2${c('tmpl')}.</li>
    <li>Define rules on the Workflow Rules sheet, click <b>Generate Rule File</b> on the Instructions sheet, upload, verify${c('wfss')}${c('wfmg')}.</li>
    <li>Optionally adjust notifications (configurable workflow notifications, Analytics Publisher)${c('notif')}${c('bip')}.</li></ol>`,
  config: `<table><tr><th>Item</th><th>Rule</th></tr>
    <tr><td>Excel version</td><td>MS Excel 2016 required${c('wfss')}</td></tr>
    <tr><td>Upload</td><td>Every successful upload <b>overrides</b> all existing rules for the workflow${c('wfss')}</td></tr>
    <tr><td>Maintenance</td><td>Once you use the templates, keep using the spreadsheet method${c('wfss')}</td></tr>
    <tr><td>Reset</td><td>Uploading the Basic Template rule resets approval to the predefined state${c('tmpl')}</td></tr>
    <tr><td>Rule blocks</td><td>Name blocks, run approvals in parallel, enable/disable rules and blocks, multiple actions per condition${c('wfss')}</td></tr></table>`,
  example: `<p>Vision India downloads Sample Template 1, sets amount levels (see 1B approval example), uploads, then submits a ₹25 lakh test journal to confirm one level of approval.</p>`,
  gotchas: `<ul><li>Keep a copy of the current rule file: the next upload replaces everything${c('wfss')}.</li><li>Approval Routing Administration must be enabled first${c('wfmg')}.</li></ul>`,
  security: `<p>Sign in as a Financial Application Administrator to manage workflow rules${c('wfmg')}. Track tasks in the Transaction Console work area${c('wf')}.</p>`,
  takeaways: `<ul><li>Ledger + source + rules.</li><li>Spreadsheet upload replaces all rules.</li></ul>`,
}));

FFA.topics['gl-2f-3'] = T(['apset', 'rev', 'revw', 'slo'], c => ({
  learn: `<ul><li>How to set up journal reversal criteria sets and reversal synchronization.</li><li>Where AutoPost criteria sets fit.</li></ul>`,
  concept: `<p>A <b>journal reversal criteria set</b> lists every journal category with default reversal settings, and can be shared by many ledgers. It defaults reversal period and method on new journals (UI and Create Journal spreadsheet) and decides which journals the AutoReverse process picks${c('rev')}. AutoPost criteria sets decide which journals post automatically (detail in 1B)${c('apset')}.</p>`,
  process: `<ol><li>Setup and Maintenance → Financials → General Ledger → <b>Manage Journal Reversal Criteria Sets</b>${c('rev')}.</li><li>Set values per category (table).</li><li>Assign the set in <b>Specify Ledger Options</b>; optionally enable Run AutoReverse After Open Period and Synchronize Reversals Between Primary and Secondary Ledgers${c('rev')}.</li><li>Create AutoPost criteria sets in <b>Manage AutoPost Criteria Sets</b>${c('apset')}.</li></ol>`,
  config: `<p><b>Journal reversal criteria set</b>${c('rev')}</p>
    <table><tr><th>Setting</th><th>Values</th><th>Notes</th></tr>
      <tr><td>Reversal Period</td><td>No Default, Same Period, Next Period, Next Nonadjusting Period, Next Day, Same Day</td><td>Next Day and Same Day are for average balance ledgers only (otherwise act as No Default)</td></tr>
      <tr><td>Reversal Date</td><td>First Day, Next Day, Last Day</td><td>Average balance ledgers only; required with Next Nonadjusting Period, Next Period or Same Period</td></tr>
      <tr><td>Reversal Method</td><td>Change Sign, Switch Debit or Credit</td><td>Journal default is Switch Debit or Credit</td></tr>
      <tr><td>Automatic Reversal Option</td><td>None, Reverse Automatically, Reverse and Post Automatically</td><td>Used by AutoReverse; Reverse and Post bypasses approval</td></tr></table>
    <p><b>Ledger options</b>${c('rev')}: Run AutoReverse After Open Period (submits with reversal period All; don't use if you reverse on the last day of the month, schedule AutoReverse Journals instead); Synchronize Reversals Between Primary and Secondary Ledgers (recommended with secondary ledgers; Journal or Subledger level).</p>`,
  flow: [['Criteria set', 'Per category defaults'], ['Assign to ledger', 'Specify Ledger Options'], ['Journal entry', 'Reversal period/method defaulted'], ['AutoReverse', 'On open period or scheduled'], ['Post', 'Automatically or via AutoPost']],
  example: `<p>Vision Group criteria set: category Accrual → Next Period, Switch Debit or Credit, Reverse and Post Automatically; category Provision → No Default, Reverse Automatically. Shared by all three ledgers; Run AutoReverse After Open Period on.</p>`,
  gotchas: `<ul><li>Reversals with Reverse Automatically still need posting (manually or by AutoPost) and count as approved${c('rev')}.</li><li>AutoPost run by the reversal process posts only its own reversals${c('rev')}.</li><li>Only reversible journals are picked${c('revw')}.</li></ul>`,
  takeaways: `<ul><li>One criteria set, many ledgers.</li><li>Synchronize reversals when you have secondary ledgers.</li></ul>`,
}));

FFA.topics['gl-2f-4'] = T(['seq', 'seqm', 'seqr'], c => ({
  learn: `<ul><li>Accounting vs reporting sequences.</li><li>How to create sequences and assignments.</li></ul>`,
  concept: `<p>Gapless journal numbering is a legal requirement in some countries, especially in Europe, Asia and Latin America${c('seq')}.</p>
    <table><tr><th>Type</th><th>Assigned when</th></tr>
      <tr><td>Accounting sequence</td><td>Journals are posted, or subledger accounting runs</td></tr>
      <tr><td>Reporting sequence</td><td>The GL period is closed (gapless and chronological)</td></tr></table>
    <p>Sequences can be by ledger or by legal entity; reporting currencies need their own sequences${c('seq')}.</p>`,
  process: `<ol><li><b>Manage Accounting and Reporting Sequences</b> → Sequences tab: name, description, at least one version (Effective Start Date, End Date, Initial Number)${c('seqm')}.</li><li>Sequencing Assignments tab: create the assignment (fields below)${c('seqm')}.</li><li>Add exceptions (different sequence for some sources/categories) or exclusions (e.g. statistical journals)${c('seqm')}.</li></ol>`,
  config: `<table><tr><th>Field</th><th>What it does</th></tr>
    <tr><td>Ledger / Legal Entity</td><td>Legal Entity appears when the Sequence By ledger option is Legal Entity</td></tr>
    <tr><td>Journal Entry Type</td><td>General Ledger or Subledger</td></tr>
    <tr><td>Sequencing Event</td><td>Posting or Subledger Accounting (accounting sequence); Period Close (reporting sequence)</td></tr>
    <tr><td>Sequence Validation Date</td><td>Accounting Date or Reference Date</td></tr>
    <tr><td>Require Assignment for All Journals</td><td>Every journal must hit an assignment, exception or exclusion</td></tr>
    <tr><td>Fiscal Balancing Segment Values</td><td>Which balancing segment values reporting sequences use</td></tr>
    <tr><td>Journal Source / Category, Accounting Event / Entry Type, Document Category</td><td>Filters for what is sequenced</td></tr></table>
    <p>All fields from${c('seqm')}.</p>`,
  example: `<p>Vision Gulf: an accounting sequence "VG-GL-2026" starting at 1, assigned to the Vision Gulf ledger, General Ledger entries, event Posting, validation date Accounting Date, with an exclusion for statistical journals. Whether UAE law requires this is a local-adviser question.</p>`,
  gotchas: `<ul><li>Rapid implementation can create sequences; some countries (Spain, Italy) default to legal entity level, and Italy gets both accounting and reporting sequences${c('seqr')}.</li><li>The Edit Sequences page shows the last number used${c('seqm')}.</li></ul>`,
  takeaways: `<ul><li>Accounting at posting, reporting at close.</li><li>Use exclusions for non-financial journals.</li></ul>`,
}));

FFA.topics['gl-2f-5'] = T(['auto', 'autolog'], c => ({
  learn: `<ul><li>What accounting automation runs.</li><li>Every setting on Manage Accounting Automation.</li></ul>`,
  concept: `<p>Accounting automation runs daily rates import, accounting creation, journal import and posting end to end, and emails exceptions${c('auto')}.</p>`,
  process: `<ol><li>Setup and Maintenance → Financials → General Ledger → <b>Manage Accounting Automation</b>${c('auto')}.</li><li>Set general settings, error notifications and exclusions.</li><li>Grant log/output access if needed: in the Security Console, a data security policy on ESS_REQUEST_HISTORY with actions ESS_REQUEST_READ and ESS_REQUEST_OUTPUTREAD (ESS_REQUEST_CANCEL to cancel)${c('autolog')}.</li></ol>`,
  config: `<table><tr><th>Setting</th><th>What it does</th><th>Notes</th></tr>
    <tr><td>Enable Automation</td><td>Turns it on for all ledgers (primary, secondary, Journal/Subledger reporting currencies)</td><td>—</td></tr>
    <tr><td>Scheduled Submission Time</td><td>Run time and daily email time</td><td>Up to three more runs a day (every six hours) if transactions are pending</td></tr>
    <tr><td>Notification Preference</td><td>User or Role</td><td>User: by ledger/ledger set, error category, source. Role: by error category and source</td></tr>
    <tr><td>Default User / Role to Notify</td><td>Gets every run's summary</td><td>Always notified</td></tr>
    <tr><td>Error Notifications</td><td>Extra recipients per combination</td><td>Ledger Any or No Ledger for things like daily rates import</td></tr>
    <tr><td>Accounting Automation Exclusions</td><td>Exclude sources, ledgers or ledger sets</td><td>A ledger set excludes its primary ledgers and their secondaries/reporting currencies</td></tr></table>
    <p>Error categories: Account Mapping, Account Status, Approval, Balancing, Budgetary Control, Critical Error, Currency Conversion, Journal Interface, Period Status, Subledger Transaction Data, System Error, Warning, Other${c('auto')}.</p>`,
  example: `<p>Vision Group enables automation at 22:00 with Role notification: GL accountants get Balancing and Currency Conversion errors; the payables team gets Subledger Transaction Data errors for the Payables source.</p>`,
  gotchas: `<ul><li>Transactions created before automation was enabled aren't processed unless their accounting date is on or after the enable date${c('auto')}.</li><li>Incomplete batches aren't posted${c('auto')}.</li></ul>`,
  reports: `<p>Emails: Posted Transactions Summary, Automation Errors Summary, Pending Approvals Summary, Automation Errors Details, Pending Approvals Details${c('auto')}.</p>`,
  takeaways: `<ul><li>One page automates the daily accounting loop.</li><li>Route errors by category to the right team.</li></ul>`,
}));

FFA.topics['gl-2f-6'] = T(['lk', 'lkvs', 'dff', 'fdff', 'jdff', 'dnv', 'po', 'poh'], c => ({
  learn: `<ul><li>Lookups and their configuration levels.</li><li>GL descriptive flexfields, with a ledger-based context example.</li><li>Profile option levels.</li></ul>`,
  concept: `<p><b>Lookups</b> are lists of values: a lookup type with codes, translated meanings and optional tags${c('lk')}. A lookup type is a static list; a table-validated value set can be dynamic${c('lkvs')}. A [[Descriptive flexfield|descriptive flexfield]] adds extra fields to a business object; segments are global, context, or context-sensitive${c('dff')}${c('fdff')}. <b>Profile options</b> centrally manage UI settings and application behaviour${c('po')}.</p>`,
  config: `
    <p><b>Lookup configuration levels</b>${c('lk')}</p>
    <table><tr><th>Task</th><th>User</th><th>Extensible</th><th>System</th></tr>
      <tr><td>Delete lookup type</td><td>Yes</td><td>No</td><td>No</td></tr>
      <tr><td>Insert codes</td><td>Yes</td><td>Yes</td><td>No</td></tr>
      <tr><td>Update dates / enable, delete codes</td><td>Yes</td><td>Only non-predefined codes</td><td>No</td></tr>
      <tr><td>Update tags, module</td><td>Yes</td><td>No</td><td>No</td></tr></table>
    <p>New lookup types default to User; the level can't be changed once set. No spaces in codes (use _)${c('lk')}.</p>
    <p><b>Journal DFF by ledger</b>${c('jdff')}: in <b>Manage General Ledger Descriptive Flexfields</b>, open Journal Lines (GL_JE_LINES); set the context segment to default from the Ledger ID parameter; create a context per ledger ID with required context-sensitive segments. GL flexfields such as GL_ACCESS_SETS, GL_CAPTURED_INFO, GL_CODE_COMBINATIONS, GL_DAILY_RATES support date and number validations${c('dnv')}.</p>
    <p><b>Profile options</b>${c('po')}${c('poh')}: Manage Profile Options (create/modify), Manage Profile Categories, Manage Administrator Profile Values (set values). Levels: Site (lowest) and User (highest); the highest enabled level wins.</p>`,
  example: `<p>Vision India must record a GST invoice reference on journal lines: a Journal Lines context for Vision India's ledger ID with a required "GST Reference" segment. Vision US and Vision Gulf see nothing extra. Deploy the flexfield after the change.</p>`,
  gotchas: `<ul><li>A lookup a product depends on must be system or extensible${c('lk')}.</li><li>User-level profile values override site level${c('poh')}.</li></ul>`,
  takeaways: `<ul><li>Lookups: check the configuration level before planning changes.</li><li>Use ledger- or account-based DFF contexts for targeted extra data.</li></ul>`,
}));

FFA.topics['gl-2f-7'] = T(['sched'], c => ({
  learn: `<ul><li>How to run processes on your accounting calendar.</li></ul>`,
  concept: `<p>With a nonstandard calendar (e.g. 4-4-5), "last day of the month" scheduling doesn't match period end. A <b>processing schedule</b> based on an accounting calendar runs processes such as Generate General Ledger Allocations on that calendar${c('sched')}.</p>`,
  process: `<ol><li>Setup and Maintenance → Financials → General Ledger → <b>Manage Processing Schedules</b>${c('sched')}.</li><li>Add Row; enter a name; select the accounting calendar; accept or change Run Day and Time; save${c('sched')}.</li><li>Select the schedule when scheduling a process on the Scheduled Processes page${c('sched')}.</li></ol>`,
  config: `<table><tr><th>Field</th><th>What it does</th></tr><tr><td>Name</td><td>Schedule name</td></tr><tr><td>Accounting Calendar</td><td>Calendar whose periods drive the run</td></tr><tr><td>Run Day, Time</td><td>When in the period it runs (defaults offered)</td></tr></table>`,
  example: `<p>All Vision Group calendars are monthly, so a schedule isn't needed. A retail subsidiary on 4-4-5 would use one so allocations run at each 4-4-5 period end.</p>`,
  takeaways: `<ul><li>Calendar-based schedules keep periodic processes aligned to period ends.</li></ul>`,
}));
})();
