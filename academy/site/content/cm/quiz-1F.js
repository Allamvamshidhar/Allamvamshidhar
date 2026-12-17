// Section quiz for CM 1F.
(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, type: scenario ? 'scenario' : 'mcq', level, topic, scenario, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src });
const O = 'Overview of Cash Positioning and Forecasting';
FFA.quizzes['cm/1F'] = [
  Q('q-cm-1f-001', 'cm-1f-1', 'basic', 'Which program runs automatically after a successful Cash Position Data Extraction?', ['Cash Position Data Deletion', 'Cash Position Data Transfer', 'Autoreconciliation', 'Create Accounting'], 1, 'It keeps the cubes in sync.', 'faofc', O),
  Q('q-cm-1f-002', 'cm-1f-1', 'intermediate', 'Which pages does extraction lock?', ['Manage Bank Accounts', 'Specify Cash Positioning and Forecasting Options, and Transaction Grouping', 'Manage Transaction Codes', 'None'], 1, 'Deletion unlocks them.', 'faofc', O),
  Q('q-cm-1f-003', 'cm-1f-1', 'advanced', 'No conversion rate exists for a statement date. What does the application do?', ['Fails', 'Searches back up to 1 year for the closest rate', 'Uses 1', 'Uses the spot rate'], 1, 'The same applies to system transactions.', 'faofc', O),
  Q('q-cm-1f-004', 'cm-1f-2', 'intermediate', 'Where do overdue invoice amounts appear in the forecast?', ['On their due dates', 'In the current date columns', 'Excluded', 'In a separate report'], 1, 'Drill down for invoice and due dates.', 'faofc', 'Considerations for Cash Forecasting'),
  Q('q-cm-1f-005', 'cm-1f-3', 'intermediate', 'Transactions exist but the bank account isn\'t on the Cash Position page. What is missing?', ['A rule set', 'A prior-day statement with a closing balance', 'A transfer', 'A profile option'], 1, 'An official prior-day closing balance is needed.', 'faofc', "Why are system transactions available but the bank accounts aren't displayed on the Cash Balances work area or the Cash Position page?", 'Vision Gulf'),
  Q('q-cm-1f-006', 'cm-1f-3', 'advanced', 'How do you change the reporting currency after the cube exists?', ['Edit the field directly', 'Deletion → change → save → Extraction', 'Service request', 'You can\'t'], 1, 'The field is editable only after the cube data is deleted.', 'faofc', 'How can I change the reporting currency for the Cash Management infotiles, Cash Balances work area, and 5 Day Forecast after creating the cash position cube?'),
  Q('q-cm-1f-007', 'cm-1f-4', 'basic', 'Predictive Cash Forecasting is…', ['A Cash Management report', 'An EPM Planning application type', 'An OTBI subject area', 'A profile option'], 1, 'It integrates with AR, AP and CM.', 'faofc', 'Overview of Predictive Cash Forecasting'),
];
})();
