// Section 2E: Ledgers and accounting configuration (gl-2e-1 to gl-2e-8).
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const I = t => S('faigl', t);
const SRC = {
  psr: I('Primary Ledgers, Secondary Ledgers, and Reporting Currencies'),
  lebs: I('Ledgers, Legal Entities, Balancing Segments, and Business Units'),
  cpl: I('Create a Primary Ledger'),
  slo: I('Specify Ledger Options'),
  bycur: I('How You Require Manual Journals Balance by Entered Currency'),
  single: I('How You Limit a Journal to a Single Currency'),
  lang: I('How You Configure the Language for Subledger Journal Descriptions'),
  re: I('What happens if I change the retained earnings account?'),
  cta: I('What happens if I change the cumulative translation adjustment account?'),
  lepsl: I('Legal Entities and Primary and Secondary Ledgers'),
  asg: I('Assign Legal Entities and Balancing Segments'),
  rep: I('Legal Entity-Specific Secondary Ledgers with Controlled Replication from Primary Ledgers'),
  repc: I('Considerations for Using Controlled Replication from Primary Balancing Segment Values'),
  repen: I('Enable Replication by Primary Balancing Segment Values'),
  reprl: I('Define Primary Balancing Segment Value Conversion Rules'),
  repjn: I('How Journals Are Replicated by Primary Balancing Segment Values'),
  rcbal: I('How Balances for Reporting Currencies Are Calculated'),
  first: I('Overview of Opening First Period'),
  exist: I('Defining Reporting Currencies and Secondary Ledgers for Existing Primary or Secondary Ledgers'),
  biov: I('Overview of Balance Initialization Process'),
  biper: I('How Initialization Period Affects Balance Initialization Process'),
  bisteps: I('Initialize Balances in New Reporting Currencies or Secondary Ledgers'),
  bidet: I('Determine the Initialization Period'),
  biset: I('Set Up Balance Initialization'),
  bistop: I('Stop Journal Posting in Source Ledger'),
  biopen: I('Open Periods in New Target Ledgers'),
  birun: I('Run the Create Opening Balance Journals in Reporting Currency or Secondary Ledger Process'),
  bire: I('How Balance Initialization Affects Retained Earnings'),
  cube: I('GL Balance Cube Processes Run from User Interface'),
  lsex: I('Examples of Ledger Sets'),
  lscl: I('Ledger Set Classifications'),
  das: I('Data Access Set Security'),
};

FFA.topics['gl-2e-1'] = T(['psr', 'lebs'], c => ({
  learn: `<ul><li>The difference between primary ledgers, secondary ledgers and reporting currencies.</li><li>How many primary ledgers you need.</li><li>Which one to use for which reporting need.</li></ul>`,
  concept: `
    <p><b>The accounting idea:</b> a company has one official set of books. Sometimes it also needs a second view: under a different accounting standard (local GAAP vs IFRS), or in a different currency for the parent.</p>
    <p>A [[Primary ledger|primary ledger]] is the main record-keeping ledger: a [[Chart of accounts|chart of accounts]] + [[Accounting calendar|calendar]] + currency + [[Accounting method|accounting method]]${c('psr')}${c('lebs')}.</p>
    <p>A [[Secondary ledger|secondary ledger]] is optional, linked to a primary ledger for alternative accounting. It can differ in accounting method, chart of accounts, calendar, currency or processing options${c('psr')}. Different COA needs a chart of accounts mapping; different calendar uses a date mapping table; different currency needs currency conversion rules${c('lebs')}.</p>
    <p>A [[Reporting currency|reporting currency]] keeps the same ledger in an extra currency${c('psr')}.</p>
    <table><tr><th>Need</th><th>Use</th></tr>
      <tr><td>Separate country subsidiaries reporting to local authorities</td><td>One primary ledger per country (local currency, COA, calendar, method)${c('psr')}</td></tr>
      <tr><td>Only sales in other countries, managed centrally</td><td>One primary ledger, a balancing segment value per legal entity${c('lebs')}</td></tr>
      <tr><td>A different accounting standard</td><td>Secondary ledger (often Adjustment Only)${c('psr')}</td></tr>
      <tr><td>Infrequent translation to the parent currency</td><td>Standard translation, not a journal/subledger-level reporting currency${c('psr')}</td></tr>
      <tr><td>Unstable local currency, or EMU dual reporting</td><td>Journal or subledger level reporting currency${c('psr')}</td></tr></table>`,
  process: `<ol><li>Start from financial, legal and management reporting requirements${c('lebs')}.</li><li>Decide the number of primary ledgers (also consider year end, ownership percentages, local regulation and tax)${c('psr')}.</li><li>Add secondary ledgers and reporting currencies only for a real requirement.</li></ol>`,
  accounting: `<p>Subledger transactions post to the primary ledger and, depending on balance, subledger or journal level settings, to secondary ledgers and reporting currencies${c('psr')}.</p>`,
  example: `<p><b>Vision Group:</b> three primary ledgers, because India, the US and the UAE each need local books. Vision India (INR, April–March), Vision US (USD, Jan–Dec), Vision Gulf (AED, Jan–Dec). For group results in INR, the subsidiaries use translation (1C.6) or an INR reporting currency. If the parent's group standard differs from US GAAP, Vision US can add an Adjustment Only secondary ledger.</p>`,
  usecases: `<ul><li>US GAAP primary + IFRS adjustment-only secondary: less processing than a subledger-level secondary because only adjustments are held${c('psr')}.</li><li>A subsidiary in a country with an unstable currency managing the business in a stable reporting currency${c('psr')}.</li></ul>`,
  gotchas: `<ul><li>Oracle's tip: use the same currency for primary and secondary ledgers to avoid difficult reconciliations; use reporting currencies or translation for other currency views${c('psr')}.</li><li>Limiting the number of primary ledgers simplifies reporting because consolidation isn't required${c('lebs')}.</li></ul>`,
  takeaways: `<ul><li>Primary = official books (COA + calendar + currency + method).</li><li>Secondary = alternative accounting.</li><li>Reporting currency = same ledger, extra currency.</li></ul>`,
}));

FFA.topics['gl-2e-2'] = T(['cpl', 'slo', 'bycur', 'single', 'lang', 're', 'cta'], c => ({
  learn: `<ul><li>How to create a primary ledger and what you can't change afterwards.</li><li>Every section of Specify Ledger Options.</li></ul>`,
  concept: `<p>Creating the ledger fixes its four core attributes. <b>Specify Ledger Options</b> then sets how the ledger behaves: first open period, future periods, retained earnings, suspense, rounding, approval, reversal and intercompany. Primary and secondary ledgers use the same page${c('slo')}.</p>`,
  process: `<ol>
    <li>Setup and Maintenance → Financials → General Ledger → <b>Manage Primary Ledger</b> → Create${c('cpl')}.</li>
    <li>Enter Name, Description, Chart of Accounts, Accounting Calendar, Currency, Accounting Method; Save and Close${c('cpl')}.</li>
    <li>Task <b>Specify Ledger Options</b> with the ledger scope set${c('slo')}; complete the sections below.</li>
    <li>Assign legal entities and balancing segments (2E.3), then review and submit (2E.7).</li></ol>`,
  config: `
    <p><b>Manage Primary Ledger</b>${c('cpl')}</p>
    <table><tr><th>Field</th><th>What it does</th><th>Change after use?</th></tr>
      <tr><td>Chart of Accounts</td><td>Account structure</td><td rowspan="3"><b>No</b>: can't be changed after you save the ledger</td></tr>
      <tr><td>Accounting Calendar</td><td>Periods</td></tr>
      <tr><td>Currency</td><td>Ledger currency</td></tr>
      <tr><td>Accounting Method</td><td>Subledger accounting rules (e.g. Standard Accrual)</td><td>Defaults into ledger options</td></tr></table>
    <p><b>Specify Ledger Options</b>${c('slo')}</p>
    <table><tr><th>Section / field</th><th>What it does</th><th>Allowed values</th><th>Downstream impact</th><th>Change after use?</th></tr>
      <tr><td>First Opened Period</td><td>First period you transact in</td><td>A calendar period</td><td>Choose a period after the first calendar period so translation can run</td><td>—</td></tr>
      <tr><td>Number of Future Enterable Periods</td><td>Periods you can enter but not post in</td><td>0–999</td><td>Keep low to avoid wrong-period entries</td><td>Yes</td></tr>
      <tr><td>Accounting Method / Journal Language</td><td>SLA method; language of subledger journal descriptions</td><td>A language, or user session language${c('lang')}</td><td>Descriptions are fixed once a subledger journal is Final</td><td>Yes (new journals)</td></tr>
      <tr><td>Retained Earnings Account</td><td>Revenue and expense balances move here at year end</td><td>Required</td><td>Year-end close</td><td>Avoid: requires zeroing income statement accounts, changing, then reversing${c('re')}</td></tr>
      <tr><td>Cumulative Translation Adjustment Account</td><td>Balancing account for translation</td><td>Required if you translate</td><td>Translation</td><td>Only after deleting translated balances${c('cta')}</td></tr>
      <tr><td>Default Period End / Period Average Rate Type</td><td>Defaults for balance-level reporting currency processing</td><td>A rate type</td><td>Translation and balance-level reporting currencies</td><td>Yes</td></tr>
      <tr><td>Enable Suspense / Default Suspense Account</td><td>Where posting puts the difference of unbalanced journals</td><td>e.g. General Ledger</td><td>Unbalanced journals post instead of failing</td><td>Yes</td></tr>
      <tr><td>Rounding Account</td><td>Absorbs rounding differences</td><td>Account</td><td>Currency conversion</td><td>Yes</td></tr>
      <tr><td>Entered Currency Balancing Account; Balancing Threshold Percent / Amount</td><td>Balances multicurrency journals</td><td>Account; e.g. 10 and 100</td><td>Multicurrency journal balancing</td><td>Yes</td></tr>
      <tr><td>Require manually entered journals balance by currency</td><td>Each entered currency must balance before save</td><td>Check box</td><td>Also enabled for linked secondary ledgers and reporting currencies${c('bycur')}</td><td>Yes</td></tr>
      <tr><td>Limit a journal to a single currency</td><td>Then enable per journal source</td><td>Check box</td><td>Not for Allocations, AutoCopy, Balance Transfer, Closing Journal, Revaluation sources${c('single')}</td><td>Yes</td></tr>
      <tr><td>Enable journal approval</td><td>Turns on approval</td><td>Check box</td><td>See 1B and 2F.2</td><td>Yes</td></tr>
      <tr><td>Notify when prior period journal is entered</td><td>Warns on prior period dates</td><td>Check box</td><td>User warning</td><td>Yes</td></tr>
      <tr><td>Allow mixed statistical and monetary journals</td><td>Monetary + statistical amounts on one line</td><td>Check box</td><td>Statistics</td><td>Yes</td></tr>
      <tr><td>Validate reference date</td><td>Requires a reference date in an open or future enterable period</td><td>Check box</td><td>Journal entry</td><td>Yes</td></tr>
      <tr><td>Separate journals by accounting date during journal import</td><td>One journal per accounting date</td><td>Check box</td><td>Direct GL journals only; for subledger journals enable lookup code XLA_36011519 in ORA_ERP_CONTROLLED_CONFIG</td><td>Yes</td></tr>
      <tr><td>Journal Reversal Criteria Set; Run AutoReverse after open period</td><td>Automatic reversal of accruals on period open</td><td>A criteria set</td><td>See 1B and 2F.3</td><td>Yes</td></tr>
      <tr><td>Enable intercompany accounting</td><td>Automatic balancing for primary, second and third balancing segments</td><td>Check box</td><td>Needs intercompany rules (2G)</td><td>Yes</td></tr>
      <tr><td>Enable average balances</td><td>Average daily balance ledger</td><td>Check box</td><td>See 1I</td><td>Before the first period is opened; reverse before Review and Submit (not for rapid-implementation ledgers)</td></tr></table>`,
  flow: [['Create ledger', 'COA, calendar, currency, method (locked)'], ['Ledger options', 'Periods, close, journal processing'], ['Assign LE/BSV', '2E.3'], ['Review & submit', '2E.7'], ['Open first period', '2E.7']],
  example: `<p><b>Vision India primary ledger:</b> Name "Vision India", COA Vision Group, calendar April–March, INR, Standard Accrual. Options: first period Apr-24 (calendar started Apr-23), 2 future enterable periods, retained earnings 101-0000-31300-000-000-0000, suspense 101-0000-98100-000-000-0000, journal approval on, intercompany accounting on. Account values are illustrative.</p>`,
  gotchas: `<ul><li>COA, calendar and currency are locked once saved${c('cpl')}.</li><li>Changing the retained earnings or CTA account is a significant revision; avoid it${c('re')}${c('cta')}.</li><li>Online accounting caches the user session language until restarted${c('lang')}.</li></ul>`,
  security: `<p>Ledger setup is done in Setup and Maintenance (Financials offering, General Ledger functional area)${c('cpl')}; see 2H for roles.</p>`,
  takeaways: `<ul><li>Get the four core attributes right: they're permanent.</li><li>Retained earnings and CTA are required and painful to change.</li><li>Most journal processing options can be adjusted later.</li></ul>`,
}));

FFA.topics['gl-2e-3'] = T(['lebs', 'lepsl', 'asg'], c => ({
  learn: `<ul><li>How legal entities and balancing segment values attach to ledgers.</li><li>The order of assignment.</li></ul>`,
  concept: `<p>[[Legal entity|Legal entities]] are assigned to the accounting configuration. [[Balancing segment|Primary balancing segment values]] are assigned to legal entities, and extra values can go directly to the ledger for non-legal-entity entries such as adjustments${c('lebs')}. [[Business unit|Business units]] link to one primary ledger and a default legal entity but can process for many legal entities${c('lebs')}.</p>
    <p>Best practice: keep only legal entities of the same country in one primary ledger, even when they share a currency${c('lepsl')}.</p>`,
  process: `<ol>
    <li><b>Assign Legal Entities</b> (ledger scope set): Select and Add → Apply → Done → Save and Close${c('asg')}.</li>
    <li><b>Assign Balancing Segment Values to Legal Entities</b>: Create → value, optional start date → Save and Close${c('asg')}.</li>
    <li><b>Assign Balancing Segment Value to Ledger</b> for non-legal-entity values (optional start date)${c('asg')}.</li>
    <li>Run the <b>Balancing Segment Value Assignments</b> report to find gaps and errors across setups${c('lebs')}.</li></ol>`,
  config: `
    <table><tr><th>Rule</th><th>Detail</th></tr>
      <tr><td>Order</td><td>Assign values to all legal entities before assigning values to the ledger${c('asg')}</td></tr>
      <tr><td>Ledger values</td><td>Only values not assigned to a legal entity can go to the ledger${c('asg')}</td></tr>
      <tr><td>Same value in several ledgers</td><td>Allowed${c('lebs')}</td></tr>
      <tr><td>Secondary ledgers</td><td>Legal entities are derived from the primary. If they share the balancing segment value set, the mapping is replicated and can't be changed; if not, assign equivalent values separately${c('lepsl')}</td></tr></table>`,
  example: `<p>Vision India legal entity → company 101; ledger-level value 199 for consolidation adjustments. Vision US → 201, Vision Gulf → 301 in their own ledgers.</p>`,
  gotchas: `<ul><li>Run the Balancing Segment Value Assignments report to spot unassigned values before go-live${c('lebs')}.</li></ul>`,
  takeaways: `<ul><li>LE first, then ledger-level values.</li><li>One country per primary ledger is best practice.</li></ul>`,
}));

FFA.topics['gl-2e-4'] = T(['psr', 'lebs'], c => ({
  learn: `<ul><li>The four data conversion levels of a secondary ledger.</li><li>Journal conversion rules.</li><li>What happens when you add one mid-stream.</li></ul>`,
  concept: `<p>When you create a secondary ledger with <b>Manage Secondary Ledger</b>, you choose a [[Data conversion level|data conversion level]]${c('psr')}:</p>
    <table><tr><th>Level</th><th>How data gets there</th><th>Notes</th></tr>
      <tr><td>Balance</td><td>Run Transfer Balances to Secondary Ledger</td><td>Summarised view</td></tr>
      <tr><td>Journal</td><td>Posting copies journals for the sources and categories in Journal Conversion Rules</td><td>Can be limited by balancing segment (2E.5)</td></tr>
      <tr><td>Subledger</td><td>Create Accounting creates journals for both ledgers; posting copies non-subledger journals</td><td>Full representation; most processing</td></tr>
      <tr><td>Adjustment Only</td><td>Manual adjustment journals only</td><td>Must share COA, calendar, period type and currency with the primary; combine with a ledger set for a full view</td></tr></table>`,
  config: `
    <p><b>Map Primary to Secondary Ledger – Journal Conversion Rules</b>${c('psr')}</p>
    <table><tr><th>Approach</th><th>How</th></tr>
      <tr><td>Exclude list</td><td>Keep source/category <b>Other</b> = Yes and list combinations to exclude</td></tr>
      <tr><td>Include list</td><td>Set Other = No and list combinations to include</td></tr></table>
    <p>Journal conversion rules apply only to postings from General Ledger; Create Accounting always produces accounting for both ledgers, and posting never copies subledger-originated journals${c('psr')}.</p>
    <p>If COAs differ, define a chart of accounts mapping (2C.9); if currencies differ, conversion rules${c('lebs')}.</p>`,
  example: `<p>Vision US (US GAAP) adds "Vision US Group GAAP", Adjustment Only, same COA/calendar/USD. The group accountant enters only GAAP-difference journals there, and a ledger set of both ledgers gives the complete group-GAAP view.</p>`,
  gotchas: `<ul><li>Adding a subledger-level secondary ledger or reporting currency after go-live: transactions accounted before it existed have no accounting there, so later payments or cancellations may not account either. This isn't an error; manual journals may be needed. Oracle suggests journal level for such flows unless subledger level is required${c('psr')}.</li><li>Initialize balances for a new secondary ledger (2E.6).</li></ul>`,
  takeaways: `<ul><li>Balance, Journal, Subledger or Adjustment Only.</li><li>Adjustment Only is the lightest for GAAP differences.</li><li>Conversion rules affect GL postings only.</li></ul>`,
}));

FFA.topics['gl-2e-5'] = T(['rep', 'repc', 'repen', 'reprl', 'repjn'], c => ({
  learn: `<ul><li>When a secondary ledger should hold only some legal entities.</li><li>How to enable and run replication by primary balancing segment value.</li></ul>`,
  concept: `<p>Some service companies keep several countries in one primary ledger with one currency, then need country-level secondary ledgers for local reporting. <b>Controlled replication</b> lets journal-level (and, for GL-created journals, subledger-level) secondary ledgers hold only the lines for selected primary balancing segment values${c('rep')}.</p>`,
  process: `<ol>
    <li><b>Complete Primary Ledger to Secondary Ledger Mapping</b> (primary and secondary scopes set) → enable <b>Replicate journals by primary balancing segment values</b> → save${c('repen')}.</li>
    <li>Enable auditing first: Manage Audit Policies → General Ledger → object Primary Balancing Segment Value Conversion Rules${c('reprl')}.</li>
    <li>Define <b>Primary Balancing Segment Value Conversion Rules</b>: Single Value, Parent Value (choose tree code and version) or All Values${c('reprl')}.</li>
    <li>Run <b>Replicate Journals by Primary Balancing Segment Values</b> (Source Ledger; Target Ledger, blank = all enabled secondaries)${c('repjn')}.</li></ol>`,
  config: `<table><tr><th>Setting</th><th>Rule</th></tr>
    <tr><td>Replicate journals by primary balancing segment values</td><td><b>Can't be disabled</b> once enabled${c('repen')}</td></tr>
    <tr><td>Value types</td><td>Single/Parent subset <i>or</i> All Values, mutually exclusive${c('reprl')}</td></tr>
    <tr><td>Tree change</td><td>Invalid parent rules are deleted with a warning; use a dedicated tree code${c('reprl')}</td></tr>
    <tr><td>Subledger journals</td><td>Use SLA mapping sets or journal rule conditions; Create Accounting creates them${c('rep')}${c('repjn')}</td></tr></table>`,
  example: `<p>Oracle's own example uses one North America USD primary ledger with Canada and US secondary ledgers, each receiving only its own legal entities' balancing segment values${c('rep')}. Vision Group doesn't need this: each country has its own primary ledger.</p>`,
  gotchas: `<ul><li>Doesn't apply to Assets and Costing, which feed secondary ledgers directly; use separate books or cost organizations per country${c('repc')}.</li><li>Ledger options, sequencing and period close apply to all countries in the primary; you can't close periods per country${c('repc')}.</li><li>Intercompany lines between replicated entities split into the two secondary ledgers${c('repjn')}.</li><li>Best suited to financial services and countries with light regulatory reporting${c('repc')}.</li></ul>`,
  takeaways: `<ul><li>Partial secondary ledgers by balancing segment.</li><li>Irreversible switch: decide carefully.</li><li>Run the replicate process for GL journals.</li></ul>`,
}));

FFA.topics['gl-2e-6'] = T(['psr', 'rcbal', 'exist', 'biov', 'biper', 'bisteps', 'bidet', 'biset', 'bistop', 'biopen', 'birun', 'bire'], c => ({
  learn: `<ul><li>Reporting currency conversion levels and period discipline.</li><li>How to initialize balances for a reporting currency or secondary ledger added later.</li></ul>`,
  concept: `<p>With <b>Manage Reporting Currency</b> you choose a currency conversion level: Balance (Translate General Ledger Account Balances process), Journal (posting copies journals per conversion rules) or Subledger (Create Accounting creates both)${c('psr')}. Secondary ledgers can't have subledger-level reporting currencies${c('psr')}. Reporting currencies share most options, such as suspense and retained earnings, with the source ledger${c('rcbal')}.</p>
    <p>Adding a reporting currency or secondary ledger to a live ledger converts only new journals; existing balances need [[Balance initialization|balance initialization]] with the <b>Create Opening Balance Journals in Reporting Currency or Secondary Ledger</b> process${c('exist')}.</p>`,
  process: `<p><b>Daily and period discipline</b>${c('rcbal')}: open the period in both the ledger and its reporting currencies before journals (conversion happens only in open or future enterable periods); load daily rates; at close, post in both, revalue in both, translate as needed, report, close both.</p>
    <p><b>Balance initialization</b>${c('bisteps')}:</p><ol>
    <li>Determine the initialization period: the first future enterable (or first never opened) period of the source; ideally the first period of a fiscal year, at least the first of a quarter${c('biper')}${c('bidet')}.</li>
    <li>Set up: Manage Reporting Currencies (source ledger scope) or Specify Ledger Options (secondary ledger scope) → Balance Initialization section${c('biset')}.</li>
    <li>Give users full data access to the target ledgers${c('bisteps')}.</li>
    <li>Stop journal posting in the source ledger${c('bistop')}.</li>
    <li>Open the target ledger period immediately before the initialization period${c('biopen')}.</li>
    <li>Run the process; review and post the journals in the target, ideally before opening the initialization period${c('birun')}${c('biper')}.</li></ol>`,
  accounting: `<p>Initialization journals balance against the target ledger's retained earnings to absorb cumulative conversion differences; filters or import conversion can still leave imbalances${c('bire')}.</p>`,
  config: `<p><b>Balance Initialization section</b>${c('biset')}</p>
    <table><tr><th>Field</th><th>What it does</th><th>Default / rule</th></tr>
      <tr><td>Period</td><td>Initialization period</td><td>Prepopulated with the first future enterable or never opened source period; can be an adjustment period; blank if no matching period in a different calendar</td></tr>
      <tr><td>Conversion Date</td><td>Date for the initialization rate</td><td>Default: last date of the period before; any date before the initialization period</td></tr>
      <tr><td>Conversion Rate Type</td><td>Rate type for initialization</td><td>Create a dedicated rate type; don't reuse normal transaction rate types</td></tr></table>
    <p><b>Process parameters</b>${c('birun')}: Source Ledger, Target Ledger, Create Journal Batches by Primary Balancing Segment Values, Account Filter (Between, Is a descendant of, Equals), Conversion Start Period (EMU only).</p>`,
  example: `<p>Vision Gulf (AED) adds an INR reporting currency effective Jan-26, the first future enterable period. Treasury loads AED→INR rates on 31-Dec-25 under a new rate type "Init". Posting in Vision Gulf is paused, Dec-25 is opened in the INR reporting currency, the process runs, and the journals are posted before Jan-26 opens.</p>`,
  gotchas: `<ul><li>If the period is no longer the first future enterable/never opened period, the process ends in error or warning${c('bidet')}${c('biset')}.</li><li>Unposted replicated journals in the target cause a warning${c('bistop')}.</li><li>Don't enter journals in the new target until the process completes; test in a test instance first${c('biper')}${c('bisteps')}.</li><li>Setup is frozen once initialization journals exist${c('biper')}.</li></ul>`,
  security: `<p>Privilege Run Create Opening Balance Journals in Reporting Currency Program; full data access to the target ledger${c('birun')}.</p>`,
  takeaways: `<ul><li>Translation for occasional needs; journal/subledger reporting currency for continuous needs.</li><li>Initialize balances when adding a target ledger to a live ledger.</li><li>Use a dedicated rate type and a year-start period.</li></ul>`,
}));

FFA.topics['gl-2e-7'] = T(['cube', 'first'], c => ({
  learn: `<ul><li>What Review and Submit Accounting Configuration does.</li><li>How to open the first period.</li></ul>`,
  concept: `<p>Until you submit, ledger setup is a draft. <b>Review and Submit Accounting Configuration</b> runs <b>Create Accounting Configuration</b>, which saves the settings permanently and runs the child process <b>Create Accounting Configuration: Create Cubes</b> to create the [[GL balances cube|balances cube]] (standard and ADB if enabled)${c('cube')}.</p>`,
  process: `<ol><li>Run Review and Submit Accounting Configuration; check the process succeeded${c('cube')}.</li>
    <li>Open the first period: <b>Open First Period</b> task in the primary ledger task list → select ledger and period → Submit${c('first')}.</li>
    <li>Later periods: Close Status region of the General Accounting Dashboard, Manage Accounting Periods in Period Close, or Process Monitoring${c('first')}.</li></ol>`,
  example: `<p>After Vision India's options and assignments are complete, the implementer submits the configuration, confirms the balances cube exists in Smart View, then opens Apr-24 for the primary ledger and its reporting currency.</p>`,
  gotchas: `<ul><li>Open the first period in every ledger (primary, secondary, journal/subledger reporting currencies) when ready to transact${c('first')}.</li></ul>`,
  takeaways: `<ul><li>Submit creates the configuration and cube.</li><li>Then open the first period.</li></ul>`,
}));

FFA.topics['gl-2e-8'] = T(['lsex', 'lscl', 'das', 'cube'], c => ({
  learn: `<ul><li>What ledger sets are for and their classifications.</li><li>How data access sets relate (detail in 2H.1).</li></ul>`,
  concept: `<p>A [[Ledger set|ledger set]] groups ledgers (primary, secondary, journal/subledger reporting currencies) that share chart of accounts, calendar and period type. Use it to open and close periods, run reports and processes, and do adjustments and allocations across many ledgers at once${c('lsex')}.</p>
    <p>A [[Data access set|data access set]] secures access to ledgers, ledger sets or parts of a ledger by primary balancing segment value${c('das')}.</p>`,
  process: `<ol><li><b>Manage Ledger Sets</b> → create, add ledgers or other ledger sets, optional classification; saving runs the Create Ledger Set process${c('cube')}.</li><li>Create data access sets (2H.1) and assign them to users.</li></ol>`,
  config: `<p><b>Ledger set classification</b>${c('lscl')} (opt-in feature: Ledger Set Classification for Consolidated Views)</p>
    <table><tr><th>Value</th><th>Meaning</th></tr>
      <tr><td>Currency-specific</td><td>All members share one currency</td></tr>
      <tr><td>GGAP view</td><td>One primary plus its secondary ledgers</td></tr>
      <tr><td>None (blank)</td><td>Mixed currencies allowed</td></tr></table>
    <p>The classification can't be changed once a ledger set assignment exists${c('lscl')}.</p>`,
  example: `<p>Vision US and Vision Gulf share the January–December calendar and the group COA, so "Vision Jan-Dec Ledgers" (classification None) lets the controller open and close both together. Vision India uses another calendar, so it can't join that set.</p>`,
  usecases: `<ul><li>26 companies with separate ledgers but one COA and calendar handled as one${c('lsex')}.</li><li>Primary + secondary ledgers in a GGAP view for complete accounting${c('lscl')}.</li></ul>`,
  takeaways: `<ul><li>Ledger sets need the same COA, calendar and period type.</li><li>Classification is fixed after assignment.</li></ul>`,
}));
})();
