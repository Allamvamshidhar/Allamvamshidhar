// Section quiz for CM 3.
(function () {
const Q = (id, topic, level, q, options, answer, explain, src, scenario) => ({ id, type: scenario ? 'scenario' : 'mcq', level, topic, scenario, q, options, answer, explain, source: src });
const W = (rel, id, t) => ({ label: "Financials What's New " + rel.toUpperCase() + ' › ' + t, url: 'https://docs.oracle.com/en/cloud/saas/readiness/erp-all.html' + rel + '/fins' + rel + '/' + rel.toUpperCase() + '-fin-wn-' + id + '.htm' });
FFA.quizzes['cm/3'] = [
  Q('q-cm-3-001', 'cm-3-1', 'intermediate', 'Do intraday CAMT.052 statements from Embedded Banking start automatic reconciliation?', ['Yes', 'No', 'Only with opt-in', 'Only for some banks'], 1, 'Use prior-day statements for final reconciliation.', W('26d', 'f51247', 'Embedded Banking Services - Intraday bank statement processing')),
  Q('q-cm-3-002', 'cm-3-1', 'intermediate', 'The 26D reconciliation agent shows no insights. What is a documented reason?', ['Opt-in missing', 'No unreconciled statements imported in the past 3 days', 'Wrong ledger', 'Profile option'], 1, 'Lines must also have been processed by autoreconciliation.', W('26d', 'f51246', 'Cash Processing Agent for bank statement reconciliation')),
  Q('q-cm-3-003', 'cm-3-1', 'basic', 'How is the 26A parallel approval for transfers enabled?', ['Opt-in', 'Nothing to enable, then BPM configuration', 'Service request', 'Profile option'], 1, 'Configure BankAcctTransferRequestForAction.', W('26a', 'f42530', 'Parallel Approval Workflows for Bank Account Transfers and Ad Hoc Payments')),
];
})();
