// Scenarios section 3: Assets (xs-3-1 … xs-3-3).
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const A = t => S('faalm', t);
const SRC = {
  ap: A('How Payables Source Lines Are Imported'),
  ma: A('Mass Additions'),
  posted: A('How Posted Mass Additions Are Processed'),
  adj: A('Adjustments'),
  after: A('How can I execute additional transactions after processing depreciation?'),
  cat: A('Change Categories'),
  hcat: A('How can I change the asset category?'),
  calc: A('How Depreciation Is Calculated'),
};
const L = (h, t) => `<a href="#t--${h}">${t}</a>`;

FFA.topics['xs-3-1'] = T(['ap', 'ma', 'posted', 'calc'], c => ({
  learn: `<ul><li>The full path from a Payables invoice line to depreciation in GL.</li><li>What must be true before Create Mass Additions picks a line up.</li><li>How asset clearing nets to zero.</li></ul>`,
  usecases: `<ul><li>Vision US buys a USD 5,000 server on a Payables invoice and needs it capitalized and depreciated.</li></ul>`,
  concept: `<p>Payables sends eligible invoice line distributions to Assets with <b>Create Mass Additions</b>; Assets reviews them and decides whether to create assets${c('ap')}. The line must be charged to an asset category's asset clearing (or CIP clearing) account, or to an expense account with Track as Asset enabled${c('ap')}.</p>`,
  process: `<ol><li><b>Payables:</b> enter, validate and approve the invoice, charging the line to the asset clearing account${c('ap')}.</li>
    <li><b>Payables:</b> account and post the invoice to GL; the distribution's GL date must be on or before the Create Mass Additions date${c('ap')}.</li>
    <li><b>Payables:</b> run Create Mass Additions${c('ap')}.</li>
    <li><b>Assets:</b> review the mass addition, complete category and other details, set it to Post, then post (see ${L('fa--fa-1b-2', 'FA 1B.2')})${c('ma')}${c('posted')}.</li>
    <li><b>Assets:</b> run Calculate Depreciation, then Create Accounting for Assets${c('calc')}.</li>
    <li><b>GL:</b> review the asset and depreciation journals.</li></ol>`,
  accounting: `<table><tr><th>Step</th><th>Debit</th><th>Credit</th></tr>
    <tr><td>Payables invoice</td><td>Asset clearing 5,000</td><td>Liability 5,000${c('ap')}</td></tr>
    <tr><td>Asset addition</td><td>Asset cost 5,000</td><td>Asset clearing 5,000${c('ap')}</td></tr>
    <tr><td>Depreciation</td><td>Depreciation expense</td><td>Accumulated depreciation${c('ap')}</td></tr></table>
    <p>Asset clearing nets to zero once the asset is added.</p>`,
  flow: [['AP', 'Invoice to clearing'], ['AP', 'Post to GL'], ['AP', 'Create Mass Additions'], ['FA', 'Prepare + post'], ['FA', 'Depreciate + account'], ['GL', 'Review']],
  example: `<p>Vision US's server invoice posts on 5-Mar. Create Mass Additions dated 31-Mar picks it up. The asset accountant assigns category Computer Equipment, posts it, runs depreciation and Create Accounting for Assets; GL shows asset clearing at zero.</p>`,
  gotchas: `<ul><li>Lines aren't imported twice, even if the process runs again${c('ap')}.</li>
    <li>With several corporate books, choose the book carefully: you can't undo Create Mass Additions to resend to another book${c('ap')}.</li>
    <li>Foreign currency lines arrive in Assets in ledger currency${c('ap')}.</li>
    <li>Unposted or unapproved invoices are skipped${c('ap')}.</li></ul>`,
  reports: `<p>Create Mass Additions report (foreign and ledger currency amounts)${c('ap')}; clearing account reconciliation in GL.</p>`,
  security: `<p>Payables for the invoice and Create Mass Additions; Asset Accountant for posting.</p>`,
  takeaways: `<ul><li>Clearing account links AP and FA.</li><li>Invoice must be approved and posted first.</li><li>Choose the right book before creating mass additions.</li></ul>`,
}));

FFA.topics['xs-3-2'] = T(['ap', 'adj', 'after'], c => ({
  learn: `<ul><li>What happens in Assets when the source invoice changes.</li><li>Bringing the reversal across as a cost adjustment.</li></ul>`,
  usecases: `<ul><li>Vision US capitalized the USD 5,000 server, then found USD 1,000 was overbilled. Payables corrects the invoice in the same month.</li></ul>`,
  concept: `<p>Source lines from Payables can't be edited in Assets${c('adj')}. The correction flows the same way as the original: Payables lines sent to Assets can be positive or negative${c('ap')}, and adding a mass addition to an existing asset makes a cost adjustment${c('adj')}.</p>`,
  process: `<ol><li><b>Payables:</b> correct the invoice (credit memo for USD 1,000, or cancel if unpaid; see ${L('xs--xs-1-3', 'scenario 1.3')}), account and post it.</li>
    <li><b>Payables:</b> run Create Mass Additions; the negative line comes to Assets${c('ap')}.</li>
    <li><b>Assets:</b> add the negative mass addition to the existing server asset as a cost adjustment${c('adj')}.</li>
    <li>If depreciation already ran this period, Assets rolls it back for that asset; run depreciation again${c('after')}.</li>
    <li>Run Create Accounting for Assets.</li></ol>`,
  accounting: `<p>Payables: Dr Liability / Cr Asset clearing 1,000. Assets: Dr Asset clearing / Cr Asset cost 1,000, then depreciation follows the new cost. If the adjustment is after depreciation in an earlier period, you choose Expense or Amortize${c('adj')}.</p>`,
  flow: [['AP', 'Credit memo / cancel'], ['AP', 'Create Mass Additions'], ['FA', 'Add to existing asset'], ['FA', 'Re-run depreciation'], ['SLA', 'Account']],
  example: `<p>Vision US adds the USD -1,000 mass addition to the server asset with Amortize. The cost becomes USD 4,000 and the remaining depreciation is spread over the remaining life${c('adj')}.</p>`,
  gotchas: `<ul><li>Leaving the negative line unposted leaves asset clearing out of balance.</li>
    <li>Once you amortize an adjustment for an asset, you can't expense future adjustments for it in that book${c('adj')}.</li></ul>`,
  reports: `<p>Asset clearing account balance in GL; Assets cost reports.</p>`,
  security: `<p>Payables and Asset Accountant privileges.</p>`,
  takeaways: `<ul><li>Correct in Payables, never edit the source line in Assets.</li><li>Negative mass addition = cost adjustment.</li></ul>`,
}));

FFA.topics['xs-3-3'] = T(['adj', 'cat', 'hcat', 'after'], c => ({
  learn: `<ul><li>Fixing a category or cost after depreciation has run.</li><li>Expense vs amortize, and the GL effect of a category change.</li></ul>`,
  usecases: `<ul><li>Vision India added a vehicle under Office Equipment in April; in June the error is found. Depreciation ran for April and May.</li></ul>`,
  concept: `<p><b>Category change</b>: in a later period than the addition, Assets moves cost and accumulated depreciation to the new category's accounts when journals are created. The depreciation rules don't change automatically${c('cat')}.</p>
    <p><b>Cost or depreciation change after depreciation</b>: choose Expense (whole catch-up in the current period) or Amortize (spread over the remaining life, optionally from an earlier start date)${c('adj')}.</p>`,
  process: `<ol><li>Assets > Adjust Assets: select the asset, Change Category, enter the new category, Submit${c('hcat')}.</li>
    <li>Change life and method in each book to match the new category; they don't default${c('cat')}.</li>
    <li>For the depreciation change, choose Expense or Amortize${c('adj')}.</li>
    <li>If depreciation for June already ran, it rolls back for this asset; run it again before closing${c('after')}.</li>
    <li>Run Create Accounting for Assets and check GL.</li></ol>`,
  accounting: `<p>Category change: cost and accumulated depreciation move from Office Equipment accounts to Vehicle accounts${c('cat')}. Expensed rule change: one-time adjusting entry in June${c('adj')}.</p>`,
  flow: [['FA', 'Change category'], ['FA', 'Fix rules per book'], ['FA', 'Expense or amortize'], ['FA', 'Re-run depreciation'], ['GL', 'Reclass journals']],
  example: `<p>Vision India changes the vehicle to category Vehicles, updates the life from 5 to 8 years in the corporate and tax books and amortizes. June's journals reclassify cost and reserve, and depreciation continues on the new life.</p>`,
  gotchas: `<ul><li>Fully retired assets can't change category${c('cat')}.</li>
    <li>For many assets, use a mass category change instead of one at a time (see ${L('fa--fa-1c-4', 'FA 1C.4')}).</li></ul>`,
  reports: `<p>Asset cost and reserve reports by category before and after.</p>`,
  security: `<p>Asset Accountant privileges.</p>`,
  takeaways: `<ul><li>Category change reclasses balances but not rules.</li><li>Expense = catch-up now; Amortize = spread forward.</li></ul>`,
}));
})();
