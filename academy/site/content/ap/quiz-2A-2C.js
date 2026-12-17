// Section quizzes for AP 2A Common options, 2B Invoice options, 2C Payment options.
(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, type: scenario ? 'scenario' : 'mcq', level, topic, scenario, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src });
const IO = 'Guidelines For Invoice Options';
FFA.quizzes['ap/2A'] = [
  Q('q-ap-2a-001', 'ap-2a-1', 'basic', 'Where is the default liability distribution set if the supplier site assignment has none?', ['Manage Invoice Options', 'Manage Common Options for Payables and Procurement', 'Manage Payment Options', 'Ledger options'], 1, 'Site assignments can override it.', 'faipp', 'Default Distributions'),
  Q('q-ap-2a-002', 'ap-2a-1', 'intermediate', 'Freight has no default distribution. What happens to freight charges?', ['Invoice is rejected', 'Prorated across item lines', 'Posted to liability', 'Held'], 1, 'Same for miscellaneous charges.', 'faipp', 'Default Distributions'),
  Q('q-ap-2a-003', 'ap-2a-1', 'advanced', 'When is realized gain or loss always calculated, whatever the Account for Payment setting?', ['At invoice validation', 'At foreign currency prepayment application', 'At period close', 'Never'], 1, 'Conversion rate gain/loss is a different thing, for receipt-accrued items.', 'faipp', "What's the difference between conversion rate gain or loss distributions and realized gain or loss distributions?"),
  Q('q-ap-2a-004', 'ap-2a-2', 'intermediate', 'With offset method All segments except natural account, where does the liability natural account come from?', ['Charge distribution', 'Header liability distribution', 'Supplier site', 'Ledger'], 1, 'All other segments come from the charge distribution.', 'faipp', 'Considerations for Offset Segments'),
  Q('q-ap-2a-005', 'ap-2a-2', 'intermediate', 'What does Oracle warn about changing automatic offsets after accounting exists?', ['Nothing', 'Inconsistencies or slow performance', 'Journals are deleted', 'It needs a new ledger'], 1, 'Decide before go-live.', 'faipp', 'Considerations for Offset Segments'),
];
FFA.quizzes['ap/2B'] = [
  Q('q-ap-2b-001', 'ap-2b-1', 'basic', 'Which invoice option puts a Matching Required hold on invoices with no PO or receipt?', ['Allow final matching', 'Hold unmatched invoices', 'Require invoice grouping', 'Recalculate invoice installments'], 1, 'It can also be set on the supplier.', 'faipp', IO),
  Q('q-ap-2b-002', 'ap-2b-1', 'intermediate', 'With Allow adjustments to paid invoices on, what still can\'t you do?', ['Cancel lines', 'Add lines', 'Modify distributions', 'Undo a non-final match'], 2, 'Accounting would be affected.', 'faipp', IO),
  Q('q-ap-2b-003', 'ap-2b-1', 'intermediate', 'What does Settlement days on prepayment options control?', ['Payment terms', 'The earliest date a prepayment can be applied', 'Discount days', 'Interest'], 1, 'System date plus settlement days.', 'faipp', IO),
  Q('q-ap-2b-004', 'ap-2b-2', 'intermediate', 'Which ledger setting makes voucher numbers required?', ['Sequencing By only', 'Enforce Document Sequencing = Payables', 'Allow document category override', 'Require invoice grouping'], 1, 'Chronological order (legal entity sequencing) also makes them required.', 'faipp', 'Document Sequencing in Payables'),
  Q('q-ap-2b-005', 'ap-2b-2', 'basic', 'By default, who can see Payables attachment categories?', ['Nobody', 'All roles', 'Only AP managers', 'Only approvers'], 1, 'Define data security policies to restrict.', 'faipp', 'Manage Attachment Security for Payables'),
  Q('q-ap-2b-006', 'ap-2b-3', 'advanced', 'Which discount allocation method can\'t you use if you exclude tax from discount calculation?', ['All invoice lines', 'Tax lines and single distribution', 'Single distribution', 'None of them'], 1, 'There\'s no tax share to allocate.', 'faipp', 'Considerations for Discount Allocation Methods'),
];
FFA.quizzes['ap/2C'] = [
  Q('q-ap-2c-001', 'ap-2c-1', 'intermediate', 'Where do you set the minimum age before a check can be escheated?', ['Manage Common Options', 'Manage Payment Options, Escheatment section', 'Manage Invoice Options', 'Payment process profile'], 1, 'The Unclaimed Fund account is on Common Options.', 'faipp', 'Configure Escheatment Options'),
  Q('q-ap-2c-002', 'ap-2c-1', 'intermediate', 'For a BU processing both invoices and payments, how many Conversion Rate Type settings are there?', ['Two independent ones', 'One shared, set on either page', 'None', 'One per supplier'], 1, 'Other currency settings differ by page.', 'faipp', "What's the difference between the currency conversion settings on the common options page and the payment options page?"),
];
})();
