// Section quiz for FA 2H.
(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, type: scenario ? 'scenario' : 'mcq', level, topic, scenario, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src });
const t = 'fa-2h-1';
FFA.quizzes['fa/2H'] = [
  Q('q-fa-2h-001', t, 'basic', 'What is the default of Parallel Request Number?', ['0', '1', '5', '20'], 1, 'Allowed values are 1 to 20.', 'faias', 'Assets Profile Options'),
  Q('q-fa-2h-002', t, 'intermediate', 'Why set Depreciation Single to Yes?', ['To speed up depreciation', 'To see in the log which asset failed depreciation', 'To depreciate one book only', 'To skip failed assets'], 1, 'It resets the cache after every asset; set it back afterwards.', 'faias', 'Assets Profile Options'),
  Q('q-fa-2h-003', t, 'basic', 'Default Batch Size for mass transactions?', ['20', '100', '200', '10,000'], 2, 'Range 1 to 10,000.', 'faias', 'Assets Profile Options'),
  Q('q-fa-2h-004', t, 'intermediate', 'What can a transaction reviewer do?', ['Create additions', 'Edit transfers', 'Post transactions or send them back to New', 'Delete assets'], 2, 'Reviewers can\'t create or edit.', 'faias', 'Segregation of Transaction Entry and Posting Duties'),
  Q('q-fa-2h-005', t, 'advanced', 'Which transaction can\'t be segregated between preparer and reviewer?', ['Additions', 'Transfers', 'Capitalize CIP assets', 'Retirements'], 2, 'Also descriptive changes, deletes and some group transactions.', 'faias', 'Segregation of Transaction Entry and Posting Duties'),
  Q('q-fa-2h-006', t, 'intermediate', 'Which job role is copied to build both custom roles?', ['Asset Accountant', 'Asset Accounting Manager', 'General Accountant', 'Application Implementation Consultant'], 1, 'ORA_FA_ASSET_ACCOUNTING_MANAGER_JOB.', 'faias', 'Define Roles for Transaction Preparers'),
  Q('q-fa-2h-007', t, 'advanced', 'How is an impairment preparer identified?', ['By the custom entry duty', 'By the Asset Impairment Preparer profile option set to Y for the user', 'By the book', 'By the CGU'], 1, 'Code FA_IMPAIRMENT_PREPARER, enabled at User level.', 'faias', 'Create and Enable the Asset Impairment Preparer Profile Option'),
  Q('q-fa-2h-008', t, 'intermediate', 'Allow depreciation override is greyed out on the book. What is missing?', ['A price index', 'The book in lookup ORA_FA_ALLOW_OVERRIDE', 'A CGU', 'A tax book'], 1, 'The lookup code must match the book name exactly.', 'faias', 'Enable the Allow Depreciation Override Lookup', 'Vision US wants to override depreciation.'),
  Q('q-fa-2h-009', t, 'intermediate', 'Which lookup type allows revaluation for a book?', ['ORA_FA_ALLOW_OVERRIDE', 'ORA_FA_ALLOW_REVAL', 'FA_IMPAIRMENT_PREPARER', 'ORA_FA_REVAL_BOOK'], 1, 'Then enable Allow revaluation on the book\'s Revaluation tab.', 'faias', 'Enable the Allow Asset Revaluation Lookup'),
  Q('q-fa-2h-010', t, 'basic', 'What must you do after enabling Shorthand alias enabled on a flexfield instance?', ['Run depreciation', 'Deploy the flexfield', 'Close the period', 'Nothing'], 1, 'Then create the aliases.', 'faias', 'Enable Aliases for Asset Key Flexfields'),
];
})();
