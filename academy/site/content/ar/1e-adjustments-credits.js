// Section 1E (Adjustments and credit memos): ar-1e-1 to ar-1e-4.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const U = t => S('faofc', t), I = t => S('fairp', t);
const SRC = {
  adjc: U('How Adjustments to Transactions Are Calculated'),
  adja: U('Automatic Adjustments to Receivables Transactions'),
  adjm: U('How You Manage Adjustments to Receivables Transactions'),
  paid: U('How can I credit a transaction that was already paid?'),
  part: U('How can I credit only part of the balance due on a transaction?'),
  tax: U('How can I credit tax amounts?'),
  rebill: U('How do I credit and rebill a transaction?'),
  unapp: U('Can I unapply a standard credit memo?'),
  scred: U('How You Update Sales Credits on Credit Memo Lines'),
  aldt: I('Approval Limits Document Types'),
  alus: I('How can I manage the users that have approval limits?'),
  cmap: U("What's the credit memo request approval process?"),
  cmgrp: I('How You Define Approval Groups for the Credit Memo Workflow'),
  cmman: I('Configure Manual Review of Credit Memo Requests'),
  cmnot: U('Manual Credit Memo Request Workflow Notifications'),
  cmunap: U('Unapply Receipts During Credit Memo Request Approval'),
  cmmanual: U('When do I enter a credit memo manually?'),
  cmdate: U('What accounting date is assigned to the credit memo?'),
  rrr: U('Revenue Reversal Rules on Credit Memos'),
  stm: U('Split Term Methods on Credit Memos'),
  cmdist: U('How Credit Memo Distributions Are Calculated'),
  adv: U('Credit Memo Accounting Against the In Advance Invoicing Rule'),
  arr: U('Credit Memo Accounting Against the In Arrears Invoicing Rule'),
  inst: U('Examples of Accounting for Credit Memos with Installments'),
};

FFA.topics['ar-1e-1'] = T(['adjc', 'adja', 'adjm', 'aldt'], c => ({
  learn: `<ul><li>Adjustment types and what drives the account.</li><li>Approval limits and the adjustment statuses.</li><li>Create Automatic Billing Adjustments.</li></ul>`,
  usecases: `<ul><li>Writing off a small leftover balance after a receipt.</li><li>Clearing hundreds of tiny balances at month end.</li></ul>`,
  concept: `<p>An adjustment raises or lowers the balance of an invoice, debit memo or chargeback${c('adjc')}. The <b>Receivables activity</b> decides the account${c('adjc')}.</p>
    <table><tr><th>Adjustment type</th><th>Applies to${c('adjc')}</th></tr>
    <tr><td>Invoice</td><td>The whole invoice or installment; must close it (unless overapplication allowed)</td></tr>
    <tr><td>Line</td><td>Prorated over lines (and tax if included)</td></tr>
    <tr><td>Charges</td><td>Late and penalty charges (and tax if included)</td></tr>
    <tr><td>Tax</td><td>Tax amount</td></tr><tr><td>Freight</td><td>Freight amount</td></tr></table>`,
  process: `<ol><li>Create the adjustment. Within your Adjustment approval limit for that currency → Approved. Outside it → Pending Approval${c('adjc')}${c('aldt')}.</li>
    <li>An approver approves, rejects, requests information, or edits it on Approve Adjustments or in the Billing work area${c('adjm')}.</li>
    <li>For bulk clean-up run Create Automatic Billing Adjustments, in preview first. Within limits → approved; outside → Pending Approval${c('adja')}.</li></ol>`,
  flow: [['Pending Approval', 'Approve, reject or request information.'], ['More Research', 'All fields editable; resubmit to return to Pending Approval.'], ['Approved / Rejected', 'Only these can post.']],
  config: `<table><tr><th>Profile option</th><th>Effect${c('adjc')}</th></tr>
    <tr><td>Override Adjustment Activity Account Allowed</td><td>Yes lets you change the activity's account</td></tr>
    <tr><td>Adjustment Reason Required</td><td>Yes makes a reason mandatory</td></tr>
    <tr><td>Invoices with Unconfirmed Receipts</td><td>Adjust or Adjust and Credit lets you adjust invoices selected for automatic receipts</td></tr></table>`,
  example: `<p>After a lockbox receipt, a Vision US invoice has USD 2 open. The specialist creates an Invoice-type adjustment with a small-balance write-off activity, within their USD limit, so it's approved at once${c('adjc')}.</p>`,
  gotchas: `<ul><li>To reverse an approved adjustment, create one with the opposite sign${c('adjm')}.</li>
    <li>Rejected adjustments can't be changed; create a new one${c('adjm')}.</li>
    <li>You can't approve a pending adjustment already posted, or one on an invoice selected for automatic receipts when Invoices with Unconfirmed Receipts is Credit or None${c('adjm')}.</li>
    <li>If the type doesn't allow overapplication, an adjustment can't flip the balance's sign${c('adjc')}.</li></ul>`,
  takeaways: `<ul><li>Activity = account; approval limit = status.</li><li>More Research is the only fully editable status.</li></ul>`,
}));

FFA.topics['ar-1e-2'] = T(['part', 'tax', 'paid', 'rebill', 'unapp', 'scred'], c => ({
  learn: `<ul><li>Full, partial and tax-only credits.</li><li>Crediting a paid invoice.</li><li>Credit and rebill.</li></ul>`,
  usecases: `<ul><li>A customer was overcharged on price.</li><li>A tax rate was wrong but the goods amount was right.</li></ul>`,
  process: `<ol><li>From Review Transaction, Actions → Credit Transaction${c('rebill')}.</li>
    <li>In Transaction Amounts enter an amount or percentage for line, tax or freight; it's prorated across lines and based on the original balance${c('part')}.</li>
    <li>Or credit individual lines${c('part')}.</li>
    <li>Review sales credits; on-account credit memos give all credit to the primary salesperson${c('scred')}.</li></ol>`,
  concept: `<p><b>Tax</b>: with Automatically derive tax from lines, the line credit also credits tax (a draft until save). For tax only, leave the option off, line blank, and enter the tax amount${c('tax')}.</p>
    <p><b>Paid invoice</b>: unapply the receipt on Manage Receipt, then credit; put the freed receipt on account or refund it${c('paid')}.</p>
    <p><b>Credit and rebill</b> (Complete transactions only): Credit Transaction or Submit a Dispute, then Actions → Duplicate, and link the new invoice with Rebill Source Transaction${c('rebill')}.</p>`,
  example: `<p>Vision India billed INR 1,18,000 including 18% GST, but the price should have been 10% lower. The specialist credits 10% of the line with Automatically derive tax from lines on, so tax is credited too${c('tax')}${c('part')}.</p>`,
  gotchas: `<ul><li>You can unapply a standard credit memo to make it on-account; enter an accounting date in an open or future period. If Use Invoice Accounting For Credit Memos is No, enter a receivable account${c('unapp')}.</li>
    <li>If revenue was adjusted on Manage Revenue Adjustments, adjust sales credits there, not on the credit lines${c('scred')}.</li>
    <li>Changing the primary salesperson can rerun AutoAccounting; posted entries are offset, not changed${c('scred')}.</li></ul>`,
  takeaways: `<ul><li>Partial credits prorate.</li><li>Tax-only: turn off derive tax.</li><li>Paid invoice: unapply first.</li></ul>`,
}));

FFA.topics['ar-1e-3'] = T(['aldt', 'alus', 'cmap', 'cmgrp', 'cmman', 'cmnot', 'cmunap', 'cmmanual', 'cmdate'], c => ({
  learn: `<ul><li>The three approval limit document types.</li><li>How disputes become credit memos through the workflow.</li><li>Manual review and receipt unapplication.</li></ul>`,
  usecases: `<ul><li>A customer disputes part of an invoice through collections.</li><li>Billing manager must approve credits above a threshold.</li></ul>`,
  concept: `<table><tr><th>Document type</th><th>Used when${c('aldt')}</th></tr>
    <tr><td>Adjustment</td><td>Creating or approving adjustments</td></tr>
    <tr><td>Receipt Write-off</td><td>Writing off unapplied amounts or underpayments; can't exceed the system option write-off limits</td></tr>
    <tr><td>Credit Memo Refund</td><td>Refunding an on-account credit memo</td></tr></table>
    <p>A limit is per user, document type and currency; one user can have several ranges${c('alus')}.</p>
    <p>Credit memo requests go through Approval Management Extensions with approval groups in the BPM Worklist${c('cmap')}.</p>`,
  process: `<ol><li>Create approval groups Collection_Manager_Approval_Group and Billing_Manager_Approval_Group and add users; the Billing Manager user goes in the billing group${c('cmgrp')}.</li>
    <li>Optional manual review: set task FinArTrxnsCreditMemosAutomaticManual to Manual, then enable notifications with FinArTrxnsCreditMemosCreationPostProcessing and routing rules${c('cmman')}.</li>
    <li>Approvers use the notification and the Review Credit Memo Request page (rebill number, rebill group, internal comments)${c('cmnot')}.</li>
    <li>When approved, the Credit Memo Creation process creates the credit memo dated the last day of the earliest open period${c('cmdate')}.</li></ol>`,
  config: `<p><b>Unapply receipts during approval</b>: when the approved amount exceeds the open balance, the process unapplies receipts, applies the credit memo, reapplies receipts and puts the rest on account. Setup: a Manual credit memo source with Receipt Handling for Credits = On account, set as the invoice source's Credit Transaction Source, and a Standard Transaction Type with Natural Application Only${c('cmunap')}.</p>`,
  example: `<p>A Vision US customer disputes USD 4,000 on a USD 10,000 invoice already paid down to USD 1,000. After approval the workflow unapplies USD 3,000 of receipts, applies the credit memo, and leaves USD 3,000 on account${c('cmunap')}.</p>`,
  gotchas: `<ul><li>If Credit Memo Creation fails (missing setup, not enough balance), enter the credit memo manually and put its number in the notification${c('cmmanual')}.</li>
    <li>If approval fails, check that the approval group is active, its members, and the rules in the worklist${c('cmap')}.</li>
    <li>Receipt unapplication doesn't reverse adjustments or other credits; if the balance would still go negative, approval ends in error${c('cmunap')}.</li>
    <li>Credit memo dating: a dispute approved 3 January with December open is dated 31 December${c('cmdate')}.</li></ul>`,
  security: `<p>Review Credit Memo Request privileges: IEX_REVIEW_CREDIT_REQUEST_PRIV, IEX_UPDATE_DISPUTE_TYPE_PRIV, IEX_UPDATE_REBILL_DETAILS_PRIV${c('cmman')}.</p>`,
  takeaways: `<ul><li>Three approval limit types: Adjustment, Receipt Write-off, Credit Memo Refund.</li><li>Two approval groups must be created by you.</li><li>Credit memo dated in the earliest open period.</li></ul>`,
}));

FFA.topics['ar-1e-4'] = T(['cmdist', 'rrr', 'stm', 'adv', 'arr', 'inst'], c => ({
  learn: `<ul><li>How credit memo distributions are defaulted.</li><li>Revenue reversal rules and split term methods.</li></ul>`,
  usecases: `<ul><li>Crediting part of a 12-month subscription invoice.</li><li>Crediting an invoice paid in three installments.</li></ul>`,
  concept: `<p><b>Distributions</b>${c('cmdist')}:</p>
    <ul><li>On-account: AutoAccounting (one line per salesperson if it uses salesperson).</li>
    <li>Against an invoice, profile option Invoice Accounting Used for Credit Memos = No: AutoAccounting.</li>
    <li>= Yes, no rules: (credit line ÷ invoice line) × invoice distribution.</li>
    <li>= Yes, with rules: per the revenue reversal rule; run Revenue Recognition first.</li></ul>`,
  config: `<table><tr><th>Revenue reversal rule</th><th>Effect${c('rrr')}</th></tr>
    <tr><td>LIFO</td><td>Reverses from the latest period backward</td></tr>
    <tr><td>Prorate</td><td>Equal percentage of every account assignment</td></tr>
    <tr><td>Unit</td><td>Credits units: enter last period to credit, quantity and adjusted unit price</td></tr></table>
    <table><tr><th>Split term method</th><th>Effect${c('stm')}</th></tr>
    <tr><td>FIFO</td><td>From the first installment</td></tr><tr><td>LIFO</td><td>From the last installment</td></tr>
    <tr><td>Prorate</td><td>Credit × installment remaining ÷ total remaining</td></tr></table>`,
  accounting: `<p>Oracle's worked example: a 100 invoice over 5 periods (20, 20, 10, 30, 20). A 65 credit with Prorate reverses 65% of each period's entries; with LIFO it reverses the latest periods first until 65 is used${c('adv')}. Unit uses net unit price = (period amount − earlier credits in the period) ÷ original quantity${c('adv')}${c('arr')}. For In Arrears invoices, closed periods carry no entries to reverse${c('arr')}.</p>`,
  example: `<p>Vision Gulf invoiced AED 3,000 in three installments, one paid. A AED 600 Prorate credit splits across the two open installments in proportion to their remaining amounts${c('stm')}${c('inst')}.</p>`,
  gotchas: `<ul><li>Unit credit quantity can't exceed the line quantity${c('rrr')}.</li>
    <li>Revenue reversal rule is required when the credited transaction has rules; split term method when it has installments${c('rrr')}${c('stm')}.</li></ul>`,
  takeaways: `<ul><li>Profile option decides whether credits copy invoice accounting.</li><li>LIFO, Prorate, Unit for revenue; FIFO, LIFO, Prorate for installments.</li></ul>`,
}));
})();
