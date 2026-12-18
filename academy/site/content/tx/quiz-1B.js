(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, topic, level, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src, scenario });
FFA.quizzes['tx/1B'] = [
  Q('q-tx-1b-001', 'tx-1b-1', 'basic', 'What must exist before you create a tax?', ['Its tax regime', 'Its tax rate', 'A tax rule', 'A jurisdiction'], 0, 'Regime values default to its taxes.', 'faitx', 'Tax Regimes'),
  Q('q-tx-1b-002', 'tx-1b-1', 'basic', 'How many default tax statuses must each tax have?', ['One', 'None', 'One per jurisdiction', 'One per rate'], 0, 'At least one status, one default.', 'faitx', 'Tax Rate Setup'),
  Q('q-tx-1b-003', 'tx-1b-1', 'intermediate', 'A regime isn\'t associated with a business unit subject to it. Effect?', ['Its taxes aren\'t considered for that party', 'Taxes apply anyway', 'An error at setup', 'Rates double'], 0, 'Associate all subject first parties.', 'faitx', 'Tax Regimes'),
  Q('q-tx-1b-004', 'tx-1b-2', 'intermediate', 'Most provinces use 13% and two use other rates. Smallest setup?', ['One 13% rate with no jurisdiction plus two jurisdiction rates', 'A rate per province', 'Three taxes', 'Tax rules for every province'], 0, 'Exception-based setup.', 'faitx', 'Tax Rate Setup'),
  Q('q-tx-1b-005', 'tx-1b-2', 'basic', 'How do you handle a rate increase?', ['End-date the rate period and add a new one', 'Edit the rate in place', 'Create a new tax', 'Create a new regime'], 0, 'Periods can\'t overlap.', 'faitx', 'Overview of Tax Rates'),
  Q('q-tx-1b-006', 'tx-1b-2', 'intermediate', 'No expense account is set on the tax rate. Where does nonrecoverable tax go?', ['The item charge account on the transaction', 'Suspense', 'The recovery account', 'Retained earnings'], 0, 'Fallback to the charge account.', 'faitx', 'Considerations for Tax Recovery'),
  Q('q-tx-1b-007', 'tx-1b-2', 'advanced', 'No Determine Recovery Rate rule applies. Which recovery rate is used?', ['The default recovery rate', 'Zero', '100%', 'The last used'], 0, 'Rules only for exceptions.', 'faitx', 'Considerations for Tax Recovery'),
  Q('q-tx-1b-008', 'tx-1b-3', 'basic', 'What are the two steps of minimum tax configuration?', ['Define the tax regime, then the taxes', 'Define rules, then rates', 'Define exemptions, then statuses', 'Define registrations, then reports'], 0, 'Plus prerequisites.', 'faitx', 'Minimum Tax Configuration'),
  Q('q-tx-1b-009', 'tx-1b-3', 'intermediate', 'Which rapid implementation task is optional for enabling taxes?', ['Run Jurisdiction and Rates Upload Program', 'Manage Tax Regimes', 'Manage Taxes', 'None'], 0, 'For US content providers.', 'faitx', 'Overview of Define Taxes for Rapid Implementation'),
  Q('q-tx-1b-010', 'tx-1b-4', 'intermediate', 'Which rounding rule options exist?', ['Up, Down, Nearest', 'Header, Line', 'Half, Full', 'Truncate only'], 0, 'Header and Line are rounding levels.', 'faitx', 'Tax Amount Rounding'),
  Q('q-tx-1b-011', 'tx-1b-4', 'advanced', 'Which owner is abstract and shares content with any first party?', ['The global configuration owner', 'The parent first-party organization', 'The business unit', 'The legal reporting unit'], 0, 'Defined in configuration options.', 'faitx', 'Tax Configuration Options'),
];
})();
