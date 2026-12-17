// Course glossary. Topics link with [[Term]]; matching ignores case and punctuation. Add every new Oracle term here on first use.
(function () {
const G = 'https://docs.oracle.com/en/cloud/saas/financials/26d/faugl/', I = 'https://docs.oracle.com/en/cloud/saas/financials/26d/faigl/';
const COMP = { label: 'Journal Entry Components (26D)', url: G + 'journal-entry-components.html#s20026806' };
FFA.glossary.push(
  { term: 'Journal batch', def: 'A group of journals posted together. It fixes one accounting period for all its journals and needs a name, source and period.', source: COMP },
  { term: 'Journal source', def: 'Where a journal came from, such as Manual, Spreadsheet or a subledger like Payables. Required on every batch and journal.', source: COMP },
  { term: 'Journal category', def: 'What kind of entry a journal is, such as Accrual or Adjustment. Required on every journal; used in approval, reversal and reporting rules.', source: COMP },
  { term: 'Accounting period', def: 'A slice of the accounting calendar, such as Dec-26, that journals are recorded in. Its status controls whether you can enter or post.', source: COMP },
  { term: 'Ledger', def: 'The book that holds a company\'s balances. Fusion builds a primary ledger from a chart of accounts, a calendar and a currency, plus a subledger accounting method. (Practitioners call these the 4 C\'s; that nickname is not Oracle\'s.)', source: { label: 'How Charts of Accounts, Ledgers, Legal Entities, and Business Units Are Created Using Spreadsheets (26D)', url: 'https://docs.oracle.com/en/cloud/saas/financials/26d/faigl/how-charts-of-accounts-ledgers-legal-entities-and-business-units.html#s20035557' } },
  { term: 'Control total', def: 'An optional total you type on a journal to check the lines you enter add up to what you expected.', source: COMP },
  { term: 'Statistical journal', def: 'A journal that records non-money amounts, such as headcount or floor space. It does not have to balance.', source: { label: 'Example of Statistical Journal Entry (26D)', url: G + 'example-of-statistical-journal-entry.html#s20026808' } },
  { term: 'Future enterable', def: 'A period status that lets you enter journals ahead of time but not post them until the period is opened.', source: COMP },
  { term: 'Data access set', def: 'Controls which ledgers, or which balancing or management segment values in a ledger, a user can read or write.', source: COMP },
  { term: 'Accounting calendar', def: 'The set of periods a ledger uses, for example 12 monthly periods from April to March.', source: { label: 'Accounting Calendar Options (26D)', url: I + 'accounting-calendar-options.html#s20030088' } },
  { term: 'Chart of accounts', def: 'The structure of account strings (segments such as Company, Cost centre and Account) that every journal line uses.', source: { label: 'Chart of Accounts (26D)', url: I + 'chart-of-accounts.html#s20027886' } },
);
})();
