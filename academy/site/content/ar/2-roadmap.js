// ar-2a-0: Receivables setup roadmap. Order follows Oracle's 26D "Implementation Procedures for Receivables and Payments", with the
// prerequisite enterprise, bank and security steps in front and go-live steps after. Task names are only those found in 26D text.
(function () {
const S = FFA.S;
const SRC = {
  proc: S('facsf', 'Implementation Procedures for Receivables and Payments'), impl: S('oafsm', 'Manage Setup Using Implementation Projects'),
  sets: S('fairp', 'Reference Data Sets in Receivables'), common: S('fafcf', 'Overview of Common Implementation'),
  ldap: S('faser', 'Synchronize User and Role Information'), remit: S('fairp', 'How You Create a Remit-to Address'),
  acts: S('fairp', 'Receivables Activity Types'), glsrc: S('fairp', 'GL Account Source'), taxsrc: S('fairp', 'Tax Rate Code Source'), apl: S('fairp', 'Approval Limits Document Types'),
};
const L = (h, t) => `<a href="#t--${h}">${t}</a>`;
const PH = [['1', 'Foundations', '#1e88e5'], ['2', 'Banks', '#43a047'], ['3', 'Receivables configuration', '#fb8c00'], ['4', 'Payments and receipts', '#8e24aa'], ['5', 'Users and go-live', '#e53935']];
const strip = `<div style="display:flex;flex-wrap:wrap;gap:6px;margin:12px 0" role="list" aria-label="Setup phases in order">${PH.map(([n, t, col], i) =>
  `<div role="listitem" style="flex:1 1 140px;background:${col};color:#fff;border-radius:8px;padding:10px 12px"><div style="font-size:1.4em;font-weight:700">${n}</div><div>${t}</div></div>${i < PH.length - 1 ? '<div aria-hidden="true" style="align-self:center;font-weight:700">›</div>' : ''}`).join('')}</div>`;
const row = (ph, task, does, topic) => `<tr><td>${ph}</td><td>${task}</td><td>${does}</td><td>${topic}</td></tr>`;

FFA.topics['ar-2a-0'] = FFA.topic(SRC, ['proc', 'impl', 'sets', 'common', 'remit', 'ldap', 'acts', 'glsrc', 'taxsrc', 'apl'], c => ({
  learn: `<ul><li>The order to set up Receivables, from an empty implementation project to the first invoice.</li><li>Which steps are Receivables tasks and which are prerequisites owned by other teams.</li><li>Where each step is taught in this course.</li></ul>`,
  usecases: `<ul><li>You are asked to configure Receivables for Vision India in a fresh test instance.</li><li>A setup stalls because a step depends on one that was skipped, for example a receipt method with no bank account.</li></ul>`,
  concept: `<p>Oracle's Receivables task list is the backbone: system options, activities, AutoAccounting, remit-to addresses, memo lines, Payments security and funds capture, receipt classes and methods, lockbox, statements, customers and approval limits, each performed by the Application Implementation Consultant${c('proc')}. Everything else on this page is a prerequisite that has to exist first. Phases 1, 2 and 5 are this course's grouping, not Oracle's.</p>
    ${strip}
    <p>Work inside an implementation project so the tasks appear in one list${c('impl')}. Steps depend on earlier ones: a receipt method needs a remittance bank account, and AutoAccounting needs the ledger's chart of accounts.</p>`,
  process: `<table class="tbl"><tr><th>Phase</th><th>Task (26D name)</th><th>What it sets</th><th>Learn it in</th></tr>
    ${row('1', 'Manage Implementation Projects', `The project that holds your setup tasks${c('impl')}`, L('basics--fb-0-4', 'Basics 0.4'))}
    ${row('1', 'Manage Locations; Manage Business Unit; Assign Business Unit Business Function', 'Address, the business unit that owns invoices and receipts, and the functions, primary ledger and default legal entity it uses', L('gl--gl-2a-3', 'GL 2A.3') + ', ' + L('gl--gl-2a-5', 'GL 2A.5'))}
    ${row('1', 'Business unit set assignment', `Which reference data set the business unit uses; transaction types, sources, payment terms, remit-to addresses and memo lines can share the Common set${c('sets')}`, L('gl--gl-2a-6', 'GL 2A.6') + ', ' + L('ar--ar-1a-2', 'AR 1A.2'))}
    ${row('2', 'Manage Banks; Manage Bank Branches; Manage Bank Accounts', 'The bank, its branch, and your own account that receipts are remitted to', L('cm--cm-1a-2', 'CM 1A.2'))}
    ${row('3', 'Manage Receivables System Options', `Basic settings for the business unit${c('proc')}`, L('ar--ar-2a-1', '2A.1'))}
    ${row('3', 'Manage Receivables Activities', `Default accounts for activities other than transactions and receipts, such as adjustments and discounts${c('proc')}`, L('ar--ar-2a-2', '2A.2'))}
    ${row('3', 'Manage AutoAccounting Rules', `Default accounts for transactions${c('proc')}`, L('ar--ar-2d-1', '2D.1'))}
    ${row('3', 'Transaction types, transaction sources, payment terms', 'Invoice, debit memo and credit memo behaviour, numbering, and due dates', L('ar--ar-2b-1', '2B.1') + ', ' + L('ar--ar-2b-2', '2B.2') + ', ' + L('ar--ar-2c-1', '2C.1'))}
    ${row('3', 'Manage Remit-to Addresses; Manage Standard Memo Lines', `Where customers send payment${c('remit')}, and predefined lines for non-inventory items${c('proc')}`, L('ar--ar-2b-3', '2B.3'))}
    ${row('4', 'Manage System Security Options; funds capture payment methods and process profiles; internal payees; payment systems', `Encryption and masking, and the Payments setup for automatic receipts${c('proc')}`, L('ar--ar-2f-1', '2F.1') + ', ' + L('ar--ar-2g-1', '2G.1'))}
    ${row('4', 'Manage Receipt Classes and Methods; receipt sources', `How receipts are created, remitted and cleared, with their default accounts${c('proc')}; how receipt batches are numbered`, L('ar--ar-2e-1', '2E.1'))}
    ${row('4', 'Manage Lockbox; Manage Transmission Formats for Lockbox', `Automatic receipts from bank files${c('proc')}`, L('ar--ar-1g-1', '1G.1') + ', ' + L('ar--ar-1g-2', '1G.2'))}
    ${row('4', 'Manage Statement Cycles', `When customers receive statements${c('proc')}`, L('ar--ar-1i-5', '1I.5'))}
    ${row('5', 'Job roles and data access; Retrieve Latest LDAP Changes', `Who can work in which business unit. The LDAP process runs once during implementation; after that, synchronization is automatic${c('ldap')}`, L('ar--ar-2i-1', '2I.1'))}
    ${row('5', 'Create Customer; Manage Approval Limits', `Customer records, and approval limits per user for adjustments and credit memos${c('proc')}`, L('ar--ar-1b-1', '1B.1') + ', ' + L('ar--ar-1e-3', '1E.3'))}
    ${row('5', 'Open the Receivables period', 'Transactions need an open period', L('ar--ar-1m-1', '1M.1'))}
    </table>`,
  config: `<p>Key setup pages in roadmap order. Screenshots come from a training instance with sample names; pages without one are drawn from the field names in the cited 26D page.</p>
    <h3>Phase 1: Assign Business Functions</h3>${FFA.shot('business-functions', 'Assign Business Functions page: business function checkboxes on the left; Primary Ledger and Default Legal Entity on the right', 'Tick the functions the business unit performs and set its primary ledger and default legal entity.')}
    <h3>Phase 2: Create Bank Account</h3>${FFA.shot('bank-account', 'Create Bank Account page: bank branch, account name, currency, legal entity, account use for Payables, Payroll and Receivables, and the Cash GL account', 'Tick Receivables under Account Use so the account can be a remittance bank account.')}
    <h3>Phase 3: Create System Options</h3>${FFA.shot('system-options', 'Create System Options page, Billing and Revenue tab: Split Amount, Application Rule Set, Discount Basis, Print remit-to address, Print home country, Default Country, and the Accounting section with Tax, Realized Gains, Realized Losses and Cross-Currency Rounding accounts', 'Print remit-to address, Print home country and Default Country here also drive remit-to addresses.')}${c('remit')}
    <h3>Phase 3: Create Receivables Activity</h3>${FFA.screen('Create Receivables Activity', [['', [
      ['Business Unit', 'Vision India BU'], ['Name', 'VI Adjustments'], ['Description', 'Small balance write-offs'],
      ['Activity Type', 'Adjustment', `Other types include Earned Discount, Unearned Discount, Late Charges, Miscellaneous Cash, Prepayments, Refund and Receipt Write-off${c('acts')}.`],
      ['GL Account Source', 'Activity GL Account', `Or Distribution Set, Revenue on Invoice, Tax Rate Code on Invoice; some activity types allow only Activity GL Account${c('glsrc')}.`],
      ['Tax Rate Code Source', 'None', `None, Activity or Invoice${c('taxsrc')}.`]]]], 'Sample values are Vision India examples.')}
    <h3>Phase 3: Create Payment Terms</h3>${FFA.shot('payment-terms', 'Create Payment Terms page: Payment Terms Set, Name, Discount Basis, Discount Basis Date, Installment Option, Base Amount, and the Payment Schedule with Sequence, Relative Amount and Due By days', 'An immediate term: one installment, 100 of a base amount of 100.')}
    <h3>Phase 3: AutoAccounting rule</h3>${FFA.shot('autoaccounting', 'Manage AutoAccounting Rules page for the Revenue account type, listing each segment with its value source, here Transaction Types', 'Each segment of the Revenue account takes its value from a source such as Transaction Types.')}
    <h3>Phase 3: Create Transaction Type</h3>${FFA.shot('transaction-type', 'Create Transaction Type page: Transaction Type Set, Legal Entity, Name, Transaction Class Invoice, Transaction Status, Creation Sign, Open Receivable, Post to GL, Natural application only, and Reference Accounts for Revenue, Receivable, Tax, Freight and others', 'Open Receivable and Post to GL are ticked for a normal invoice type.')}
    <h3>Phase 3: Edit Transaction Source</h3>${FFA.shot('transaction-source', 'Edit Transaction Source page: Transaction Source Set, Legal Entity, Name, Type Manual, Last Transaction Number, Standard Transaction Type, and Transaction Completion', 'A Manual source with automatic numbering continues from Last Transaction Number.')}
    <h3>Phase 3: Create Remit-to Address</h3>${FFA.screen('Create Remit-to Address', [['', [
      ['Remit-to Address Set', 'Common Set', `Common or a business unit-specific set${c('remit')}.`], ['Country', 'India', `Defaults from the Default Country system option${c('remit')}.`], ['Address details', 'Fields change with the country']]],
      ['Receipt from Criteria', [['Country, state or postal code range', 'Assigns this remit-to address to matching customer bill-to sites', `Without a default, the Remit-to Address field on the transaction stays blank and the transaction can't be completed${c('remit')}.`]]]], 'The criteria field names are summarized.')}
    <h3>Phase 4: Receipt Class and Methods</h3>${FFA.shot('receipt-class', 'Edit Receipt Class and Methods page: Name, Creation Method Manual, Remittance Method No Remittance, Clearance Method Directly, a Receipt Methods table, and an empty Remittance Bank Accounts table', 'Add a remittance bank account before the method can be used.')}
    <h3>Phase 4: Create Receipt Source</h3>${FFA.shot('receipt-source', 'Create Receipt Source dialog: Business Unit, Name, Receipt Source Type Manual, Receipt Class, Receipt Method, Bank Account, Batch Numbering Manual or Automatic, Effective Start Date', 'Receipt class, method and bank account default onto receipt batches from this source.')}
    <h3>Phase 5: Approval limits</h3>${FFA.screen('Approval limits', [['', [
      ['User', 'A Receivables user'], ['Document Type', 'Adjustment', `Or Receipt Write-off, Credit Memo Refund${c('apl')}.`], ['Currency', 'INR'],
      ['Amount range', 'From and to amounts', `An adjustment outside the range goes to Pending until someone with a high enough limit approves it${c('apl')}.`]]]], 'User, document type and currency together identify one limit record.')}`,
  example: `<p>Vision India (business unit 101, INR, April–March): ledger and legal entity exist from the GL setup. The consultant adds the location and business unit, keeps transaction types and memo lines in the Common set, creates a business-unit set for customer sites, sets up the INR bank account, then works down Oracle's Receivables list, assigns roles and data access, creates the first customer and opens April.</p>`,
  gotchas: `<ul><li>Customer sites and customer account relationships need a business unit-specific reference data set; the other Receivables objects can use Common${c('sets')}.</li><li>Set determinant assignments are their own task (Manage Set Assignments for Set Determinant Type) in the common setup${c('common')}.</li><li>Run Retrieve Latest LDAP Changes once during implementation, not after every user change${c('ldap')}.</li><li>Step order outside Oracle's Receivables list (banks before receipt methods, security before testing) is practical sequencing. ⚠ Unverified — field knowledge.</li></ul>`,
  security: `<p>The Application Implementation Consultant performs the Receivables tasks${c('proc')}. End users need Receivables job roles and data access for the business unit: see ${L('ar--ar-2i-1', '2I.1')}.</p>`,
  takeaways: `<ul><li>Foundations and banks first, then Oracle's Receivables list, then users, customer and period.</li><li>Share most reference data through the Common set; customer sites need their own set.</li><li>Every step links to the topic that teaches it.</li></ul>`,
}));
})();
