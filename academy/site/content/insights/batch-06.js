// Daily insights, batch 6: Receivables. Each paraphrases the cited 26D FAQ page. Append only.
(function () {
const S = FFA.S, O = t => S('faofc', t), R = t => S('fairp', t);
const add = (src, meta, fn) => (FFA.insights = FFA.insights || []).push(Object.assign(FFA.topic({ a: src }, ['a'], fn), meta));

add(O("What's the difference between reversing a receipt, unapplying a receipt, and deleting a receipt?"), { id: 'ins-ar-reverse-unapply-delete', title: 'Reverse, unapply or delete a receipt: pick by what actually happened to the money', modules: ['ar'], level: 'basic', topics: ['ar-1f-6', 'ar-1f-2'] }, c => ({
  problem: `A receipt is wrong. Reverse, unapply and delete all look like they'd fix it, but each tells a different story in the GL.`,
  flow: [['Reverse', `The customer never paid (for example, the cheque bounced). Reversal creates reversing GL entries and reopens every debit and credit item the receipt closed ${c('a')}.`],
    ['Unapply', `The money is real but sits on the wrong item, or must go back to the customer. To refund or put it on account, you also credit the original transaction the receipt closed ${c('a')}.`],
    ['Delete', `Only manual receipts not yet applied, or automatic receipts in a batch that isn't approved yet. Deleting from a batch frees its transactions for the next automatic receipt run ${c('a')}.`]],
  resolution: `<ol><li>Ask first: did the cash arrive? No → reverse. Yes → unapply and reapply. Never applied → delete ${c('a')}.</li></ol>`,
  why: `Choosing reverse for a misapplication takes real cash out of the books.`,
}));

add(O('Why did changing the receipt application reverse an adjustment?'), { id: 'ins-ar-adjustment-reversed', title: 'Changing a receipt application quietly reverses the small-balance write-off', modules: ['ar'], level: 'intermediate', topics: ['ar-1e-1', 'ar-1f-2'] }, c => ({
  problem: `Vision India applied a ₹9,900 receipt to a ₹10,000 invoice and wrote off ₹100. Later someone unapplied the receipt, and the write-off disappeared too.`,
  flow: [['Why', `An adjustment made after the receipt was applied no longer applies once that application changes ${c('a')}.`],
    ['What triggers it', `Unapplying the receipt, reversing it, or changing its applied amount all reverse the adjustment on the transaction ${c('a')}.`]],
  resolution: `<ol><li>After reapplying, create a new adjustment, on the transaction or from the receipt details, if you still need the write-off ${c('a')}.</li></ol>`,
  why: `The invoice reopens for ₹100 again, and it shows on the aging and collector lists.`,
}));

add(O('How can I credit only part of the balance due on a transaction?'), { id: 'ins-ar-partial-credit', title: 'Partial credit memos: percentages use the original balance, and sales credits follow', modules: ['ar'], level: 'intermediate', topics: ['ar-1e-2'] }, c => ({
  problem: `A customer gets 10% off an invoice after delivery.`,
  flow: [['Header level', `In Transaction Amounts, enter an amount or percentage for line, tax or freight. It's prorated across the matching lines ${c('a')}.`],
    ['The base', `Percentages use the transaction's original balance, not what's left after payments ${c('a')}.`],
    ['Side effects', `Receivables updates each line's balance, creates the accounting reversals, and reverses the same percentage of revenue and non-revenue sales credits ${c('a')}.`],
    ['Mixing levels', `If you credit individual lines and then change the header amounts again, let Receivables rederive the line calculations ${c('a')}.`]],
  resolution: `<ol><li>Use the header percentage for an across-the-board discount; credit lines individually when only some items are affected ${c('a')}.</li></ol>`,
  why: `On a part-paid invoice, 10% of the original balance can be more than you expected to credit.`,
}));

add(O('How do I credit and rebill a transaction?'), { id: 'ins-ar-credit-rebill', title: 'Credit and rebill: fix a posted invoice in the subledger instead of a manual GL journal', modules: ['ar'], level: 'basic', topics: ['ar-1e-2'] }, c => ({
  problem: `A posted invoice has the wrong price, the wrong bill-to, or the wrong accounts.`,
  flow: [['When to use it', `Wrong price, accounting to correct in the subledger rather than through a manual GL journal, or a bill-to change on a posted transaction ${c('a')}.`],
    ['Accounting', `The credit memo reverses the original invoice's accounting; the corrected duplicate creates new accounting for GL ${c('a')}.`],
    ['Condition', `Only Complete transactions can be credited and rebilled ${c('a')}.`]],
  resolution: `<ol><li>Review Transaction › Actions: Credit Transaction (full balance), or Submit a Dispute to run Credit Memo Rebill ${c('a')}.</li><li>Actions › Duplicate, then correct the new transaction ${c('a')}.</li></ol>`,
  why: `Subledger and GL stay in step, so the Receivables-to-GL reconciliation has nothing to explain.`,
}));

add(O("What's the difference between a chargeback and a credit card chargeback?"), { id: 'ins-ar-chargeback-types', title: 'Chargeback vs credit card chargeback: one is a new debit item, the other is a negative receipt', modules: ['ar', 'cm'], level: 'intermediate', topics: ['ar-1f-5', 'ar-1h-3'] }, c => ({
  problem: `Two things called "chargeback" behave in completely different ways.`,
  flow: [['Chargeback', `Closes an existing debit item and creates a new debit item for the customer: an open receivable on the customer balance ${c('a')}.`],
    ['Credit card chargeback', `A negative miscellaneous receipt. The card issuer credits the cardholder for a disputed amount and takes it from your bank account; the negative receipt keeps accounting and bank reconciliation right ${c('a')}.`]],
  resolution: `<ol><li>Short payment by a customer → chargeback. Card issuer pulled money from the bank → credit card chargeback ${c('a')}.</li></ol>`,
  why: `Only the credit card version moves money out of your bank account, so only it shows up in bank reconciliation.`,
}));

add(O('Can I unconfirm an automatic receipt?'), { id: 'ins-ar-unconfirm', title: 'Automatic receipts can\'t be unconfirmed: reverse and recreate', modules: ['ar'], level: 'intermediate', topics: ['ar-1h-1'] }, c => ({
  problem: `An automatic receipt was confirmed by mistake.`,
  flow: [['The rule', `Confirmation can't be undone. Reverse the receipt and create it again ${c('a')}.`],
    ['Effect on selection', `Transactions the confirmed receipt closed can't be picked by later automatic receipt runs; ones with a remaining balance can ${c('a')}.`]],
  resolution: `<ol><li>Reverse the receipt, then recreate it ${c('a')}.</li></ol>`,
  why: `There's no undo button, so confirm only after the customer agrees.`,
}));

add(O('Why did AutoInvoice process fewer lines than were selected?'), { id: 'ins-ar-autoinvoice-fewer', title: 'AutoInvoice skipped a credit memo without an error: its invoice was in the same run', modules: ['ar'], level: 'intermediate', topics: ['ar-1d-1', 'ar-1d-3'] }, c => ({
  problem: `Import AutoInvoice selected 500 lines, processed 499, and reported no error.`,
  flow: [['Cause', `The credit memo and the invoice it credits were in the same submission, and the credit memo was picked first. Its invoice didn't exist yet, so it stays unprocessed without failing ${c('a')}.`],
    ['Recovery', `It stays in the interface table and is processed on the next Import AutoInvoice run ${c('a')}.`]],
  resolution: `<ol><li>Run Import AutoInvoice again ${c('a')}.</li></ol>`,
  why: `Without this, the gap looks like data loss at month-end.`,
}));

add(O("What's the difference between AutoInvoice exceptions and unprocessed lines?"), { id: 'ins-ar-autoinvoice-exceptions', title: 'AutoInvoice exceptions vs unprocessed lines, and who can fix upstream lines', modules: ['ar'], level: 'intermediate', topics: ['ar-1d-2'] }, c => ({
  problem: `The Import Exceptions count and the unprocessed line count don't match.`,
  flow: [['Exceptions', `Lines that failed validation in a run. They stay in the interface tables for review ${c('a')}.`],
    ['Unprocessed lines', `Everything not transferred to Receivables: exceptions plus lines with no status that weren't picked up. Rerunning can validate and transfer those ${c('a')}.`],
    ['Fixing them', `Click the exception count in the Import Exceptions infotile to open the Manage AutoInvoice Lines workbook. Fixing lines from Oracle upstream systems (Order Management, Project Management, Subscriptions) needs the Update AutoInvoice Interface Lines privilege ${c('a')}.`]],
  resolution: `<ol><li>Fix exceptions in the workbook, then run Import AutoInvoice again ${c('a')}.</li></ol>`,
  why: `The privilege only allows updates, not purging, so plan who corrects upstream data.`,
}));

add(O('Can I credit receipts against the transactions of other business units?'), { id: 'ins-ar-bu-credit', title: 'On-account receipts count as credit only where one business unit does both transactions and receipts', modules: ['ar'], level: 'advanced', topics: ['ar-1a-2', 'ar-1l-1'] }, c => ({
  problem: `A customer has unapplied cash in one business unit and open invoices in another, and credit checking ignores the cash.`,
  flow: [['The rule', `Receivables counts on-account and unapplied receipts against open balances only for business units set up to process both transactions and receipts ${c('a')}.`]],
  resolution: `<ol><li>Apply the cash where it belongs, or review the business unit design if credit exposure keeps looking wrong.</li></ol>`,
  why: `Shared-service designs that split billing and cash across business units feel this first.`,
}));

add(R("What's the difference between the realized gains and losses accounts and the cross currency rounding account?"), { id: 'ins-ar-xcur-accounts', title: 'Cross-currency receipts need two accounts: realized gain/loss and a rounding account', modules: ['ar'], level: 'advanced', topics: ['ar-1f-4', 'ar-1c-2'] }, c => ({
  problem: `The first cross-currency receipt fails setup checks even though gain and loss accounts exist.`,
  flow: [['Realized gains and losses', `The ledger-currency difference between the invoice rate and the receipt rate. Example: invoice at 1.7, payment at 2.0, the difference posts as a gain ${c('a')}.`],
    ['Cross-currency rounding', `Holds rounding errors from cross-currency applications. It's required if you create cross-currency receipts ${c('a')}.`]],
  resolution: `<ol><li>Define the rounding account before the first cross-currency receipt ${c('a')}.</li></ol>`,
  why: `Rounding is small but not optional.`,
}));

add(R('When does AutoAccounting create subledger accounting?'), { id: 'ins-ar-autoaccounting-sla', title: 'AutoAccounting supplies defaults; Subledger Accounting can overwrite them', modules: ['ar', 'sla'], level: 'intermediate', topics: ['ar-2d-1', 'gl-1g-2'] }, c => ({
  problem: `Invoice distributions show one account, but the GL journal shows another.`,
  flow: [['AutoAccounting', `Derives default accounts on invoices and credit memos: receivable, revenue, freight, tax, AutoInvoice clearing, unbilled receivable, unearned revenue ${c('a')}.`],
    ['Create Receivables Accounting', `Creates the subledger journals; Subledger Accounting transfers them to GL ${c('a')}.`],
    ['Your own rules', `If you define Subledger Accounting rules, they overwrite whole accounts or segments that AutoAccounting derived ${c('a')}.`]],
  resolution: `<ol><li>When distributions and GL disagree, check the active Subledger Accounting method for custom rules first ${c('a')}.</li></ol>`,
  why: `Two layers derive accounts; you need to know which one won.`,
}));

add(R('How can I use prepayment credit memos?'), { id: 'ins-ar-prepay-cm', title: 'Prepayment credit memos: in full, in ledger currency, and the sales invoice first', modules: ['ar'], level: 'advanced', topics: ['ar-1j-1'] }, c => ({
  problem: `Crediting both the prepayment invoice and the sales invoice it was applied to keeps failing.`,
  flow: [['Rules', `Apply only in full and only in ledger currency. Line amounts must match all lines of the referenced invoice ${c('a')}.`],
    ['Order', `To credit both, credit the sales invoice with prepayment applications before the prepayment invoice ${c('a')}.`]],
  resolution: `<ol><li>Credit the sales invoice, then the prepayment invoice ${c('a')}.</li></ol>`,
  why: `The order is the whole fix.`,
}));

add(R("What's the difference between an account relationship and a paying relationship?"), { id: 'ins-ar-relationships', title: 'Account relationship vs paying relationship: who can pay whose invoices', modules: ['ar'], level: 'intermediate', topics: ['ar-1b-3'] }, c => ({
  problem: `Vision US's parent wants to pay its subsidiaries' invoices with one receipt.`,
  flow: [['Account relationship', `Flat, between two accounts: one-way (one pays for the other) or reciprocal (each pays for the other) ${c('a')}.`],
    ['Paying relationship', `Uses a party hierarchy: Pay Below (pay for accounts lower in the hierarchy) or Pay Any (any account pays for any other) ${c('a')}.`]],
  resolution: `<ol><li>Two accounts → account relationship. A group structure → paying relationship ${c('a')}.</li></ol>`,
  why: `Without one, the other customer's invoices aren't even found in Add Open Receivables. ✓ Checked in a test instance (Dec 2026).`,
}));

add(R("Why can't I create transactions or generate accounting?"), { id: 'ins-ar-open-period', title: 'New Receivables setup: nothing works until you open a period', modules: ['ar'], level: 'basic', topics: ['ar-1m-1'] }, c => ({
  problem: `A newly set up business unit won't let anyone create invoices.`,
  flow: [['Cause', `Basic Receivables activity needs an open accounting period. New installations need one opened manually after setup ${c('a')}.`]],
  resolution: `<ol><li>Open the first period in Receivables ${c('a')}.</li></ol>`,
  why: `Easy to miss after go-live.`,
}));

add(R("What happens if I don't enter an AutoInvoice grouping rule?"), { id: 'ins-ar-grouping-hierarchy', title: 'Which grouping rule AutoInvoice uses: source, site profile, customer profile, then system options', modules: ['ar'], level: 'advanced', topics: ['ar-1d-4'] }, c => ({
  problem: `Imported lines are grouped into invoices differently for some customers.`,
  flow: [['The order Oracle checks', `<ol><li>The line's transaction source</li><li>The bill-to site's profile</li><li>The bill-to customer's profile</li><li>Receivables system options</li></ol> ${c('a')}`]],
  resolution: `<ol><li>Find which level has a rule for the affected customer; the first one found wins ${c('a')}.</li></ol>`,
  why: `A rule on one customer's profile can override your standard grouping.`,
}));

add(O('Why are there duplicate transactions in a lockbox?'), { id: 'ins-ar-lockbox-dup-numbers', title: 'Lockbox can\'t apply to a transaction number that appears twice for the customer', modules: ['ar'], level: 'intermediate', topics: ['ar-1g-1'] }, c => ({
  problem: `Lockbox left a receipt unapplied although the remittance quoted a valid invoice number.`,
  flow: [['Cause', `Transaction numbers only need to be unique within a transaction source, so a customer can have two with the same number. Lockbox can't tell which to pay ${c('a')}.`],
    ['Status left', `Unapplied if the account number or MICR number was given; Unidentified if not and no matching recommendation succeeded ${c('a')}.`]],
  resolution: `<ol><li>Apply these receipts manually ${c('a')}.</li></ol>`,
  config: `<p>⚠ Unverified — field knowledge: separate numbering ranges by transaction source reduce how often this happens.</p>`,
  why: `It explains "valid invoice, not applied" in lockbox exceptions.`,
}));

add(O('What happens if I apply a credit card refund to a receipt in a different currency?'), { id: 'ins-ar-cc-refund-fx', title: 'Foreign currency card refunds: fix the rate at reconciliation and Oracle books the gain or loss', modules: ['ar', 'cm'], level: 'advanced', topics: ['ar-1h-3', 'ar-1f-5'] }, c => ({
  problem: `A USD card refund on Vision India's books came back from the bank at a different rate.`,
  flow: [['At refund', `Receivables creates a negative miscellaneous receipt in the foreign currency, at the original receipt's rate ${c('a')}.`],
    ['At reconciliation', `Once you know the bank's rate, change the rate on the negative miscellaneous receipt to match the statement ${c('a')}.`],
    ['Accounting', `Receivables creates the exchange gain or loss entries automatically. They appear on the original card payment ${c('a')}.`]],
  resolution: `<ol><li>Adjust the rate on the negative receipt during bank reconciliation ${c('a')}.</li></ol>`,
  why: `Otherwise the cash account and the bank differ by the rate difference.`,
}));
})();
