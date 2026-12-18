// Section 1C (Adjustments): fa-1c-1 … fa-1c-4.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const A = t => S('faalm', t);
const SRC = {
  adj: A('Adjustments'),
  gfin: A('Guidelines for Changing Financial and Depreciation Information'),
  cfd: A('Change Financial Details of an Asset'),
  cat: A('Change Categories'),
  mcat: A('Perform a Mass Category Change'),
  mcatwb: A('Perform a Mass Category Change Using an Integrated Workbook'),
  hcat: A('How can I change the asset category?'),
  del: A('How can I delete an asset?'),
  sl: A('Source Lines'),
  slt: A('Source Line Transfers'),
  slcip: A('Transfer Source Lines from CIP Assets to Capitalized Assets'),
  mslt: A('Create a Mass Source Line Transfer'),
  usl: A('Update Source Lines'),
  sltwb: A('Transfer Source Lines Using an Integrated Workbook'),
  gsus: A('Guidelines for Suspending and Resuming Depreciation'),
  sus: A('Suspend Depreciation'),
  res: A('Resume Depreciation'),
  suswb: A('Suspend or Resume Depreciation Using an Integrated Workbook'),
  unp: A('Unplanned Depreciation'),
  unpx: A('Enter Unplanned Depreciation'),
  unpam: A('Enter Unplanned Depreciation Amortized Beginning in the Following Period'),
  unpv: A('How can I view unplanned depreciation amounts?'),
  uop: A('Units of Production Depreciation'),
  uopimp: A('How Units of Production Import Data Is Processed'),
  madj: A('How Fixed Asset Mass Adjustments Import Data Is Processed'),
  gmass: A('Guidelines for Creating Mass Transactions'),
  mdep: A('Enter Mass Depreciation Rules'),
  depwb: A('Create and Update Depreciation Rules in an Integrated Workbook'),
  desc: A('Asset Descriptive Details'),
  mdesc: A('How Mass Update Descriptive Details Import Data Is Processed'),
  hdesc: A('How can I change the descriptive details of an asset?'),
};

FFA.topics['fa-1c-1'] = T(['adj', 'gfin', 'cfd', 'cat', 'mcat', 'mcatwb', 'hcat', 'del'], c => ({
  learn: `<ul><li>What you can change in the period of addition and what you can change later.</li><li>Expensed versus amortized adjustments, and why the choice sticks.</li><li>Changing category, and why the depreciation rules don't follow.</li></ul>`,
  usecases: `<ul><li>Vision US moves a machine to a heavier product line and gives it a 6-year life.</li><li>Vision India finds 200 PCs set up in the wrong category.</li></ul>`,
  concept: `<p>In the period an asset is added you can change all of its financial information. In later periods you can change cost, salvage value, prorate convention, depreciation method, life, rate, bonus rule and depreciation ceiling. A fully retired asset can't be changed${c('gfin')}.</p>
    <p>A <b>cost adjustment</b> is anything that changes the recoverable cost, such as cost or salvage value. You can make it manually, or automatically by adding a mass addition to an existing asset${c('adj')}.</p>
    <p>Once depreciation has run, you choose how to treat a change${c('adj')}:</p>
    <ul><li><b>Expense:</b> Assets recalculates depreciation and takes the whole difference in the current period as a one-time entry.</li>
    <li><b>Amortize:</b> the change is spread forward from an amortization start date, which you can backdate. Anything missed since that date is taken in the current period.</li></ul>`,
  process: `<ol><li>Assets page > Adjust Assets panel tab > search for and select the asset > Change Financial Details${c('cfd')}.</li>
    <li>Tick Amortize if you want the change spread over the remaining life${c('cfd')}.</li>
    <li>Enter the new method, life or salvage value, then Submit. Check the result on the asset${c('cfd')}.</li>
    <li>For category, choose Change Category on the same page, enter the New Category and Submit${c('hcat')}.</li>
    <li>For many assets: Mass tab > Create > Category change, or the Manage Mass Category Change workbook. Set the posting status to Post and click Save and Post Transactions${c('mcat')}${c('mcatwb')}.</li></ol>`,
  accounting: `<p>A category change after the period of addition moves cost and accumulated depreciation to the new category's accounts. The entries are made when you create accounting${c('cat')}.</p>
    <p>For amortized method changes, accumulated depreciation isn't recalculated. The new rules apply to the remaining life. Life-based methods spread the amount over the remaining life, and diminishing value methods use the recoverable net book value at the time of the change${c('adj')}.</p>`,
  config: `<table><tr><th>Mass category change option</th><th>Effect</th></tr>
    <tr><td>Retain category descriptive flexfield values</td><td>Keeps the flexfield values${c('mcat')}</td></tr>
    <tr><td>Inherit depreciation rules of new category</td><td>Applies the new category's rules${c('mcat')}</td></tr></table>`,
  flow: [['Adjust Assets', 'Find the asset'], ['Change Financial Details / Category', 'New values'], ['Expense or Amortize', 'Only after depreciation has run'], ['Create Accounting', 'Adjustment journals']],
  example: `<p>Vision US moves its crank shaft machine to a heavy-vehicle category. On Change Financial Details it ticks Amortize and sets method STL, life 6 years and salvage 2,750. The remaining cost is spread over the remaining life${c('cfd')}.</p>`,
  gotchas: `<ul><li>Once you amortize an adjustment, you can't expense any later adjustment for that asset in that book${c('adj')}.</li>
    <li>A single category change doesn't bring in the new category's default depreciation rules. Change them yourself, or use a mass change with Inherit depreciation rules${c('cat')}${c('mcat')}.</li>
    <li>Fully retired assets can't change category${c('cat')}.</li>
    <li>You can delete an asset only in the period it was added and before accounting is created. Group assets can be disabled but not deleted${c('del')}.</li></ul>`,
  reports: `<p>Verify the change on the asset after submitting${c('cfd')}.</p>`,
  security: `<p>Adjustments can go through approvals (see 1M.1).</p>`,
  takeaways: `<ul><li>Everything can change in the period of addition; afterwards, the listed fields only.</li><li>Expense means one-time catch-up; amortize means spread forward, and the choice sticks.</li><li>A category change moves balances but not rules.</li></ul>`,
}));

FFA.topics['fa-1c-2'] = T(['sl', 'slt', 'slcip', 'mslt', 'usl', 'sltwb', 'adj'], c => ({
  learn: `<ul><li>What a source line is and what you can edit on it.</li><li>The source line transfers that are allowed, and their depreciation effect.</li><li>Moving cost from a CIP asset to a capitalized asset.</li></ul>`,
  usecases: `<ul><li>Freight for two Vision India machines was all charged to one of them.</li><li>Vision US needs to move part of an invoice from asset 0001 to 0003.</li></ul>`,
  concept: `<p>Source lines record where an asset's cost came from, such as Payables invoice lines or Projects capital assets. They carry cost, invoice number, line, PO, project and task${c('sl')}.</p>
    <p>Transfers are allowed between capitalized and capitalized, CIP and CIP, capitalized and CIP (either way), and expensed and expensed. Lines can't move between expensed assets and CIP or capitalized assets${c('slt')}.</p>`,
  process: `<ol><li>Single transfer: select the asset in Adjust Assets and transfer the source line, choosing Expense or Amortize for each capitalized asset${c('slt')}.</li>
    <li>Many lines: Adjust Assets in Spreadsheet, transaction type Source Line Transfer. Enter the batch, asset, amount, destination asset and amortization, set Posting Status to Post, then Save and Post Transactions${c('mslt')}${c('sltwb')}.</li></ol>`,
  accounting: `<p>Moving USD 28,000 of freight from a CIP machine to a capitalized one gives DR Asset Cost 28,000, CR CIP Cost 28,000. Machine 1 goes from 1,200,000 to 1,228,000, and machine 2 from 985,000 to 957,000${c('slcip')}.</p>
    <p>Capitalized to CIP removes some of the depreciation, because CIP doesn't depreciate. CIP to capitalized can trigger catch-up depreciation${c('slt')}.</p>`,
  config: `<table><tr><th>Line origin</th><th>CIP asset</th><th>Capitalized asset</th></tr>
    <tr><td>Entered manually</td><td>All fields${c('usl')}</td><td>All fields except the line amount${c('usl')}</td></tr>
    <tr><td>From a feeder (Payables, Projects)</td><td>Description and line amount only${c('usl')}</td><td>Description only${c('usl')}</td></tr></table>`,
  flow: [['Find the source line', 'On the asset'], ['Choose the destination', 'Allowed type pair'], ['Expense or Amortize', 'For capitalized assets'], ['Post', 'Cost moves; depreciation recalculated']],
  example: `<p>Vision India installed machine 1 in January and capitalized it. In February it moves half the USD 56,000 freight (28,000) from CIP machine 2. It <b>expenses</b> the transfer, so machine 1 catches up depreciation on the freight from the period it was capitalized${c('slcip')}.</p>`,
  gotchas: `<ul><li>Only manual source lines can be added to CIP assets${c('adj')}.</li>
    <li>One Oracle page says feeder source lines can't be changed at all${c('sl')}. Update Source Lines allows the description, and on CIP assets the line amount${c('usl')}. Follow the detailed page.</li>
    <li>If depreciation on the moved cost must be calculated from an earlier period, expense the transfer rather than amortize it, as in Oracle's freight example${c('slcip')}.</li></ul>`,
  reports: `<p>The source lines on the asset show the trail after a transfer${c('sl')}.</p>`,
  security: `<p>Same access as other adjustments.</p>`,
  takeaways: `<ul><li>Expensed source lines stay with expensed assets.</li><li>CIP to capitalized: DR Asset Cost, CR CIP Cost.</li><li>Feeder lines can only be edited in limited ways.</li></ul>`,
}));

FFA.topics['fa-1c-3'] = T(['gsus', 'sus', 'res', 'suswb', 'unp', 'unpx', 'unpam', 'unpv', 'uop', 'uopimp'], c => ({
  learn: `<ul><li>How suspended depreciation is caught up.</li><li>Unplanned depreciation, its limits, and amortizing it.</li><li>Units of production depreciation and loading production.</li></ul>`,
  usecases: `<ul><li>Vision Gulf mothballs a generator for six months.</li><li>Vision India runs a press on double shifts and books extra wear.</li><li>Vision US depreciates a quarry by tonnes extracted.</li></ul>`,
  concept: `<p><b>Suspend and resume.</b> For table and calculated methods, the life includes the periods not depreciated, and missed depreciation is caught up in the last period of the life. Flat-rate methods carry on at the rate; net-book-value flat rates restart from the NBV at the beginning of the fiscal year you resume in. If you suspend at addition, the missed depreciation is expensed in the period depreciation is enabled${c('gsus')}.</p>
    <p><b>Unplanned depreciation</b> mainly serves German and Dutch rules. It changes NBV and accumulated depreciation without touching cost. Year-to-date, life-to-date and NBV update at once, and you can enter positive or negative amounts in the current period${c('unp')}.</p>
    <p><b>Units of production:</b> depreciation = (production for the period ÷ capacity) × recoverable cost. Time doesn't matter${c('uop')}.</p>`,
  process: `<ol><li>Suspend: Adjust Assets > select the asset > Actions > Suspend Depreciation > enter details > OK. Resume works the same way${c('sus')}${c('res')}.</li>
    <li>For many assets, use the Manage Mass Suspend or Resume Depreciation workbook, then Save and Post Transactions${c('suswb')}.</li>
    <li>Unplanned: enter the amount and expense account in the current period. Choose whether to amortize it from the next period${c('unp')}${c('unpam')}.</li>
    <li>Production: load the Import Units of Production template (FA_PRODUCTION_INTERFACE), then run Upload Units of Production for the book${c('uopimp')}.</li></ol>`,
  accounting: `<p>Unplanned depreciation posts to the expense account you choose when you enter it${c('unp')}.</p>
    <p>Example: a EUR 120,000 press, 5 years, straight line, 4 periods a year, depreciates 6,000 a quarter. EUR 10,000 unplanned in year 2 quarter 4 raises accumulated depreciation to 58,000${c('unpx')}.</p>
    <ul><li><b>Not amortized:</b> 6,000 a quarter continues, and the asset is fully reserved early${c('unpx')}.</li>
    <li><b>Amortized:</b> the remaining NBV is spread over the remaining life, at about 5,167 a quarter${c('unpam')}.</li></ul>`,
  config: `<table><tr><th>Corporate book</th><th>Tax book</th><th>Allowed?</th></tr>
    <tr><td>Production method</td><td>Production method</td><td>Yes${c('uop')}</td></tr>
    <tr><td>Production method</td><td>Any method</td><td>Yes${c('uop')}</td></tr>
    <tr><td>Non-production method</td><td>Production method</td><td>No${c('uop')}</td></tr></table>`,
  flow: [['Suspend', 'No depreciation'], ['Resume', 'Catch-up by method type'], ['Unplanned', 'NBV changes, cost unchanged'], ['Production upload', 'Depreciation by usage']],
  example: `<p>Oracle's example, in EUR, applied to a Vision India press: press B covers for a failed press. It enters EUR 10,000 of unplanned depreciation in year 2 quarter 4 and amortizes it, so depreciation becomes about 5,167 a quarter. Two years later output drops, and it enters -5,000 of unplanned depreciation, which partly reverses the earlier amount${c('unpam')}.</p>`,
  gotchas: `<ul><li>Unplanned depreciation can't exceed the current NBV${c('unp')}.</li>
    <li>Unplanned depreciation is not allowed with table-based methods, for assets shared between balancing segments, for prior-period retirements, or with mass changes. After amortizing, no expensed adjustments are allowed${c('unp')}.</li>
    <li>In the period of addition, unplanned depreciation isn't tracked as an adjustment transaction${c('unpv')}.</li>
    <li>Units of production can't be used for CIP assets, with expense ceilings, or loaded with accumulated depreciation. Load zero and give the life-to-date production as this period's production${c('uop')}.</li>
    <li>You can switch to a production method only in the period of addition${c('uop')}.</li></ul>`,
  reports: `<p>On Inquire Assets, View > Depreciation Details shows unplanned amounts as depreciation adjustments. View > Transactions shows each amount's type and account${c('unpv')}.</p>`,
  security: `<p>Same access as other adjustments.</p>`,
  takeaways: `<ul><li>Suspended depreciation is caught up according to the method type.</li><li>Unplanned depreciation changes NBV, not cost, and has hard limits.</li><li>Units of production depreciation follows usage, not time.</li></ul>`,
}));

FFA.topics['fa-1c-4'] = T(['madj', 'gmass', 'mdep', 'depwb', 'desc', 'mdesc', 'hdesc'], c => ({
  learn: `<ul><li>Which changes can be made in mass, and the three ways to do it.</li><li>Posting statuses and fixing mass adjustment errors.</li><li>Descriptive details, which have no financial effect.</li></ul>`,
  usecases: `<ul><li>Vision US changes every San Francisco PC to a 3-year life with a half-year convention.</li><li>Vision Gulf loads new tag numbers after a physical count.</li></ul>`,
  concept: `<p>Mass transactions use interface tables to process many assets at once, including changes from external systems. They cover adjustments, retirements and reinstatements, and transfers${c('gmass')}.</p>
    <p>The Fixed Asset Mass Adjustments Import can process many change types${c('madj')}:</p>
    <ul><li>Financial changes: financial details, category, depreciation rules, suspend and resume, unplanned depreciation.</li>
    <li>Source lines: transfer, add, edit and delete.</li>
    <li>Other: delete assets, capitalize and reverse capitalize, transfer reserve, change group.</li></ul>
    <p><b>Descriptive details</b> are tracking data with no financial effect. Asset number and description are required. Others include tag, serial, parent asset, model, manufacturer, ownership, and owned or leased${c('desc')}.</p>`,
  process: `<ol><li>From the UI: Adjust Assets > Mass tab > Create. Pick the book and transaction type (for example Cost and rules change), set the selection criteria and new rules, then Submit${c('mdep')}.</li>
    <li>Then open the Adjustments infotile, select the group and click Prepare. In the spreadsheet set the posting status to Post and click Save and Post Transactions${c('mdep')}.</li>
    <li>From a workbook: Adjust Assets in Spreadsheet with the same transaction type${c('depwb')}.</li>
    <li>From a file: load the Mass Adjustments Import template, then post from the Adjustments infotile (Post Mass Financial Transactions)${c('madj')}.</li>
    <li>Descriptive details: Update Descriptive Details page for one asset, or the Post Mass Update Descriptive Details import and process for many${c('hdesc')}${c('mdesc')}.</li></ol>`,
  accounting: `<p>Financial mass adjustments account like single ones. Descriptive details have no financial impact${c('desc')}.</p>
    <p>In FA_ADJUSTMENTS_T, the cost is the adjustment amount if a rate or amount is given in FA_ADJ_RATES_INT_V. Otherwise it is the new total cost${c('madj')}.</p>`,
  config: `<table><tr><th>Posting status</th><th>Meaning</th></tr>
    <tr><td>New</td><td>May need more information${c('madj')}</td></tr>
    <tr><td>On Hold</td><td>Not processed until set to Post${c('madj')}</td></tr>
    <tr><td>Post</td><td>Ready for Post Mass Financial Transactions${c('madj')}</td></tr>
    <tr><td>Error</td><td>Invalid; set to Delete to remove${c('madj')}</td></tr>
    <tr><td>Delete</td><td>Not posted${c('madj')}</td></tr></table>`,
  flow: [['Select assets', 'Mass tab, workbook or FBDI'], ['New rules or values', 'Transaction group'], ['Posting status Post', 'Save and Post Transactions'], ['Errors', 'Exceptions > Prepare > fix > repost']],
  example: `<p>Vision US creates transaction group New Depreciation Rules. It selects capitalized Computer-PC assets in San Francisco on STL with a MONTH convention, and sets STL 30B, a 3-year life and a Half-Year convention. It then prepares, sets the lines to Post, and saves and posts${c('mdep')}.</p>`,
  gotchas: `<ul><li>Post Mass Financial Transactions waits if Calculate Depreciation errored or is running. Fix or wait, then resubmit${c('madj')}.</li>
    <li>The descriptive details import doesn't validate descriptive flexfield values, so enter them correctly${c('mdesc')}.</li>
    <li>Don't reorder or delete template columns${c('madj')}.</li></ul>`,
  reports: `<p>The Post Mass Financial Transactions log lists the failed rows. Correct them from Exceptions on the Adjustments infotile${c('madj')}.</p>`,
  security: `<p>Same access as single adjustments.</p>`,
  takeaways: `<ul><li>Mass changes can be made from the Mass tab, a workbook or a file.</li><li>Only rows in Post are processed.</li><li>Descriptive details aren't financial.</li></ul>`,
}));
})();
