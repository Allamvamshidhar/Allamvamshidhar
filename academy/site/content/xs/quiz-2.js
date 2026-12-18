(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, topic, level, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src, scenario });
FFA.quizzes['xs/2'] = [
  Q('q-xs-2-001', 'xs-2-1', 'intermediate', 'A bounced cheque was already reconciled. Why can\'t Receivables reverse it yet?', ['Receipts reconciled in Cash Management can\'t be reversed', 'Bounced cheques are deleted', 'The period is closed', 'Only GL can reverse'], 0, 'Unreconcile first.', 'faofc', "Why can't I reverse a receipt?"),
  Q('q-xs-2-002', 'xs-2-1', 'basic', 'No money was actually received. Which receipt action fits?', ['Reverse', 'Unapply', 'Delete', 'Write off'], 0, 'Reverse reopens the items it closed.', 'faofc', "What's the difference between reversing a receipt, unapplying a receipt, and deleting a receipt?"),
  Q('q-xs-2-003', 'xs-2-1', 'advanced', 'A receipt with a posted chargeback must be reversed. Which reversal?', ['Debit memo reversal', 'Standard reversal', 'Delete', 'Unapply'], 0, 'Keeps applications and bills one debit memo.', 'faofc', 'Considerations for Reversing Receipts'),
  Q('q-xs-2-004', 'xs-2-2', 'basic', 'First step before refunding an overpayment?', ['Unapply the refund amount', 'Reverse the receipt', 'Create a Payables invoice', 'Close the period'], 0, 'Or apply an on-account credit memo.', 'faofc', 'How You Issue Manual Refunds'),
  Q('q-xs-2-005', 'xs-2-2', 'intermediate', 'Where does a non-card Receivables refund go after you save it?', ['To Payables, which validates it and sends a payment request to Payments', 'Straight to the bank', 'To GL', 'To Cash Management'], 0, 'Card refunds go straight to Payments.', 'faofc', 'How You Issue Manual Refunds'),
  Q('q-xs-2-006', 'xs-2-2', 'intermediate', 'Which receipts can be refunded?', ['Remitted or cleared ones', 'Any', 'Only reversed', 'Only unidentified'], 0, 'Never more than the unapplied amount.', 'faofc', 'How You Issue Manual Refunds'),
  Q('q-xs-2-007', 'xs-2-3', 'intermediate', 'Who submits a netting settlement?', ['The netting manager', 'The GL accountant', 'The supplier', 'The bank'], 0, 'Or creates it without review.', 'ocuar', 'Netting Settlement Report'),
  Q('q-xs-2-008', 'xs-2-3', 'basic', 'How do you get a letter for both parties at each settlement?', ['Enable Generate Netting Letter on the agreement', 'Run a GL report', 'Email manually only', 'Not possible'], 0, 'Runs automatically at settlement.', 'ocuar', 'Netting Settlement Letter'),
  Q('q-xs-2-009', 'xs-2-4', 'intermediate', 'Where is a realized gain on a foreign currency receipt recorded?', ['In Receivables when the application posts at a changed rate', 'In GL revaluation', 'In Cash Management', 'Nowhere'], 0, 'Unrealized comes from revaluation.', 'faofc', 'Guidelines for Applying Receipts and On-Account Credit Memos'),
  Q('q-xs-2-010', 'xs-2-4', 'advanced', 'What happens to a balance sheet revaluation journal next period?', ['It is reversed', 'It stays', 'It is deleted', 'It moves to retained earnings'], 0, 'PTD income statement revaluations aren\'t reversed.', 'faugl', 'Revaluation Process'),
];
})();
