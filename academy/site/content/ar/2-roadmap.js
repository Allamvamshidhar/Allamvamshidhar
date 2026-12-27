// ar-2a-0: Receivables setup roadmap. Order follows Oracle's 26D "Implementation Procedures for Receivables and Payments", with the
// prerequisite enterprise, bank and security steps in front and go-live steps after. Task names are only those found in 26D text.
(function () {
const S = FFA.S;
const SRC = {
  proc: S('facsf', 'Implementation Procedures for Receivables and Payments'), impl: S('oafsm', 'Manage Setup Using Implementation Projects'),
  sets: S('fairp', 'Reference Data Sets in Receivables'), common: S('fafcf', 'Overview of Common Implementation'),
  ldap: S('faser', 'Synchronize User and Role Information'), remit: S('fairp', 'How You Create a Remit-to Address'),
};
const L = (h, t) => `<a href="#t--${h}">${t}</a>`;
const PH = [['1', 'Foundations', '#1e88e5'], ['2', 'Banks', '#43a047'], ['3', 'Receivables configuration', '#fb8c00'], ['4', 'Payments and receipts', '#8e24aa'], ['5', 'Users and go-live', '#e53935']];
const strip = `<div style="display:flex;flex-wrap:wrap;gap:6px;margin:12px 0" role="list" aria-label="Setup phases in order">${PH.map(([n, t, col], i) =>
  `<div role="listitem" style="flex:1 1 140px;background:${col};color:#fff;border-radius:8px;padding:10px 12px"><div style="font-size:1.4em;font-weight:700">${n}</div><div>${t}</div></div>${i < PH.length - 1 ? '<div aria-hidden="true" style="align-self:center;font-weight:700">›</div>' : ''}`).join('')}</div>`;
const row = (ph, task, does, topic) => `<tr><td>${ph}</td><td>${task}</td><td>${does}</td><td>${topic}</td></tr>`;

FFA.topics['ar-2a-0'] = FFA.topic(SRC, ['proc', 'impl', 'sets', 'common', 'remit', 'ldap'], c => ({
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
  example: `<p>Vision India (business unit 101, INR, April–March): ledger and legal entity exist from the GL setup. The consultant adds the location and business unit, keeps transaction types and memo lines in the Common set, creates a business-unit set for customer sites, sets up the INR bank account, then works down Oracle's Receivables list, assigns roles and data access, creates the first customer and opens April.</p>`,
  gotchas: `<ul><li>Customer sites and customer account relationships need a business unit-specific reference data set; the other Receivables objects can use Common${c('sets')}.</li><li>Set determinant assignments are their own task (Manage Set Assignments for Set Determinant Type) in the common setup${c('common')}.</li><li>Run Retrieve Latest LDAP Changes once during implementation, not after every user change${c('ldap')}.</li><li>Step order outside Oracle's Receivables list (banks before receipt methods, security before testing) is practical sequencing. ⚠ Unverified — field knowledge.</li></ul>`,
  security: `<p>The Application Implementation Consultant performs the Receivables tasks${c('proc')}. End users need Receivables job roles and data access for the business unit: see ${L('ar--ar-2i-1', '2I.1')}.</p>`,
  takeaways: `<ul><li>Foundations and banks first, then Oracle's Receivables list, then users, customer and period.</li><li>Share most reference data through the Common set; customer sites need their own set.</li><li>Every step links to the topic that teaches it.</li></ul>`,
}));
})();
