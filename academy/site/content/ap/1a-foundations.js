// Section 1A: Payables foundations (ap-1a-1 to ap-1a-4).
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const P = t => S('fappp', t);
const SRC = {
  land: P('Invoices Landing Page'),
  comp: P('How Invoice Components Fit Together'),
  val: P('How Invoices Are Validated'),
  appr: P('How Invoices Are Approved'),
  ppr: P('How Payment Process Requests Are Processed'),
  acct: P('How Invoices and Payments Are Accounted'),
  close: P('Considerations for Closing a Payables Period'),
  sec: P('Payables Security'),
  bu: S('faesc', 'Business Units'),
  bf: S('faesc', 'Business Functions'),
  spec: S('oafrm', 'Accounts Payable Specialist (Job Role)'),
  sup: S('oafrm', 'Accounts Payable Supervisor (Job Role)'),
  mgr: S('oafrm', 'Accounts Payable Manager (Job Role)'),
};

FFA.topics['ap-1a-1'] = T(['land', 'val', 'appr', 'ppr', 'acct', 'close'], c => ({
  learn: `<ul><li>The steps every supplier invoice goes through in Fusion Payables.</li><li>Which process or page does each step.</li><li>Where Payables hands over to General Ledger.</li></ul>`,
  concept: `<p>Payables records what the business owes suppliers and pays it. In Fusion the work follows one path: an invoice is entered, validated, approved, paid, accounted and then the period is closed. Each step is covered in its own section.</p>
    <p>The <b>Invoices landing page</b> (Payables › Invoices) shows the invoices that need attention in six infotiles: Scanned, Recent, Holds, Approvals, Prepayments and Payments${c('land')}.</p>`,
  flow: [
    ['Enter', 'Manually, by spreadsheet, by import or from scanned images (1C).'],
    ['Validate', 'Builds distributions, calculates tax and withholding, checks matching and period status, and applies or releases holds (1D).'],
    ['Approve', 'A workflow routes the invoice to approvers built from rules (1E).'],
    ['Pay', 'A payment process request selects due installments, builds payments and creates payment files (1F).'],
    ['Account', 'Subledger Accounting creates accounting and transfers it to GL (1G).'],
    ['Close', 'Sweep or fix exceptions, close the period, reconcile to GL (1H).'],
  ],
  process: `<ol><li><b>Validate</b>: the Validate action or the Validate Payables Invoices process generates distributions, calculates tax and withholding, checks variances against ordered and received quantities, checks period status and conversion rates, and applies or releases holds${c('val')}.</li>
    <li><b>Approve</b>: when invoice approval is enabled for the business unit, the workflow builds the approver list from rules and sends notifications one set of approvers at a time${c('appr')}.</li>
    <li><b>Pay</b>: a payment process request moves through installment selection, document validation, payment build and payment file stages; some statuses need your action${c('ppr')}.</li>
    <li><b>Account</b>: [[Subledger Accounting]] creates the accounting for invoices and payments and transfers it to General Ledger${c('acct')}.</li>
    <li><b>Close</b>: close the Payables period after accounting is created and transferred to GL${c('close')}.</li></ol>`,
  accounting: `<p>A validated invoice creates an Invoice Validated event, and payments create payment events, in predefined Payables event classes such as Invoices, Credit Memos, Debit Memos and Payments${c('acct')}. Typically the invoice debits expense and credits the supplier liability; the payment debits the liability and credits cash. The exact accounts come from your setup (1G).</p>`,
  example: `<p>Vision India Pvt Ltd receives a ₹1,18,000 invoice from an illustrative supplier, Sunrise IT Services. The specialist enters it, validates it (tax lines are created), it routes to the manager for approval, the Friday payment run pays it, Create Accounting sends the entries to the Vision India ledger, and at month end the AP period closes.</p>`,
  gotchas: `<ul><li>Validation, not entry, is what creates tax lines, withholding and holds${c('val')}. An invoice that was never validated can't be paid.</li><li>Close the Payables period only after accounting has been created and transferred to GL${c('close')}.</li></ul>`,
  reports: `<p>Start each day on the Invoices landing page: the Holds infotile counts invoices on hold by type, and the Payments infotile shows the amount due in the next 7 days${c('land')}.</p>`,
  takeaways: `<ul><li>Enter → validate → approve → pay → account → close.</li><li>Validation creates tax, withholding and holds.</li><li>Accounting reaches GL through Subledger Accounting.</li></ul>`,
}));

FFA.topics['ap-1a-2'] = T(['comp', 'ppr'], c => ({
  learn: `<ul><li>The four parts of an invoice: header, lines, distributions, installments.</li><li>What each part holds and what it drives.</li></ul>`,
  concept: `<p>A Fusion invoice has a <b>header</b>, <b>lines</b>, <b>distributions</b> and <b>installments</b>${c('comp')}.</p>
    <table><tr><th>Part</th><th>Holds</th><th>Drives</th></tr>
      <tr><td>Header</td><td>Invoice number, amount, supplier, payment terms${c('comp')}</td><td>One invoice; can have many lines${c('comp')}</td></tr>
      <tr><td>[[Invoice line|Line]]</td><td>Goods and services, tax, freight and miscellaneous charges; details for Assets, Projects and Purchasing${c('comp')}</td><td>Created manually or by matching to a purchase order, receipt or consumption advice${c('comp')}</td></tr>
      <tr><td>[[Invoice distribution|Distribution]]</td><td>Accounting date, distribution combination, project information${c('comp')}</td><td>The accounting entries${c('comp')}</td></tr>
      <tr><td>[[Installment]]</td><td>Due dates, due amounts, discount dates, payment method${c('comp')}</td><td>What gets selected for payment</td></tr></table>`,
  example: `<p>Vision US Inc's invoice INV-7781 for USD 5,400 has one item line for laptops (matched to a PO) and one freight line. Each line has one distribution to an expense or asset clearing account. Payment terms Net 30 create one installment due 30 days later.</p>`,
  usecases: `<ul><li>Split a rent invoice across cost centres: one line, several distributions.</li><li>Pay a large invoice in three parts: one header, three installments.</li></ul>`,
  gotchas: `<ul><li>Accounting comes from distributions, not lines${c('comp')}. Check distributions when an account looks wrong.</li><li>Payment process requests start with installment selection${c('ppr')}, so payment works on installments, not whole invoices.</li></ul>`,
  takeaways: `<ul><li>Header → lines → distributions → accounting.</li><li>Header → installments → payments.</li></ul>`,
}));

FFA.topics['ap-1a-3'] = T(['bu', 'bf', 'sec'], c => ({
  learn: `<ul><li>How the Vision Group runs Payables.</li><li>Why each company gets its own Payables business unit.</li></ul>`,
  concept: `<p>Payables work is done in a [[Business unit|business unit]] (BU). A BU that processes payables invoices must be assigned to one primary ledger, and BUs also secure transactions${c('bu')}. Payables invoicing and Payables payments are business functions a BU can perform${c('bf')}.</p>
    <table><tr><th>Company</th><th>Ledger (from GL)</th><th>Payables BU</th><th>Currency</th></tr>
      <tr><td>Vision India Pvt Ltd (101)</td><td>Vision India Ledger</td><td>Vision India BU</td><td>INR</td></tr>
      <tr><td>Vision US Inc (201)</td><td>Vision US Ledger</td><td>Vision US BU</td><td>USD</td></tr>
      <tr><td>Vision Gulf FZE (301)</td><td>Vision Gulf Ledger</td><td>Vision Gulf BU</td><td>AED</td></tr></table>
    <p>The BU and ledger names are illustrative. Suppliers in the examples are made up: Sunrise IT Services (India), Lakeside Office Supply (US) and Desert Logistics LLC (UAE).</p>`,
  example: `<p>A Vision US specialist has access only to Vision US BU, so they can't see or pay Vision India invoices${c('sec')}. A shared-services specialist given all three BUs can work on all of them.</p>`,
  gotchas: `<ul><li>A BU set up above legal entity level can make financial transactions fail${c('bu')}. Keep one BU per legal entity or several within one.</li></ul>`,
  takeaways: `<ul><li>One Payables BU per company, each assigned to its company's primary ledger.</li><li>BU access controls who sees which invoices.</li></ul>`,
}));

FFA.topics['ap-1a-4'] = T(['sec', 'spec', 'sup', 'mgr'], c => ({
  learn: `<ul><li>How Payables limits access by business unit.</li><li>The main predefined Payables job roles.</li><li>Why users see a blank page from an approval notification.</li></ul>`,
  concept: `<p>Payables limits access to invoices and payments by business unit. Users can view or process them only for BUs they've been granted, and that access must be given to each user explicitly, through the security context on <b>Manage Data Access for Users</b>${c('sec')}.</p>
    <table><tr><th>Job role</th><th>Oracle's description</th></tr>
      <tr><td>Accounts Payable Specialist</td><td>Enters invoices accurately and matches them to purchase orders or receipts${c('spec')}</td></tr>
      <tr><td>Accounts Payable Supervisor</td><td>Oversees specialists, initiates and manages pay runs, resolves non-data-entry holds${c('sup')}</td></tr>
      <tr><td>Accounts Payable Manager</td><td>Manages the department, overrides exceptions, analyses balances, submits income tax and withholding reports${c('mgr')}</td></tr></table>`,
  process: `<ol><li>Assign the job role to the user in the Security Console.</li><li>On Manage Data Access for Users, give the user the role with a business unit security context${c('sec')}.</li></ol>`,
  security: `<p>To edit scanned invoices in the document repository, use a custom role with Edit Payables Invoice (AP_EDIT_PAYABLES_INVOICE_PRIV) or Create Payables Invoice (AP_CREATE_PAYABLES_INVOICE_PRIV). Financial Application Administrator, Cost Accountant and Project Accountant have view-only repository access${c('sec')}.</p>`,
  example: `<p>Vision Gulf's new specialist has the Accounts Payable Specialist role but sees no invoices. The administrator adds a data access row for that role with security context Business Unit = Vision Gulf BU, and the invoices appear.</p>`,
  gotchas: `<ul><li>A blank page after clicking View Invoice in an approval notification means the user lacks View Payables Invoice, Manage Payables Invoices or Manage Payables Invoices Activities, which often happens with custom roles${c('sec')}.</li></ul>`,
  takeaways: `<ul><li>Role = what you can do; BU data access = which invoices.</li><li>Grant BU access explicitly for every user.</li></ul>`,
}));
})();
