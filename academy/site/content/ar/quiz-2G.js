// Section quiz for AR 2G.
(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, type: scenario ? 'scenario' : 'mcq', level, topic, scenario, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src });
FFA.quizzes['ar/2G'] = [
  Q('q-ar-2g-001', 'ar-2g-1', 'basic', 'What is the most a truncated card number may show?', ['First eight digits', 'First six or last four digits', 'All digits to admins', 'Last six digits'], 1, 'The rest must be masked or removed.', 'fairp', 'PCI DSS Credit Card Processing Requirements'),
  Q('q-ar-2g-002', 'ar-2g-1', 'intermediate', 'Which way of moving card data is allowed?', ['Email attachment', 'Descriptive flexfield', 'Supported business flows only', 'File transfer'], 2, 'Other channels are prohibited, even for tokens.', 'fairp', 'PCI DSS Credit Card Processing Requirements'),
  Q('q-ar-2g-003', 'ar-2g-1', 'basic', 'What does tokenization do?', ['Encrypts in place', 'Replaces the card number with a surrogate token from a provider', 'Deletes the card', 'Masks on screen only'], 1, 'The provider stores the sensitive data.', 'fairp', 'How You Enable Credit Card Tokenization'),
  Q('q-ar-2g-004', 'ar-2g-1', 'intermediate', 'Where do you select the tokenization payment system?', ['Manage Receivables System Options', 'Manage System Security Options', 'Manage Internal Payees', 'Customer profile'], 1, 'Edit Tokenization Payment System.', 'fairp', 'How You Enable Credit Card Tokenization'),
  Q('q-ar-2g-005', 'ar-2g-1', 'advanced', 'What must be true of legacy card numbers before Import Legacy Credit Cards?', ['Encrypted', 'Tokenized', 'Masked', 'Nothing'], 1, 'To stay PCI compliant.', 'fairp', 'How Imported Legacy Credit Cards Are Processed', 'Vision US migrates saved cards.'),
  Q('q-ar-2g-006', 'ar-2g-1', 'intermediate', 'You reload rejected legacy card rows. What must change?', ['Customer number', 'Origin Site Purpose Source Reference (new unique value)', 'Card token', 'Owner level'], 1, 'Load them in a new spreadsheet.', 'fairp', 'How Imported Legacy Credit Cards Are Processed'),
  Q('q-ar-2g-007', 'ar-2g-1', 'intermediate', 'What must you configure to enable the Import Legacy Credit Cards program?', ['A Receivables system option', 'The ORA_IBY_DTK_RUN lookup', 'A customer profile class', 'A descriptive flexfield'], 1, 'Configure it before importing.', 'fairp', 'How Imported Legacy Credit Cards Are Processed'),
  Q('q-ar-2g-008', 'ar-2g-1', 'basic', 'Can you delete unused columns in the legacy card template?', ['Yes', 'No; hide them instead', 'Only the last', 'Only optional'], 1, 'Deleting or reordering columns makes the upload fail.', 'fairp', 'How Imported Legacy Credit Cards Are Processed'),
];
})();
