// Section 2F (Depreciation methods): fa-2f-1.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const I = t => S('faias', t);
const SRC = {
  dm: I('Depreciation Methods'),
  lips: I('Set Up a Life in Periods Depreciation Method'),
  lip: I('Use a Life in Periods Depreciation Method'),
  ann: I('Overview of Annuity Depreciation Methods'),
  anne: I('Enable Annuity Depreciation'),
  annc: I('Create an Annuity Depreciation Method'),
  anncat: I('Assign Annuity Depreciation Attributes to Categories'),
  annadd: I('How You Add Assets With an Annuity Depreciation Method and Interest Rate'),
  annex: I('Example of Annuity Depreciation and Interest Calculation'),
};

FFA.topics['fa-2f-1'] = T(['dm', 'lips', 'lip', 'ann', 'anne', 'annc', 'anncat', 'annadd', 'annex'], c => ({
  learn: `<ul><li>Predefined and company-defined depreciation methods.</li><li>Calculated, table, flat-rate and formula methods; bonus rules.</li><li>Life in periods and annuity depreciation.</li></ul>`,
  usecases: `<ul><li>Vision US uses MACRS methods in its tax book and straight-line in its corporate book.</li><li>Vision India needs a written-down-value (flat-rate) method.</li><li>A company with a 13-period year wants life measured in periods.</li></ul>`,
  concept: `<p>A depreciation method says how cost is spread. Oracle predefines Straight-Line, 150 and 200 Declining Balance with Straight-Line Switch, Sum of Years Digits, and the US ACRS, MACRS and Alternative Minimum Tax methods${c('dm')}.</p>
    <ul><li><b>Calculated:</b> rate = 1 ÷ life in years (straight-line)${c('dm')}.</li>
    <li><b>Table-based:</b> a rate table chosen by method and life, read by prorate period and year of life${c('dm')}.</li>
    <li><b>Flat-rate:</b> rate × recoverable cost or NBV × fraction of year held${c('dm')}.</li>
    <li><b>Formula-based:</b> your own formula from predefined variables and functions. Test it thoroughly${c('dm')}.</li>
    <li><b>Bonus rules</b> add extra depreciation in early years, can vary by year, and can be negative to amortize bonus reserve${c('dm')}.</li>
    <li><b>Depreciable basis rules</b> handle bases that plain cost or NBV can't${c('dm')}.</li></ul>
    <p><b>Life in periods</b> sets life as a number of calendar periods, for example 39 periods in a 13-period year. Cost is spread equally${c('lip')}. <b>Annuity</b> methods charge depreciation plus interest on the capital tied up, each period${c('ann')}.</p>`,
  process: `<p><b>Life in periods</b>${c('lips')}</p><ol><li>Manage Depreciation Methods > New.</li><li>Choose Method Type Calculated, tick Life in periods option, and enter Life in Periods. Save.</li></ol>
    <p><b>Annuity</b></p><ol><li>Opt in, then on the book (monthly depreciation and prorate calendars) tick Allow annuity depreciation${c('anne')}.</li><li>Create a Formula method with calculation basis NBV, Period End Balance basis, Depreciate in year retired, the life, the Annuity depreciation method box, and Oracle's annuity formula${c('annc')}.</li><li>On the category, set the Annuity Interest and Annuity Revenue accounts, the annuity method and the interest rate${c('anncat')}.</li><li>Add assets. The method and rate default from the category${c('annadd')}.</li></ol>`,
  accounting: `<p>Annuity assets charge depreciation and annuity interest each period. In Oracle's example (cost 70,000, 24 months, 8%), the monthly total is 3,157.01. Month 1 is 2,706.62 depreciation plus 450.38 interest, with total interest of 5,768.24 over the life. Interest isn't part of NBV${c('annex')}.</p>`,
  config: `<table><tr><th>Field</th><th>Meaning</th></tr>
    <tr><td>Method Type</td><td>Calculated, Table, Flat, Formula${c('dm')}${c('lips')}${c('annc')}</td></tr>
    <tr><td>Life in periods option / Life in Periods</td><td>Life as calendar periods${c('lips')}</td></tr>
    <tr><td>Annuity depreciation method</td><td>Marks a formula method as annuity${c('annc')}</td></tr>
    <tr><td>Annuity interest rate</td><td>Positive whole number on pages and spreadsheets (8 for 8%). Use 0.08 in FBDI and setup export files${c('annadd')}</td></tr></table>`,
  flow: [['Choose type', 'Calculated, table, flat, formula'], ['Create method', 'Manage Depreciation Methods'], ['Assign to category', 'Default rules'], ['Assets default it', 'Override if needed']],
  example: `<p>A company with a 13-period year buys machinery for 7,800 with a 39-period life. With a Life in Periods method, it depreciates 7,800 ÷ 39 = 200 each period${c('lip')}.</p>`,
  gotchas: `<ul><li>A method in use can't be modified. Create a new one${c('dm')}.</li>
    <li>A bonus rule can't be removed from an asset. Change it to a zero-rate rule${c('dm')}.</li>
    <li>Life in periods doesn't track life in years and months${c('lip')}.</li>
    <li>Annuity method changes are amortized from the amortization date or expensed from the in-service date. Past-period changes calculate catch-up${c('ann')}.</li></ul>`,
  reports: `<p>Asset inquiry shows the life and remaining life in periods for life-in-periods assets${c('lip')}.</p>`,
  security: `<p>Setup task for implementers (see 2A.1).</p>`,
  takeaways: `<ul><li>Calculated, table, flat-rate and formula types.</li><li>Methods in use are frozen.</li><li>Annuity = depreciation + interest on capital.</li></ul>`,
}));
})();
