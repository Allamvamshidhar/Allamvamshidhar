// Section quiz for FA 1H.
(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, type: scenario ? 'scenario' : 'mcq', level, topic, scenario, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src });
FFA.quizzes['fa/1H'] = [
  Q('q-fa-1h-001', 'fa-1h-1', 'basic', 'Does a CIP asset depreciate?', ['Yes, monthly', 'No, not until placed in service', 'Only in tax books', 'Only if Allow CIP depreciation'], 1, 'It starts depreciating once capitalized.', 'faalm', 'Construction-in-Process Assets'),
  Q('q-fa-1h-002', 'fa-1h-1', 'basic', 'Where do you capitalize a CIP asset?', ['Adjust Assets', 'Capitalize CIP Assets panel tab', 'Retire Assets', 'Prepare Source Lines'], 1, 'Search, select and click Capitalize.', 'faalm', 'How can I capitalize a CIP asset?'),
  Q('q-fa-1h-003', 'fa-1h-1', 'intermediate', 'On capitalization, what becomes the asset cost?', ['The last invoice', 'The sum of all source lines', 'The category default', 'Zero'], 1, 'Depreciation rules default from the category.', 'faalm', 'Construction-in-Process Assets'),
  Q('q-fa-1h-004', 'fa-1h-1', 'intermediate', 'When can you reverse capitalize?', ['Any time', 'Only in the capitalization period and with no other transactions', 'Only after year end', 'Only in tax books'], 1, 'The date placed in service stays unchanged.', 'faalm', 'Construction-in-Process Assets'),
  Q('q-fa-1h-005', 'fa-1h-1', 'advanced', 'CIP assets are copied to the tax book automatically. Can you adjust them directly in the tax book?', ['Yes', 'No: transact in the corporate book and it replicates', 'Only cost', 'Only before capitalization'], 1, 'They capitalize in the tax book when the corporate asset does.', 'faalm', 'Construction-in-Process Assets'),
  Q('q-fa-1h-006', 'fa-1h-1', 'advanced', 'Vision US capitalized an asset last period and reverse capitalizes it now. Is that allowed?', ['Yes', 'No: reverse only in the capitalization period', 'Only with approval', 'Only by mass'], 1, 'Reverse capitalize only in the period you capitalized.', 'faalm', 'Construction-in-Process Assets', 'Vision US'),
];
})();
