// Section quiz for 1B. Key: '<module>/<section id>'. Question ids must be unique across the whole course.
(function () {
const D = 'https://docs.oracle.com/en/cloud/saas/financials/26d/faugl/';
const COMP = { label: 'Journal Entry Components (26D)', url: D + 'journal-entry-components.html#s20026806' };
const OVER = { label: 'Overview of Journal Entry and Actions (26D)', url: D + 'overview-of-journal-entry-and-actions.html#s20026789' };
const BAT = { label: 'Single or Multiple Journal Batches (26D)', url: D + 'single-or-multiple-journal-batches.html#s20026807' };
const STAT = { label: 'Statuses for Unposted Journal Batches (26D)', url: D + 'statuses-for-unposted-journal-batches.html#s20034182' };
const EDIT = { label: "Can I edit a journal that's approved and not yet posted? (26D)", url: D + 'can-i-edit-a-journal-that-s-approved-and-not-yet-posted.html#s20073807' };
FFA.quizzes['gl/1B'] = [
  { id: 'q-1b-001', type: 'mcq', level: 'basic', topic: 'gl-1b-1', q: 'Which three components make up every journal entry in Fusion General Ledger?',
    options: ['Ledger, period and account', 'Batch, journal and lines', 'Header, distribution and schedule', 'Source, category and currency'], answer: 1,
    explain: 'Journal entries consist of a batch, journals and lines.', source: COMP },
  { id: 'q-1b-002', type: 'scenario', level: 'basic', topic: 'gl-1b-1', scenario: 'A batch holds two journals. You post only the first one.',
    q: 'What happens to the second journal?', options: ['It stays unposted', 'It posts too, because posting is done at batch level', 'It is deleted', 'It moves to a new batch'], answer: 1,
    explain: 'When you post one journal entry, the entire batch posts. Posting is always done at the batch level.', source: BAT },
  { id: 'q-1b-003', type: 'mcq', level: 'basic', topic: 'gl-1b-1', q: 'In which period status can you create a journal batch but not post it?',
    options: ['Open', 'Future Enterable', 'Closed', 'Never Opened'], answer: 1,
    explain: 'You can create a batch in an open or future enterable period, but you must post in an open period.', source: COMP },
  { id: 'q-1b-004', type: 'scenario', level: 'intermediate', topic: 'gl-1b-1', scenario: 'Vision India (April–March calendar) and Vision US (January–December calendar) share a chart of accounts.',
    q: 'Can one journal batch contain a journal for each ledger?', options: ['Yes, batches can hold any ledgers', 'Yes, if both are primary ledgers', 'No, all ledgers in a batch must share the same calendar and chart of accounts', 'No, a batch can only ever hold one journal'], answer: 2,
    explain: 'A batch can hold journals for different ledgers only when all of them share the same accounting calendar and chart of accounts.', source: COMP },
  { id: 'q-1b-005', type: 'mcq', level: 'basic', topic: 'gl-1b-1', q: 'Which kind of journal does not need total debits to equal total credits?',
    options: ['Reversal journal', 'Foreign currency journal', 'Statistical journal', 'Recurring journal'], answer: 2,
    explain: 'Total debits must equal total credits for all journal entries except statistical journal entries.', source: COMP },
  { id: 'q-1b-006', type: 'scenario', level: 'intermediate', topic: 'gl-1b-1', scenario: 'A journal was approved yesterday but not yet posted. You notice a wrong amount and edit it.',
    q: 'What happens to its approval?', options: ['Nothing; it stays approved', 'It returns to an unapproved state and must be resubmitted', 'It is posted automatically', 'Editing is blocked once approved'], answer: 1,
    explain: 'You can edit an approved, unposted journal, but it returns to an unapproved state (approval status Required) and you resubmit it for approval.', source: EDIT },
  { id: 'q-1b-007', type: 'mcq', level: 'basic', topic: 'gl-1b-1', q: 'How do you correct a journal that is already posted?',
    options: ['Edit the posted lines', 'Unpost it first', 'Reverse it and re-enter it, or enter a correcting journal', 'Delete the batch'], answer: 2,
    explain: "You can't change a posted journal. Reverse it and enter it again, or enter a new journal to correct the amounts.", source: OVER },
  { id: 'q-1b-008', type: 'scenario', level: 'basic', topic: 'gl-1b-1', scenario: 'You saved a journal but are waiting for the final electricity bill. AutoPost runs every hour.',
    q: 'How do you stop AutoPost from posting it?', options: ['Leave it Incomplete', 'Mark it Complete', 'Request approval', 'Close the period'], answer: 0,
    explain: 'The Incomplete status prevents the batch from being selected for posting by AutoPost.', source: STAT },
];
})();
