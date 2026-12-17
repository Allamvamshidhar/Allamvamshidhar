// Section 2C: Chart of accounts configuration (gl-2c-1 to gl-2c-9).
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const I = t => S('faigl', t);
const SRC = {
  kff: I('Overview of Key Flexfields'),
  plan: I('Considerations for Planning Key Flexfields'),
  thick: I('Thick Versus Thin General Ledger'),
  comp: I('Chart of Accounts Components'),
  future: I('How can I use future accounting segments?'),
  vs: I('Value Sets for Charts of Accounts'),
  vsc: I('Create a Value Set for Your Chart of Accounts'),
  inst: I('Example of One Chart of Accounts Structure with Many Instances'),
  stc: I('Create a Chart of Accounts Structure and Instance'),
  bal: I('Overview of Balancing Segments'),
  mbal: I('Considerations for Multiple Balancing Segments'),
  dep: I('Overview of Flexfield Deployment'),
  depst: I('How Flexfield Deployment Status is Calculated'),
  bi: I('Considerations for Enabling Key Flexfield Segments for Business Intelligence'),
  rvs: I('Chart of Accounts Segments Dependency Management Using Related Value Sets'),
  rvsc: I('How to Create Related Value Sets for a Chart of Accounts'),
  tree: I('Account Hierarchy Trees'),
  hcons: I('Considerations for Using Account Hierarchies'),
  pub: I('Publish an Account Hierarchy'),
  hmaint: I('Overview of Account Hierarchy Maintenance'),
  hfbdi: I('How Segment Value and Hierarchy Import Data Is Processed'),
  combo: I('Overview of Account Combinations'),
  alias: I('Account Aliases'),
  cvr: I('Overview of Cross-Validation Rules in General Ledger'),
  cvrc: I('Considerations for Cross-Validation Rules'),
  cset: I('Overview of Cross-Validation Combination Sets in General Ledger'),
  cstype: I('Types of Combination Sets'),
  csst: I('Statuses of Combination Sets'),
  map: I('Segment Rules and Account Rules for Chart of Accounts Mapping'),
  mappg: I('Overview of the Chart of Accounts Mapping Page'),
  mapov: I('When do account rules override segment rules in a chart of accounts mapping?'),
};

FFA.topics['gl-2c-1'] = T(['kff', 'plan', 'thick', 'comp', 'future'], c => ({
  learn: `<ul><li>What a key flexfield is and why the chart of accounts is one.</li><li>How to plan segments.</li><li>Thick vs thin general ledger.</li></ul>`,
  concept: `
    <p>A <b>key flexfield</b> captures a multi-part code (account, part number) as segments; behind the scenes each full code is one row in a combinations table with a unique ID${c('kff')}. The [[Chart of accounts|chart of accounts]] is the Accounting key flexfield: segments with value sets, [[Segment label|labels]], security and cross-validation rules${c('comp')}.</p>
    <table><tr><th></th><th>Thin GL</th><th>Thick GL</th></tr>
      <tr><td>Segments</td><td>Few; statutory-level accounts; cost centres at functional level; no BU/division/product</td><td>Segments for every aspect, many values</td></tr>
      <tr><td>Posting</td><td>Infrequent</td><td>Frequent, detailed from subledgers</td></tr>
      <tr><td>Analysis</td><td>In subledgers / other systems (e.g. retail POS, projects)</td><td>Directly in GL</td></tr></table>
    <p>Most implementations sit between; a thick primary and thin secondary ledger is another option${c('thick')}.</p>`,
  process: `<ol><li>Decide purpose, number, order and length of segments${c('plan')}.</li><li>Make each reporting dimension a distinct segment${c('plan')}.</li><li>Create value sets before configuring the flexfield${c('plan')}.</li><li>Add one spare future segment with a single default value; every segment is required${c('future')}.</li></ol>`,
  example: `<p>Vision Group's chart: Company (3) – Cost Centre (4) – Account (5) – Product (3) – Intercompany (3) – Future (4, default 0000). E.g. 101-1100-62100-000-000-0000.</p>`,
  gotchas: `<ul><li>Size for growth: a 3-character cost centre allows 1,000 values vs 100 for 2 characters${c('plan')}.</li><li>Table-validated value sets with ID columns and translated independent/dependent value sets aren't supported in key flexfields${c('plan')}.</li></ul>`,
  takeaways: `<ul><li>COA = Accounting key flexfield.</li><li>Plan segments for reporting and growth.</li><li>Choose thick or thin deliberately.</li></ul>`,
}));

FFA.topics['gl-2c-2'] = T(['vs', 'vsc', 'comp'], c => ({
  learn: `<ul><li>Value set choices for chart of accounts segments.</li><li>Value attributes, especially account type.</li></ul>`,
  concept: `<p>A [[Value set|value set]] is the container of valid values for a segment; one value set can serve several segments or charts${c('comp')}${c('vsc')}.</p>`,
  config: `
    <p><b>Manage Chart of Accounts Value Sets</b>${c('vs')}${c('vsc')}</p>
    <table><tr><th>Field</th><th>Allowed values</th><th>Rule</th></tr>
      <tr><td>Module</td><td>General Ledger</td><td>Tags it for accounting use</td></tr>
      <tr><td>Validation Type</td><td>Independent (Table possible)</td><td><b>Use Independent</b> for accounting; dependent isn't supported</td></tr>
      <tr><td>Value Data Type / Subtype</td><td>Character / Text</td><td>Required</td></tr>
      <tr><td>Maximum Length</td><td>Segment length</td><td>Uppercase only or zero-filled numeric recommended</td></tr>
      <tr><td>Enable Security + data security resource name</td><td>On/off</td><td>Needed for segment value security (2H.2)</td></tr></table>
    <p><b>Value attributes</b> (Manage Values)${c('vs')}:</p>
    <table><tr><th>Attribute</th><th>Use</th></tr>
      <tr><td>Enabled, Start/End Date</td><td>Validity</td></tr>
      <tr><td>Summary, Allow Posting</td><td>Parent vs postable</td></tr>
      <tr><td>Account Type (natural account)</td><td>Asset, Liability, Owner's Equity, Revenue, Expense</td></tr>
      <tr><td>Third Party Control Account</td><td>Requires third-party info; blocks manual journals</td></tr>
      <tr><td>Reconcile, Financial Category</td><td>Clearing reconciliation; OTBI grouping</td></tr>
      <tr><td>Allow Budgeting</td><td>Reserved for future use</td></tr></table>`,
  example: `<p>Vision Group's Account value set: Independent, Character, length 5. 62100 Travel = Expense, Allow Posting Yes; 21100 AP Liability = Liability, Third Party Control Account = Supplier.</p>`,
  gotchas: `<ul><li>A wrong account type misstates statements and year-end close (balances wrongly zeroed or carried forward)${c('vs')}.</li><li>Manual journals can't post to third-party control accounts${c('vs')}.</li></ul>`,
  takeaways: `<ul><li>Independent, Character, sized right.</li><li>Get account types right before use.</li></ul>`,
}));

FFA.topics['gl-2c-3'] = T(['inst', 'stc', 'comp', 'bal', 'mbal'], c => ({
  learn: `<ul><li>Structure vs instance.</li><li>Creating them step by step.</li><li>Segment labels and multiple balancing segments.</li></ul>`,
  concept: `<p>A <b>structure</b> fixes segments, order, length, prompts and labels. An <b>instance</b> inherits the structure and can override value sets, assign hierarchies (tree codes) and enable dynamic insertion. Several instances can share a structure${c('inst')}${c('stc')}.</p>
    <table><tr><th>Label</th><th>Meaning</th></tr>
      <tr><td>Primary Balancing (required)</td><td>Journals balance by this value; secured only by data access sets${c('comp')}${c('bal')}</td></tr>
      <tr><td>Second / Third Balancing</td><td>Optional finer balancing (e.g. cost centre)${c('mbal')}</td></tr>
      <tr><td>Natural Account (required)</td><td>Account type, year-end close${c('comp')}</td></tr>
      <tr><td>Cost Center</td><td>Required for Assets and Expenses approval limits${c('comp')}</td></tr>
      <tr><td>Intercompany</td><td>Intercompany balancing${c('comp')}</td></tr></table>`,
  config: `
    <p><b>Manage Chart of Accounts Structures</b> → Manage Structures → Create${c('stc')}: structure code, name, delimiter; per segment: Segment Code, Name, Sequence Number, Prompt, Short Prompt, Display Width, Column Name, Default Value Set Code, Segment Label.</p>
    <p><b>Manage Chart of Accounts Structure Instances</b> → Create${c('stc')}: instance code, name, <b>Dynamic combination creation allowed</b>, structure; per segment: Required, Displayed, BI enabled, value set. Then <b>Deploy Flexfield</b>.</p>`,
  flow: [['Value sets'], ['Structure', 'Segments + labels'], ['Instance', 'Value sets, trees, dynamic insertion'], ['Deploy']],
  example: `<p>Vision Group uses one structure and one instance for all three ledgers, with primary balancing = Company and second balancing = Cost Centre for cost-centre balance sheets.</p>`,
  gotchas: `<ul><li>Primary Balancing and Natural Account labels can't share a segment with other labels${c('stc')}.</li><li>Balancing segment labels apply from the beginning of time; adding one later needs extensive manual adjustment${c('mbal')}.</li><li>Never disable a balancing segment or remove its label; no validation stops wrong label assignments, so check before use${c('mbal')}.</li><li>Set Required and Displayed on all segments, including future ones${c('stc')}.</li></ul>`,
  takeaways: `<ul><li>Structure = shape; instance = values and options.</li><li>Labels are permanent decisions.</li></ul>`,
}));

FFA.topics['gl-2c-4'] = T(['dep', 'depst', 'bi', 'stc'], c => ({
  learn: `<ul><li>Why flexfields must be deployed.</li><li>Deployment statuses.</li><li>BI-enabled segments.</li></ul>`,
  concept: `<p>Deployment generates the objects that render the flexfield on pages and in services. After any change, deploy so users see it; sign out and in to see production changes${c('dep')}.</p>
    <table><tr><th>Status</th><th>Meaning</th></tr>
      <tr><td>Edited</td><td>Changed (or never deployed) since last deployment${c('depst')}</td></tr>
      <tr><td>Deployed to Sandbox</td><td>Deployed to a sandbox for testing${c('depst')}</td></tr>
      <tr><td>Deployed</td><td>Deployed to mainline metadata${c('depst')}</td></tr>
      <tr><td>Error</td><td>Deployment failed${c('depst')}</td></tr>
      <tr><td>Patched</td><td>Changed by a patch${c('depst')}</td></tr></table>`,
  process: `<p>Deploy from Manage Chart of Accounts Structure Instances (Deploy Flexfield)${c('stc')}. For BI-enabled segments, run <b>Import Oracle Data Extensions for Transactional Business Intelligence</b> after deployment${c('bi')}.</p>`,
  gotchas: `<ul><li>Changing a value set used by the flexfield also sets status to Edited${c('depst')}.</li><li>BI enabled is only valid on segments with labels${c('stc')}.</li></ul>`,
  takeaways: `<ul><li>Change → deploy → check status Deployed.</li></ul>`,
}));

FFA.topics['gl-2c-5'] = T(['rvs', 'rvsc'], c => ({
  learn: `<ul><li>What related value sets do.</li><li>How to set them up.</li><li>When to use them instead of cross-validation rules.</li></ul>`,
  concept: `<p>A related value set links values of two Independent value sets so a later segment only lists values valid for an earlier one (e.g. Company → Division). It reduces bad combinations and is faster than many cross-validation rules${c('rvs')}.</p>`,
  process: `<ol><li>Manage Chart of Accounts Value Sets → find either value set → Related Value Sets tab → Actions → Create${c('rvsc')}.</li><li>Select the related value set, save, add value pairs${c('rvsc')}.</li><li>Enable the relationship only after all values are mapped${c('rvsc')}.</li><li>Redeploy the chart of accounts (not needed for later value additions)${c('rvsc')}.</li></ol>`,
  example: `<p>Vision Gulf (301) sells only products 100 and 200; India (101) sells all. A Company → Product relationship filters the Product list on journals.</p>`,
  gotchas: `<ul><li>The controlling segment must come earlier in the segment order${c('rvs')}.</li><li>Use different value sets for Company and Intercompany if you relate them${c('rvs')}.</li></ul>`,
  takeaways: `<ul><li>Use related value sets for simple pairwise dependencies.</li><li>Map all values, then enable, then deploy.</li></ul>`,
}));

FFA.topics['gl-2c-6'] = T(['tree', 'hcons', 'pub', 'hmaint', 'hfbdi'], c => ({
  learn: `<ul><li>Account hierarchies as trees and versions.</li><li>Which features need which hierarchy.</li><li>Publishing and maintaining.</li></ul>`,
  concept: `<p>An account hierarchy is a tree with versions over time; a value can be in many trees for different audiences${c('tree')}.</p>
    <table><tr><th>Use</th><th>Requirement</th></tr>
      <tr><td>Financial reporting, allocations</td><td>Publish to Essbase; no child rolling up to two parents${c('hcons')}</td></tr>
      <tr><td>Cross-validation, revaluation, COA mapping, primary balancing segment data access sets</td><td>One hierarchy per segment associated with the chart of accounts instance${c('hcons')}</td></tr></table>`,
  process: `<ol><li>Create via Manage Account Hierarchies, rapid implementation, or Import Segment Values and Hierarchies FBDI${c('hfbdi')}.</li><li>After any change run <b>Publish Account Hierarchies</b>, <b>Maintain GL Value Sets</b> and <b>Maintain Chart of Account Hierarchies</b>${c('pub')}.</li><li>Maintenance: copy the current version for audit history, change the current version, keep both published${c('hmaint')}.</li></ol>`,
  example: `<p>Vision Group's "Group Companies" tree: All → India (101) / Americas (201) / Middle East (301), published for reports; a separate "Statutory" tree groups India's cost centres by state.</p>`,
  gotchas: `<ul><li>Only one hierarchy per segment can be associated with a chart of accounts instance${c('hcons')}.</li><li>Changing versions without care breaks member paths in reports and allocations${c('hmaint')}.</li></ul>`,
  takeaways: `<ul><li>Trees + versions.</li><li>Publish after every change.</li></ul>`,
}));

FFA.topics['gl-2c-7'] = T(['combo', 'inst', 'alias'], c => ({
  learn: `<ul><li>Account combinations and their attributes.</li><li>Dynamic insertion.</li><li>Shorthand aliases.</li></ul>`,
  concept: `<p>An [[Account combination|account combination]] is a full set of segment values. Combinations are enabled when created, can't be deleted, and are discontinued by disabling or end dating${c('combo')}. <b>Dynamic insertion</b> creates a combination the first time it's used; cross-validation rules stop invalid ones${c('inst')}.</p>`,
  config: `<table><tr><th>Attribute (Manage Account Combinations)</th><th>Use</th></tr>
    <tr><td>Type</td><td>Asset, Liability, Revenue, Expense, Owner's Equity${c('combo')}</td></tr>
    <tr><td>From / To Dates</td><td>Enable or disable on a date${c('combo')}</td></tr>
    <tr><td>Allow Posting</td><td>Use in journals${c('combo')}</td></tr>
    <tr><td>Alternative Account</td><td>Replacement when this one is disabled${c('combo')}</td></tr></table>
    <p><b>Aliases</b>: enable <b>Shorthand alias enabled</b> on the instance; aliases represent full or partial accounts on journal lines, the journal spreadsheet, alternate account and intercompany pages${c('alias')}.</p>`,
  example: `<p>Vision India creates alias TRV-HYD = 101-1100-62100-000-000-0000 for Hyderabad finance travel.</p>`,
  gotchas: `<ul><li>Aliases don't work on Account Monitor or Inquire and Analyze Balances (cube based)${c('alias')}.</li><li>Recompile the instance after enabling aliases${c('alias')}.</li><li>Fix account types before creating combinations${c('combo')}.</li></ul>`,
  takeaways: `<ul><li>Combinations can't be deleted: disable.</li><li>Dynamic insertion + CVRs is the normal setup.</li></ul>`,
}));

FFA.topics['gl-2c-8'] = T(['cvr', 'cvrc', 'cset', 'cstype', 'csst'], c => ({
  learn: `<ul><li>Cross-validation rules: condition and validation filters.</li><li>Combination sets: Allow and Disallow.</li><li>What happens to existing combinations.</li></ul>`,
  concept: `<p>[[Cross-validation rule|Cross-validation rules]] decide which new combinations can be created: <i>if</i> the condition filter is met, the validation filter must be met${c('cvrc')}. <b>Combination sets</b> list valid (Allow) or invalid (Disallow) value combinations across 2–5 segments${c('cset')}${c('cstype')}. A new combination must pass all CVRs, combination sets and related value sets${c('cset')}.</p>`,
  config: `<table><tr><th>Item</th><th>Rule</th></tr>
    <tr><td>Manage Cross-Validation Rules (Financial Reporting Structures)</td><td>Create, edit, upload/download, import; FBDI for volume${c('cvr')}</td></tr>
    <tr><td>Rule design</td><td>Many simple rules, ideally two segments, with clear error messages${c('cvrc')}</td></tr>
    <tr><td>Combination set type</td><td>Allow or Disallow; only one type per set of validation segments${c('cstype')}</td></tr>
    <tr><td>Combination set status</td><td>Draft (deletable) → Active → Inactive / Obsolete${c('csst')}</td></tr>
    <tr><td>Auditing</td><td>Must be enabled to activate combination sets${c('cset')}</td></tr></table>`,
  example: `<p>Rule: if Company = 301 (Gulf) then Cost Centre must not be 5000–5999 (India-only R&D). Error: "Gulf can't use India R&D cost centres."</p>`,
  gotchas: `<ul><li>Existing enabled combinations stay valid after new rules; disable them yourself${c('cvrc')}${c('cset')}.</li><li>Define CVRs before combinations are created and used${c('cvrc')}.</li></ul>`,
  takeaways: `<ul><li>CVRs stop new bad combinations only.</li><li>Keep rules simple.</li></ul>`,
}));

FFA.topics['gl-2c-9'] = T(['map', 'mappg', 'mapov'], c => ({
  learn: `<ul><li>What chart of accounts mapping is used for.</li><li>Segment rules vs account rules.</li><li>Maintaining mappings.</li></ul>`,
  concept: `<p>A mapping correlates a source chart to a target chart. It's used by posting to secondary ledgers, by balance transfers and by cross-ledger transfers${c('map')}.</p>
    <table><tr><th>Rule type</th><th>How</th></tr>
      <tr><td>Segment rules</td><td>Per target segment: constant value, copy from source (identical values), or rollup rules (single value or hierarchical parent)${c('map')}</td></tr>
      <tr><td>Account rules</td><td>Full target combination from source values, ranges, or parents of balancing/natural account${c('map')}</td></tr></table>
    <p>Where both apply, <b>account rules win</b>${c('mapov')}.</p>`,
  process: `<p>Manage Chart of Accounts Mapping page: tabs for segment rules, account rules and multiple source segment rules; Actions to download unprocessed rules, upload and import rules from the Chart of Accounts Mapping Rules Import FBDI (segment rules only)${c('mappg')}${c('map')}.</p>`,
  example: `<p>Vision India's IFRS secondary ledger uses a local chart. Segment rules copy Company, roll up cost centres by parent, and an account rule maps 62100–62199 to local account 5410.</p>`,
  gotchas: `<ul><li>Hierarchical rollups follow the date-effective hierarchy version, so they maintain themselves${c('map')}.</li><li>Copy method needs identical values in both value sets${c('map')}.</li></ul>`,
  takeaways: `<ul><li>Segment rules broadly, account rules precisely.</li><li>Account rules override.</li></ul>`,
}));
})();
