// Daily insights, batch 16: Expenses setup, Accounting Hub and Revenue Management. Each paraphrases the cited 26D FAQ page. Append only.
(function () {
const S = FFA.S, X = t => S('faiex', t), H = t => S('faiac', t), R = t => S('fafrm', t);
const add = (src, meta, fn) => (FFA.insights = FFA.insights || []).push(Object.assign(FFA.topic({ a: src }, ['a'], fn), meta));

add(X('Can expense types be used across expense templates?'), { id: 'ins-ex-type-per-template', title: 'Expense types belong to one template: same name, separate setup', modules: ['ex'], level: 'basic', topics: ['ex-1a-1', 'ex-1c-1'] }, c => ({
  problem: `Vision India wants "Taxi" in both the Domestic and International templates.`,
  flow: [['Rule', `An expense type can't be shared across templates; create one with the same name in each ${c('a')}.`]],
  resolution: `<ol><li>Create it in both, with matching accounts ${c('a')}.</li></ol>`,
  why: `Policy changes must be made twice.`,
}));
add(X('How can I change a default expense template for a business unit?'), { id: 'ins-ex-default-template', title: 'One default template per business unit, and it must have card mapping', modules: ['ex'], level: 'intermediate', topics: ['ex-1a-1', 'ex-1b-2'] }, c => ({
  problem: `A new template can't be made the default.`,
  flow: [['Rule', `Only one default per business unit, and only templates with corporate card mapping enabled qualify ${c('a')}.`]],
  resolution: `<ol><li>Enable card mapping on it first ${c('a')}.</li></ol>`,
  why: `Card charges need a default template.`,
}));
add(X('Can I implement Expenses in another country if I have already implemented Expenses in one country?'), { id: 'ins-ex-new-country', title: 'Rolling Expenses out to Vision Gulf: policies, templates and card programs per business unit', modules: ['ex'], level: 'basic', topics: ['ex-1c-1'] }, c => ({
  problem: `Expenses is live in India; Gulf is next.`,
  flow: [['Needed', `Policies and rules, templates and corporate card programs for the new business units ${c('a')}.`], ['Country versions', `There aren't any; one product handles global and local needs ${c('a')}.`]],
  resolution: `<ol><li>Copy the India setup and localize it ${c('a')}.</li></ol>`,
  why: `Faster rollout.`,
}));
add(X('Can corporate card administrators view credit card numbers in Expenses?'), { id: 'ins-ex-tokenized', title: 'Card admins see only tokenized numbers in Expenses', modules: ['ex'], level: 'intermediate', topics: ['ex-1b-2'] }, c => ({
  problem: `Admin needs the full card number to match a statement.`,
  flow: [['Rule', `Expenses shows only tokens; the issuer's GL1210 report maps tokens to numbers ${c('a')}.`]],
  resolution: `<ol><li>Request the GL1210 report from the issuer ${c('a')}.</li></ol>`,
  why: `Keeps card data out of the ERP.`,
}));
add(X('How can I enable all account segments for expense report users?'), { id: 'ins-ex-full-override', title: 'EXM_ALLOW_FULL_ACCT_OVERRIDE lets users change any expense account segment', modules: ['ex'], level: 'advanced', topics: ['ex-1c-2'] }, c => ({
  problem: `Users can change cost centre but not company or natural account.`,
  flow: [['Profile', `EXM_ALLOW_FULL_ACCT_OVERRIDE = Yes lets users change segment values during entry ${c('a')}.`]],
  resolution: `<ol><li>Use it carefully; prefer the narrower privilege. ⚠ Unverified — field knowledge.</li></ol>`,
  why: `Wide override means wide miscoding.`,
}));
add(X('How can I enable only a set of users to charge expenses against projects?'), { id: 'ins-ex-project-role', title: 'Grant project expense charging with a custom role containing the duty', modules: ['ex'], level: 'intermediate', topics: ['ex-1a-1'] }, c => ({
  problem: `Only project staff should charge projects.`,
  flow: [['How', `Create a custom role with Project Expense Allocation Duty and assign it to project users ${c('a')}.`]],
  resolution: `<ol><li>Don't add it to the standard employee role ${c('a')}.</li></ol>`,
  why: `Least privilege.`,
}));
add(X('How can I route expense reports to specific account owners for approval?'), { id: 'ins-ex-route-account', title: 'Route expense approvals to account owners using the account segments', modules: ['ex'], level: 'advanced', topics: ['ex-1c-1', 'ex-1a-2'] }, c => ({
  problem: `Marketing spend should be approved by the marketing head, wherever the employee sits.`,
  flow: [['How', `Approval rules using account segments from the Expense Distribution folder ${c('a')}.`]],
  resolution: `<ol><li>Build a rule on the natural account segment ${c('a')}.</li></ol>`,
  why: `Spend owners approve their spend.`,
}));
add(X('How can I edit the preconfigured expense audit rules?'), { id: 'ins-ex-audit-rule-edit', title: 'Audit rules can be edited only for date ranges with no submitted expenses', modules: ['ex'], level: 'intermediate', topics: ['ex-1a-2', 'ex-1c-1'] }, c => ({
  problem: `The audit rule can't be changed mid-year.`,
  flow: [['Rule', `Editable only if no expenses were submitted in its date range ${c('a')}.`]],
  resolution: `<ol><li>End-date the old rule and start a new one. ⚠ Unverified — field knowledge.</li></ol>`,
  why: `Protects audit history.`,
}));
add(X('How can I enable users to select reimbursement currencies for each expense report?'), { id: 'ins-ex-reimb-currency', title: 'Let employees choose the reimbursement currency, limited by business unit', modules: ['ex'], level: 'intermediate', topics: ['ex-1a-3'] }, c => ({
  problem: `Gulf staff paid in USD want reimbursement in USD.`,
  flow: [['How', `Manage Expenses System Options: enable multiple currencies; limit by business unit ${c('a')}.`]],
  resolution: `<ol><li>Allow only the currencies policy permits ${c('a')}.</li></ol>`,
  why: `Matches local payroll rules.`,
}));
add(X('How can I enable users to select payment methods in expense reports?'), { id: 'ins-ex-pay-method', title: 'Enable Payment Method lets employees pick cheque or EFT per report', modules: ['ex'], level: 'basic', topics: ['ex-1a-3'] }, c => ({
  problem: `An employee without a bank account needs a cheque.`,
  flow: [['Option', `Enable Payment Method = Yes; default is No and uses the setup default ${c('a')}.`]],
  resolution: `<ol><li>Turn it on if you need it ${c('a')}.</li></ol>`,
  why: `Most companies keep it off.`,
}));
add(X('How can I prevent workers from overriding the merchant name on credit card transactions?'), { id: 'ins-ex-merchant-lock', title: 'Lock the merchant name on card charges with EXM_DISABLE_CC_MERCHANT_NAME', modules: ['ex'], level: 'intermediate', topics: ['ex-1b-2'] }, c => ({
  problem: `Employees edit merchant names on card charges.`,
  flow: [['How', `Create the profile option and set it to Y; the field becomes read-only on web and mobile ${c('a')}.`]],
  resolution: `<ol><li>Set it at site level ${c('a')}.</li></ol>`,
  why: `Keeps card data true to the statement.`,
}));
add(X('How can I prevent automatic population of expense fields?'), { id: 'ins-ex-no-prefill', title: 'Stop new expenses copying the previous one with EXM_DFLT_FROM_PREV_EXPENSE', modules: ['ex'], level: 'basic', topics: ['ex-1a-1'] }, c => ({
  problem: `New expenses pre-fill from the last one and people forget to change them.`,
  flow: [['How', `Create the profile option and set it to N at site, product or user level ${c('a')}.`]],
  resolution: `<ol><li>Turn it off where errors happen ${c('a')}.</li></ol>`,
  why: `Fewer wrong types and dates.`,
}));
add(X('How can I enable third-party integration for expense report payments?'), { id: 'ins-ex-third-party-pay', title: 'Expenses can reimburse through a third party instead of Payables', modules: ['ex'], level: 'advanced', topics: ['ex-1a-3'] }, c => ({
  problem: `Payroll should reimburse expenses.`,
  flow: [['How', `Specify a third-party reimbursement application in Manage Expenses System Options; default is Payables ${c('a')}.`]],
  resolution: `<ol><li>Decide early; it changes the whole flow ${c('a')}.</li></ol>`,
  why: `A design decision.`,
}));
add(X("What's an expense location?"), { id: 'ins-ex-location', title: 'Expense location drives policy limits and tax fields', modules: ['ex', 'tx'], level: 'basic', topics: ['ex-1c-1'] }, c => ({
  problem: `Why does the location field matter?`,
  flow: [['Use', `Enforces policies and decides which tax fields appear, such as the tax classification code ${c('a')}.`]],
  resolution: `<ol><li>Make it mandatory ${c('a')}.</li></ol>`,
  why: `Right limits, right tax.`,
}));
add(X('Can I change the credit card charges notification template?'), { id: 'ins-ex-card-template', title: 'The card charges notification template can\'t be changed', modules: ['ex'], level: 'basic', topics: ['ex-1b-2'] }, c => ({
  problem: `HR wants to rebrand the card charges email.`,
  flow: [['Rule', `The template is fixed ${c('a')}.`]],
  resolution: `<ol><li>Don't promise customization ${c('a')}.</li></ol>`,
  why: `Saves a design cycle.`,
}));
add(H('Can I adjust accounting date when processing backdated transactions?'), { id: 'ins-sla-backdated', title: 'Backdated hub transactions into a closed period: sweep them to the next open period', modules: ['sla'], level: 'intermediate', topics: ['sla-1c-1', 'sla-1c-2'] }, c => ({
  problem: `Source system sends transactions dated last month after close.`,
  flow: [['Rule', `They error if the period is closed; sweep them to the next open period ${c('a')}.`]],
  resolution: `<ol><li>Sweep, then account ${c('a')}.</li></ol>`,
  why: `No reopening needed.`,
}));
add(H("Can I delete a source that's no longer used in accounting rules?"), { id: 'ins-sla-delete-source', title: 'Hub sources can\'t be deleted; stop populating them', modules: ['sla'], level: 'advanced', topics: ['sla-1b-1'] }, c => ({
  problem: `An obsolete source clutters the rule setup.`,
  flow: [['Rule', `It can't be deleted; stop populating its field in the data template ${c('a')}.`]],
  resolution: `<ol><li>Leave it blank ${c('a')}.</li></ol>`,
  why: `Plan source design carefully.`,
}));
add(H('Can I enable flexible configuration only for select subledger applications?'), { id: 'ins-sla-flex-all', title: 'Flexible configuration of the hub flow applies to every subledger application', modules: ['sla'], level: 'advanced', topics: ['sla-2a-1'] }, c => ({
  problem: `Only one new subledger should use flexible configuration.`,
  flow: [['Rule', `Enabling the feature applies to all subledger applications ${c('a')}.`]],
  resolution: `<ol><li>Test all applications before enabling ${c('a')}.</li></ol>`,
  why: `No partial rollout.`,
}));
add(H('Can I have subledger accounting entries in Adjustment Only ledgers?'), { id: 'ins-sla-adjust-only', title: 'Adjustment Only ledgers take GL manual journals only; use a subledger-level secondary for adjustments', modules: ['sla', 'gl'], level: 'advanced', topics: ['sla-1a-2', 'gl-2e-4'] }, c => ({
  problem: `IFRS adjustments must post from subledgers, not GL.`,
  flow: [['Rule', `Adjustment Only ledgers accept GL manual journals only ${c('a')}.`], ['Alternative', `A subledger-level secondary ledger with valuation method, plus a ledger set with the primary ${c('a')}.`]],
  resolution: `<ol><li>Use the subledger-level secondary ${c('a')}.</li></ol>`,
  why: `A key ledger design decision.`,
}));
add(H('Can I import transactions into adjusting periods directly?'), { id: 'ins-sla-adjusting-period', title: 'Hub imports can\'t go to adjusting periods: enter or upload subledger adjustments instead', modules: ['sla'], level: 'intermediate', topics: ['sla-1c-3'] }, c => ({
  problem: `Audit adjustments must go to period 13.`,
  flow: [['Rule', `Imports go to non-adjusting periods only ${c('a')}.`], ['Instead', `Create Subledger Journal Entry page or the Create Subledger Journals spreadsheet ${c('a')}.`]],
  resolution: `<ol><li>Enter adjustments manually ${c('a')}.</li></ol>`,
  why: `Avoids failed imports.`,
}));
add(H('How can I change segments in an existing chart of accounts structure?'), { id: 'ins-gl-coa-frozen', title: 'A used chart of accounts structure can\'t change: segments, order, length, value sets', modules: ['gl'], level: 'advanced', topics: ['gl-2c-3'] }, c => ({
  problem: `Two years in, the business wants a new segment.`,
  flow: [['Rule', `Number, order, label, length, type and value set can't change once used ${c('a')}.`]],
  resolution: `<ol><li>Build a future-use segment at design time. ⚠ Unverified — field knowledge.</li></ol>`,
  why: `Chart design can't easily be undone.`,
}));
add(H('How can I use a mapping set across subledger applications?'), { id: 'ins-sla-mapping-app', title: 'Mapping sets don\'t cross subledger applications: export and import them', modules: ['sla'], level: 'intermediate', topics: ['sla-1b-4'] }, c => ({
  problem: `The same mapping is needed in two hub applications.`,
  flow: [['Rule', `Not shareable; replicate with setup data export and import ${c('a')}.`]],
  resolution: `<ol><li>Maintain one source and copy it ${c('a')}.</li></ol>`,
  why: `Keeps them in sync.`,
}));
add(H("Why can't I assign some account rules to a rule set?"), { id: 'ins-sla-rule-sources', title: 'An account rule won\'t attach: it uses a source from another application', modules: ['sla'], level: 'advanced', topics: ['sla-1b-3', 'sla-1b-2'] }, c => ({
  problem: `An account rule doesn't show in the rule set list.`,
  flow: [['Rule', `Account rules can only go to rule sets using sources from the same application; check conditions, mapping sets and formulas ${c('a')}.`]],
  resolution: `<ol><li>Replace the foreign source ${c('a')}.</li></ol>`,
  why: `Common when copying rules.`,
}));
add(H("What's the character limit for supporting reference values?"), { id: 'ins-sla-sr-limit', title: 'Supporting reference values: 30 characters', modules: ['sla'], level: 'basic', topics: ['sla-1b-6'] }, c => ({
  problem: `Long contract numbers are cut off in supporting references.`,
  flow: [['Limit', `30 characters ${c('a')}.`]],
  resolution: `<ol><li>Use a short key ${c('a')}.</li></ol>`,
  why: `Truncated values break reconciliation.`,
}));
add(H('How do the Subledger Journal Entry Descriptions Get Translated?'), { id: 'ins-sla-desc-language', title: 'Journal Language decides the language of subledger journal descriptions', modules: ['sla'], level: 'intermediate', topics: ['sla-1b-5'] }, c => ({
  problem: `Vision Gulf descriptions come out in Arabic.`,
  flow: [['Rule', `Journal Language sets which language sources are retrieved and stored in at Create Accounting ${c('a')}.`]],
  resolution: `<ol><li>Set Journal Language per ledger ${c('a')}.</li></ol>`,
  why: `Readable journals.`,
}));
add(R('Can Revenue Management receive different versions of sublines or satisfaction events?'), { id: 'ins-rm-satisfaction-adjust', title: 'Revenue Management takes no new versions of satisfaction events: send adjusting events', modules: ['rm'], level: 'advanced', topics: ['rm-1a-3', 'rm-1c-3'] }, c => ({
  problem: `A delivery quantity was reported wrong to Revenue Management.`,
  flow: [['Rule', `No re-versions; the source sends extra positive or negative satisfaction events. Sublines apply only to Quantity measurement models ${c('a')}.`]],
  resolution: `<ol><li>Send a negative event, then the correct one ${c('a')}.</li></ol>`,
  why: `The source owns the correction.`,
}));
add(R('How can I correct contract document errors?'), { id: 'ins-rm-doc-errors', title: 'Fix contract document errors in the Revenue Management spreadsheet', modules: ['rm'], level: 'basic', topics: ['rm-1d-2'] }, c => ({
  problem: `Source documents failed to become contracts.`,
  flow: [['How', `Overview › Correct Contract Document Errors in Spreadsheet: download, fix, upload ${c('a')}.`]],
  resolution: `<ol><li>Correct in bulk ${c('a')}.</li></ol>`,
  why: `No need to resend from source.`,
}));
add(R("What's an implied performance obligation?"), { id: 'ins-rm-implied', title: 'Implied obligations: promises from practice or policy, not the contract', modules: ['rm'], level: 'intermediate', topics: ['rm-1a-1', 'rm-1c-3'] }, c => ({
  problem: `Free support is always given but never written in contracts.`,
  flow: [['What', `Implied by customary practice or published policy; still part of the contract ${c('a')}.`], ['Automation', `Implied performance obligation templates create them automatically ${c('a')}.`]],
  resolution: `<ol><li>Set up a template for free support ${c('a')}.</li></ol>`,
  why: `Revenue gets allocated to it.`,
}));
add(R("What's an item group?"), { id: 'ins-rm-item-group', title: 'Item groups share one standalone selling price', modules: ['rm'], level: 'intermediate', topics: ['rm-1a-2', 'rm-1c-2'] }, c => ({
  problem: `Hundreds of similar items need SSPs.`,
  flow: [['What', `Items in a group inherit its SSP; recommended with Discount Percentage representation ${c('a')}.`]],
  resolution: `<ol><li>Group similar items ${c('a')}.</li></ol>`,
  why: `Less SSP maintenance.`,
}));
})();
