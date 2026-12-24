// Section 1B (part 3): topics gl-1b-8 to gl-1b-13. Same pattern as 1b-journals-2.js.
(function () {
const D = 'https://docs.oracle.com/en/cloud/saas/financials/26d/faugl/', I = 'https://docs.oracle.com/en/cloud/saas/financials/26d/faigl/';
const L = (t, u) => ({ label: 'Using General Ledger 26D › ' + t, url: D + u });
const LI = (t, u) => ({ label: 'Implementing General Ledger 26D › ' + t, url: I + u });
const SRC = {
  apcons: L('Considerations for Defining Journal Approval Rules', 'considerations-for-defining-journal-approval-rules.html#s20030743'),
  aptmpl: L('Workflow Rule Templates for Journal Approval', 'workflow-rule-templates-for-journal-approval.html#s20066712'),
  appart: L('Predefined Journal Approval Participants and Attributes', 'predefined-journal-approval-participants-and-attributes.html#s20055521'),
  edit: L("Can I edit a journal that's approved and not yet posted?", 'can-i-edit-a-journal-that-s-approved-and-not-yet-posted.html#s20073807'),
  over: L('Overview of Journal Entry and Actions', 'overview-of-journal-entry-and-actions.html#s20026789'),
  ledopt: LI('Specify Ledger Options', 'specify-ledger-options.html#s20032251'),
  postov: L('Overview of Journal Posting', 'overview-of-journal-posting.html#s20026790'),
  automan: L('Automatic or Manual Journal Posting', 'automatic-or-manual-journal-posting.html#s20026792'),
  apset: L('Create an AutoPost Criteria Set', 'create-an-autopost-criteria-set.html#s20026799'),
  apex: L('Examples of Manually Running the AutoPost Process', 'examples-of-manually-running-the-autopost-process.html#s20026791'),
  aprun: L('How can I run the AutoPost process?', 'how-can-i-run-the-autopost-process.html#s20026787'),
  apconf: L('How can I confirm that my journal entries were automatically posted?', 'how-can-i-confirm-that-my-journal-entries-were-automatically.html#s20027238'),
  apwhy: L("Why didn't the AutoPost process post journal batches as expected?", 'why-didn-t-the-autopost-process-post-journal-batches-as-expected.html#s20027237'),
  aperr: L('How can I identify errors that occurred during the AutoPost process?', 'how-can-i-identify-errors-that-occurred-during-the-autopost.html#s20026785'),
  why: L("Why didn't my journal batch post?", 'why-didn-t-my-journal-batch-post.html#s20026794'),
  sus: L('What happens if I use suspense posting or other options to post an unbalanced journal entry?', 'what-happens-if-i-use-suspense-posting-or-other-options-to-post.html#s20029025'),
  incomp: L("What's the difference between incomplete and unposted batch statuses?", 'what-s-the-difference-between-incomplete-and-unposted-batch.html#s20029022'),
  rev: L('Journal Reversals', 'journal-reversals.html#s20067786'),
  revwhen: L('When does a journal become reversible?', 'when-does-a-journal-become-reversible.html#s20068489'),
  copy: L('How can I copy a journal entry?', 'how-can-i-copy-a-journal-entry.html#s20027223'),
  chcur: L('What happens if I change the currency on a journal entry?', 'what-happens-if-i-change-the-currency-on-a-journal-entry.html#s20027221'),
  freeze: L('How can I prevent edits to journal entries created from journal import?', 'how-can-i-prevent-edits-to-journal-entries-created-from-journal.html#s20026786'),
  seccal: L('How Journals Are Copied from Primary to Secondary Ledgers When Accounting Calendars Are Different', 'how-journals-are-copied-from-primary-to-secondary-ledgers-when.html#s20079042'),
  recov: L('Overview of Recurring Journals', 'overview-of-recurring-journals.html#s20035602'),
  rectypes: L('Types of Recurring Journals', 'types-of-recurring-journals.html#s20035603'),
  reccreate: L('Create Recurring Journals', 'create-recurring-journals.html#s20042844'),
  recsched: L('Schedule Recurring Journals', 'schedule-recurring-journals.html#s20043120'),
};
function topic(keys, t) {
  const c = k => { const i = keys.indexOf(k); if (i < 0) throw new Error('cite ' + k + ' not in topic sources'); return `<a class="cite" href="${SRC[k].url}" target="_blank" rel="noopener" title="${SRC[k].label}">[${i + 1}]</a>`; };
  const o = t(c); o.release = '26D'; o.sources = keys.map(k => SRC[k]); return o;
}

FFA.topics['gl-1b-8'] = topic(['apcons', 'aptmpl', 'appart', 'edit', 'over', 'ledopt', 'aprun', 'apset', 'aperr'], c => ({
  learn: `<ul><li>Why journals need approval and what Fusion approves (the batch).</li><li>The two switches that turn approval on.</li><li>The predefined rule, and how to write your own rules with the spreadsheet templates.</li><li>List builders: supervisory, job level, position, approval group, resource.</li><li>Withdraw, edit-after-approval and self-approval rules.</li></ul>`,
  concept: `
    <p><b>The control idea.</b> Separation of duties: the person who prepares an entry shouldn't be the only one who decides it's right. Bigger or riskier entries get more eyes.</p>
    <p><b>In Fusion</b>, approval is for the whole journal <b>batch</b>, whatever attributes the rules look at${c('apcons')}. A journal goes to approval only if both its <b>ledger</b> and its <b>[[Journal source|journal source]]</b> are enabled for approval${c('apcons')}. The predefined rule sends it for one level of approval to the submitter's supervisor${c('apcons')}.</p>
    <p>Rules can use ledger, batch, header or line attributes, such as category, source, account or descriptive flexfield values${c('apcons')}. The approval workflow task is named <code>FinGlJournalApproval</code>${c('appart')}.</p>`,
  process: `
    <h3>Turn it on</h3>
    <ol><li>Ledger: <b>Enable journal approval</b> in Specify Ledger Options${c('ledopt')}.</li>
      <li>Source: enable approval on each journal source in Manage Journal Sources${c('apcons')}. ⚠ Unverified — field knowledge: the checkbox is labelled "Require Journal Approval".</li></ol>
    <h3>Write the rules</h3>
    <ul><li><b>Spreadsheet</b>: Manage Workflow Rules in Spreadsheet offers Journal Approval Basic Template (the predefined supervisor rule; upload it to reset), Sample Template 1 (group-based) and Sample Template 2 (supervisory + group by amount and source)${c('aptmpl')}.</li>
      <li><b>BPM Worklist</b>: Manage Task Configurations for Financials, or Notifications › More Details${c('apcons')}.</li></ul>
    <p>Rules inside a block must be collectively exhaustive: every scenario needs a rule, or errors can occur${c('aptmpl')}.</p>
    <h3>Daily use</h3>
    <ol><li>Click <b>Request Approval</b>, or just <b>Post</b>: a journal needing approval is routed first, then posting is submitted automatically${c('over')}${c('apcons')}.</li>
      <li>The approver acts from the notification or the Journals work area${c('apcons')}.</li>
      <li>The submitter can <b>Withdraw Approval</b> at any time; the journal becomes Incomplete and editable${c('apcons')}.</li>
      <li>Editing an approved, unposted journal sets approval status back to Required; resubmit it${c('edit')}.</li></ol>`,
  config: `
    <table><tr><th>Setting</th><th>What it does</th><th>Default</th><th>Downstream impact</th></tr>
      <tr><td>Enable journal approval (ledger)${c('ledopt')}</td><td>Turns approval on for the ledger</td><td>Not stated</td><td>Source must also be enabled</td></tr>
      <tr><td>Approval on journal source${c('apcons')}</td><td>Which sources need approval</td><td>Not stated</td><td>Don't enable for subledger sources: unapproved subledger journals can get stuck; approve in the subledger instead</td></tr>
      <tr><td>Skip creator for Approval List (Worklist configuration)${c('apcons')}</td><td>Stops self-approval</td><td>Not stated</td><td>Task goes to other approvers or the submitter's manager</td></tr>
      <tr><td>List builder per rule${c('apcons')}</td><td>Supervisory, Job Level, Position, Approval Group, Resource</td><td>Supervisory (predefined rule)</td><td>Needs HCM hierarchies, jobs or positions set up</td></tr>
      <tr><td>Use Batch Creator as Approval Submitter (AutoPost criteria set)${c('apset')}</td><td>Keeps the batch creator as submitter when AutoPost routes for approval</td><td>Not stated</td><td>Otherwise the user running AutoPost is the submitter</td></tr>
      <tr><td>Enhanced Auto Post Submission Options for Journal Approvals (opt-in)${c('aprun')}</td><td>Adds Submission Option to AutoPost: Submit for approval and post (default), Post only, Submit for approval only</td><td>Not opted in</td><td>Lets you separate posting runs from approval runs</td></tr></table>`,
  flow: [['Save + Complete', 'Journal ready'], ['Request Approval or Post', 'Routed if ledger + source need it'], ['Rules', 'Who approves, how many levels'], ['Approve / Reject', 'Notification or Journals work area'], ['Post', 'Submitted automatically after approval']],
  example: `
    <p>Vision India's policy, written with the amount pattern Oracle shows${c('apcons')}: manual batches under ₹10,00,000 need no approval, ₹10–50 lakh one level, above ₹50 lakh two levels. Payables and Receivables sources are <b>not</b> enabled for approval; those transactions are approved in the subledgers${c('apcons')}.</p>
    <p>Priya posts a ₹25 lakh accrual. It routes to her manager. He spots a wrong cost centre and rejects it; she edits, resubmits, he approves, and posting runs automatically.</p>`,
  usecases: `<ul><li>Amount-based levels (max line or journal amount per ledger per batch)${c('apcons')}.</li><li>Tighter approval at period end (rules by close stage)${c('apcons')}.</li><li>Specific accounts (e.g. tax, intercompany) always need finance controller approval.</li><li>Auto-approve small batches from Manual, AutoCopy and Spreadsheet, as in Sample Template 2${c('aptmpl')}.</li></ul>`,
  gotchas: `<ul>
    <li>Approval covers the whole batch${c('apcons')}.</li>
    <li>Allocation journals aren't routed through approval${c('apcons')}. ⚠ Sample Template 2 still shows rules for the Allocations source${c('aptmpl')}; see VERIFICATION.md.</li>
    <li>Withdrawing sets the journal back to Incomplete${c('apcons')}.</li>
    <li>Rejected journals show on the Requiring Attention tab${c('aperr')}.</li>
    <li>An administrator can escalate a journal to an approver${c('apcons')}.</li></ul>`,
  reports: `<ul><li>Journals work area lists journals awaiting your approval and those pending with others${c('apcons')}.</li><li>Notifications show key journal attributes and past, current and future approvers${c('apcons')}.</li></ul>`,
  security: `<ul><li>Approver hierarchies come from HCM (supervisor, job level, position) or approval groups${c('apcons')}.</li><li>Configuring rules needs access to the Manage Task Configurations for Financials task${c('apcons')}.</li></ul>`,
  takeaways: `<ul><li>Ledger + source both enabled → approval applies, for the whole batch.</li><li>Predefined: one level to the supervisor. Customise with spreadsheet templates or BPM Worklist.</li><li>Never enable approval for subledger sources.</li><li>Edit after approval = approval again.</li></ul>`,
}));

FFA.topics['gl-1b-9'] = topic(['postov', 'automan', 'apset', 'apex', 'aprun', 'apconf', 'apwhy', 'aperr', 'why', 'sus', 'incomp', 'ledopt'], c => ({
  learn: `<ul><li>What posting does and what it locks.</li><li>Posting to prior periods and prior years.</li><li>Manual posting versus AutoPost criteria sets.</li><li>How unbalanced journals are balanced: suspense, rounding, intercompany, entered currency.</li><li>Where to find posting and AutoPost errors.</li></ul>`,
  concept: `
    <p><b>The idea.</b> Posting is the moment an entry hits the account balances. Before it, the journal is a draft; after it, the trial balance changes and reports show it${c('postov')}.</p>
    <p>Once posted, a batch can't be changed, not even its descriptive information, and posted journals can't be deleted. You can copy or reverse them; each journal can be reversed only once${c('postov')}.</p>
    <p><b>Timing.</b> You can post to the current period, a prior open period or an open prior fiscal year. Posting to a prior period rolls the change into the beginning balances of all later periods, even closed ones. Posting into a prior year adjusts retained earnings for the income and expense effect${c('postov')}.</p>`,
  process: `
    <h3>Manual posting</h3>
    <p>Click <b>Post</b> on the journal pages, during creation or later. Use it for infrequent, unscheduled journals and after correcting failed postings${c('automan')}. You can also start posting from the journal spreadsheet with Import and Post${c('postov')}.</p>
    <h3>AutoPost</h3>
    <ol><li>Setup and Maintenance › <b>Manage AutoPost Criteria Sets</b> › Create${c('apset')}.</li>
      <li>Name, description, Enabled; optionally <b>Use Batch Creator as Approval Submitter</b>${c('apset')}.</li>
      <li>Add rows: Priority, Ledger or Ledger Set (All allowed), Source, Category, Accounting Period, Balance Type${c('apset')}.</li>
      <li><b>Process All Criteria</b> and the number of days before and after the submission date${c('apset')}.</li>
      <li>Run with <b>Generate</b> on the criteria set page or <b>Run AutoPost</b> in the Journals tasks, or schedule <b>AutoPost Journals</b>${c('aprun')}.</li></ol>
    <p>AutoPost matters most for imports: posting straight away stops people editing imported data and creating permanent differences with the subledger${c('automan')}. Schedule it right after Import Journals${c('apset')}.</p>`,
  accounting: `
    <p>If a journal is unbalanced, posting adds balancing lines in this order${c('sus')}:</p>
    <ol><li><b>Suspense</b>, if enabled. If suspense is used, the other options don't run.</li><li><b>Rounding</b> at journal level, for conversion rounding.</li><li><b>Intercompany or intracompany</b> balancing, when unbalanced by ledger or balancing segment value.</li><li><b>Entered currency</b> balancing, multicurrency journals only.</li><li><b>Rounding by balancing segment</b>, when rounding affects more than one balancing segment.</li></ol>
    <p>Statistical entries post without balancing${c('sus')}.</p>`,
  config: `
    <table><tr><th>Setting</th><th>Where</th><th>What it does</th><th>Downstream impact</th></tr>
      <tr><td>AutoPost criteria set rows${c('apset')}</td><td>Manage AutoPost Criteria Sets</td><td>Select batches by ledger, source, category, period, balance type</td><td>All ledgers = all ledgers in the running user's data access sets${c('automan')}</td></tr>
      <tr><td>Process All Criteria + days before/after${c('apset')}</td><td>Criteria set</td><td>Range of dates processed</td><td>Wider range = process runs less often</td></tr>
      <tr><td>Enable Suspense, Default Suspense Account${c('ledopt')}</td><td>Specify Ledger Options</td><td>Balance unbalanced journals to suspense</td><td>Suspense balance must be cleared every period</td></tr>
      <tr><td>Rounding Account, Entered Currency Balancing Account, Balancing Threshold Percent/Amount${c('ledopt')}</td><td>Specify Ledger Options</td><td>Accounts and tolerances for automatic balancing</td><td>Above the threshold, journals are unbalanced</td></tr>
      <tr><td>Notify when prior period journal is entered${c('ledopt')}</td><td>Specify Ledger Options</td><td>Warns when a prior period date is chosen</td><td>Helps avoid accidental back-posting${c('postov')}</td></tr></table>`,
  flow: [['Ready batch', 'Complete, approved if needed'], ['Post or AutoPost', 'Manual button or criteria set'], ['Validate', 'Period open, accounts valid, balanced'], ['Balance lines', 'Suspense → rounding → IC → currency'], ['Balances updated', 'Report, inquire; journal locked']],
  example: `
    <p>Vision US Inc imports Payables, Receivables and a non-Oracle fixed asset feed every night. One criteria set, <i>All imported journals</i>, has a row per source with Category, Period and Balance Type = All, the pattern Oracle recommends${c('apset')}. AutoPost Journals runs after Import Journals.</p>
    <p>One morning the AutoPost Execution report shows no batches matched. The import had failed, so there was nothing to post; the fix is to correct the import${c('apex')}.</p>`,
  usecases: `<ul><li>Post subledger imports automatically${c('apset')}.</li><li>Post allocations, revaluations, balance transfers and secondary-ledger copies automatically through their own options${c('automan')}.</li><li>Manual post for one-off journals and after fixing errors${c('automan')}.</li><li>Prior-period corrections, knowing they flow into later periods' opening balances${c('postov')}.</li></ul>`,
  gotchas: `<ul>
    <li>Posting needs an open period; future enterable isn't enough${c('apex')}.</li>
    <li>Incomplete batches are not picked up; all unposted statuses (Incomplete, Selected for Posting, Processing, Error) count as unposted${c('incomp')}.</li>
    <li>If AutoPost posts nothing: check the criteria, then that imports finished, batches are error free and the period is open${c('apwhy')}.</li>
    <li>Common reasons a batch won't post: period not open (also in secondary ledgers and reporting currencies), disabled accounts, unbalanced without suspense, unbalanced by balancing segment without intercompany rules${c('why')}. See the Errors library.</li></ul>`,
  reports: `<ul><li><b>Posting Execution report</b>: posted batches and errors${c('why')}.</li><li><b>AutoPost Execution report</b>: batch name, period, balance type, error codes for failures${c('apconf')}${c('aperr')}.</li><li>Requiring Attention tab: unposted journals with errors, and rejected approvals${c('aperr')}.</li></ul>`,
  security: `<ul><li>All GL job roles except the financial analyst can enter and post journals out of the box; use approval to add a control layer${c('automan')}.</li></ul>`,
  takeaways: `<ul><li>Posted = locked; correct by reversal or a new journal.</li><li>Prior-period posting rolls forward; prior-year posting hits retained earnings.</li><li>AutoPost criteria sets for imports; schedule after Import Journals.</li><li>Balancing order: suspense, rounding, intercompany, entered currency, rounding by segment.</li></ul>`,
}));

FFA.topics['gl-1b-10'] = topic(['rev', 'revwhen', 'postov', 'ledopt'], c => ({
  learn: `<ul><li>Why accruals are reversed.</li><li>The reversal fields on a journal: period, date, method, status.</li><li>Manual reversal of journals and batches.</li><li>Journal reversal criteria sets and AutoReverse.</li><li>Keeping secondary ledgers in step.</li></ul>`,
  concept: `
    <p><b>The accounting idea.</b> At month end you accrue an expense you haven't been billed for. Next month the real invoice arrives and is booked by Payables. To avoid counting it twice, you reverse the accrual on day one of the next month.</p>
    <p>Fusion can reverse manually or automatically by process, for accruals, estimates, errors, temporary adjustments and reclassifications${c('rev')}. A journal can be reversed only once${c('postov')}, and reversal journals can't themselves be reversed${c('revwhen')}.</p>`,
  process: `
    <h3>Reversal tab on the journal${c('rev')}</h3>
    <table><tr><th>Field</th><th>Meaning</th></tr>
      <tr><td>Reversal Period</td><td>Period of the reversal journal. Required.</td></tr>
      <tr><td>Reversal Date</td><td>Only for average daily balance ledgers; otherwise default logic sets the date.</td></tr>
      <tr><td>Reversal Method</td><td><b>Switch Debit or Credit</b> (default: amount moves to the other column) or <b>Change Sign</b> (same column, opposite sign). Required.</td></tr>
      <tr><td>Reversal Status</td><td>View only, e.g. Not reversed, Reversed.</td></tr></table>
    <p>You can set period and method any time, even after posting${c('rev')}.</p>
    <h3>Manual reversal</h3>
    <p>Edit Journal: Batch Actions › Reverse, or Journal Actions › Reverse. Manage Journals: select rows and click Reverse Batch or Reverse Journal. Each reversal journal gets its own batch named starting <b>Reverses</b>${c('rev')}. Values typed in the Reverse Journal Batch window override journal-level settings; leave them blank to use each journal's own settings${c('rev')}.</p>
    <h3>Automatic reversal</h3>
    <ol><li><b>Manage Journal Reversal Criteria Sets</b>: per category set Reversal Period (No Default, Same Period, Next Period, Next Nonadjusting Period…), Reversal Date (average balance ledgers), Reversal Method, and Automatic Reversal Option (None, Reverse Automatically, Reverse and Post Automatically)${c('rev')}.</li>
      <li>Assign the set to the ledger in Specify Ledger Options. New journals in that category get the defaults${c('rev')}.</li>
      <li>Run <b>Run AutoReverse</b> (AutoReverse Journals process), schedule it, or enable <b>Run AutoReverse After Open Period</b>${c('rev')}.</li></ol>`,
  accounting: `
    <p>Vision India, Dec-26 accrual and its Jan-27 reversal (Switch Debit or Credit):</p>
    <table><tr><th>Period</th><th>Account</th><th class="num">Dr ₹</th><th class="num">Cr ₹</th></tr>
      <tr><td>Dec-26</td><td>62100 Rent</td><td class="num">5,00,000</td><td></td></tr><tr><td>Dec-26</td><td>24100 Accrued liabilities</td><td></td><td class="num">5,00,000</td></tr>
      <tr><td>Jan-27</td><td>24100 Accrued liabilities</td><td class="num">5,00,000</td><td></td></tr><tr><td>Jan-27</td><td>62100 Rent</td><td></td><td class="num">5,00,000</td></tr></table>
    <p>When the landlord's invoice posts in January, Rent for January shows only January's cost.</p>`,
  config: `
    <table><tr><th>Setting</th><th>Where</th><th>Values</th><th>Downstream impact</th></tr>
      <tr><td>Journal reversal criteria set${c('rev')}</td><td>Manage Journal Reversal Criteria Sets; assigned in Specify Ledger Options</td><td>Per category: period, date, method, automatic option</td><td>Defaults on new journals (page and spreadsheet); drives AutoReverse</td></tr>
      <tr><td>Run AutoReverse After Open Period${c('rev')}</td><td>Specify Ledger Options</td><td>On/Off</td><td>Submits AutoReverse with period All when a period opens. Don't use if you reverse on the last day of the month</td></tr>
      <tr><td>Synchronize Reversals Between Primary and Secondary Ledgers${c('rev')}</td><td>Specify Ledger Options (primary)</td><td>On/Off; recommended On</td><td>Reversing in the primary reverses the replicated journal in the secondary</td></tr>
      <tr><td>Post Journals Automatically from Source Ledger${c('rev')}</td><td>Complete Primary to Secondary Ledger Mapping</td><td>On/Off per secondary</td><td>Auto-posts secondary journals when the primary posts</td></tr></table>`,
  flow: [['Accrue', 'Category Accrual, reversal next period'], ['Post', 'Dec-26'], ['Open Jan-27', 'AutoReverse runs (if set)'], ['Reversal batch', 'Named "Reverses …"'], ['Post', 'Manually, AutoPost, or Reverse and Post']],
  example: `<p>Vision India sets category <b>Accrual</b> in its criteria set to Next Period, Switch Debit or Credit, <b>Reverse and Post Automatically</b>, and turns on Run AutoReverse After Open Period. When Jan-27 opens, every posted Dec-26 accrual reverses and posts. Journal approval is on, but journals posted by this process bypass approval${c('rev')}.</p>`,
  usecases: `<ul><li>Month-end accruals reversed on day one${c('rev')}.</li><li>Undoing an error in full before re-entering it${c('rev')}.</li><li>Temporary reclassifications for a reporting date${c('rev')}.</li><li>Reversing encumbrance journals manually (not automatically)${c('revwhen')}.</li></ul>`,
  gotchas: `<ul>
    <li>Reversible only if: posted and not yet reversed, Actual (or Encumbrance for manual only), reversal period Open or Future Enterable, not itself a reversal, source not frozen (with exceptions for automatic), and both primary and secondary journals posted${c('revwhen')}.</li>
    <li>Check the <b>Reversible Detail</b> column on Manage Journals to see why a journal can't be reversed${c('revwhen')}.</li>
    <li>AutoReverse's own AutoPost posts only the reversals it created${c('rev')}.</li>
    <li>With Reverse Automatically, the reversals are treated as auto-approved for posting${c('rev')}.</li>
    <li>Replicated reporting currency journals reverse with their source journal${c('revwhen')}.</li></ul>`,
  reports: `<ul><li><b>AutoReverse Execution report</b>: batches reversed and, for Reverse and Post, the reversal batch${c('rev')}.</li></ul>`,
  security: `<ul><li>Same privileges as journal entry and posting.</li></ul>`,
  takeaways: `<ul><li>Reversal fields: period, date (ADB only), method, status.</li><li>Criteria sets by category + AutoReverse automate accrual reversals.</li><li>One reversal per journal; reversals can't be reversed.</li><li>Turn on reversal synchronization when you have secondary ledgers.</li></ul>`,
}));

FFA.topics['gl-1b-11'] = topic(['over', 'edit', 'postov', 'copy', 'chcur', 'freeze', 'incomp'], c => ({
  learn: `<ul><li>What you can change, and when.</li><li>Editing approved journals.</li><li>Why imported journals may be frozen.</li><li>Deleting unposted journals and copying posted ones.</li></ul>`,
  concept: `<p><b>The rule.</b> Before posting, a journal is a draft and can be edited. After posting, it's history: you can't change or delete it, only copy or reverse it${c('over')}${c('postov')}.</p>`,
  process: `
    <table><tr><th>Journal state</th><th>Edit?</th><th>Delete?</th><th>Copy?</th></tr>
      <tr><td>Incomplete or other unposted status${c('incomp')}</td><td>Yes${c('over')}</td><td>Yes, Batch Actions › Delete. ✓ Checked in a test instance (Dec 2026)</td><td>Yes</td></tr>
      <tr><td>Approved, not posted</td><td>Yes, but approval status returns to Required and you resubmit${c('edit')}</td><td>⚠ Unverified — field knowledge</td><td>Yes</td></tr>
      <tr><td>Imported from a frozen source</td><td>No (Yes) or only in the import correction spreadsheet (Partial)${c('freeze')}</td><td>—</td><td>—</td></tr>
      <tr><td>Posted</td><td>No, not even descriptive information${c('postov')}</td><td>No${c('postov')}</td><td>Yes${c('postov')}</td></tr></table>
    <h3>Copy</h3><p>Batch Actions › <b>Copy</b> copies the whole batch; adjust name, period and date; the copy is unposted with source AutoCopy${c('copy')}.</p>
    <h3>Change currency</h3><p>Only on an unposted journal; amounts are recalculated${c('chcur')}.</p>`,
  flow: [['Unposted', 'Edit freely (approval resets)'], ['Frozen source?', 'Fix at the source'], ['Posted', 'Locked'], ['Correct', 'Reverse, copy or new journal']],
  example: `<p>Vision Gulf finds a posted journal booked to the wrong period. The accountant reverses it (1B.10), copies the original batch, changes the period and posts the copy. Payables journals can't be edited at all because the Payables source is frozen, which keeps GL and the subledger in agreement${c('freeze')}.</p>`,
  usecases: `<ul><li>Fixing a draft before approval.</li><li>Reusing last month's adjustment by copy${c('copy')}.</li><li>Protecting subledger journals with Freeze Journals${c('freeze')}.</li></ul>`,
  gotchas: `<ul><li>Editing after approval restarts approval${c('edit')}.</li><li>Posted journals can't be deleted${c('postov')}.</li><li>Copies have source AutoCopy, which your approval and reversal rules may treat differently${c('copy')}.</li></ul>`,
  security: `<ul><li>Freeze Journals is set per journal source by whoever maintains sources${c('freeze')}.</li></ul>`,
  takeaways: `<ul><li>Unposted: edit. Posted: copy or reverse.</li><li>Approved + edited = back to approval.</li><li>Frozen sources protect subledger integrity.</li></ul>`,
}));

FFA.topics['gl-1b-12'] = topic(['seccal'], c => ({
  learn: `<ul><li>When primary-ledger journals are copied to a secondary ledger.</li><li>Which period the copy lands in when calendars differ.</li><li>Why adjusting periods need extra care.</li></ul>`,
  concept: `<p>A [[Secondary ledger|secondary ledger]] with data conversion level <b>Journal</b> receives copies of primary ledger journals when they post${c('seccal')}. If the two ledgers use different calendars, the copy goes to the <b>standard period</b> with the same accounting date, never to an [[Adjusting period|adjusting period]]${c('seccal')}.</p>`,
  process: `<ol><li>Post the journal in the primary ledger.</li><li>Posting copies it to the secondary's standard period that contains the accounting date${c('seccal')}.</li><li>If it must sit in an adjusting period in the secondary, change the period on the secondary journal manually${c('seccal')}.</li></ol>`,
  example: `
    <p>Oracle's example${c('seccal')}: primary periods NOV-20, ADJ-NOV-20, DEC-20, ADJ-DEC-20; secondary has ADJ1-DEC-20 and ADJ2-DEC-20.</p>
    <table><tr><th>Accounting date</th><th>Primary period</th><th>Secondary result</th></tr>
      <tr><td>11/10/20</td><td>NOV-20</td><td>NOV-20</td></tr>
      <tr><td>11/30/20</td><td>ADJ-NOV-20</td><td>NOV-20 (standard period, not the adjusting one)</td></tr>
      <tr><td>12/31/20</td><td>DEC-20</td><td>Posting fails if only the secondary's adjusting periods are open, because DEC-20 isn't open</td></tr></table>
    <p>For the Vision group: if Vision India kept an IFRS secondary on a January–December calendar, a 31-Mar-27 year-end adjustment in India's adjusting period would land in the secondary's standard March period.</p>`,
  flow: [['Post in primary', 'Journal conversion level'], ['Copy', 'Same accounting date'], ['Standard period', 'Never an adjusting period'], ['Need adjusting?', 'Change period manually']],
  usecases: `<ul><li>Local GAAP primary with an IFRS or group-calendar secondary.</li></ul>`,
  gotchas: `<ul><li>Keep the secondary's standard period open while you post adjustments in the primary, or posting fails${c('seccal')}.</li></ul>`,
  takeaways: `<ul><li>Copies go to the standard period by accounting date.</li><li>Adjusting-period placement in the secondary is manual.</li></ul>`,
}));

FFA.topics['gl-1b-13'] = topic(['recov', 'rectypes', 'reccreate', 'recsched'], c => ({
  learn: `<ul><li>The three kinds of recurring journals: skeleton, standard, formula.</li><li>Oracle's recommended way to build each.</li><li>Scheduling formula journals every period.</li></ul>`,
  concept: `
    <p><b>The idea.</b> Many entries repeat every period: accruals, depreciation, allocations${c('recov')}. Recurring journals save typing and errors.</p>
    <table><tr><th>Type</th><th>Accounts</th><th>Amounts</th><th>Build with${c('rectypes')}</th></tr>
      <tr><td><b>Skeleton</b></td><td>Same each period</td><td>Entered each time</td><td>Spreadsheet template or Copy</td></tr>
      <tr><td><b>Standard</b></td><td>Same</td><td>Same</td><td>Spreadsheet template, uploaded with posting each period</td></tr>
      <tr><td><b>Formula</b></td><td>Same</td><td>Calculated from balances</td><td>Calculation Manager formula rules</td></tr></table>
    <p>Formulas can use fixed amounts and balances (actual, statistical, PTD or YTD), from the current period, prior period or same period last year, for ledger, entered or statistical currencies${c('recov')}.</p>`,
  process: `
    <h3>Formula recurring journal (Oracle's bad debt example)${c('reccreate')}</h3>
    <ol><li>Journals › <b>Create Allocation Rules</b> › Calculation Manager opens on your cube.</li>
      <li>New rule; drag a <b>Point of View</b> with fixed members and a variable for Accounting Period.</li>
      <li>Add a <b>Formula</b> component: offset = allowance account; target = bad debt expense; source = receivables PTD period activity × 0.05.</li>
      <li>Optional <b>runtime prompt</b> variable (e.g. AccountingPeriod).</li>
      <li>Save, <b>Validate and Deploy</b>.</li>
      <li><b>Generate General Ledger Allocations</b>: calculates, writes to GL_INTERFACE, imports and (if Post Allocations is selected) posts.</li></ol>
    <h3>Schedule it${c('recsched')}</h3>
    <p>On Generate General Ledger Allocations, pick the rule, leave Accounting Period blank if using a runtime prompt, select Post Allocations, Advanced › Schedule › Using a schedule, Monthly. Schedules can increment by accounting period and are shared across ledgers.</p>`,
  accounting: `<p>Vision US's monthly bad debt provision at 5% of receivables activity of USD 100,000 (same numbers as Oracle's example${c('reccreate')}): Dr Bad debt expense 5,000 / Cr Allowance for bad debt 5,000.</p>`,
  flow: [['Repeats monthly?', 'Pick type'], ['Skeleton/Standard', 'Spreadsheet template'], ['Formula', 'Calculation Manager rule'], ['Generate', 'Import + post'], ['Schedule', 'Monthly by period']],
  example: `<p>Vision India keeps a <b>standard</b> template for fixed monthly software subscription accruals, a <b>skeleton</b> template for monthly headcount (STAT, reversed at start of next month because total headcount is entered each time${c('rectypes')}), and a <b>formula</b> rule for the bad debt provision.</p>`,
  usecases: `<ul><li>Fixed monthly accruals (standard)${c('rectypes')}.</li><li>Headcount or units (skeleton)${c('rectypes')}.</li><li>Provisions and allocations from balances (formula)${c('rectypes')}.</li></ul>`,
  gotchas: `<ul><li>Skeleton headcount: reverse each month if you enter totals, not if you enter changes${c('rectypes')}.</li><li>Creating formula rules needs a duty with the Create Allocation Rules task${c('reccreate')}.</li></ul>`,
  security: `<ul><li>Journals work area access plus Create Allocation Rules${c('reccreate')}.</li></ul>`,
  takeaways: `<ul><li>Skeleton = fixed accounts; standard = fixed accounts and amounts; formula = calculated.</li><li>Oracle recommends spreadsheets for skeleton and standard.</li><li>Formula journals run through Generate General Ledger Allocations and can be scheduled.</li></ul>`,
}));
})();
