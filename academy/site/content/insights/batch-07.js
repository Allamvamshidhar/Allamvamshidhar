// Daily insights, batch 7: Payables, Budgetary Control, General Ledger journals. Each paraphrases the cited 26D FAQ page. Append only.
(function () {
const S = FFA.S, P = t => S('fappp', t), I = t => S('faipp', t), G = t => S('faugl', t);
const add = (src, meta, fn) => (FFA.insights = FFA.insights || []).push(Object.assign(FFA.topic({ a: src }, ['a'], fn), meta));

add(P('What happens to an invoice when I merge a supplier?'), { id: 'ins-ap-merge-supplier', title: 'Supplier merge: clear duplicates and part-paid invoices first, because it can\'t be undone', modules: ['ap'], level: 'intermediate', topics: ['ap-1b-3'] }, c => ({
  problem: `Two supplier records for the same vendor need merging, and both have open invoices.`,
  flow: [['Two options', `Transfer all invoices (their payments move too), or only unpaid invoices ${c('a')}.`],
    ['Unpaid-only limit', `It excludes partly paid invoices and partly applied prepayments. If you have any, transfer all, or finish the payments and apply the prepayments first ${c('a')}.`],
    ['Duplicates', `An invoice that would become a duplicate under the new supplier isn't transferred ${c('a')}.`]],
  resolution: `<ol><li>Find and resolve duplicate invoices across both suppliers ${c('a')}.</li><li>Settle part-paid items, or choose All invoices.</li><li>Merge. It can't be undone ${c('a')}.</li></ol>`,
  why: `Anything left behind stays on the old supplier for good.`,
}));

add(P('Why did the status of a prepayment invoice be displayed as unpaid?'), { id: 'ins-ap-prepay-unpaid', title: 'A part-paid prepayment still shows Unpaid, and can\'t be applied yet', modules: ['ap'], level: 'basic', topics: ['ap-1c-8'] }, c => ({
  problem: `Half of a ₹2,00,000 advance to a contractor is paid, yet the prepayment shows Unpaid and can't be applied.`,
  flow: [['By design', `A prepayment can be paid in parts, but it can be applied to a standard invoice or expense report only when fully paid. Until then the status stays Unpaid ${c('a')}.`]],
  resolution: `<ol><li>Pay the remaining balance, then apply ${c('a')}.</li></ol>`,
  why: `It's intended behaviour, not a bug to log.`,
}));

add(P("What's the difference between performing a price correction and matching to a purchase order?"), { id: 'ins-ap-price-correction', title: 'Price correction vs PO match: one offsets price variance, the other bills quantity', modules: ['ap'], level: 'advanced', topics: ['ap-1c-4'] }, c => ({
  problem: `A supplier sends a follow-up invoice for a price increase on goods already billed.`,
  flow: [['Price correction', `Offsets the invoice price variance on amounts already billed. It doesn't change billed quantity on the PO ${c('a')}.`],
    ['PO match', `Updates billed quantity on the PO. It doesn't offset earlier price variance ${c('a')}.`],
    ['The variance', `Invoice price variance = (invoice unit price − PO unit price) × invoiced quantity ${c('a')}.`]],
  resolution: `<ol><li>Price change on goods already billed → price correction. New quantity → match ${c('a')}.</li></ol>`,
  why: `Matching a price-only invoice adds billed quantity the supplier never shipped.`,
}));

add(P('What happens if I override the automatically generated discount amounts on an installment?'), { id: 'ins-ap-discount-override', title: 'Override an installment discount and Oracle stops checking it', modules: ['ap'], level: 'intermediate', topics: ['ap-1c-7'] }, c => ({
  problem: `A supplier agreed a bigger early-payment discount, so someone typed it over the calculated amount.`,
  flow: [['What changes', `Once overridden, the entered discount is no longer validated ${c('a')}.`]],
  resolution: `<ol><li>Have someone check overridden discounts before payment. ⚠ Unverified — field knowledge: changing the payment terms is safer than overriding.</li></ol>`,
  why: `A typo in the discount pays the supplier short with no warning.`,
}));

add(P('How can I find duplicate invoices without considering the invoice number as the only check?'), { id: 'ins-ap-dup-check', title: 'Catch duplicate invoices with different numbers: a lookup switches the check on', modules: ['ap'], level: 'advanced', topics: ['ap-1c-2'] }, c => ({
  problem: `A supplier resends an invoice as "INV-101A" and it's paid twice.`,
  flow: [['What the feature checks', `Supplier, invoice type, amount, currency and date across all of the supplier's invoices, not only the invoice number ${c('a')}.`]],
  config: `<p>Create and enable lookup type <b>ADD_DUPLICATE_INV_CHECK</b> with lookup code <b>DUPLICATE_INVOICE_CHECK</b> ${c('a')}.</p>`,
  resolution: `<ol><li>Add the lookup type and code, then test with a known duplicate ${c('a')}.</li></ol>`,
  why: `Number-only checks miss the commonest duplicate payment.`,
}));

add(P('When does invoice matching include freight and miscellaneous lines as part of the tolerance?'), { id: 'ins-ap-freight-tolerance', title: 'Matching tolerances ignore freight and miscellaneous lines', modules: ['ap'], level: 'intermediate', topics: ['ap-1d-2', 'ap-1c-5'] }, c => ({
  problem: `A big freight charge passed validation without a tolerance hold.`,
  flow: [['The rule', `Tolerance setup for invoice matching doesn't support freight and miscellaneous lines ${c('a')}.`]],
  resolution: `<ol><li>⚠ Unverified — field knowledge: control unexpected freight with approval rules on line type rather than tolerances.</li></ol>`,
  why: `Tolerances guard item lines only.`,
}));

add(P('Why did the payment require a conversion rate when the option to require a conversion rate is disabled?'), { id: 'ins-ap-rate-required', title: 'Payments still demand a rate with Require conversion rate off: foreign currency plus withholding', modules: ['ap', 'tx'], level: 'advanced', topics: ['ap-1g-2', 'tx-1e-3'] }, c => ({
  problem: `Require conversion rate entry is off, yet a payment refuses to go through without a rate.`,
  flow: [['When a rate is always needed', `The payment is in a foreign currency, its invoice is subject to automatic withholding, and withholding happens at payment ${c('a')}.`],
    ['Why', `Withholding tax invoices are always created in ledger currency ${c('a')}.`]],
  resolution: `<ol><li>Enter the rate, or keep daily rates loaded for the payment date.</li></ol>`,
  why: `It hits foreign suppliers with withholding at payment time.`,
}));

add(I("What's the difference between conversion rate gain or loss distributions and realized gain or loss distributions?"), { id: 'ins-ap-fx-distributions', title: 'Conversion rate variance vs realized gain or loss in Payables', modules: ['ap'], level: 'advanced', topics: ['ap-1g-2', 'ap-1f-6'] }, c => ({
  problem: `A USD invoice shows rate variance at validation and again at payment.`,
  flow: [['Conversion rate gain or loss', `At validation, for items accrued at receipt: the rate difference between the invoice and the PO or receipt it's matched to ${c('a')}.`],
    ['Realized gain or loss', `Between invoice and payment. Timing follows Account for Payment (issue, clearing, or both); at issue, bills payable are accounted at maturity ${c('a')}.`],
    ['Prepayments', `Realized gain or loss is always calculated at foreign currency prepayment application, whatever Account for Payment says ${c('a')}.`]],
  resolution: `<ol><li>Reconcile each variance to its own account and event.</li></ol>`,
  why: `Two separate FX lines on one invoice are expected, not a double count.`,
}));

add(I("What's the difference between the currency conversion settings on the common options page and the payment options page?"), { id: 'ins-ap-rate-type-shared', title: 'Conversion Rate Type is one setting shared by invoices and payments', modules: ['ap'], level: 'intermediate', topics: ['ap-2a-1', 'ap-2c-1'] }, c => ({
  problem: `Someone changed the rate type for payments, and invoices changed too.`,
  flow: [['Where each applies', `Common Options settings affect invoices; Payment Options settings affect payments ${c('a')}.`],
    ['Shared', `Where a business unit processes both, Conversion Rate Type is the same for both and can be set on either page ${c('a')}.`]],
  resolution: `<ol><li>Treat a rate type change as affecting both invoices and payments ${c('a')}.</li></ol>`,
  why: `One field, two pages, one value.`,
}));

add(P('What happens when I validate a credit memo that requires budgetary control?'), { id: 'ins-bc-credit-memo', title: 'Validating a supplier credit memo gives funds back to the budget', modules: ['ap', 'bc'], level: 'intermediate', topics: ['bc-1d-1'] }, c => ({
  problem: `A department's budget shows more available funds after a credit memo.`,
  flow: [['Why', `A credit memo reverses the invoice's charges, so validating it increases available funds ${c('a')}.`]],
  resolution: `<ol><li>Expect the increase at validation, not at payment ${c('a')}.</li></ol>`,
  why: `It explains budget movements that come from Payables, not from budget entries.`,
}));

add(P('When does the encumbrance on a purchase order get reversed?'), { id: 'ins-bc-po-encumbrance', title: 'Period-end accrual: the PO encumbrance reverses when the matched invoice is accounted', modules: ['ap', 'bc'], level: 'advanced', topics: ['bc-1d-1', 'gl-1f-7'] }, c => ({
  problem: `A PO is fully invoiced, but its encumbrance is still on the books.`,
  flow: [['The rule', `With budgetary control on the PO and accrual at period end, the encumbrance reverses when the matched invoice is accounted ${c('a')}.`]],
  resolution: `<ol><li>Run Create Accounting for the matched invoices ${c('a')}.</li></ol>`,
  why: `Unaccounted invoices leave encumbrances overstated in budget reports.`,
}));

add(P('Can I match a prepayment to a purchase order?'), { id: 'ins-ap-prepay-po', title: 'A PO-matched prepayment applies only to invoices matched to the same PO', modules: ['ap'], level: 'intermediate', topics: ['ap-1c-8', 'ap-1c-4'] }, c => ({
  problem: `A prepayment matched to a PO won't appear when applying to an invoice.`,
  flow: [['The rule', `The invoice needs at least one line matched to the same PO as the prepayment ${c('a')}.`]],
  resolution: `<ol><li>Match the invoice to that PO, then apply the prepayment ${c('a')}.</li></ol>`,
  why: `It keeps advances tied to the contract they were paid for.`,
}));

add(G("What's the difference between incomplete and unposted batch statuses?"), { id: 'ins-gl-incomplete-unposted', title: 'Incomplete vs unposted journals: every incomplete batch is unposted, not the other way round', modules: ['gl'], level: 'basic', topics: ['gl-1b-2', 'gl-1b-9'] }, c => ({
  problem: `The unposted journals report lists batches nobody remembers saving.`,
  flow: [['Unposted', `Any batch not Posted: Incomplete, Selected for Posting, Processing or Error ${c('a')}.`],
    ['Incomplete', `Saved but not completed. It's listed on the Incomplete tab of the Journals work area and the General Accounting dashboard ${c('a')}.`]],
  resolution: `<ol><li>At close, clear the Incomplete tab, then deal with Error batches.</li></ol>`,
  why: `Incomplete journals are the easiest close blocker to miss.`,
}));

add(G('What happens if I use suspense posting or other options to post an unbalanced journal entry?'), { id: 'ins-gl-balancing-order', title: 'How GL balances a journal: suspense first, and if it fires nothing else runs', modules: ['gl'], level: 'advanced', topics: ['gl-1b-9'] }, c => ({
  problem: `An intercompany journal posted, but the difference went to suspense instead of intercompany accounts.`,
  flow: [['The order', `<ol><li>Suspense posting, if enabled. If it happens, the other options don't</li><li>Rounding differences from currency conversion</li><li>Intercompany or intracompany balancing by ledger or balancing segment</li><li>Entered currency balancing (multicurrency journals only)</li></ol> ${c('a')}`],
    ['Threshold', `You can set a threshold at which monetary journals are balanced ${c('a')}.`]],
  resolution: `<ol><li>Check suspense first when intercompany lines are missing ${c('a')}.</li></ol>`,
  why: `Suspense posting can hide an intercompany setup gap.`,
}));

add(G('When does a journal become reversible?'), { id: 'ins-gl-reversible', title: 'Which journals can be reversed, manually and automatically', modules: ['gl'], level: 'intermediate', topics: ['gl-1b-10', 'gl-2f-3'] }, c => ({
  problem: `An accrual journal didn't reverse automatically on the 1st.`,
  flow: [['Both ways', `Posted and not yet reversed; reversal period open or future-enterable; not itself a reversal journal ${c('a')}.`],
    ['Manual only', `Encumbrance journals can be reversed manually, not automatically ${c('a')}.`],
    ['Automatic only needs', `The journal category enabled for automatic reversal ${c('a')}.`]],
  resolution: `<ol><li>Check the category's reversal setting and that the next period is open or future-enterable ${c('a')}.</li></ol>`,
  why: `Reversal journals can't be reversed: undo with a new journal ${c('a')}.`,
}));

add(G('How can I prevent edits to journal entries created from journal import?'), { id: 'ins-gl-freeze', title: 'Freeze Journals on a source keeps subledger and GL equal', modules: ['gl'], level: 'intermediate', topics: ['gl-2f-1', 'gl-1b-7'] }, c => ({
  problem: `Someone edited an imported subledger journal in GL, and the reconciliation broke.`,
  flow: [['Yes', `Set Freeze Journals to Yes on the journal source. Journals from it can't be edited, so subledger and GL balances match ${c('a')}.`],
    ['Partial', `Partial - Allow Import Correction Only blocks edits on journal pages but allows them in the import correction spreadsheet ${c('a')}.`]],
  config: `<p>Manage Journal Sources › Freeze Journals ${c('a')}.</p>`,
  resolution: `<ol><li>Freeze subledger sources; correct in the subledger ${c('a')}.</li></ol>`,
  why: `It stops a reconciliation break before it happens.`,
}));

add(G('What happens when multiple journals with the same batch name and different ledgers are uploaded into General Ledger?'), { id: 'ins-gl-batch-per-ledger', title: 'One spreadsheet, three ledgers: import splits it into one batch per ledger', modules: ['gl'], level: 'basic', topics: ['gl-1b-6', 'gl-1b-7'] }, c => ({
  problem: `A Vision Group upload for India, US and Gulf produced three batches with odd numbered names.`,
  flow: [['What import does', `It creates a separate batch for each ledger ${c('a')}.`],
    ['Naming', `From the second ledger on, a number is added after the import process ID. The name also carries source, balance type, group ID and a budgetary control indicator ${c('a')}.`]],
  resolution: `<ol><li>Search by your batch name prefix to find all three ${c('a')}.</li></ol>`,
  why: `It explains the extra digits in batch names.`,
}));
})();
