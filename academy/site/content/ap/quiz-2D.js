// Section quiz for AP 2D Payables configuration.
(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, type: scenario ? 'scenario' : 'mcq', level, topic, scenario, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src });
FFA.quizzes['ap/2D'] = [
  Q('q-ap-2d-001', 'ap-2d-1', 'basic', 'Which of these is NOT a use of Payables calendars?', ['Recurring invoices', 'Payment terms', 'Opening GL periods', 'Automatic withholding tax'], 2, 'Payables calendar periods are separate from accounting periods.', 'faipp', "What's a Payables calendar?"),
  Q('q-ap-2d-002', 'ap-2d-1', 'intermediate', 'How many periods per year does a 4-5-4 frequency create?', ['4', '12', '13', '52'], 1, 'Four-week periods with one five-week period per quarter.', 'faipp', 'Considerations for Payables Calendar Period Frequencies'),
  Q('q-ap-2d-003', 'ap-2d-2', 'intermediate', 'Which sharing method do payment terms use?', ['Assignment to one set only', 'Assignment to multiple sets, no common values allowed', 'Assignment to one set with common values', 'No sharing'], 1, 'Reference group Payables Payment Terms, determinant business unit.', 'faipp', 'Payment Terms and Reference Data Sharing'),
  Q('q-ap-2d-004', 'ap-2d-2', 'advanced', 'Which term must be assigned to the BU\'s set before defining Common Options for Payables and Procurement?', ['Net 30', 'Immediate', '2/10 Net 30', 'None'], 1, 'Oracle calls this out explicitly.', 'faipp', 'Payment Terms and Reference Data Sharing'),
  Q('q-ap-2d-005', 'ap-2d-3', 'basic', 'You don\'t know the allocation percentages in advance. Which distribution set?', ['100 percent', '0 percent', 'Skeleton', 'Recurring'], 1, 'Enter amounts at invoice entry.', 'faipp', 'Distribution Sets'),
  Q('q-ap-2d-006', 'ap-2d-5', 'intermediate', 'Under which hold types can you define your own holds?', ['Matching Hold Reason and Variance Hold Reason', 'Invoice Hold Reason and Invoice Line Reason', 'Account Hold Reason', 'Any type'], 1, 'The other hold types are predefined only.', 'faipp', 'Invoice Holds and Releases'),
  Q('q-ap-2d-007', 'ap-2d-6', 'advanced', 'A line is matched to a PO. Will TAD derive its expense account?', ['Yes', 'No', 'Only at validation', 'Only for freight'], 1, 'TAD applies only to lines not matched to a PO.', 'fappp', 'Overview of Transaction Account Definition', 'Vision US enabled TAD for its BU.'),
  Q('q-ap-2d-008', 'ap-2d-6', 'intermediate', 'Where do you turn on TAD?', ['Manage Payment Options', 'Manage Payables Invoice Options, Account Derivation Method', 'Manage Ledger Options', 'Supplier site'], 1, 'Scope Business Unit.', 'faipp', 'Activating Transaction Account Definition'),
  Q('q-ap-2d-009', 'ap-2d-7', 'intermediate', 'What does Payables auditing record for transaction business objects?', ['Creation only', 'Modification and removal', 'Nothing', 'Only scheduled process changes'], 1, 'Setup objects also record creation.', 'faipp', 'Auditing Payables Business Objects'),
  Q('q-ap-2d-010', 'ap-2d-8', 'basic', 'Why use lease sources in Payables accounting rules?', ['To create leases', 'To keep invoice accounting consistent with Lease Accounting', 'To pay leases', 'To validate tax'], 1, 'Sources include Lease Number and ROU Flag Value.', 'faipp', 'Accounting Configuration for Lease Accounting Invoices'),
];
})();
