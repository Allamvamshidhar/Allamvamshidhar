// Section 1K (Impairment and revaluation): fa-1k-1, fa-1k-2.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const A = t => S('faalm', t);
const SRC = {
  imp: A('Asset Impairments'),
  st: A('How Impairment Status Is Set'),
  cgu: A('View an Impairment Accounting Entry'),
  rv: A('Impairment Loss Reversals'),
  crv: A('Create an Impairment Reversal'),
  upd: A('How can I update a cash-generating unit impairment allocation?'),
  post: A('How can I post an impairment transaction?'),
  rb: A('How can I roll back an impairment transaction?'),
  del: A('How can I delete an impairment transaction?'),
  bd: A('Can I enter a backdated transaction for an asset on which an impairment transaction was performed?'),
  ov: A('Overview of Revaluing Assets'),
  mi: A('How Fixed Asset Mass Revaluations Import Data Is Processed'),
  rules: A('Asset Revaluation Rules'),
  vt: A('Asset Revaluation Value Types'),
  wb: A('Enter Revaluation in an Integrated Workbook'),
  cost: A('Create an Asset Cost Revaluation Transaction'),
  fr: A('Guidelines for Revaluing Fully Reserved Assets'),
  fund: A('Fund-Based Accounting'),
  en: A('How can I enable asset revaluation for an existing asset book?'),
};

FFA.topics['fa-1k-1'] = T(['imp', 'st', 'cgu', 'rv', 'crv', 'upd', 'post', 'rb', 'del', 'bd'], c => ({
  learn: `<ul><li>When an asset is impaired and how the loss is measured.</li><li>Impairing a single asset or a cash-generating unit (CGU).</li><li>Previewing, posting, rolling back and reversing impairments.</li></ul>`,
  usecases: `<ul><li>Vision Gulf's packaging unit loses a key customer and its machines are worth less than their book value.</li><li>A year later the market recovers and Vision Gulf reverses part of the loss.</li></ul>`,
  concept: `<p>An asset is impaired when its carrying amount exceeds its <b>recoverable amount</b>: the higher of net selling price and value in use. The carrying amount is reduced to the recoverable amount, and that reduction is the <b>impairment loss</b>${c('imp')}.</p>
    <p>If a single asset's recoverable amount can't be estimated, measure the loss for its <b>cash-generating unit</b>. Then allocate it to the unit's assets in proportion to their NBV${c('imp')}.</p>
    <p>A <b>reversal</b> restores a prior loss when the recoverable amount rises. The carrying amount after reversal can't exceed the lower of the recoverable amount and the NBV the asset would have had with no impairment${c('rv')}.</p>
    <ul><li>Recoverable amount above historical NBV: reversal = historical NBV − NBV.</li><li>Otherwise: reversal = recoverable amount − NBV${c('rv')}.</li></ul>`,
  process: `<ol><li>Impair Assets > Create. Select the book and open the Create Impairment spreadsheet${c('crv')}.</li>
    <li>Choose the impairment type and enter the transaction group, impairment date, status Preview, and net selling price and/or value in use. Submit${c('crv')}.</li>
    <li>Process Impairments runs and the status becomes Previewed. Check the Impairment Loss column${c('crv')}.</li>
    <li>For a CGU, optionally click Update Allocation. The allocated total must equal the CGU loss${c('upd')}${c('post')}.</li>
    <li>Click Post for one row, or Actions > Post Batch for the group${c('crv')}.</li>
    <li>Run Create Accounting and check Asset Inquiry${c('crv')}.</li></ol>`,
  accounting: `<p>Each asset's share debits impairment expense and credits impairment reserve${c('cgu')}.</p>
    <p>Oracle's CGU figures, applied to a Vision Gulf packaging unit of three machines${c('cgu')}:</p>
    <ul><li>Unit NBV 20,000, plus goodwill 2,000, minus net selling price 10,000, gives a loss of 12,000.</li><li>Goodwill takes 2,000. The other 10,000 is split by NBV: 2,500, 2,500 and 5,000.</li></ul>
    <table><tr><th>Machine (NBV)</th><th>Dr Impairment expense</th><th>Cr Impairment reserve</th></tr><tr><td>Form-fill-seal (5,000)</td><td>2,500</td><td>2,500</td></tr><tr><td>Batch coding (5,000)</td><td>2,500</td><td>2,500</td></tr><tr><td>Wrapping (10,000)</td><td>5,000</td><td>5,000</td></tr></table>`,
  config: `<table><tr><th>Status</th><th>Meaning</th></tr>
    <tr><td>New / Preview / Previewed</td><td>Entered; ready to preview; loss calculated and ready to post${c('st')}</td></tr>
    <tr><td>Preview Failed / Post Failed</td><td>Depreciation calculation failed in preview, or posting failed${c('st')}</td></tr>
    <tr><td>Posted</td><td>Posted successfully${c('st')}</td></tr>
    <tr><td>Rollback / Running Rollback / Rollback Complete / Rollback Failed</td><td>Rollback stages${c('st')}</td></tr></table>`,
  flow: [['Create Impairment', 'Status Preview'], ['Process Impairments', 'Previewed'], ['Update Allocation', 'CGU only'], ['Post', 'Posted'], ['Create Accounting', 'Expense and reserve']],
  example: `<p>Vision Gulf impairs its packaging CGU. After preview it updates the allocation, posts the batch and runs Create Accounting. In the next period's review, the recoverable amount has risen, so it creates an Impairment reversal row with the new net selling price, previews and posts${c('cgu')}${c('crv')}.</p>`,
  gotchas: `<ul><li>Roll back only Posted impairments, and only in the period they were posted (Actions > Rollback)${c('rb')}.</li>
    <li>Delete only in New, Previewed, Depreciation Failed or Posting Failed status${c('del')}.</li>
    <li>No backdated transactions on an asset impaired in the same fiscal year; current-period transactions are fine${c('bd')}.</li>
    <li>Impaired assets can't be transferred to another book (see 1E.2).</li></ul>`,
  reports: `<p>Process Impairments validates CGU totals against the individual assets and prints the Impairment Transactions report${c('post')}.</p>`,
  security: `<p>Asset books are secured by book; see 1A.1.</p>`,
  takeaways: `<ul><li>Recoverable amount = higher of net selling price and value in use.</li><li>Preview → Post → Create Accounting.</li><li>Rollback only in the posting period.</li></ul>`,
}));

FFA.topics['fa-1k-2'] = T(['ov', 'en', 'rules', 'vt', 'cost', 'wb', 'mi', 'fr', 'fund'], c => ({
  learn: `<ul><li>Revaluing assets to fair value with the Cost or NBV method.</li><li>The book's revaluation rules and the value types.</li><li>Fully reserved assets and fund-based accounting.</li></ul>`,
  usecases: `<ul><li>Vision India revalues its land and buildings to fair value every three years.</li><li>Vision US revalues a range of machines by 10%.</li></ul>`,
  concept: `<p>Revaluation carries assets at fair value at the revaluation date, less later depreciation and impairment${c('ov')}.</p>
    <ul><li><b>Cost method:</b> reserve = gross − net carrying amount. Accumulated impairment is unchanged${c('ov')}.</li>
    <li><b>NBV method:</b> eliminates reserve and impairment against the gross amount${c('ov')}.</li></ul>
    <p><b>Increases</b> go to profit or loss to the extent they reverse an earlier decrease; the rest is credited to revaluation reserve. <b>Decreases</b> are debited to revaluation reserve up to its credit balance; the rest goes to profit or loss${c('ov')}.</p>`,
  process: `<ol><li>Setup: define revaluation rules on the book and revaluation accounts on the category's Accounting Rules${c('en')}.</li>
    <li>Revalue Assets > Create. Select the book and enter a transaction group and method${c('cost')}.</li>
    <li>Enter the asset range and value type, for example Capitalized, assets 00010–00099, Percent 10. Submit${c('cost')}.</li>
    <li>Revalue Assets > Prepare All. In the Manage Revaluations workbook set Posting Status to Post and Submit. Post Mass Fixed Asset Financial Transactions runs${c('wb')}.</li>
    <li>For volume, load FA_ADJUSTMENTS_T in the Fixed Asset Mass Revaluations Import template and run Post Mass Fixed Asset Financial Transactions${c('mi')}.</li></ol>`,
  accounting: `<p>Calculate Depreciation works out the revalued reserve and impairment at the revaluation date by method${c('ov')}. Revaluation reserve changes only through revaluation, impairment and retirement, or through amortization if that rule is on${c('rules')}.</p>
    <p><b>Fund-based accounting</b> (UK local authority, SORP) allows NBV revaluation only. Charges to income and expenditure are moved with Dr Capital Fund or Capital Adjustment Account, Cr General Fund${c('fund')}.</p>`,
  config: `<table><tr><th>Book rule</th><th>Effect</th></tr>
    <tr><td>Allow revaluation</td><td>Cost, Net book value or both${c('rules')}</td></tr>
    <tr><td>Revalue depreciation reserve</td><td>Yes: reserve = revalued cost − revalued NBV. Not with the NBV method${c('rules')}</td></tr>
    <tr><td>Revalue YTD depreciation</td><td>Yes: revalue from the start of the year and restate YTD${c('rules')}</td></tr>
    <tr><td>Amortize revaluation reserve</td><td>Amortize it over the remaining life${c('rules')}</td></tr>
    <tr><td>Retire revaluation reserve</td><td>Retire it in proportion to cost retired${c('rules')}</td></tr>
    <tr><td>Include current period depreciation</td><td>Yes: revalue at period end; No: at period start${c('rules')}</td></tr>
    <tr><td>Revalue fully reserved assets</td><td>With Life extension factor (required), Maximum revaluations and Life extension ceiling${c('rules')}</td></tr>
    <tr><td>Value types</td><td>Cost: Percent, Amount, Fair Value, Price Index, Percent and Fair Value, Amount and Fair Value. NBV: Percent, Amount, Fair Value${c('vt')}</td></tr></table>`,
  flow: [['Book rules and category accounts', 'Setup'], ['Create Revaluation', 'Method and value type'], ['Prepare All', 'Workbook: Post'], ['Post Mass Fixed Asset Financial Transactions', 'Revalued'], ['Calculate Depreciation', 'Reserve recalculated']],
  example: `<p>Vision India revalues a building with the NBV method and value type Fair Value. The accumulated depreciation is eliminated against cost, and the building is restated to the fair value. The increase is credited to revaluation reserve, unless it reverses an earlier decrease charged to profit or loss${c('vt')}${c('ov')}.</p>`,
  gotchas: `<ul><li>Fully reserved assets can't be revalued under units of production methods${c('fr')}.</li>
    <li>To revalue a fully reserved asset without extending its life: Life extension factor 1 and value type Price Index or Percent${c('fr')}${c('rules')}.</li>
    <li>Fully reserved assets with past financial transactions allow only Percentage and Fair Value or Amount and Fair Value${c('fr')}.</li>
    <li>If Post Mass Fixed Asset Financial Transactions ends in error, see the errors library${c('mi')}.</li>
    <li>Revalued assets can't be transferred to another book (see 1E.2).</li></ul>`,
  reports: `<p>Check the revaluation with asset or transaction inquiry${c('wb')}.</p>`,
  security: `<p>Asset books are secured by book; see 1A.1.</p>`,
  takeaways: `<ul><li>Cost method keeps impairment; NBV method nets everything against cost.</li><li>Increases reverse earlier P&amp;L decreases first, then go to reserve.</li><li>Rules live on the book; accounts on the category.</li></ul>`,
}));
})();
