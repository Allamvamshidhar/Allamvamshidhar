// Section 1C (part 2): invoices ap-1c-7 to ap-1c-12.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const P = t => S('fappp', t), IP = t => S('faipp', t);
const SRC = {
  terms: P('Payment Terms'),
  tdays: IP('Example of Creating Payment Terms Based on Days'),
  inst: P('Invoice Installments'),
  recalc: P('How Invoice Installments Are Recalculated'),
  pre: P('Prepayments'),
  prepo: P('Can I match a prepayment to a purchase order?'),
  perm: P('Can I change a permanent prepayment invoice to temporary?'),
  corr: P('Invoice Corrections'),
  pcorr: P("What's a price correction?"),
  rec: P('Example of Creating Recurring Invoices'),
  recno: P('What happens if I create recurring invoices for a Payables period with a status of Never Opened?'),
  imp: P('How Payables Standard Invoice Import Data Is Processed'),
  ihdr: P('Invoice Open Interface Table AP_INVOICES_INTERFACE'),
  ilin: P('Invoice Open Interface Table AP_INVOICE_LINES_INTERFACE'),
  irep: P('Import Payables Invoices Report'),
  xml: P('How Electronic Invoices Are Processed'),
  portal: P('Enhanced Invoicing Through the Supplier Portal'),
  idr: P('Intelligent Document Recognition'),
  idrcfg: P('Overview of IDR Configuration'),
  idropt: P('Manage Intelligent Document Recognition Options'),
  idrinfo: P('Useful Information About IDR'),
  route: P('Routing Incomplete Invoices'),
  incomp: P("What's an incomplete invoice?"),
};

FFA.topics['ap-1c-7'] = T(['terms', 'tdays', 'inst', 'recalc'], c => ({
  learn: `<ul><li>How payment terms create installments.</li><li>The four due-date methods.</li><li>Where an invoice gets its default terms, and when installments are recalculated.</li></ul>`,
  concept: `<p>[[Payment terms]] create invoice [[Installment|installments]] automatically. Each term line creates one installment, defined as a percentage or a fixed amount, with a due date and up to three discounts${c('terms')}. Terms are assigned to reference data sets so business units can share them${c('terms')}.</p>
    <p>An installment holds the due dates, amounts and other payment information. Fusion works them out from the invoice's payment terms and <b>terms date</b>: Net 30 means due 30 days after the terms date${c('inst')}.</p>`,
  config: `<table><tr><th>Due-date method</th><th>How it works</th></tr>
      <tr><td>Fixed Date</td><td>A specific day, month and year${c('terms')}</td></tr>
      <tr><td>Days</td><td>Days added to the terms date${c('terms')}</td></tr>
      <tr><td>Calendar</td><td>Due date assigned to the Payables calendar period that holds the terms date, e.g. to avoid weekends. Due dates only, not discount dates${c('terms')}</td></tr>
      <tr><td>Day of Month</td><td>Day of Month + Cutoff Day + Months Ahead. Enter 31 for the last day of any month${c('terms')}</td></tr></table>
    <p>You create terms on the <b>Manage Payment Terms</b> page by adding a row per installment with Due Percent, Days, First Discount Percent and First Discount Days${c('tdays')}.</p>`,
  process: `<ol><li>Default terms: from the <b>Identifying PO</b>; if none, from the supplier site; if the site has none, from Manage Invoice Options. You can override them on any invoice${c('terms')}.</li>
    <li>Installments are created from the terms and terms date${c('inst')}.</li>
    <li>If needed, split an installment: a new one is created for half the gross amount, and you edit its dates and amount${c('inst')}.</li>
    <li>Place or release a hold on an installment; held installments can't be paid${c('inst')}.</li></ol>`,
  flow: [['Terms default', 'PO › supplier site › invoice options'], ['Terms date', 'Start of the count'], ['Installments', 'One per term line'], ['Payment', 'Selected by due or discount date']],
  example: `<p>Vision Gulf uses a Day of Month term: Day of Month 15, Cutoff Day 11, Months Ahead 0. Following Oracle's rule, an invoice with terms date 10 March is due 15 March; one dated 12 March is past the cutoff and is due 15 April${c('terms')}.</p>
    <p>Vision US's term "3 instalments" has 40% due in 10 days (5% discount within 7), 35% in 20 days (3% within 15) and 25% in 30 days (2% within 25)${c('tdays')}.</p>`,
  usecases: `<ul><li>Pay-on-the-15th cycles: Day of Month terms.</li><li>Milestone payments: percentage term lines.</li><li>Early-payment discounts: discount percent and days on each line.</li></ul>`,
  gotchas: `<ul><li>Change the payment terms on an invoice and its installments are recalculated, so you must re-enter any manual installment changes${c('terms')}.</li>
    <li>Recalculation uses the latest applicable start date and the more favourable terms, compared by the terms' rank. It doesn't happen if you've edited or split any installment manually${c('recalc')}.</li>
    <li>You can't split or hold an installment that's paid, partly paid, already on hold or selected in a payment process request${c('inst')}.</li>
    <li>Calendar-based terms fail if no Payables calendar period covers the terms date${c('terms')}.</li></ul>`,
  takeaways: `<ul><li>Terms → installments → payment dates.</li><li>Defaults flow PO, then site, then invoice options.</li><li>Manual installment edits stop recalculation.</li></ul>`,
}));

FFA.topics['ap-1c-8'] = T(['pre', 'prepo', 'perm'], c => ({
  learn: `<ul><li>Temporary and permanent prepayments.</li><li>Applying, inclusive versus exclusive, and unapplying.</li></ul>`,
  concept: `<p>A [[Prepayment]] is an advance paid to a supplier before goods or services arrive. In Payables it's an invoice type that you later apply to an invoice to reduce the amount due. It must be fully paid before you can apply it${c('pre')}.</p>
    <table><tr><th>Allow prepayment application</th><th>Classified as</th><th>Example</th></tr>
      <tr><td>Enabled</td><td>Temporary: available to apply${c('pre')}</td><td>Catering deposit to a hotel</td></tr>
      <tr><td>Disabled</td><td>Permanent: can't be applied${c('pre')}</td><td>Lease deposit with no invoice expected</td></tr></table>`,
  process: `<ol><li>Create an invoice with type <b>Prepayment</b>${c('pre')}.</li>
    <li>Validate, approve and pay it in full${c('pre')}.</li>
    <li>When the supplier's invoice arrives, apply the prepayment. Fusion adds a prepayment application line with distributions, updates the amount paid and reduces the prepayment's available amount${c('pre')}.</li>
    <li>If it was applied to the wrong invoice, unapply it; it becomes available again${c('pre')}.</li></ol>`,
  accounting: `<p>Applying adds prepayment application distributions to the invoice${c('pre')}. Paying the prepayment first records it as an asset, and applying it moves that amount against the liability: Dr Liability / Cr Prepaid; unapplying reverses it. ✓ Checked in a test instance (Dec 2026).</p>`,
  config: `<p>On <b>Manage Invoice Options</b> you set prepayment options, for example whether available prepayments are shown during invoice entry${c('pre')}.</p>`,
  flow: [['Prepayment invoice', 'Type Prepayment'], ['Pay in full', 'Required before applying'], ['Invoice arrives', 'Standard invoice'], ['Apply', 'Inclusive or exclusive'], ['Unapply', 'If applied by mistake']],
  example: `<p>Vision India pays Sunrise IT Services an INR 2,00,000 advance as a temporary prepayment. The supplier's INR 5,00,000 invoice already deducts the advance and its tax, so the specialist applies the prepayment with <b>Included on Invoice</b> (inclusive)${c('pre')}. If the invoice had shown the full INR 5,00,000, an exclusive application would reduce the unpaid amount by INR 2,00,000${c('pre')}.</p>`,
  usecases: `<ul><li>Advances to new or overseas suppliers.</li><li>Security and lease deposits (permanent).</li><li>PO-matched advances, where application updates PO quantities${c('pre')}.</li></ul>`,
  gotchas: `<ul><li>An unpaid or partly paid prepayment can't be applied${c('pre')}.</li>
    <li>The payment currency can differ, but the invoice and prepayment must share the same <b>invoice</b> currency${c('pre')}.</li>
    <li>A PO-matched prepayment can only be applied to an invoice with at least one line matched to the same PO${c('prepo')}.</li>
    <li>Permanent can't be changed back to temporary: cancel the prepayment (after cancelling its payment workflows) and create a new one with Allow prepayment application enabled${c('perm')}.</li>
    <li>Inclusive means the supplier already deducted it; applying it as exclusive as well takes the deduction twice.</li></ul>`,
  reports: `<p>Prepayment Remittance Notice lists prepayments applied to supplier invoices${c('pre')}.</p>`,
  takeaways: `<ul><li>Pay in full, then apply.</li><li>Allow prepayment application decides temporary or permanent.</li><li>Inclusive = already deducted by the supplier.</li></ul>`,
}));

FFA.topics['ap-1c-9'] = T(['corr', 'pcorr'], c => ({
  learn: `<ul><li>Price, quantity and amount corrections.</li><li>Which document type each correction needs.</li></ul>`,
  concept: `<p>A correction adjusts an invoice matched to PO schedules, distributions, receipts or consumption advice, or the amount of an unmatched invoice. The correction is the difference between the old and new value: a 10 USD price cut gives a -10 USD correction${c('corr')}. The PO line type, amount-based or quantity-based, decides which corrections a matched invoice allows${c('corr')}.</p>
    <table><tr><th>Correction</th><th>Adjusts</th><th>Decrease</th><th>Increase</th></tr>
      <tr><td>Price</td><td>Unit price; billed quantity on the PO unchanged${c('corr')}</td><td>Credit or debit memo</td><td>Standard invoice</td></tr>
      <tr><td>Quantity</td><td>Quantity; PO unit price unchanged${c('corr')}</td><td colspan="2">Credit or debit memo</td></tr>
      <tr><td>Amount</td><td>Service-based PO/receipt matches, or unmatched invoices${c('corr')}</td><td>Credit or debit memo</td><td>Standard invoice</td></tr></table>`,
  process: `<ol><li>Create the credit memo, debit memo or standard invoice for the difference.</li><li>Validate.</li></ol>`,
  accounting: `<p>Oracle's price example: a PO at 10 USD, an invoice paid at 12 USD for 5 units gives an invoice price variance of 10 USD; a -2 USD credit memo price correction offsets it${c('corr')}.</p>`,
  example: `<p>Vision US paid Lakeside Office Supply for 200 chairs at USD 100. Ten are defective and returned, so the specialist creates a debit memo quantity correction for -10 at USD 100, and billed quantity on the PO drops accordingly${c('corr')}.</p>`,
  usecases: `<ul><li>Supplier retro price reduction: price correction.</li><li>Return to supplier: quantity correction.</li><li>Service fee renegotiated: amount correction.</li></ul>`,
  gotchas: `<ul><li>A price correction is itself a supplier invoice that adjusts the unit price of a matched invoice${c('pcorr')}.</li><li>Price corrections never change billed quantity; quantity corrections never change unit price${c('corr')}.</li><li>You can allocate PO distributions for quantity corrections${c('corr')}.</li></ul>`,
  takeaways: `<ul><li>Correction = the difference, not the full value.</li><li>Decreases use memos; price and amount increases use a standard invoice.</li></ul>`,
}));

FFA.topics['ap-1c-10'] = T(['rec', 'recno'], c => ({
  learn: `<ul><li>Creating a year of invoices from one spreadsheet row.</li><li>The calendar the process needs.</li></ul>`,
  concept: `<p>Recurring invoices cover regular charges where the supplier sends no invoice, such as rent. Oracle's example uses a Payables calendar of type General Purpose with a monthly period frequency and a distribution set to spread the cost${c('rec')}.</p>`,
  process: `<ol><li>Invoices landing page › <b>Create Recurring Invoices</b>; the spreadsheet opens and you sign in${c('rec')}.</li>
    <li>Enter Business Unit, Invoice Number, Invoice Amount, Supplier, Supplier Site, Invoice Currency, Calendar Name, From Period, To Period and Distribution Set${c('rec')}.</li>
    <li>Click <b>Create Recurring Invoices</b> and check the Template Row Status column and the confirmation${c('rec')}.</li>
    <li>Validate from Manage Invoices or with the Validate Payables Invoices process${c('rec')}.</li></ol>`,
  config: `<table><tr><th>Field</th><th>Example value</th></tr>
      <tr><td>Calendar Name</td><td>Monthly (a General Purpose Payables calendar)${c('rec')}</td></tr>
      <tr><td>From / To Period</td><td>Twelve monthly periods${c('rec')}</td></tr>
      <tr><td>Distribution Set</td><td>Rent Expense${c('rec')}</td></tr></table>`,
  example: `<p>Vision US pays an illustrative landlord USD 12,000 a month on a one-year lease. One row with Invoice Number RENT, calendar Monthly and periods Jan-27 to Dec-27 creates twelve invoices coded by the Rent Expense distribution set${c('rec')}.</p>`,
  gotchas: `<ul><li>If an invoice falls in a Payables period that's <b>Never Opened</b>, it gets a closed period hold; open the period and validate to release it${c('recno')}.</li></ul>`,
  takeaways: `<ul><li>One row, many invoices.</li><li>Needs a periodic Payables calendar.</li><li>Still validate the created invoices.</li></ul>`,
}));

FFA.topics['ap-1c-11'] = T(['imp', 'ihdr', 'ilin', 'irep', 'xml'], c => ({
  learn: `<ul><li>How invoices reach the open interface tables.</li><li>The Import Payables Invoices parameters.</li><li>Finding and fixing rejections.</li></ul>`,
  concept: `<p>The <b>Import Payables Invoices</b> process builds invoices from records in the Payables open interface tables. Headers go to <b>AP_INVOICES_INTERFACE</b> and lines to <b>AP_INVOICE_LINES_INTERFACE</b>, linked by INVOICE_ID${c('ihdr')}${c('ilin')}. Records come from the FBDI template <b>PayablesStandardInvoiceImportTemplate.xlsm</b>, the invoice spreadsheet, or B2B XML invoices${c('imp')}${c('ihdr')}.</p>`,
  process: `<ol><li>Fill the FBDI template, keeping the column order and not deleting columns (hide unused ones)${c('imp')}.</li>
    <li>Load it with <b>Load Interface File for Import</b>${c('imp')}.</li>
    <li>Run Import Payables Invoices with the source and parameters below${c('imp')}.</li>
    <li>Review the <b>Import Payables Invoices Report</b>: successful invoices and rejection reasons${c('irep')}.</li>
    <li>Fix rejections in the <b>Correct Import Errors</b> spreadsheet and resubmit${c('xml')}.</li>
    <li>Validate and account the imported invoices${c('xml')}.</li></ol>`,
  config: `<table><tr><th>Parameter</th><th>What it does</th></tr>
      <tr><td>Business unit, Ledger</td><td>Scope of the run${c('imp')}</td></tr>
      <tr><td>Source</td><td>External for FBDI loads${c('imp')}; B2B XML invoice for supplier XML${c('xml')}</td></tr>
      <tr><td>Import Set</td><td>Limits a run to one set; separate sets for the same source cut processing time${c('imp')}</td></tr>
      <tr><td>Invoice Group</td><td>Spreadsheet source needs the spreadsheet's group name${c('imp')}</td></tr>
      <tr><td>Hold, Hold Reason</td><td>Puts every imported invoice on a hold${c('imp')}</td></tr>
      <tr><td>Accounting Date</td><td>Used where the header and line have none; else the Accounting Date Basis option applies${c('imp')}</td></tr>
      <tr><td>Purge</td><td>Deletes successful records for the business unit, source and import set${c('imp')}</td></tr>
      <tr><td>Calculate Tax During Import</td><td>Y rejects invoices that carry manual tax lines; N accepts them${c('imp')}</td></tr>
      <tr><td>Attachments</td><td>URL attachments only (HTTP/HTTPS); no files in the template${c('imp')}</td></tr></table>`,
  flow: [['FBDI / spreadsheet / XML', 'Source data'], ['Interface tables', 'Header + lines'], ['Import Payables Invoices', 'Validates and creates'], ['Report', 'Successes and rejections'], ['Correct Import Errors', 'Fix and resubmit']],
  example: `<p>Vision India migrates 4,000 open invoices from its legacy system. The team splits them into import sets by state, loads the template and runs import per set in parallel with Source External${c('imp')}. Twelve rejections for duplicate invoice numbers are fixed in Correct Import Errors${c('ihdr')}${c('xml')}.</p>`,
  usecases: `<ul><li>Data conversion at go-live.</li><li>Interfaces from third-party scanning or procurement tools.</li><li>Supplier XML through Oracle Business Network${c('xml')}.</li></ul>`,
  gotchas: `<ul><li>Leave INVOICE_NUM blank and the system date becomes the invoice number; duplicates for a supplier are rejected${c('ihdr')}.</li>
    <li>Reordering or deleting template columns makes the load fail${c('imp')}.</li>
    <li>For B2B XML, supplier-caused rejections are emailed to the supplier and don't appear in Correct Import Errors; if the payload has no supplier email, nothing is sent${c('xml')}.</li>
    <li>One XML message must come from one supplier and site; tax-only invoices aren't supported${c('xml')}.</li></ul>`,
  reports: `<p>Import Payables Invoices Report: generated by the import process, lists imported invoices and rejection reasons${c('irep')}.</p>`,
  takeaways: `<ul><li>Load the template, then import.</li><li>Import Set splits big loads.</li><li>Always read the import report.</li></ul>`,
}));

FFA.topics['ap-1c-12'] = T(['idr', 'idrcfg', 'idropt', 'idrinfo', 'route', 'incomp', 'portal'], c => ({
  learn: `<ul><li>How Intelligent Document Recognition turns emailed invoices into Payables invoices.</li><li>Setting up IDR.</li><li>Handling incomplete invoices and Supplier Portal invoices.</li></ul>`,
  concept: `<p><b>Intelligent Document Recognition (IDR)</b> extracts data from emailed invoices, creates the invoices and imports them into Payables. It learns from your corrections, so recognition gets better for each supplier over time${c('idr')}.</p>
    <p>An <b>incomplete invoice</b> is one created from an image with invalid or missing data${c('incomp')}.</p>`,
  process: `<ol><li>Emails with invoice attachments arrive in the IDR inbox${c('idr')}.</li>
    <li>IDR extracts the data${c('idr')}.</li>
    <li>Invoices appear in the <b>Scanned Information</b> tile as <b>Incomplete</b> (needs attention) or <b>Not Validated</b> (all expected fields recognized)${c('idr')}.</li>
    <li>Correct incomplete invoices in the Interactive Viewer; IDR learns from it${c('idr')}.</li></ol>`,
  config: `<p>Four setup steps: configure scanners, review IDR options, confirm the email accounts, then send and verify invoices${c('idrcfg')}.</p>
    <table><tr><th>Setting</th><th>Detail</th></tr>
      <tr><td>Navigation</td><td>Setup and Maintenance › Financials › Payables › Manage Intelligent Document Recognition Options${c('idropt')}</td></tr>
      <tr><td>Activate</td><td>Until first saved, the buttons read Activate / Activate and Close; activating starts supplier synchronization and sets Status to Active${c('idropt')}</td></tr>
      <tr><td>Image Email</td><td>The unique address Oracle assigns; Oracle recommends a corporate mailbox that forwards to it${c('idropt')}</td></tr>
      <tr><td>Scanner</td><td>TIFF or PDF, CCITT Group IV at 300 DPI, Letter or A4${c('idrcfg')}</td></tr>
      <tr><td>Supported</td><td>Standard invoices and credit memos; .pdf, .tif, .tiff, .png among the file types${c('idrinfo')}</td></tr></table>`,
  flow: [['Supplier email', 'To corporate mailbox'], ['Forward to IDR', 'Image Email'], ['Extraction', 'Scanned Information tile'], ['Incomplete?', 'Routed to AP specialists'], ['Correct and submit', 'IDR learns']],
  example: `<p>Vision US asks suppliers to send invoices to a company AP mailbox, which forwards to its IDR address${c('idropt')}. A utility bill comes in without a recognizable supplier site, so it lands as Incomplete and is routed to the AP specialists, who pick the site in the viewer${c('route')}.</p>`,
  usecases: `<ul><li>Removing manual keying of paper and PDF invoices.</li><li>Letting suppliers key their own invoices in the Supplier Portal, where they can save, change, cancel or delete them before submitting${c('portal')}.</li></ul>`,
  gotchas: `<ul><li>Supplier changes take at least 24 hours to reach IDR; suppliers resync every 24 hours, so allow for it when testing${c('idropt')}.</li>
    <li>Native, computer-generated PDFs read more accurately than scans${c('idrcfg')}.</li>
    <li>A supplier can't delete a Portal invoice once a document sequence is applied, or once it's matched to a PO and the lines are saved${c('portal')}.</li></ul>`,
  security: `<p>Users with the Edit Payables Invoice or Create Payables Invoice privilege get incomplete invoices automatically. The predefined routing task is <b>FinAPIncompleteInvoiceHold</b>, which routes to the AP Specialist and AP Supervisor job roles. Editing the rule in the BPM Worklist needs the Manage Financial Applications Workflow Rules privilege, through Manage Task Configurations for Financials${c('route')}.</p>`,
  takeaways: `<ul><li>Email in, invoice out, with learning.</li><li>Incomplete invoices route to AP specialists and supervisors.</li><li>Allow 24 hours for supplier sync.</li></ul>`,
}));
})();
