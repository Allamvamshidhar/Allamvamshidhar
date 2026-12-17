// Section 2D: Calendars, currencies and rates (gl-2d-1, gl-2d-2).
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const I = t => S('faigl', t);
const SRC = {
  opt: I('Accounting Calendar Options'),
  val: I('How Accounting Calendars Are Validated'),
  err: I('How can I identify errors in my accounting calendar?'),
  name: I("What's the difference between calendar and fiscal period naming?"),
  upd: I('When do I update an existing calendar?'),
  fmt: I('Can I change the period format of an existing calendar?'),
  ebs: I('What happens if I upgrade my calendar from Oracle E-Business Suite Release 12?'),
  cur: I('Considerations for Defining Currencies'),
  euro: I('Euro Currency Derivation'),
  when: I('When do I create or enable currencies?'),
  prec: I("What's the difference between precision, extended precision, and minimum accountable unit for a currency?"),
  stat: I("What's a statistical unit currency type?"),
  rt: I('Guidelines for Creating Conversion Rate Types'),
  rtex: I('Examples of Using Conversion Rate Types in a Journal'),
  rtdiff: I("What's the difference between spot, corporate, user, and fixed rate types?"),
  up: I('Overview of GL Currency Rates Upload'),
  sheet: I('Enter Daily Rates Using the Daily Rates Spreadsheet'),
  imp: I('How Daily Rate Import Data Is Processed'),
  ws: I('Load Daily Rates Automatically Using Web Services'),
  sec: I('Required Security for Loading GL Currency Rates'),
  updr: I('Update Currency Rates'),
};

FFA.topics['gl-2d-1'] = T(['opt', 'val', 'err', 'name', 'upd', 'fmt', 'ebs'], c => ({
  learn: `<ul><li>What an accounting calendar is and the options that generate it.</li><li>Which choices are hard to change later.</li><li>How validation works and how to add years.</li></ul>`,
  concept: `
    <p><b>The accounting idea:</b> a company closes its books in fixed slices of time (months, quarters) inside a financial year. Vision India's year runs April–March; Vision US and Vision Gulf run January–December.</p>
    <p>In Fusion, an [[Accounting calendar|accounting calendar]] defines the accounting year and its [[Accounting period|periods]]. You give a few options and the application generates the periods for you; monthly, weekly, 4-4-5, 4-5-4, 5-4-4, 4-week, quarterly and yearly calendars are generated automatically${c('opt')}.</p>
    <p>A calendar has only one period frequency and period type${c('opt')}. Ledgers that share a calendar (and chart of accounts) can be grouped in [[Ledger set|ledger sets]], so Vision Group needs two calendars: one April–March, one January–December.</p>`,
  process: `<ol>
    <li>Setup and Maintenance → <b>Manage Accounting Calendars</b> (Financial Structures functional area)${c('fmt')}.</li>
    <li>Enter the calendar options (table below). The application generates the first year${c('opt')}.</li>
    <li>Review the periods. Errors are flagged online as you type, and the calendar is validated again on save${c('err')}${c('val')}.</li>
    <li>Assign the calendar to the ledger (section 2E).</li>
    <li>Each year, before the new periods are needed as future periods, click <b>Add Year</b>${c('upd')}.</li></ol>`,
  accounting: `<p>The calendar doesn't create entries, but it controls where they land: every journal's accounting date must fall in a period, and [[Adjusting period|adjusting periods]] give a place for audit and year-end adjustments without disturbing the regular month${c('opt')}.</p>`,
  config: `
    <p><b>Manage Accounting Calendars – calendar options</b>${c('opt')}</p>
    <table><tr><th>Field</th><th>What it does</th><th>Default / allowed values</th><th>Downstream impact</th><th>Change after use?</th></tr>
      <tr><td>Budgetary control only</td><td>Marks the calendar for budgetary control use only</td><td>Check box, off by default</td><td>Calendar used by control budgets (section 1F), not by a ledger</td><td>Critical choice; hard to change once a period is open or future enterable</td></tr>
      <tr><td>Start Date</td><td>First day of the first year</td><td>Any date</td><td>Translation can't run in the first calendar period. Start a full year before your first translation period, plus the years of history you'll load</td><td>No: earlier years can't be added once the first period is opened</td></tr>
      <tr><td>Period Frequency</td><td>Interval between periods</td><td>Monthly, quarterly, yearly, 4-4-5 etc., or Other (you enter periods manually, e.g. 52 for weekly)</td><td>Number and dates of periods</td><td>Hard to change after a period is opened</td></tr>
      <tr><td>Adjusting Period Frequency</td><td>When adjusting periods are created</td><td>Default <b>None</b>; options include one or two at year end or one per quarter; Other shows <b>Number of Adjusting Periods</b></td><td>Extra periods for adjustments</td><td>Hard to change after a period is opened</td></tr>
      <tr><td>User-Defined Prefix</td><td>Optional text before the period name</td><td>e.g. Week → Week1-11</td><td>Period names in journals and reports</td><td>Format can change when adding a year (see gotchas)</td></tr>
      <tr><td>Separator / Format</td><td>Shape of the period name</td><td>Format list is filtered by the separator chosen</td><td>Period names; changing names updates the balances cube period dimension</td><td>Only when adding a year, with conditions${c('fmt')}</td></tr>
      <tr><td>Year (calendar vs fiscal naming)</td><td>Which year is appended to the name</td><td>Calendar naming uses each period's start-date year; fiscal naming uses the period's year assignment for all periods${c('name')}</td><td>Vision India: calendar naming gives Apr-25 … Mar-26; fiscal naming gives Apr-26 … Mar-26 for a year assigned 2026</td><td>Hard to change after a period is opened</td></tr></table>
    <p><b>Validation checks on save</b>${c('val')}: unique period numbers and names; period number not beyond the maximum; no spaces or quotes in period names; no overlapping non-adjusting periods; no date gaps; no missing or out-of-sequence period numbers; quarters in sequence; period dates not more than a year outside the fiscal year.</p>`,
  flow: [['Define options', 'Start date, frequency, adjusting periods, name format'], ['Generate & validate', 'Online and on-save checks'], ['Assign to ledger', 'Ledger uses this calendar'], ['Open periods', 'Once open or future enterable, the period can\'t be edited'], ['Add Year', 'Before new periods are needed']],
  example: `<p><b>Vision India (101), April–March:</b> Start Date 01-Apr-2023 (a year earlier than the first period you'll translate and run, to allow translation and history), Period Frequency Monthly, Adjusting Period Frequency one at year end, Separator "-", format MMM-YY with calendar naming → Apr-23 … Mar-24, plus an adjusting period.</p>
    <p><b>Vision US and Vision Gulf, January–December:</b> a second calendar starting 01-Jan-2023, monthly, one adjusting period at year end. Both subsidiaries share it.</p>`,
  usecases: `<ul><li>Retailer on a 4-4-5 calendar so each quarter has comparable weeks${c('opt')}.</li><li>Separate budgetary-control-only calendar for a public-sector body${c('opt')}.</li><li>Weekly calendar with Other frequency and 52 periods${c('opt')}.</li></ul>`,
  gotchas: `<ul>
    <li>Once a period is open or future enterable, you can't edit that period${c('val')}.</li>
    <li>You can change the period name format only when adding a year, and only if the calendar isn't enabled for budgetary control and the frequency isn't Other${c('fmt')}.</li>
    <li>With frequency Other, Add Year creates a blank year you must fill manually${c('opt')}.</li>
    <li>Changing period names or adding a year updates the accounting period dimension in the balances cubes${c('opt')}.</li>
    <li>Calendars upgraded from E-Business Suite R12 get a one-time Calendar Options page on first Add Year; changes affect future years only${c('ebs')}.</li></ul>`,
  reports: `<p>Review the generated periods on the Manage Accounting Calendars page before saving; there's no separate calendar report in the sources used here.</p>`,
  security: `<p>Calendar setup is a Setup and Maintenance task in the Financial Structures functional area${c('fmt')}; see 2H for roles.</p>`,
  takeaways: `<ul><li>Start date, frequency, adjusting periods and naming are hard to change later.</li><li>Start one year early if you'll translate.</li><li>Add the next year before you need it as a future period.</li></ul>`,
}));

FFA.topics['gl-2d-2'] = T(['cur', 'euro', 'when', 'prec', 'stat', 'rt', 'rtex', 'rtdiff', 'up', 'sheet', 'imp', 'ws', 'sec', 'updr'], c => ({
  learn: `<ul><li>How currencies are defined and enabled.</li><li>The four predefined conversion rate types and when to use each.</li><li>Cross rates, inverse rates and the three ways to load daily rates.</li></ul>`,
  concept: `
    <p><b>The accounting idea:</b> a company keeps its books in one functional currency. Anything bought or sold in another currency must be converted at a rate, and which rate (today's market rate, a month-fixed company rate, a one-off rate) is a policy choice.</p>
    <p>All ISO 4217 currencies are supported; the default currency is USD${c('when')}. A currency must be enabled before you use it for ledgers, transactions, balances or reporting${c('when')}. STAT is a special currency for statistics used in reports and allocation formulas${c('stat')}.</p>
    <p>A [[Conversion rate type|conversion rate type]] lets you keep different rates between the same two currencies for the same day. Four are predefined${c('rt')}${c('rtdiff')}:</p>
    <table><tr><th>Type</th><th>Use for</th></tr>
      <tr><td>Spot</td><td>Fluctuating currencies, or when exact conversion is needed</td></tr>
      <tr><td>Corporate</td><td>A standard company-wide rate for a stable currency</td></tr>
      <tr><td>User</td><td>Infrequent entries with no daily rates; you type the rate</td></tr>
      <tr><td>Fixed</td><td>A constant rate between two currencies</td></tr></table>
    <p>Rate types are used to convert foreign currency journals to ledger currency, convert to reporting currencies or secondary ledgers, and to run revaluation and translation${c('rt')}.</p>`,
  process: `<ol>
    <li>Enable the currencies: <b>Manage Currencies</b> task (Application Extensions functional area)${c('prec')}.</li>
    <li>Create any extra rate types and set cross-rate options on the Rate Types page${c('rt')}.</li>
    <li>Load daily rates by one of three methods${c('up')}: the <b>Create Daily Rates</b> spreadsheet, the <b>Import and Calculate Daily Rates</b> file-based data import, or web services.</li>
    <li>Review or correct rates: General Accounting → Period Close → <b>Manage Currency Rates</b> → Daily Rates tab${c('updr')}.</li></ol>`,
  accounting: `<p>Vision US books a CAD 10,000 invoice with rate type Corporate at 0.73: entered CAD 10,000, accounted USD 7,300. Later revaluation (1C.5) uses a rate type to restate the open balance; translation (1C.6) uses the ledger's period-end and period-average rate types${c('rt')}.</p>`,
  config: `
    <p><b>Manage Currencies</b>${c('cur')}${c('prec')}${c('euro')}</p>
    <table><tr><th>Field</th><th>What it does</th><th>Allowed values</th><th>Downstream impact</th><th>Change after use?</th></tr>
      <tr><td>Currency Code</td><td>ISO code</td><td>ISO 4217</td><td>Used everywhere</td><td><b>No</b>, once enabled, even if disabled later</td></tr>
      <tr><td>From / To Date</td><td>Validity range</td><td>Blank start = valid now; blank end = valid indefinitely</td><td>Transactions only within the range</td><td>Yes</td></tr>
      <tr><td>Symbol</td><td>Shown with amounts where supported</td><td>e.g. ₹, $</td><td>Display</td><td>Yes</td></tr>
      <tr><td>Precision</td><td>Decimals for normal amounts</td><td>USD = 2</td><td>Rounding of amounts. Use the correct value; some currencies (e.g. Chilean peso) have none</td><td>Set correctly up front</td></tr>
      <tr><td>Extended Precision</td><td>Decimals for calculations</td><td>≥ Precision, e.g. 3 or 4</td><td>Unit prices, calculations</td><td>Set correctly up front</td></tr>
      <tr><td>Minimum Accountable Unit</td><td>Smallest denomination</td><td>USD = .01</td><td>Rounding</td><td>Set correctly up front</td></tr>
      <tr><td>Derivation Type / Factor / Effective Date</td><td>Euro and EMU national currency relationship</td><td>Euro currency type only for EUR; Euro derived for EMU currencies; factor = fixed rate per 1 EUR; EUR itself has no factor</td><td>Fixed conversions</td><td>—</td></tr></table>
    <p><b>Rate Types page</b>${c('rt')}</p>
    <table><tr><th>Field</th><th>What it does</th><th>Default / allowed</th><th>Downstream impact</th><th>Change after use?</th></tr>
      <tr><td>Enforce Inverse Relationship</td><td>When on, changing A→B automatically recalculates B→A</td><td>Check box</td><td>Off: the inverse is calculated but can be changed independently</td><td>Yes</td></tr>
      <tr><td>Pivot Currency</td><td>Central currency for cross rates</td><td>Enabled, effective, non-STAT currency</td><td>Cross rates are derived through it</td><td>Yes, on the Rate Types page</td></tr>
      <tr><td>Contra Currencies</td><td>Currencies linked to the pivot</td><td>Enabled, effective, non-STAT, not the pivot</td><td>Which cross rates are generated</td><td>Add or remove anytime; not retroactive</td></tr>
      <tr><td>Enable Cross Rates</td><td>Generates contra-to-contra rates from pivot rates</td><td>Check box</td><td>Turning it off stops new cross rates; old ones stay until deleted</td><td>Yes</td></tr>
      <tr><td>Allow Cross Rates Override</td><td>Lets users override generated cross rates</td><td>Default not selected</td><td>Generated rates are locked when off</td><td>Yes</td></tr></table>
    <p>Rate types can't be deleted. Set your most-used type as the default${c('rt')}.</p>
    <p><b>Import and Calculate Daily Rates</b>${c('imp')}: download the template from the File-Based Data Import for Financials guide; fill the <b>GL_DAILY_RATES_INTERFACE</b> tab without reordering or deleting columns (you may hide unused ones); click <b>Validate Daily Rates</b> (checks date formats and overlapping ranges), then <b>Generate Daily Rates</b> to make the .zip; run <b>Load Interface File for Import</b> with Import Process = Import and Calculate Daily Rates. The DFF columns are ATTRIBUTE_DATE1–5 and ATTRIBUTE_NUMBER1–5.</p>`,
  flow: [['Enable currencies', 'Manage Currencies'], ['Rate types', 'Pivot, contra, cross, inverse'], ['Load daily rates', 'Spreadsheet, FBDI or web service'], ['Cross rates', 'Generated by Daily Rates Import and Calculation'], ['Use', 'Journals, revaluation, translation, reporting currencies']],
  example: `<p>Vision Group sets up a rate type with pivot <b>USD</b> and contra currencies <b>INR</b> and <b>AED</b>, cross rates enabled. Treasury loads USD→INR and USD→AED daily; the application derives INR↔AED, so Vision India can book an AED invoice from Vision Gulf without a manual INR/AED rate${c('rt')}.</p>
    <p>Vision US uses Corporate for CAD (stable, monthly rate), Spot for a volatile currency, and User for a one-off HKD purchase, the same pattern Oracle's own example uses${c('rtex')}.</p>`,
  usecases: `<ul><li>A month-fixed Corporate rate for intercompany charges.</li><li>Daily Spot feed from a rate provider via web services: uploadFileToUcm, submitESSJobRequest, getESSJobStatus${c('ws')}.</li><li>User rate for a rare currency with no daily rates${c('rtdiff')}.</li></ul>`,
  gotchas: `<ul>
    <li>You can't change a currency code after enabling it${c('cur')}.</li>
    <li>Removing a contra currency or disabling cross rates doesn't delete previously generated cross rates${c('rt')}.</li>
    <li>The cross rate process skips currencies where part of the set is missing${c('rt')}.</li>
    <li>The Create Daily Rates spreadsheet needs the Oracle ADF Desktop Integration add-in, from Tools → Download Desktop Integration Installer${c('sheet')}.</li>
    <li>If Load Interface File for Import ends in error or warning, fix the rows shown in the log/output and import again${c('imp')}.</li></ul>`,
  reports: `<p>Review rates on the Currency Rates Manager page (Daily Rates tab); historical rates are on the same page${c('updr')}.</p>`,
  security: `<p>Privileges${c('sec')}: Define Conversion Rate Type; Maintain Daily Conversion Rate; Run Daily Rates Import and Calculation Process (duties: Daily Rates Administration, General Accounting Manager); View Daily Conversion Rate (adds General Accounting Setup Review).</p>`,
  takeaways: `<ul><li>Enable only the currencies you need; codes are permanent.</li><li>Choose rate types by how volatile the currency is.</li><li>Use a pivot currency and cross rates to avoid loading every pair.</li></ul>`,
}));
})();
