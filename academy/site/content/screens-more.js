// More screenshots from the user-supplied training PDFs (see VERIFICATION.md), redacted the same way as ap/screens.js:
// header bar, user names, company, bank, supplier and site names, account numbers and the Windows watermark hidden.
// Each is appended to the topic that teaches the page; the topic's own text and citations stay the source of truth.
(function () {
const add = (id, field, name, alt, caption) => {
  const t = FFA.topics[id]; if (!t) throw new Error('no topic ' + id);
  t[field] = (t[field] || '') + `<h4>On screen</h4>` + FFA.shot(name, alt, caption + ' Earlier release; 26D labels can differ slightly.');
};
// General Ledger and enterprise structure
add('gl-2a-3', 'config', 'location', 'Edit Location page', 'Basic Details with Effective Start Date and Location Set, then Location Information: Name, Code, Description, Status and Inventory Organization.');
add('gl-2a-5', 'config', 'business-unit', 'Create Business Unit page', 'Name, Manager and Active on the left; Location and Default Set on the right. The default set decides which reference data the business unit sees.');
add('gl-2a-6', 'config', 'reference-data-sets', 'Manage Reference Data Sets page', 'Each set has a Set Code, Set Name and Description. COMMON and ENTERPRISE are listed below a new set added with the plus icon.');
add('gl-2f-6', 'config', 'profile-values', 'Manage Administrator Profile Values page', 'Search by Profile Option Code, Profile Display Name, Application, Module or Category. The highlighted row is DEFAULT_ORG_ID, Default Business Unit.');
add('gl-1c-2', 'process', 'gl-period-status', 'Edit Accounting Period Statuses page for General Ledger', 'The Actions menu holds Open Period, Close Period, Open Target Period, Permanently Close and Refresh. The legend shows Open, Closed, Permanently Closed and Future Enterable.');
add('gl-1c-4', 'process', 'daily-rates', 'Create Daily Rates spreadsheet', 'Each row has From Currency, To Currency, Conversion Rate type, a date range and the rate; Submit uploads the rows and Record Status shows Row inserted successfully.');
// Cash Management
add('cm-1b-1', 'process', 'bank', 'Create Bank page', 'Country, Bank Name, Alternate Bank Name and Bank Code, with Description, Taxpayer ID and Tax Registration Number on the right. Addresses and Contacts sit below.');
add('cm-1b-1', 'process', 'bank-branch', 'Create Bank Branch page', 'Bank and Branch Name are required; Routing Number, BIC Code, Branch Number Type, Bank Branch Type, EDI and EFT fields are optional.');
add('cm-1b-2', 'config', 'bank-account-create', 'Create Bank Account page, General tab', 'Bank Branch, Account Name, Account Number, Currency and Legal Entity Name, the Account Use check boxes (Payables, Payroll, Receivables), then the Cash and Cash Clearing accounts and Reconciliation Differences.');
// Payables
add('ap-1a-4', 'security', 'data-access', 'Manage Data Access for Users page with the create dialog', 'Each row gives one user a role for one Security Context Value. Here the context is Business unit.');
add('ap-1b-1', 'concept', 'supplier-site', 'Edit Site page, Site Assignments tab', 'Site Purpose check boxes (Purchasing, Pay and others) on the header; each site assignment row gives a Client BU, Bill-to BU, Liability, Prepayment and Bill Payable distributions and a Distribution Set.');
add('ap-1c-1', 'accounting', 'debit-memo-accounting', 'Accounting Lines window for a debit memo', 'Debit Memo Validated event: Liability debit 2,000 and Item expense credit 2,000, the reverse of a standard invoice.');
add('ap-1c-2', 'process', 'create-invoice', 'Create Invoice page', 'Invoice Header in three groups: Business Unit, Supplier and Supplier Site; Number, Amount and Type; Date, Payment Terms and Terms Date. Lines below hold Type, Amount, Distribution Set, Distribution Combination and Accounting Date.');
add('ap-1c-3', 'config', 'manage-distributions', 'Manage Distributions dialog with a reversed distribution', 'Reverse adds a negative copy of a processed distribution (line 4), then new distributions split the amount. Remaining Amount shows 0.00.');
add('ap-1c-8', 'process', 'prepayment', 'Create Invoice page with Type Prepayment', 'Type is Prepayment. With Allow prepayment application on, the prepayment is temporary and can be applied to a later invoice; with it off, it is permanent, such as a lease deposit.');
add('ap-1f-2', 'config', 'submit-ppr', 'Submit Payment Process Request page, Selection Criteria tab', 'Pay Through Date, Pay from Date, payment priority range, Date Basis and Include Zero Amount Invoices on the left; Supplier Type, Payment Method, Invoice Conversion Rate Type and Supplier or Party on the right; Pay Groups, Currencies, Business Units, Legal Entities and Sources below.');
add('ap-1f-3', 'config', 'create-payment', 'Create Payment page, Payment Details tab', 'A Quick payment: Business Unit, Supplier or Party, Payment Date and Type on the left; Disbursement Bank Account, Payment Method, Payment Process Profile and Payment Document on the right. Invoices to Pay are selected below.');
add('ap-1f-4', 'config', 'payment-document', 'Edit Payment Document dialog on a bank account', 'Payment Document, Paper Stock Type and Format, then First and Last Available Document Number. Checkbooks can be added below.');
add('ap-1h-1', 'process', 'period-status', 'Edit Accounting Period Statuses page for Payables with Open Target Period', 'Application is Payables; the Open Target Period dialog asks for a Target Period, then Open.');
add('ap-1i-1', 'example', 'aging-period', 'Edit Aging Period page', 'Four aging columns: -99999 to 30 days Current, 31 to 60, 61 to 90 and 91 to 99999 days, each with its column headings.');
add('ap-2b-2', 'config', 'document-sequences', 'Manage Payables Document Sequences page', 'A sequence for Payables, module Invoices, type Automatic, determinant Ledger, then its assignment to a document sequence category with method and ledger.');
add('ap-2b-3', 'accounting', 'discount-accounting', 'Accounting Lines window for a payment that took a discount', 'Payment Created event: Liability debit 100.00, Cash clearing credit 74.30 and Discount credit 25.70.');
add('ap-2g-1', 'config', 'payment-method', 'Create Payment Method page, Bills Payable tab', 'Name, Code, Description and Alias with From Date; tabs for Usage Rules, Validations, Bills Payable and Additional Information. Bills Payable is checked, with Maturity Date Override.');
add('ap-2g-3', 'config', 'formats', 'Manage Formats page', 'Search by Name, Code, Type or Message Direction; Select Type and Create add a format; each row shows its Code, Type, Message Direction and BI Publisher Template.');
})();
