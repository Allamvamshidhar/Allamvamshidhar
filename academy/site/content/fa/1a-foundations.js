// Section 1A (Assets foundations): fa-1a-1, fa-1a-2.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const A = t => S('faalm', t), IA = t => S('faias', t);
const SRC = {
  lc: A('Overview of Asset Lifecycle Management'),
  land: A('Overview of Using the Assets Landing Page'),
  watch: A('Assets Watchlist'),
  books: IA('Guidelines for Creating or Modifying Asset Books'),
  ma: A('Mass Additions'),
  run: A('Run the Create Accounting for Assets Process'),
  what: A('What happens when I run the Create Accounting for Assets process?'),
  mode: S('fausl', 'How You Submit Accounting Process'),
  rje: A('How can I review journal entries in Oracle Subledger Accounting?'),
  view: A('View Transaction Accounting Information for an Asset'),
  addje: A('Review Journal Entries for Addition Transactions'),
  after: A('How can I execute additional transactions after processing depreciation?'),
  aa: S('oafrm', 'Asset Accountant (Job Role)'),
  aam: S('oafrm', 'Asset Accounting Manager (Job Role)'),
};

FFA.topics['fa-1a-1'] = T(['lc', 'land', 'watch', 'books', 'ma', 'aa', 'aam'], c => ({
  learn: `<ul><li>What Oracle Assets does and which applications feed it.</li><li>What an asset book is and why one asset can live in several books.</li><li>How the landing page infotiles and the watchlist show work waiting for you.</li></ul>`,
  usecases: `<ul><li>Vision US receives a server invoice in Payables and needs it to become a depreciating asset.</li><li>Vision India's asset accountant starts the day by checking which additions are waiting to post.</li></ul>`,
  concept: `<p>Oracle Assets automates fixed asset accounting. It handles additions, transfers, disposals, reclassifications, financial adjustments and legacy conversions, and it integrates directly with Payables, Project Costing and [[Subledger Accounting|Subledger Accounting]]${c('lc')}.</p>
    <p>Assets are kept in [[Asset book|asset books]]. You can have any number of independent books, each with its own depreciation rules, accounts and calendar. One asset can carry different cost and rules in each book; a tax book can hold a different cost from its corporate book. Because the books are independent, each can run depreciation on its own schedule${c('books')}.</p>
    <p>Asset books are set up after the [[Ledger|ledgers]] and asset accounts exist, and you must set up a book before you can add assets to it${c('books')}.</p>`,
  process: `<ol><li><b>Feed:</b> Payables runs Create Mass Additions for Assets to send invoice line distributions to the Mass Additions interface. Project Costing sends capital asset lines with Interface Assets. Receipts from Oracle Receiving can also create assets${c('lc')}.</li>
    <li><b>Review:</b> the [[Mass addition|mass addition]] lines wait in Assets, separate from the main asset tables, until you decide which become assets${c('ma')}${c('lc')}.</li>
    <li><b>Post:</b> fill in what's missing and fix exceptions until lines are Ready to Post, then click Post All${c('land')}.</li>
    <li><b>Maintain:</b> adjust, transfer, depreciate and retire${c('lc')}.</li>
    <li><b>Account:</b> run Create Accounting for Assets, then transfer and post to General Ledger${c('lc')}.</li></ol>`,
  accounting: `<p>Assets creates its journal entries through Subledger Accounting and transfers them to General Ledger. Accounting reports reconcile Assets to the ledger${c('lc')}. Topic 1A.2 covers the entries.</p>`,
  config: `<table><tr><th>Landing page infotile</th><th>What it shows</th></tr>
    <tr><td>Additions</td><td>Transactions needing action, by status: Incomplete, Exceptions, Ready to Post${c('land')}</td></tr>
    <tr><td>Adjustments, Transfers, Retirements, Depreciation</td><td>The number of transactions in each that need action${c('land')}</td></tr></table>
    <table><tr><th>Watchlist category</th><th>Predefined items</th></tr>
    <tr><td>Additions</td><td>Exceptions (Error queue), Incomplete (no preparer yet), Ready to post (Post queue)${c('watch')}</td></tr>
    <tr><td>Retirements</td><td>Incomplete: saved but not posted${c('watch')}</td></tr>
    <tr><td>Financial Transactions, Tracking</td><td>None predefined; create your own from a saved search${c('watch')}</td></tr></table>`,
  flow: [['Payables / Projects / Receiving', 'Source lines to Mass Additions'], ['Additions infotile', 'Incomplete → Exceptions → Ready to Post'], ['Post All', 'Assets created in the book'], ['Depreciate and maintain', 'Adjust, transfer, retire'], ['Create Accounting for Assets', 'Journals to GL']],
  example: `<p>Vision US keeps two books: a corporate book, and a tax book holding the same server at a different cost under different depreciation rules. Each morning the asset accountant opens the Additions watchlist item Ready to post. It lists the server's invoice line in the Post queue, and they click Post All${c('watch')}${c('books')}.</p>`,
  gotchas: `<ul><li>Users see and update assets only in the asset books they have access to${c('books')}.</li>
    <li>If Project Costing builds your CIP assets, don't also create them as CIP in Assets. For Payables costs, send CIP costs to Project Costing and capitalized costs to Assets${c('lc')}.</li>
    <li>Mass additions sit outside the main Assets tables until posted, so they aren't assets yet${c('ma')}.</li></ul>`,
  reports: `<p>After posting, the Notifications link opens Asset Inquiry, where you review posted assets, reports and accounting entries${c('land')}. Assets also provides accounting, operational and registry reports for reconciliation${c('lc')}.</p>`,
  security: `<p><b>Asset Accountant</b> performs additions, adjustments, transfers and retirements, and checks them through inquiry and reports${c('aa')}. <b>Asset Accounting Manager</b> manages the department, maintains asset books and setups, and inherits roles such as Fixed Asset Administration and Fixed Asset Inquiry${c('aam')}.</p>`,
  takeaways: `<ul><li>Assets are kept in books; one asset can differ by book.</li><li>Most assets arrive as mass additions and are posted from the Additions infotile.</li><li>Accounting goes through SLA to GL.</li></ul>`,
}));

FFA.topics['fa-1a-2'] = T(['lc', 'run', 'what', 'mode', 'rje', 'view', 'addje', 'after'], c => ({
  learn: `<ul><li>Which journal entries an addition and its depreciation create.</li><li>Running Create Accounting for Assets in draft or final mode.</li><li>Where to review the journals and T-accounts.</li></ul>`,
  usecases: `<ul><li>Vision US wants an estimate of the gain or loss on this quarter's retirements without posting anything.</li><li>The controller asks which accounts a sale of old machines hit.</li></ul>`,
  concept: `<p>Assets uses [[Subledger Accounting|Subledger Accounting]] to create its journal entries. Create Accounting for Assets turns transaction events into journals, which are then transferred and posted to General Ledger${c('lc')}${c('what')}.</p>
    <p>The <b>asset clearing account</b> links Payables and Assets. Payables debits clearing when the invoice is accounted, and Assets credits clearing when the asset is added, so the two should net out${c('addje')}.</p>`,
  process: `<ol><li>On the Assets page, open the Create Accounting panel tab${c('run')}.</li>
    <li>Enter the Book, Subledger Application (Assets), Process Category, End Date and Accounting Mode${c('run')}.</li>
    <li>Set Process Events, Report Style, Transfer to General Ledger and Post in General Ledger, then submit${c('run')}.</li>
    <li>Review the journals on the Review Journal Entries panel tab by ledger, journal source and date${c('rje')}.</li>
    <li>For one transaction, use Asset Inquiry > Transactions > View Accounting, then View T-Accounts${c('view')}.</li></ol>`,
  accounting: `<p><b>Asset added in the period it was acquired</b> (cost 4,000, straight-line, four-year life, depreciation 250 a quarter)${c('addje')}:</p>
    <table><tr><th>Journal</th><th>Debit</th><th>Credit</th></tr>
    <tr><td>Payables invoice</td><td>Asset Clearing 4,000</td><td>Accounts Payable Liability 4,000</td></tr>
    <tr><td>Assets addition</td><td>Asset Cost 4,000</td><td>Asset Clearing 4,000</td></tr>
    <tr><td>Assets depreciation</td><td>Depreciation Expense 250</td><td>Accumulated Depreciation 250</td></tr></table>
    <p><b>Same asset added a year late</b> (in service year 1 quarter 1, entered year 2 quarter 2): Assets also books catch-up depreciation as Depreciation Expense (Adjustment) 1,250, so Accumulated Depreciation is credited 1,500${c('addje')}.</p>`,
  config: `<table><tr><th>Create Accounting parameter</th><th>Notes</th></tr>
    <tr><td>Book; Subledger Application</td><td>The asset book; Assets${c('run')}</td></tr>
    <tr><td>Process Category</td><td>Limits the run to one category, for example Retirement${c('run')}</td></tr>
    <tr><td>End Date</td><td>Events up to this date${c('run')}</td></tr>
    <tr><td>Accounting Mode</td><td>Draft or Final; the default is Final${c('mode')}. Draft journals aren't transferred or posted${c('run')}.</td></tr>
    <tr><td>Process Events</td><td>All, or only events that previously ended in error${c('mode')}</td></tr>
    <tr><td>Transfer to General Ledger; Post in General Ledger</td><td>Yes or No${c('run')}</td></tr></table>`,
  flow: [['Asset transaction', 'Accounting event'], ['Create Accounting for Assets', 'Draft or Final'], ['Transfer to GL', 'Journal created'], ['Post in GL', 'Balances updated'], ['Review', 'Review Journal Entries; T-accounts']],
  example: `<p>Vision US runs Create Accounting for Assets with Process Category Retirement, Accounting Mode Draft, and Transfer to General Ledger and Post in General Ledger both No. The draft shows the estimated gain or loss for the quarter's retirements without sending anything to General Ledger${c('run')}.</p>`,
  gotchas: `<ul><li>Normally you close the period after running depreciation. To keep entering transactions, run depreciation without closing the period${c('after')}.</li>
    <li>When you enter another transaction for an asset after depreciation, Assets rolls back depreciation for that asset. Run depreciation again before closing${c('after')}.</li>
    <li>You can transfer and post at the time of the run or later${c('what')}.</li></ul>`,
  reports: `<p>Use Review Journal Entries for lists of journals, and View Accounting with View T-Accounts for one transaction${c('rje')}${c('view')}. Assets accounting reports reconcile to General Ledger${c('lc')}.</p>`,
  security: `<p>Accounting can be viewed only for the asset books a user can access (see 1A.1).</p>`,
  takeaways: `<ul><li>Addition: DR Asset Cost, CR Asset Clearing. Clearing nets against the Payables debit.</li><li>Use Draft for what-if, Final to transfer and post.</li><li>Transactions after depreciation roll that asset's depreciation back.</li></ul>`,
}));
})();
