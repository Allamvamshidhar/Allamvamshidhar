// Section quiz for FA 2D.
(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, type: scenario ? 'scenario' : 'mcq', level, topic, scenario, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src });
FFA.quizzes['fa/2D'] = [
  Q('q-fa-2d-001', 'fa-2d-1', 'basic', 'Which two calendars does each book need?', ['GL and AP', 'Depreciation and prorate', 'Fiscal and tax', 'Monthly and quarterly'], 1, 'One calendar can serve both.', 'faias', 'Considerations for Creating Calendars'),
  Q('q-fa-2d-002', 'fa-2d-1', 'intermediate', 'Depreciation fails at year start. What\'s a likely setup cause?', ['No categories', 'The current fiscal year is the last one defined', 'No locations', 'No tax book'], 1, 'Define at least one fiscal year beyond the current one.', 'faias', 'Fiscal Years'),
  Q('q-fa-2d-003', 'fa-2d-1', 'intermediate', 'With a half-year prorate convention, what is the prorate date?', ['Date in service', 'Midpoint of the fiscal year', 'Start of next month', 'Year end'], 1, 'All assets added that year get half a year.', 'faias', 'Prorate and Retirement Conventions'),
  Q('q-fa-2d-004', 'fa-2d-1', 'advanced', 'What does the prorate calendar determine?', ['Number of periods', 'The prorate period used to pick the rate', 'GL periods', 'Retirement date'], 1, 'The depreciation calendar sets the number of periods.', 'faias', 'Considerations for Creating Calendars'),
];
})();
