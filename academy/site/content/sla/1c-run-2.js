// Section 1C, part 2: sla-1c-3.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const U = t => S('fausl', t);
const SRC = {
  ov: U('Overview of Subledger Journal Entry'),
  man: U('How You Create a Manual Subledger Journal Entry'),
  adj: U('How You Manage Subledger Journal Adjustments'),
  rev: U('Guidelines for Reviewing a Subledger Journal Entry'),
  fx: U('How Foreign Currency Journals are Balanced'),
  proj: U('Projected Balances'),
  arev: U('Manage Accounting Reversals'),
  anz: U('Analyze Journal Entry'),
};

FFA.topics['sla-1c-3'] = T(Object.keys(SRC), c => ({
  learn: `<ul><li>When to use a manual subledger journal instead of a GL journal.</li><li>Editing, duplicating, reversing, deleting and completing adjustments.</li><li>Correcting an account on a completed journal, accounting reversals, and Analyze Journal Entry.</li></ul>`,
  usecases: `<ul><li>Vision US reclassifies an amount between two Payables liability accounts and wants it to stay in the subledger for reconciliation.</li><li>A Vision India invoice distribution was booked to the wrong account and needs reversing and replacing.</li></ul>`,
  concept: `<p>Subledger journals come from Create Accounting or are entered manually. Either way they belong to a subledger application. When completed they get sequence numbers, and their reporting currency and secondary ledger entries are created where applicable${c('ov')}.</p>
    <p>Manual subledger adjustments keep transaction information with the journal, which makes audit and reconciliation easier. You enter them in the UI or by spreadsheet${c('adj')}.</p>
    <p>An <b>accounting reversal</b> undoes the accounting of a distribution already accounted. You have the reversed (original) distribution, the reversal (same, opposite sign) and a replacement (the correct value)${c('arev')}.</p>`,
  process: `<ol><li>Create Subledger Journal Entry: ledger, accounting date, period, category, description; then lines with account, accounting class and amounts${c('adj')}${c('man')}.</li>
    <li>Optionally add supporting references, descriptive flexfields and a default currency and rate${c('man')}.</li>
    <li>Check projected balances for each line's account${c('proj')}.</li>
    <li>Complete as Final, or Final and Post${c('adj')}.</li>
    <li>To fix only the account on a completed journal, edit it from Review Journal Entries; the correction shows with the original${c('rev')}.</li>
    <li>To see why a rule produced a line, use Analyze Journal Entry from View Accounting, Review Journal Entries or Manage Accounting Errors${c('anz')}.</li></ol>`,
  accounting: `<p>Oracle's reversal example: distribution 1 for 1,000 is reversed by distribution 2 for -1,000, and distribution 3 for 2,000 replaces it, so the transaction totals 2,000. The original accounting is undone even if rules changed since${c('arev')}.</p>
    <p>A foreign currency manual journal balanced in entered currency but not in accounted currency gets a balancing line in the ledger's rounding account. If suspense is enabled, it goes to suspense${c('fx')}.</p>`,
  config: `<table><tr><th>Action</th><th>Allowed when</th></tr>
    <tr><td>Edit header</td><td>Not Final${c('adj')}</td></tr>
    <tr><td>Duplicate</td><td>Any status${c('adj')}</td></tr>
    <tr><td>Reverse</td><td>Final; switch debit/credit or change sign, from accounting options${c('adj')}</td></tr>
    <tr><td>Delete</td><td>Not Final${c('adj')}</td></tr>
    <tr><td>Correct account on completed journal</td><td>Override Subledger Journal Entry privilege${c('rev')}</td></tr></table>`,
  flow: [['Need', 'Adjust or correct'], ['Manual journal', 'UI or spreadsheet'], ['Projected balance', 'Check'], ['Complete', 'Final / Post'], ['GL', 'Transferred']],
  example: `<p>Vision US enters a manual Payables subledger journal moving 5,000 USD between liability accounts, with a supporting reference for the supplier. It completes the journal as Final and Post. The team then reconciles the Payables liability using subledger data, with the adjustment included${c('adj')}${c('man')}.</p>`,
  gotchas: `<ul><li>Manual journals in the primary ledger aren't copied to subledger-level secondary ledgers; enter them there separately${c('adj')}${c('ov')}.</li>
    <li>Without the posting privilege or with posting from subledger disabled, journals transfer to GL but don't post${c('adj')}${c('rev')}.</li>
    <li>If the accounting date falls in both a normal and an adjusting period, the normal period defaults; change it if needed${c('adj')}.</li>
    <li>Analyze Journal Entry shows current rules and source values, which may differ from when the journal was created${c('anz')}.</li>
    <li>Define a rounding account for the ledger so currency differences on manual journals post automatically${c('fx')}.</li></ul>`,
  reports: `<p>Review Journal Entries (including T-account view) and Analyze Journal Entry${c('rev')}${c('anz')}.</p>`,
  security: `<p>Analyze Journal Entry needs a role with the Review Accounting Diagnostic function security policy${c('anz')}. Correcting completed journals needs Override Subledger Journal Entry${c('rev')}.</p>`,
  takeaways: `<ul><li>Manual subledger journals keep adjustments reconcilable to the subledger.</li><li>Reverse Final; delete non-Final.</li><li>Secondary ledgers need their own manual journals.</li></ul>`,
}));
})();
