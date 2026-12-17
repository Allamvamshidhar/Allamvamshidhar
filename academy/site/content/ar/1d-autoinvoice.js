// Section 1D (AutoInvoice): ar-1d-1 to ar-1d-4.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const U = t => S('faofc', t), I = t => S('fairp', t);
const SRC = {
  ext: U('AutoInvoice Import and External Data'),
  proc: U('How AutoInvoice Processes Data During Import'),
  val: U('AutoInvoice Validations on Imported Data'),
  prep: I('AutoInvoice Data Preparation'),
  exec: U('AutoInvoice Execution Report'),
  corr: U('How You Correct AutoInvoice Errors'),
  exc: U("What's the difference between AutoInvoice exceptions and unprocessed lines?"),
  rejinv: U('Why did AutoInvoice reject the invoice?'),
  fewer: U('Why did AutoInvoice process fewer lines than were selected?'),
  purge: U('When does AutoInvoice purge processed data?'),
  rejtrx: I('Why did AutoInvoice reject transactions?'),
  dupno: I('Why did AutoInvoice create transactions with duplicate transaction numbers?'),
  cm: U('AutoInvoice Import and Credit Memos'),
  dist: U('AutoInvoice Import and Transaction Distributions'),
  tff: U('AutoInvoice and Transaction Flexfields'),
  acd: U('Accounting Date Derivation During AutoInvoice Import'),
  grp: I('AutoInvoice Grouping Rule Attributes'),
  lor: I('AutoInvoice Line Ordering Rule Transaction Attributes'),
  grpex: I('Example of an AutoInvoice Grouping Rule'),
  grpno: I("What happens if AutoInvoice processes a transaction class that's not defined for a grouping rule?"),
  lorq: I('When does a grouping rule need a line ordering rule?'),
};

FFA.topics['ar-1d-1'] = T(['proc', 'ext', 'val', 'prep'], c => ({
  learn: `<ul><li>What AutoInvoice does and where its data comes from.</li><li>The three phases: validation, grouping, transfer.</li><li>Setup AutoInvoice needs.</li></ul>`,
  usecases: `<ul><li>Billing sales orders from Order Management or projects from Project Management.</li><li>Loading invoices from a legacy or third-party billing system.</li></ul>`,
  concept: `<p>Import AutoInvoice creates invoices, debit memos, credit memos and on-account credits from Project, Distributed Order Orchestration and non-Oracle systems${c('proc')}. External data is loaded with the AutoInvoice FBDI spreadsheet and Load Interface File for Import into interface tables (lines, sales credits, distributions; plus contingencies and errors)${c('ext')}.</p>`,
  process: `<ol><li>Fill the AutoInvoice template; don't reorder or delete columns${c('proc')}.</li>
    <li>Run Load Interface File for Import with import process Import AutoInvoice${c('proc')}.</li>
    <li>Run Import AutoInvoice with an <b>Imported</b> transaction source; optionally limit by Business Unit${c('proc')}${c('val')}.</li>
    <li><b>Validation</b>: line-level data plus checks that don't need grouping (for example transaction types, one freight account per freight line)${c('proc')}.</li>
    <li><b>Grouping</b>: lines grouped into transactions by the grouping rule and ordered by the line ordering rule; header data validated${c('proc')}.</li>
    <li><b>Transfer</b>: transactions moved to Receivables and validated${c('proc')}.</li></ol>`,
  flow: [['Load', 'FBDI → interface tables.'], ['Validate', 'Setup values, numbering, precision, cross-validation.'], ['Group', 'Grouping and line ordering rules.'], ['Transfer', 'Receivables transactions; failures stay in interface.']],
  config: `<table><tr><th>Setting</th><th>Why it matters</th></tr>
    <tr><td>AutoAccounting</td><td>Required even if you pass distributions${c('proc')}</td></tr>
    <tr><td>Item Validation Organization (system option)</td><td>Required even without inventory items${c('proc')}</td></tr>
    <tr><td>Receipt Handling for Credits (source)</td><td>On Account or Refund for credits against paid invoices${c('proc')}</td></tr>
    <tr><td>Purge interface tables, Log File Message Level (0–5), Accounting Dates Out of Order (system options)</td><td>Housekeeping, log detail, sequencing behaviour${c('prep')}</td></tr></table>`,
  example: `<p>Vision US imports a legacy system's daily billing. Before go-live it adds missing units of measure, currencies, segment values, tax rates, payment terms, transaction types and sources, as Oracle's data checklist lists${c('prep')}.</p>`,
  gotchas: `<ul><li>Standard validations: setup values defined, transaction numbering unique in the document sequence, currency precision, cross-validation between columns${c('val')}.</li>
    <li>Without Receipt Handling for Credits, a credit memo against a paid invoice whose type allows natural application only is rejected: unapply the receipt and rerun${c('val')}.</li>
    <li>Multiple header freight lines must share one freight account or the invoice is rejected; with freight AutoAccounting based on Standard Lines, no header freight is allowed${c('proc')}.</li>
    <li>For conversion type User, the conversion rate must be supplied${c('proc')}.</li></ul>`,
  takeaways: `<ul><li>Load → validate → group → transfer.</li><li>AutoAccounting and Item Validation Organization are required.</li><li>Only Imported sources work with AutoInvoice.</li></ul>`,
}));

FFA.topics['ar-1d-2'] = T(['corr', 'exec', 'exc', 'rejinv', 'rejtrx', 'dupno', 'fewer', 'purge'], c => ({
  learn: `<ul><li>Where to see AutoInvoice errors and fix them.</li><li>Why whole invoices are rejected.</li><li>Purge rules.</li></ul>`,
  usecases: `<ul><li>The morning check of last night's import.</li></ul>`,
  concept: `<p>Lines that fail validation stay in the interface tables. Fix them and rerun AutoInvoice${c('corr')}. <b>Exceptions</b> are lines that failed validation; <b>unprocessed lines</b> are all lines not transferred, including exceptions and lines with no status${c('exc')}.</p>`,
  process: `<ol><li>Review the AutoInvoice Execution Report: counts per run, failed lines, totals by class and currency${c('exec')}.</li>
    <li>Open the Manage AutoInvoice Lines workbook, or click a Number of Exceptions link in the Import Exceptions infotile${c('corr')}.</li>
    <li>Edit or flag rows for deletion; the Import Errors column shows the reason. You can't add new transactions in the workbook${c('corr')}.</li>
    <li>Click Save and Run AutoInvoice${c('corr')}.</li></ol>`,
  config: `<table><tr><th>Invalid Line (transaction source)</th><th>Effect${c('rejtrx')}</th></tr>
    <tr><td>Reject Invoice</td><td>One bad line rejects every line of that invoice.</td></tr>
    <tr><td>Create Invoice</td><td>Only the bad line is rejected; the invoice is created from the rest.</td></tr></table>`,
  example: `<p>Vision India's import shows 3 exceptions. One invoice has an invalid tax rate code, so the whole invoice was rejected${c('rejinv')}. The specialist corrects the code in the workbook and clicks Save and Run AutoInvoice${c('corr')}.</p>`,
  gotchas: `<ul><li>An invalid tax rate code on any line rejects the whole invoice${c('rejinv')}.</li>
    <li>Duplicate transaction numbers can surface after grouping, for example same number but different currencies split into two invoices that both fail${c('dupno')}.</li>
    <li>If a credit memo is selected before its invoice in the same run, it stays unprocessed without error and is picked up next run${c('fewer')}.</li>
    <li>Updating unprocessed lines from Order Management, Project Management or Subscriptions needs the Update AutoInvoice Interface Lines privilege, and those lines can never be purged${c('exc')}${c('purge')}.</li>
    <li>With Purge interface tables on, processed lines purge automatically; a manual purge removes processed and unprocessed lines (except upstream Oracle lines)${c('purge')}.</li></ul>`,
  reports: `<p>AutoInvoice Execution Report${c('exec')}; Invoices Posted to Suspense Report (see <a href="#t--ar--ar-1c-6">transaction reports</a>).</p>`,
  takeaways: `<ul><li>Fix in the workbook, then Save and Run AutoInvoice.</li><li>Invalid Line setting decides whole-invoice rejection.</li></ul>`,
}));

FFA.topics['ar-1d-3'] = T(['cm', 'dist', 'tff', 'acd'], c => ({
  learn: `<ul><li>Importing credit memos.</li><li>Passing distributions vs using AutoAccounting.</li><li>Transaction flexfields.</li><li>How the accounting date is derived.</li></ul>`,
  usecases: `<ul><li>Importing returns from a legacy system as credit memos.</li><li>Passing pre-built accounts from a billing engine.</li></ul>`,
  concept: `<p><b>Transaction flexfields</b> identify imported lines. The Line Transaction Flexfield is required and unique per line; Reference (credit memo → invoice) and Link-To (tax/freight → line) use the same structure; the Invoice Transaction Flexfield holds header segments only${c('tff')}.</p>`,
  process: `<p><b>Credit memos</b>${c('cm')}:</p>
    <ul><li>On-account: leave the reference columns blank.</li>
    <li>Against an invoice: reference the invoice line by ID or by its line transaction flexfield and context.</li>
    <li>Against invoices with rules: credit method LIFO, PRORATE or UNIT (UNIT rejects quantities above the invoice line's).</li>
    <li>Against invoices without rules: accounting date from the interface, else the Default Date parameter; must be in an Open or Future period and on or after the invoice's.</li></ul>
    <p><b>Distributions</b>: pass segment values or code combination IDs (per the source's Accounting Flexfield option), or leave distributions blank for AutoAccounting${c('dist')}.</p>`,
  config: `<p><b>Accounting date, invoices without rules</b>${c('acd')}:</p>
    <ol><li>Interface date if in an open or future-enterable period.</li><li>Derive date = No → Default Date parameter.</li><li>Derive date = Yes → ship date, else sales order date, else Default Date.</li><li>Date in a closed period and Accounting Date in a Closed Period = Adjust → first date of the next open or future period.</li></ol>
    <p>In Advance invoicing rule: interface date, else earliest rule start date. In Arrears: latest derived line end date${c('acd')}.</p>`,
  example: `<p>Vision Gulf imports a return against an invoice with a 12-month revenue scheduling rule and sets the credit method to PRORATE, spreading the credit across all periods${c('cm')}.</p>`,
  gotchas: `<ul><li>The credit memo's and invoice's transaction types must have the same Open Receivable setting, or the credit memo is rejected${c('cm')}.</li>
    <li>You can't apply a credit memo to a chargeback with AutoInvoice${c('cm')}.</li>
    <li>Dynamic insertion of code combinations needs segment values, not IDs${c('dist')}.</li>
    <li>AutoAccounting based on Salesperson needs sales credit rows for every line, even if Require Salesperson is off${c('dist')}.</li>
    <li>If no transaction date is passed, the derived accounting date becomes the transaction date${c('acd')}.</li></ul>`,
  takeaways: `<ul><li>Line Transaction Flexfield is mandatory.</li><li>Credit methods for rules: LIFO, PRORATE, UNIT.</li><li>Derive date and closed-period settings on the source drive the accounting date.</li></ul>`,
}));

FFA.topics['ar-1d-4'] = T(['grp', 'grpex', 'grpno', 'lor', 'lorq', 'prep'], c => ({
  learn: `<ul><li>Mandatory and optional grouping attributes.</li><li>How the grouping rule is chosen.</li><li>Line ordering rules.</li></ul>`,
  usecases: `<ul><li>One invoice per sales order instead of one per bill-to.</li><li>Printing lines in sales order line order.</li></ul>`,
  concept: `<p>Lines go on the same transaction only if all attributes in the grouping rule match. Mandatory attributes (for example transaction number, currency, bill-to address, transaction date, payment terms) can't be removed; you add optional ones (for example sales order, sales order source)${c('grp')}.</p>
    <p>Rule chosen in order: transaction source → customer site → customer profile → system options${c('prep')}.</p>`,
  process: `<ol><li>Create a grouping rule; add optional attributes per transaction class${c('grp')}.</li>
    <li>Optionally attach a line ordering rule with attributes and Ascending/Descending order${c('lorq')}.</li>
    <li>Assign the rule to the Imported transaction source, or rely on the hierarchy${c('prep')}.</li></ol>`,
  example: `<p>Vision US wants invoices split by sales order type. Its grouping rule adds SALES_ORDER_SOURCE as an optional attribute, as in Oracle's example${c('grpex')}. A line ordering rule on SALES_ORDER_LINE prints lines in order sequence${c('lorq')}.</p>`,
  gotchas: `<ul><li>A transaction class not defined in the grouping rule is grouped on mandatory attributes only${c('grpno')}.</li>
    <li>Without a line ordering rule, lines are ordered randomly${c('prep')}.</li>
    <li>With Order Management–Revenue Management integration, SALES_ORDER_DATE becomes mandatory${c('grp')}.</li>
    <li>Line ordering attributes include AMOUNT, SALES_ORDER_LINE, SHIP_DATE_ACTUAL, UNIT_SELLING_PRICE and others${c('lor')}.</li></ul>`,
  takeaways: `<ul><li>Same values on all rule attributes = same transaction.</li><li>Source → site → profile → system options.</li><li>Add a line ordering rule or accept random order.</li></ul>`,
}));
})();
