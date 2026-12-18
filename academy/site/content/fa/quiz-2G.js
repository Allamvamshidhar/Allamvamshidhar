// Section quiz for FA 2G.
(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, type: scenario ? 'scenario' : 'mcq', level, topic, scenario, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src });
FFA.quizzes['fa/2G'] = [
  Q('q-fa-2g-001', 'fa-2g-1', 'basic', 'Which category account is the contra account to asset cost?', ['Asset Clearing', 'Accumulated Depreciation', 'CIP Cost', 'Bonus Expense'], 1, 'Depreciation expense is charged separately.', 'faias', 'Overview of Asset Categories'),
  Q('q-fa-2g-002', 'fa-2g-1', 'intermediate', 'No Bonus Expense account is entered. What is used?', ['Nothing', 'The depreciation expense account', 'Asset cost', 'Clearing'], 1, 'Bonus reserve defaults to accumulated depreciation.', 'faias', 'Overview of Asset Categories'),
  Q('q-fa-2g-003', 'fa-2g-1', 'intermediate', 'Default salvage is 10% and cost is 50,000. Default salvage value?', ['500', '5,000', '10,000', '0'], 1, 'Salvage = cost × default %.', 'faias', 'Overview of Asset Categories'),
  Q('q-fa-2g-004', 'fa-2g-1', 'advanced', 'Which lease account receives initial direct costs included in cost but not the liability?', ['Lease Liability', 'Lease Clearing', 'Operating Lease Expense', 'Lease Interest Expense'], 1, 'It is also the lease invoice distribution.', 'faias', 'Create a Lease Category'),
  Q('q-fa-2g-005', 'fa-2g-1', 'intermediate', 'What is a cash-generating unit?', ['A business unit', 'The smallest group of assets with largely independent cash inflows', 'A cost center', 'A ledger'], 1, 'Used for impairment when one asset can\'t be measured alone.', 'faias', "What's a cash-generating unit?"),
  Q('q-fa-2g-006', 'fa-2g-1', 'advanced', 'An asset was impaired this period. Can you change its CGU assignment?', ['Yes', 'Only after rolling back the impairment', 'Only next year', 'Only in tax books'], 1, 'The impairment locks the assignment for the period.', 'faias', "Why can't I change a cash-generating unit's assignments?"),
  Q('q-fa-2g-007', 'fa-2g-1', 'intermediate', 'How is a price index linked to an asset?', ['Directly on the asset only', 'Through its asset category', 'Through the book', 'Through location'], 1, 'It can be overridden per asset.', 'faias', 'Price Indexes'),
];
})();
