// Section quiz for AR 2H.
(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, type: scenario ? 'scenario' : 'mcq', level, topic, scenario, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src });
FFA.quizzes['ar/2H'] = [
  Q('q-ar-2h-001', 'ar-2h-1', 'basic', 'Which business purposes make a customer site a drawee for bills from transactions?', ['Ship-to and Bill-to', 'Drawee and Bill-to', 'Drawee only', 'Statements'], 1, 'Assign the site as bill-to on the transactions too.', 'fairp', 'How can I create a customer drawee?'),
  Q('q-ar-2h-002', 'ar-2h-1', 'intermediate', 'Which creation method does a bills receivable creation receipt class use?', ['Automatic', 'Manual', 'Bills Receivable', 'Bills Receivable Remittance'], 2, 'Remittance methods use Bills Receivable Remittance.', 'fairp', 'Create a Bills Receivable Creation Receipt Method'),
  Q('q-ar-2h-003', 'ar-2h-1', 'advanced', 'An AED 100,000 invoice goes on a bill with a maximum of AED 90,000. Result?', ['Rejected', 'Bill of 90,000; 10,000 stays open on the invoice', 'Two bills', 'Bill of 100,000'], 1, 'Partial amounts can remain unapplied.', 'fairp', 'Create a Bills Receivable Creation Receipt Method', 'Vision Gulf monthly batch.'),
  Q('q-ar-2h-004', 'ar-2h-1', 'intermediate', 'Which rule creates a separate bill for each payment schedule?', ['One per Invoice', 'One per Payment Schedule', 'One per Site', 'One per Customer'], 1, 'No grouping.', 'fairp', 'Create a Bills Receivable Creation Receipt Method'),
  Q('q-ar-2h-005', 'ar-2h-1', 'intermediate', 'Which transactions can\'t be included by Create Bills Receivable Batch?', ['Debit memos', 'Disputed transactions and other bills', 'Credit memos', 'Foreign currency'], 1, 'The rest are eligible subject to parameters.', 'fairp', 'Prepare Transactions for Bills Receivable Batches'),
  Q('q-ar-2h-006', 'ar-2h-1', 'intermediate', 'How do you set up an unsigned bill receivable transaction type?', ['Check Signed', 'Leave Signed and Issued by drawee unchecked', 'Check Issued by drawee', 'Use a debit memo'], 1, 'Signed bills need drawee acceptance.', 'fairp', "What's the difference between a signed and unsigned bill receivable?"),
  Q('q-ar-2h-007', 'ar-2h-1', 'advanced', 'For factoring with recourse, what does Risk Elimination Days set?', ['Clearing of the drawee receipt', 'Days after maturity to clear the short-term debt', 'Lead days', 'Collection days'], 1, 'Clearing Days covers the cash advance receipt.', 'fairp', 'Create a Remittance Bank Account for Bills Receivable'),
  Q('q-ar-2h-008', 'ar-2h-1', 'intermediate', 'How can late charges be presented on bills receivable?', ['Adjustment', 'Debit memo or invoice only', 'Not at all', 'Credit memo'], 1, 'Bills can\'t be adjusted.', 'fairp', 'How can I present late charges on bills receivable?'),
];
})();
