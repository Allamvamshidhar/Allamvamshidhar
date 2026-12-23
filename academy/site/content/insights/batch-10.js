// Daily insights, batch 10: Receivables receipts, reconciliation, credit, Collections and Cash Management. Each paraphrases the cited 26D FAQ page. Append only.
(function () {
const S = FFA.S, O = t => S('faofc', t);
const add = (src, meta, fn) => (FFA.insights = FFA.insights || []).push(Object.assign(FFA.topic({ a: src }, ['a'], fn), meta));

add(O('Can I manually enter an automatic receipt?'), { id: 'ins-ar-manual-auto-receipt', title: 'A customer sent a cheque instead of the direct debit: enter it under an automatic receipt method', modules: ['ar'], level: 'intermediate', topics: ['ar-1h-1'] }, c => ({
  problem: `An invoice set for automatic receipt was paid by a manual document.`,
  flow: [['How', `Enter a standard receipt with a receipt method whose receipt class has creation method Automatic ${c('a')}.`], ['Then', `It behaves like any automatic receipt; remitting it transfers the funds from the customer's account ${c('a')}.`]],
  resolution: `<ol><li>Pick an automatic-class receipt method when you enter it ${c('a')}.</li></ol>`,
  why: `It keeps remittance and clearing consistent.`,
}));
add(O("Why can't I find a transaction in the automatic receipt batch?"), { id: 'ins-ar-auto-batch-missing', title: 'Missing from the automatic receipt batch: no payment details or the wrong receipt method', modules: ['ar'], level: 'intermediate', topics: ['ar-1h-1'] }, c => ({
  problem: `A direct-debit customer's invoice wasn't picked up.`,
  flow: [['Eligible only if', `Complete, with customer payment details, and a receipt method whose class has creation method Automatic. Applies to imported and manual transactions ${c('a')}.`]],
  resolution: `<ol><li>Add the payment details and the right receipt method, then run the batch again ${c('a')}.</li></ol>`,
  why: `Usually it's a setup gap on the invoice, not a batch error.`,
}));
add(O("Why can't I add receipts to a remittance batch?"), { id: 'ins-ar-remit-batch', title: 'Receipts left out of a remittance batch: not fully applied, or the class doesn\'t remit', modules: ['ar'], level: 'intermediate', topics: ['ar-1h-2'] }, c => ({
  problem: `Some receipts never appear when creating a remittance batch.`,
  flow: [['Automatic receipts', `Must be fully applied first ${c('a')}.`], ['Receipt class', `Its remittance method must be Standard, Factoring, or Standard and Factoring ${c('a')}.`]],
  resolution: `<ol><li>Apply them fully, or check the receipt class ${c('a')}.</li></ol>`,
  why: `Unremitted receipts never clear the bank.`,
}));
add(O('When is a receipt at risk?'), { id: 'ins-ar-receipt-risk', title: 'Receipts at risk count in the customer balance unless you exclude them', modules: ['ar'], level: 'advanced', topics: ['ar-1h-2', 'ar-1m-3'] }, c => ({
  problem: `A customer's open balance looks too low because recent receipts haven't cleared.`,
  flow: [['At risk', `Standard remittance: confirmed but not cleared. Factored: not yet risk-eliminated ${c('a')}.`], ['Default', `Included in the customer's open balance ${c('a')}.`]],
  config: `<p>Review Customer Account Details › Activities › Exclude receipts at risk ${c('a')}.</p>`,
  resolution: `<ol><li>Exclude receipts at risk when judging credit exposure ${c('a')}.</li></ol>`,
  why: `A bounced cheque would put the amount back.`,
}));
add(O('Can I process receipts from multiple business units in one lockbox transmission?'), { id: 'ins-ar-lockbox-one-bu', title: 'One lockbox run, one business unit, one remittance bank', modules: ['ar'], level: 'advanced', topics: ['ar-1g-1'] }, c => ({
  problem: `A shared-service centre receives one bank file covering Vision India and Vision Gulf.`,
  flow: [['Rule', `Process Receipts Through Lockbox runs for one business unit; its import ID isn't available to other business units afterwards ${c('a')}.`], ['File', `One transmission can hold several lockboxes, but all with the same bank origination number ${c('a')}.`]],
  resolution: `<ol><li>Ask the bank for separate files per business unit.</li></ol>`,
  why: `It shapes the bank file design before go-live.`,
}));
add(O('How are transaction line amounts reduced?'), { id: 'ins-ar-app-rule-set', title: 'Which part of an invoice a receipt pays: the application rule set decides', modules: ['ar'], level: 'intermediate', topics: ['ar-1f-3'] }, c => ({
  problem: `A part payment paid the line in full but left tax open.`,
  flow: [['Where the rule comes from', `The transaction type's application rule set, else the one in system options ${c('a')}.`], ['Line First - Tax After', `Line first, then tax, freight, late charges ${c('a')}.`], ['Line and Tax Prorate', `Line and tax proportionally, then freight, then late charges ${c('a')}.`]],
  resolution: `<ol><li>Use prorate where tax must be paid in step with the line ${c('a')}.</li></ol>`,
  why: `It changes which tax is paid on part payments.`,
}));
add(O('How are accounts reconciled to general ledger?'), { id: 'ins-ar-recon-scope', title: 'The Receivables-to-GL reconciliation report: accrual basis, primary ledger only', modules: ['ar'], level: 'intermediate', topics: ['ar-1m-1'] }, c => ({
  problem: `Someone ran the reconciliation for a secondary ledger and got nothing useful.`,
  flow: [['Scope', `Accrual-basis receivables, primary ledgers only ${c('a')}.`], ['What it covers', `Invoices, debit memos, credit memos, on-account credits, chargebacks and other receivable-affecting types ${c('a')}.`]],
  resolution: `<ol><li>Reconcile secondary and cash-basis ledgers another way. ⚠ Unverified — field knowledge: account analysis reports are the usual route.</li></ol>`,
  why: `Knowing the limits saves a wasted run.`,
}));
add(O('What happens to accounting periods during reconciliation?'), { id: 'ins-ar-recon-period', title: 'Set the period to Close Pending before preparing the reconciliation', modules: ['ar'], level: 'intermediate', topics: ['ar-1m-1'] }, c => ({
  problem: `The reconciliation summary and its drill-down disagree.`,
  flow: [['Why', `Activity was added to the period after the extract ran ${c('a')}.`], ['Fix', `Set the period to Closed or Close Pending before Prepare Receivables to General Ledger Reconciliation, and keep the next period open ${c('a')}.`], ['Close Pending vs Closed', `Close Pending doesn't check unposted items and still allows entries for existing period activity; Closed needs unposted items cleared ${c('a')}.`]],
  resolution: `<ol><li>Close Pending, extract, review; reopen if adjustments are needed ${c('a')}.</li></ol>`,
  why: `It turns a moving target into a stable one.`,
}));
add(O("What's a variance amount?"), { id: 'ins-ar-recon-variance', title: 'A variance line in the reconciliation report means data corruption, not timing', modules: ['ar'], level: 'advanced', topics: ['ar-1m-1'] }, c => ({
  problem: `The reconciliation report shows a variance amount.`,
  flow: [['Two kinds', `Receivables variance: corruption in Receivables tables. Accounting variance: corruption in Subledger Accounting or GL ${c('a')}.`], ['Where', `Variances appear only on that line ${c('a')}.`]],
  resolution: `<ol><li>Run the Accounting variance report and raise it with Oracle Support. ⚠ Unverified — field knowledge.</li></ol>`,
  why: `It isn't something a user posted; don't try to journal it away.`,
}));
add(O("What's the total open receivables amount?"), { id: 'ins-ar-open-receivables', title: 'Total open receivables is due minus pending application', modules: ['ar'], level: 'basic', topics: ['ar-1m-3'] }, c => ({
  problem: `The customer page total differs from the aging total.`,
  flow: [['Formula', `Total transaction due amount less pending application amount, per entered currency ${c('a')}.`]],
  resolution: `<ol><li>Compare by currency and allow for unapplied cash ${c('a')}.</li></ol>`,
  why: `Unapplied receipts are netted here but not on an invoice aging.`,
}));
add(O('How many statements will a customer receive?'), { id: 'ins-ar-statement-site', title: 'One statement or one per site: the statement site decides', modules: ['ar'], level: 'basic', topics: ['ar-1i-5'] }, c => ({
  problem: `A customer with five bill-to sites gets five statements.`,
  flow: [['With a statement site', `One consolidated statement to that site ${c('a')}.`], ['Without', `One per bill-to site that has Send statement on, a statement cycle, and a balance above the minimum ${c('a')}.`]],
  resolution: `<ol><li>Define a statement site for consolidation ${c('a')}.</li></ol>`,
  why: `Customers dislike five statements a month.`,
}));
add(O("What's the difference between a statement and a balance forward bill?"), { id: 'ins-ar-statement-vs-bfb', title: 'Statement vs balance forward bill: one informs, the other asks for payment', modules: ['ar'], level: 'basic', topics: ['ar-1i-3', 'ar-1i-5'] }, c => ({
  problem: `A customer wants one document to pay from each month.`,
  flow: [['Statement', `A record of transactions, receipts and adjustments for a period ${c('a')}.`], ['Balance forward bill', `One bill for payment that consolidates open debit items for a period ${c('a')}.`]],
  resolution: `<ol><li>For one document to pay against, use balance forward billing ${c('a')}.</li></ol>`,
  why: `Customers pay against bills, not statements.`,
}));
add(O("Why didn't late charges appear on transactions?"), { id: 'ins-ar-late-charges', title: 'No late charges: zero balance or no interest charge for the currency', modules: ['ar'], level: 'intermediate', topics: ['ar-1i-4'] }, c => ({
  problem: `Create Late Charges ran, but an overdue invoice got nothing.`,
  flow: [['Balance', `Only customers with a positive open balance are charged. Unapplied advance payments that bring the balance to zero or below stop late charges ${c('a')}.`], ['Currency', `Each currency needs an interest charge on the customer profile ${c('a')}.`]],
  resolution: `<ol><li>Apply advance payments, and add interest charges for every currency ${c('a')}.</li></ol>`,
  why: `Unapplied cash quietly switches off late charges.`,
}));
add(O('When does a customer exceed the credit limit?'), { id: 'ins-ar-credit-limit', title: 'Available credit = limit − open authorizations − open receivables', modules: ['ar'], level: 'intermediate', topics: ['ar-1l-1', 'ar-1l-2'] }, c => ({
  problem: `A customer with ₹10 lakh limit and ₹6 lakh open invoices was blocked on a ₹3 lakh order.`,
  flow: [['Formula', `Total defined credit limit − open credit authorizations − open receivables = available credit ${c('a')}.`], ['Scope', `Includes the parent and any child entities ${c('a')}.`], ['Trigger', `At or above the limit after conversion to the credit currency, a credit review starts ${c('a')}.`]],
  resolution: `<ol><li>Check open authorizations from other orders ${c('a')}.</li></ol>`,
  why: `Pending orders count too.`,
}));
add(O("What's the difference between closing, withdrawing and rejecting a case folder?"), { id: 'ins-ar-case-folder-actions', title: 'Credit case folders: close is final, withdraw lets you edit, reject disagrees', modules: ['ar'], level: 'intermediate', topics: ['ar-1l-1'] }, c => ({
  problem: `A credit analyst closed a case folder by mistake.`,
  flow: [['Close', `Review no longer needed. Closed folders can't be reopened; create a new one ${c('a')}.`], ['Withdraw', `Pull back a folder pending approval to update it, then resubmit ${c('a')}.`], ['Reject', `Disagree with the recommendations; needs permission, often a credit manager ${c('a')}.`]],
  resolution: `<ol><li>To change a pending folder, withdraw it rather than close it ${c('a')}.</li></ol>`,
  why: `Closing can't be undone.`,
}));
add(O('When do I cancel a bill receivable?'), { id: 'ins-ar-br-cancel', title: 'Cancelling a bill receivable: no accounting before remittance status, reversals after', modules: ['ar'], level: 'advanced', topics: ['ar-1j-2', 'ar-1j-3'] }, c => ({
  problem: `A bill receivable was created in error.`,
  flow: [['Pending Acceptance', `Cancel releases the transactions with no accounting impact ${c('a')}.`], ['Pending Remittance or Unpaid', `Cancel unassigns the transactions and creates reversing entries ${c('a')}.`]],
  resolution: `<ol><li>Use Mark as Canceled; the debt returns to the original transactions ${c('a')}.</li></ol>`,
  why: `Whether reversing entries appear depends on the bill's status.`,
}));
add(O("What's the difference between holding and protesting a bill receivable?"), { id: 'ins-ar-br-hold-protest', title: 'Hold vs protest on a bill receivable', modules: ['ar'], level: 'advanced', topics: ['ar-1j-3'] }, c => ({
  problem: `A drawee disputes the maturity date on an unpaid bill.`,
  flow: [['Hold', `Excludes the bill from remittance while you investigate; Pending Remittance or Unpaid bills only ${c('a')}.`], ['Protest', `Marks an Unpaid bill as disputed by the drawee; no accounting impact. Once resolved, mark Unpaid again or apply a receipt ${c('a')}.`]],
  resolution: `<ol><li>Drawee disagrees → protest. Internal check → hold ${c('a')}.</li></ol>`,
  why: `Neither one posts anything.`,
}));
add(O('When does the accounting for bank transfers take place?'), { id: 'ins-cm-transfer-accounting', title: 'Bank transfers are accounted only after they\'re reconciled', modules: ['cm'], level: 'intermediate', topics: ['cm-1e-1', 'cm-1c-3'] }, c => ({
  problem: `A bank transfer between Vision US accounts has no journal.`,
  flow: [['What it creates', `Two external transactions: an outflow for the From account and an inflow for the To account ${c('a')}.`], ['When accounted', `When Create Accounting runs from Cash Management. External transactions should be reconciled to be accounted ${c('a')}.`], ['FX', `Gains or losses are handled by Subledger Accounting ${c('a')}.`]],
  resolution: `<ol><li>Reconcile both sides, then run Create Accounting ${c('a')}.</li></ol>`,
  why: `An unreconciled transfer stays out of the GL.`,
}));
add(O('Why are system transactions available but the bank accounts aren\'t displayed on the Cash Balances work area or the Cash Position page?'), { id: 'ins-cm-prior-day-balance', title: 'Bank accounts missing from Cash Balances: load a prior-day statement with a closing balance', modules: ['cm'], level: 'intermediate', topics: ['cm-1f-1', 'cm-1f-3'] }, c => ({
  problem: `Cash Position shows transactions but no bank accounts.`,
  flow: [['Why', `Cash position needs an official prior-day closing balance ${c('a')}.`]],
  resolution: `<ol><li>Create or import a prior-day statement with a reported closing balance ${c('a')}.</li></ol>`,
  why: `No opening balance means no cash position.`,
}));
add(O('Why does the Cash Position Data Extraction program show error messages for missing conversion rates in the log file?'), { id: 'ins-cm-cube-rates', title: 'Cash position cube drops transactions when any of four currency rates is missing', modules: ['cm'], level: 'advanced', topics: ['cm-1f-1'] }, c => ({
  problem: `Cash position totals are short after the extraction run.`,
  flow: [['Four currencies', `Transaction, ledger, bank account and reporting ${c('a')}.`], ['Failure', `If a needed rate is missing, the transaction isn't transferred to the cube ${c('a')}.`]],
  resolution: `<ol><li>Add the missing rates and rerun the extraction ${c('a')}.</li></ol>`,
  why: `The log, not the screen, tells you what was dropped.`,
}));
add(O('Why did my Dunning Process end in Error?'), { id: 'ins-co-dunning-error', title: 'Dunning ended in error: BI Publisher, customer profile data, then the setup report', modules: ['co'], level: 'basic', topics: ['co-1a-4'] }, c => ({
  problem: `The dunning run failed overnight.`,
  flow: [['Check', `<ol><li>BI Publisher server setup</li><li>Customer details on the Profile tab</li><li>Validate Dunning Setup Report</li></ol> ${c('a')}`]],
  resolution: `<ol><li>Fix, then rerun dunning ${c('a')}.</li></ol>`,
  why: `Three checks cover most failures.`,
}));
add(O('Why did my collections dashboard fail to display delinquent customers?'), { id: 'ins-co-dashboard-empty', title: 'Empty collections dashboard: collector setup, assignment, then refresh summary data', modules: ['co'], level: 'basic', topics: ['co-1a-1'] }, c => ({
  problem: `A new collector sees no delinquent customers.`,
  flow: [['Check', `<ol><li>Hired as an employee and set up as a collector</li><li>Assigned as collector on the customer's Profile tab</li><li>Run Update Collections Summary Data</li></ol> ${c('a')}`]],
  resolution: `<ol><li>Work through the three in order ${c('a')}.</li></ol>`,
  why: `It's almost always assignment, not data.`,
}));
})();
