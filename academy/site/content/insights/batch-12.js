// Daily insights, batch 12: Payables corrections, payments, third parties and budgetary control. Each paraphrases the cited 26D FAQ page. Append only.
(function () {
const S = FFA.S, P = t => S('fappp', t);
const add = (src, meta, fn) => (FFA.insights = FFA.insights || []).push(Object.assign(FFA.topic({ a: src }, ['a'], fn), meta));

add(P('Can I enter an invoice distribution for every type of invoice transaction?'), { id: 'ins-ap-auto-dists', title: 'Invoice lines whose distributions you can\'t enter by hand', modules: ['ap'], level: 'basic', topics: ['ap-1c-3'] }, c => ({
  problem: `A clerk tries to recode a PO-matched line's distribution and can't.`,
  flow: [['Always generated', `<ul><li>PO or receipt-matched lines</li><li>Prepayment application and unapplication lines</li><li>Manual withholding tax lines</li><li>Tax and withholding lines from Oracle Fusion Tax</li><li>Correction lines</li></ul> ${c('a')}`]],
  resolution: `<ol><li>Fix the source (PO, tax setup) instead ${c('a')}.</li></ol>`,
  why: `It tells you where a coding error really comes from.`,
}));
add(P('Can I complete the assigned task in the Account Coding workflow notification if the sum total of the distribution amount is less than the line amount?'), { id: 'ins-ap-coding-last-user', title: 'Account coding workflow: only the last approver must make distributions add up', modules: ['ap'], level: 'intermediate', topics: ['ap-1d-1', 'ap-1e-1'] }, c => ({
  problem: `A department head coded half an invoice and couldn't complete the task.`,
  flow: [['Not last', `You can complete with distributions below the line total ${c('a')}.`], ['Last user', `You must supply the missing amount, or Reassign, or Return to the initiator ${c('a')}.`]],
  resolution: `<ol><li>Last coder: complete the coding or reassign ${c('a')}.</li></ol>`,
  why: `It explains a task that won't complete for one person only.`,
}));
add(P('When do invoices get automatically initiated for the invoice account coding workflow?'), { id: 'ins-ap-coding-auto', title: 'Account coding starts automatically only after validation puts a distribution variance hold', modules: ['ap'], level: 'advanced', topics: ['ap-1d-1', 'ap-1d-3'] }, c => ({
  problem: `An invoice without distributions never reached the coding workflow.`,
  flow: [['Trigger', `Validated invoices with a distribution variance hold ${c('a')}.`], ['Blocked by', `Line variance, duplicate invoice matching required, invoice cancel holds, among others ${c('a')}.`]],
  resolution: `<ol><li>Validate; clear blocking holds first ${c('a')}.</li></ol>`,
  why: `No validation, no workflow.`,
}));
add(P('How can I report invoices for merged suppliers on the Payables to Ledger Reconciliation report?'), { id: 'ins-ap-merge-recon', title: 'After a supplier merge, set Third-Party Merge Accounting to Replace third party', modules: ['ap', 'sla'], level: 'advanced', topics: ['ap-1h-2', 'ap-1b-3'] }, c => ({
  problem: `The Payables to Ledger reconciliation shows a variance after suppliers were merged.`,
  flow: [['Cause', `Journal lines still attributed to the old supplier ${c('a')}.`], ['Setting', `Manage Subledger Accounting Options › Third-Party Merge Accounting = Replace third party ${c('a')}.`]],
  resolution: `<ol><li>Set it before merging suppliers ${c('a')}.</li></ol>`,
  why: `A merge can break reconciliation without this.`,
}));
add(P('Why does this invoice have a funds hold?'), { id: 'ins-ap-funds-hold', title: 'Funds hold on an invoice: not enough funds, or the budget date isn\'t open', modules: ['ap', 'bc'], level: 'intermediate', topics: ['ap-1d-3', 'bc-1c-2'] }, c => ({
  problem: `Validation put a funds hold on a fully approved invoice.`,
  flow: [['Reasons', `Funds available are below the amount requested, or the budget date isn't in an open budget period ${c('a')}.`]],
  resolution: `<ol><li>Check the budget period first; it's quicker than chasing funds.</li></ol>`,
  why: `Two very different fixes.`,
}));
add(P('How can I release the funds hold on an invoice?'), { id: 'ins-ap-release-funds', title: 'Releasing a funds hold: fix the budget or override, then revalidate', modules: ['ap', 'bc'], level: 'intermediate', topics: ['ap-1d-3', 'bc-1c-2'] }, c => ({
  problem: `A funds hold blocks payment of an urgent invoice.`,
  flow: [['First', `Ask the budget manager to adjust (amount, budget date, account), or override the failure ${c('a')}.`], ['Then', `Optionally check funds, then validate to release ${c('a')}.`]],
  resolution: `<ol><li>Budget fix or override, then validate ${c('a')}.</li></ol>`,
  why: `Holds release on validation, not by hand.`,
}));
add(P("What's the difference between funds checking and funds reservation?"), { id: 'ins-bc-check-vs-reserve', title: 'Check funds vs reserve funds: one only looks, the other consumes', modules: ['ap', 'bc'], level: 'intermediate', topics: ['bc-1c-2'] }, c => ({
  problem: `Funds checked fine on Monday, but validation failed on Tuesday.`,
  flow: [['Checking', `From the invoice actions menu; compares with available funds and shows the result ${c('a')}.`], ['Reservation', `Runs in validation with the other budgetary control checks, and consumes funds ${c('a')}.`]],
  resolution: `<ol><li>Treat a passed check as a preview only.</li></ol>`,
  why: `Someone else can use the funds in between.`,
}));
add(P('What happens when I select the invoice action to check funds?'), { id: 'ins-bc-check-saves', title: 'Check funds also saves your pending invoice changes', modules: ['ap', 'bc'], level: 'basic', topics: ['bc-1c-2'] }, c => ({
  problem: `A clerk ran Check Funds to "test", and the line edits were saved.`,
  flow: [['What it does', `Compares distributions with funds (with tolerances and overrides), saves pending line and distribution changes, consumes nothing and doesn't change available funds ${c('a')}.`]],
  resolution: `<ol><li>Expect your edits to be saved ${c('a')}.</li></ol>`,
  why: `The save is the surprise.`,
}));
add(P('What does it mean when an invoice has a funds status of partially reserved?'), { id: 'ins-bc-partial-reserved', title: 'Reserved-partial: some distributions passed, at least one failed', modules: ['ap', 'bc'], level: 'intermediate', topics: ['bc-1c-2'] }, c => ({
  problem: `An invoice line shows Reserved-partial.`,
  flow: [['Meaning', `Some distributions passed budgetary control and some didn't; it can show at header and line level ${c('a')}.`]],
  resolution: `<ol><li>Find the failed distribution and fix its account or funds ${c('a')}.</li></ol>`,
  why: `Look at distributions, not the header.`,
}));
add(P('What happens to the available funds when I apply a prepayment that requires budgetary control?'), { id: 'ins-bc-prepay-apply', title: 'Applying a prepayment gives funds back to the budget', modules: ['ap', 'bc'], level: 'advanced', topics: ['bc-1d-1', 'ap-1c-8'] }, c => ({
  problem: `Available funds jumped when an advance was applied.`,
  flow: [['Why', `The prepayment consumed budget when validated; applying it to an invoice increases available funds so the amount isn't counted twice ${c('a')}.`]],
  resolution: `<ol><li>Expect the release at application ${c('a')}.</li></ol>`,
  why: `It explains a budget movement that looks wrong at first.`,
}));
add(P('What happens to the available funds when I perform a final match on a purchase order that requires budgetary control?'), { id: 'ins-bc-final-match', title: 'Final match closes the PO and releases the funds not invoiced', modules: ['ap', 'bc'], level: 'intermediate', topics: ['bc-1d-1', 'ap-1c-4'] }, c => ({
  problem: `A ₹10 lakh PO got a final ₹6 lakh invoice; the other ₹4 lakh is still tied up.`,
  flow: [['Final match', `Finally closes the PO and releases funds for quantities not received or invoiced: ₹4 lakh back to available funds in this example ${c('a')}.`]],
  resolution: `<ol><li>Use final match on the last invoice ${c('a')}.</li></ol>`,
  why: `It frees budget left on dead POs.`,
}));
add(P('What happens to the budgetary control obligation on a PO when I match the PO to an invoice?'), { id: 'ins-bc-obligation-move', title: 'PO-matched invoice validation moves funds from obligation to expenditure', modules: ['ap', 'bc'], level: 'advanced', topics: ['bc-1d-1'] }, c => ({
  problem: `Validating a matched invoice didn't change funds available, except for the price variance.`,
  flow: [['Period-end accrual', `Validation moves funds from obligation to expenditure (no net effect); variances are reserved as extra expenditure; the PO funds status becomes Liquidated or Partially Liquidated ${c('a')}.`]],
  resolution: `<ol><li>Only variances reduce available funds ${c('a')}.</li></ol>`,
  why: `It explains why matched invoices rarely fail funds checks.`,
}));
add(P("What's a price correction?"), { id: 'ins-ap-price-corr-type', title: 'Price corrections: increase on a standard invoice, decrease on a credit or debit memo', modules: ['ap'], level: 'intermediate', topics: ['ap-1c-9'] }, c => ({
  problem: `A supplier corrects the unit price on goods already invoiced.`,
  flow: [['Increase', `Standard invoice ${c('a')}.`], ['Decrease', `Credit or debit memo ${c('a')}.`], ['Effect', `Billed quantity on the PO doesn't change ${c('a')}.`]],
  resolution: `<ol><li>Choose the document by the direction of the change ${c('a')}.</li></ol>`,
  why: `The direction decides the document type.`,
}));
add(P("What's a quantity correction?"), { id: 'ins-ap-qty-corr', title: 'Quantity corrections are always credit or debit memos', modules: ['ap'], level: 'intermediate', topics: ['ap-1c-9'] }, c => ({
  problem: `A supplier billed 100 units but shipped 90.`,
  flow: [['Document', `Credit or debit memo ${c('a')}.`], ['Effect', `Unit price unchanged; PO distributions can be allocated ${c('a')}.`]],
  resolution: `<ol><li>Raise a debit memo for 10 units ${c('a')}.</li></ol>`,
  why: `Keeps PO billed quantities right.`,
}));
add(P("What's an amount correction?"), { id: 'ins-ap-amt-corr', title: 'Amount corrections fit unmatched invoices and services POs', modules: ['ap'], level: 'intermediate', topics: ['ap-1c-9'] }, c => ({
  problem: `A consulting invoice matched to a services PO was overbilled.`,
  flow: [['Use for', `Unmatched invoices, or ones matched to a services-based PO or receipt ${c('a')}.`], ['Document', `Negative: credit or debit memo. Positive: standard invoice ${c('a')}.`]],
  resolution: `<ol><li>Services → amount correction; goods → price or quantity correction ${c('a')}.</li></ol>`,
  why: `Matching basis decides the correction type.`,
}));
add(P("What's a self-service invoice?"), { id: 'ins-ap-self-service', title: 'Supplier Portal invoices without a PO arrive as invoice requests needing approval', modules: ['ap'], level: 'basic', topics: ['ap-1c-12', 'ap-1e-1'] }, c => ({
  problem: `Supplier-entered invoices don't show as standard invoices.`,
  flow: [['Matched', `Becomes a standard invoice or credit memo ${c('a')}.`], ['Unmatched', `Becomes an invoice request; after Invoice Approval it becomes a standard invoice or credit memo ${c('a')}.`]],
  resolution: `<ol><li>Look under invoice requests for unmatched portal invoices ${c('a')}.</li></ol>`,
  why: `They wait for approval before Payables sees them.`,
}));
add(P('What happens to invoice validation and other processes when I create an invoice with third-party payment information?'), { id: 'ins-ap-third-party-supplier', title: 'Third-party payments: everything except the payee still uses the invoicing supplier', modules: ['ap'], level: 'intermediate', topics: ['ap-1f-6'] }, c => ({
  problem: `Paying a factoring company: whose 1099 and withholding apply?`,
  flow: [['Still the invoicing supplier', `Validation, accounting, withholding, payment selection, US 1099 reporting ${c('a')}.`]],
  resolution: `<ol><li>Only the payee changes ${c('a')}.</li></ol>`,
  why: `Tax reporting stays with the real supplier.`,
}));
add(P("Why can't I see third-party payment information on an invoice or payment?"), { id: 'ins-ap-third-party-missing', title: 'Third-party payee not showing: the relationship isn\'t valid for the date', modules: ['ap'], level: 'intermediate', topics: ['ap-1f-6', 'ap-1b-1'] }, c => ({
  problem: `An invoice should pay a factor but shows the supplier as payee.`,
  flow: [['Invoice', `No relationship for the invoice date; or no default relationship and Allow remit-to supplier override isn't enabled ${c('a')}.`], ['Payment', `No relationship for the payment date ${c('a')}.`]],
  resolution: `<ol><li>Check the relationship dates on the supplier site ${c('a')}.</li></ol>`,
  why: `Dates decide whether it applies.`,
}));
add(P('What happens to payment numbering if I reprint a range of numbered payment documents?'), { id: 'ins-ap-reprint-range', title: 'Reprinting a range of cheques voids the originals and renumbers', modules: ['ap'], level: 'intermediate', topics: ['ap-1f-5'] }, c => ({
  problem: `The printer jammed on cheques 1050–1055.`,
  flow: [['Range reprint', `Originals are marked void; new numbers are assigned from the number you give. A single document works with the same From and To ${c('a')}.`]],
  resolution: `<ol><li>Reprint the spoiled range ${c('a')}.</li></ol>`,
  why: `Keeps the cheque register matching the paper.`,
}));
add(P('What happens to payment numbering if I reprint the complete payment file of numbered payment documents?'), { id: 'ins-ap-reprint-file', title: 'Never reprint a whole cheque file after some printed', modules: ['ap'], level: 'intermediate', topics: ['ap-1f-5'] }, c => ({
  problem: `Half the cheques printed, then the run failed. Should you reprint the file?`,
  flow: [['Whole file', `Keeps original numbering; only safe if nothing printed ${c('a')}.`], ['After partial print', `Numbering would be wrong; reprint the remaining documents as a range ${c('a')}.`]],
  resolution: `<ol><li>Reprint the unprinted range ${c('a')}.</li></ol>`,
  why: `Wrong numbers break positive pay and the register.`,
}));
add(P("What's a confirmed printed payment?"), { id: 'ins-ap-confirmed-print', title: 'Once printing is confirmed, the payment file can\'t be terminated', modules: ['ap'], level: 'intermediate', topics: ['ap-1f-5', 'ap-1f-10'] }, c => ({
  problem: `A cheque in a confirmed file is wrong.`,
  flow: [['Rule', `After Record Print Status confirms payments, Payables is notified and the file can't be terminated ${c('a')}.`]],
  resolution: `<ol><li>Void the faulty payments instead ${c('a')}.</li></ol>`,
  why: `Confirm only after checking the printout.`,
}));
add(P('When do I manually confirm electronic payment files?'), { id: 'ins-ap-manual-confirm', title: 'Manually confirm an electronic payment file when the bank, not Oracle, decides completion', modules: ['ap'], level: 'advanced', topics: ['ap-1f-4'] }, c => ({
  problem: `An electronic payment file sits Formatted until someone acts.`,
  flow: [['When', `Electronic processing type profile, Allow Manual Setting of Payment Completion selected, and file status such as Formatted ${c('a')}.`]],
  resolution: `<ol><li>Confirm after the bank says the file was processed ${c('a')}.</li></ol>`,
  why: `Until confirmed, the invoices don't show as paid.`,
}));
add(P("What's a stop payment request?"), { id: 'ins-ap-stop-payment', title: 'A stop payment request records dates; it doesn\'t void anything', modules: ['ap'], level: 'basic', topics: ['ap-1f-10'] }, c => ({
  problem: `A supplier says the cheque never arrived.`,
  flow: [['What it does', `Records when a stop was placed with, or released from, the bank ${c('a')}.`]],
  resolution: `<ol><li>Ask the bank to stop it, record the request, then void and reissue once confirmed. ⚠ Unverified — field knowledge.</li></ol>`,
  why: `The stop request alone doesn't free the invoice for repayment.`,
}));
add(P("What's the difference between perpetual accrual and period end accrual accounting?"), { id: 'ins-ap-accrual-timing', title: 'Perpetual vs period-end accrual: inventory always accrues on receipt', modules: ['ap'], level: 'advanced', topics: ['ap-1g-1', 'ap-1c-4'] }, c => ({
  problem: `Expense receipts have no accrual journal, but inventory receipts do.`,
  flow: [['Perpetual', `Receipt debits receipt inventory and credits uninvoiced receipts; delivery clears receipt inventory to the material account ${c('a')}.`], ['Period end', `No accounting at receipt or delivery ${c('a')}.`], ['Limit', `Period-end accrual is for expense items only ${c('a')}.`]],
  resolution: `<ol><li>Run the period-end accrual for expense items each month. ⚠ Unverified — field knowledge.</li></ol>`,
  why: `It explains receipts with no journals.`,
}));
add(P('Where does the invoice number for an automatic withholding tax invoice come from?'), { id: 'ins-ap-wht-invoice-number', title: 'How to read an automatic withholding tax invoice number', modules: ['ap', 'tx'], level: 'intermediate', topics: ['ap-1c-6', 'tx-1e-3'] }, c => ({
  problem: `Tax authority invoices have long, odd numbers.`,
  flow: [['Format', `"Withholding Tax" – supplier invoice internal ID – line number – count of withholding invoices for the line ${c('a')}.`]],
  resolution: `<ol><li>Use the internal ID to trace the source invoice ${c('a')}.</li></ol>`,
  why: `It links TDS invoices back to the supplier invoice.`,
}));
add(P('Why do I get a permissions error when I click on a payment number link from the Manage Invoices page?'), { id: 'ins-ap-cross-bu-link', title: 'Permission error on a payment link: it was paid by another business unit', modules: ['ap'], level: 'basic', topics: ['ap-1a-4', 'ap-1f-7'] }, c => ({
  problem: `Clicking the payment number on an invoice gives a permissions error.`,
  flow: [['Cause', `The payment's business unit differs from the invoice's, and you can't access it; the Payments tab still shows general details ${c('a')}.`]],
  resolution: `<ol><li>Ask the paying business unit, or get access ${c('a')}.</li></ol>`,
  why: `Common with centralized payments.`,
}));
})();
