// Daily insights, batch 8: GL setup, Fixed Assets, Tax, Expenses. Each paraphrases the cited 26D FAQ page. Append only.
(function () {
const S = FFA.S, E = t => S('faigl', t), A = t => S('faalm', t), T = t => S('fautx', t), X = t => S('fawde', t), O = t => S('faofc', t);
const add = (src, meta, fn) => (FFA.insights = FFA.insights || []).push(Object.assign(FFA.topic({ a: src }, ['a'], fn), meta));

add(E("What's the difference between spot, corporate, user, and fixed rate types?"), { id: 'ins-gl-rate-types', title: 'Spot, Corporate, User, Fixed: pick the rate type by how the currency behaves', modules: ['gl'], level: 'basic', topics: ['gl-1b-3', 'gl-2d-2'] }, c => ({
  problem: `Vision India gets an occasional AED invoice from Vision Gulf. Which rate type should it use?`,
  flow: [['Spot', `Fluctuating currencies, or when an exact conversion is needed ${c('a')}.`], ['Corporate', `A standard rate across the organization for a stable currency ${c('a')}.`],
    ['User', `Occasional entries where no daily rates are set up. It's simple and accurate on the transaction date ${c('a')}.`], ['Fixed', `Two currencies with a constant rate between them ${c('a')}.`]],
  resolution: `<ol><li>Few foreign transactions → User. Daily volume → Spot or Corporate with loaded daily rates ${c('a')}.</li></ol>`,
  why: `The rate type decides whether a missing daily rate blocks the transaction.`,
}));

add(E('What happens if I change the cumulative translation adjustment account?'), { id: 'ins-gl-cta-change', title: 'Changing the CTA account means deleting translated balances first', modules: ['gl'], level: 'advanced', topics: ['gl-1c-6'] }, c => ({
  problem: `Audit wants the cumulative translation adjustment in a different equity account.`,
  flow: [['Oracle\'s position', `It's a major change to the accounting configuration and should be avoided ${c('a')}.`],
    ['The condition', `To prevent data corruption, the CTA account can be changed only after translated balances are deleted ${c('a')}.`]],
  resolution: `<ol><li>If you must change it: delete translated balances, change the account, re-translate. ⚠ Unverified — field knowledge: retranslating every period since go-live takes time, so plan it for a quiet window.</li></ol>`,
  why: `Get it right at setup.`,
}));

add(E("What's the difference between precision, extended precision, and minimum accountable unit for a currency?"), { id: 'ins-gl-precision', title: 'Precision, extended precision and minimum accountable unit', modules: ['gl'], level: 'basic', topics: ['gl-2d-2'] }, c => ({
  problem: `Unit prices need four decimals, but ledger amounts need two.`,
  flow: [['Precision', `Decimal places for normal transaction amounts: 2 for USD ${c('a')}.`], ['Extended precision', `More decimals for calculations, at least equal to precision, for example 3 or 4 ${c('a')}.`],
    ['Minimum accountable unit', `The smallest denomination: 0.01 for USD ${c('a')}.`]],
  config: `<p>Manage Currencies, in Application Extensions in Setup and Maintenance ${c('a')}.</p>`,
  resolution: `<ol><li>Check the currency's real precision; some currencies have none ${c('a')}.</li></ol>`,
  why: `Wrong precision causes rounding lines everywhere.`,
}));

add(E('When do I update an existing calendar?'), { id: 'ins-gl-calendar-add-year', title: 'Add the next year to the calendar before future periods run out', modules: ['gl'], level: 'basic', topics: ['gl-2d-1'] }, c => ({
  problem: `In February, nobody can enter April journals for Vision India's new fiscal year.`,
  flow: [['When', `Before the new periods are needed as future periods, based on your future period setting ${c('a')}.`],
    ['How', `If a full year is defined and validated, Add Year creates the next one; review the rows, especially for the Other frequency type ${c('a')}.`]],
  resolution: `<ol><li>Add next year's periods well before your future-enterable window reaches it ${c('a')}.</li></ol>`,
  why: `Vision India (April to March) and Vision US (January to December) need it at different times.`,
}));

add(E('When do account rules override segment rules in a chart of accounts mapping?'), { id: 'ins-gl-coa-mapping', title: 'Chart of accounts mapping: when rules overlap, the account rule wins', modules: ['gl'], level: 'advanced', topics: ['gl-2c-9'] }, c => ({
  problem: `A secondary ledger mapping sends one account to the wrong target.`,
  flow: [['Segment rules', `Map broadly, segment by segment ${c('a')}.`], ['Account rules', `Map specific source combinations to specific targets ${c('a')}.`],
    ['Overlap', `When both apply, the account rule takes precedence ${c('a')}.`]],
  resolution: `<ol><li>Look for an account rule covering the combination before changing segment rules ${c('a')}.</li></ol>`,
  why: `Segment rules for the bulk and account rules for exceptions is the intended split.`,
}));

add(E('What happens if I override the set assignment?'), { id: 'ins-gl-set-override', title: 'Reference data sets: one business unit can take different sets per data group', modules: ['gl', 'ar', 'ap'], level: 'intermediate', topics: ['gl-2a-6'] }, c => ({
  problem: `Vision Gulf should share payment terms with the group but keep its own transaction types.`,
  flow: [['What overriding does', `For one business unit, you can override the default reference data set for one or more reference data groups ${c('a')}.`]],
  resolution: `<ol><li>Keep the common default set, and override only the groups that must differ ${c('a')}.</li></ol>`,
  why: `It saves keeping a separate copy of every set.`,
}));

add(E('What happens if I inactivate a location?'), { id: 'ins-gl-inactive-location', title: 'An inactive location stops new use but keeps existing links', modules: ['gl'], level: 'basic', topics: ['gl-2a-3'] }, c => ({
  problem: `A closed office still appears on old records after inactivation.`,
  flow: [['The rule', `From the effective date it can't be linked to new structures, assignments or applications. Existing users keep it ${c('a')}.`]],
  resolution: `<ol><li>Reassign existing records yourself if they must move.</li></ol>`,
  why: `Inactivation isn't a clean-up.`,
}));

add(A('What happens to subcomponent assets if I retire a parent asset?'), { id: 'ins-fa-subcomponents', title: 'Retiring a parent asset doesn\'t retire its subcomponents', modules: ['fa'], level: 'intermediate', topics: ['fa-1d-2', 'fa-1g-3'] }, c => ({
  problem: `A building was sold, but its HVAC and lift subcomponents still depreciate.`,
  flow: [['What Oracle shows', `View Subcomponents on Retire Assets lists the subcomponents affected ${c('a')}.`],
    ["What it doesn't do", `Subcomponents are retired separately ${c('a')}.`]],
  resolution: `<ol><li>Check View Subcomponents and retire each one that went with the parent ${c('a')}.</li></ol>`,
  why: `Missed subcomponents keep depreciating after the parent is gone.`,
}));

add(A('When does Oracle Assets convert transactions into the reporting currency?'), { id: 'ins-fa-reporting-currency', title: 'Assets in a second currency: reporting currency first, secondary ledger only if the COA differs', modules: ['fa', 'gl'], level: 'intermediate', topics: ['fa-1a-2', 'gl-2e-1'] }, c => ({
  problem: `Vision India's group reporting needs its assets in USD.`,
  flow: [['When', `Assets converts at the journal entry level, when converted transactions are submitted ${c('a')}.`],
    ['Which tool', `If only the currency differs (same chart of accounts), use a reporting currency, not a secondary ledger ${c('a')}.`]],
  resolution: `<ol><li>Use a reporting currency unless the chart of accounts differs ${c('a')}.</li></ol>`,
  why: `A secondary ledger for a currency-only need adds work with no benefit.`,
}));

add(A('How can I add an expensed asset?'), { id: 'ins-fa-expensed', title: 'Expensed assets: tracked, never depreciated, and the category must be in the book', modules: ['fa'], level: 'basic', topics: ['fa-1b-1'] }, c => ({
  problem: `Vision India wants laptops under ₹40,000 tracked but expensed.`,
  flow: [['How', `Add Asset with Asset Type Expensed and an expensed category ${c('a')}.`],
    ['Category', `Expensed categories have Capitalize unchecked; their assets don't depreciate. The category must be assigned to the asset book first ${c('a')}.`]],
  resolution: `<ol><li>Assign the expensed category to the book, then add assets ${c('a')}.</li></ol>`,
  why: `You get tracking without depreciation.`,
}));

add(A('How can I execute additional transactions after processing depreciation?'), { id: 'ins-fa-after-depreciation', title: 'Run depreciation without closing, and late changes roll it back per asset', modules: ['fa'], level: 'intermediate', topics: ['fa-1d-1', 'fa-1n-2'] }, c => ({
  problem: `Depreciation ran on the 2nd, and a cost adjustment arrived on the 4th.`,
  flow: [['Normal', `Close the period after depreciation ${c('a')}.`],
    ['When more is coming', `Run depreciation without closing. A new transaction on an asset rolls back that asset's depreciation ${c('a')}.`],
    ['Finish', `When all transactions are in, run depreciation and close ${c('a')}.`]],
  resolution: `<ol><li>Run depreciation with close only once the period's transactions are complete ${c('a')}.</li></ol>`,
  why: `You can preview depreciation and still take late changes.`,
}));

add(A('What happens when I run the Create Accounting for Assets process?'), { id: 'ins-fa-create-accounting', title: 'Create Accounting for Assets: transfer and post now or later', modules: ['fa'], level: 'basic', topics: ['fa-1a-2'] }, c => ({
  problem: `Asset journals exist in Assets but not in GL.`,
  flow: [['What it does', `Creates journal entries for Assets transaction events. Transfer and post to GL in the same run, or later ${c('a')}.`]],
  resolution: `<ol><li>Check whether the run transferred and posted; if not, run the transfer ${c('a')}.</li></ol>`,
  why: `Accounting created isn't the same as posted.`,
}));

add(T('When does tax get calculated or recalculated on a Receivables transaction?'), { id: 'ins-tx-ar-recalc', title: 'Receivables tax recalculates on every save, edit or complete', modules: ['tx', 'ar'], level: 'basic', topics: ['tx-1e-2'] }, c => ({
  problem: `Tax on an invoice changed after someone only edited the description.`,
  flow: [['When', `Tax is calculated on save, edit or complete, and recalculated every time after that ${c('a')}.`],
    ['Complete transactions', `Tax lines can only be viewed: open Detail Tax Lines from the tax amount ${c('a')}.`]],
  resolution: `<ol><li>Fix the tax setup or the line attributes; the next save recalculates ${c('a')}.</li></ol>`,
  why: `A setup change takes effect on the next save of an incomplete transaction.`,
}));

add(T('Why is the tax different for a transaction line of another accounting segment?'), { id: 'ins-tx-account-rules', title: 'Changing a distribution account can change tax: Enforce tax from account', modules: ['tx', 'ap'], level: 'advanced', topics: ['tx-1a-1'] }, c => ({
  problem: `Recoding a line to another cost centre changed its tax.`,
  flow: [['Why', `Tax rules can use the Accounting determining factor class, so a new or changed distribution can change tax ${c('a')}.`],
    ['Control', `Enforce tax from account (per configuration owner and event class) uses only the line's tax account information, and account-based direct tax rate rules take precedence ${c('a')}.`]],
  resolution: `<ol><li>Decide whether account should drive tax; if so, enable Enforce tax from account ${c('a')}.</li></ol>`,
  why: `It explains tax that moves with accounting changes.`,
}));

add(T("Why isn't the tax amount included in the line amount of a transaction line?"), { id: 'ins-tx-inclusive-locked', title: 'Inclusive tax: when you can\'t change it on a Payables line', modules: ['tx', 'ap'], level: 'intermediate', topics: ['tx-1b-4', 'tx-1e-1'] }, c => ({
  problem: `A supplier's price includes GST, but the line won't take an inclusive tax line.`,
  flow: [['Prerequisite', `Allow override and entry of inclusive tax lines must be enabled ${c('a')}.`],
    ['Locked when', `Prepayment applied; invoice part or fully paid; withholding applied; encumbered; matched to a PO or receipt; type Expense Report or Intercompany; credit or debit memo applied; tax line is self-assessed offset or canceled ${c('a')}.`]],
  resolution: `<ol><li>Set inclusiveness before matching, paying or applying ${c('a')}.</li></ol>`,
  why: `Most of the locks arrive soon after entry.`,
}));

add(X("What's the difference between Business and Business - Employee Paid?"), { id: 'ins-ex-employee-paid', title: 'Business - Employee Paid: who pays the card issuer decides who gets reimbursed', modules: ['ex'], level: 'intermediate', topics: ['ex-1b-2'] }, c => ({
  problem: `An employee paid their corporate card bill personally and expects reimbursement.`,
  flow: [['Business', `The company pays the issuer for business card expenses ${c('a')}.`],
    ['Business - Employee Paid', `The employee paid the issuer, so the company reimburses the employee ${c('a')}.`],
    ['Visibility', `Shown at entry only when Both Pay is enabled in corporate card setup ${c('a')}.`]],
  resolution: `<ol><li>Enable Both Pay if employees may pay the issuer themselves ${c('a')}.</li></ol>`,
  why: `The wrong classification pays the issuer twice or the employee never.`,
}));

add(X('How can I fix the expense account error?'), { id: 'ins-ex-account-error', title: 'EXM-630424 missing expense account: the help desk runs Expense Distribution Diagnostics', modules: ['ex'], level: 'intermediate', topics: ['ex-1a-2'] }, c => ({
  problem: `Submitting an expense report fails with EXM-630424: no valid expense account for an item.`,
  flow: [['Who fixes it', `Someone with a diagnostics role, such as Application Diagnostics Administrator, runs the Expense Distribution Diagnostics test from Settings and Actions › Run Diagnostic Tests ${c('a')}.`],
    ['Then', `They review the account combinations and correct the setup ${c('a')}.`]],
  resolution: `<ol><li>Remove the item to submit the rest, and raise the error with the help desk ${c('a')}.</li></ol>`,
  why: `The employee can't fix it.`,
}));

add(X('Can I reject part of an expense report?'), { id: 'ins-ex-short-pay', title: 'Short pay splits an expense report: approved lines pay, the rest go back', modules: ['ex'], level: 'intermediate', topics: ['ex-1a-2'] }, c => ({
  problem: `One questionable hotel line is holding up a ₹60,000 travel claim.`,
  flow: [['How', `On Audit Expense Report, tick Short Pay and choose an Audit Issue for each questionable item ${c('a')}.`],
    ['Result', `Complete Audit splits it in two: the approved lines go to payment; the short-paid lines go back to the employee to fix and resubmit, or delete ${c('a')}.`]],
  resolution: `<ol><li>Short-pay the lines in question instead of rejecting the whole report ${c('a')}.</li></ol>`,
  why: `The employee isn't left waiting for the whole claim.`,
}));
})();
