// GL Errors and solutions. Each entry: symptom → cause → fix → prevention, linked to topic ids, citing Oracle docs.
// tag: 'field' = practitioner knowledge not confirmed in Oracle docs; 'community' = from a Customer Connect post. Omit when the doc confirms it.
(function () {
const D = 'https://docs.oracle.com/en/cloud/saas/financials/26d/faugl/';
const WHY = { label: "Using General Ledger 26D › Why didn't my journal batch post?", url: D + 'why-didn-t-my-journal-batch-post.html#s20026794' };
const FIX = { label: 'Using General Ledger 26D › How can I correct errors that occur during the posting process?', url: D + 'how-can-i-correct-errors-that-occur-during-the-posting-process.html#s20029027' };
const SUS = { label: 'Using General Ledger 26D › What happens if I use suspense posting…?', url: D + 'what-happens-if-i-use-suspense-posting-or-other-options-to-post.html#s20029025' };
const STAT = { label: 'Using General Ledger 26D › Statuses for Unposted Journal Batches', url: D + 'statuses-for-unposted-journal-batches.html#s20034182' };
const FIND = 'Find the exact error: open the journal and click <b>Show Errors</b>, or read the <b>Posting Execution report</b> that posting creates automatically. Unposted journals with errors also show on the <b>Requiring Attention</b> tab of the Journals work area and the General Accounting Dashboard.';

FFA.errors.gl = [
  { id: 'post-period-not-open', title: 'Journal batch did not post: period not open',
    cause: 'The accounting period is not open for the ledger, or for one of its secondary ledgers or reporting currencies. Journals post only in open periods.',
    fix: [FIND, 'Open the period for the ledger and for every secondary ledger and reporting currency that receives this journal.', 'Post the batch again.'],
    prevention: 'Open periods for the primary ledger and all its secondary ledgers and reporting currencies together as part of the month-start checklist.',
    topics: ['gl-1b-9', 'gl-1b-1', 'gl-1c-2'], sources: [WHY, FIX] },
  { id: 'post-account-disabled', title: 'Journal batch did not post: account disabled or not valid on the accounting date',
    cause: 'An account combination on a line is disabled, or not valid as of the journal accounting date (for example its end date is earlier).',
    fix: [FIND, 'Enable the account combination or make it valid for the accounting date, or change the line to a valid combination.', 'Post the batch again.'],
    prevention: 'Before disabling or end-dating account combinations, check for unposted journals that use them.',
    topics: ['gl-1b-9', 'gl-2c-7'], sources: [WHY, FIX] },
  { id: 'autopost-future-period', title: 'AutoPost did not post imported journals in a future enterable period',
    cause: 'The journal was imported into a future enterable period. AutoPost tries to post it, but posting needs an open period.',
    fix: [FIND, 'Open the period when it is time to post it, then run AutoPost again or post the batch manually.'],
    prevention: 'Point AutoPost criteria at open periods only, or expect these journals to wait until their period opens.',
    topics: ['gl-1b-9', 'gl-1b-7', 'gl-1c-1'], sources: [WHY, FIX] },
  { id: 'post-unbalanced-suspense', title: 'Journal batch did not post: journal unbalanced and suspense not set up',
    cause: 'The journal is unbalanced and suspense posting is turned off or not set up correctly.',
    fix: [FIND, 'Correct the lines so debits equal credits, or enable suspense posting with a valid suspense account if your policy allows it.', 'Post again.'],
    prevention: 'Decide at ledger setup whether suspense posting is allowed. If it is, review the suspense account every period and clear it.',
    topics: ['gl-1b-9', 'gl-2e-2'], sources: [WHY, FIX, SUS] },
  { id: 'post-unbalanced-bsv', title: 'Journal batch did not post: unbalanced by balancing segment value',
    cause: 'Debits equal credits in total, but not for each balancing segment value (company), and intercompany balancing is turned off or not set up correctly.',
    fix: [FIND, 'Set up intercompany balancing rules so the missing intercompany lines can be generated, or add the intercompany lines yourself.', 'Post again.'],
    prevention: 'Set up intercompany balancing rules before go-live for every pair of balancing segment values that trade with each other.',
    topics: ['gl-1b-9', 'gl-2g-3', 'gl-1d-1'], sources: [WHY, FIX] },
  { id: 'autopost-incomplete', title: 'AutoPost skipped a journal I saved',
    cause: 'The batch is still Incomplete (saved but not completed). Incomplete batches are not selected by AutoPost.',
    fix: ['Open the journal and click Complete (or Post).', 'Run AutoPost again or let the next scheduled run pick it up.'],
    prevention: 'Complete journals once they are ready. Keep Incomplete only for journals you deliberately want held back.',
    topics: ['gl-1b-1', 'gl-1b-9'], sources: [STAT] },
];
})();
