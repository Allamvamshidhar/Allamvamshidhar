// Section 1D (Depreciation): fa-1d-1 … fa-1d-3.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const A = t => S('faalm', t);
const SRC = {
  calc: A('How Depreciation Is Calculated'),
  land: A('Overview of Using the Assets Landing Page'),
  one: A('How is an asset with a 1 month life depreciated?'),
  rev: A('How can I review the depreciation calculated for each period?'),
  after: A('How can I execute additional transactions after processing depreciation?'),
  sub: A('Default Subcomponent Rules'),
  whsub: A("What's a subcomponent asset?"),
  defer: A('Deferred Depreciation'),
  ov: A('How You Override Depreciation'),
  ovd: A('Override Depreciation'),
  ova: A('Override Depreciation Using an Adjustment'),
  wi: A('What-if Depreciation Analysis'),
  wie: A('Perform What-if Depreciation Analysis on Existing Assets'),
  wih: A('Perform What-if Depreciation Analysis on Hypothetical Assets'),
};

FFA.topics['fa-1d-1'] = T(['calc', 'land', 'one', 'rev', 'after'], c => ({
  learn: `<ul><li>What Calculate Depreciation does, and the choice to close the period.</li><li>How the prorate date, basis, rate and Divide Depreciation shape each period's amount.</li><li>Reviewing depreciation per asset and running it again after late changes.</li></ul>`,
  usecases: `<ul><li>Vision India runs March depreciation and closes the period in one step.</li><li>Vision US finds a missed adjustment after running depreciation but before closing.</li></ul>`,
  concept: `<p>Calculate Depreciation works out depreciation for every asset in a book for one period. When it runs you can close the period automatically or keep it open. If you close it and all assets depreciate successfully, the period closes and the next one opens. A closed period can't be reopened${c('calc')}.</p>
    <p>The yearly amount depends on the method type${c('calc')}:</p>
    <ul><li><b>Calculated and table methods:</b> rate × recoverable cost (or NBV) at the start of the fiscal year.</li>
    <li><b>Flat-rate methods:</b> rate × cost or NBV × the fraction of the year the asset was held.</li></ul>
    <p>The yearly amount is then split into periods, either evenly or by days in each period. Each period's amount is shared across the asset's assignments by units${c('calc')}.</p>`,
  process: `<ol><li>Finish the Additions, Adjustments, Transfers and Retirements infotiles${c('land')}.</li>
    <li>From the Depreciation infotile, run Calculate Depreciation, or run it and close the period${c('land')}.</li>
    <li>If any asset fails, read the log${c('calc')}.</li>
    <li>For late transactions, run depreciation without closing. The changed asset's depreciation is rolled back. Run again and close when the period is complete${c('after')}.</li>
    <li>Review an asset: Inquire Assets > Financial Details > View > Depreciation Details${c('rev')}.</li></ol>`,
  accounting: `<p>Depreciation debits each assignment's depreciation expense account in proportion to its units, and credits accumulated depreciation. Create Accounting for Assets produces the journals (see 1A.2)${c('calc')}.</p>`,
  config: `<table><tr><th>Setting</th><th>Effect</th></tr>
    <tr><td>Prorate date (from the prorate convention)</td><td>Sets the first-year depreciation; for example half-year puts all assets at mid-year${c('calc')}</td></tr>
    <tr><td>Calculation basis</td><td>Recoverable cost, or recoverable NBV at the start of the year or after the latest amortized adjustment${c('calc')}</td></tr>
    <tr><td>Rate</td><td>Life-based: a rate table by prorate period and year of life. Flat-rate: basic, adjusting and bonus rates${c('calc')}</td></tr>
    <tr><td>Divide Depreciation (book)</td><td>Evenly, or by days. A 1-month asset depreciates fully in its first period when Evenly; By days can spill into the next month${c('one')}${c('calc')}</td></tr></table>`,
  flow: [['Infotiles complete', 'Additions, adjustments, transfers, retirements'], ['Calculate Depreciation', 'With or without closing'], ['Late change?', 'Asset rolled back; run again'], ['Close', 'Next period opens; no reopen']],
  example: `<p>Vision US runs depreciation on 31 January without closing. On 1 February it adds a missed cost adjustment to one asset, and that asset's depreciation is rolled back. It runs depreciation again with close, and January closes and February opens${c('after')}${c('calc')}.</p>`,
  gotchas: `<ul><li>Enter every transaction for the period before closing, because a closed period can't be reopened${c('calc')}.</li>
    <li>An asset's life can span more fiscal years than its calendar life if it was placed in service mid-year${c('calc')}.</li></ul>`,
  reports: `<p>Depreciation Details on Inquire Assets shows each period's depreciation${c('rev')}. The Calculate Depreciation log lists assets that failed${c('calc')}.</p>`,
  security: `<p>Only users with access to the book can run its depreciation (see 1A.1).</p>`,
  takeaways: `<ul><li>Run depreciation with or without close; a closed period stays closed.</li><li>Yearly amount, then split into periods, then shared by units.</li><li>Late changes roll back that asset's depreciation.</li></ul>`,
}));

FFA.topics['fa-1d-2'] = T(['defer', 'sub', 'whsub', 'ov', 'ovd', 'ova'], c => ({
  learn: `<ul><li>Deferred depreciation between corporate and tax books.</li><li>Subcomponent assets and their default life rules.</li><li>Overriding the calculated depreciation amount.</li></ul>`,
  usecases: `<ul><li>Vision US depreciates straight-line for books and accelerated for tax.</li><li>A Vision India monitor is tracked as part of its computer.</li><li>Vision Gulf must book a regulator-set depreciation amount for one period.</li></ul>`,
  concept: `<p><b>Deferred depreciation</b> is the temporary difference that arises when the corporate and tax books use different methods. It shrinks to zero as the asset becomes fully reserved. Assets can calculate it, create its journals, and project future expense for tax planning${c('defer')}.</p>
    <p>A <b>subcomponent asset</b> is linked to a parent in the same corporate book but managed separately. Transactions on the parent don't flow to it${c('whsub')}. A default subcomponent rule on the category sets its life from the parent: Same End Date (optionally with a minimum life), Same Life, or None${c('sub')}.</p>
    <p><b>Depreciation override</b> charges a different amount than the calculated one, still subject to the normal validations. It works for standalone and group assets${c('ov')}.</p>`,
  process: `<ol><li>Override setup: enable the ORA_FA_ALLOW_OVERRIDE lookup, then Allow depreciation override on Edit Book${c('ov')}.</li>
    <li>Override in an open period: Tasks > Override Depreciation, then download the Manage Depreciation Override spreadsheet. Search the assets in the sheet, set Status to Post and Used by to Depreciation, and enter the expense. Submit, which runs Validate Depreciation Override${c('ovd')}.</li>
    <li>Run Calculate Depreciation, then check that the status is Posted and the amount shows on Asset Inquiry${c('ovd')}.</li>
    <li>Override for a closed period: in the same sheet use Used by = Adjustment and submit. Then make a cost adjustment with Change Financial Details${c('ova')}.</li></ol>`,
  accounting: `<p>Deferred depreciation journals carry the book-to-tax difference to General Ledger. They can't be rolled back, and the Deferred Create Journal Entries process can't be run more than once${c('defer')}.</p>
    <p>With Used by = Adjustment, Assets creates an Adjustment transaction, and the normal depreciation is still calculated for that period${c('ov')}.</p>`,
  config: `<table><tr><th>Subcomponent rule</th><th>Life</th></tr>
    <tr><td>Same End Date, with minimum life</td><td>Ends with the parent unless that's shorter than the minimum. Uses the lesser of the parent's remaining life and the category life, but never below the minimum${c('sub')}</td></tr>
    <tr><td>Same End Date, no minimum</td><td>The sooner of the parent's end or the category life; 1 month if the parent is fully reserved${c('sub')}</td></tr>
    <tr><td>Same Life</td><td>The parent's life, so it can run past the parent's end${c('sub')}</td></tr>
    <tr><td>None</td><td>The category default${c('sub')}</td></tr></table>`,
  flow: [['Enable lookup + book option', 'Allow depreciation override'], ['Manage Depreciation Override sheet', 'Depreciation or Adjustment'], ['Validate', 'Submit'], ['Calculate Depreciation', 'Override applied']],
  example: `<p>Vision US buys a monitor for a computer it already owns and sets the monitor's category to Same End Date. The monitor's life ends with the computer's, unless the category life is shorter${c('sub')}. Because the computer was added first, the life defaults correctly${c('sub')}.</p>`,
  gotchas: `<ul><li>For deferred depreciation, the tax and corporate books need the same number of periods per year, and the GL period must be open${c('defer')}.</li>
    <li>Add the parent before the subcomponent, or the life won't default${c('sub')}.</li>
    <li>You can't download assets from the UI into the override sheet; search inside the spreadsheet${c('ov')}.</li>
    <li>Override with Depreciation needs open periods. Override with Adjustment needs closed periods${c('ovd')}${c('ova')}.</li></ul>`,
  reports: `<p>Confirm overrides in the Depreciation tab of Asset Inquiry${c('ovd')}.</p>`,
  security: `<p>Override is off until the lookup and book option are enabled (see 2H.1).</p>`,
  takeaways: `<ul><li>Deferred depreciation journals run once and can't be rolled back.</li><li>Subcomponents are linked to the parent but transactions don't flow to them.</li><li>Override in an open period by Depreciation, a closed one by Adjustment.</li></ul>`,
}));

FFA.topics['fa-1d-3'] = T(['wi', 'wie', 'wih'], c => ({
  learn: `<ul><li>Forecasting depreciation for existing or planned assets without changing any data.</li><li>Running the analysis and finding the report.</li></ul>`,
  usecases: `<ul><li>Vision US tests switching 300 San Francisco assets to a 5-year straight-line life.</li><li>Vision India budgets depreciation for servers it plans to buy.</li></ul>`,
  concept: `<p>What-if analysis forecasts depreciation for groups of assets under different scenarios. It is for analysis only and doesn't change your data. Each run produces its own report, and results never overwrite earlier ones. You can project any book for any number of periods from a starting period${c('wi')}.</p>
    <p>For existing assets, it runs Prepare What-if Depreciation Analysis. For hypothetical assets, it runs Prepare Hypothetical Depreciation Analysis${c('wi')}.</p>`,
  process: `<ol><li>Open Perform What-if Analysis. Enter the book, currency, number of periods and starting period${c('wie')}.</li>
    <li>Existing assets: on Assets to Analyze, give the asset type, number range or location, and enter the new method and life in Depreciation Scenario${c('wie')}.</li>
    <li>Hypothetical assets: on Hypothetical Assets, enter the category, date placed in service and cost${c('wih')}.</li>
    <li>Submit and note the process ID. Run the What-if Depreciation Analysis Report (or the Hypothetical Depreciation Analysis Report) from Scheduled Processes${c('wie')}${c('wih')}.</li></ol>`,
  accounting: `<p>No accounting; projections are estimates only${c('wi')}.</p>`,
  config: `<table><tr><th>Analysis</th><th>Must enter</th></tr>
    <tr><td>Existing assets, current rules</td><td>Book, starting period, currency, number of periods${c('wi')}</td></tr>
    <tr><td>Existing assets, new rules</td><td>The same, plus the new rules${c('wi')}</td></tr>
    <tr><td>Hypothetical assets</td><td>The same, plus category, date placed in service and cost. Rules default from the category if left blank${c('wi')}</td></tr></table>`,
  flow: [['Perform What-if Analysis', 'Book, periods'], ['Assets or hypothetical', 'Scenario rules'], ['Submit', 'Note the process ID'], ['Report', 'From Scheduled Processes']],
  example: `<p>Vision US projects 12 periods for assets 100051–100350 at its San Francisco location, using STL and a 5-year life. Next it projects a hypothetical USD 5,000 COMPUTER-PC placed in service today${c('wie')}${c('wih')}.</p>`,
  gotchas: `<ul><li>Keep the process ID, because the report is selected by it${c('wie')}.</li>
    <li>Projections are estimates of actual expense${c('wi')}.</li></ul>`,
  reports: `<p>What-if Depreciation Analysis Report; Hypothetical Depreciation Analysis Report${c('wie')}${c('wih')}.</p>`,
  security: `<p>Analysis is read-only for asset data${c('wi')}.</p>`,
  takeaways: `<ul><li>What-if analysis changes no data.</li><li>Existing or hypothetical assets.</li><li>One report per run.</li></ul>`,
}));
})();
