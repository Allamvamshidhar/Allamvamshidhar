// Section quiz for FA 2E.
(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, type: scenario ? 'scenario' : 'mcq', level, topic, scenario, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src });
FFA.quizzes['fa/2E'] = [
  Q('q-fa-2e-001', 'fa-2e-1', 'basic', 'Capitalization 3,000 and low value 5,000. How is a 4,000 asset treated?', ['Expensed', 'Low value, fully depreciated', 'Capitalized normally', 'Rejected'], 1, 'Below 3,000 is expensed; 5,000 or more is capitalized.', 'faias', 'Overview of Capitalization Threshold Amounts'),
  Q('q-fa-2e-002', 'fa-2e-1', 'intermediate', 'Seven units at 4,400 each, threshold 5,000, type Unit. Result?', ['Capitalized', 'Expensed', 'Low value', 'Split'], 1, 'Type Cost would compare 30,800 and capitalize.', 'faias', 'Overview of Capitalization Threshold Amounts'),
  Q('q-fa-2e-003', 'fa-2e-1', 'intermediate', 'Which lookup type shows the threshold fields for a book?', ['ORA_FA_ALLOW_CAP_THRESHOLD', 'ORA_FA_ALLOW_GROUP', 'ORA_FA_ALLOW_OVERRIDE', 'FA_ENABLE_TAC'], 0, 'Add the book name as a code.', 'faias', 'Enable Capitalization Thresholds'),
  Q('q-fa-2e-004', 'fa-2e-1', 'advanced', 'A line\'s cost changes after threshold validation. Is it revalidated?', ['Yes, automatically', 'No; validation can\'t be done again', 'Only at period close', 'Only if expensed'], 1, 'Decide manually whether to change low-value status.', 'faias', 'Validate Capitalization Threshold Results'),
  Q('q-fa-2e-005', 'fa-2e-1', 'advanced', 'When should you NOT enable Default status to Post for Payables invoice lines?', ['When categories default accounts', 'When additions need approval', 'When using thresholds', 'When using tax books'], 1, 'Also not with required DFFs or segregation of duties.', 'faias', 'How to Default Asset Status to Post for Payables Invoice Lines'),
];
})();
