// Section quiz for AP 2E Tax reporting and withholding.
(function () {
const S = FFA.S;
const Q = (id, topic, level, q, options, answer, explain, book, src, scenario) => ({ id, type: scenario ? 'scenario' : 'mcq', level, topic, scenario, q, options, answer, explain, source: typeof src === 'string' ? S(book, src) : src });
FFA.quizzes['ap/2E'] = [
  Q('q-ap-2e-001', 'ap-2e-1', 'basic', 'Withholding is calculated at payment. What is the withheld amount based on?', ['Invoice amount', 'Payment amount', 'PO amount', 'Tax amount'], 1, 'At invoice validation it would be the invoice amount.', 'faipp', 'Define Payables Setup for Withholding Tax'),
  Q('q-ap-2e-002', 'ap-2e-1', 'intermediate', 'Calculation Point is Payment. Which Tax Invoice Creation Point values are allowed?', ['Invoice or Payment', 'Blank or Payment', 'Only Invoice', 'Any'], 1, 'With Invoice you can also choose Invoice.', 'faipp', 'Withholding Tax Options'),
  Q('q-ap-2e-003', 'ap-2e-1', 'advanced', 'A 100 USD invoice has 20 USD withheld. What is the installment unpaid amount?', ['100', '80', '120', '20'], 1, 'A −20 withholding line is created.', 'faipp', 'Define Payables Setup for Withholding Tax'),
  Q('q-ap-2e-004', 'ap-2e-2', 'advanced', 'Tax A 10% (precedence 1) and tax B 5% (precedence 2), compounded, on 100 USD. Tax B?', ['5.00', '4.50', '0.50', '15.00'], 1, '5% of (100 − 10).', 'faipp', 'Withholding Tax Classifications'),
  Q('q-ap-2e-005', 'ap-2e-2', 'intermediate', 'Two certificates overlap for the same regime and tax. Which applies?', ['Both', 'Highest priority (1)', 'Latest one', 'Lowest rate'], 1, 'Only one certificate is enforced at a time.', 'faipp', 'Withholding Tax Certificates and Exceptions'),
  Q('q-ap-2e-006', 'ap-2e-3', 'basic', 'What does a reporting entity group for US 1099 reports?', ['Suppliers', 'Primary balancing segment values', 'Business units', 'Ledgers'], 1, 'Values must be unique across entities.', 'faipp', 'Reporting Entities'),
  Q('q-ap-2e-007', 'ap-2e-3', 'intermediate', 'What is the predefined federal reporting limit used by Same as federal?', ['0 USD', '600 USD', '1,000 USD', '10 USD'], 1, 'No limit entered means zero.', 'faipp', 'Guidelines for Reporting Limit Methods for Income Tax Regions'),
];
})();
