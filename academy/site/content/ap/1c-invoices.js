// Section 1C (part 1): invoices ap-1c-1 to ap-1c-6.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const P = t => S('fappp', t), IP = t => S('faipp', t);
const SRC = {
  types: P('Invoice Types'),
  land: P('Invoices Landing Page'),
  comp: P('How Invoice Components Fit Together'),
  lines: P('Invoice Line Types'),
  dist: P('Invoice Distributions'),
  noman: P("Why can't I create a manual distribution?"),
  auto: P('Can I enter an invoice distribution for every type of invoice transaction?'),
  norev: P("Why can't I reverse an invoice distribution?"),
  dset: IP('Distribution Sets'),
  match: P('Matching Invoice Lines'),
  mif: P('Overview of Creating Invoices Using Match in Full'),
  frt: P('Freight and Miscellaneous Charge Allocations'),
  tax: P('Taxes on Invoices'),
  wht: P('Define Payables Setup for Withholding Tax'),
  sheet: { label: 'Using Payables Invoice to Pay 26D › Considerations for Creating Invoices in a Spreadsheet (PDF, chapter Invoices)', url: 'https://docs.oracle.com/en/cloud/saas/financials/26d/fappp/using-payables-invoice-to-pay.pdf' },
};

FFA.topics['ap-1c-1'] = T(['types'], c => ({
  learn: `<ul><li>The nine invoice types and when each is used.</li><li>Which types you enter and which Fusion generates.</li></ul>`,
  concept: `<table><tr><th>Type</th><th>Use</th><th>Who creates it</th></tr>
      <tr><td>Standard</td><td>Supplier invoice for goods or services${c('types')}</td><td>You</td></tr>
      <tr><td>Prepayment</td><td>Advance payment to a supplier; status after first validation is Unpaid${c('types')}</td><td>You</td></tr>
      <tr><td>Credit memo</td><td>Supplier's document giving you a credit${c('types')}</td><td>You</td></tr>
      <tr><td>Debit memo</td><td>Your record of a credit when the supplier doesn't send a credit memo${c('types')}</td><td>You</td></tr>
      <tr><td>Withholding tax</td><td>Invoice to a tax authority for tax withheld; manual only if Allow manual withholding is on${c('types')}</td><td>Automatic</td></tr>
      <tr><td>Interest</td><td>Interest on overdue invoices${c('types')}</td><td>Automatic</td></tr>
      <tr><td>Standard / credit memo invoice request</td><td>Non-PO invoice or credit from Supplier Portal, pending the requester's approval${c('types')}</td><td>Supplier</td></tr>
      <tr><td>Payment request</td><td>From Expenses or Receivables, to pay a payee who isn't a supplier${c('types')}</td><td>Other modules</td></tr></table>`,
  accounting: `<p>A standard invoice raises a liability; a credit or debit memo reduces it. A prepayment is an asset until it's applied to an invoice (1C.8).</p>`,
  example: `<p>Vision US returns two damaged monitors to Lakeside Office Supply. The supplier promises a credit but sends nothing, so the specialist enters a <b>debit memo</b> for USD 600 against the supplier. When the supplier later sends its own credit note, it would be entered as a <b>credit memo</b> instead.</p>`,
  gotchas: `<ul><li>Credit memo = the supplier's document; debit memo = yours. Don't enter both for the same credit.</li><li>You can't type a withholding tax invoice unless Allow manual withholding is enabled on Manage Tax Reporting and Withholding Tax Options${c('types')}.</li></ul>`,
  takeaways: `<ul><li>You enter standard, prepayment, credit and debit memos.</li><li>Fusion creates withholding and interest invoices.</li></ul>`,
}));

FFA.topics['ap-1c-2'] = T(['land', 'comp', 'sheet', 'match'], c => ({
  learn: `<ul><li>Where invoice entry starts.</li><li>When to use the page and when to use the spreadsheet.</li></ul>`,
  concept: `<p>Invoice work starts on the <b>Invoices landing page</b> (Payables › Invoices), whose infotiles show scanned, recent, on-hold, approval, prepayment and payment-due invoices${c('land')}. You create an invoice from the Create Invoice page or, for volume, with the <b>Create Invoice in Spreadsheet</b> task, which can also submit the import process${c('sheet')}.</p>`,
  process: `<ol><li>Header: supplier, invoice number, amount and payment terms${c('comp')}. If the invoice is for a PO, enter it in <b>Identifying PO</b> to default the legal entity and supplier${c('match')}.</li>
    <li>Lines: match to a PO or receipt, or enter item, freight and miscellaneous lines manually${c('comp')}.</li>
    <li>Save, then validate (1D).</li></ol>`,
  config: `<p><b>Use the spreadsheet</b> to speed up high-volume entry of simple invoices that don't need much validation, and for invoices with similar lines${c('sheet')}.</p>`,
  example: `<p>Vision India's specialist receives 60 monthly courier invoices with one line each. She keys them in Create Invoice in Spreadsheet, uploads them and submits import from the same workbook${c('sheet')}.</p>`,
  gotchas: `<ul><li>The Recent infotile shows invoices created or updated in the last 7 days, with a slice for those still needing validation${c('land')}.</li></ul>`,
  takeaways: `<ul><li>Page for detail, spreadsheet for volume.</li><li>Identifying PO saves typing on PO invoices.</li></ul>`,
}));

FFA.topics['ap-1c-3'] = T(['lines', 'dist', 'noman', 'auto', 'norev', 'dset'], c => ({
  learn: `<ul><li>Item, freight, miscellaneous and prepayment lines.</li><li>How distributions are created and changed.</li><li>Distribution sets with and without percentages.</li></ul>`,
  concept: `<p>Line types: <b>Item</b> (goods and services), <b>Freight</b> and <b>Miscellaneous</b> (can be allocated to item lines) and <b>Prepayment</b> (created automatically on application or unapplication). Tax and withholding sit in the Taxes section${c('lines')}.</p>
    <p>[[Invoice distribution|Distributions]] hold the accounting date, amount and distribution combination, and create the accounting entries${c('dist')}. They're created by matching, by a distribution set, by freight and miscellaneous allocation, or manually on Manage Distributions. Tax distributions are normally created at validation${c('dist')}.</p>`,
  config: `<table><tr><th>Distribution set type</th><th>Use</th></tr>
      <tr><td>100 percent</td><td>Known split, e.g. rent 70% sales, 30% admin; can include negative percentages${c('dset')}</td></tr>
      <tr><td>0 percent</td><td>Accounts known but amounts entered per invoice, e.g. split by monthly headcount${c('dset')}</td></tr></table>
    <p>Set a default distribution set on the supplier's site assignment, or choose one during entry. Distribution sets are for invoices not matched to POs, can carry income tax type, project and DFF values, and don't use tax codes${c('dset')}.</p>`,
  example: `<p>Vision US's office rent from an illustrative landlord uses a 100% set: 60% to cost centre 210 Sales, 40% to 310 Admin. A USD 10,000 invoice gets two distributions, 6,000 and 4,000, without typing either.</p>`,
  gotchas: `<ul><li>Changing a distribution's account on Manage Distributions doesn't change the line's default account${c('dist')}.</li>
    <li>You can't add a manual distribution to PO-matched, tax, corrected or allocated freight lines, or to invoices that are cancelled, selected for payment, in approval, or paid when adjustments to paid invoices aren't allowed${c('noman')}.</li>
    <li>Distributions are always generated for matched lines, prepayment applications, tax and withholding lines, corrections and interest invoices${c('auto')}.</li>
    <li>Variance and withholding distributions can't be reversed, nor can distributions on matched, corrected or tax lines${c('norev')}.</li></ul>`,
  takeaways: `<ul><li>Line = what; distribution = which account.</li><li>Distribution sets only for unmatched invoices.</li></ul>`,
}));

FFA.topics['ap-1c-4'] = T(['match', 'mif'], c => ({
  learn: `<ul><li>Matching to purchase orders, receipts, receipt charges and consumption advice.</li><li>When Match in Full is allowed.</li></ul>`,
  concept: `<p>Matching ties an invoice to a purchase order, receipt or consumption advice, so you pay only for what was ordered, received or consumed${c('match')}. It creates invoice lines from PO schedules and distributions from PO distributions, and updates billed quantities and amounts on the PO${c('match')}.</p>
    <table><tr><th>Match to</th><th>Why</th></tr>
      <tr><td>Purchase order</td><td>Pay against what was ordered; one invoice to many POs or many invoices to one PO${c('match')}</td></tr>
      <tr><td>Receipt</td><td>Avoid holds on partial shipments and reduce conversion rate variances; critical with periodic costing${c('match')}</td></tr>
      <tr><td>Receipt charges</td><td>Add freight, tax or miscellaneous charges to the item's cost without changing billed amounts on the PO${c('match')}</td></tr>
      <tr><td>Consumption advice</td><td>Pay for consigned items once used or owned${c('match')}</td></tr>
      <tr><td>Negative PO line</td><td>Apply a supplier credit, e.g. a trade-in${c('match')}</td></tr></table>`,
  process: `<ol><li>Enter the PO in Identifying PO${c('match')}.</li><li>On Match Invoice Lines, select schedules, receipts or distributions; only documents with the invoice's legal entity appear${c('match')}.</li><li>Or, if the supplier billed the whole PO, use <b>Match in Full</b>: enter the PO number, invoice date and invoice number${c('mif')}.</li></ol>`,
  accounting: `<p>Matched distributions take their accounts from the PO distributions${c('match')}. Matching to a schedule with several distributions prorates the amount across them; matching to specific distributions charges only those${c('match')}.</p>`,
  example: `<p>Vision US ordered 10 laptops; 6 arrived. The supplier invoices all 10. Matching to the receipt bills 6 now and avoids a quantity hold; the next invoice will match the second receipt.</p>`,
  gotchas: `<ul><li>Match in Full can't be used when the match option is receipt, the supplier or PO is self-billing, or the PO is already partly matched${c('mif')}.</li><li>Multiperiod accounting isn't supported on lines matched to POs with accrue at receipt; the receipt recognises the expense${c('match')}.</li></ul>`,
  takeaways: `<ul><li>Match to receipts for partial shipments.</li><li>Match in Full only for a full, unmatched PO.</li></ul>`,
}));

FFA.topics['ap-1c-5'] = T(['frt'], c => ({
  learn: `<ul><li>How to spread freight and miscellaneous charges over item lines.</li><li>All-lines vs specific-lines allocation.</li></ul>`,
  concept: `<p>Allocating a freight or miscellaneous charge links it to the cost of the item lines. The resulting distributions can use the same accounts as the items, and periodic costing uses the allocation for full item cost${c('frt')}.</p>`,
  process: `<ol><li><b>Allocate All Lines</b>: the charge, less inclusive tax, is spread across all item lines${c('frt')}.</li><li><b>Allocate Specific Lines</b>: pick lines, or give an amount or percentage per line${c('frt')}.</li></ol>`,
  example: `<p>Oracle's example: an invoice of USD 110 has item lines of 75 and 25 and freight of 10. Allocate All Lines creates freight distributions of 7.50 and 2.50${c('frt')}. Vision US uses the same approach for courier charges on laptop invoices.</p>`,
  gotchas: `<ul><li>Tax is calculated automatically when you choose an allocation action, to work out inclusive tax${c('frt')}.</li><li>Saved allocations can be changed only until distributions are generated${c('frt')}.</li><li>Adding freight cost to the item or PO line needs Landed Cost Management setup${c('frt')}.</li></ul>`,
  takeaways: `<ul><li>Allocate charges so item cost is complete.</li><li>Change allocations before distributions exist.</li></ul>`,
}));

FFA.topics['ap-1c-6'] = T(['tax', 'wht'], c => ({
  learn: `<ul><li>How Payables uses Oracle Fusion Tax.</li><li>How automatic withholding works and when it doesn't.</li><li>Withholding invoices and reports.</li></ul>`,
  concept: `<p>Payables uses Oracle Fusion Tax to calculate tax on invoices: self-assessed, recoverable and nonrecoverable, inclusive and exclusive, withholding, exemptions and exceptions. Payables itself supports US 1099 income tax${c('tax')}.</p>
    <p><b>Withholding</b>: some suppliers' invoices need tax withheld and paid to a tax authority. The Calculation Point option decides whether withholding uses the invoice amount (at validation) or the payment amount (at payment)${c('wht')}.</p>`,
  process: `<ol><li>Enable Apply Withholding on Manage Tax Reporting and Withholding Tax Options${c('wht')}.</li><li>Create each tax authority as a supplier with type Tax Authority${c('wht')}.</li><li>Create withholding tax codes and classifications; set supplier withholding details; add certificates for rate exceptions${c('wht')}.</li><li>On invoice lines, accept or change the withholding tax classification${c('wht')}.</li></ol>`,
  accounting: `<p>Oracle's example: a USD 100 invoice with 20 withholding gets a −20 withholding tax line, so the installment's unpaid amount is 80${c('wht')}. The 20 is then owed to the tax authority, through a withholding invoice created at validation or payment depending on Tax Invoice Creation Point${c('wht')}.</p>`,
  example: `<p>Vision India deducts TDS on Sunrise IT Services' ₹1,00,000 service invoice at 10% (illustrative rate). With withholding at invoice validation, validation creates a −₹10,000 withholding line; Vision India pays the supplier ₹90,000 and the tax authority ₹10,000.</p>`,
  gotchas: `<ul><li>Automatic withholding is calculated only once${c('wht')}.</li><li>It isn't calculated for a tax once you enter a manual withholding line for it, or for manual payments and refunds when withholding is at payment${c('wht')}.</li></ul>`,
  reports: `<p>Withholding Tax Reports by Invoice, Payment and Supplier; Payables Withholding Tax by Tax Authority Report; Payables Withholding Tax Letter${c('wht')}.</p>`,
  takeaways: `<ul><li>Fusion Tax calculates invoice tax at validation.</li><li>Withholding at validation or payment, set by Calculation Point.</li></ul>`,
}));
})();
