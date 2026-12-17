// Payables errors and solutions. Each entry: symptom → cause → fix → prevention, linked to topic ids, citing Oracle docs.
// tag: 'field' = practitioner knowledge not confirmed in Oracle docs; 'community' = from a Customer Connect post. Omit when the doc confirms it.
(function () {
const S = FFA.S;
FFA.errors.ap = [
  { id: 'ap-no-site-assignment', title: 'Can\'t create an invoice or PO for a supplier site',
    cause: 'The site has no active site assignment for your business unit. Every supplier site needs an active assignment before transactions can be created against it.',
    fix: ['Open the supplier › Sites › the site › Site Assignments.', 'Create an assignment for the client BU, with its bill-to BU, or remove the Inactive Date.', 'Save and retry the invoice.'],
    prevention: 'When onboarding a supplier, create assignments for every BU that will transact, not only the first.',
    topics: ['ap-1b-1', 'ap-1b-2'], sources: [S('oaprc', 'Supplier Sites and Supplier Site Assignments')] },
  { id: 'ap-intl-payment-not-created', title: 'International payment isn\'t created for a supplier bank account',
    cause: 'Allow international payments isn\'t selected on the supplier bank account, or the account has no bank and branch. Without the flag, international payments aren\'t created.',
    fix: ['Edit the supplier bank account.', 'Enter the bank and branch.', 'Select Allow international payments and save.', 'Rerun the payment.'],
    prevention: 'For foreign suppliers, capture bank, branch and the international flag at setup.',
    topics: ['ap-1b-4'], sources: [S('faipp', "Set Up a Supplier's Bank Account")] },
  { id: 'ap-view-invoice-blank', title: 'Blank page after clicking View Invoice in an approval notification',
    cause: 'The approver\'s (often custom) role lacks View Payables Invoice, Manage Payables Invoices or Manage Payables Invoices Activities.',
    fix: ['Add the missing privileges to the approver\'s role in the Security Console.', 'Have the approver sign out and in, then reopen the notification.'],
    prevention: 'Include these privileges in any custom approver role.',
    topics: ['ap-1a-4'], sources: [S('fappp', 'Payables Security')] },
  { id: 'ap-no-invoices-visible', title: 'Payables user sees no invoices',
    cause: 'The user has the job role but no data access for the business unit. Access to invoices and payments must be granted per BU, explicitly for each user.',
    fix: ['Open Manage Data Access for Users.', 'Add the user, the job role and security context Business Unit with the right BU.', 'Ask the user to sign in again.'],
    prevention: 'Make BU data access part of the user provisioning checklist.',
    topics: ['ap-1a-4', 'ap-1a-3'], sources: [S('fappp', 'Payables Security')] },
  { id: 'ap-prospective-supplier', title: 'Supplier can\'t be used on invoices: prospective supplier',
    cause: 'The supplier was registered as prospective, which allows only negotiation and qualification activities, not financial transactions.',
    fix: ['Promote the supplier to spend authorized (approval may be required).', 'If your setup requires it, add an active bank account first: promotion without one gives an error.'],
    prevention: 'Register suppliers who will be paid as spend authorized.',
    topics: ['ap-1b-5', 'ap-1b-4'], sources: [S('oaprc', 'Supplier Registration Process'), S('faipp', "Set Up a Supplier's Bank Account")] },
];
})();
