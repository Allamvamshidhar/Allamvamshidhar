// Daily insights, batch 14: Assets and Tax. Each paraphrases the cited 26D FAQ page. Append only.
(function () {
const S = FFA.S, A = t => S('faalm', t), T = t => S('fautx', t);
const add = (src, meta, fn) => (FFA.insights = FFA.insights || []).push(Object.assign(FFA.topic({ a: src }, ['a'], fn), meta));

add(A('Can I enter a backdated transaction for an asset on which an impairment transaction was performed?'), { id: 'ins-fa-impair-backdate', title: 'After an impairment, no backdated transactions on that asset in the same fiscal year', modules: ['fa'], level: 'advanced', topics: ['fa-1k-1', 'fa-1c-1'] }, c => ({
  problem: `Vision US impaired a machine in June and now needs a cost adjustment back-dated to March.`,
  flow: [['Rule', `You can't backdate a transaction when an impairment was done in the same fiscal year; current-period transactions still work ${c('a')}.`]],
  resolution: `<ol><li>Enter the adjustment in the current period ${c('a')}.</li><li>Do retroactive adjustments before impairing.</li></ol>`,
  why: `Year-end impairment testing should come after the clean-up.`,
}));
add(A('How is an asset with a 1 month life depreciated?'), { id: 'ins-fa-one-month', title: 'A one-month-life asset: Divide Depreciation decides whether it fully depreciates in one period', modules: ['fa'], level: 'intermediate', topics: ['fa-1d-1', 'fa-2c-1'] }, c => ({
  problem: `An asset with one month life left a little depreciation for the next month.`,
  flow: [['Evenly', `Fully depreciated in the period of addition ${c('a')}.`], ['By days', `Can spill into the next month if the prorate date is after the first day of the period ${c('a')}.`]],
  resolution: `<ol><li>Check the book's Divide Depreciation option ${c('a')}.</li></ol>`,
  why: `One setting explains the leftover.`,
}));
add(A("What's a reinstatement?"), { id: 'ins-fa-reinstate-latest', title: 'You can reinstate only the most recent retirement', modules: ['fa'], level: 'intermediate', topics: ['fa-1g-2'] }, c => ({
  problem: `Two partial retirements were entered; the first was the mistake.`,
  flow: [['Rule', `Reinstatement undoes individual or mass retirements, but only the most recent or processed one ${c('a')}.`]],
  resolution: `<ol><li>Reinstate the latest, then the earlier one, then re-enter the correct retirement ${c('a')}.</li></ol>`,
  why: `Order matters when undoing.`,
}));
add(A("What's a subcomponent asset?"), { id: 'ins-fa-subcomponent-txn', title: 'Transactions on a parent asset don\'t flow to its subcomponents', modules: ['fa'], level: 'intermediate', topics: ['fa-1d-2', 'fa-1g-1'] }, c => ({
  problem: `A server was retired, but its attached storage unit is still depreciating.`,
  flow: [['Rule', `Subcomponents are tracked separately; transactions on the parent aren't copied to them. Both must be in the same corporate book ${c('a')}.`]],
  resolution: `<ol><li>Retire or transfer subcomponents separately ${c('a')}.</li></ol>`,
  why: `It prevents orphan assets.`,
}));
add(A("What's a CIP asset?"), { id: 'ins-fa-cip-nodep', title: 'CIP assets don\'t depreciate until placed in service', modules: ['fa'], level: 'basic', topics: ['fa-1h-1', 'fa-1b-1'] }, c => ({
  problem: `A building under construction shows no depreciation.`,
  flow: [['Rule', `CIP collects cost as you build; it doesn't depreciate. Capitalize to place in service and start depreciation ${c('a')}.`], ['Where to track', `Assets or, for detail, Projects ${c('a')}.`]],
  resolution: `<ol><li>Capitalize when the asset is ready to use ${c('a')}.</li></ol>`,
  why: `Late capitalization understates depreciation.`,
}));
add(A('How can I reverse capitalize an asset that should not have been capitalized?'), { id: 'ins-fa-reverse-cap-bulk', title: 'Reverse capitalize several CIP assets at once', modules: ['fa'], level: 'intermediate', topics: ['fa-1h-1'] }, c => ({
  problem: `Five assets were capitalized too early.`,
  flow: [['How', `Capitalize CIP Assets › search › select all five › Reverse Capitalize ${c('a')}.`]],
  resolution: `<ol><li>Select them together ${c('a')}.</li></ol>`,
  why: `Saves five separate reversals.`,
}));
add(A('How can I update a cash-generating unit impairment allocation?'), { id: 'ins-fa-cgu-allocation', title: 'Cash-generating unit impairments: allocations must add up to the unit\'s loss', modules: ['fa'], level: 'advanced', topics: ['fa-1k-1'] }, c => ({
  problem: `The impairment for a production line should go more to one machine.`,
  flow: [['How', `Manage Impairments › Update Allocation ${c('a')}.`], ['Rule', `Asset allocations must equal the unit's calculated loss; only for cash-generating unit impairments ${c('a')}.`]],
  resolution: `<ol><li>Rebalance before posting ${c('a')}.</li></ol>`,
  why: `Unbalanced allocations won't post.`,
}));
add(A('How can I post an impairment transaction?'), { id: 'ins-fa-post-impair', title: 'Impairments are previewed first, then posted', modules: ['fa'], level: 'basic', topics: ['fa-1k-1'] }, c => ({
  problem: `An impairment was entered, but the asset value hasn't changed.`,
  flow: [['How', `Impair Assets › query Previewed › select › Post; allocations can be updated first ${c('a')}.`]],
  resolution: `<ol><li>Post the previewed transaction ${c('a')}.</li></ol>`,
  why: `Previewed isn't final.`,
}));
add(A('How can I view unplanned depreciation amounts?'), { id: 'ins-fa-unplanned-view', title: 'Unplanned depreciation shows as a depreciation adjustment in Depreciation Details', modules: ['fa'], level: 'intermediate', topics: ['fa-1c-3', 'fa-1d-1'] }, c => ({
  problem: `Where did the unplanned depreciation entered last month go?`,
  flow: [['Where', `Inquire Assets › Financial Details › View › Depreciation Details: it's a depreciation adjustment amount for the period ${c('a')}.`]],
  resolution: `<ol><li>Look for the adjustment amount, not a separate line ${c('a')}.</li></ol>`,
  why: `It isn't labelled "unplanned".`,
}));
add(A('How can I view accounting information in another currency?'), { id: 'ins-fa-reporting-accounting', title: 'Asset accounting in the reporting currency: pick the reporting ledger on View Accounting', modules: ['fa'], level: 'intermediate', topics: ['fa-1b-6'] }, c => ({
  problem: `Group finance wants Vision India's asset entries in USD.`,
  flow: [['How', `Asset Inquiry › Transactions › View Accounting › choose the reporting ledger ${c('a')}.`]],
  resolution: `<ol><li>Select the reporting ledger on Accounting Lines ${c('a')}.</li></ol>`,
  why: `No report needed.`,
}));
add(A('How can I adjust the number of units in an asset?'), { id: 'ins-fa-units', title: 'Change asset units from Transfer Assets, not Adjust', modules: ['fa'], level: 'basic', topics: ['fa-1e-1'] }, c => ({
  problem: `10 laptops were capitalized as one unit.`,
  flow: [['How', `Transfer Assets › Adjust Units › add a row with the new units › Submit ${c('a')}.`]],
  resolution: `<ol><li>Use Adjust Units ${c('a')}.</li></ol>`,
  why: `Units are an assignment change, not a financial one.`,
}));
add(A('How can I change the asset category?'), { id: 'ins-fa-change-category', title: 'Changing an asset\'s category is done from Adjust Assets', modules: ['fa'], level: 'basic', topics: ['fa-1c-1'] }, c => ({
  problem: `Furniture was added under Computers.`,
  flow: [['How', `Adjust Assets › query › Change Category › New Category › Submit ${c('a')}.`]],
  resolution: `<ol><li>After depreciation, the change moves cost and accumulated depreciation to the new category's accounts with no catch-up depreciation, and later depreciation uses the new accounts (✓ Checked in a test instance (Dec 2026), draft accounting).</li></ol>`,
  why: `The category drives accounts and life.`,
}));
add(T('Can I see adjustments in the Sales Tax Report when no tax rate exists for the tax jurisdiction?'), { id: 'ins-tx-jurisdiction-rate', title: 'No jurisdiction rate, no adjustment on the Sales Tax Report', modules: ['tx'], level: 'advanced', topics: ['tx-1f-1', 'tx-1b-2'] }, c => ({
  problem: `Vision US adjustments for a county are missing from the Sales Tax Report.`,
  flow: [['Rule', `Adjustments are reported only for jurisdictions that have their own tax rate ${c('a')}.`]],
  resolution: `<ol><li>Define a rate for every reporting jurisdiction ${c('a')}.</li></ol>`,
  why: `Under-reported adjustments are a filing risk.`,
}));
add(T("How can I correct transactions when tax box allocation rules aren't applied?"), { id: 'ins-tx-box-missing', title: 'Tax box rules not applied: check the reporting determinants on the transaction', modules: ['tx'], level: 'advanced', topics: ['tx-1f-2'] }, c => ({
  problem: `Some invoices have no tax box on the VAT return.`,
  flow: [['Check', `The transactions carry all required reporting determinants, and the rule is based on them ${c('a')}.`]],
  resolution: `<ol><li>Fix the determinants, then rerun allocation ${c('a')}.</li></ol>`,
  why: `Missing boxes mean missing amounts on the return.`,
}));
add(T('What options can I set while making the transaction line inclusive of tax?'), { id: 'ins-tx-inclusive-options', title: 'Inclusive or exclusive line amounts are set at the tax regime', modules: ['tx'], level: 'intermediate', topics: ['tx-1b-4', 'tx-1e-2'] }, c => ({
  problem: `Vision Gulf quotes prices including VAT.`,
  flow: [['Standard inclusive', `The line amount includes tax ${c('a')}.`], ['Standard noninclusive', `Tax is added to the line amount ${c('a')}.`]],
  resolution: `<ol><li>Set it at regime level ${c('a')}.</li></ol>`,
  why: `It decides what the customer pays.`,
}));
add(T("What's the difference between taxes enabled for transactions and taxes enabled for simulation?"), { id: 'ins-tx-sim-enable', title: 'Test a new tax with "enabled for simulation" before switching it on for transactions', modules: ['tx'], level: 'intermediate', topics: ['tx-1d-3'] }, c => ({
  problem: `A new state tax must go live without affecting live invoices.`,
  flow: [['Simulation only', `Tested in the Tax Simulator, not applied to real transactions ${c('a')}.`], ['Then', `Enable for transactions once testing passes ${c('a')}.`]],
  resolution: `<ol><li>Simulate first ${c('a')}.</li></ol>`,
  why: `A safe way to go live.`,
}));
add(T('When do I create a simulated transaction and when do I copy a subledger transaction in the Tax Simulator?'), { id: 'ins-tx-sim-copy', title: 'Tax Simulator: copy a real transaction to explain a strange result', modules: ['tx'], level: 'intermediate', topics: ['tx-1d-3'] }, c => ({
  problem: `An invoice got the right tax for the wrong reason.`,
  flow: [['Create', `To control specific attributes, or with no data yet such as a new regime ${c('a')}.`], ['Copy', `To examine a real transaction or the setup, for example a correct but unexpected result ${c('a')}.`]],
  resolution: `<ol><li>Copy the invoice and read the rule trail ${c('a')}.</li></ol>`,
  why: `Shows which rule fired.`,
}));
add(T('Why are decimal values eliminated from the total tax amount and shown as an integer?'), { id: 'ins-tx-integer', title: 'Tax rounded to whole numbers: check precision and minimum accountable unit', modules: ['tx'], level: 'basic', topics: ['tx-1b-1'] }, c => ({
  problem: `Tax shows ₹1,800 instead of ₹1,799.64.`,
  flow: [['Cause', `Precision and minimum accountable unit on the tax and the currency ${c('a')}.`]],
  resolution: `<ol><li>Check Manage Tax and Manage Currencies ${c('a')}.</li></ol>`,
  why: `Rounding mismatches with the supplier's invoice.`,
}));
add(T("Why are there no values in the Product Fiscal Classification LOV while creating an AR transaction?"), { id: 'ins-tx-pfc-country', title: 'Empty product fiscal classification list: set the taxation country first', modules: ['tx', 'ar'], level: 'basic', topics: ['tx-1c-2', 'tx-1e-2'] }, c => ({
  problem: `The product fiscal classification list is empty on an AR invoice.`,
  flow: [['Cause', `No taxation country ${c('a')}.`]],
  resolution: `<ol><li>Enter it on the Miscellaneous tab ${c('a')}.</li></ol>`,
  why: `Classifications are country-specific.`,
}));
add(T("Why isn't the tax getting applied per the Product Fiscal Classification (PFC) rules?"), { id: 'ins-tx-pfc-rules', title: 'PFC rules not firing: primary inventory category set and item category', modules: ['tx'], level: 'advanced', topics: ['tx-1c-2', 'tx-1d-1'] }, c => ({
  problem: `A reduced rate based on product isn't applying.`,
  flow: [['Check', `Primary Inventory Category Set enabled in Country Default Controls; catalog and category defined; item assigned ${c('a')}.`]],
  resolution: `<ol><li>Fix the item's category assignment ${c('a')}.</li></ol>`,
  why: `The rule is fine; the data isn't.`,
}));
add(T("Why is the Tax Classification Code (TCC) not displayed as a default value on the purchase order?"), { id: 'ins-tx-tcc-po', title: 'The PO tax classification code shows on Schedules, not Lines', modules: ['tx', 'ap'], level: 'basic', topics: ['tx-1e-1'] }, c => ({
  problem: `The tax classification code seems missing on a PO.`,
  flow: [['Check', `The PO is saved; look on the Schedules tab ${c('a')}.`]],
  resolution: `<ol><li>Save and check Schedules ${c('a')}.</li></ol>`,
  why: `Usually it isn't missing at all.`,
}));
add(T("Why isn't the link to Tax Authority Invoice enabled for the AP invoice?"), { id: 'ins-tx-authority-link', title: 'Tax authority invoice link: Invoice vs Payment creation point', modules: ['tx', 'ap'], level: 'intermediate', topics: ['tx-1e-3', 'ap-1c-6'] }, c => ({
  problem: `A validated invoice has no withholding tax authority invoice.`,
  flow: [['Invoice', `Created at validation; link enabled then ${c('a')}.`], ['Payment', `Created at payment; no link until then ${c('a')}.`]],
  resolution: `<ol><li>Check Tax Invoice Creation Point ${c('a')}.</li></ol>`,
  why: `Not a bug.`,
}));
add(T('Why is the Calculate Tax button missing from the Create Invoice page on the supplier portal?'), { id: 'ins-tx-portal-calc', title: 'No Calculate Tax button on supplier portal: Supplier Portal Invoice Enhancement is on', modules: ['tx', 'ap'], level: 'basic', topics: ['ap-1c-12'] }, c => ({
  problem: `Suppliers can't calculate tax on portal invoices.`,
  flow: [['Cause', `The Supplier Portal Invoice Enhancement option ${c('a')}.`], ['Fix', `Setup and Maintenance › Financials › Payables › Change Feature Selection › deselect ${c('a')}.`]],
  resolution: `<ol><li>Decide whether you need the enhancement ${c('a')}.</li></ol>`,
  why: `A feature trade-off.`,
}));
add(T('What happens if an inclusive tax is calculated on my external tax transactions?'), { id: 'ins-tx-tre-inclusive', title: 'Inclusive tax on uploaded external transactions: choose Adjust handling', modules: ['tx'], level: 'advanced', topics: ['tx-1e-4'] }, c => ({
  problem: `Uploaded transactions have distributions that don't match after inclusive tax.`,
  flow: [['Why', `With inclusive tax, the item distribution differs from the line amount after calculation ${c('a')}.`], ['Control', `Inclusive Treatment for Calculated Tax in configuration owner tax options, for example Adjust ${c('a')}.`]],
  resolution: `<ol><li>Pick the treatment before loading ${c('a')}.</li></ol>`,
  why: `Avoids unbalanced distributions.`,
}));
add(T('How can I purge external taxable transactions that aren\'t successfully processed?'), { id: 'ins-tx-purge', title: 'Clean failed tax upload data with Purge Tax Transactions', modules: ['tx'], level: 'basic', topics: ['tx-1e-4'] }, c => ({
  problem: `Failed external tax uploads clutter the repository.`,
  flow: [['How', `Purge Tax Transactions, filtered by business unit, legal entity, batch or event class ${c('a')}.`]],
  resolution: `<ol><li>Purge, then reload clean data ${c('a')}.</li></ol>`,
  why: `Keeps reporting clean.`,
}));
add(T('What happens if an error occurs when I upload tax transaction data from a spreadsheet?'), { id: 'ins-tx-upload-correct', title: 'Fix failed tax uploads with Correct Taxable Transactions in a Spreadsheet', modules: ['tx'], level: 'intermediate', topics: ['tx-1e-4'] }, c => ({
  problem: `A tax repository upload failed.`,
  flow: [['How', `Journals work area › Correct Taxable Transactions in a Spreadsheet › read Import Errors › fix › upload ${c('a')}.`], ['Limit', `Some fields can't be corrected there ${c('a')}.`]],
  resolution: `<ol><li>Correct and re-upload ${c('a')}.</li></ol>`,
  why: `No need to rebuild the file.`,
}));
add(T('Can I enter a manual tax line in the taxable transactions spreadsheet?'), { id: 'ins-tx-manual-line', title: 'Manual tax lines in the upload spreadsheet link by line number', modules: ['tx'], level: 'intermediate', topics: ['tx-1e-4'] }, c => ({
  problem: `The tax amount is known, but the upload recalculates it.`,
  flow: [['How', `Line type Tax, then Link Tax to Line Number ${c('a')}.`]],
  resolution: `<ol><li>Add manual tax lines ${c('a')}.</li></ol>`,
  why: `Keeps tax as invoiced.`,
}));
add(T('How to create a new postal code range in a tax zone?'), { id: 'ins-tx-zone-postal', title: 'New postal code ranges in a tax zone go through the rapid setup workbook', modules: ['tx'], level: 'intermediate', topics: ['tx-1b-1', 'tx-1b-3'] }, c => ({
  problem: `A new postal code area needs adding to a tax zone.`,
  flow: [['How', `Manage Tax Regimes › Rapid Setup Spreadsheet › add the range › upload ${c('a')}.`]],
  resolution: `<ol><li>Use the workbook ${c('a')}.</li></ol>`,
  why: `There's no edit on screen.`,
}));
})();
