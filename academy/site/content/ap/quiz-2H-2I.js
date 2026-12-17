// Section quizzes for AP 2H and 2I.
(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, type: scenario ? 'scenario' : 'mcq', level, topic, scenario, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src });
FFA.quizzes['ap/2H'] = [
  Q('q-ap-2h-001', 'ap-2h-1', 'basic', 'When are invoice and payment options created with default values for a new BU?', ['At go-live', 'When common options for Payables and Procurement are defined', 'When the first invoice is entered', 'Never'], 1, 'Change defaults later as needed.', 'faipp', 'Overview of Invoice and Payment Configuration for Rapid Implementation'),
  Q('q-ap-2h-002', 'ap-2h-2', 'intermediate', 'Which profile option enables Payables business events?', ['IBY: Enable Business Events', 'AP: Enable Business Events', 'FUN: Enable Events', 'None'], 1, 'Set Yes at site level.', 'faipp', 'Enable the Payables Business Events Profile Option'),
  Q('q-ap-2h-003', 'ap-2h-2', 'advanced', 'Invoices come in through Import Payables Invoices. Is Payables Invoice Created raised?', ['Yes', 'No', 'Only if validated', 'Only for PO invoices'], 1, 'Scheduled processes and SOAP services don\'t raise it.', 'faipp', 'Business Events for Payables'),
];
FFA.quizzes['ap/2I'] = [
  Q('q-ap-2i-001', 'ap-2i-1', 'basic', 'Which role submits income tax and withholding reports?', ['Accounts Payable Specialist', 'Accounts Payable Manager', 'Accounts Payable Invoice Supervisor', 'None'], 1, 'It also overrides exceptions.', 'oafrm', 'Accounts Payable Manager (Job Role)'),
  Q('q-ap-2i-002', 'ap-2i-1', 'intermediate', 'Which role initiates and manages pay runs and resolves non-data-entry holds?', ['Accounts Payable Supervisor', 'Accounts Payable Specialist', 'Accounts Payable Invoice Supervisor', 'General Accountant'], 0, 'It oversees the specialists.', 'oafrm', 'Accounts Payable Supervisor (Job Role)'),
];
})();
