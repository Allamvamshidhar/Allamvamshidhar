// Daily insights, batch 13: General Ledger journals, intercompany, cubes and setup. Each paraphrases the cited 26D FAQ page. Append only.
(function () {
const S = FFA.S, U = t => S('faugl', t), I = t => S('faigl', t);
const add = (src, meta, fn) => (FFA.insights = FFA.insights || []).push(Object.assign(FFA.topic({ a: src }, ['a'], fn), meta));

add(U('How can I copy a journal entry?'), { id: 'ins-gl-copy-journal', title: 'Copied journals come in unposted with source AutoCopy', modules: ['gl'], level: 'basic', topics: ['gl-1b-11'] }, c => ({
  problem: `Vision India repeats a one-off accrual and copies last month's batch.`,
  flow: [['How', `Manage Journals › open the journal › Batch Actions › Copy; then edit name, period and accounting date ${c('a')}.`], ['Result', `An unposted batch with source AutoCopy, not Manual, that still goes through approval and posting ${c('a')}.`]],
  resolution: `<ol><li>Change the period before saving ${c('a')}.</li><li>Filter by source AutoCopy when reviewing.</li></ol>`,
  why: `Journal approval rules that key on source Manual won't catch copies.`,
}));
add(U('How can I correct errors that occur during the posting process?'), { id: 'ins-gl-posting-errors', title: 'Find posting errors: the Posting Execution report or Show Errors', modules: ['gl'], level: 'basic', topics: ['gl-1b-9'] }, c => ({
  problem: `A batch shows Error after posting.`,
  flow: [['Where', `The Posting Execution report lists posted and failed batches; Show Errors on the journal page shows the message ${c('a')}.`]],
  resolution: `<ol><li>Read the message, fix the cause (for example the period or account), then post again ${c('a')}.</li></ol>`,
  why: `The report tells you which batches failed and why.`,
}));
add(U('How can I identify errors that occurred during the AutoPost process?'), { id: 'ins-gl-autopost-errors', title: 'AutoPost failures appear in the execution report and on Requiring Attention', modules: ['gl'], level: 'basic', topics: ['gl-1b-9', 'gl-2f-3'] }, c => ({
  problem: `The overnight AutoPost ran, but some batches stayed unposted.`,
  flow: [['Report', `The AutoPost Execution report lists each posted batch and error statuses for failures ${c('a')}.`], ['Screens', `Requiring Attention tab in Journals and the General Accounting Dashboard ${c('a')}.`]],
  resolution: `<ol><li>Check Requiring Attention every morning ${c('a')}.</li></ol>`,
  why: `Silent AutoPost failures delay close.`,
}));
add(U('How can I run the AutoPost process?'), { id: 'ins-gl-autopost-approval', title: 'AutoPost and approval: batches go through approval first, then post themselves', modules: ['gl'], level: 'intermediate', topics: ['gl-2f-3', 'gl-1b-8'] }, c => ({
  problem: `AutoPost picked a batch that needed approval. Did it skip approval?`,
  flow: [['Run', `Generate on Manage AutoPost Criteria Sets, or Run AutoPost in the Journals tasks ${c('a')}.`], ['With approval', `The batch goes through approval, then posting starts automatically ${c('a')}.`]],
  resolution: `<ol><li>No bypass; approval still applies ${c('a')}.</li></ol>`,
  why: `It's safe to AutoPost approval-controlled sources.`,
}));
add(U("What's the maximum number of journal lines that can be exported to an integrated Excel workbook?"), { id: 'ins-gl-500-lines', title: 'Journal review exports stop at 500 lines', modules: ['gl'], level: 'basic', topics: ['gl-1b-6'] }, c => ({
  problem: `A 3,000-line payroll journal exported only part of its lines to Excel.`,
  flow: [['Limit', `500 journal lines when reviewing a journal ${c('a')}.`]],
  resolution: `<ol><li>Run the General Ledger Journals Report for the batch ${c('a')}.</li></ol>`,
  why: `Otherwise you reconcile against a partial extract.`,
}));
add(U('Why do I still see journal import errors after running the Purge Interface Tables process?'), { id: 'ins-gl-import-purge', title: 'Import errors still listed after purge: the error reference survives', modules: ['gl'], level: 'advanced', topics: ['gl-1b-7'] }, c => ({
  problem: `Import Errors still shows rows after purging, with an empty correction spreadsheet.`,
  flow: [['Why', `Purge clears GL_INTERFACE but leaves the reference in GL_JE_ERROR_CODES, so the tab still shows an entry ${c('a')}.`]],
  resolution: `<ol><li>Fix errors before purging. ⚠ Unverified — field knowledge: an empty entry after purge needs Support to clear.</li></ol>`,
  why: `It explains "ghost" import errors.`,
}));
add(U('How can I resubmit rejected intercompany transactions?'), { id: 'ins-ic-rejected', title: 'Rejected intercompany transactions can\'t be resubmitted: copy them to a new batch', modules: ['gl'], level: 'intermediate', topics: ['gl-1d-2'] }, c => ({
  problem: `Vision Gulf rejected a cross charge from Vision India.`,
  flow: [['Rule', `Rejected transactions can't be resubmitted ${c('a')}.`], ['Fix', `Copy the rejected transaction into a new batch, edit, submit. The original becomes Rejection Reviewed ${c('a')}.`]],
  resolution: `<ol><li>Copy, correct, resubmit ${c('a')}.</li></ol>`,
  why: `The Rejection Reviewed status is your audit trail.`,
}));
add(U('How do I enter provider and receiver distributions for intercompany transactions?'), { id: 'ins-ic-distributions', title: 'Intercompany distributions must net to the transaction amount', modules: ['gl'], level: 'intermediate', topics: ['gl-1d-2', 'gl-2g-3'] }, c => ({
  problem: `An intercompany batch won't submit.`,
  flow: [['Rule', `Provider and receiver distributions must each net to the transaction amount ${c('a')}.`], ['Result', `A receivable line on the provider side and a payable line on the receiver side, based on the first provider distribution's primary balancing segment and the balancing rules ${c('a')}.`]],
  resolution: `<ol><li>Balance distributions, then submit ${c('a')}.</li></ol>`,
  why: `The first distribution's balancing segment drives the intercompany accounts.`,
}));
add(U('Does this feature process PO matched invoice lines?'), { id: 'ins-ic-crosscharge-po', title: 'Payables cross charge skips PO-matched lines: add unmatched lines instead', modules: ['gl', 'ap'], level: 'advanced', topics: ['gl-1d-4'] }, c => ({
  problem: `A shared-service invoice matched to a PO won't cross-charge to the beneficiary.`,
  flow: [['Rule', `PO-matched lines and their withholding aren't available for intercompany cross charge ${c('a')}.`], ['Workaround from Oracle', `Unmatched lines added to the same invoice are available ${c('a')}.`]],
  resolution: `<ol><li>Put the chargeable part on an unmatched line ${c('a')}.</li></ol>`,
  why: `Design the PO process around it.`,
}));
add(U("What's the Intercompany checkbox on the AP invoice page and how's it different from the Intercompany Cross Charge checkbox?"), { id: 'ins-ic-ap-checkbox', title: 'The AP Intercompany Invoice checkbox is set by validation, and it changes the liability account', modules: ['gl', 'ap'], level: 'advanced', topics: ['gl-1d-4', 'ap-1d-1'] }, c => ({
  problem: `An invoice's liability went to an intercompany payable account instead of trade payables.`,
  flow: [['Set by', `Invoice validation, when the supplier has intercompany setup against the provider organization; read-only ${c('a')}.`], ['Effect', `Validation overrides the liability account derived for the invoice ${c('a')}.`]],
  resolution: `<ol><li>Expect intercompany liability accounts on such invoices ${c('a')}.</li></ol>`,
  why: `Explains AP-to-GL reconciling items.`,
}));
add(U("What's the difference between reconciling clearing accounts manually and automatically?"), { id: 'ins-gl-clearing-manual-auto', title: 'Clearing account reconciliation: manual uses tolerances, automatic needs matching references', modules: ['gl'], level: 'intermediate', topics: ['gl-1c-10'] }, c => ({
  problem: `Auto-reconciliation left lines that clearly offset.`,
  flow: [['Manual', `Uses the reconciliation type's tolerances; net must be zero or within tolerance; references needn't match ${c('a')}.`], ['Automatic', `Matches on reconciliation references. ⚠ Unverified — field knowledge: lines without matching references are left for manual.`]],
  resolution: `<ol><li>Populate reconciliation references at source for auto-matching ${c('a')}.</li></ol>`,
  why: `References decide how much clears automatically.`,
}));
add(U('How can I drill from transferred balances to the source ledger?'), { id: 'ins-gl-transfer-drill', title: 'Drill from a balance transfer back to the source ledger', modules: ['gl'], level: 'intermediate', topics: ['gl-1c-8', 'gl-1h-2'] }, c => ({
  problem: `An auditor asks where a consolidated balance came from.`,
  flow: [['Drill', `From the entered amount in the target ledger to Transferred Balances, then to source journals and subledger transactions ${c('a')}.`]],
  resolution: `<ol><li>Start from the target ledger balance ${c('a')}.</li></ol>`,
  why: `Audit trail through consolidation without extra reports.`,
}));
add(U('How can I secure balance transfer drill down?'), { id: 'ins-gl-transfer-drill-security', title: 'Balance transfer drill-down needs only target ledger access', modules: ['gl'], level: 'advanced', topics: ['gl-2h-1'] }, c => ({
  problem: `Should consolidation users get source ledger access to drill?`,
  flow: [['Rule', `Read or write access to the target ledger is enough to drill to the source; you're limited to that drill path ${c('a')}.`]],
  resolution: `<ol><li>Don't widen data access sets for it ${c('a')}.</li></ol>`,
  why: `Keeps least-privilege security intact.`,
}));
add(U('How can I add the Inverse Conversion Rate field to the Journal pages?'), { id: 'ins-gl-inverse-rate', title: 'Show the inverse conversion rate on journals with personalization', modules: ['gl'], level: 'basic', topics: ['gl-1b-3'] }, c => ({
  problem: `Vision Gulf thinks in AED per USD, but journals show USD per AED.`,
  flow: [['How', `Personalize the Create and Edit Journal pages to add Inverse Conversion Rate; it appears when a rate is filled ${c('a')}.`]],
  resolution: `<ol><li>Add it to journal and journal line regions ${c('a')}.</li></ol>`,
  why: `Fewer rate-entry mistakes.`,
}));
add(I('How can I refresh balances in the GL balances cubes?'), { id: 'ins-gl-refresh-cube', title: 'Refresh the balances cube with Transfer Balances to Essbase, not a rebuild', modules: ['gl'], level: 'intermediate', topics: ['gl-1h-1'] }, c => ({
  problem: `Smart View balances don't match the trial balance.`,
  flow: [['Refresh', `Run General Ledger Transfer Balances to Essbase for the ledger or ledger set and a starting period ${c('a')}.`]],
  resolution: `<ol><li>Refresh from the earliest affected period ${c('a')}.</li></ol>`,
  why: `Rebuilds are rarely the right first step.`,
}));
add(I('When do I rebuild the GL balances cubes?'), { id: 'ins-gl-rebuild-cube', title: 'Rebuilding a balances cube is a last resort, with Oracle Support', modules: ['gl'], level: 'advanced', topics: ['gl-1h-1'] }, c => ({
  problem: `Someone suggests running Create Cubes to fix a reporting mismatch.`,
  flow: [['Guidance', `Work with Oracle Support first; use on-demand programs to rebuild dimension members and refresh balances instead ${c('a')}.`], ['Scope', `A rebuild rebuilds both the standard and average balances cubes ${c('a')}.`]],
  resolution: `<ol><li>Refresh first; rebuild only with Support ${c('a')}.</li></ol>`,
  why: `A rebuild takes reporting down for the whole ledger.`,
}));
add(I('How can I secure the data in GL balances cubes?'), { id: 'ins-gl-cube-security', title: 'Segment security hides the data, not the value in the prompt', modules: ['gl'], level: 'intermediate', topics: ['gl-2h-2', 'gl-1h-1'] }, c => ({
  problem: `A user can pick company 300 in a report but sees no figures.`,
  flow: [['Rule', `Data access sets and segment value security restrict the data shown, not the choice of values ${c('a')}.`]],
  resolution: `<ol><li>Explain that it is working as designed ${c('a')}.</li></ol>`,
  why: `It saves a security ticket.`,
}));
add(I('When does security take effect on chart of accounts value sets for balances cubes?'), { id: 'ins-gl-cube-publish', title: 'Segment security on cubes starts only after the hierarchy is published', modules: ['gl'], level: 'advanced', topics: ['gl-2h-2', 'gl-2c-6'] }, c => ({
  problem: `Security was enabled on the cost centre value set, but Smart View still shows everything.`,
  flow: [['Rule', `Publish an account hierarchy to the cube after enabling, and after disabling, value set security ${c('a')}.`], ['After that', `New security rules don't need republishing ${c('a')}.`]],
  resolution: `<ol><li>Publish the hierarchy right after turning security on ${c('a')}.</li></ol>`,
  why: `Until then the cube isn't secured.`,
}));
add(I("What happens when changes are made to an account hierarchy that's referenced in segment value security rules?"), { id: 'ins-gl-tree-draft', title: 'Editing a secured hierarchy turns its security rules off until you reprocess', modules: ['gl'], level: 'advanced', topics: ['gl-2c-6', 'gl-2h-2'] }, c => ({
  problem: `After a hierarchy change, users saw cost centres they shouldn't.`,
  flow: [['Effect', `The tree goes to draft and rules referencing it stop working ${c('a')}.`], ['Fix', `Run Process Account Hierarchies; it does the audit and the other steps in one submission ${c('a')}.`]],
  resolution: `<ol><li>Process the hierarchy straight after editing ${c('a')}.</li></ol>`,
  why: `It's a gap in security that's easy to miss.`,
}));
add(I('When do I manually submit row and column flattening for tree versions?'), { id: 'ins-gl-flattening', title: 'New or changed account trees need row and column flattening', modules: ['gl'], level: 'advanced', topics: ['gl-2c-6'] }, c => ({
  problem: `A report rollup doesn't show the newly added cost centre.`,
  flow: [['Submit when', `A new tree or version; any add, move or duplicate that changes the flattened data; after DRM loads ${c('a')}.`]],
  resolution: `<ol><li>Run row and column flattening after hierarchy changes ${c('a')}.</li></ol>`,
  why: `Unflattened trees give stale rollups.`,
}));
add(I('What happens when I run the Inherit Segment Value Attributes process?'), { id: 'ins-gl-inherit-attrs', title: 'Re-enabled a cost centre? Run Inherit Segment Value Attributes for its combinations', modules: ['gl'], level: 'intermediate', topics: ['gl-2c-7'] }, c => ({
  problem: `A cost centre was re-enabled, but its account combinations still fail.`,
  flow: [['What it does', `Copies segment value attribute changes to every combination containing the value ${c('a')}.`]],
  resolution: `<ol><li>Run it from Scheduled Processes after the change ${c('a')}.</li></ol>`,
  why: `Combinations don't follow value changes on their own.`,
}));
add(I("What's the difference between mapping with segment rules and mapping with account rules?"), { id: 'ins-gl-segment-vs-account-rules', title: 'COA mapping: segment rules map one segment, account rules map whole combinations', modules: ['gl'], level: 'advanced', topics: ['gl-2c-9', 'gl-2e-4'] }, c => ({
  problem: `Vision India's local chart needs to map to the group chart.`,
  flow: [['Segment rules', `Target segment from a value or a source segment ${c('a')}.`], ['Account rules', `A full target combination from one or more source combinations ${c('a')}.`], ['Mix', `Both can be used in one mapping set ${c('a')}.`]],
  resolution: `<ol><li>Segment rules by default; account rules for exceptions ${c('a')}.</li></ol>`,
  why: `Keeps mapping sets small.`,
}));
add(I("What's the difference between calendar and fiscal period naming?"), { id: 'ins-gl-period-naming', title: 'April–March calendars: calendar vs fiscal period naming changes the year suffix', modules: ['gl'], level: 'basic', topics: ['gl-2d-1'] }, c => ({
  problem: `Vision India's April 2026 period: should it be named Apr-26 or Apr-27?`,
  flow: [['Rule', `The naming format decides which year is appended to each period's prefix ${c('a')}.`]],
  resolution: `<ol><li>The Format list stays editable on a calendar with periods, but names of open and future-enterable periods are locked (✓ Checked in a test instance (Dec 2026)). Pick the format before the first periods open.</li></ol>`,
  why: `Period names show up in every report.`,
}));
add(I('Why are some setup tasks listed twice in the General Ledger functional area?'), { id: 'ins-gl-task-twice', title: 'Why some GL setup tasks appear twice: one for primary, one for secondary', modules: ['gl'], level: 'basic', topics: ['gl-2e-4', 'gl-2j-1'] }, c => ({
  problem: `Assign Balancing Segment Values to Ledger appears twice in the task list.`,
  flow: [['Why', `One is scoped to the primary ledger, the other to the secondary; click Scope to see which ${c('a')}.`]],
  resolution: `<ol><li>Check Scope before entering values ${c('a')}.</li></ol>`,
  why: `Easy to set up the wrong ledger.`,
}));
add(I('What happens when I enable sequencing in the rapid implementation spreadsheet?'), { id: 'ins-gl-rapid-sequencing', title: 'Rapid implementation sequencing: general defaults, then country overrides', modules: ['gl'], level: 'intermediate', topics: ['gl-2b-1', 'gl-2f-4'] }, c => ({
  problem: `Sequences came out at legal entity level for one country and ledger level for others.`,
  flow: [['Rule', `General defaults first (ledger level), then country defaults override; some countries such as Spain and Italy use legal entity level ${c('a')}.`]],
  resolution: `<ol><li>Review sequencing per country after the upload ${c('a')}.</li></ol>`,
  why: `Explains different sequencing per country.`,
}));
add(I('How can I migrate allocation rules from one environment to another?'), { id: 'ins-gl-migrate-allocations', title: 'Move allocation rules between pods with an implementation project', modules: ['gl'], level: 'intermediate', topics: ['gl-1b-15', 'gl-2j-2'] }, c => ({
  problem: `Allocation rules built in test must go to production.`,
  flow: [['How', `Implementation project with only Manage Allocations and Periodic Entries; export and import with Manage Configuration Packages ${c('a')}.`]],
  resolution: `<ol><li>Package only that task ${c('a')}.</li></ol>`,
  why: `No rebuilding by hand.`,
}));
add(I('How can I migrate Financial Reports from one environment to another?'), { id: 'ins-gl-migrate-reports', title: 'Financial report migration only picks up /shared/Custom/Financials', modules: ['gl'], level: 'intermediate', topics: ['gl-1h-4', 'gl-2j-2'] }, c => ({
  problem: `Half the reports were missing after migration.`,
  flow: [['Rule', `Only reports in /shared/Custom/Financials are exported ${c('a')}.`], ['How', `An implementation project with only Create Financial Statements, then configuration packages ${c('a')}.`]],
  resolution: `<ol><li>Copy all reports into that folder before export ${c('a')}.</li></ol>`,
  why: `Reports in personal folders are left behind.`,
}));
})();
