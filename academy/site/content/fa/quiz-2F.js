// Section quiz for FA 2F.
(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, type: scenario ? 'scenario' : 'mcq', level, topic, scenario, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src });
FFA.quizzes['fa/2F'] = [
  Q('q-fa-2f-001', 'fa-2f-1', 'basic', 'How does a calculated method get its annual rate?', ['From a table', '1 ÷ life in years', 'Rate × NBV', 'A formula'], 1, 'It spreads value evenly.', 'faias', 'Depreciation Methods'),
  Q('q-fa-2f-002', 'fa-2f-1', 'intermediate', 'A method is already in use and needs a change. What do you do?', ['Edit it', 'Create a new method', 'Delete and recreate', 'Change the category'], 1, 'Methods in use can\'t be modified.', 'faias', 'Depreciation Methods'),
  Q('q-fa-2f-003', 'fa-2f-1', 'intermediate', 'An asset no longer needs bonus depreciation. What do you do?', ['Remove the bonus rule', 'Change to a bonus rule with zero rate', 'Retire it', 'Change category'], 1, 'Bonus rules can\'t be removed.', 'faias', 'Depreciation Methods'),
  Q('q-fa-2f-004', 'fa-2f-1', 'basic', 'Machinery 7,800 with a 39-period life. Periodic depreciation?', ['150', '200', '650', '7,800'], 1, '7,800 ÷ 39.', 'faias', 'Use a Life in Periods Depreciation Method'),
  Q('q-fa-2f-005', 'fa-2f-1', 'advanced', 'What calendars does a book need to allow annuity depreciation?', ['Quarterly', 'Monthly depreciation and prorate calendars', '4-4-5', 'Any'], 1, 'Opt in first, then tick Allow annuity depreciation.', 'faias', 'Enable Annuity Depreciation'),
  Q('q-fa-2f-006', 'fa-2f-1', 'advanced', 'How do you enter an 8% annuity rate in an FBDI template?', ['8', '0.08', '8%', '800'], 1, 'On pages and ADFdi spreadsheets enter 8.', 'faias', 'How You Add Assets With an Annuity Depreciation Method and Interest Rate'),
  Q('q-fa-2f-007', 'fa-2f-1', 'intermediate', 'Which accounts are set on the category for annuity assets?', ['Annuity Interest and Annuity Revenue', 'Lease clearing', 'CIP clearing', 'Bonus reserve'], 0, 'Plus the annuity method and rate on Default Rules.', 'faias', 'Assign Annuity Depreciation Attributes to Categories'),
];
})();
