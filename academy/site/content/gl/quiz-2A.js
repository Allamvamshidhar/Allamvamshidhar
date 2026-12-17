// Section quiz for 2A Enterprise structure.
(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, type: scenario ? 'scenario' : 'mcq', level, topic, scenario, q, options, answer, explain, source: S(book, src) });
FFA.quizzes['gl/2A'] = [
  Q('q-2a-001', 'gl-2a-1', 'basic', 'Which object is required because financial transactions are processed in it?', ['Division', 'Business unit', 'Shared service centre', 'Location'], 1, 'Business units are required; transactions are processed in them.', 'faigl', 'Model Your Enterprise Management Structure'),
  Q('q-2a-002', 'gl-2a-1', 'intermediate', 'When must legal entities be mapped to balancing segment values?', ['Always', 'If you use intercompany', 'Never', 'Only for secondary ledgers'], 1, 'Mapping is required if you plan to use intercompany functionality.', 'faigl', 'Model Your Enterprise Management Structure'),
  Q('q-2a-003', 'gl-2a-2', 'intermediate', 'How many Enterprise Structures Configurator configurations can you load?', ['Unlimited', 'One', 'One per country', 'Two'], 1, 'You can create many but load only one.', 'faigl', 'How You Establish Enterprise Structures Using the Enterprise Structures Configurator'),
  Q('q-2a-004', 'gl-2a-3', 'basic', 'What is an identifying jurisdiction?', ['Any tax jurisdiction', 'The first jurisdiction a legal entity must register with to do business in a country', 'A transaction tax jurisdiction', 'A payroll unit'], 1, 'It is the first registration needed to do business in a country.', 'faigl', 'Jurisdictions'),
  Q('q-2a-005', 'gl-2a-5', 'intermediate', 'A BU produces financial transactions. What must it have?', ['A division', 'An assignment to one primary ledger', 'Two ledgers', 'A shared service centre'], 1, 'BUs with business functions producing financial transactions are assigned to one primary ledger.', 'faesc', 'Business Units'),
  Q('q-2a-006', 'gl-2a-6', 'advanced', 'Payables payment terms use which sharing method?', ['One set only, no common values', 'One set only, with common values', 'Multiple sets, no common values', 'Not shared'], 2, 'A payment term can be assigned to several sets.', 'faigl', 'Reference Data Sets and Sharing Methods'),
  Q('q-2a-007', 'gl-2a-8', 'intermediate', 'Which data isn\'t exported with setup data export?', ['Ledgers', 'Account combinations', 'Value sets', 'Calendars'], 1, 'Account combinations aren\'t exported; dynamic insertion must be enabled.', 'faigl', 'Setup Data Import and Export for Oracle Fusion Financials'),
];
})();
