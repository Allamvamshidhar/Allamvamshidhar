(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, topic, level, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src, scenario });
FFA.quizzes['co/1B'] = [
  Q('q-co-1b-001', 'co-1b-1', 'basic', 'Which preferences can be set per business unit?', ['Preferences', 'Global preferences', 'Neither', 'Only aging'], 0, 'Global ones shape the work area.', 'fairp', "What's the difference between Global Preferences and Preferences?"),
  Q('q-co-1b-002', 'co-1b-1', 'intermediate', 'How many bucket lines can an aging method have?', ['2 to 7', '1 to 10', 'Exactly 5', 'Unlimited'], 0, 'No gaps from -9999 to 9999.', 'fairp', 'Create an Aging Method'),
  Q('q-co-1b-003', 'co-1b-1', 'intermediate', 'How do you change a predefined aging method?', ['Duplicate it and edit the copy', 'Edit it directly', 'You cannot use it', 'Delete and recreate it'], 0, 'Predefined methods are locked.', 'fairp', 'How can I modify a predefined aging method?'),
  Q('q-co-1b-004', 'co-1b-1', 'intermediate', 'What must exist before creating a collector?', ['An HR employee and a CRM resource', 'A supplier', 'A bank account', 'A ledger'], 0, 'Then type Employee.', 'fairp', 'Guidelines for Setting Up a Collector'),
  Q('q-co-1b-005', 'co-1b-2', 'intermediate', 'Data point weights in a scoring formula must total what?', ['1', '100', '10', 'Any value'], 0, 'For example 0.25 and 0.75.', 'fairp', 'Scoring Formulas'),
  Q('q-co-1b-006', 'co-1b-2', 'advanced', 'Score 35; strategies exist for 50 and 30. Which is assigned?', ['The 30 (harder) strategy', 'The 50 strategy', 'None', 'Both'], 0, 'It searches downward.', 'fairp', 'Processing Strategies'),
  Q('q-co-1b-007', 'co-1b-2', 'intermediate', 'Which program applies a new scoring formula?', ['Collections Scoring as Job', 'Promise Reconciliation', 'Send Dunning Letters', 'AutoInvoice'], 0, 'Score shows in Customer Hierarchy.', 'fairp', 'Create a Scoring Formula'),
  Q('q-co-1b-008', 'co-1b-2', 'basic', 'Which task type is done by third-party agencies?', ['External', 'Manual', 'Automatic', 'Optional'], 0, 'Manual = collector; automatic = correspondence.', 'fairp', 'Create a Task'),
  Q('q-co-1b-009', 'co-1b-2', 'advanced', 'Can strategies and dunning plans be used together?', ['No, one or the other', 'Yes', 'Only per BU', 'Only for sites'], 0, 'Alternatives.', 'fairp', 'Collections Strategies'),
  Q('q-co-1b-010', 'co-1b-3', 'advanced', 'Amount overdue is below the Amount Overdue Lower Threshold. Which group?', ['Below Threshold Strategy Group', 'Above Threshold Strategy Group', 'No strategy', 'Default dunning plan'], 0, 'Otherwise the segment group.', 'fairp', 'Define Scoring Formula and Delinquent Strategy Assignments by Segment'),
  Q('q-co-1b-011', 'co-1b-3', 'intermediate', 'Which process runs first: Delinquency Management or Scoring and Strategy Assignments?', ['Collections Delinquency Management', 'Collections Scoring and Strategy Assignments', 'Either', 'Neither is needed'], 0, 'Then scoring and strategy.', 'fairp', 'Define Predelinquent Strategy Assignments by Segment'),
];
})();
