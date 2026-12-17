// Section quiz for 2B Rapid implementation.
(function () {
const S = FFA.S;
const Q = (id, level, q, options, answer, explain, src, scenario) => ({ id, type: scenario ? 'scenario' : 'mcq', level, topic: 'gl-2b-1', scenario, q, options, answer, explain, source: S('faigl', src) });
const H = 'How Charts of Accounts, Ledgers, Legal Entities, and Business Units Are Created Using Spreadsheets';
FFA.quizzes['gl/2B'] = [
  Q('q-2b-001', 'basic', 'Legal entities on the sheet are in India, US and UAE. How many primary ledgers are created?', ['One', 'Three, one per country', 'Six', 'None'], 1, 'One primary ledger per unique country; the country code is appended.', H),
  Q('q-2b-002', 'intermediate', 'Which two segment labels are required?', ['Cost Center and Intercompany', 'Primary Balancing Segment and Natural Account', 'Natural Account and Intercompany', 'Second Balancing and Cost Center'], 1, 'Primary Balancing Segment and Natural Account must be assigned.', H),
  Q('q-2b-003', 'intermediate', 'Which file do you upload first?', ['FinancialsCommonEntities.xml', 'ChartOfAccounts.xml', 'Either', 'A zip of both'], 1, 'Upload the chart of accounts file first, then the ledger, LE and BU file.', H),
  Q('q-2b-004', 'advanced', 'You plan to translate from Mar-27 with a January calendar. Which fiscal year start?', ['1-Jan-2027', '1-Jan-2026', '1-Mar-2027', 'Any'], 1, 'Translation can\'t run in the first period; start a full year before.', H, 'Vision US wants translation from Mar-27.'),
  Q('q-2b-005', 'intermediate', 'Which natural account types must you tag for sample reports?', ['Retained Earnings and Cash', 'Top Revenues Parent and Top Operating Expenses', 'AR and AP', 'Intercompany types'], 1, 'Revenue - Top Revenues Parent Account and Expense - Top Operating Expenses must be assigned.', H),
  Q('q-2b-006', 'basic', 'What type of calendar does rapid implementation create?', ['4-4-5', 'Monthly only', 'Weekly', 'Any'], 1, 'Accounting calendars of monthly type only.', 'Overview of Enterprise Structures Rapid Implementation'),
];
})();
