// Section quiz for FA 2B.
(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, type: scenario ? 'scenario' : 'mcq', level, topic, scenario, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src });
FFA.quizzes['fa/2B'] = [
  Q('q-fa-2b-001', 'fa-2b-1', 'basic', 'Where do you create asset locations?', ['Manage Locations (HR)', 'Manage Asset Locations', 'Manage Asset Books', 'Asset Inquiry'], 1, 'Pick values for each Location flexfield segment.', 'faias', 'Create an Asset Location'),
  Q('q-fa-2b-002', 'fa-2b-1', 'intermediate', 'What does a location mapping link?', ['Category to book', 'HR location or customer site to asset location', 'Ledger to book', 'Supplier site to category'], 1, 'Used to derive asset location from the invoice ship-to.', 'faias', 'Create a Location Mapping'),
  Q('q-fa-2b-003', 'fa-2b-1', 'intermediate', 'Which process derives the mapped asset location on Payables lines?', ['Post Mass Additions', 'Prepare Assets Transaction Data', 'Create Accounting', 'Calculate Depreciation'], 1, 'After Create Mass Additions sends the lines.', 'faias', 'Derive the Assets Location from the Payables Invoice Ship-to Location'),
  Q('q-fa-2b-004', 'fa-2b-1', 'advanced', 'You map one asset location to an HR location and a customer site. How many mapping rows?', ['One', 'Two', 'Three', 'Not allowed'], 1, 'Each row maps to one location type.', 'faias', 'Create a Location Mapping'),
];
})();
