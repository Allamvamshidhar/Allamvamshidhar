// Section quiz for AP 2G Disbursements setup.
(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, type: scenario ? 'scenario' : 'mcq', level, topic, scenario, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src });
FFA.quizzes['ap/2G'] = [
  Q('q-ap-2g-001', 'ap-2g-1', 'basic', 'Until usage rules are added, where is a payment method available?', ['Nowhere', 'All transactions', 'Only Payables', 'Only the creating BU'], 1, 'Usage rules narrow it.', 'faipp', 'Usage Rules'),
  Q('q-ap-2g-002', 'ap-2g-1', 'intermediate', 'Defaulting rules are Check first, EFT second. An invoice matches both. Which method defaults?', ['EFT', 'Check', 'Neither', 'User is asked'], 1, 'First match wins.', 'faipp', 'Payment Method Defaulting'),
  Q('q-ap-2g-003', 'ap-2g-2', 'intermediate', 'Two profiles\' usage rules both fit a document payable. What happens?', ['First created is used', 'User intervention is needed', 'Payment fails', 'Both are used'], 1, 'Keep usage rules no broader than needed.', 'faipp', 'Usage Rules'),
  Q('q-ap-2g-004', 'ap-2g-3', 'advanced', 'You create a new Analytics Publisher template. What else do you need?', ['Nothing', 'A new format and a new payment process profile', 'A new payment method', 'A new bank account'], 1, 'Modifying the existing template with the same name doesn\'t.', 'faipp', 'How You Use Oracle Analytics Publisher to Modify Templates for Use with Formats'),
  Q('q-ap-2g-005', 'ap-2g-3', 'intermediate', 'You want invoice clerks to see validation failures at entry. Attach the validation to…', ['The format', 'The payment method', 'The bank account', 'The supplier'], 1, 'Method validations run when the invoice is saved.', 'faipp', 'Options for Validations'),
  Q('q-ap-2g-006', 'ap-2g-4', 'advanced', 'After a production-to-test refresh, what must you change before running payments?', ['Nothing', 'Point the transmission configuration to the bank\'s nonproduction server', 'Delete payment methods', 'Recreate suppliers'], 1, 'Otherwise files can reach the bank\'s production server.', 'faipp', 'How You Set Up Transmission Configurations'),
  Q('q-ap-2g-007', 'ap-2g-4', 'basic', 'Is a payment system required for printed checks?', ['Yes, always', 'No, though positive pay may need one', 'Only for USD', 'Only with PGP'], 1, 'Electronic transmission needs one.', 'faipp', 'How You Set Up a Payment System'),
  Q('q-ap-2g-008', 'ap-2g-5', 'intermediate', 'Which payments go through payment approval?', ['All payments', 'Only payments from payment process requests', 'Only manual payments', 'Only quick payments'], 1, 'Create Payments page payments aren\'t supported.', 'faipp', 'How You Set Up Payment Approval'),
  Q('q-ap-2g-009', 'ap-2g-6', 'intermediate', 'Up to how many bank account digits can you unmask?', ['Four', 'Six', 'Eight', 'All'], 1, 'Credit cards: up to four.', 'faipp', 'Options for System Security'),
  Q('q-ap-2g-010', 'ap-2g-6', 'advanced', 'You imported supplier bank accounts. What should you run next?', ['Nothing', 'Encrypt Bank Account Data', 'Rotate master key', 'Remove PII'], 1, 'Run it immediately after the import.', 'faipp', 'Options for System Security'),
];
})();
