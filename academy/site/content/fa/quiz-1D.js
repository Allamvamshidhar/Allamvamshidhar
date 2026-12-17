// Section quiz for FA 1D.
(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, type: scenario ? 'scenario' : 'mcq', level, topic, scenario, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src });
FFA.quizzes['fa/1D'] = [
  Q('q-fa-1d-001', 'fa-1d-1', 'basic', 'You run Calculate Depreciation with close and every asset succeeds. What happens?', ['Nothing else', 'The period closes and the next opens', 'Accounting is posted to GL', 'The period stays open'], 1, 'A closed period can\'t be reopened.', 'faalm', 'How Depreciation Is Calculated'),
  Q('q-fa-1d-002', 'fa-1d-1', 'intermediate', 'With Divide Depreciation = Evenly, how is yearly depreciation split?', ['By days in each period', 'Equally across the depreciation periods', 'All in the first period', 'By units'], 1, 'By days uses days held in each period.', 'faalm', 'How Depreciation Is Calculated'),
  Q('q-fa-1d-003', 'fa-1d-1', 'intermediate', 'An asset has a 1-month life and the book divides Evenly. When is it fully depreciated?', ['Next month', 'In the period of addition', 'At year end', 'Never'], 1, 'By days can spill into the next month.', 'faalm', 'How is an asset with a 1 month life depreciated?'),
  Q('q-fa-1d-004', 'fa-1d-1', 'advanced', 'How do calculated and table methods compute yearly depreciation?', ['Rate × cost or NBV at the start of the fiscal year', 'Rate × cost × fraction of year held', 'Cost ÷ life in days', 'Production ÷ capacity'], 0, 'Flat-rate multiplies by the fraction of the year held.', 'faalm', 'How Depreciation Is Calculated'),
  Q('q-fa-1d-005', 'fa-1d-2', 'intermediate', 'What causes deferred depreciation?', ['Different methods in corporate and tax books', 'Suspended depreciation', 'Unplanned depreciation', 'Retirements'], 0, 'The difference disappears at full reserve.', 'faalm', 'Deferred Depreciation'),
  Q('q-fa-1d-006', 'fa-1d-2', 'advanced', 'Which is true of Deferred Create Journal Entries?', ['It can be rerun freely', 'It can\'t be rolled back or run multiple times', 'It needs a closed GL period', 'It ignores tax books'], 1, 'The GL period must be open.', 'faalm', 'Deferred Depreciation'),
  Q('q-fa-1d-007', 'fa-1d-2', 'intermediate', 'You retire a parent computer. What happens to its monitor subcomponent?', ['Retired automatically', 'Nothing automatically', 'Moved to another parent', 'Deleted'], 1, 'Parent transactions don\'t flow to subcomponents.', 'faalm', "What's a subcomponent asset?"),
  Q('q-fa-1d-008', 'fa-1d-2', 'advanced', 'What must be enabled before overriding depreciation?', ['Nothing', 'ORA_FA_ALLOW_OVERRIDE lookup and Allow depreciation override on the book', 'Approvals', 'Group assets'], 1, 'Then use the Manage Depreciation Override spreadsheet.', 'faalm', 'How You Override Depreciation'),
  Q('q-fa-1d-009', 'fa-1d-2', 'advanced', 'Overriding by Adjustment requires the periods to be:', ['Open', 'Closed', 'Future', 'Adjusting'], 1, 'Override by Depreciation uses open periods.', 'faalm', 'Override Depreciation Using an Adjustment'),
  Q('q-fa-1d-010', 'fa-1d-3', 'basic', 'Does what-if depreciation analysis change asset data?', ['Yes', 'No', 'Only life', 'Only in tax books'], 1, 'Analysis only; each run has its own report.', 'faalm', 'What-if Depreciation Analysis'),
];
})();
