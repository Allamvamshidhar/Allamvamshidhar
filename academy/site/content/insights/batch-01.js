// Daily insights, batch 1. Each fact paraphrases the cited 26D page; anything Oracle doesn't state is said to be unstated.
// Order matters: day n shows insight n, so add new insights at the end of the last batch file.
(function () {
const S = FFA.S;
const add = (SRC, keys, meta, fn) => (FFA.insights = FFA.insights || []).push(Object.assign(FFA.topic(SRC, keys, fn), meta));

// 1. Secondary ledger in another currency
add({
  levels: S('faigl', 'Primary Ledgers, Secondary Ledgers, and Reporting Currencies'),
  rates: S('faigl', 'Guidelines for Creating Conversion Rate Types'),
  multi: S('fausl', 'Considerations for Multiperiod Accounting'),
  cal: S('faugl', 'How Journals Are Copied from Primary to Secondary Ledgers When Accounting Calendars Are Different'),
}, ['levels', 'rates', 'multi', 'cal'], { id: 'ins-secondary-currency', title: 'Secondary ledger in another currency: where its entries come from and when they are converted', modules: ['gl', 'sla'], level: 'advanced',
  topics: ['gl-2e-4', 'gl-2e-1', 'sla-1a-2', 'gl-1b-12'] }, c => ({
  problem: `Vision US Inc keeps its primary ledger in USD and wants a secondary ledger in SAR for a Saudi reporting need. Do subledger entries get accounted in SAR first and flow into USD, or the other way round? And when is the amount converted?`,
  flow: [
    ['The direction is primary → secondary', `A secondary ledger is linked to a primary ledger and can differ in currency, chart of accounts, calendar or accounting method. What reaches it is decided by its <b>data conversion level</b>: Balance, Journal, Subledger or Adjustment Only ${c('levels')}. Nothing flows from the secondary back into the primary.`],
    ['Subledger level: one Create Accounting, two journals', `Create Accounting run for the primary ledger creates the subledger journals for <b>both</b> ledgers at the same time. Journals entered in GL by other means are copied to the secondary when they're posted in the primary; posting never copies a journal that came from a subledger, so nothing is duplicated ${c('levels')}.`],
    ['Conversion to the secondary currency', `Amounts are converted from the source ledger to the secondary ledger using conversion rate types ${c('rates')}. With the subledger level, that happens in the Create Accounting run that builds the secondary journal, not later in GL ${c('levels')}.`],
    ['Journal level and different calendars', `At journal level, posting in the primary copies journals to the secondary. If the calendars differ, the copy goes to the standard period that contains the same accounting date, never to an adjusting period ${c('cal')}.`],
  ],
  config: `<ul><li><b>Manage Secondary Ledger</b>: the data conversion level is chosen here ${c('levels')}.</li><li><b>Map Primary to Secondary Ledger</b> page, Journal Conversion Rules section: which GL journal sources and categories are copied at journal level, or by posting at subledger level. These rules don't apply to subledger journals; Create Accounting always produces both ${c('levels')}.</li><li><b>Conversion rate types</b>: decide the rate used to convert journal amounts into the secondary ledger ${c('rates')}.</li></ul>`,
  resolution: `<ol><li>Pick the level by need: Subledger gives a full parallel representation but duplicates most journals and balances; Adjustment Only holds just the adjustments and needs the same chart of accounts, calendar and currency as the primary ${c('levels')}.</li>
    <li>Oracle's tip: to avoid hard reconciliations, keep primary and secondary in the same currency and get other currency views from reporting currencies or translation ${c('levels')}.</li>
    <li>Add a subledger-level secondary ledger at implementation, not mid-stream: transactions accounted before it existed have no secondary accounting, so a later payment or cancellation on them may not account there either, and you correct with manual journals ${c('levels')}.</li>
    <li>For multiperiod accounting, a transaction dated before the secondary ledger's first open period gets no secondary journal ${c('multi')}.</li></ol>
    <p><b>Example</b> (illustrative rate 3.75): a 1,000 USD Payables invoice accounted with Create Accounting gives Dr Expense 1,000 / Cr Liability 1,000 USD in the primary, and in the same run Dr Expense 3,750 / Cr Liability 3,750 SAR in the secondary.</p>
    <p><b>Not stated in the 26D guides:</b> whether Create Accounting requires the secondary ledger's period to be open for ordinary (non-multiperiod) entries. Test it in your instance before relying on it.</p>`,
  why: `Teams often expect the secondary to be accounted separately or reconciled into the primary. It's created from the primary's own accounting run, so a gap in the primary (or a secondary added late) shows up as a gap in the secondary.`,
}));

// 2. Void a payment that paid a prepayment
add({
  acts: S('fappp', 'Payment Actions, Types, and Statuses'),
  void: S('fappp', 'What happens if I void a payment?'),
}, ['acts', 'void'], { id: 'ins-void-prepayment-payment', title: 'Voiding a payment that paid a prepayment: unapply first, then choose what happens to the invoices', modules: ['ap'], level: 'intermediate',
  topics: ['ap-1f-10', 'ap-1c-8'] }, c => ({
  problem: `The supplier returned the money for a prepayment that's already applied to two invoices. Void is refused on the prepayment's payment.`,
  flow: [
    ['Why Void is blocked', `Payables won't void a payment for an <b>applied</b> prepayment, and won't start a stop payment for one either ${c('acts')}.`],
    ['Unapply, then void', `Unapply the prepayment from the invoices first; then the payment can be voided ${c('acts')}.`],
    ['What the void does', `The accounting and payment records of the paid invoices are reversed automatically. Realized gains or losses on foreign currency invoices are reversed, and if withholding was taken at payment, a reversing invoice to the tax authority is created ${c('void')}.`],
    ['Your choice for the invoices', `During the void you choose to cancel the invoices, put them on hold, or leave them available for payment ${c('void')}.`],
  ],
  config: `<ul><li><b>Manage Invoice Options</b>, Create interest invoices: when it's on, voiding also affects the related interest invoices ${c('void')}.</li></ul>`,
  resolution: `<ol><li>Unapply the prepayment from each invoice it was applied to ${c('acts')}.</li><li>Void the payment ${c('acts')}.</li><li>At the void, pick <b>cancel</b> if the invoices shouldn't be paid, <b>hold</b> if they need review, or <b>leave available</b> to pay them again ${c('void')}.</li></ol>`,
  why: `Trying to void first wastes time and leads to wrong workarounds such as manual credit memos. The order (unapply, then void) and the invoice choice decide whether the supplier balance ends up right.`,
}));

// 3. Expensed vs amortized asset adjustments
add({
  adj: S('faalm', 'Adjustments'),
}, ['adj'], { id: 'ins-fa-expense-vs-amortize', title: 'Asset cost changes after depreciation: expensed or amortized, and why the first amortized change is a one-way door', modules: ['fa'], level: 'intermediate',
  topics: ['fa-1c-1'] }, c => ({
  problem: `An asset's cost is corrected after depreciation has already run. Assets asks whether to expense or amortize the change. Which do you pick, and what does each do to this month's depreciation?`,
  flow: [
    ['Expensed', `Depreciation is recalculated with the new information and the whole catch-up goes into the current period as a one-time adjusting entry ${c('adj')}.`],
    ['Amortized', `The change is spread forward. You can backdate the amortization start date to an earlier period; whatever was missed since that date is taken in the current period ${c('adj')}.`],
    ['The one-way door', `Once you amortize an adjustment on an asset, you can't expense any later adjustment for that asset in that book ${c('adj')}.`],
  ],
  config: `<ul><li>The depreciation method decides how an amortized change is spread: life-based methods spread it over the remaining life; flat-rate methods start using the new information ${c('adj')}.</li></ul>`,
  resolution: `<ol><li>Use <b>Expense</b> when the change corrects the past and the full effect belongs in this period ${c('adj')}.</li><li>Use <b>Amortize</b> when the change should only affect the remaining life, and set the amortization start date if it should count from an earlier period ${c('adj')}.</li><li>Decide your policy before the first amortized change on an asset: after it, expensing is no longer available in that book ${c('adj')}.</li></ol>`,
  why: `The choice moves depreciation between this month and future months, and an early amortized change silently removes the expense option for every later correction on that asset.`,
}));
})();
