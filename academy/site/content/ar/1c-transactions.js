// Section 1C (Transactions): ar-1c-1 to ar-1c-6.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const U = t => S('faofc', t), I = t => S('fairp', t);
const SRC = {
  req: U('Requirements for Completing a Receivables Transaction'),
  lines: U('Guidelines for Entering Invoice Lines'),
  dist: U('Invoice Distributions'),
  sp: U('Create a Salesperson'),
  trn: U('Automatic Assignment of Third-Party Tax Registration Number During Transaction Creation'),
  fx: U('How Foreign Currency Transactions Are Processed'),
  inst: U('Guidelines for Updating Installments on Transactions'),
  instfaq: U('How do I create and update installments?'),
  instno: U("Why can't I update an installment on the transaction?"),
  spr: U('Structured Payment References on Transactions and Receipts'),
  ctc: U('Control of Transaction Completion Overview'),
  ctcs: U('Control of Transaction Completion Setup'),
  ctce: U('External Control of Transaction Completion'),
  prt: U('Print Receivables Transactions'),
  store: U('How You Store Printed Transactions as Attachments'),
  patt: U('How To Print Transaction Attachments'),
  portal: U('Portal Upload and Custom Delivery Methods'),
  email: I('How Transaction and Statement Delivery Using Email Works'),
  emailno: I("Why can't I print transactions or statements using email delivery?"),
  b2b: I('B2B XML Invoicing in Receivables'),
  xmltx: I('XML Transactions in Receivables'),
  b2bpc: I("Why can't I configure B2B XML on the profile class?"),
  ubl: I('UBL 2.1 XML Transaction Delivery for Receivables'),
  ublset: I('Set Up UBL 2.1 XML Transaction Delivery'),
  reg: U('Overview of the Transaction Register'),
  det: U('Overview of the Transaction Details Report'),
  susp: U('Overview of the Invoices Posted to Suspense Report'),
  docaud: U('Document Number Audit Report'),
  bh: U('Billing History Report'),
};

FFA.topics['ar-1c-1'] = T(['req', 'lines', 'dist', 'sp', 'trn'], c => ({
  learn: `<ul><li>What a transaction needs before you can complete it.</li><li>How invoice lines, distributions and salespersons work.</li><li>Automatic assignment of the customer's tax registration number.</li></ul>`,
  usecases: `<ul><li>Raising a manual invoice for services Vision India delivered.</li><li>Understanding why the Complete button is refused.</li></ul>`,
  concept: `<p>Completing a transaction creates its payment schedules from the payment terms and transaction date. If the transaction type has Open Receivables = Yes, the transaction enters aging and collections${c('req')}.</p>
    <p>Lines can be an inventory item, a memo line or free text${c('lines')}. Distributions are the revenue accounts that [[AutoAccounting]] derives for each line. They're interim: Create Receivables Accounting turns them into [[Subledger Accounting|subledger]] entries${c('dist')}.</p>`,
  process: `<p><b>A standard invoice can be completed only if</b>${c('req')}:</p>
    <ul><li>It has at least one line, and its accounting date is in an Open or Future period.</li>
    <li>Its sign agrees with the transaction type's creation sign.</li>
    <li>Each line's distributions add up to the line amount; freight has a freight account.</li>
    <li>If Require Salesperson is on, each line has salespersons whose revenue credits total 100%.</li>
    <li>Setup values (for example payment terms) are active on the invoice date.</li>
    <li>An automatic receipt method has customer bank, branch and account details.</li></ul>
    <p>Invoices with rules also need a revenue scheduling rule, a rule start date and valid account sets on each line${c('req')}.</p>`,
  accounting: `<p>A posted distribution you change isn't altered; Receivables creates adjustment entries instead. You can change accounts but can't add or delete distribution lines${c('dist')}. For an invoice with a revenue scheduling rule, run Revenue Recognition before you can review distributions${c('dist')}.</p>`,
  config: `<table><tr><th>Setting</th><th>Effect</th></tr>
    <tr><td>Amount Includes Tax</td><td>Default Use Tax Rate; changeable only if the tax rate code allows override${c('lines')}</td></tr>
    <tr><td>Salesperson No Sales Credit</td><td>Default when Require Salesperson is on and none is given. If AutoAccounting uses salesperson, give it revenue, freight and receivable reference accounts${c('sp')}</td></tr>
    <tr><td>Assign third-party tax registration number during Receivables transaction creation</td><td>Option on the legal entity tax profile (Controls and Defaults)${c('trn')}</td></tr></table>`,
  example: `<p>Vision India raises a services invoice for INR 5,00,000. AutoAccounting derives the revenue account from the memo line. Its legal entity has automatic tax registration assignment on, so the customer site's default registration is stamped on the first save${c('trn')}.</p>`,
  gotchas: `<ul><li>Automatic tax registration assignment happens only at creation (AutoInvoice import or first save), not on later edits, and not for credit memos made on the Credit Transaction page${c('trn')}.</li>
    <li>If no registration is found, the transaction is created without one; enter it manually if the tax authority requires it${c('trn')}.</li>
    <li>Memo line unit price in a foreign currency defaults to standard price ÷ conversion rate${c('lines')}.</li>
    <li>Setting a completed transaction back to Incomplete keeps its receipt method and payment instrument${c('req')}.</li></ul>`,
  takeaways: `<ul><li>Complete = payment schedules created.</li><li>Learn the completion checklist; most "can't complete" cases are on it.</li><li>AutoAccounting distributions are interim until Create Receivables Accounting.</li></ul>`,
}));

FFA.topics['ar-1c-2'] = T(['fx', 'instfaq', 'inst', 'instno', 'spr'], c => ({
  learn: `<ul><li>How foreign currency transactions are converted.</li><li>How to change [[Installment|installments]].</li><li>What a structured payment reference is.</li></ul>`,
  usecases: `<ul><li>Vision Gulf billing a customer in USD.</li><li>Agreeing a revised payment plan with a customer.</li></ul>`,
  concept: `<p>For a non-ledger-currency transaction, enter conversion date, type and rate${c('fx')}:</p>
    <table><tr><th>[[Conversion rate type]]</th><th>Behaviour</th></tr>
    <tr><td>Corporate</td><td>Company standard rate; must exist; can't be overwritten${c('fx')}</td></tr>
    <tr><td>Spot</td><td>Rate for a specific date; must exist; can't be overwritten${c('fx')}</td></tr>
    <tr><td>User</td><td>You type the rate; not validated${c('fx')}</td></tr></table>
    <p>Ledger amount = foreign amount × rate, or ÷ rate if the Inverse Conversion Rate field is displayed${c('fx')}.</p>
    <p>Split payment terms create several installments, for example 40% at 30 days and the rest at 60${c('instfaq')}.</p>`,
  process: `<ol><li>Set profile option AR: Update Due Date to Yes. Optionally enable Allow change to printed transactions in system options${c('inst')}.</li>
    <li>On Review Transaction, open Review Installments${c('inst')}.</li>
    <li>Change due dates, change the unpaid amount, or add or delete installments. The total must still equal the transaction amount${c('inst')}.</li></ol>`,
  example: `<p>Vision Gulf invoices USD 10,000 with Corporate type; the rate comes from daily rates and can't be overtyped${c('fx')}. Later the customer agrees to pay in three parts; the AR specialist adds an installment and edits due dates so the total stays USD 10,000${c('inst')}.</p>`,
  gotchas: `<ul><li>You can't change the rate on a completed invoice. Incomplete it, change, complete. If it can't be incompleted (paid, posted, printed, receipt applied), reverse it and recreate at the new rate${c('fx')}.</li>
    <li>A receipt's rate can be changed even after transfer to GL${c('fx')}.</li>
    <li>You can't delete the first installment, or one that is paid, credited, adjusted or in dispute. A new amount must be at least what's already applied${c('inst')}.</li>
    <li>No installment edits with balance forward billing terms${c('inst')}, or on bill plan transactions with a dispute or adjustment${c('instno')}.</li>
    <li>The structured payment reference can be edited until the transaction is printed; after that it's permanent${c('spr')}.</li></ul>`,
  config: `<p><b>Structured payment reference</b>: free text up to 256 characters in the Miscellaneous region of invoices and debit memos, and on receipts${c('spr')}. Print it as a QR code with the template Default Invoice Template With SPR (Paper or Email delivery only)${c('spr')}. For automatic receipts to copy it, set Number of Receipts Rule to One per Invoice${c('spr')}. In Cash Management, a matching rule can use it to reconcile receipts${c('spr')}.</p>`,
  takeaways: `<ul><li>Corporate and Spot rates must exist; User rates aren't checked.</li><li>Installment edits need AR: Update Due Date = Yes.</li><li>Rate fix on a completed invoice: incomplete, or reverse and recreate.</li></ul>`,
}));

FFA.topics['ar-1c-3'] = T(['ctc', 'ctcs', 'ctce'], c => ({
  learn: `<ul><li>The four completion control types.</li><li>How transaction source and type combine.</li><li>Auto Approval and User Approval rules.</li></ul>`,
  usecases: `<ul><li>Reviewing invoices entered by new hires.</li><li>Reviewing imported third-party invoices before customers see them.</li></ul>`,
  concept: `<p>Control of transaction completion keeps invoices and credit memos Incomplete until a designated approver reviews them${c('ctc')}. The transaction source sets the control type; the transaction type sets the level${c('ctc')}:</p>
    <table><tr><th>Source: Transaction Completion</th><th>Type: Level of Control</th><th>Result${c('ctcs')}</th></tr>
    <tr><td>No control</td><td>Any</td><td>No review</td></tr>
    <tr><td>External, Role-Based or User-Based</td><td>All</td><td>All transactions reviewed</td></tr>
    <tr><td>External, Role-Based or User-Based</td><td>Lines With Negative Amount</td><td>Only those with negative lines (Positive creation sign)</td></tr>
    <tr><td>Any</td><td>None</td><td>No review</td></tr></table>`,
  process: `<ol><li>Grant implementers Set Up Receivables Batch Source; create approver job roles with Approve Receivables Transaction and Force Approve Receivables Transaction${c('ctcs')}.</li>
    <li>Set profile option ORA_AR_ALLOW_SELF_APPROVAL to No at Site level (default Yes)${c('ctcs')}.</li>
    <li>Create <b>new</b> transaction sources with Transaction Completion set; predefined sources can't be updated${c('ctcs')}.</li>
    <li>Create transaction types with Level of Control of Transaction Completion${c('ctcs')}.</li>
    <li>Download the Receivables Transaction Approval Rules template from Manage User-Defined Rules for Receivables, enter rules, Generate Rule File, upload the .zip${c('ctcs')}.</li></ol>`,
  flow: [['Create', 'Saved as Incomplete.'], ['Pending Approval', 'Role/User-Based: routed to approver.'], ['Review', 'Approve, Force Approve, Rework or Cancel.'], ['Complete', 'Payment schedules created.']],
  config: `<table><tr><th>Control</th><th>How approval works</th></tr>
    <tr><td>External</td><td>Approver sets AllowCompletion to Y through the Receivables Invoice or Credit Memo REST API (privilege AR_MANAGE_TRANSACTION_CONTROL_REST). No Pending Approval status${c('ctce')}.</td></tr>
    <tr><td>Role-Based</td><td>Approvers by security role. Without Auto Approval rules, every transaction goes to Pending Approval${c('ctcs')}.</td></tr>
    <tr><td>User-Based</td><td>User Approval rules required for every transaction; Auto Approval optional${c('ctcs')}.</td></tr></table>`,
  example: `<p>Vision US routes imported third-party invoices through a User-Based source. An Auto Approval rule passes invoices up to USD 1,000; a User Approval rule sends anything above to the AR manager${c('ctcs')}.</p>`,
  gotchas: `<ul><li>Not covered: debit memos, chargebacks, bills receivable, SOAP-created transactions, external tax partner transactions, and imports from Oracle upstream systems such as Order Management, Projects and Subscriptions${c('ctc')}.</li>
    <li>With self-approval prevented, an approver opening their own transaction sees only Withdraw and Cancel${c('ctcs')}.</li>
    <li>For External control, add columns Allow Completion and Control Completion Reason in the Billing work area to find transactions awaiting review${c('ctce')}.</li></ul>`,
  security: `<p>Privileges named by Oracle: AR_SET_UP_RECEIVABLES_BATCH_SOURCE_PRIV, AR_APPROVE_RECEIVABLES_TRANSACTION_PRIV, AR_FORCE_APPROVE_RECEIVABLES_TRANSACTION_PRIV, AR_MANAGE_TRANSACTION_CONTROL_REST${c('ctcs')}.</p>`,
  takeaways: `<ul><li>Source = control type, type = level. None on the type wins.</li><li>Make new sources; predefined ones can't be changed.</li><li>Turn off self-approval.</li></ul>`,
}));

FFA.topics['ar-1c-4'] = T(['prt', 'email', 'emailno', 'store', 'patt', 'portal'], c => ({
  learn: `<ul><li>The Print Receivables Transactions process and its key parameters.</li><li>Email delivery setup.</li><li>Storing and printing attachments; Portal Upload.</li></ul>`,
  usecases: `<ul><li>Emailing Vision US invoices as PDFs.</li><li>Excluding a customer who downloads invoices from its own portal.</li></ul>`,
  concept: `<p>Print Receivables Transactions prints invoices, credit memos, debit memos, chargebacks and balance forward bills with BI Publisher templates${c('prt')}. Bills receivable use Print Bills Receivable${c('prt')}.</p>
    <p>The Preferred Delivery Method on the customer profile is Paper, Email, XML, Portal Upload or a custom method${c('patt')}${c('portal')}. XML is covered in the next topic.</p>`,
  process: `<p><b>Email delivery</b>${c('email')}:</p>
    <ol><li>Set Print Option (site, account, else transaction type) to Print.</li>
    <li>Set Preferred Delivery Method to Email on the account or site.</li>
    <li>Give at least one active contact an email address and the Bill-to responsibility (plus Statement for statements).</li>
    <li>Complete the Transaction Delivery Using Email fields in system options (Billing and Revenue): From Name, From Email, Reply-to Email, Email Subject, Email Body.</li>
    <li>Run Print Receivables Transactions with Output File Type PDF or Zipped PDF.</li></ol>`,
  config: `<table><tr><th>Parameter</th><th>Meaning${c('prt')}</th></tr>
    <tr><td>Transactions to Print</td><td>Printed, Unprinted or All</td></tr>
    <tr><td>Print Date</td><td>Transaction date, or due date minus print lead days from the payment terms</td></tr>
    <tr><td>Open Invoices Only</td><td>Default Yes</td></tr>
    <tr><td>Output File Type</td><td>HTML, PDF, Zipped PDFs (with index), Excel</td></tr>
    <tr><td>Installment Number</td><td>Blank prints all installments</td></tr></table>
    <p>Store a printed copy on the transaction: create lookup code AR_STORE_PRINTED_TRANSACTIONS under AR_FEATURES${c('store')}. Print header PDF attachments: attachment categories plus lookup type AR_PRINT_ATTACHMENT_CATEGORIES with matching codes, and Generate Bill = Yes${c('patt')}. Custom delivery methods: lookup type AR_INV_DELIVERY_METHOD${c('portal')}.</p>`,
  example: `<p>Vision US sets Email on its retail customers and Portal Upload on one marketplace customer. The nightly print run emails PDFs named &lt;invoice number&gt;_&lt;installment&gt;.PDF${c('email')} and skips the portal customer${c('portal')}.</p>`,
  gotchas: `<ul><li>No contact with email and Bill-to responsibility → nothing delivered for that account or site${c('email')}.</li>
    <li>Contacts whose email also has the Collections purpose are excluded from transaction email${c('email')}; Oracle's FAQ also mentions Dunning${c('emailno')}.</li>
    <li>From Email or Reply-to Email must be active, or email delivery fails${c('emailno')}.</li>
    <li>Only PDF attachments on the transaction header print; line attachments and other formats don't${c('patt')}.</li></ul>`,
  takeaways: `<ul><li>Email needs four things: Print option, Email delivery method, a Bill-to contact with email, system option fields.</li><li>Portal Upload and custom methods are excluded from print runs.</li></ul>`,
}));

FFA.topics['ar-1c-5'] = T(['b2b', 'xmltx', 'b2bpc', 'ubl', 'ublset'], c => ({
  learn: `<ul><li>B2B XML invoicing through Oracle B2B.</li><li>OAGIS 10.1 and UBL 2.1 delivery through Collaboration Messaging.</li><li>Why a transaction fails to send.</li></ul>`,
  usecases: `<ul><li>Sending invoices to a large retailer's EDI hub.</li><li>Business-to-government e-invoicing that requires UBL 2.1.</li></ul>`,
  concept: `<p><b>B2B XML</b>: customers are trading partners in Oracle B2B, reached directly, through Oracle Supplier Network or a third party${c('b2b')}. Set it on the <b>account profile</b>, not the profile class; sites share the account's settings${c('b2bpc')}.</p>
    <p><b>UBL 2.1</b> uses Collaboration Messaging like OAGIS 10.1 and is required for business-to-government invoicing in some countries${c('ubl')}. Enable the opt-in Receivables Invoice Delivery in Open Applications Group Integration Specification (OAGIS) 10.1 XML Format; UBL 2.1 is then enabled by default${c('ubl')}.</p>`,
  process: `<p><b>B2B XML setup</b>${c('b2b')}:</p>
    <ol><li>Account Profile → Invoicing: Preferred Delivery Method = XML.</li>
    <li>Enter the B2B Trading Partner Code (required).</li>
    <li>Tick the transaction classes under Enable for XML Invoicing.</li>
    <li>Run the XML Invoicing process. Review failures on Manage Transactions and resend.</li></ol>
    <p><b>UBL 2.1 for review before final print</b>: configure the legal entity, define delivery status lookups, prepare transactions and customers, run Generate and Transfer XML Transactions, then Print Receivables Transactions for final PDFs${c('ublset')}.</p>`,
  example: `<p>Vision Gulf must send invoices in UBL 2.1 for review by a government buyer. It configures its legal entity, runs Generate and Transfer XML Transactions, fixes rejected ones in Collaboration Messaging, then prints the final PDFs${c('ublset')}.</p>`,
  gotchas: `<ul><li>XML Invoicing picks up only complete transactions in Print Pending status, enabled for XML on the account, with type print option Print${c('xmltx')}.</li>
    <li>Missing trading partner code → the transaction is marked Failed; add the code and resend${c('xmltx')}.</li>
    <li>UBL 2.1 through Collaboration Messaging supports delivery method types B2B Adapter and Email. For other methods, certificates or signatures, use a third-party service provider${c('ubl')}.</li>
    <li>The UBL generation process doesn't use the customer's Preferred Delivery Method${c('ublset')}.</li></ul>`,
  takeaways: `<ul><li>B2B XML: account profile, trading partner code, XML Invoicing process.</li><li>UBL 2.1: opt-in, legal entity setup, Collaboration Messaging.</li></ul>`,
}));

FFA.topics['ar-1c-6'] = T(['reg', 'det', 'susp', 'docaud', 'bh'], c => ({
  learn: `<ul><li>Which transaction report answers which question.</li></ul>`,
  usecases: `<ul><li>Month-end AR reconciliation.</li><li>Checking AutoInvoice lines that went to suspense.</li><li>Auditing gaps in document numbers.</li></ul>`,
  reports: `<table><tr><th>Report</th><th>Use</th><th>Type / folder</th></tr>
    <tr><td>Transaction Register</td><td>Transactions that change customer balances by BU and period; used in reconciliation${c('reg')}</td><td>OTBI, Period Close; subject area Receivables - Transactions Real Time${c('reg')}</td></tr>
    <tr><td>Transaction Details Report</td><td>Everything entered on a transaction: header, lines, tax, freight, sales credits, accounting${c('det')}</td><td>BI Publisher, Billing${c('det')}</td></tr>
    <tr><td>Invoices Posted to Suspense Report</td><td>Revenue posted to suspense when imported line amount ≠ price × quantity${c('susp')}</td><td>BI Publisher, Accounting; run after AutoInvoice${c('susp')}</td></tr>
    <tr><td>Document Number Audit Report</td><td>Missing numbers in a sequence (status Entered, Not Entered, Deleted)${c('docaud')}</td><td>Adjustment, Invoice or Receipt${c('docaud')}</td></tr>
    <tr><td>Billing History Report</td><td>Per debit item: original amount, balance, payments, credits, adjustments${c('bh')}</td><td>—</td></tr></table>`,
  concept: `<p>For gapless numbering, set Sequencing By = Legal Entity and Enforce Document Sequencing for Receivables on the primary ledger. Gaps can still occur, for example after a rollback${c('docaud')}.</p>`,
  example: `<p>At Vision India's March year-end, the controller runs the Transaction Register for the period to reconcile AR${c('reg')}, the Suspense report after the last AutoInvoice run${c('susp')}, and the Document Number Audit Report for the GST invoice sequence${c('docaud')}.</p>`,
  takeaways: `<ul><li>Register for reconciliation, Details for one transaction, Suspense after AutoInvoice, Number Audit for gaps.</li></ul>`,
}));
})();
