// Section 1C (Running and correcting accounting), part 1: sla-1c-1, sla-1c-2.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const U = t => S('fausl', t);
const SRC = {
  ca: U('How You Submit Accounting Process'),
  car: U('Create Accounting Execution Report'),
  post: U('Post Subledger Transactions to the General Ledger'),
  oae: U('Online Accounting Engine'),
  seq: U('Overview of Sequencing of Accounting Entries'),
  diag: U('Diagnose Subledger Accounting Event Data'),
  err: U('Review and Correct Accounting Exceptions'),
  xfer: U('Resolve Issues with Transferring Journal Entries to General Ledger'),
};

FFA.topics['sla-1c-1'] = T(['ca', 'car', 'post', 'oae', 'seq', 'xfer'], c => ({
  learn: `<ul><li>Create Accounting parameters and what each controls.</li><li>Draft vs Final, transfer and post.</li><li>Online accounting and the Post Subledger Journal Entries process.</li></ul>`,
  usecases: `<ul><li>Vision India's payables team accounts all March invoices before close.</li><li>A Vision US accountant previews one invoice's journal in Draft before committing it.</li></ul>`,
  concept: `<p><b>Create Accounting</b> is a scheduled process that turns a batch of accounting events into subledger journals using the ledger's accounting method${c('ca')}.</p>
    <ul><li><b>Draft</b> journals can be reviewed but not transferred; <b>Final</b> journals can be transferred to GL${c('ca')}${c('xfer')}.</li>
    <li>It can also transfer to GL and, if you have the posting privilege, post there${c('ca')}.</li>
    <li>From a transaction page, <b>Account in Draft</b> or <b>Post to Ledger</b> uses the background online accounting engine${c('oae')}.</li>
    <li><b>Post Subledger Journal Entries</b> transfers (and can post) Final journals later${c('post')}.</li></ul>`,
  process: `<ol><li>Scheduled Processes > Create Accounting. Enter Subledger Application, Ledger, Process Category and End Date${c('ca')}.</li>
    <li>Choose Accounting Mode (Final by default) and Process Events: All, Errors, or Invalid Accounts${c('ca')}.</li>
    <li>Set Transfer to General Ledger and Post in General Ledger (both Yes by default)${c('ca')}.</li>
    <li>Optionally enter a Journal Batch name; otherwise journal import's default is used${c('ca')}.</li>
    <li>Review the Create Accounting Execution Report (Summary, Detail or none)${c('ca')}${c('car')}.</li></ol>`,
  accounting: `<p>Create Accounting builds the subledger journal; Transfer summarizes it into a GL journal; posting updates GL balances${c('post')}.</p>
    <p>An <b>accounting sequence</b> is given to a subledger journal when it's completed, by accounting date. A <b>reporting sequence</b> is given to subledger and GL journals when the period closes${c('seq')}.</p>`,
  config: `<table><tr><th>Parameter</th><th>Default</th><th>Effect</th></tr>
    <tr><td>End Date</td><td>System date</td><td>Only events dated on or before it${c('ca')}</td></tr>
    <tr><td>Accounting Mode</td><td>Final</td><td>Draft or Final${c('ca')}</td></tr>
    <tr><td>Process Events</td><td>All</td><td>All, Errors, Invalid Accounts (uses suspense)${c('ca')}</td></tr>
    <tr><td>Report Style</td><td>Summary</td><td>Summary, Detail, No report${c('ca')}</td></tr>
    <tr><td>Transfer to General Ledger</td><td>Yes</td><td>Submits transfer${c('ca')}</td></tr>
    <tr><td>Post in General Ledger</td><td>Yes</td><td>Needs GL_POST_JOURNAL_PRIV${c('ca')}</td></tr></table>`,
  flow: [['Event', 'Transaction saved'], ['Create Accounting', 'Draft or Final'], ['Transfer', 'Summarized to GL'], ['Post', 'GL balances'], ['Report', 'Execution report']],
  example: `<p>Vision India runs Create Accounting for Payables with End Date 31-Mar, Final, Transfer and Post set to Yes. An earlier run had left Final journals untransferred, and this run doesn't pick them up. So the accountant also runs Post Subledger Journal Entries${c('xfer')}.</p>`,
  gotchas: `<ul><li>Post in General Ledger isn't shown if you lack the posting privilege or Enable Posting from Subledger is off; you can still transfer${c('post')}.</li>
    <li>Transfer from Create Accounting moves only that run's journals${c('xfer')}.</li>
    <li>Manual subledger journals by different users go into separate GL batches, so they can follow different approvals${c('post')}.</li>
    <li>If the online engine errors, run Create Accounting in batch for more detail; cached period status can need the engine process ended${c('oae')}.</li></ul>`,
  reports: `<p>Create Accounting Execution Report; you can rerun it from an earlier request's identifier${c('car')}.</p>`,
  security: `<p>Posting needs GL_POST_JOURNAL_PRIV${c('ca')}. See 2A.1.</p>`,
  takeaways: `<ul><li>Draft to review, Final to transfer.</li><li>Use Errors or Invalid Accounts to reprocess.</li><li>Post Subledger Journal Entries picks up leftovers.</li></ul>`,
}));

FFA.topics['sla-1c-2'] = T(['err', 'diag', 'xfer', 'post'], c => ({
  learn: `<ul><li>Using Manage Accounting Errors.</li><li>The Accounting Event Diagnostic report.</li><li>Why Final journals don't reach GL and how to fix it.</li></ul>`,
  usecases: `<ul><li>Vision US has 40 invoices in error after month-end accounting.</li><li>Vision Gulf sees Final journals in SLA but nothing in GL.</li></ul>`,
  concept: `<p><b>Manage Accounting Errors</b> (General Ledger Journals work area) lists exceptions from Create Accounting, Create Multiperiod Accounting and Post Subledger Journal Entries, with a recommended action for each${c('err')}.</p>
    <p>The <b>diagnostic framework</b> stores the source values used to build a journal, so you can see why accounting came out as it did. Most errors come from unexpected source data or rules${c('diag')}.</p>
    <p>Journals created in error behave as drafts: visible but not transferable until corrected${c('xfer')}.</p>`,
  process: `<ol><li>Manage Accounting Errors: search by ledger and subledger, optionally by error category or Transaction Information (for example invoice number)${c('err')}.</li>
    <li>Take the recommended or alternate action; tick Action Taken to track progress${c('err')}.</li>
    <li>Actions: Create Accounting, Create Draft Accounting, or Create Accounting and Replace Invalid Account (uses the ledger's suspense account)${c('err')}.</li>
    <li>For root cause: set SLA: Diagnostic Enabled to Yes, rerun Create Accounting, run Accounting Event Diagnostic, fix, rerun, then Purge Accounting Event Diagnostic Data${c('diag')}.</li>
    <li>For untransferred Final journals, run Post Subledger Journal Entries and check the Journal Import output${c('xfer')}.</li></ol>`,
  accounting: `<p>Replace Invalid Account books the line to the ledger's suspense account; reclassify it later${c('err')}.</p>`,
  config: `<table><tr><th>Cause of no transfer</th><th>Fix</th></tr>
    <tr><td>Created in Draft</td><td>Rerun in Final${c('xfer')}</td></tr>
    <tr><td>Created in error</td><td>Correct the transaction or rules, then rerun${c('xfer')}</td></tr>
    <tr><td>Transfer to General Ledger not selected</td><td>Run Post Subledger Journal Entries${c('xfer')}</td></tr>
    <tr><td>Journal Import failed</td><td>Fix import errors; the whole transfer is rolled back unless the promotional lookup is on${c('xfer')}</td></tr></table>`,
  flow: [['Error', 'Create Accounting'], ['Manage Accounting Errors', 'Recommended action'], ['Diagnose', 'If cause unclear'], ['Correct', 'Data or rules'], ['Rerun', 'Final'], ['Transfer', 'Post Subledger Journal Entries']],
  example: `<p>Vision Gulf's Final journals sit in SLA. The run had Transfer to General Ledger set to No. The accountant runs Post Subledger Journal Entries, and the Journal Import child output shows no errors${c('xfer')}.</p>`,
  gotchas: `<ul><li>The errors page shows up to 1,000 records; export to Excel for all${c('err')}.</li>
    <li>Searching a primary ledger also shows errors for its secondary ledgers and reporting currencies${c('err')}.</li>
    <li>SLA: Diagnostic Enabled slows Create Accounting; turn it on only while investigating${c('diag')}.</li>
    <li>With the lookup XLA_PROMO_31776850_ON enabled, transfer skips Journal Import, moves valid entries and rolls back only the failed ones${c('post')}${c('xfer')}.</li></ul>`,
  reports: `<p>Accounting Event Diagnostic report; Journal Import child output; Post Subledger Journal Entries output${c('diag')}${c('xfer')}.</p>`,
  security: `<p>Recommended Actions links need the related privileges${c('err')}.</p>`,
  takeaways: `<ul><li>Start at Manage Accounting Errors.</li><li>Diagnose with the event diagnostic report.</li><li>Untransferred Final journals: Post Subledger Journal Entries.</li></ul>`,
}));
})();
