// Section 2G (Categories, CGUs, price indexes): fa-2g-1.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const I = t => S('faias', t);
const SRC = {
  ov: I('Overview of Asset Categories'),
  cr: I('Create an Asset Category'),
  lc: I('Create a Lease Category'),
  cgud: I('Define Cash-Generating Units'),
  cguu: I('Use a Cash-Generating Unit'),
  cguw: I("What's a cash-generating unit?"),
  cguy: I("Why can't I change a cash-generating unit's assignments?"),
  pi: I('Price Indexes'),
  pic: I('Create a Price Index'),
};

FFA.topics['fa-2g-1'] = T(['ov', 'cr', 'lc', 'cgud', 'cguu', 'cguw', 'cguy', 'pi', 'pic'], c => ({
  learn: `<ul><li>What an [[Asset category|asset category]] holds: GL accounts and default rules per book.</li><li>Lease categories and their extra accounts.</li><li>Cash-generating units and price indexes.</li></ul>`,
  usecases: `<ul><li>Vision India sets COMPUTER.PC to straight-line over 5 years with 10% salvage.</li><li>Vision US creates a VEHICLE.LEASE category for leased cars.</li><li>Vision Gulf defines a packaging CGU for impairment testing.</li></ul>`,
  concept: `<p>A category stores what a group of assets has in common. That includes leased or owned, personal or real property, capitalized, and In physical inventory, plus accounts and default rules for each book${c('ov')}.</p>
    <p><b>Accounts per book</b>${c('ov')}:</p>
    <ul><li>Asset Cost, Asset Clearing, Depreciation Expense and Accumulated Depreciation.</li><li>Bonus Expense and Bonus Reserve (default to depreciation expense and reserve).</li><li>CIP Cost, CIP Clearing and Unplanned Depreciation Expense.</li></ul>
    <p><b>Default rules</b> are set by date-placed-in-service range: Depreciate, method and life (or rates), depreciation limit, bonus rule, prorate and retirement conventions, and default salvage %. Tax books can also have a ceiling, capital gains threshold and Straight line for retirements. There are subcomponent and group rules too (see 1D.2, 2C.2)${c('ov')}.</p>
    <p>A <b>cash-generating unit</b> is the smallest group of assets with largely independent cash inflows, for example a whole mine served by its private railway${c('cguw')}${c('cguu')}. A <b>price index</b> is attached through the category and drives price-index revaluation${c('pi')}.</p>`,
  process: `<ol><li>Manage Asset Category > Create. Enter the major and minor category, description, category type, ownership, property type and class, and tick Capitalized, Enabled and In physical inventory${c('cr')}.</li>
    <li>Under Books, add each book and enter its accounts. Add impairment accounts if needed${c('cr')}.</li>
    <li>On Default Rules, add a row with method, life, conventions and salvage %. Save${c('cr')}.</li>
    <li>Lease category: Category Type Lease and Ownership Leased. Enter the lease accounts and the payment types excluded from liability and from cost${c('lc')}.</li>
    <li>CGU: Manage Cash Generating Units > Add Row with book, name and description${c('cgud')}.</li>
    <li>Price index: Manage Asset Price Indexes > Create with name and calendar, then a value per period for each fiscal year${c('pic')}.</li></ol>`,
  accounting: `<p>Category accounts drive every Assets journal: the cost account for additions, retirements, transfers, reclasses and capitalizations; expense and reserve for depreciation; and clearing for manual additions${c('ov')}.</p>
    <p>Lease accounts${c('lc')}:</p><ul><li>Lease Liability</li><li>Lease Interest Expense</li><li>Operating Lease Expense</li><li>Gain or Loss on Leased Asset</li><li>Lease Clearing (lease payments, and costs outside the liability such as initial direct costs)</li><li>Lease Currency Rate Gain or Loss</li></ul>`,
  config: `<table><tr><th>Setting</th><th>Meaning</th></tr>
    <tr><td>Placed in service range</td><td>Different defaults by date; a blank end date applies indefinitely${c('ov')}</td></tr>
    <tr><td>Table method</td><td>Must have as many periods as the book's prorate calendar${c('ov')}</td></tr>
    <tr><td>Default salvage %</td><td>Salvage = cost × %${c('ov')}</td></tr>
    <tr><td>Mass property eligible</td><td>Allows mass property assets${c('ov')}</td></tr>
    <tr><td>Payment Types Excluded from Liability / Cost</td><td>Lease defaults, such as variable payments and initial direct costs${c('lc')}</td></tr></table>`,
  flow: [['Category', 'Type, ownership, flags'], ['Books and accounts', 'Per book'], ['Default rules', 'By in-service range'], ['Assets default', 'Override per asset']],
  example: `<p>Vision India creates COMPUTER.PC (non-lease, owned, personal) for its corporate book. It uses straight-line over 5 years, monthly conventions and 10% default salvage. A 100,000 laptop added to the category gets 10,000 salvage automatically${c('cr')}${c('ov')}.</p>`,
  gotchas: `<ul><li>Expensed assets don't depreciate even if Depreciate is ticked${c('ov')}.</li>
    <li>A CGU assignment can't change in a period with an impairment on the asset, unless you roll back the impairment${c('cguy')}.</li>
    <li>Assets in categories without a price index should be excluded from price-index revaluation${c('pi')}.</li></ul>`,
  reports: `<p>Reconciliation reports are grouped by the category accounts (see 1N.1)${c('ov')}.</p>`,
  security: `<p>Setup task for implementers (see 2A.1).</p>`,
  takeaways: `<ul><li>Category = accounts + default rules per book.</li><li>Lease categories need six lease accounts.</li><li>CGUs and price indexes support impairment and revaluation.</li></ul>`,
}));
})();
