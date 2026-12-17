// Section 1F (Receipts): ar-1f-1 to ar-1f-6.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const U = t => S('faofc', t), I = t => S('fairp', t);
const SRC = {
  rcrel: I("What's the relationship between the receipt class and receipt methods?"),
  creat: I('What creation method should a receipt class have?'),
  remcl: I('Remittance Methods and Clearance Methods'),
  rba: I('Remittance Bank Accounts on Receipt Methods'),
  arm: I('Guidelines for Defining Automatic Receipt Methods'),
  fte: I('Fund Transfer Error Handling on Automatic Receipts'),
  apply: U('Guidelines for Applying Receipts and On-Account Credit Memos'),
  recs: U('How Recommendations for Receipt Application Are Calculated'),
  recuse: U('How do I use transaction and customer recommendations?'),
  amcalc: I('How AutoMatch Recommendations Are Calculated'),
  amw: I('AutoMatch Combined Weighted Thresholds'),
  amx: I('AutoMatch Amount Weight Exceptions'),
  amstr: I('How AutoMatch String Handling Works'),
  aex: I('Application Exception Rule Conditions and Actions'),
  aexwhen: I('When do I use an application exception rule set?'),
  trends: U('What are exception trends?'),
  reapp: U('How can I reapply a receipt applied in error?'),
  acr: I('Examples of Using Each AutoCash Rule'),
  acex: I('Example of Using an AutoCash Rule Set'),
  acsel: I('How is an AutoCash rule set selected and used?'),
  acrel: I("Why can't the AutoCash rule apply a receipt to a related customer account?"),
  part: I('How can I use partial receipts?'),
  appr: I('Rules of the Application Rule Set'),
  appex: I('Examples of Using Application Rules'),
  mixed: I('Example of Using Application Rules with Transactions with Mixed Sign Balances'),
  r2r: U('Receipt-to-Receipt Applications'),
  wo: U('Write-offs and Receipts'),
  xc: U('How Cross-Currency Receipts Are Processed'),
  xcex: U('Examples of Cross-Currency Receipt Applications'),
  misc: U('Miscellaneous Receipts'),
  cb: U('When do I create a chargeback?'),
  cbdiff: U("What's the difference between a chargeback and a credit card chargeback?"),
  cccb: U('Credit Card Chargebacks'),
  ref: U('How You Issue Manual Refunds'),
  ccref: U('How Manual Credit Card Refunds Are Processed'),
  airef: U('How AutoInvoice Processes Credited Amounts'),
  rev: U('Considerations for Reversing Receipts'),
  dmr: U('Debit Memo Reversals'),
  revdiff: U("What's the difference between reversing a receipt, unapplying a receipt, and deleting a receipt?"),
  revno: U("Why can't I reverse a receipt?"),
  revrpt: U('Overview of the Reversed Receipts Report'),
};

FFA.topics['ar-1f-1'] = T(['rcrel', 'creat', 'remcl', 'rba', 'arm', 'fte'], c => ({
  learn: `<ul><li>What a [[Receipt class|receipt class]] decides and what a [[Receipt method|receipt method]] decides.</li><li>Remittance and clearance methods.</li><li>Remittance bank accounts and automatic receipt method options.</li></ul>`,
  usecases: `<ul><li>Separate methods for cheques, wires and direct debit at Vision US.</li></ul>`,
  concept: `<p>The receipt class sets the processing steps: creation method, remittance method, clearance method and whether customers confirm receipts. Its receipt methods set the accounting and the remittance bank${c('rcrel')}.</p>
    <p>Creation method: <b>Automatic</b> (automatic receipt process; Payments does funds capture) or <b>Manual</b> (manual entry and lockbox)${c('creat')}.</p>
    <table><tr><th>Remittance method</th><th>Meaning${c('remcl')}</th></tr>
    <tr><td>Standard</td><td>Remittance account</td></tr><tr><td>Factoring</td><td>Factoring account</td></tr>
    <tr><td>Standard and Factoring</td><td>Selectable for either batch method</td></tr><tr><td>No Remittance</td><td>Manual receipts only</td></tr></table>
    <table><tr><th>Clearance method</th><th>Meaning${c('remcl')}</th></tr>
    <tr><td>Directly</td><td>Cleared on entry; no remittance or clearing</td></tr>
    <tr><td>By Automatic Clearing</td><td>Clear Receipts Automatically process (or Cash Management)</td></tr>
    <tr><td>By Matching</td><td>Cleared manually in Cash Management</td></tr></table>`,
  config: `<p><b>Remittance bank accounts</b>: one primary per currency; it defaults on receipts. Factoring classes can set Risk Elimination Days per bank account${c('rba')}.</p>
    <p><b>Automatic receipt method options</b>${c('arm')}: Number of Receipts Rule (One per Customer, Customer Due Date, Invoice, Site, Site Due Date); Receipt Maturity Date Rule (Earliest or Latest); Lead Days; Receipts inherit transaction numbers (One per Invoice only, not with document sequencing); ISO direct debit (disables the Number of Receipts Rule; payment method Bank Account Transfer only).</p>
    <p><b>Fund transfer error handling</b>: map provider or bank error codes to Clear Payment Information, Retry or Reverse Receipt per category${c('fte')}.</p>`,
  example: `<p>Vision US: class "Cheques" (Manual, No Remittance, Directly) and class "ACH Debit" (Automatic, Standard, By Matching) with a USD remittance account marked primary${c('remcl')}${c('rba')}.</p>`,
  gotchas: `<ul><li>Number of Receipts Rule also groups by payment instrument: two bank accounts give two receipts even with One per Customer${c('arm')}.</li>
    <li>For cash budget funding, only the Cash field on the remittance bank account holds the controlled cash account; the other account fields need different natural accounts${c('rba')}.</li></ul>`,
  takeaways: `<ul><li>Class = steps; method = accounts and bank.</li><li>Clearance Directly means no remittance/clearing step.</li></ul>`,
}));

FFA.topics['ar-1f-2'] = T(['apply', 'recs', 'recuse', 'amcalc', 'amw', 'amx', 'amstr', 'aex', 'aexwhen', 'trends', 'reapp'], c => ({
  learn: `<ul><li>How receipts are applied and recommended.</li><li>How AutoMatch scores work.</li><li>How the [[Application exception rule set|application exception rule set]] handles over- and underpayments.</li></ul>`,
  usecases: `<ul><li>Applying a cheque that pays one invoice in full and another in part.</li><li>Auto-applying lockbox receipts with typos in invoice numbers.</li></ul>`,
  concept: `<p>Receivables matches the receipt's reference using the Match Receipts By rule (site → account → lockbox → system options)${c('recs')}. Exact match within thresholds → applied; otherwise recommendations ranked by AutoMatch score with a reason code${c('recs')}.</p>
    <p><b>AutoMatch score</b> = 1 − (changes needed ÷ length of the longer string), after string handling removes prefixes, suffixes or padding${c('amcalc')}${c('amstr')}. The final score weights customer, transaction and amount (weights total 100) and is compared with the Combined Weighted Threshold; between it and the Minimum Match Threshold you get recommendations only${c('amw')}. Amount weight exceptions score partial matches such as net of freight${c('amx')}.</p>`,
  process: `<ol><li>Create the receipt and click Submit and AutoApply Now, or run Apply Receipts Using AutoMatch (Exact Match Only = Yes applies exact matches only)${c('recs')}.</li>
    <li>Pick from transaction recommendations; for lockbox receipts with bad customer data, pick from customer recommendations${c('recuse')}.</li>
    <li>Residual over/underpayments follow the application exception rule set${c('recs')}${c('aexwhen')}.</li>
    <li>Add an exception reason on manual applications; Exception Trends tracks them per customer${c('trends')}.</li></ol>`,
  config: `<p>Exception rule = condition + amount and/or % + action (an Adjustment, Receipt Write-off or Refund activity) + User Review Required. Example: Under Payment &lt; 5 and 5% → Write-off; both limits must be met${c('aex')}.</p>
    <p>Profile option Transaction Balance for Applications Always Used: Yes defaults the applied amount to the transaction balance${c('apply')}.</p>`,
  example: `<p>Oracle's example: lockbox gives reference 10010; string handling strips "AR" from AR10001; one transposition gives 80%, above a 70% threshold, so it applies${c('amcalc')}.</p>`,
  gotchas: `<ul><li>Unidentified receipts can't be applied until a customer is known; applying one to a transaction fills in the customer${c('apply')}${c('recuse')}.</li>
    <li>On-account credit memos: no discounts, no cross-currency${c('apply')}.</li>
    <li>To reapply a receipt applied in error, unapply then apply. You can't unapply if the transaction has adjustments (readjust first) or a chargeback with activity${c('reapp')}.</li>
    <li>If a receipt has no transaction reference, overpayment exception rules aren't used${c('aexwhen')}.</li></ul>`,
  takeaways: `<ul><li>Match Receipts By finds the reference; AutoMatch scores it; exception rules clean up the rest.</li></ul>`,
}));

FFA.topics['ar-1f-3'] = T(['acsel', 'acr', 'acex', 'acrel', 'part', 'appr', 'appex', 'mixed'], c => ({
  learn: `<ul><li>The six [[AutoCash rule set|AutoCash]] rules and when AutoCash runs.</li><li>Application rule sets: how a payment splits across line, tax, freight and charges.</li></ul>`,
  usecases: `<ul><li>Applying lockbox receipts with no invoice reference.</li><li>Deciding whether partial payments pay tax first or line first.</li></ul>`,
  concept: `<p>AutoCash runs when no match is found or there's no transaction information. It uses the rule set on the site or account profile, else system options. Unapplied remainder goes On Account or Unapplied per Remaining Remittance Amount${c('acsel')}.</p>
    <table><tr><th>AutoCash rule</th><th>Applies when${c('acr')}</th></tr>
    <tr><td>Match Payment with Invoice</td><td>Receipt = one debit item</td></tr>
    <tr><td>Clear the Account</td><td>Receipt = whole customer open balance</td></tr>
    <tr><td>Clear Past Due Invoices</td><td>Receipt = past due balance</td></tr>
    <tr><td>Clear Past Due Invoices Grouped by Payment Terms</td><td>Receipt = a payment-terms group of past due items plus credit memos</td></tr>
    <tr><td>Apply to the Oldest Invoice First</td><td>Oldest first; partial only if Apply partial receipts = Yes</td></tr>
    <tr><td>Combo Rule</td><td>Receipt = two debit items</td></tr></table>`,
  config: `<p>Open balance options: Discounts (Earned Only etc.), Late Charges, Items in Dispute${c('acex')}. Discount grace days come from the customer profile${c('acr')}.</p>
    <table><tr><th>Application rule</th><th>A 1,040 payment on line 1,000 / tax 140 / freight 200${c('appex')}</th></tr>
    <tr><td>Line First - Tax After</td><td>Line 1,000, tax 40</td></tr>
    <tr><td>Line and Tax Prorate</td><td>Line 912.28, tax 127.72</td></tr>
    <tr><td>Prorate All</td><td>Line 776.12, tax 108.66, freight 155.22</td></tr></table>
    <p>Rule set comes from the transaction type, else system options. Overapplication is always last${c('appr')}.</p>`,
  example: `<p>Vision India's rule set: Match Payment with Invoice, then Clear the Account, then Apply to the Oldest Invoice First with partial receipts on, as in Oracle's example. A receipt matching no single item or balance pays the oldest invoices and part of the next${c('acex')}.</p>`,
  gotchas: `<ul><li>Only Apply to the Oldest Invoice First can pay a related account's transactions${c('acrel')}.</li>
    <li>Without partial receipts, a 100 receipt can't close a 100 invoice that now carries a 10 late charge (if late charges are in the balance)${c('part')}.</li>
    <li>Lockbox uses the AutoCash rule set, not the application rule set, for the remaining amount${c('appr')}.</li>
    <li>Mixed-sign transactions: a positive payment reduces only positive balances${c('mixed')}.</li></ul>`,
  takeaways: `<ul><li>AutoCash = no reference. Rules run in order until one fits.</li><li>Application rule set = how one payment spreads inside a transaction.</li></ul>`,
}));

FFA.topics['ar-1f-4'] = T(['r2r', 'wo', 'xc', 'xcex'], c => ({
  learn: `<ul><li>Moving money between receipts.</li><li>Manual and automatic write-offs.</li><li>Cross-currency applications and gain/loss.</li></ul>`,
  usecases: `<ul><li>A customer's two partial receipts combined to pay one invoice.</li><li>Vision Gulf receiving USD for an AED invoice.</li></ul>`,
  concept: `<p><b>Receipt-to-receipt</b>: apply one open receipt (unapplied or on-account cash) to another; needs a Payment Netting activity clearing account; same currency only; FX gain/loss lands on the target receipt${c('r2r')}.</p>
    <p><b>Write-offs</b>: setup = Receipt Write-off activity, application exception rule set, system option write-off range, user approval limits. Create Automatic Receipt Write-offs handles overpayments only${c('wo')}.</p>
    <p><b>Cross-currency</b>: apply to invoices, debit memos and chargebacks in another currency. Gain/loss = Allocated Receipt Amount Base − Amount Applied Base${c('xc')}.</p>`,
  config: `<table><tr><th>Cross-currency setting</th><th>Where${c('xc')}</th></tr>
    <tr><td>Realized Gains / Realized Losses accounts</td><td>Receivables system options</td></tr>
    <tr><td>Cross-Currency Rate Type</td><td>System options; otherwise enter both amounts manually</td></tr>
    <tr><td>Cross-Currency Rounding Account</td><td>System options (fixed-rate currencies)</td></tr>
    <tr><td>Entered Currency Balancing Account</td><td>GL ledger options</td></tr></table>`,
  accounting: `<p>Oracle's example: a CAD 100 invoice (USD 66.67) is partly paid by EUR 64 covering CAD 90. Amount applied base USD 60, allocated receipt base USD 56.64, exchange loss USD 3.36${c('xcex')}.</p>`,
  example: `<p>A Vision Gulf customer pays USD for an AED invoice. The specialist enters the AED amount applied; the system option rate type fills the cross-currency rate and the allocated USD amount; the gain or loss posts to the realized accounts${c('xc')}.</p>`,
  gotchas: `<ul><li>A foreign currency write-off uses the receipt's rate; if the rate changes, it's reversed and redone unless the new amount exceeds the system limit, in which case it stays unapplied${c('wo')}.</li>
    <li>You can unapply a receipt-to-receipt application only if neither receipt goes negative${c('r2r')}.</li>
    <li>Discounts across currencies can't be totalled in one currency${c('xc')}.</li></ul>`,
  takeaways: `<ul><li>Netting needs a Payment Netting activity.</li><li>Automatic write-offs: overpayments only.</li><li>Cross-currency needs gain, loss, rounding and balancing accounts.</li></ul>`,
}));

FFA.topics['ar-1f-5'] = T(['misc', 'cb', 'cbdiff', 'cccb', 'ref', 'ccref', 'airef'], c => ({
  learn: `<ul><li>Miscellaneous receipts.</li><li>Chargebacks vs credit card chargebacks.</li><li>Manual refunds and automated refunds from AutoInvoice credits.</li></ul>`,
  usecases: `<ul><li>Recording interest income received in the bank.</li><li>Refunding a customer's overpayment.</li></ul>`,
  concept: `<p><b>Miscellaneous receipts</b> are non-invoice cash (for example investment income). A receipt can have several distributions that total its amount; valid statuses are Remitted, Cleared, Reversed${c('misc')}.</p>
    <p><b>Chargeback</b>: closes a debit item and creates a new debit item, for example a 75 payment on a 100 invoice with a 25 chargeback${c('cb')}. <b>Credit card chargeback</b>: a negative miscellaneous receipt recording that the card issuer refunded the cardholder${c('cbdiff')}.</p>`,
  process: `<p><b>Manual refund</b>${c('ref')}:</p>
    <ol><li>Unapply the amount (or apply an on-account credit memo to the receipt).</li>
    <li>Non-card: refund request goes to Payables, then Payments. Card: request goes straight to Payments, refunded to the same card.</li></ol>
    <p><b>Credit card chargeback</b>: unapply all or part of the card receipt, then record the Credit Card Chargeback activity, amount and date; no remittance needed${c('cccb')}.</p>`,
  config: `<p><b>Automated receipt handling for credits</b> (AutoInvoice)${c('airef')}: Receipt Handling for Credits on the imported source; Minimum Refund Amount system option (smaller amounts go on account); Credit Card Refund and Refund activities; Standard remittance method on card receipts; Natural application only on debit item types.</p>`,
  example: `<p>Vision US receives USD 200 overpayment. The specialist unapplies it and issues a bank transfer refund; Payables validates and Payments pays it${c('ref')}.</p>`,
  gotchas: `<ul><li>You can refund only remitted or cleared receipts, never more than the receipt or unapplied amount${c('ref')}.</li>
    <li>Card refunds need no authorization; if the card expired and wasn't reissued, the issuer declines and Payments reverses the refund${c('ccref')}.</li>
    <li>A wrongly entered card refund already remitted: if funds reached the customer, bill a debit memo; if not, reverse the negative miscellaneous receipt${c('ccref')}.</li>
    <li>Automated refunds go on account instead if the receipt isn't remitted, mixed payment types paid the item, installments aren't fully paid, or the receipt has an on-account credit memo${c('airef')}.</li></ul>`,
  takeaways: `<ul><li>Chargeback = new receivable; card chargeback = negative misc receipt.</li><li>Refund only remitted or cleared receipts.</li></ul>`,
}));

FFA.topics['ar-1f-6'] = T(['revdiff', 'rev', 'dmr', 'revno', 'revrpt'], c => ({
  learn: `<ul><li>Reverse vs unapply vs delete.</li><li>Standard reversal vs debit memo reversal.</li><li>Why a reversal is blocked.</li></ul>`,
  usecases: `<ul><li>A customer cheque bounces for insufficient funds.</li></ul>`,
  concept: `<table><tr><th>Action</th><th>When${c('revdiff')}</th></tr>
    <tr><td>Reverse</td><td>No money was actually received; reopens closed items and reverses GL</td></tr>
    <tr><td>Unapply</td><td>Return money (refund or on-account, plus a credit memo) or reapply to the right item</td></tr>
    <tr><td>Delete</td><td>Unapplied manual receipts, or automatic receipts in an unapproved batch</td></tr></table>
    <p><b>Debit memo reversal</b>: reverses the receipt but keeps applications; creates one new debit memo for the net amount${c('dmr')}.</p>`,
  process: `<ol><li>Choose a reversal category (for example Reverse Payment, Credit Card Refund Reversal) and reason${c('rev')}.</li>
    <li>Standard reversal reopens all items closed by the receipt${c('rev')}.</li>
    <li>Use debit memo reversal when the chargeback has activity, a card refund was remitted, or the target receipt of a receipt-to-receipt application would go negative${c('dmr')}.</li></ol>`,
  accounting: `<p>Debit memo reversal: DR Receivable (from the debit memo transaction type), CR Cash (the receipt's cash account at its current status, used as the revenue line) — no second revenue entry${c('dmr')}.</p>`,
  reports: `<p>Reversed Receipts Report (OTBI, Receivables Balances): reversals by date and bank, totals by bank, customer or reason${c('revrpt')}.</p>`,
  example: `<p>A Vision India cheque for INR 2,00,000 bounces. The specialist reverses it with category Reverse Payment and a user-defined reason for insufficient funds; the two invoices it paid reopen${c('rev')}.</p>`,
  gotchas: `<ul><li>Can't reverse: reconciled in Cash Management; chargeback posted or with activity; remitted card refund; would make another receipt negative; flexfield segments removed${c('revno')}.</li>
    <li>Can't debit-memo-reverse: reconciled, miscellaneous or unidentified receipts${c('revno')}.</li>
    <li>If a chargeback has posted, use a debit memo reversal${c('rev')}.</li></ul>`,
  takeaways: `<ul><li>Bounced = reverse. Wrong invoice = unapply. Never processed = delete.</li><li>Debit memo reversal keeps the history and bills a new debit.</li></ul>`,
}));
})();
