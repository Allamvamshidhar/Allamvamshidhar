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

// Journal import error codes. Message text paraphrases the Oracle table; fixes follow the documented correct-or-delete flow.
const CODES = { label: 'Using General Ledger 26D › Error Codes for Journal Import', url: D + 'error-codes-for-journal-import.html#s20051243' };
const IMPD = { label: 'Using General Ledger 26D › How Journal Import Data Is Processed', url: D + 'how-journal-import-data-is-processed.html#s20064369' };
const IMP = { label: 'Using General Ledger 26D › How Journals Are Imported', url: D + 'how-journals-are-imported.html#s20028345' };
const REDO = 'Correct the rows in the <b>Correct Import Errors</b> spreadsheet (search by Source and Group ID) and upload, or remove them with <b>Delete Import Data</b> using the Import Journals process ID. Then rerun Import Journals.';
const LOG = 'Open the Import Journals process on Scheduled Processes and read the log: each failing row shows its code.';
const imp = (code, title, cause, fix, prevention, topics = ['gl-1b-7']) => ({ id: 'import-' + code.toLowerCase(), title: code + ': ' + title, cause, fix: [LOG, ...fix, REDO], prevention, topics, sources: [CODES, IMPD, IMP] });
FFA.errors.gl.push(
  imp('EP01', 'date not in an open or future enterable period', 'The accounting date on the rows falls in a period that is not Open or Future Enterable for the ledger. Import needs one of those statuses.', ['Open the period, or set it to Future Enterable, or correct the accounting date.'], 'Set next period to Future Enterable before interfaces start sending it.', ['gl-1b-7', 'gl-1c-1']),
  imp('EP02', 'ledger has no open or future enterable period', 'No period in the ledger is Open or Future Enterable.', ['Open the right period for the ledger.'], 'Include period opening in the month-start checklist.', ['gl-1b-7', 'gl-1c-1']),
  imp('EU02', 'unbalanced and suspense posting not allowed', 'Debits and credits on the journal differ and the ledger does not allow suspense posting. (If suspense is allowed, you get warning WU01 and the journal is processed.)', ['Fix the source data so the journal balances, or enable suspense if policy allows.'], 'Validate that every journal in the file balances before loading.', ['gl-1b-7', 'gl-1b-9']),
  imp('EF01', 'account inactive for the accounting date', 'The account combination is not active on the accounting date.', ['Make the combination active for that date, or map the row to an active combination.'], 'Check open interfaces before end-dating account combinations.', ['gl-1b-7', 'gl-2c-7']),
  imp('EF02', 'detail posting not allowed for this account', 'The account combination is not enabled for detail posting.', ['Use a combination that allows detail posting, or change the combination setting if it was wrong.'], 'Keep source-system mappings pointing only to postable combinations.', ['gl-1b-7', 'gl-2c-7']),
  imp('EF04', 'account invalid (cross-validation or segment values)', 'The combination fails a cross-validation rule or uses invalid segment values. Import checks cross-validation only when it has to create a new combination.', ['Correct the segment values, or confirm with the owner whether the cross-validation rule should allow it.'], 'Test new mappings against cross-validation rules before go-live.', ['gl-1b-7', 'gl-2c-6']),
  imp('EC01', 'User rate type without a rate', 'Rows use conversion rate type User but give no conversion rate. User always needs a typed rate.', ['Add the conversion rate, or use a rate type that looks up daily rates.'], 'Make the source system send either a rate or a non-User rate type.', ['gl-1b-7', 'gl-1b-3']),
  imp('EC06', 'no conversion rate for currency, type and date', 'There is no daily rate for that currency, conversion rate type and conversion date.', ['Load or enter the missing daily rate, then rerun the import.'], 'Load daily rates before running interfaces each day.', ['gl-1b-7', 'gl-1b-3']),
  imp('EC11', 'invalid conversion rate type', 'The conversion rate type on the rows does not exist.', ['Use a valid rate type name.'], 'Keep interface mappings in step with the defined rate types.', ['gl-1b-7', 'gl-1b-3']),
  imp('EC12', 'entered and accounted amounts differ on a ledger-currency or STAT line', 'On a ledger-currency or statistical line the entered amount must equal the accounted amount.', ['Make the accounted amount equal the entered amount, or leave accounted blank so it is derived.'], 'Do not send different entered and accounted amounts for ledger-currency lines.', ['gl-1b-7']),
  imp('EM01', 'invalid journal category', 'The category on the rows is not a defined journal category.', ['Correct the category, or define it if it is genuinely new.'], 'Agree category names with interface owners.', ['gl-1b-7', 'gl-2f-1']),
  imp('EM07', 'statistical amount in the wrong column', 'For a STAT currency line, the statistical amount must be in the entered debit or credit column.', ['Move the amount to the entered debit or credit column.'], 'Build the STAT layout into the interface template.', ['gl-1b-7', 'gl-1b-4']),
  imp('EM17', 'sequencing always used but no assignment', 'Sequential numbering is set to Always Used and there is no sequence assignment for this ledger and journal category.', ['Create the missing sequence assignment, then rerun import.'], 'When adding a category, add its sequence assignment at the same time.', ['gl-1b-7']),
  imp('EM18', 'manual document sequence used with import', 'Journal import cannot use manual document sequences.', ['Assign an automatic sequence to the imported category.'], 'Use automatic sequences for categories that imports use.', ['gl-1b-7']),
  imp('EM29', 'no access to this ledger and account combination', 'The user running import has no data access to that ledger and account combination.', ['Run import as a user with the right data access set, or extend the data access set.'], 'Give the interface user a data access set that covers all ledgers and segment values it loads.', ['gl-1b-7', 'gl-2h-1']),
  imp('EM30', 'primary balancing segment value not valid for the ledger', 'The balancing segment value is not assigned to the ledger.', ['Correct the balancing segment value, or assign it to the ledger if it is missing.'], 'Assign new company values to ledgers and legal entities before they appear in interfaces.', ['gl-1b-7', 'gl-1a-4']),
  imp('EM34', 'legal entity identifier required', 'The ledger sequencing mode is set to legal entity, so the legal entity identifier must be supplied.', ['Populate the legal entity identifier on the rows.'], 'Add legal entity to the interface layout when legal-entity sequencing is enabled.', ['gl-1b-7']),
  imp('ER04', 'reversal date not in a valid period', 'The reversal date given on the rows is not in a valid period.', ['Correct the reversal date or period.'], 'Derive reversal dates from the calendar, not hard-coded values.', ['gl-1b-7', 'gl-1b-10']),
  { id: 'wb-sheet-not-uploaded', title: 'Create Journals workbook: nothing uploaded, one journal unbalanced',
    cause: 'If any journal on the worksheet is unbalanced, none of the journals on that worksheet upload. Lines with different clearing companies are validated as separate journals.',
    fix: ['Read the Status Viewer pane for the failing journal.', 'Balance it (check each clearing company group separately), then submit again.'],
    prevention: 'Use one worksheet per independent set of journals, so one mistake does not block the others.',
    topics: ['gl-1b-6'], sources: [{ label: 'Using General Ledger 26D › Examples of Balancing Validations in Journal Workbook Upload', url: D + 'examples-of-balancing-validations-in-journal-workbook-upload.html#s20048474' }] },
  { id: 'imp-edit-frozen', title: "Can't edit an imported journal",
    cause: 'The journal source has Freeze Journals set to Yes (no edits) or Partial - Allow Import Correction Only (edits only in the import correction spreadsheet).',
    fix: ['Correct the data in the source system and re-send it, or reverse the journal.', 'If the source is Partial, use the import correction spreadsheet where allowed.'],
    prevention: 'Freeze subledger sources on purpose so GL and subledger balances stay the same; tell users which sources are frozen.',
    topics: ['gl-1b-7', 'gl-2f-1'], sources: [{ label: 'Using General Ledger 26D › How can I prevent edits to journal entries created from journal import?', url: D + 'how-can-i-prevent-edits-to-journal-entries-created-from-journal.html#s20026786' }] },
);

const AP = (t, u) => ({ label: 'Using General Ledger 26D › ' + t, url: D + u });
FFA.errors.gl.push(
  { id: 'autopost-no-match', title: 'AutoPost Execution report: no batches matched the criteria',
    cause: 'Either journal import failed so there was nothing to post, or the criteria set does not select the waiting batches.',
    fix: ['Check whether Import Journals completed. If it failed, correct the import error first.', 'If batches are waiting, compare their ledger, source, category, period and balance type with the criteria set rows and revise the set.', 'Run AutoPost again with Generate or Run AutoPost, and check the AutoPost Execution report.'],
    prevention: 'Use All for category and period in subledger criteria sets, and schedule AutoPost after Import Journals.',
    topics: ['gl-1b-9'], sources: [AP('Examples of Manually Running the AutoPost Process', 'examples-of-manually-running-the-autopost-process.html#s20026791'), AP("Why didn't the AutoPost process post journal batches as expected?", 'why-didn-t-the-autopost-process-post-journal-batches-as-expected.html#s20027237')] },
  { id: 'reverse-not-eligible', title: 'Reverse action not available or journal not reversed',
    cause: 'The journal does not meet the reversal rules: not posted, already reversed, itself a reversal, reversal period not Open or Future Enterable, frozen subledger source, a replicated reporting currency journal, or the matching secondary ledger journal is not posted.',
    fix: ['On Manage Journals, read the Reversible Detail column for the reason.', 'Fix that condition (for example open the reversal period or post the secondary ledger journal), then reverse again.', 'For a replicated reporting currency journal, reverse the source journal instead.'],
    prevention: 'Open next period before running reversals; turn on reversal synchronization for secondary ledgers.',
    topics: ['gl-1b-10'], sources: [AP('When does a journal become reversible?', 'when-does-a-journal-become-reversible.html#s20068489')] },
  { id: 'autoreverse-skipped', title: 'AutoReverse did not reverse an accrual',
    cause: "The journal's category is not set to Reverse Automatically or Reverse and Post Automatically in the reversal criteria set assigned to the ledger, or the journal isn't reversible.",
    fix: ['Check the criteria set assigned in Specify Ledger Options and the category row.', 'Reverse this journal manually, or fix the category setting and rerun AutoReverse Journals.'],
    prevention: 'Review the reversal criteria set whenever you add a journal category.',
    topics: ['gl-1b-10'], sources: [AP('Journal Reversals', 'journal-reversals.html#s20067786')] },
  { id: 'approval-subledger-stuck', title: 'Subledger journals stuck in approval',
    cause: 'Journal approval was enabled for a subledger journal source. Oracle cautions that unapproved subledger journals can get stuck in approval.',
    fix: ['Approve or reject the waiting batches so they move on.', 'Turn approval off for subledger journal sources; approve those transactions in the subledgers.'],
    prevention: 'Enable approval only for GL-originated sources such as Manual, Spreadsheet and AutoCopy.',
    topics: ['gl-1b-8'], sources: [AP('Considerations for Defining Journal Approval Rules', 'considerations-for-defining-journal-approval-rules.html#s20030743')] },
  { id: 'approval-self-approve', title: 'Submitter can approve their own journal',
    cause: 'The approval list includes the submitter and Skip creator for Approval List is not selected.',
    fix: ['In the Worklist application configuration for the journal approval task, select Skip creator for Approval List.'],
    prevention: 'Include self-approval checks in approval rule testing before go-live.',
    topics: ['gl-1b-8'], sources: [AP('Considerations for Defining Journal Approval Rules', 'considerations-for-defining-journal-approval-rules.html#s20030743')] },
  { id: 'secondary-period-not-open', title: 'Posting fails: secondary ledger standard period not open',
    cause: 'The secondary ledger uses a different calendar. Journals copy to its standard period with the same accounting date, and that period is not open (only adjusting periods are).',
    fix: ['Open the standard period in the secondary ledger.', 'Post again. If the secondary journal must sit in an adjusting period, change its period manually.'],
    prevention: 'Keep standard periods open in secondary ledgers while year-end adjustments are posted in the primary.',
    topics: ['gl-1b-12'], sources: [AP('How Journals Are Copied from Primary to Secondary Ledgers When Accounting Calendars Are Different', 'how-journals-are-copied-from-primary-to-secondary-ledgers-when.html#s20079042')] },
);

FFA.errors.gl.push(
  { id: 'close-blocked-subledger', title: 'GL period won\'t close: open subledger periods or unprocessed transactions',
    cause: 'Prevent General Ledger Period Closure When Open Subledger Periods Exist is on, and a subledger period is open, or there are untransferred subledger transactions, pending GL interface rows or unposted journals.',
    fix: ['Read the close process log for the exceptions.', 'Close the listed subledger periods, transfer and post pending accounting, import or delete interface rows, post or delete unposted journals.', 'Close the period again. Exclude a subledger with lookup ORA_GL_INCLD_STRICT_PRD_CLOSE only if policy allows.'],
    prevention: 'Follow a close calendar: subledgers first, then GL.',
    topics: ['gl-1c-2'], sources: [FFA.S('faugl', 'How to Prevent a General Ledger Period from Closing When Open Subledger Periods Exist')] },
  { id: 'close-blocked-ic', title: 'GL period won\'t close: pending intercompany transactions',
    cause: 'Intercompany transactions are in Approved, Error, Received, Sent, Transferred to provider or receiver general ledger, or Transferred to Receivables status. This blocks the close whatever the ledger option.',
    fix: ['Find the pending intercompany transactions for the ledger and period.', 'Complete them (approve, transfer, account and post) or reject or withdraw them.', 'Close the period again.'],
    prevention: 'Set an intercompany cut-off before GL close.',
    topics: ['gl-1c-2', 'gl-1d-2'], sources: [FFA.S('faugl', 'How to Prevent a General Ledger Period from Closing When Open Subledger Periods Exist')] },
  { id: 'reval-missing-rate', title: 'Revaluation completed with warning: currency not revalued',
    cause: 'No rate exists for one or more currencies for the rate type and date used.',
    fix: ['Check the Revaluation Execution report for missing currencies.', 'Enter the missing daily rates.', 'Run revaluation again.'],
    prevention: 'Load all needed currency pairs before month-end revaluation.',
    topics: ['gl-1c-5', 'gl-1c-4'], sources: [FFA.S('faugl', 'Revaluation Process')] },
  { id: 'translation-no-rate', title: 'Translation ends in error: no rate for the period',
    cause: 'No period average or period end rate exists on any day of the period for the rate type.',
    fix: ['Enter the period-end (and period-average) rates for the period.', 'Run Translate General Ledger Account Balances again.'],
    prevention: 'Load translation rates before running translation.',
    topics: ['gl-1c-6'], sources: [FFA.S('faugl', 'How General Ledger Account Balances Are Translated')] },
  { id: 'translation-earlier-period', title: 'Can\'t translate a period before the first translated period',
    cause: 'The first period you translate becomes the initial translation period; earlier periods can\'t be translated afterwards. The first calendar period can never be translated.',
    fix: ['If earlier periods are needed, delete translated balances from the initial period, rebuild the balances cube (contact Oracle Support first), and translate from the earlier period.'],
    prevention: 'Choose the initial translation period carefully, and start the calendar before your first history period.',
    topics: ['gl-1c-6'], sources: [FFA.S('faugl', 'How General Ledger Account Balances Are Translated'), FFA.S('faugl', 'How Translated Balances Are Deleted')] },
  { id: 'translation-new-bsv', title: 'New company not translated',
    cause: 'A balancing segment value added after the last translation isn\'t translated automatically when the parameter is blank.',
    fix: ['Run translation once for the new balancing segment value to set its initial period.', 'Later runs for all values will include it.'],
    prevention: 'Add translation of new companies to the new-entity checklist.',
    topics: ['gl-1c-6'], sources: [FFA.S('faugl', 'How General Ledger Account Balances Are Translated')] },
);
})();
