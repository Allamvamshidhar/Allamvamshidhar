// Section quiz for 1I Average balances.
(function () {
const S = FFA.S;
const Q = (id, level, q, options, answer, explain, src, scenario) => ({ id, type: scenario ? 'scenario' : 'mcq', level, topic: 'gl-1i-1', scenario, q, options, answer, explain, source: S('faugl', src) });
FFA.quizzes['gl/1I'] = [
  Q('q-1i-001', 'basic', 'Average balances are calculated by which date?', ['Posting date', 'Effective date', 'Creation date', 'Period end'], 1, 'Average balances use each transaction\'s effective date.', 'Overview of Average Balance Processing'),
  Q('q-1i-002', 'intermediate', 'With average balances on, journals must balance…', ['By period only', 'By each effective date', 'By batch only', 'Not at all'], 1, 'Debits and credits must balance for each effective date.', 'Key Aspects of Average Balance Processing'),
  Q('q-1i-003', 'intermediate', 'When can income statement accounts be included in average balances?', ['Any time', 'Only for newly created ledgers', 'After first period close', 'Never'], 1, 'Only for new ledgers.', 'Set Up Average Balance Processing'),
  Q('q-1i-004', 'advanced', 'Day 3 aggregate is 3,200. A backdated entry of 500 effective day 1 posts. New day-3 average?', ['1,066.67', '1,233.33', '1,566.66', '1,600'], 2, '500 adds to each of three EOD balances: 3,200 + 1,500 = 4,700; ÷ 3 = 1,566.66.', 'Backdated Transactions and Average Balances'),
  Q('q-1i-005', 'intermediate', 'Which balances can\'t be tracked as averages?', ['Actual', 'Budget and encumbrance', 'Foreign currency', 'Balance sheet'], 1, 'Only actual balances are tracked.', 'Amount Types for Average Balance Processing'),
];
})();
