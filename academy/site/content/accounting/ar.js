// Accounting impact for Receivables topics. Entries from 26D "Receivables Accrual Accounting Entries" and the cited FAQs.
(function () {
const S = FFA.S, O = t => S('faofc', t), acc = FFA.acc, je = FFA.je;
const SRC = { acc: O('Receivables Accrual Accounting Entries'), fxr: O('Guidelines for Applying Receipts and On-Account Credit Memos'), xcr: O('How Cross-Currency Receipts Are Processed'),
  reapp: O('How can I reapply a receipt applied in error?'), cmun: O('Can I unapply a standard credit memo?'), paid: O('How can I credit a transaction that was already paid?') };

acc('ar-1a-1', SRC, c => `<p>The whole credit-to-cash cycle in entries. Receivables is tracked per transaction; the defaults come from AutoAccounting and the receipt class's remittance bank ${c('acc')}.</p>` + je([
  ['Invoice', `DR Receivables, CR Revenue, Tax, Freight ${c('acc')}`], ['Receipt entered', `DR Cash, CR Unapplied Cash ${c('acc')}`],
  ['Receipt applied', `DR Unapplied Cash, CR Receivables ${c('acc')}`], ['Credit memo', `DR Revenue, Tax, Freight, CR Receivables ${c('acc')}`],
  ['Adjustment (write-off)', `DR Write-Off, CR Receivables ${c('acc')}`]]) + `<p>Walk it step by step in the <a href="#flow--ar-invoice-to-cash">Receivables Flow lab</a>.</p>`);

acc('ar-1e-1', SRC, c => je([['Negative adjustment', `DR Write-Off, CR Receivables (Invoice) ${c('acc')}`], ['Positive adjustment', `DR Receivables (Invoice), CR Write-Off ${c('acc')}`],
  ['Receipt with a negative adjustment', `DR Cash, CR Receivables; DR Write-Off, CR Receivables ${c('acc')}`], ['Write off a receipt\'s unapplied amount', `DR Unapplied Cash, CR Write-Off ${c('acc')}`]])
  + `<p>The Write-Off account comes from the receivables activity you select ${c('acc')}.</p>`);

acc('ar-1e-2', SRC, c => je([['Credit memo against an invoice', `DR Revenue, Tax, Freight, CR Receivables (Credit Memo); then DR Receivables (Credit Memo), CR Receivables (Invoice) ${c('acc')}`],
  ['On-account credit', `DR Revenue, Tax, Freight, CR Receivables (On-Account Credit) ${c('acc')}`], ['Applying the on-account credit', `DR Receivables (On-Account Credit), CR Receivables (Invoice) ${c('acc')}`],
  ['Unapplying a standard credit memo', `DR Receivables (Invoice), CR Receivables (Credit Memo); it becomes on-account ${c('acc')}`]])
  + `<p><b>Invoice Accounting Used for Credit Memos</b>: Yes credits the invoice's own accounts; No uses AutoAccounting ${c('acc')}. When unapplying, you choose an accounting date in an open or future-enterable period; with the option set to No you also enter a receivable account ${c('cmun')}. To credit a paid invoice, unapply the receipt first ${c('paid')}.</p>`);

acc('ar-1f-1', SRC, c => je([['Receipt, no remittance, cleared directly', `DR Cash, CR Receivables ${c('acc')}`], ['Receipt needing remittance', `DR Confirmation, CR Receivables ${c('acc')}`],
  ['Standard remittance', `DR Remittance, CR Confirmation ${c('acc')}`], ['Clearing', `DR Cash, DR Bank Charges, CR Remittance ${c('acc')}`], ['Factoring remittance', `DR Factor, CR Confirmation ${c('acc')}`]])
  + `<p>The receipt class's remittance and clearance methods decide which of these rows you get. The accounts come from the remittance bank on the receipt method ${c('acc')}.</p>`);

acc('ar-1f-2', SRC, c => je([['Receipt entered', `DR Cash, CR Unapplied Cash ${c('acc')}`], ['Applied to an invoice', `DR Unapplied Cash, CR Receivables ${c('acc')}`],
  ['On account', `DR Unapplied Cash, CR On-Account ${c('acc')}`], ['With a discount', `DR Earned or Unearned Discount, CR Receivables for the discount part ${c('acc')}`],
  ['Foreign currency at a different rate', `Realized gain or loss recorded at application ${c('fxr')}`]])
  + `<p>Unapplying reverses the application on a reversal accounting date: the original date, or the system date if that period is closed, or the last day of the latest open period ${c('reapp')}.</p>`);

acc('ar-1f-5', SRC, c => je([['Unidentified receipt', `DR Cash, CR Unidentified ${c('acc')}`], ['Chargeback with a receipt', `DR Cash, CR Receivables (Invoice); DR Receivables (Chargeback), CR Chargeback activity; DR Chargeback activity, CR Receivables (Invoice) ${c('acc')}`],
  ['Credit card refund: reapply the receipt', `DR Receivables, CR Unapplied; DR Unapplied, CR Receivables Activity (clearing) ${c('acc')}`], ['Credit card refund: automatic negative miscellaneous receipt', `DR Receivables Activity (clearing), CR Cash ${c('acc')}`]])
  + `<p>The chargeback account is set on the receivables activity ${c('acc')}.</p>`);

acc('ar-1g-1', SRC, c => `<p>Lockbox creates ordinary receipts, so the entries are the standard receipt entries: DR Cash, CR Unapplied Cash when created, then DR Unapplied Cash, CR Receivables when applied ${c('acc')}. A receipt without customer information is unidentified: DR Cash, CR Unidentified ${c('acc')}.</p>`);

acc('ar-1h-3', SRC, c => je([['Receipt unapplied and reapplied to a credit card refund', `DR Receivables, CR Unapplied; DR Unapplied, CR Receivables Activity (clearing) ${c('acc')}`],
  ['Automatic negative miscellaneous receipt', `DR Receivables Activity (clearing), CR Cash ${c('acc')}`]]));

acc('ar-1k-1', SRC, c => je([['In Arrears rule: each period', `DR Unbilled Receivables, CR Revenue ${c('acc')}`], ['In Arrears rule: final period (billing)', `DR Receivables, CR Unbilled Receivables, Tax, Freight ${c('acc')}`],
  ['In Advance rule: invoice', `DR Receivables, CR Unearned Revenue, Tax, Freight ${c('acc')}`], ['In Advance rule: each period', `DR Unearned Revenue, CR Revenue ${c('acc')}`]])
  + `<p>The invoicing rule decides whether the invoice books unearned or unbilled revenue; the revenue scheduling rule spreads recognition over the periods ${c('acc')}.</p>`);

acc('ar-1c-2', SRC, c => `<p>Foreign currency invoices are accounted in ledger currency at the invoice rate. When a receipt is applied at a different rate, Receivables records a realized gain or loss ${c('fxr')}. For cross-currency receipts, the realized gains and losses accounts are set in Receivables system options ${c('xcr')}. See the <a href="#flow--gl-revaluation">revaluation Flow lab</a> for month-end revaluation of the open balance.</p>`);

acc('ar-1d-3', SRC, c => `<p>AutoInvoice credit memos follow the same entries as manual ones: DR Revenue, Tax, Freight, CR Receivables (Credit Memo), offset against the invoice's receivable ${c('acc')}.</p>`);
})();
