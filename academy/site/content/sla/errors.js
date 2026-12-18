// SLA errors library. Only fixes supported by Oracle 26D pages.
(function () {
const S = FFA.S;
FFA.errors.sla = [
{ id: 'sla-map-no-account', title: 'No account generated for some transactions after adding a mapping set', cause: 'The source value isn\'t in the mapping set, there is no default row, and no account combination rule is assigned to the journal line.', fix: ['Add the missing input value to the mapping set, or mark a row as default with Set Default.', 'Or change the account rule so another priority applies for that value.', 'Run Create Accounting again; no method reactivation is needed after changing mapping rows.'], prevention: 'Always define a default row, and check that input values match the lookup or value set values exactly.', topics: ['sla-1b-4'], sources: [S('faisl', 'How You Define Mapping Sets')] },
{ id: 'sla-invalid-account', title: 'Journal created as Invalid: GL account is invalid', cause: 'The derived account, or the alternate account used because the derived account is end-dated, isn\'t valid.', fix: ['Correct the account rule, mapping set or GL account setup and rerun Create Accounting.', 'If you need the journal created now, submit Create Accounting with the process event parameter set to Invalid Account; invalid accounts are replaced with the ledger\'s suspense account.'], prevention: 'Define alternate accounts for accounts you end-date, and keep them valid.', topics: ['sla-1b-3', 'sla-1c-2'], sources: [S('faisl', 'Account Rules')] },
];
})();
