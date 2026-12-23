// Daily insights, batch 2: consultant tricks. Ways to get a result from configuration Oracle already ships.
// Each fact paraphrases the cited 26D page. Append only: day n shows insight n.
(function () {
const S = FFA.S;
const add = (SRC, keys, meta, fn) => (FFA.insights = FFA.insights || []).push(Object.assign(FFA.topic(SRC, keys, fn), { trick: true }, meta));
const P = t => S('fappp', t), I = t => S('faipp', t), O = t => S('faofc', t), R = t => S('fairp', t), G = t => S('faugl', t), A = t => S('faalm', t);

// 4. Payables sweep
add({ close: P('Considerations for Closing a Payables Period'), rep: P('Payables Unaccounted Transactions and Sweep Report'), portal: P('Enhanced Invoicing Through the Supplier Portal') },
  ['close', 'rep', 'portal'], { id: 'trick-ap-sweep', title: 'Payables sweep: close the period on time without forcing bad invoices through', modules: ['ap'], level: 'intermediate', topics: ['ap-1h-1', 'ap-2d-1'] }, c => ({
  problem: `It's day 2 of close. Vision India has 14 invoices on matching holds that buyers can't resolve before the deadline, and Payables won't close the period while they're unaccounted.`,
  flow: [
    ['What sweep does', `The Payables Unaccounted Transactions and Sweep process moves unaccounted transactions to another period by changing their accounting date, so you can close the current period ${c('close')}.`],
    ['Which date they get', `With <b>Sweep Now</b> = Yes and a <b>Sweep to Period</b> (open or future), the accounting date becomes the first date of that period. With Sweep Now = No, the report only lists the exceptions ${c('rep')}.`],
    ['What it won\'t move', `Already-accounted transactions, including those accounted with errors, aren't rolled forward. Fix the errors and rerun Create Accounting instead ${c('close')}.`],
  ],
  config: `<ul><li>Parameters: Report Level (Ledger or Business unit), Report Context, Period or date range, Sweep Now, Sweep to Period ${c('rep')}.</li><li>Saved, unsubmitted Supplier Portal invoices also block the close. They have to be swept before you close ${c('portal')}.</li></ul>`,
  resolution: `<ol><li>Validate invoices and run Create Accounting first, so the report shows only true problems ${c('rep')}.</li><li>Run the report with Sweep Now = No and review the reasons.</li><li>If your accounting policy allows moving dates, rerun it with Sweep Now = Yes and the next period ${c('close')}.</li><li>Close the period.</li></ol>`,
  why: `Oracle says to sweep only if your accounting practices allow changing accounting dates ${c('close')}. Agree that with the controller first, because swept invoices hit next month's expense.`,
}));

// 5. Lease Accounting sweep
add({ sw: S('faula', 'Sweep Lease Transactions') }, ['sw'], { id: 'trick-la-sweep', title: 'Lease Accounting sweep: review mode versus update mode', modules: ['la'], level: 'intermediate', topics: ['la-1b-3', 'la-1b-2'] }, c => ({
  problem: `The GL period closed while some lease transactions were still unposted. They're stuck in a closed period.`,
  flow: [['Two modes', `<b>Sweep Accounting - Review Mode</b> sweeps transactions not yet posted to GL into the next open period. <b>Sweep Accounting - Update Mode</b> changes the transaction dates in the stuck period to dates in the next open period ${c('sw')}.`],
    ['Where you run it', `From the activity side panel: Sweep Lease Transactions, with business unit, optional lease number and period ${c('sw')}.`]],
  resolution: `<ol><li>Run it for the business unit and the stuck period, or for a single lease number ${c('sw')}.</li><li>Run Create Accounting afterwards. The sweep doesn't account anything by itself ${c('sw')}.</li></ol>`,
  why: `Missing the Create Accounting step leaves the swept transactions unaccounted in the new period too.`,
}));

// 6. Accounting Hub sweep
add({ sw: S('faiac', 'Sweep Accounting Hub Transactions to Next Open Period') }, ['sw'], { id: 'trick-hub-sweep', title: 'Accounting Hub sweep: switch it on with a lookup, and run it again for each secondary ledger', modules: ['sla'], level: 'advanced', topics: ['sla-1c-2', 'sla-1a-2'] }, c => ({
  problem: `Accounting Hub transactions failed accounting in a period that's now closed. You don't want to purge them and lose the audit trail, or post manual adjustments.`,
  flow: [['What it does', `Accounting Hub Maintenance in mode <b>Sweep Invalid closed period transactions</b> sets the GL date of eligible invalid transactions to the first day of the next open period and lists them in its output ${c('sw')}.`],
    ['It\'s off by default', `The mode shows up in the list either way, but it does nothing until you enable it. Create lookup code <b>XLA_36373252</b> in lookup type <b>ORA_ERP_CONTROLLED_CONFIG</b> with meaning "Sweep Invalid closed period transactions" in Manage Standard Lookups ${c('sw')}.`]],
  resolution: `<ol><li>Enable the lookup ${c('sw')}.</li><li>Run Accounting Hub Maintenance: mode Sweep, the subledger application, the ledger, and the closed period ${c('sw')}.</li><li>Run it separately for each secondary ledger. It only processes the ledger you select ${c('sw')}.</li><li>Run Create Accounting for the next open period ${c('sw')}.</li></ol>`,
  why: `The original transaction stays traceable, and close isn't held up by a few errors ${c('sw')}.`,
}));

// 7. Block GL close while subledgers are open
add({ prev: G('How to Prevent a General Ledger Period from Closing When Open Subledger Periods Exist') }, ['prev'], { id: 'trick-gl-block-close', title: 'Stop anyone closing GL while Payables, Receivables or Assets are still open', modules: ['gl'], level: 'intermediate', topics: ['gl-1c-2', 'gl-1c-3'] }, c => ({
  problem: `GL was closed for the month, and next morning Payables posted late invoices that now need reopening and rework.`,
  flow: [['The option', `Enable <b>Prevent General Ledger Period From Closing When Open Subledger Periods Exist</b> on the primary ledger. The close then fails if subledger periods are still open, or if there are incomplete accounting entries or transactions ${c('prev')}.`],
    ['Which subledgers it checks', `Assets, Cost Management, Payables, Project Foundation, Receivables and Revenue Management period statuses ${c('prev')}.`]],
  resolution: `<ol><li>Turn the option on for each primary ledger ${c('prev')}.</li><li>Agree a close calendar: subledgers close first, then GL.</li></ol>`,
  why: `It enforces the close order in the system instead of by email.`,
}));

// 8. Net gain or loss on retirement
add({ ret: A('Review Journal Entries for Retirement Transactions') }, ['ret'], { id: 'trick-fa-net-gain', title: 'Fixed Assets: book a retirement as one net gain or loss line instead of six', modules: ['fa', 'sla'], level: 'advanced', topics: ['fa-1g-1', 'sla-1b-2'] }, c => ({
  problem: `Finance wants one gain or loss line per retirement. Assets posts separate lines for proceeds of sale, cost of removal and net book value retired.`,
  flow: [['Default behaviour', `The retirement creates a gain or loss line for each component, with optional separate accounts for gain and loss ${c('ret')}. Gain or loss = proceeds − cost of removal − NBV retired + revaluation reserve retired ${c('ret')}.`],
    ['Two ways to net', `Only the net reaches the account if you enter the same account for gain and loss on Manage Asset Books. For a single journal line, also enable <b>Merge Matching Lines</b> on the journal line definition for each account in the formula, in your subledger accounting method ${c('ret')}.`]],
  resolution: `<ol><li>Manage Asset Books: same account in the gain and loss fields ${c('ret')}.</li><li>SLA: modify the subledger accounting method and enable Merge Matching Lines in the journal line definition for each account in the formula ${c('ret')}.</li></ol>`,
  why: `It's a configuration change, not a customization. The gain or loss on the Asset Retirements Report doesn't change.`,
}));

// 9. Revaluation: net offset and AutoReverse
add({ rev: G('Revaluation Process'), is: G('How Income Statement Accounts Are Revalued') }, ['rev', 'is'], { id: 'trick-gl-reval-net', title: 'Revaluation: one account for gain and loss posts the net; let AutoReverse do the reversal', modules: ['gl'], level: 'intermediate', topics: ['gl-1c-5', 'gl-1b-10'] }, c => ({
  problem: `Revaluation journals show both an unrealized gain and an unrealized loss line, and someone reverses them by hand every month.`,
  flow: [['Gain and loss lines', `Debit adjustments go to the unrealized gain account and credit adjustments to the unrealized loss account. If both fields hold the same account, the net is posted ${c('rev')}.`],
    ['Reversal', `Balance sheet revaluations are reversed in the next period, and AutoReverse can do it. Income statement accounts revalued on a PTD basis aren't reversed ${c('rev')} ${c('is')}.`]],
  resolution: `<ol><li>Use one account in Unrealized Gain and Unrealized Loss if a single net figure is what the business wants ${c('rev')}.</li><li>Set up journal reversal criteria with AutoReverse for the revaluation category ${c('rev')}.</li></ol>`,
  why: `Removes a manual monthly step and the risk of a forgotten reversal.`,
}));

// 10. Transaction creation rules
add({ tcr: R('Overview of Bank Statement Transaction Creation Rules') }, ['tcr'], { id: 'trick-cm-tcr', title: 'Bank charges and interest booked automatically: transaction creation rules, run in the right order', modules: ['cm'], level: 'intermediate', topics: ['cm-2d-1', 'cm-1c-3'] }, c => ({
  problem: `Every month someone creates the same bank-charge and interest entries by hand from the statement.`,
  flow: [['The tool', `Bank Statement Transaction Creation Rules identify unreconciled statement lines, then create and account a transaction for them: fees, charges, interest ${c('tcr')}.`],
    ['Setup', `Create each rule as its own object, assign rules to the bank account, and sequence them. That ordered group is the account's rule set ${c('tcr')}.`]],
  resolution: `<ol><li>Run autoreconciliation, then any manual reconciliation, and only then the Bank Statement Transaction Creation program ${c('tcr')}.</li></ol>`,
  why: `Run it too early and you create external transactions for lines that already have a recorded transaction, so cash is booked twice ${c('tcr')}.`,
}));

// 11. Mark Reviewed
add({ auto: O('Automatic Reconciliation') }, ['auto'], { id: 'trick-cm-mark-reviewed', title: 'Mark Reviewed: protect a finished bank reconciliation from accidental reversal', modules: ['cm'], level: 'basic', topics: ['cm-1d-1', 'cm-1d-2'] }, c => ({
  problem: `After month-end, someone unreconciled lines on a statement that audit had already signed off.`,
  flow: [['The control', `The Mark Reviewed feature prevents accidental reversal of the reconciliation on a reconciled statement ${c('auto')}.`]],
  resolution: `<ol><li>When a statement is fully reconciled and reviewed, use Mark Reviewed ${c('auto')}.</li></ol><p>⚠ Unverified — field knowledge: how to undo Mark Reviewed when a genuine correction is needed (for example voiding a cleared payment) isn't described in the 26D guides.</p>`,
  why: `Closed months stay closed in Cash Management too.`,
}));

// 12. Credit memo account source
add({ acc: O('Receivables Accrual Accounting Entries') }, ['acc'], { id: 'trick-ar-cm-accounting', title: 'Credit memos: hit the invoice\'s own accounts or let AutoAccounting decide, with one profile option', modules: ['ar'], level: 'intermediate', topics: ['ar-1e-2', 'ar-1e-4'] }, c => ({
  problem: `Credit memos post revenue reversals to a different cost centre from the original invoice, and the revenue report by department looks wrong.`,
  flow: [['The switch', `Profile option <b>Invoice Accounting Used for Credit Memos</b>: Yes credits the accounts of the original transaction; No uses AutoAccounting ${c('acc')}.`],
    ['A side effect', `With No, you must enter a Receivable account when you unapply a credit memo ${c('acc')}.`]],
  resolution: `<ol><li>Set it to Yes if credit memos should mirror the invoice exactly ${c('acc')}.</li></ol>`,
  why: `It fixes a recurring reconciliation issue with one setting instead of manual reclasses.`,
}));

// 13. Receipt-to-receipt
add({ acc: O('Receivables Accrual Accounting Entries') }, ['acc'], { id: 'trick-ar-receipt-netting', title: 'Move money from one receipt to another without reversing anything', modules: ['ar'], level: 'intermediate', topics: ['ar-1f-4'] }, c => ({
  problem: `A customer's payment was put on the wrong receipt. Reversing it would mess up the bank reconciliation.`,
  flow: [['Receipt-to-receipt application', `Apply receipt 1 to open receipt 2. The amount moves from receipt 1's unapplied cash, through the Payment Netting account, to receipt 2's unapplied cash ${c('acc')}.`],
    ['Limits', `Both receipts must be in the same currency. In foreign currency, the exchange gain or loss is realized on the receipt that gains the funds. Changing either rate later rolls back and recreates both receipts' accounting ${c('acc')}.`]],
  config: `<ul><li>A receivables activity with the Payment Netting account ${c('acc')}.</li></ul>`,
  resolution: `<ol><li>Apply receipt 1 to receipt 2, then apply receipt 2 to the debit item ${c('acc')}.</li></ol>`,
  why: `Cash stays matched to the bank; only unapplied balances move.`,
}));

// 14. Payment accounting option
add({ opt: I('Guidelines for Payment Accounting Options') }, ['opt'], { id: 'trick-ap-payment-option', title: 'Payment accounting option: decide it once; the way out is a new business unit', modules: ['ap', 'cm'], level: 'advanced', topics: ['ap-2c-1', 'cm-1d-5'] }, c => ({
  problem: `Halfway through the first year the client wants cash booked at clearing instead of at issue.`,
  flow: [['Three choices', `At payment issue, At payment clearing, or At payment issue and clearing; each books different entries ${c('opt')}.`],
    ['Changing it later', `Oracle warns not to change it after first implementation: accounting gets stuck. Create a new business unit with the new option instead ${c('opt')}.`]],
  resolution: `<ol><li>Decide in design workshops, with Cash Management's reconciliation plan in view.</li><li>If the change is unavoidable, follow Oracle's route: a new business unit ${c('opt')}.</li></ol>`,
  why: `With issue and clearing, the Cash Clearing account holds payments issued but not yet cleared ${c('opt')}, which is often why teams want to switch later.`,
}));

// 15. Permanent prepayment
add({ q: P('Can I change a permanent prepayment invoice to temporary?') }, ['q'], { id: 'trick-ap-permanent-prepay', title: 'A permanent prepayment can\'t be made temporary: cancel and recreate', modules: ['ap'], level: 'basic', topics: ['ap-1c-8'] }, c => ({
  problem: `A deposit was entered as a permanent prepayment, and now the supplier's invoice has arrived to be offset against it.`,
  flow: [['Why it\'s stuck', `Marking a prepayment permanent can't be undone ${c('q')}.`]],
  resolution: `<ol><li>Cancel all payment workflows on it, cancel the prepayment, and create a new one with <b>Allow prepayment application</b> enabled ${c('q')}.</li></ol>`,
  why: `Know this before you enter lease or utility deposits.`,
}));

// 16. Partially paid invoice
add({ q: P("Why can't I cancel an invoice?") }, ['q'], { id: 'trick-ap-partial-paid', title: 'A partially paid invoice that must go: a credit memo makes it fully paid', modules: ['ap'], level: 'basic', topics: ['ap-1c-1'] }, c => ({
  problem: `A ₹1,00,000 invoice was paid ₹40,000 and the rest is disputed. Cancel is refused.`,
  flow: [['Why', `Fully or partially paid invoices can't be canceled ${c('q')}.`]],
  resolution: `<ol><li>Create a credit memo for the unpaid ₹60,000 and match it to the invoice, so the invoice becomes fully paid ${c('q')}.</li></ol>`,
  why: `No void needed, so cash and bank reconciliation stay untouched.`,
}));

// 17. Late capitalisation
add({ add: A('Review Journal Entries for Addition Transactions') }, ['add'], { id: 'trick-fa-late-add', title: 'Late asset additions put months of catch-up depreciation into one period', modules: ['fa'], level: 'intermediate', topics: ['fa-1b-2', 'fa-1d-1'] }, c => ({
  problem: `A department head asks why depreciation jumped this month.`,
  flow: [['What Assets does', `When an asset is added after its in-service date, current-period depreciation plus a separate Depreciation Expense (Adjustment) line for the missed periods are both booked in the current period ${c('add')}.`]],
  resolution: `<ol><li>Post mass additions every period, not in batches at quarter end.</li><li>Look for the adjustment line when explaining spikes ${c('add')}.</li></ol>`,
  why: `Timely capitalisation keeps the monthly depreciation trend flat.`,
}));

// 18. Reconciliation differences
add({ ext: O('Overview of External Cash Transactions') }, ['ext'], { id: 'trick-cm-recon-diff', title: 'Small bank differences split themselves into bank charges and FX gain or loss', modules: ['cm'], level: 'intermediate', topics: ['cm-1d-1', 'cm-1b-2', 'cm-2c-1'] }, c => ({
  problem: `Receipts arrive a few rupees short because of bank fees, and each one needs a manual adjustment.`,
  flow: [['One-to-one matches', `For one-to-one reconciliation of payments and receipts, the difference can be split automatically between the exchange gain or loss and bank charges accounts set at business unit access on the bank account ${c('ext')}.`],
    ['Other matches', `One-to-many, many-to-one and many-to-many matches, plus payroll, external transactions and journals, use the reconciliation differences account on the bank account ${c('ext')}.`]],
  resolution: `<ol><li>Set the gain/loss and bank charges accounts at business unit access on the bank account, the differences account on the account itself, and tolerance rules for the range you accept ${c('ext')}.</li></ol>`,
  why: `Short-paid receipts reconcile automatically, with the difference booked to the right account.`,
}));
})();
