// GL Q&A bank: same question shape as quizzes. tags drive the filter; use 'support', 'interview', 'easy-to-miss'.
(function () {
const D = 'https://docs.oracle.com/en/cloud/saas/financials/26d/faugl/';
FFA.qa.gl = [
  { id: 'qa-gl-001', type: 'scenario', level: 'intermediate', topic: 'gl-1b-9', tags: ['support'], scenario: 'A user says their batch shows an error after posting and asks where to look.',
    q: 'Where do you find the posting error for a specific journal?', options: ['Only in the scheduled process log', 'Show Errors on the journal page, or the Posting Execution report', 'The Journal Batch Summary Report', 'The Close Monitor'], answer: 1,
    explain: 'Use the Show Errors button on the journal pages or the Posting Execution report, which posting creates automatically.', source: { label: 'How can I correct errors that occur during the posting process? (26D)', url: D + 'how-can-i-correct-errors-that-occur-during-the-posting-process.html#s20029027' } },
  { id: 'qa-gl-002', type: 'mcq', level: 'basic', topic: 'gl-1b-1', tags: ['easy-to-miss', 'interview'], q: 'Which journal fields are optional?',
    options: ['Category and currency', 'Description and control total', 'Accounting date and source', 'Ledger and journal name'], answer: 1,
    explain: 'A journal requires ledger, journal name, accounting date, source, category and currency. Description and control total are optional.', source: { label: 'Journal Entry Components (26D)', url: D + 'journal-entry-components.html#s20026806' } },
  { id: 'qa-gl-003', type: 'mcq', level: 'intermediate', topic: 'gl-1b-1', tags: ['easy-to-miss'], q: 'How many journal lines can you export from the journal page to an Excel workbook?',
    options: ['100', '500', '5,000', 'No limit'], answer: 1,
    explain: '500 lines. For larger journals, run the General Ledger Journals Report for the batch.', source: { label: "What's the maximum number of journal lines that can be exported? (26D)", url: D + 'what-s-the-maximum-number-of-journal-lines-that-can-be-exported.html#s20035993' } },
  { id: 'qa-gl-004', type: 'mcq', level: 'intermediate', topic: 'gl-2f-1', tags: ['easy-to-miss'], q: 'A category is set to Exclude from Manual Journal Entry. What still works?',
    options: ['Nothing; the category is disabled', 'Journals imported from subledgers or third-party sources can still use it', 'Users can still pick it on Create Journal', 'It only hides it from reports'], answer: 1,
    explain: 'The category disappears from Create Journal and the journal spreadsheet, but imported journals can still use it and you can still view such journals. You may need to sign out and back in for the change to show.', source: { label: 'What happens when I set the option to exclude a category from manual journal entry? (26D)', url: D + 'what-happens-when-i-set-the-option-to-exclude-a-category-from.html#s20079611' } },
];
})();
