// Section quiz for AP 2F Invoice processing and approval setup.
(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, type: scenario ? 'scenario' : 'mcq', level, topic, scenario, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src });
FFA.quizzes['ap/2F'] = [
  Q('q-ap-2f-001', 'ap-2f-1', 'basic', 'Where do incomplete scanned invoices appear?', ['Holds tile', 'Scanned information tile on the Invoices landing page', 'Payments landing page', 'Email inbox'], 1, 'Exceptions are routed to AP staff.', 'faipp', 'How Integrated Invoice Imaging Works for Oracle Cloud Implementations'),
  Q('q-ap-2f-002', 'ap-2f-1', 'intermediate', 'Which character separates routing attributes in the email subject?', ['Hyphen', 'Underscore', 'Comma', 'Pipe'], 1, 'Text before the first underscore is ignored for routing.', 'faipp', 'Considerations for Receiving Invoice Images from Email'),
  Q('q-ap-2f-003', 'ap-2f-1', 'advanced', 'Which routing attribute can override the default business unit on an unmatched scanned invoice?', ['1', '2', '3', '4'], 0, 'Always Routing Attribute 1.', 'faipp', 'Considerations for Receiving Invoice Images from Email'),
  Q('q-ap-2f-004', 'ap-2f-2', 'basic', 'Under the predefined rules, what happens to an invoice under 1000?', ['Supervisor approval', 'Auto-approved', 'Rejected', 'Held'], 1, '1000 or more goes to the requester\'s supervisor.', 'faipp', 'How Invoices Are Approved'),
  Q('q-ap-2f-005', 'ap-2f-2', 'intermediate', 'Which task opens the invoice approval routing rules?', ['Manage Invoice Options', 'Manage Task Configuration for Financials', 'Manage Approval Groups', 'Manage Payables Calendars'], 1, 'Invoice Approval itself is enabled in invoice options.', 'faipp', 'How Invoices Are Approved'),
];
})();
