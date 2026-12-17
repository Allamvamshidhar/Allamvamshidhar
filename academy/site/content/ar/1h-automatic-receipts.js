// Section 1H (Automatic receipts and remittance): ar-1h-1 to ar-1h-4.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const U = t => S('faofc', t);
const SRC = {
  proc: U('How Automatic Receipts Are Processed'),
  guide: U('Guidelines for Automatic Receipt Processing'),
  appr: U('How You Approve Automatic Receipts'),
  conf: U('How You Confirm Automatic Receipts'),
  isomap: U('ISO Rejection Code Mapping to Reversal Categories'),
  rev: U('How Automatic Receipts Are Reversed'),
  manual: U('Can I manually enter an automatic receipt?'),
  find: U("Why can't I find a transaction in the automatic receipt batch?"),
  unconf: U('Can I unconfirm an automatic receipt?'),
  remit: U('Considerations for Remitting Receipts'),
  corr: U('Corrective Actions to Funds Transfer Errors'),
  clr: U('Automatic Clearing of Receipts'),
  acc: U('Receivables Accrual Accounting Entries'),
  risk: U('Bank Risk Report'),
  rabc: U('Overview of the Receipts Awaiting Bank Clearance Report'),
  rar: U('Overview of the Receipts Awaiting Remittance Report'),
  noadd: U("Why can't I add receipts to a remittance batch?"),
  nochg: U("Why can't I change the remittance bank on the receipt?"),
  ovr: U("Why can't I override a receipt's remittance bank account?"),
  auth: U('How Authorizations for Credit Cards Are Processed'),
  tok: U('Create Credit Card Token Using the Correct Merchant Identifier'),
  setl: U('How Settlement Batches Are Processed'),
  grp: U('Examples of Settlement Grouping Rules'),
  merge: U('How Settlement Transaction Files Are Merged into One Settlement Batch'),
  tokrc: U('How You Create Receipts for Credit Card Transactions with Tokens'),
  isodd: U("What's ISO direct debit?"),
  pre: U('ISO 20022 Direct Debit Prenotifications'),
  psr: U('ISO 20022 Payment Status Reports'),
  lgrp: U('Logical Grouping in ISO 20022 SEPA and CGI Direct Debit Messages'),
  cba: U('Set Up a Customer Bank Account'),
  sepa: U('How You Create and Edit a SEPA Debit Authorization'),
};

FFA.topics['ar-1h-1'] = T(['proc', 'guide', 'appr', 'conf', 'isomap', 'rev', 'manual', 'find', 'unconf'], c => ({
  learn: `<ul><li>The six automatic receipt steps: prepare, select, submit, approve, confirm, remit.</li><li>Which transactions a batch picks up, and why some are missing.</li><li>How rejected direct debits are reversed automatically.</li></ul>`,
  usecases: `<ul><li>Vision Gulf collects monthly service fees by direct debit from customers' bank accounts.</li><li>Vision US charges subscription invoices to customer credit cards.</li></ul>`,
  concept: `<p>Automatic receipts are for customers who agreed to regular collection: the process applies receipts to their transactions and moves funds from the customer bank account or credit card to your bank on the receipt maturity date${c('guide')}. The [[Receipt method|receipt method]] must belong to a [[Receipt class|receipt class]] with an Automatic creation method${c('find')}.</p>`,
  process: `<ol><li><b>Prepare</b>: each transaction needs paying customer information and the automatic receipt method (credit card or bank account transfer)${c('proc')}.</li>
    <li><b>Select and create</b>: a transaction is eligible when the gap between its due date and the batch date is no more than the batch lead days, and its total is at least the larger of the minimum receipt amounts on the remittance bank account and the customer profile. The customer profile decides whether disputed items are included${c('proc')}.</li>
    <li><b>Submit</b>: receipts are created per the receipt rule on the receipt method${c('proc')}.</li>
    <li><b>Approve</b>: allowed when the batch status is Creation Completed or Started Approval. Before approval you can remove transactions, update rates and change the customer bank. Deleting a Creation Completed batch frees its transactions for the next run${c('appr')}. For credit cards, approval sends the batch to Payments for authorization; failed receipts are rejected from the batch${c('proc')}.</li>
    <li><b>Confirm</b> (only if the receipt class requires it): enter the customer's confirmation number in the reference or comment field. Confirmation applies the receipt and closes the invoices${c('conf')}.</li>
    <li><b>Remit</b>: covered in the next topic${c('proc')}.</li></ol>`,
  config: `<table><tr><th>Setting</th><th>Effect</th></tr>
    <tr><td>Receipt Confirmation Threshold Amount (system options, Cash Processing, Automatic Receipts)</td><td>Batches with a total below this amount don't need confirmation${c('guide')}</td></tr>
    <tr><td>Invoices per Commit, Receipts per Commit</td><td>Set large enough for your biggest batch to avoid intermediate saves${c('guide')}</td></tr>
    <tr><td>Require billing location for receipts</td><td>Yes: no automatic receipt for a customer without a primary bill-to site${c('guide')}</td></tr>
    <tr><td>Number of Receipts Rule, Receipt Maturity Date Rule (receipt method)</td><td>How receipts are grouped and their maturity date${c('appr')}</td></tr>
    <tr><td>Document category per receipt method, with an automatic sequence</td><td>Needed if automatic receipts get document numbers${c('guide')}</td></tr></table>`,
  flow: [['Prepare', 'Paying customer and automatic receipt method on each transaction'], ['Create batch', 'Lead days and minimum amounts decide eligibility'], ['Approve', 'Card authorization happens here'], ['Confirm', 'Only when the receipt class requires it'], ['Remit', 'Funds move on the maturity date']],
  example: `<p>Vision Gulf FZE runs an automatic receipt batch for 40 AED invoices due this week. The batch total is above the Receipt Confirmation Threshold Amount, so the receipts need confirmation. The customer confirms 39 and disputes one; the specialist removes that invoice before confirming, so it returns to the pool for the next run${c('appr')}${c('conf')}${c('guide')}.</p>
    <p>A week later the bank returns two debits as rejected. The Automatic Receipts Reversal process reverses one, whose rejection code is mapped; the other stays Confirmed until the code is mapped and the process is run again${c('rev')}.</p>`,
  gotchas: `<ul><li>A transaction is missing from the batch unless it's complete, has customer payment details and an automatic receipt method${c('find')}.</li>
    <li>You can't unconfirm: reverse and recreate the receipt${c('unconf')}.</li>
    <li>Discounts work only for receipts that don't need confirmation, and only if payment terms make the due date equal to the discount date. Otherwise use an Earned Discount activity adjustment${c('guide')}.</li>
    <li>To change the remittance bank on an automatic receipt, it must be Confirmed and the bank's Unapplied and On-Account accounts must be the same${c('guide')}.</li>
    <li>Date ranges on receipt methods, remittance and customer bank accounts must not conflict, or the method won't appear for the transaction date${c('guide')}.</li>
    <li>Paying for another customer's items needs a paying relationship or Allow payment of unrelated transactions; batch selection uses the paying customer, not the bill-to customer${c('guide')}.</li>
    <li>A customer's manual payment for an automatic-receipt invoice can be entered as a standard receipt with an automatic-class receipt method${c('manual')}.</li></ul>`,
  accounting: `<p>Automatic reversal of rejected direct debits: Retrieve Funds Capture Acknowledgments reads the bank's pain.002.001.03 file; the Automatic Receipts Reversal process reverses receipts whose rejection code is mapped to a reversal category. Unmapped ones are set to Confirmed. Reconciled receipts aren't reversed until you unreconcile them${c('rev')}.</p>
    <p>Mapping setup: add the ISO codes as lookups of type CKAJST_REASON (Manage Receivables Lookups), then map each to a category in Manage Receivables Reversal Reason to Category Mappings, with the Payment Standard identifier${c('isomap')}.</p>`,
  reports: `<p>Reversal Status Report: runs after Automatic Receipts Reversal and lists receipts reversed (with reason) and not reversed (with reason)${c('rev')}.</p>`,
  takeaways: `<ul><li>Automatic creation method on the receipt class is the gate.</li><li>Approve, then confirm only if required.</li><li>Map ISO rejection codes before relying on automatic reversal.</li></ul>`,
}));

FFA.topics['ar-1h-2'] = T(['remit', 'corr', 'clr', 'acc', 'risk', 'rabc', 'rar', 'noadd', 'nochg', 'ovr'], c => ({
  learn: `<ul><li>Standard vs factored remittance.</li><li>The journal entries from confirmation to clearing.</li><li>Why a receipt won't go into a remittance batch.</li></ul>`,
  usecases: `<ul><li>Vision US remits confirmed receipts so its bank collects them on the maturity date.</li><li>Vision India factors receipts with its bank for early cash.</li></ul>`,
  concept: `<p><b>Standard remittance</b>: the bank transfers funds on the maturity date (automatic receipts) or credits you when a cheque clears (manual receipts). <b>Factored remittance</b>: the bank lends against the receipts before maturity or clearing. Only receipt classes with remittance method Factoring or Standard and Factoring can be factored${c('remit')}.</p>
    <p>Clear Receipts Automatically clears remitted receipts after the clearing days on the receipt method and bank account, clears factored receipts on the remittance date, and eliminates factoring risk after the risk elimination days when Eliminate Bank Risk = Yes. The receipt class needs clearance method Automatic${c('clr')}.</p>`,
  accounting: `<table><tr><th>Event</th><th>Entry${c('acc')}</th></tr>
    <tr><td>Receipt needing remittance (confirmation)</td><td>DR Confirmation, CR Receivables</td></tr>
    <tr><td>Standard remittance</td><td>DR Remittance, CR Confirmation</td></tr>
    <tr><td>Clearing a standard remittance</td><td>DR Cash, DR Bank Charges, CR Remittance</td></tr>
    <tr><td>Factored remittance</td><td>DR Factor, CR Confirmation</td></tr>
    <tr><td>Clearing a factored receipt</td><td>DR Cash, DR Bank Charges, CR Short-Term Debt</td></tr>
    <tr><td>Risk elimination on maturity</td><td>DR Short-Term Debt, CR Factor</td></tr></table>
    <p>The factoring entries match the table on the remittance page${c('remit')}. The clearing page says clearing "credits your cash account and debits your remittance or factoring account"${c('clr')}, which is the reverse of both journal tables. The tables are consistent with each other, so this course follows them: clearing debits Cash.</p>`,
  process: `<ol><li>Create a remittance batch per remittance bank account or clearing institution, with method Standard or Factored${c('remit')}.</li>
    <li>Approve it; for card and direct debit receipts this sends settlements to Payments (see the next topics).</li>
    <li>Fix funds transfer errors with Change Instrument, Clear Payment Information, Retry or Reverse Receipt${c('corr')}.</li>
    <li>Run Clear Receipts Automatically, or clear through Cash Management reconciliation${c('clr')}.</li></ol>`,
  config: `<table><tr><th>Setting</th><th>Effect</th></tr>
    <tr><td>Remittance method on the receipt class</td><td>Standard, Factoring, or Standard and Factoring; required for remittance${c('noadd')}</td></tr>
    <tr><td>Clearance method Automatic</td><td>Needed for Clear Receipts Automatically${c('clr')}</td></tr>
    <tr><td>Clearing days, risk elimination days</td><td>On the receipt method / bank account combination${c('clr')}</td></tr>
    <tr><td>Conversion Rate Type profile option</td><td>Not User when remitting foreign-currency receipts${c('remit')}</td></tr>
    <tr><td>Receipts per Commit</td><td>Large enough for the biggest remittance batch${c('remit')}</td></tr>
    <tr><td>Ignore override (batch), Allow override (receipt), Override bank (remittance bank)</td><td>Whether the batch bank replaces the receipt's bank${c('ovr')}</td></tr></table>`,
  flow: [['Confirm', 'DR Confirmation, CR Receivables'], ['Remit', 'DR Remittance (or Factor), CR Confirmation'], ['Clear', 'DR Cash, DR Bank Charges, CR Remittance (or Short-Term Debt)'], ['Eliminate risk', 'Factored only: DR Short-Term Debt, CR Factor']],
  example: `<p>Vision India factors receipts of INR 10,00,000 on 1 May. The bank pays INR 9,98,000 the same day: DR Cash 9,98,000, DR Bank Charges 2,000, CR Short-Term Debt 10,00,000. On maturity plus the risk elimination days, Clear Receipts Automatically with Eliminate Bank Risk = Yes posts DR Short-Term Debt, CR Factor${c('acc')}${c('clr')}.</p>`,
  gotchas: `<ul><li>Automatic receipts must be fully applied before remittance; the receipt class must require remittance${c('noadd')}.</li>
    <li>The remittance bank can't change if the ledger sequences by legal entity: the document number belongs to the original bank's legal entity${c('nochg')}.</li>
    <li>Override needs matching GL accounts for remittance, unapplied, unidentified and on-account on both banks${c('ovr')}.</li>
    <li>Clear Payment Information removes the receipt method, so the transaction drops out of future runs until you reassign it${c('corr')}.</li></ul>`,
  reports: `<ul><li>Receipts Awaiting Remittance and Receipts Awaiting Bank Clearance: BI Publisher, Receivables Balances folder${c('rar')}${c('rabc')}.</li><li>Bank Risk Report: factored receipts not yet risk eliminated${c('risk')}.</li></ul>`,
  takeaways: `<ul><li>Remit, then clear.</li><li>Factoring creates short-term debt until risk is eliminated.</li><li>Clearing debits Cash per Oracle's journal tables.</li></ul>`,
}));

FFA.topics['ar-1h-3'] = T(['auth', 'tok', 'setl', 'grp', 'merge', 'tokrc'], c => ({
  learn: `<ul><li>What happens at authorization and at settlement.</li><li>How settlement batches are grouped.</li><li>Receipts for imported tokenized card transactions.</li></ul>`,
  usecases: `<ul><li>Vision US imports web-store invoices already paid by card and collects them through automatic receipts.</li></ul>`,
  concept: `<p><b>Authorization</b>: Payments routes the request to a payment system by routing rule priority, formats it with BI Publisher, the issuer validates the card and reserves funds, and the authorization code, amount and date are stored for settlement. Settlements and refunds go through the same payment system as the authorization${c('auth')}.</p>
    <p><b>Settlement</b>: approving a remittance batch sends settlement requests to Payments. Create Settlement Batches groups them and transmits; Retrieve Settlement Batch reads acknowledgments. Receivables doesn't update receipt status from acknowledgments but restricts follow-on actions such as refunds${c('setl')}.</p>`,
  process: `<ol><li>Create an automatic receipt method for cards: receipt class creation method Automatic, Number of Receipts Rule One per Invoice if imported with authorization, Receipt Maturity Date Rule Earliest, Customer Payment Method Credit Card${c('tokrc')}.</li>
    <li>Import tokenized transactions with AutoInvoice; review them (with authorization, the receipt method and card can't be changed)${c('tokrc')}.</li>
    <li>Create the automatic receipt batch with one paying customer, then the remittance batch${c('tokrc')}.</li>
    <li>Payments creates settlement batches and transmits them${c('setl')}.</li></ol>`,
  config: `<table><tr><th>Setting</th><th>Effect</th></tr>
    <tr><td>Settlement Grouping Rules (Create Funds Capture Process Profile)</td><td>Settlements sharing the selected attributes, such as business unit, first-party legal entity or settlement date, form one batch${c('grp')}</td></tr>
    <tr><td>Presenter's ID, Submitter's ID (Edit Payment System Accounts)</td><td>Same values merge settlements of different payment system accounts into one batch file${c('merge')}</td></tr>
    <tr><td>Business unit when creating a card at the customer site</td><td>Picks the payment system account for tokenization; at account level the payment-system default is used${c('tok')}</td></tr></table>`,
  example: `<p>Vision US's profile groups by business unit and settlement date. Card settlements for one BU on two dates produce two batches${c('grp')}.</p>`,
  gotchas: `<ul><li>Merging needs equal Presenter's and Submitter's IDs; Division Number and Merchant Name can differ${c('merge')}.</li>
    <li>If the user's BUs and the merchant's BUs intersect in more than one BU, tokenization uses the payment-system default account${c('tok')}.</li>
    <li>If a security code was required, the receipt method and card can't be updated on the transaction${c('tokrc')}.</li></ul>`,
  security: `<p>Card numbers are tokenized; see Payment data security in configuration (2G)${c('tok')}.</p>`,
  takeaways: `<ul><li>Authorize at approval, settle at remittance.</li><li>Grouping rules live on the funds capture process profile.</li></ul>`,
}));

FFA.topics['ar-1h-4'] = T(['isodd', 'pre', 'psr', 'lgrp', 'cba', 'sepa'], c => ({
  learn: `<ul><li>What ISO 20022 direct debit needs: a debit authorization and a customer bank account.</li><li>Prenotification rules and lead times.</li><li>Payment status reports and rejection codes.</li></ul>`,
  usecases: `<ul><li>A euro-zone customer of Vision US agrees to SEPA direct debit for monthly invoices.</li></ul>`,
  concept: `<p>ISO direct debit creates automatic receipts that debit the customer bank account under ISO 20022. It needs a debit authorization, is bank transfer only, and doesn't use the Number of Receipts Rule. Payments builds a SEPA or CGI settlement format${c('isodd')}.</p>
    <p>A SEPA debit authorization is Recurring or One-off, has a creditor identification number (up to 35 characters, issued by your bank), and is versioned when the debtor bank account, creditor legal entity, creditor ID or authorization reference changes${c('sepa')}.</p>`,
  process: `<ol><li>Create the customer bank account at account or site level (Payment Details tab, Bank Accounts): country, account number, bank and branch, IBAN for Europe, currency (blank = multicurrency)${c('cba')}.</li>
    <li>Create the debit authorization in the Payment Instruments section of the site bank account${c('sepa')}.</li>
    <li>Create, approve and format the automatic receipt batch; formatting generates prenotifications, which you download and send yourself${c('pre')}.</li>
    <li>Remit; Payments transmits the settlement batch and reads the bank's pain.002.001.03 status report via Retrieve Funds Capture Acknowledgment${c('psr')}.</li></ol>`,
  config: `<table><tr><th>Rule</th><th>Value</th></tr>
    <tr><td>Prenotification</td><td>At least five calendar days before collection unless agreed otherwise; euro only${c('pre')}</td></tr>
    <tr><td>SEPA CORE lead time to bank</td><td>Five days first use, two days later${c('pre')}</td></tr>
    <tr><td>SEPA B2B lead time</td><td>One day${c('pre')}</td></tr>
    <tr><td>Authorization expiry</td><td>36 months after the last direct debit; cancelled ones can't be re-enabled${c('sepa')}</td></tr>
    <tr><td>Logical grouping</td><td>Payments supports mixed grouping only${c('lgrp')}</td></tr>
    <tr><td>International payments</td><td>Allow international payments needs bank and branch${c('cba')}</td></tr></table>`,
  example: `<p>Vision US's euro customer signs a recurring authorization. The batch is formatted on 3 March and the prenotification is emailed; the first CORE collection file reaches the bank five days before the due date${c('pre')}${c('sepa')}.</p>`,
  gotchas: `<ul><li>Prenotifications aren't validated or delivered automatically, and Receivables doesn't tell Payments they were sent${c('pre')}.</li>
    <li>A one-off authorization can't be reused${c('sepa')}.</li>
    <li>Status report: group ACCP, ACSP or ACWC marks the batch Accepted; RJCT rejects all. Transactions not listed are inferred accepted. Codes such as AC04 (closed account) and AM04 (insufficient funds) map to Payments statuses${c('psr')}.</li>
    <li>Rejected direct debits are unapplied and show as funds outstanding${c('psr')}.</li></ul>`,
  takeaways: `<ul><li>Bank account + authorization + automatic receipt method.</li><li>Five-day prenotification, sent by you.</li><li>pain.002 tells you what the bank rejected.</li></ul>`,
}));
})();
