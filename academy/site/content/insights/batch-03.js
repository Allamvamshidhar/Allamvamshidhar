// Daily insights, batch 3: Receivables. Each paraphrases the cited 26D FAQ or concept page. Append only.
(function () {
const S = FFA.S, O = t => S('faofc', t), R = t => S('fairp', t);
const add = (src, meta, fn) => (FFA.insights = FFA.insights || []).push(Object.assign(FFA.topic({ a: src }, ['a'], fn), meta));

add(O('How can I reapply a receipt applied in error?'), { id: 'ins-ar-unapply-date', title: 'Unapplying a receipt: which accounting date Oracle uses, and what blocks it', modules: ['ar'], level: 'intermediate', topics: ['ar-1f-2', 'ar-1f-6'] }, c => ({
  problem: `A ₹50,000 receipt was applied to the wrong invoice in March. It's now May, and March is closed. When you unapply it, which period does the reversal land in?`,
  flow: [['What unapplying does', `Each transaction the receipt had closed is reopened, and Receivables gives each a reversal accounting date ${c('a')}.`],
    ['The date rule', `The reversal date is the original application's accounting date. If that falls in a closed period, it's the system date. If the system date isn't in an open period either, it's the last date of the most recent open period ${c('a')}.`],
    ['What blocks it', `You can't unapply if the receipt has adjustments (readjust the transaction to its original amount first), or if a chargeback against the transaction has activity. A receipt-to-receipt application can be unapplied only if neither receipt goes negative ${c('a')}.`]],
  resolution: `<ol><li>Unapply, then apply to the correct transactions. This works before or after posting to GL ${c('a')}.</li><li>Expect the reversal in the current open period when the original period is closed ${c('a')}.</li></ol>`,
  why: `It explains why a "March" correction shows up in May's GL.`,
}));

add(O("Why can't I reverse a receipt?"), { id: 'ins-ar-reverse-blocked', title: 'A receipt that won\'t reverse: reconciled in Cash Management is the usual reason', modules: ['ar', 'cm'], level: 'intermediate', topics: ['ar-1f-6', 'cm-1d-2'] }, c => ({
  problem: `A customer's cheque bounced, but Reverse is refused on the receipt.`,
  flow: [['Receipt reversal is blocked when', `<ul><li>The receipt is already reconciled in Cash Management.</li><li>A chargeback against it has a receipt, adjustment or credit memo, or the chargeback is posted.</li><li>A credit card refund was issued and its negative miscellaneous receipt is remitted.</li><li>It's applied to another receipt and reversing would make that receipt negative.</li><li>A descriptive flexfield segment on it was disabled or removed.</li></ul> ${c('a')}`],
    ['Debit memo reversal is blocked when', `The receipt is reconciled, or it's a miscellaneous receipt ${c('a')}.`]],
  resolution: `<ol><li>If it's reconciled, unreconcile it in Cash Management first, then reverse it in Receivables ${c('a')}.</li></ol>`,
  why: `The fix lives in a different module from the error, so the Receivables user can't solve it alone.`,
}));

add(O('How can I credit a transaction that was already paid?'), { id: 'ins-ar-credit-paid', title: 'Crediting a paid invoice: unapply the receipt first, then decide where the money goes', modules: ['ar'], level: 'basic', topics: ['ar-1e-2', 'ar-1f-2'] }, c => ({
  problem: `An invoice is paid in full, and now the customer is owed a credit for damaged goods.`,
  flow: [['The order', `Unapply the receipt from the transaction and create a credit memo for the unapplied amount ${c('a')}.`],
    ['The money', `Put the freed receipt amount on account for later use against another transaction, or refund the customer ${c('a')}.`]],
  resolution: `<ol><li>Manage Receipts: unapply the application ${c('a')}.</li><li>Credit the invoice.</li><li>Place the remainder on account, or refund it ${c('a')}.</li></ol>`,
  why: `A credit memo can't take a paid invoice below zero, so the receipt has to come off first.`,
}));

add(O('Can I unapply a standard credit memo?'), { id: 'ins-ar-unapply-cm', title: 'Unapplying a credit memo: you choose the accounting date, and one profile option decides the account', modules: ['ar'], level: 'intermediate', topics: ['ar-1e-2', 'ar-1e-4'] }, c => ({
  problem: `A credit memo was applied to the wrong invoice last quarter.`,
  flow: [['What happens', `Unapplying turns it into an on-account credit memo. It removes its debit items and reverses its accounting in the period you choose ${c('a')}.`],
    ['The date', `Enter an accounting date in an open or future-enterable period ${c('a')}.`],
    ['The account', `If <b>Use Invoice Accounting For Credit Memos</b> is No, you must enter a receivable account; if Yes, nothing else is needed ${c('a')}.`]],
  resolution: `<ol><li>Unapply with a date in the current open period, then apply the on-account credit to the right invoice.</li></ol>`,
  why: `Unlike receipts, here you pick the date yourself.`,
}));

add(O("Why can't I incomplete the transaction?"), { id: 'ins-ar-incomplete', title: 'Why Incomplete is greyed out on an invoice', modules: ['ar'], level: 'basic', topics: ['ar-1c-3', 'ar-2a-2'] }, c => ({
  problem: `An invoice has a wrong line, but Incomplete isn't available.`,
  flow: [['Activity blocks it', `Fully paid, posted, printed, has receipt applications, or has active revenue contingencies ${c('a')}.`],
    ['Sequencing blocks it', `If the primary ledger enables document sequencing at legal entity level and enforces chronological order by accounting date, a completed and numbered transaction can't be made incomplete. That would leave a gap in the sequence ${c('a')}.`]],
  resolution: `<ol><li>Use a credit memo and rebill instead of editing.</li></ol>`,
  why: `With chronological sequencing on, every completed invoice is final, so check carefully before you complete.`,
}));

add(O("Why can't I apply a receipt amount to a closed debit item?"), { id: 'ins-ar-overapply', title: 'Overapplying a receipt is decided on the transaction type, not the receipt', modules: ['ar'], level: 'intermediate', topics: ['ar-2b-1', 'ar-1f-2'] }, c => ({
  problem: `A customer paid twice for one invoice. You try to apply the second payment to the already-closed invoice and it's refused.`,
  flow: [['The rule', `The debit item's transaction type decides. If it allows overapplication, you can apply to a closed item. If it allows natural application only, you can only move the balance toward zero, never reverse its sign ${c('a')}.`]],
  resolution: `<ol><li>Put the second receipt on account or refund it. Or, if your policy allows, set the transaction type to allow overapplication ${c('a')}.</li></ol>`,
  why: `Natural application keeps invoice balances from going negative by accident.`,
}));

add(O('What happens if I change the accounting date?'), { id: 'ins-ar-acctdate-revenue', title: 'Changing an invoice\'s accounting date can move its revenue start, but only with no rule or a one-period rule', modules: ['ar'], level: 'advanced', topics: ['ar-1c-1', 'ar-1e-4'] }, c => ({
  problem: `You change the accounting date on an invoice with a 12-month revenue scheduling rule, but the revenue schedule doesn't move.`,
  flow: [['Rule', `A changed accounting date becomes the new revenue start date only if the line has no revenue scheduling rule, or a single-period rule. With a multi-period rule, Receivables keeps the original start date and schedule ${c('a')}.`]],
  resolution: `<ol><li>For multi-period rules, change the rule start date on the line, not the accounting date.</li></ol>`,
  why: `Otherwise deferred revenue ends up in the wrong months.`,
}));

add(O("Why can't I close an accounting period?"), { id: 'ins-ar-close-exceptions', title: 'Receivables won\'t close: set Close Pending and run one report', modules: ['ar'], level: 'basic', topics: ['ar-1m-1'] }, c => ({
  problem: `The Receivables period close fails with no clear reason.`,
  flow: [['The approach', `Set the period to <b>Close Pending</b> and run the <b>Subledger Period Close Exceptions</b> report. It lists what's blocking the close ${c('a')}.`]],
  resolution: `<ol><li>Close Pending, then the report, then clear the exceptions, then close ${c('a')}.</li></ol>`,
  why: `Close Pending stops new transactions while you clean up.`,
}));

add(O("Why can't I change the remittance bank on the receipt?"), { id: 'ins-ar-remit-bank-seq', title: 'Remittance bank locked on a receipt? Document sequencing by legal entity is why', modules: ['ar', 'cm'], level: 'intermediate', topics: ['ar-1f-1', 'ar-2a-2'] }, c => ({
  problem: `A receipt was booked to the wrong bank account and you can't change it.`,
  flow: [['Why', `With sequencing at legal entity level, the receipt took the legal entity of its remittance bank and got a document number for that entity. A different bank could mean a different legal entity, which would invalidate the number ${c('a')}.`]],
  resolution: `<ol><li>The remittance bank, branch and account are read-only on a cleared receipt (✓ Checked in a test instance (Dec 2026)). Reverse the receipt and re-enter it with the right receipt method and bank.</li></ol>`,
  why: `Picking the right receipt method at entry matters more once sequencing is on.`,
}));

add(R('What happens if I allow transaction deletion?'), { id: 'ins-ar-allow-delete', title: 'Allow transaction deletion: leave it off where gapless numbering is a legal requirement', modules: ['ar'], level: 'basic', topics: ['ar-2a-2', 'ar-2b-2'] }, c => ({
  problem: `Users want to delete wrong draft invoices instead of crediting them.`,
  flow: [['The option', `The <b>Allow transaction deletion</b> system option lets users delete saved transactions. When it's off, nobody can delete ${c('a')}.`],
    ['Control', `When it's on, function security can still limit who deletes ${c('a')}.`]],
  resolution: `<ol><li>If the law requires sequential numbering with no gaps, Oracle's best practice is to leave it off ${c('a')}.</li></ol>`,
  why: `Check your country's invoice-numbering rules before enabling it; deleted drafts leave gaps in the series.`,
}));

add(R("Why can't the AutoCash rule apply a receipt to a related customer account?"), { id: 'ins-ar-autocash-related', title: 'AutoCash and related customers: only one rule can pay their invoices', modules: ['ar'], level: 'intermediate', topics: ['ar-1f-2'] }, c => ({
  problem: `A parent company pays its subsidiary's invoices, and AutoCash leaves the money unapplied.`,
  flow: [['Rule', `Only <b>Apply to the Oldest Invoice First</b> can pay a related customer account's transactions. It picks the oldest due date across all sites of the related account ${c('a')}.`]],
  resolution: `<ol><li>Use that rule in the AutoCash rule set for customers with pay-for relationships ${c('a')}.</li></ol>`,
  why: `The other AutoCash rules don't apply receipts to a related account's transactions.`,
}));

add(R('How can I use the accounting date source?'), { id: 'ins-ar-lockbox-date', title: 'Lockbox receipts: which date they post on is set by Accounting Date Source', modules: ['ar'], level: 'intermediate', topics: ['ar-1g-1', 'ar-1g-2'] }, c => ({
  problem: `Lockbox receipts deposited on the 31st posted in the next month.`,
  flow: [['Options', `<b>Constant Date</b>: the date entered on the transmission (without it, lockbox doesn't validate). <b>Deposit Date</b>: the bank's deposit date (required, or lockbox errors). <b>Import Date</b>: the day you import ${c('a')}.`]],
  resolution: `<ol><li>Use Deposit Date if month-end deposits must land in that month ${c('a')}.</li></ol>`,
  why: `It's a cut-off decision hidden in the lockbox setup.`,
}));

add(R('Can I share document sequences across ledgers or business units?'), { id: 'ins-ar-seq-share', title: 'Don\'t share one document sequence across ledgers or business units', modules: ['ar'], level: 'advanced', topics: ['ar-2a-2', 'ar-2b-1'] }, c => ({
  problem: `Design wants one invoice number series for Vision India and Vision US.`,
  flow: [['Why not', `Sequencing uses the accounting date as the sequence date, and ledgers can have different periods open, so the same sequence could get conflicting dates ${c('a')}.`],
    ['Transaction types', `A document category is created for each transaction type, so keep a separate set of transaction types in each business unit ${c('a')}.`]],
  resolution: `<ol><li>Give each ledger and business unit its own sequences and transaction types ${c('a')}.</li></ol>`,
  why: `Vision India (April to March) and Vision US (January to December) never have the same periods open.`,
}));

add(R("What happens if I don't create a clearing account?"), { id: 'ins-ar-autoinvoice-clearing', title: 'AutoInvoice rejecting lines where revenue isn\'t price × quantity? That\'s the clearing account', modules: ['ar'], level: 'advanced', topics: ['ar-1d-1', 'ar-1d-2'] }, c => ({
  problem: `Imported invoice lines with discounts are rejected by AutoInvoice.`,
  flow: [['Rule', `If <b>Create clearing</b> is on for the transaction source but you have no AutoInvoice clearing account, revenue must equal selling price × quantity, or the line is rejected ${c('a')}.`]],
  resolution: `<ol><li>Define the AutoInvoice clearing account, which takes the difference, or send lines where revenue equals price × quantity ${c('a')}.</li></ol>`,
  why: `It's a common go-live surprise with feeder systems that send net amounts.`,
}));
})();
