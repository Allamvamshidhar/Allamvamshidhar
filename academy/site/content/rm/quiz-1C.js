(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, topic, level, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src, scenario });
FFA.quizzes['rm/1C'] = [
  Q('q-rm-1c-001', 'rm-1c-1', 'intermediate', 'Invalid Line Handling is left blank. Behaviour?', ['Reject line', 'Reject contract', 'Hold all lines', 'Error'], 0, 'Blank means Reject line.', 'fafrm', 'Invalid Line Handling Options'),
  Q('q-rm-1c-002', 'rm-1c-1', 'intermediate', 'What does Disable Override from Source do?', ['Ignores conversion data on source lines and uses the system option rate type', 'Stops imports', 'Blocks SSP overrides', 'Disables discards'], 0, 'Currency conversion option.', 'fafrm', 'System Options'),
  Q('q-rm-1c-003', 'rm-1c-1', 'basic', 'Default value of the Number of Processes profile option?', ['8', '1', '1000', '20'], 0, 'Processing Unit Size defaults to 1000.', 'fafrm', 'Configure Revenue Management Profile Options'),
  Q('q-rm-1c-004', 'rm-1c-1', 'intermediate', 'Which setup assigns the satisfaction plan when the model is Period?', ['Source document type', 'SSP profile', 'Item group', 'Pricing dimension'], 0, 'It also sets defaults such as revision intent.', 'fafrm', 'Source Document Types'),
  Q('q-rm-1c-005', 'rm-1c-2', 'advanced', 'Bands 0–100 and 101–1000; a line has quantity 100.1. Result?', ['No pricing dimension combination is derived', 'Lower band', 'Upper band', 'Rounded to 100'], 0, 'Avoid gaps: use 0–100 and 100–1000.', 'fafrm', 'Pricing Dimension Bands'),
  Q('q-rm-1c-006', 'rm-1c-2', 'intermediate', 'Maximum segments in a pricing dimension structure?', ['30', '10', '5', '60'], 0, 'Each segment is a pricing dimension.', 'fafrm', 'Pricing Dimensions'),
  Q('q-rm-1c-007', 'rm-1c-2', 'intermediate', 'What decides a contract\'s SSP effective period?', ['The contract date', 'The invoice date', 'The freeze date', 'The GL date'], 0, 'Create effective periods first.', 'fafrm', 'Create Standalone Selling Price Effective Periods'),
  Q('q-rm-1c-008', 'rm-1c-3', 'intermediate', 'Predefined party-based contract identification uses what time frame?', ['30 days', '7 days', '90 days', 'One period'], 0, 'Others: by source document, by line.', 'fafrm', 'Contract Identification Rules'),
  Q('q-rm-1c-009', 'rm-1c-3', 'advanced', 'Which satisfaction plan takes its duration from the plan itself?', ['Fixed schedule', 'Variable schedule', 'Daily revenue rate, all periods', 'Daily revenue rate, partial periods'], 0, 'E.g. 30/30/40 over three periods.', 'fafrm', 'Performance Satisfaction Plans'),
  Q('q-rm-1c-010', 'rm-1c-3', 'intermediate', 'Two performance obligation templates could match. Which is evaluated first?', ['The one with the lower priority number', 'The newer one', 'The higher priority number', 'Alphabetical'], 0, 'No templates are predefined.', 'fafrm', 'Performance Obligation Templates'),
  Q('q-rm-1c-011', 'rm-1c-3', 'intermediate', 'A free accessory is promised but never on any source line. Which setup creates its obligation?', ['Implied performance obligation template', 'Exclusion rule', 'Item group', 'Contract identification rule'], 0, 'Revenue is then allocated to it too.', 'fafrm', 'Implied Performance Obligation Templates'),
];
})();
