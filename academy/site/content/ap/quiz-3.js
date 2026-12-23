// Section quiz for AP 3 What's New.
(function () {
const W = (rel, id, t) => ({ label: "Financials What's New " + rel.toUpperCase() + ' › ' + t, url: 'https://docs.oracle.com/en/cloud/saas/readiness/erp-all.html' + rel + '/fins' + rel + '/' + rel.toUpperCase() + '-fin-wn-' + id + '.htm' });
const Q = (id, topic, level, q, options, answer, explain, src) => ({ id, type: 'mcq', level, topic, q, options, answer, explain, source: src });
FFA.quizzes['ap/3'] = [
  Q('q-ap-3-001', 'ap-3-1', 'intermediate', 'How is the 26D ISO positive pay file for voided checks produced?', ['Automatically on void', 'Submit Create Positive Pay File after the void', 'Opt-in needed', 'Service request'], 1, 'No enablement step, but reporting voids is manual.', W('26d', 'f50872', 'ISO Positive Pay File for Voided Checks')),
  Q('q-ap-3-002', 'ap-3-1', 'advanced', 'Why can\'t you select User Masking Override (27A)?', ['Missing role', 'Default masking is Display All', 'Feature is early adoption', 'Bank not supported'], 1, 'Change the masking setting first.', W('27a', 'f52336', 'Role based unmasking of bank account digits')),
  Q('q-ap-3-003', 'ap-3-1', 'basic', 'In tax year 2025, where are excess golden parachute payments reported?', ['1099-MISC Box 14', '1099-NEC Box 3', '1096', 'Not reported'], 1, 'Moved from 1099-MISC Box 14.', W('26a', 'f41994', 'US 1099 Forms and Electronic Reporting Updates for Tax Year 2025')),
];
})();
