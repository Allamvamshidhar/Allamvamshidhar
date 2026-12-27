// Payables screenshots, from two user-supplied training PDFs (see VERIFICATION.md), redacted: header bar, user names, company and
// bank names hidden. Each is appended to the topic that teaches the page; the topic's own text and citations stay the source of truth.
(function () {
const add = (id, field, name, alt, caption) => {
  const t = FFA.topics[id]; if (!t) throw new Error('no topic ' + id);
  t[field] = (t[field] || '') + `<h4>On screen</h4>` + FFA.shot(name, alt, caption + ' Earlier release; 26D labels can differ slightly.');
};
add('ap-2a-1', 'config', 'common-options', 'Manage Common Options for Payables and Procurement page', 'Default Distributions, Automatic Offsets, One Time Payments and Currency Conversion regions for one business unit. Liability, Prepayment, both conversion rate variance accounts and Discount Taken are marked required here.');
add('ap-2a-2', 'concept', 'automatic-offsets', 'Automatic Offsets region with the Offset Segments choice', 'Offset Segments has three choices: None, Primary balancing segment, and All segments, except natural account. Here Primary balancing segment is selected.');
add('ap-2b-1', 'config', 'invoice-options', 'Manage Invoice Options page, Invoice Entry region', 'Invoice Entry check boxes on the left; Pay Group, Payment Priority, Payment Terms and the four date basis fields on the right.');
add('ap-2c-1', 'config', 'payment-options', 'Manage Payment Options page', 'Payment Accounting and Overrides with Account for Payment set to At payment issue and clearing, then Currency Conversion and Bank Charges.');
add('ap-2d-1', 'config', 'payables-calendar', 'Create Payables Calendar page with generated periods', 'A monthly General purpose calendar: fill the header, click Generate Periods, and the period rows appear below.');
add('ap-2d-2', 'config', 'ap-payment-terms', 'Edit Payment Terms page', 'One installment, 100% due in 30 days, with a first discount of 5% within 10 days, shared through the COMMON set in Set Assignments.');
add('ap-2d-3', 'config', 'distribution-set', 'Create Distribution Set page', 'A 100% distribution set with one line and its distribution combination.');
add('ap-2d-4', 'process', 'invoice-tolerances', 'Create Invoice Tolerances page', 'A quantity-based tolerance template: each tolerance row has Active, Tolerance Limit and the hold it raises. Received Percentage and Price Percentage are switched on at 10.');
add('ap-2d-5', 'config', 'hold-release-names', 'Manage Invoice Holds and Releases page with the create dialog', 'The list shows predefined hold and release names; the dialog creates a new one with Type, Name, the Allow check boxes and Hold Resolution Options.');
add('ap-2g-2', 'config', 'payment-process-profile', 'Edit Payment Process Profile page, Usage Rules tab', 'Header with Payment File Format, Processing Type and Payment Confirmation Point; tabs for Usage Rules, Payment System, Payment, Payment File, Grouping, Reporting and Additional Information.');
add('ap-1f-1', 'config', 'ppr-template', 'Create Payment Process Request Template, Payment and Processing Options tab', 'The template sets the disbursement bank account, payment document, payment process profile, processing options such as Review proposed payments, and validation failure handling.');
add('ap-1f-3', 'config', 'pay-in-full', 'Pay in Full dialog for one invoice', 'A quick payment from the invoice: bank account, payment process profile and payment document, then Submit.');
add('ap-1c-7', 'config', 'installments', 'Manage Installments dialog', 'One installment row with due date, gross and unpaid amounts, payment priority and method; the Discounts tab below holds the discount date and amount. Place Hold and Split Installment act on the selected row.');
add('ap-1d-3', 'process', 'invoice-holds-summary', 'Invoice Summary pop-up showing status and holds', 'Validation shows Needs revalidation and Manual Holds shows 1; the Holds column counts each hold type.');
add('ap-1f-10', 'process', 'void-payment', 'Void Payment dialog with the Invoice Action list', 'Void Date and Accounting Date, then Invoice Action: Cancel invoice, None, or Place hold on invoice.');
add('ap-1g-1', 'accounting', 'invoice-accounting-lines', 'Accounting Lines window for a validated standard invoice', 'Invoice Validated event: Item expense debit and Liability credit. The pop-up shows each segment of the liability account.');
add('ap-1b-3', 'process', 'merge-suppliers', 'Merge Suppliers page with Transfer Options list', 'From supplier and site, To supplier, Copy Site, and Transfer Options: All Invoices, None, Purchase Orders, Purchase Orders and All Invoices, Purchase Orders and Unpaid Invoices, Unpaid Invoices.');
add('ap-1f-9', 'config', 'interest-rates', 'Manage Interest Rates page', 'Each row is a date range and its rate (%).');
})();
