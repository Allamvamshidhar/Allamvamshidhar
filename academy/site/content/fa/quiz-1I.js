// Section quiz for FA 1I.
(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, type: scenario ? 'scenario' : 'mcq', level, topic, scenario, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src });
FFA.quizzes['fa/1I'] = [
  Q('q-fa-1i-001', 'fa-1i-1', 'basic', 'Where is accumulated depreciation tracked for group assets?', ['Per member', 'Only for the group', 'In GL only', 'Not tracked'], 1, 'Cost is tracked per member and summed.', 'faalm', 'Guidelines for Creating Group and Member Assets'),
  Q('q-fa-1i-002', 'fa-1i-1', 'intermediate', 'How are member transactions such as additions and adjustments treated?', ['Expensed', 'Amortized adjustments', 'Ignored', 'As retirements'], 1, 'Expensed adjustments aren\'t allowed for groups.', 'faalm', 'Guidelines for Creating Group and Member Assets'),
  Q('q-fa-1i-003', 'fa-1i-1', 'intermediate', 'Which depreciation method type isn\'t allowed for group or member assets?', ['Straight line', 'Units of production', 'Flat rate', 'Table'], 1, 'Over Depreciate options also restrict methods.', 'faalm', 'Create a Group Asset'),
  Q('q-fa-1i-004', 'fa-1i-1', 'advanced', 'Over Depreciate = Allow and depreciate. Which methods can be used?', ['Straight line', 'Table-based', 'Rate-based methods only', 'Any'], 2, 'Depreciation continues until the group cost is zero.', 'faalm', 'Specify Group Asset Rules'),
  Q('q-fa-1i-005', 'fa-1i-1', 'advanced', 'Which rule supports the 50 percent rule in Canada and India?', ['Recapture excess reserve', 'Reduction Rate Percent', 'Terminal Gain or Loss', 'Depreciate By'], 1, 'It needs a method with a qualifying depreciable basis rule.', 'faalm', 'Specify Group Asset Rules'),
  Q('q-fa-1i-006', 'fa-1i-1', 'intermediate', 'Why is the Group Asset Number field disabled on a new member?', ['No group exists', 'YTD Depreciation or Reserve isn\'t 0.00', 'It is CIP', 'Units > 1'], 1, 'Both must be 0.00 to join a group.', 'faalm', 'Add a Member Asset to a Group Asset'),
  Q('q-fa-1i-007', 'fa-1i-1', 'intermediate', 'How do you add an existing standalone asset to a group?', ['Re-add it', 'Adjust Assets > Actions > Change Group Asset', 'Mass Copy', 'Reclassify'], 1, 'The amortization start date defaults to the last day of the open period.', 'faalm', 'Add a Standalone Asset to a Group Asset'),
  Q('q-fa-1i-008', 'fa-1i-1', 'advanced', 'The tax book doesn\'t allow group assets but the corporate book does. What does mass copy do?', ['Fails', 'Copies members as standalone assets', 'Copies groups only', 'Copies nothing'], 1, 'Group adjustments are never copied.', 'faalm', 'Guidelines for Copying Group Assets to the Tax Book'),
  Q('q-fa-1i-009', 'fa-1i-1', 'advanced', 'Proceeds of sale for retired members arrive later. Where do you record them?', ['Each member', 'Group asset: Actions > Adjust Retirement', 'GL only', 'A new asset'], 1, 'Create Accounting posts against group accumulated depreciation.', 'faalm', 'Adjust Retirements for Group Assets'),
];
})();
