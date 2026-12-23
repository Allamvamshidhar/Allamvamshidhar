// Section quiz for FA 3.
(function () {
const Q = (id, topic, level, q, options, answer, explain, src, scenario) => ({ id, type: scenario ? 'scenario' : 'mcq', level, topic, scenario, q, options, answer, explain, source: src });
const W = (rel, id, t) => ({ label: "Financials What's New " + rel.toUpperCase() + ' › ' + t, url: 'https://docs.oracle.com/en/cloud/saas/readiness/erp-all.html' + rel + '/fins' + rel + '/' + rel.toUpperCase() + '-fin-wn-' + id + '.htm' });
const t = 'fa-3-1';
FFA.quizzes['fa/3'] = [
  Q('q-fa-3-001', t, 'intermediate', 'Which book options enable automated asset creation from Payables invoices (26A)?', ['Allow revaluation and Allow impairment', 'Default status to Post for Payables invoice lines and Second balancing', 'Allow transfer to another book', 'Allow depreciation override'], 1, 'Set in Manage Asset Books.', W('26a', 'f41827', 'Automated Asset Creation from Payables Invoices')),
  Q('q-fa-3-002', t, 'advanced', 'When should you NOT enable Default status to Post for Payables invoice lines?', ['When the book has a tax book', 'When segregation of duties requires review before posting', 'When using straight-line', 'When CIP is used'], 1, 'Also when additions need approval or required flexfield segments exist.', W('26a', 'f41827', 'Automated Asset Creation from Payables Invoices')),
  Q('q-fa-3-003', t, 'intermediate', 'How do you correct a closed prior fiscal year\'s tax depreciation (26D)?', ['Reopen the year', 'Mass Adjustments import with Transaction Type TAX', 'Manual journal in GL', 'What-if analysis'], 1, 'Set the depreciation tax adjustment account on the book first.', W('26d', 'f50297', 'Depreciation adjustment for tax book')),
  Q('q-fa-3-004', t, 'advanced', 'A partial book transfer (27A) can target which asset?', ['Any existing asset', 'Only a new asset in the destination book', 'Only CIP assets', 'Only group assets'], 1, 'FBDI or REST only, distribution-based.', W('27a', 'f53088', 'Partial transfer of asset from one book to another book')),
  Q('q-fa-3-005', t, 'basic', 'Where do you open the Fixed Asset Inquiry Assistant (26C)?', ['Assets landing page', 'Explore area of the AI Agents page', 'Setup and Maintenance', 'Scheduled Processes'], 1, 'After roles and privileges are set up.', W('26c', 'f49378', 'Fixed Asset Inquiry Assistant')),
  Q('q-fa-3-006', t, 'intermediate', 'In a secondary-ledger tax book with a different currency (26A), how do you give cost?', ['Only via the corporate book', 'Cost in the tax book currency or a conversion rate in the import template', 'Daily rates only', 'Manual journal'], 1, 'FA_MC_MASS_RATES sheet in Mass Additions.', W('26a', 'f41861', 'Direct Asset Transactions in Secondary Ledger Tax Books with Different Currency')),
];
})();
