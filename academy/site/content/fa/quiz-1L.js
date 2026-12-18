// Section quiz for FA 1L.
(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, type: scenario ? 'scenario' : 'mcq', level, topic, scenario, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src });
FFA.quizzes['fa/1L'] = [
  Q('q-fa-1l-001', 'fa-1l-1', 'basic', 'Which assets are included in the physical inventory comparison?', ['All assets', 'Only assets with In physical inventory ticked', 'Only CIP', 'Only group assets'], 1, 'Allow Physical Inventory must be on the book too.', 'faalm', 'Overview of Physical Inventory'),
  Q('q-fa-1l-002', 'fa-1l-1', 'intermediate', 'In what order does the comparison look for identifiers?', ['Serial, tag, asset', 'Asset number, tag number, serial number', 'Tag, serial, asset', 'Description first'], 1, 'Then description, category, asset key, model and manufacturer.', 'faalm', 'How Physical Inventory Comparison Data Is Processed'),
  Q('q-fa-1l-003', 'fa-1l-1', 'basic', 'Which rows does Asset Physical Inventory Comparison process?', ['All', 'Status New', 'Difference', 'Fully matched'], 1, 'Set fixed rows back to New.', 'faalm', 'How Physical Inventory Comparison Data Is Processed'),
  Q('q-fa-1l-004', 'fa-1l-1', 'intermediate', 'Status Noninventory asset. What do you do?', ['Delete the asset', 'Tick In physical inventory, set New, compare again', 'Retire it', 'Nothing'], 1, 'Only if the asset needs physical inventory.', 'faalm', 'Physical Inventory Corrective Actions'),
  Q('q-fa-1l-005', 'fa-1l-1', 'intermediate', 'The book shows 10 units; 8 are counted. Which action fits?', ['Add new assets', 'Retire units', 'Create an assignment', 'Reinstate units'], 1, 'Or retire the whole asset.', 'faalm', 'Physical Inventory Corrective Actions', 'Vision India'),
  Q('q-fa-1l-006', 'fa-1l-1', 'advanced', 'What happens when a row is Fully matched?', ['Nothing', 'The inventory date is stamped on the asset', 'The asset is retired', 'A transfer is created'], 1, 'Stored in the distribution history.', 'faalm', 'How Physical Inventory Posting Statuses Are Set'),
  Q('q-fa-1l-007', 'fa-1l-1', 'advanced', 'You set a row to Rectify difference. What results?', ['Immediate posting', 'A draft mass transaction; status Transaction pending', 'Deletion', 'A journal'], 1, 'After posting, set New and compare again.', 'faalm', 'How Physical Inventory Posting Statuses Are Set'),
  Q('q-fa-1l-008', 'fa-1l-1', 'intermediate', 'Which FBDI tab holds physical inventory rows?', ['FA_INVENTORY_INT', 'FA_TRANSFERS_T', 'FA_ADJUSTMENTS_T', 'FA_LEASES_INT'], 0, 'Then run Load Interface File for Import and the comparison.', 'faalm', 'How Physical Inventory Interface Import Data Is Processed'),
];
})();
