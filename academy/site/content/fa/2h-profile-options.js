// Section 2H (Profile options, segregation of duties, override/revaluation enablement, aliases): fa-2h-1.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const I = t => S('faias', t);
const SRC = {
  po: I('Assets Profile Options'),
  sod: I('Segregation of Transaction Entry and Posting Duties'),
  prep: I('Define Roles for Transaction Preparers'),
  rev: I('Define Roles for Transaction Reviewers'),
  imp: I('Create and Enable the Asset Impairment Preparer Profile Option'),
  ovl: I('Enable the Allow Depreciation Override Lookup'),
  ovb: I('Enable Depreciation Override for Your Asset Book'),
  rvl: I('Enable the Allow Asset Revaluation Lookup'),
  rvb: I('Enable Revaluation for Your Book'),
  al: I('Enable Aliases for Asset Key Flexfields'),
  ak: I('Create an Asset Key Alias'),
  ac: I('Create a Category Alias'),
  aloc: I('Create a Location Alias'),
};

FFA.topics['fa-2h-1'] = T(Object.keys(SRC), c => ({
  learn: `<ul><li>The six Assets profile options and when to change them.</li><li>How to split preparing and posting asset transactions between two people.</li><li>The two-step switch-on for depreciation override and revaluation.</li><li>Aliases that shorten category, location and asset key entry.</li></ul>`,
  usecases: `<ul><li>Vision India's auditors want different people to enter and post asset transactions.</li><li>Vision US runs month-end depreciation in parallel to finish faster.</li><li>Vision Gulf revalues buildings, so it switches revaluation on for its corporate book.</li><li>Clerks type the alias HYD-HQ instead of four location segments.</li></ul>`,
  concept: `<p><b>Profile options</b> control processing and defaults, such as parallel requests, caching, batch size and the default book${c('po')}.</p>
    <p><b>Segregation of duties</b> is optional. A <i>preparer</i> creates transactions in draft and sets them to Review. A <i>reviewer</i> sees them read-only, posts them, or sends them back by changing the queue status to New. Reviewers can't create or edit transactions${c('sod')}. First opt in to the feature Segregation of Asset Transaction Entry and Transaction Posting Duties${c('sod')}.</p>
    <p><b>Depreciation override and revaluation</b> each need two switches. First add the book to a lookup, then tick the option on the book${c('ovl')}${c('ovb')}${c('rvl')}${c('rvb')}.</p>
    <p><b>Aliases</b> are short names for location, category or asset key combinations, for example HQ for headquarters. Every Assets transaction page and spreadsheet accepts them${c('al')}.</p>`,
  process: `<ol><li><b>Preparer role.</b> Copy the Asset Accounting Manager job role. Remove the Fixed Asset Transaction Management duty from the copy. Copy that duty as Custom Asset Transaction Entry Duty, remove its five Post privileges, and add it to the job role${c('prep')}.</li>
    <li><b>Reviewer role.</b> Copy the Asset Accounting Manager job role. Create Custom Asset Transaction Review Duty with the View Fixed Asset Addition, Adjustment, Transfer and Retirement privileges, then add it to the role${c('rev')}.</li>
    <li><b>Impairment preparer.</b> Manage Profile Options > New: code FA_IMPAIRMENT_PREPARER, display name Asset Impairment Preparer, application and module Assets. Enable and make it updatable at User level. Then, in Manage Fixed Assets Profile Options, set it to Y for each preparer user${c('imp')}.</li>
    <li><b>Override.</b> Manage Fixed Assets Lookups, type ORA_FA_ALLOW_OVERRIDE. Add a code equal to the book name (same case and spelling), with reference data set and Enabled. Then Manage Asset Books > Edit Book > Advanced Rules > tick Allow depreciation override${c('ovl')}${c('ovb')}.</li>
    <li><b>Revaluation.</b> Lookup type ORA_FA_ALLOW_REVAL. Add the book name as code, meaning and description, with Common Set and Enabled. Then on the book's Revaluation tab, enable Allow revaluation and choose Cost, Net book value or both${c('rvl')}${c('rvb')}.</li>
    <li><b>Aliases.</b> Manage Key Flexfields: find the flexfield code, open Manage Structure Instances, edit the instance, enable Shorthand alias enabled, and deploy. Then create aliases in Manage Asset Key Aliases, Manage Asset Category Aliases or Manage Asset Location Aliases${c('al')}${c('ak')}${c('ac')}${c('aloc')}.</li></ol>`,
  accounting: `<p>None of these settings creates journals. Segregation only changes who can post a transaction; the accounting is the same once it's posted${c('sod')}.</p>`,
  config: `<table><tr><th>Profile option</th><th>Default</th><th>Effect</th></tr>
    <tr><td>Parallel Request Number</td><td>1</td><td>1 to 20. Above 1 lets processes such as Depreciation run in parallel${c('po')}</td></tr>
    <tr><td>Timing Diagnostics</td><td>No</td><td>Prints timing messages in process logs for support${c('po')}</td></tr>
    <tr><td>Cache Sizing Factor</td><td>25</td><td>0 to 25. Higher keeps more setup data in cache; suits many methods, bonus rules and ceilings${c('po')}</td></tr>
    <tr><td>Depreciation Single</td><td>No</td><td>Yes resets the cache after every asset instead of every 20, so the log shows which asset failed${c('po')}</td></tr>
    <tr><td>Batch Size</td><td>200</td><td>Records per batch in mass transactions, 1 to 10,000${c('po')}</td></tr>
    <tr><td>Default Book</td><td>None</td><td>Book shown by default on Assets pages${c('po')}</td></tr></table>`,
  flow: [['Opt in', 'Segregation feature'], ['Custom roles', 'Preparer and reviewer'], ['Preparer', 'Draft, set to Review'], ['Reviewer', 'Post or send back to New']],
  example: `<p>Vision India gives clerk A the preparer role and the controller the reviewer role. A adds a 250,000 server and sets it to Review; the Submit button is disabled for A. The controller reviews it read-only and posts it${c('sod')}.</p>
    <p>Depreciation for Vision India fails on a few assets. The admin sets Depreciation Single to Yes, reruns Depreciation, reads the log to find the asset, fixes it, and sets the profile back to No${c('po')}.</p>`,
  gotchas: `<ul><li>Some transactions can't be segregated: adjust retirement, transfer reserve and other group asset transactions; capitalize CIP; change descriptive details; delete assets${c('sod')}.</li>
    <li>Don't enable Default status to Post for Payables invoice lines on a book or category where reviewers must review first${c('sod')}.</li>
    <li>FBDI mass transactions are reviewed in the template; the preparer loads them in Post status and the reviewer runs the post process${c('sod')}.</li>
    <li>Add to Asset lines: the preparer clicks Add to Asset and sets Review before the reviewer can post${c('sod')}.</li>
    <li>Impairment preparers are identified by the profile option, not by the custom duty role${c('imp')}.</li>
    <li>Suspend or resume depreciation can be reviewed and posted only through the spreadsheet${c('sod')}.</li>
    <li>The lookup code must match the book name exactly, including case${c('ovl')}.</li>
    <li>Allow revaluation can't be enabled until the lookup exists${c('rvb')}.</li>
    <li>Depreciation Single slows depreciation considerably; use it only temporarily${c('po')}.</li></ul>`,
  reports: `<p>Depreciation and mass process logs show timing details when Timing Diagnostics is on, and per-asset detail when Depreciation Single is on${c('po')}.</p>`,
  security: `<p>Both custom roles start from Asset Accounting Manager (ORA_FA_ASSET_ACCOUNTING_MANAGER_JOB). The preparer loses five Post privileges, including Post Fixed Asset Online Transactions and Post Mass Additions${c('prep')}${c('rev')}.</p>`,
  takeaways: `<ul><li>Six profile options; Depreciation Single is for troubleshooting only.</li><li>Segregation: opt in, then two custom roles, plus a profile for impairment preparers.</li><li>Override and revaluation: lookup first, then the book option.</li><li>Aliases: enable on the flexfield, deploy, then create.</li></ul>`,
}));
})();
