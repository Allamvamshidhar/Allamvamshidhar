// Section 1B: Journals. One FFA.topics entry per topic. Blocks are HTML strings; [[Term]] links to the glossary. See CONTENT_GUIDE.md.
(function () {
const D = 'https://docs.oracle.com/en/cloud/saas/financials/26d/faugl/';
const S = {
  comp: { label: 'Using General Ledger 26D › Journal Entry Components', url: D + 'journal-entry-components.html#s20026806' },
  over: { label: 'Using General Ledger 26D › Overview of Journal Entry and Actions', url: D + 'overview-of-journal-entry-and-actions.html#s20026789' },
  batches: { label: 'Using General Ledger 26D › Single or Multiple Journal Batches', url: D + 'single-or-multiple-journal-batches.html#s20026807' },
  names: { label: 'Using General Ledger 26D › How Names for Batches and Journals Are Derived', url: D + 'how-names-for-batches-and-journals-are-derived.html#u30229406' },
  status: { label: 'Using General Ledger 26D › Statuses for Unposted Journal Batches', url: D + 'statuses-for-unposted-journal-batches.html#s20034182' },
  edit: { label: "Using General Ledger 26D › Can I edit a journal that's approved and not yet posted?", url: D + 'can-i-edit-a-journal-that-s-approved-and-not-yet-posted.html#s20073807' },
  why: { label: "Using General Ledger 26D › Why didn't my journal batch post?", url: D + 'why-didn-t-my-journal-batch-post.html#s20026794' },
  summ: { label: 'Using General Ledger 26D › Journal Batch Summary Report', url: D + 'journal-batch-summary-report.html#s20031047' },
  export: { label: "Using General Ledger 26D › What's the maximum number of journal lines that can be exported?", url: D + 'what-s-the-maximum-number-of-journal-lines-that-can-be-exported.html#s20035993' },
};
// Citation numbers follow the order of keys in S, which is also the Sources list order.
const K = Object.keys(S);
const c = k => `<a class="cite" href="${S[k].url}" target="_blank" rel="noopener" title="${S[k].label}">[${K.indexOf(k) + 1}]</a>`;

FFA.topics['gl-1b-1'] = {
  release: '26D',
  learn: `<ul>
    <li>What a journal entry is, in plain accounting terms.</li>
    <li>The three parts of every Fusion journal entry: <b>batch</b>, <b>journal</b> and <b>line</b>, and what each one must contain.</li>
    <li>The life of a journal: save → complete → approve (if needed) → post.</li>
    <li>The rules people miss: one period per batch, posting happens for the whole batch, and posted journals can't be changed.</li></ul>`,

  concept: `
    <p><b>The accounting idea.</b> A journal entry records one business event as debits and credits that are equal. Paying ₹5,00,000 rent is one event: rent expense goes up (debit) and what you owe or your bank balance changes (credit).</p>
    <p><b>How Fusion holds it.</b> Fusion wraps every entry in three layers${c('comp')}:</p>
    <table><tr><th>Layer</th><th>Think of it as</th><th>Must have</th></tr>
      <tr><td><b>Batch</b></td><td>A folder that groups journals posted together</td><td>Name, [[Journal source|source]], [[Accounting period|accounting period]]</td></tr>
      <tr><td><b>Journal</b></td><td>One entry: the header with the common details</td><td>[[Ledger]], journal name, accounting date, source, [[Journal category|category]], currency. Description and [[Control total|control total]] are optional.</td></tr>
      <tr><td><b>Line</b></td><td>One debit or credit</td><td>An account and an amount</td></tr></table>
    <p>A batch can hold many journals; a journal can hold many lines${c('comp')}. Total debits must equal total credits, except in [[Statistical journal|statistical journals]]${c('comp')}.</p>
    <p><b>Four ways to create journals</b>, all producing the same batch → journal → line structure${c('over')}: enter them manually, use a spreadsheet, import them, or let a process or formula create them (for example allocations).</p>
    <div class="note tip"><b>Analogy</b>A batch is an envelope, each journal is a voucher inside it, and lines are the rows on the voucher. When you post, the whole envelope goes in together.</div>`,

  process: `
    <h3>Life of a journal</h3>
    <ol>
      <li><b>Save</b> creates the journal. It's now <i>Incomplete</i>${c('over')}${c('status')}.</li>
      <li><b>Complete</b> it to submit it for posting. While Incomplete, AutoPost won't pick it up${c('status')}.</li>
      <li><b>Approve</b> (only if journal approval applies). If you click Post or AutoPost selects the batch without approval, it goes through approval first, then posting is submitted automatically${c('over')}.</li>
      <li><b>Post</b>, only in an <b>open</b> period. Posting validates the entry and updates account balances${c('over')}.</li></ol>
    <h3>Batch naming when you leave the name blank</h3>
    <p>Fusion names the batch from the journal source, the batch ID and the current date and time, for example <code>Manual 254001 21-JAN-2022 13:49:19</code>. Journals get the source, journal header ID and date and time${c('names')}. Imported journals use different rules (covered in Journal import).</p>
    <p>The step-by-step Create Journal page, field by field, is in the next topic: <i>Create a manual journal</i>.</p>`,

  accounting: `
    <p>Every journal must balance. Vision India Pvt Ltd accrues December rent it hasn't been billed for yet:</p>
    <table><tr><th>Line</th><th>Account (Company-Cost centre-Account-Intercompany-Future)</th><th>Debit ₹</th><th>Credit ₹</th></tr>
      <tr><td>1</td><td>101-1100-62100-000-0000 Rent Expense</td><td class="num">5,00,000</td><td></td></tr>
      <tr><td>2</td><td>101-0000-24100-000-0000 Accrued Liabilities</td><td></td><td class="num">5,00,000</td></tr>
      <tr><th colspan="2">Total</th><th class="num">5,00,000</th><th class="num">5,00,000</th></tr></table>`,

  flow: [['Create', 'Manual, spreadsheet, import or process'], ['Save', 'Status: Incomplete'], ['Complete', 'Ready for posting'], ['Approve', 'Only if approval rules apply'], ['Post', 'Open period only; balances update'], ['Correct?', 'Reverse or enter a new journal']],

  example: `
    <p><b>Vision India Pvt Ltd</b> closes December 2026. The accountant, Priya, creates one batch <code>DEC-26 Month-end accruals</code> in period <b>Dec-26</b> with two journals in the INR primary ledger:</p>
    <table><tr><th>Journal</th><th>Category</th><th>Lines</th><th class="num">Amount ₹</th></tr>
      <tr><td>Rent accrual Dec-26</td><td>Accrual</td><td>Dr Rent Expense / Cr Accrued Liabilities</td><td class="num">5,00,000</td></tr>
      <tr><td>Electricity accrual Dec-26</td><td>Accrual</td><td>Dr Utilities Expense / Cr Accrued Liabilities</td><td class="num">85,000</td></tr></table>
    <p>She saves the batch (Incomplete), checks the amounts with her manager the next morning, completes it and posts. Both journals post together, because posting is done for the whole batch${c('batches')}.</p>
    <p><b>What she can't do:</b> add a Vision US Inc journal to the same batch. Vision US uses a January–December calendar while Vision India uses April–March, and all ledgers in a batch must share the same [[Accounting calendar|calendar]] and [[Chart of accounts|chart of accounts]]${c('comp')}.</p>`,

  usecases: `
    <table><tr><th>Situation</th><th>Do this</th></tr>
      <tr><td>Several related entries you want reviewed and posted together (month-end accruals)</td><td>One batch, one journal per entry</td></tr>
      <tr><td>Entries that must post at different times</td><td>Separate batches: posting one journal posts its whole batch${c('batches')}</td></tr>
      <tr><td>Still waiting for figures</td><td>Save and leave it Incomplete, so AutoPost won't post it${c('status')}</td></tr>
      <tr><td>Entries for two ledgers that share calendar and chart of accounts</td><td>Can go in one batch, one journal per ledger${c('comp')}</td></tr>
      <tr><td>Entries for ledgers with different calendars or charts of accounts</td><td>Separate batches${c('comp')}</td></tr></table>`,

  gotchas: `<ul>
    <li><b>One period per batch.</b> Every journal in a batch shares the batch's accounting period${c('comp')}.</li>
    <li><b>Enter in Open or Future Enterable, post only in Open.</b> You can create a batch in an open or [[Future enterable|future enterable]] period, but you can post only in an open one${c('comp')}${c('over')}.</li>
    <li><b>Posting is all or nothing per batch.</b> "When you post one journal entry, the entire batch posts"${c('batches')}.</li>
    <li><b>Posted means final.</b> You can't change a posted journal. Reverse it and re-enter, or enter a correcting journal${c('over')}.</li>
    <li><b>Editing an approved, unposted journal sends it back to approval.</b> The approval status changes to Required and you must resubmit${c('edit')}.</li>
    <li><b>You don't enter manual journals in secondary ledgers or reporting currencies that receive journals from the primary.</b> Their journals flow from the primary ledger${c('comp')}. ⚠ The doc's wording here is ambiguous; see VERIFICATION.md.</li>
    <li><b>Cross-currency journals</b> carry the currency on each line instead of the journal header${c('over')}.</li></ul>`,

  reports: `<ul>
    <li><b>Journal Batch Summary Report</b>: posted batch totals${c('summ')}.</li>
    <li><b>Posting Execution report</b>: created automatically when posting finishes; lists posted batches and batches with errors${c('why')}.</li>
    <li><b>General Ledger Journals Report</b>: use it to review a journal with more than 500 lines, because only 500 lines can be exported from the journal page to a workbook${c('export')}.</li></ul>`,

  security: `<ul>
    <li>To pick a ledger on a journal, your [[Data access set|data access set]] must give read and write access to the ledger, or to one or more of its balancing or management segment values${c('comp')}.</li>
    <li>The <b>Post</b> privilege can be given separately so a user reviews and posts journals without creating or changing them${c('over')}.</li>
    <li>Job roles and privileges are covered in <i>2H. GL job roles and privileges</i>.</li></ul>`,

  takeaways: `<ul>
    <li>Batch → journal → line. The batch fixes the period; the journal fixes ledger, date, source, category and currency; lines carry accounts and amounts.</li>
    <li>Debits equal credits, except statistical journals.</li>
    <li>Save → Complete → (Approve) → Post. Incomplete journals are safe from AutoPost.</li>
    <li>Posting is per batch and only in open periods; posted journals are corrected by reversing or a new entry.</li></ul>`,

  sources: K.map(k => S[k]),
};
})();
