// Section 2A (Receivables system options, activities, document sequencing): ar-2a-1 to ar-2a-2.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const I = t => S('fairp', t);
const SRC = {
  guide: I('Guidelines for Receivables System Option Settings'),
  hdr: I('Example of Header Level Rounding'),
  tune: I('AutoInvoice Tuning Segments'),
  log: I('AutoInvoice Log File Message Levels'),
  post: I("What's the days per posting cycle?"),
  del: I('What happens if I allow transaction deletion?'),
  mem: I('How can I determine the memory allocation?'),
  auto: I('When do I use days to AutoApply a receipt?'),
  exc: I('What are the exception rule activities?'),
  bill: I('When are receipts required for a bill-to site?'),
  gain: I("What's the difference between the realized gains and losses accounts and the cross currency rounding account?"),
  seq: I('Ledger and Legal Entity Document Sequencing in Receivables'),
  aiseq: I('How AutoInvoice Processes Transactions with Document Sequencing'),
  share: I('Can I share document sequences across ledgers or business units?'),
  types: I('Receivables Activity Types'),
  glsrc: I('GL Account Source'),
  taxsrc: I('Tax Rate Code Source'),
};

FFA.topics['ar-2a-1'] = T(['guide', 'hdr', 'tune', 'log', 'post', 'del', 'mem', 'auto', 'exc', 'bill', 'gain'], c => ({
  learn: `<ul><li>Which system options need planning before you save them.</li><li>Rounding, discounts, deletion and printed-transaction controls.</li><li>AutoInvoice and cash processing settings.</li></ul>`,
  usecases: `<ul><li>Vision India must number invoices without gaps, so it leaves transaction deletion off.</li><li>Vision Gulf bills in USD and EUR and needs header level rounding.</li></ul>`,
  concept: `<p>Receivables system options are set per [[Business unit|business unit]] and control how Receivables behaves there. Some choices, such as header level rounding, can't be undone${c('guide')}.</p>`,
  process: `<ol><li>Decide on salespersons, header rounding, printed-transaction changes and discounts before setup${c('guide')}.</li>
    <li>Complete the Billing and Revenue tab: AutoInvoice log level, memory and tuning segments${c('log')}${c('mem')}${c('tune')}.</li>
    <li>Complete the Cash Processing tab: exception rule activities, AutoApply days, gain, loss and rounding accounts${c('exc')}${c('auto')}${c('gain')}.</li></ol>`,
  accounting: `<p>With header level rounding, the difference between the rounded header amount (receivable) and the sum of rounded lines (revenue) goes to the Header Rounding Account; without it, the difference goes to the receivable account${c('guide')}.</p>
    <p>Realized gain and loss accounts take rate differences on cross-currency receipt applications; the cross-currency rounding account takes rounding errors and is required if you create cross-currency receipts${c('gain')}.</p>`,
  config: `<table><tr><th>Option</th><th>Effect</th></tr>
    <tr><td>Require salesperson; Sales Credit Percent Limit</td><td>Required for revenue accounting; the limit caps sales credit per line${c('guide')}</td></tr>
    <tr><td>Use header level rounding; Header Rounding Account</td><td>Rounds at header; can't be disabled once saved${c('guide')}</td></tr>
    <tr><td>Allow change to printed transactions</td><td>Allows updates to printed transactions and related customer addresses${c('guide')}</td></tr>
    <tr><td>Allow unearned discounts; Discount on partial payment</td><td>System options are the only control for unearned discounts${c('guide')}</td></tr>
    <tr><td>Allow transaction deletion</td><td>Lets users delete saved transactions; function security still applies${c('del')}</td></tr>
    <tr><td>Days per Posting Cycle</td><td>Splits posting into smaller cycles; set below the days in a period${c('post')}</td></tr>
    <tr><td>Log File Message Level</td><td>0 to 5; 0 for day-to-day${c('log')}</td></tr>
    <tr><td>Maximum Memory in Bytes</td><td>Default 65535; records imported × 1024 is the suggested value${c('mem')}</td></tr>
    <tr><td>Days to AutoApply a Receipt</td><td>Age of receipts AutoApply reconsiders; blank means one attempt only${c('auto')}</td></tr>
    <tr><td>Exception Rule Adjustment Activity; Exception Rule Write-off Activity</td><td>Default activities for over- and underpayments${c('exc')}</td></tr>
    <tr><td>Require billing location for receipts</td><td>Receipts must have a bill-to site${c('bill')}</td></tr></table>`,
  flow: [['Plan', 'Decide irreversible options'], ['Billing and Revenue', 'AutoInvoice settings'], ['Cash Processing', 'Activities and accounts'], ['Save', 'Per business unit']],
  example: `<p>Oracle's example: three lines converted separately total 7.93 in the ledger currency, but the invoice total converted once is 7.92. With header level rounding on, the 0.01 difference goes to the Header Rounding Account${c('hdr')}.</p>`,
  gotchas: `<ul><li>Header level rounding can't be turned off once saved, and adds a rounding line to every transaction (zero in ledger currency)${c('guide')}.</li>
    <li>A transaction with activity (payments, credit memos, adjustments, accounting, balance forward bill) can't be updated, even if printed changes are allowed${c('guide')}.</li>
    <li>If numbering must have no gaps, don't allow transaction deletion${c('del')}.</li>
    <li>Raise the log level only while troubleshooting AutoInvoice${c('log')}.</li>
    <li>Without Require billing location for receipts, unapplied amounts for customers without statement or bill-to sites won't appear on statements${c('bill')}.</li></ul>`,
  reports: `<p>The AutoInvoice log shows more detail at higher message levels${c('log')}.</p>`,
  security: `<p>Deletion can be restricted further with function security${c('del')}.</p>`,
  takeaways: `<ul><li>Plan header rounding and deletion first.</li><li>Keep the AutoInvoice log at 0 day-to-day.</li></ul>`,
}));

FFA.topics['ar-2a-2'] = T(['seq', 'aiseq', 'share', 'types', 'glsrc', 'taxsrc'], c => ({
  learn: `<ul><li>Receivables activity types and what each is for.</li><li>GL Account Source and Tax Rate Code Source.</li><li>Ledger and legal entity document sequencing, including chronological order.</li></ul>`,
  usecases: `<ul><li>Vision India needs gapless, chronological invoice numbers per [[Legal entity|legal entity]].</li><li>Vision US sets up write-off, refund and late charge activities.</li></ul>`,
  concept: `<p>[[Receivables activity|Receivables activities]] give default accounting for everything other than transactions and receipts: adjustments, discounts, write-offs, refunds, late charges and more${c('types')}.</p>
    <p>Document sequencing is set on the [[Primary ledger|primary ledger]] by ledger or legal entity. Numbers are assigned by accounting date${c('seq')}.</p>`,
  process: `<ol><li>Create the activities you need, with GL Account Source and Tax Rate Code Source${c('types')}${c('glsrc')}${c('taxsrc')}.</li>
    <li>On the ledger's Specify Options page, set Sequencing By and, if needed, Enforce Document Sequencing and Enforce Chronological Order on Document Date${c('seq')}.</li>
    <li>Assign sequences to document categories on Manage Document Sequence Categories and Manage Receivables Document Sequences${c('seq')}.</li>
    <li>For AutoInvoice with chronological order, set Accounting Dates Out of Order to Reject or Adjust${c('seq')}${c('aiseq')}.</li></ol>`,
  accounting: `<p>GL Account Source decides where the activity's amount goes: Activity GL Account, Distribution Set (Miscellaneous Cash only), Revenue on Invoice or Tax Rate Code on Invoice (Adjustment, Earned Discount and Unearned Discount only)${c('glsrc')}.</p>
    <p>Tax Rate Code Source: None (tax follows the GL Account Source), Activity (the activity's asset or liability tax accounts) or Invoice (not for Miscellaneous Cash or Late Charges)${c('taxsrc')}.</p>`,
  config: `<table><tr><th>Activity type</th><th>Rule${c('types')}</th></tr>
    <tr><td>Adjustment</td><td>At least one required; Chargeback Adjustment needs accounts before chargebacks</td></tr>
    <tr><td>Miscellaneous Cash</td><td>At least one required; uses a distribution set</td></tr>
    <tr><td>Payments, Prepayments, Refund, Credit Card Chargeback</td><td>Only one active per business unit</td></tr>
    <tr><td>Refund, Credit Card Refund</td><td>At least one needed to process those refunds</td></tr>
    <tr><td>Late Charges</td><td>Needed for late charges as adjustments; separate one for penalties</td></tr>
    <tr><td>Bank Error, Bills Receivable Funds Recovery, Claim Investigation, Earned and Unearned Discount, Receipt Write-off, Short Term Debt</td><td>Used for their named activity</td></tr></table>
    <table><tr><th>Document event</th><th>Number assigned${c('seq')}</th></tr>
    <tr><td>Transactions</td><td>On save or complete, per the Document Number Generation Level system option</td></tr>
    <tr><td>Adjustments, receipts</td><td>When submitted</td></tr>
    <tr><td>Bills receivable</td><td>When completed</td></tr></table>`,
  flow: [['Activities', 'Types, accounts, tax'], ['Ledger', 'Sequencing By, enforce options'], ['Categories', 'Assign sequences'], ['AutoInvoice', 'Accounting Dates Out of Order']],
  example: `<p>Vision India enforces chronological order. Invoice 100 has accounting date 1 April. A manual invoice dated 31 March in the same sequence isn't created; through AutoInvoice it is rejected or its accounting date adjusted, depending on Accounting Dates Out of Order${c('seq')}.</p>`,
  gotchas: `<ul><li>Chronological sequencing covers invoices, credit memos and debit memos only${c('seq')}.</li>
    <li>You can't change the legal entity on a sequenced transaction, or delete sequenced transactions and receipts (unless Allow payment deletion lets you delete receipts and bills receivable)${c('seq')}.</li>
    <li>If an imported line already has a document number, AutoInvoice accepts it without validation${c('aiseq')}.</li>
    <li>Don't share sequences across ledgers or business units; keep separate transaction types per business unit${c('share')}.</li>
    <li>For adjustments to invoices with zero-amount revenue distributions, don't use Revenue on Invoice or Tax Rate Code on Invoice${c('glsrc')}.</li></ul>`,
  reports: `<p>Rejected AutoInvoice lines appear in the import errors${c('aiseq')}.</p>`,
  security: `<p>Sequencing is ledger setup; restrict it to implementers.</p>`,
  takeaways: `<ul><li>Activities supply accounts for non-transaction events.</li><li>Sequences follow the accounting date.</li><li>Chronological order needs all three ledger settings.</li></ul>`,
}));
})();
