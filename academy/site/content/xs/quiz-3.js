(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, topic, level, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src, scenario });
FFA.quizzes['xs/3'] = [
  Q('q-xs-3-001', 'xs-3-1', 'basic', 'Which Payables process sends invoice lines to Assets?', ['Create Mass Additions', 'Create Accounting', 'Post Mass Additions', 'Calculate Depreciation'], 0, 'Assets then reviews the lines.', 'faalm', 'How Payables Source Lines Are Imported'),
  Q('q-xs-3-002', 'xs-3-1', 'intermediate', 'An approved asset invoice isn\'t picked up by Create Mass Additions. Likely cause?', ['It hasn\'t been posted to GL from Payables', 'It is in USD', 'It has a discount', 'It was run twice'], 0, 'Posting is required.', 'faalm', 'How Payables Source Lines Are Imported'),
  Q('q-xs-3-003', 'xs-3-1', 'advanced', 'Mass additions were created for the wrong corporate book. Can you undo and resend?', ['No', 'Yes, rerun the process', 'Only in Draft', 'Only for CIP'], 0, 'Provide the book on invoices.', 'faalm', 'How Payables Source Lines Are Imported'),
  Q('q-xs-3-004', 'xs-3-2', 'intermediate', 'Can you edit a Payables source line inside Assets?', ['No; correct the invoice in Payables', 'Yes', 'Only the amount', 'Only the description'], 0, 'Manual source lines can be changed.', 'faalm', 'Adjustments'),
  Q('q-xs-3-005', 'xs-3-2', 'intermediate', 'A negative mass addition is added to an existing asset. What is it?', ['A cost adjustment', 'A retirement', 'A transfer', 'A new asset'], 0, 'Cost adjustments can be automatic.', 'faalm', 'Adjustments'),
  Q('q-xs-3-006', 'xs-3-2', 'advanced', 'You adjust an asset after depreciation ran but before close. What happens?', ['Depreciation rolls back for that asset; run it again', 'Nothing', 'The book closes', 'All assets roll back'], 0, 'Only that asset.', 'faalm', 'How can I execute additional transactions after processing depreciation?'),
  Q('q-xs-3-007', 'xs-3-3', 'intermediate', 'After a category change, do depreciation rules update to the new category\'s defaults?', ['No; change them manually', 'Yes', 'Only life', 'Only in tax books'], 0, 'Or use mass adjustments.', 'faalm', 'Change Categories'),
  Q('q-xs-3-008', 'xs-3-3', 'intermediate', 'What journals does a category change in a later period create?', ['Transfer of cost and accumulated depreciation to the new category accounts', 'None', 'Only depreciation', 'A retirement'], 0, 'When you create journals.', 'faalm', 'Change Categories'),
  Q('q-xs-3-009', 'xs-3-3', 'basic', 'Expensed adjustment after depreciation: where does the catch-up go?', ['All in the current period', 'Spread over remaining life', 'Prior periods', 'Nowhere'], 0, 'Amortize spreads it.', 'faalm', 'Adjustments'),
  Q('q-xs-3-010', 'xs-3-3', 'advanced', 'An asset already has an amortized adjustment in a book. Can a later adjustment be expensed there?', ['No', 'Yes', 'Only for cost', 'Only at year end'], 0, 'Amortize locks it.', 'faalm', 'Adjustments'),
];
})();
