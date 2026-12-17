// Section 1B (Adding assets): fa-1b-1 … fa-1b-6.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const A = t => S('faalm', t);
const SRC = {
  cons: A('Considerations for Adding Assets'),
  cip: A("What's a CIP asset?"),
  draft: A('How can I save an addition or retirement transaction in draft mode?'),
  exp: A('How can I add an expensed asset?'),
  wb: A('Manually Add Assets Using an Integrated Workbook'),
  addje: A('Review Journal Entries for Addition Transactions'),
  ma: A('Mass Additions'),
  imp: A('How Fixed Asset Mass Additions Import Data Is Processed'),
  q: A('How Mass Additions Queues Are Set'),
  split: A('Split Mass Additions'),
  hmerge: A('How You Merge Mass Additions'),
  merge: A('Merge Mass Additions'),
  posted: A('How Posted Mass Additions Are Processed'),
  ap: A('How Payables Source Lines Are Imported'),
  dpost: A('How to Default Asset Status to Post for Payables Invoice Lines'),
  rcv: A('Overview of Assets Added Upon Receipt'),
  rcvimp: A('How Oracle Receiving Source Lines Are Imported'),
  rexp: A('Example of Creating an Expense Asset at Receipt'),
  rinv: A('Example of Creating an Inventory Asset at Receipt'),
  pc: A('How Project Costing Source Lines Are Imported'),
  gasb: A('Guidelines for Allowing an Expense Type Account as the Asset Clearing Account for GASB 34'),
  legacy: A('Convert Assets from a Legacy System'),
  prep: A('Prepare Source Lines in an Integrated Workbook'),
  gbook: A('Guidelines for Changing an Asset Book During Source Line Preparation'),
  cbook: A('Change the Asset Book During Source Line Preparation'),
  fixp: A('Fix Posting Errors'),
  sec: A('How Assets Added Through Oracle Payables Are Cleared in Secondary Ledgers'),
  secex: A('Example of Primary and Secondary Clearing Accounts Reconciliation for Oracle Payables Asset Additions'),
  rcinit: A('How You Initialize Balances for New Reporting Currencies'),
  rcg: A('Guidelines for Initializing Balances'),
  direct: A('How to Perform Direct Asset Transactions in Secondary Ledger Tax Books with a Different Currency'),
  vcur: A('How can I view asset information in another currency?'),
  vacc: A('How can I view accounting information in another currency?'),
  when: A('When does Oracle Assets convert transactions into the reporting currency?'),
};

FFA.topics['fa-1b-1'] = T(['cons', 'cip', 'draft', 'exp', 'wb', 'addje'], c => ({
  learn: `<ul><li>The two ways to add assets, and when to use the page or a spreadsheet.</li><li>The difference between capitalized, CIP and expensed assets.</li><li>Saving an addition as a draft.</li></ul>`,
  usecases: `<ul><li>Vision India buys one generator for cash and enters it directly.</li><li>Vision US records low-cost laptops that it tracks but doesn't depreciate.</li></ul>`,
  concept: `<p>You add an asset either <b>manually</b> or through <b>mass additions</b>. A manual addition uses the Add Assets page, usually for one asset, or a spreadsheet, usually for several${c('cons')}.</p>
    <p>Asset types:</p><ul><li><b>Capitalized:</b> depreciates once placed in service${c('addje')}.</li>
    <li><b>[[CIP asset|CIP]] (construction in process):</b> collects material and labour costs while you build it. It doesn't depreciate until you place it in service. CIP can be tracked in Assets or in detail in Projects${c('cip')}.</li>
    <li><b>Expensed:</b> recorded in an expensed category, whose Capitalize checkbox is off, so it never depreciates${c('exp')}.</li></ul>`,
  process: `<ol><li>On the Assets page, open the Add Asset panel tab and choose the Asset Type${c('exp')}.</li>
    <li>Enter the required details. For an expensed asset, pick an expensed category that is assigned to the book${c('exp')}.</li>
    <li>Click <b>Save</b> to keep a draft, or <b>Submit</b> to process it${c('draft')}.</li>
    <li>For many assets, use the Add Assets in Spreadsheet task. Submit it, optionally running Post Mass Additions automatically${c('wb')}.</li></ol>`,
  accounting: `<p>A capitalized addition debits Asset Cost and credits Asset Clearing. Depreciation then debits Depreciation Expense and credits Accumulated Depreciation${c('addje')}. CIP and expensed assets don't depreciate${c('cip')}${c('exp')}.</p>`,
  config: `<table><tr><th>Choice</th><th>Effect</th></tr>
    <tr><td>Asset Type: Capitalized</td><td>Depreciates from the date placed in service${c('addje')}</td></tr>
    <tr><td>Asset Type: CIP</td><td>No depreciation until placed in service${c('cip')}</td></tr>
    <tr><td>Asset Type: Expensed</td><td>Needs an expensed category (Capitalize off) assigned to the book${c('exp')}</td></tr>
    <tr><td>Save vs Submit</td><td>Save keeps a draft; Submit processes${c('draft')}</td></tr></table>`,
  flow: [['Add Asset panel tab', 'Choose the asset type'], ['Enter details', 'Category, cost, assignment'], ['Save', 'Draft'], ['Submit', 'Asset added']],
  example: `<p>Vision US receives 20 laptops below its capitalization policy. The asset accountant adds them with Asset Type Expensed in an expensed category assigned to the US corporate book. They're tracked but never depreciated${c('exp')}.</p>`,
  gotchas: `<ul><li>An expensed category must be assigned to the asset book before you add an expensed asset${c('exp')}.</li>
    <li>CIP assets start depreciating only once placed in service${c('cip')}.</li></ul>`,
  reports: `<p>Review posted additions on Asset Inquiry and in the addition journal entries${c('addje')}.</p>`,
  security: `<p>Only users with access to the asset book can add assets to it (see 1A.1).</p>`,
  takeaways: `<ul><li>Manual: page or spreadsheet. Otherwise mass additions.</li><li>Capitalized depreciates; CIP and expensed don't.</li><li>Save means draft.</li></ul>`,
}));

FFA.topics['fa-1b-2'] = T(['ma', 'imp', 'q', 'split', 'hmerge', 'merge', 'posted', 'ap', 'dpost'], c => ({
  learn: `<ul><li>The conditions a Payables invoice line must meet to reach Assets.</li><li>Mass addition queues and what Post Mass Additions does with each.</li><li>Splitting, merging, adding to an existing asset, and auto-defaulting to Post.</li></ul>`,
  usecases: `<ul><li>Vision US pays an invoice for three PCs and wants three assets.</li><li>Vision India wants the GST line merged into the machine it belongs to.</li></ul>`,
  concept: `<p>Payables' <b>Create Mass Additions</b> process sends eligible invoice line distributions and their discount lines to Assets. It never sends the same line twice, however often you run it${c('ap')}. The lines wait in the mass additions table, separate from the main asset tables, until reviewed${c('ma')}.</p>
    <p>Each [[Mass addition|mass addition]] sits in a <b>queue</b> that describes its status. The queue changes as you work on the line${c('q')}.</p>`,
  process: `<ol><li>In Payables, run Create Mass Additions${c('ma')}.</li>
    <li>In Assets, review the lines on the Additions infotile or in the Prepare Source Lines spreadsheet. Add the category, assignments and depreciation details${c('imp')}.</li>
    <li>Optionally split, merge, adjust the cost, or add a line to an existing asset as a cost adjustment${c('imp')}.</li>
    <li>Set ready lines to Post, open Ready to Post on the Additions infotile and click Post All${c('imp')}.</li>
    <li>If posting fails, read the log and fix the rows from the Exceptions link (queue Error), then resubmit${c('imp')}.</li></ol>`,
  accounting: `<p>Payables sends foreign currency lines converted to the ledger currency, and Assets accounts the ledger amount. Example: an invoice of EUR 4,000 at 1.25 becomes an asset cost of USD 5,000: DR Asset Cost 5,000, CR Asset Clearing 5,000${c('ap')}.</p>`,
  config: `<table><tr><th>Queue</th><th>Set by</th><th>Post Mass Additions does</th></tr>
    <tr><td>New</td><td>Assets, when the line arrives</td><td>Nothing; stays New${c('q')}${c('posted')}</td></tr>
    <tr><td>On Hold / user-defined</td><td>You</td><td>Nothing${c('posted')}</td></tr>
    <tr><td>Post</td><td>You, or defaulted (see below)</td><td>Creates a new asset → Posted${c('posted')}</td></tr>
    <tr><td>Cost Adjustment</td><td>Assets after Add to Asset</td><td>Adds the cost to an existing asset → Posted${c('posted')}</td></tr>
    <tr><td>Merged</td><td>Assets on merge</td><td>→ Posted${c('posted')}</td></tr>
    <tr><td>Split</td><td>Assets on split</td><td>Nothing; the original stays as an audit trail${c('posted')}${c('split')}</td></tr>
    <tr><td>Delete</td><td>You</td><td>Nothing${c('posted')}</td></tr></table>
    <table><tr><th>Invoice line condition for Create Mass Additions</th></tr>
    <tr><td>Charged to an account set up as an asset category's asset clearing or CIP clearing account, or to an expense account with Track as Asset enabled${c('ap')}</td></tr>
    <tr><td>Invoice approved and the distribution posted to General Ledger, with a GL date on or before the process date${c('ap')}</td></tr>
    <tr><td>Payables business unit tied to the same ledger as the corporate book${c('ap')}</td></tr></table>`,
  flow: [['Payables', 'Create Mass Additions'], ['Queue New', 'Prepare: category, location, accounts'], ['Split / merge / add to asset', 'Optional'], ['Queue Post', 'Post Mass Additions'], ['Posted', 'Asset exists']],
  example: `<p>Vision US invoice 2000 has one line: 3 PCs, USD 3,000. Splitting it creates three New lines of 1 unit and USD 1,000 each, and the original moves to Split${c('split')}.</p>
    <p>A separate tax line of USD 67 is merged into a USD 5,000 PC line. The parent goes On Hold with a merged cost of USD 5,067, and the tax line goes to Merged. With <b>Sum Units</b> checked, the asset takes both lines' units and distributions. Unchecked, it keeps only the parent's${c('merge')}.</p>`,
  gotchas: `<ul><li>A split line can't become an asset${c('split')}. A merged child line can't either${c('merge')}.</li>
    <li>You can undo a merge and redo it as often as needed${c('hmerge')}.</li>
    <li>With several corporate books, always give the asset book on Payables invoices. Mass additions can't be resent to a different book${c('ap')}.</li>
    <li>Default status to Post (asset book, Invoice Rules tab) posts lines automatically once category, location and depreciation account are defaulted. Don't use it where additions need approval, where required descriptive flexfields must be entered, or with segregation of duties${c('dpost')}.</li>
    <li>To opt a category out, use Suppress defaulting status to Post for Payables invoice lines on the category's Accounts tab${c('dpost')}.</li>
    <li>When the corporate book is missing from the Post Mass Additions list of values: there are no lines in Post, the book isn't effective for the lines, or Calculate Depreciation errored or is running${c('posted')}.</li></ul>`,
  reports: `<p>The Create Mass Additions report shows both foreign and ledger currency amounts${c('ap')}. The Post Mass Additions log shows the rows that failed${c('imp')}.</p>`,
  security: `<p>The Accounting Class Usage definitions in Subledger Accounting decide which Payables line types are interfaced to Assets${c('ap')}.</p>`,
  takeaways: `<ul><li>Only approved, GL-posted lines on clearing accounts (or Track as Asset) go to Assets.</li><li>Only Post and Cost Adjustment lines change assets.</li><li>Split by units; merge tax, freight and discount lines into their asset.</li></ul>`,
}));

FFA.topics['fa-1b-3'] = T(['rcv', 'rcvimp', 'rexp', 'rinv', 'pc', 'gasb'], c => ({
  learn: `<ul><li>Creating assets when goods are received, before the invoice arrives.</li><li>How Project Costing hands capitalized assets to Assets.</li><li>Expense-type clearing accounts for GASB 34 secondary ledgers.</li></ul>`,
  usecases: `<ul><li>Vision US wants depreciation to start the day a forklift is received.</li><li>Vision India builds a plant in Project Costing and capitalizes it on completion.</li></ul>`,
  concept: `<p><b>Assets at receipt:</b> items with destination type Expense can be capitalized and placed in service as soon as they're received, so depreciation starts without waiting for the invoice${c('rcv')}. The Transfer Receipts to Mass Additions process then:</p>
    <ul><li>Sends the estimated receipt cost to the corporate book of the receiving inventory organization, using the receipt date as the in-service date.</li>
    <li>Takes the category from the item and the location from the ship-to mapping.</li>
    <li>Carries the serial number across${c('rcv')}.</li></ul>
    <p>When the matched invoice is accounted, freight, miscellaneous, nonrecoverable tax and invoice price variances follow as cost adjustments${c('rcv')}. Recoverable tax isn't transferred to Assets${c('rexp')}.</p>
    <p><b>From Project Costing:</b> you collect CIP costs in Projects, capitalize them as asset lines, and run Transfer Assets to Oracle Fusion Assets. Each asset's lines are merged into one parent mass addition. The parent goes to Post if the asset was fully defined, or to New if you still need to complete it${c('pc')}.</p>`,
  process: `<ol><li>Item setup: Create Fixed Asset = At Receipt; Enable Asset Tracking = Full Lifecycle or Not Tracked; Accrue At Receipt selected; and the inventory organization linked to a corporate book${c('rcvimp')}.</li>
    <li>Create the purchase order (destination Expense or Inventory) after the opt-in cut-off date, then receive the goods${c('rcvimp')}.</li>
    <li>Run the cost and receipt accounting jobs, then Transfer Receipts to Mass Additions. The user needs the Cost Accountant role${c('rcvimp')}.</li>
    <li>Prepare and post the source lines in Assets${c('rexp')}.</li>
    <li>When the matched invoice is fully accounted, run the jobs again. Variances arrive as cost adjustments: merged into the line if it's still New or On Hold, or added with Add to Asset if it's already posted${c('rcvimp')}.</li></ol>`,
  accounting: `<p>Receipt to Expense example: items of 1,000 and 4,000 with nonrecoverable tax and invoice price variance become two assets of 1,305 and 5,220. Each is DR Asset Cost, CR Asset Cost Clearing. Recoverable tax isn't included${c('rexp')}.</p>
    <p>The PO charge account can be the asset clearing account or another charge account. It's credited as asset clearing when the asset entries post${c('rexp')}${c('rinv')}.</p>`,
  config: `<table><tr><th>Setting</th><th>Where</th><th>Value</th></tr>
    <tr><td>Create Fixed Asset</td><td>Item, Service</td><td>At Receipt${c('rcvimp')}</td></tr>
    <tr><td>Enable Asset Tracking</td><td>Item, Service</td><td>Full Lifecycle or Not Tracked${c('rcvimp')}</td></tr>
    <tr><td>Asset Category</td><td>Item, Purchasing</td><td>Default category for the mass addition${c('rexp')}</td></tr>
    <tr><td>Destination Type</td><td>Purchase order</td><td>Expense or Inventory${c('rcvimp')}</td></tr></table>`,
  flow: [['Receive goods', 'Receipt accounted'], ['Transfer Receipts to Mass Additions', 'Asset in service at receipt date'], ['Invoice matched and accounted', 'Variances, freight, nonrecoverable tax'], ['Transfer again', 'Cost adjustment to the asset']],
  example: `<p>Vision US receives a forklift on 10 March into an organization tied to the US corporate book. Transfer Receipts to Mass Additions creates the line with 10 March as the in-service date. When the invoice arrives with freight, the freight is added to the posted asset with Add to Asset${c('rcv')}${c('rcvimp')}.</p>`,
  gotchas: `<ul><li>Only receipts not based on a project are transferred to Assets${c('rcvimp')}.</li>
    <li>Receiving lines can't be merged into lines already in the Post queue${c('rcvimp')}.</li>
    <li>From Projects, the in-service date must be in the current or a prior Assets period. Summarized CIP costs must be interfaced to General Ledger, and a CIP asset must be linked to the line${c('pc')}.</li>
    <li>Merged children from Projects need no queue change${c('pc')}.</li>
    <li>GASB 34: when the invoice is expensed in the primary ledger but must be an asset in the secondary ledger, either map the expense account to asset clearing with an SLA mapping set, or use Allow Invoices in Tax Book. The second option needs the tax book in lookup ORA_FA_ALLOW_TAX_SOURCE_LINES and is set up before any assets exist${c('gasb')}.</li></ul>`,
  reports: `<p>Review Receipt Accounting Distributions and Review Cost Accounting Distributions are optional runs that show the journal entries${c('rcvimp')}.</p>`,
  security: `<p>Running the receipt transfer jobs needs the Cost Accountant role${c('rcvimp')}.</p>`,
  takeaways: `<ul><li>At-receipt assets start depreciating on the receipt date.</li><li>Invoice differences follow as cost adjustments.</li><li>Projects sends one merged parent per asset.</li></ul>`,
}));

FFA.topics['fa-1b-4'] = T(['legacy', 'imp', 'prep', 'gbook', 'cbook', 'ma'], c => ({
  learn: `<ul><li>A full legacy conversion: load, verify, post, depreciate, copy to tax books.</li><li>Preparing many source lines in a workbook.</li><li>Moving lines to the right corporate book.</li></ul>`,
  usecases: `<ul><li>Vision Gulf brings 500 assets from its old system at go-live.</li><li>A Payables line landed in the wrong US corporate book.</li></ul>`,
  concept: `<p>A conversion loads mass additions from the legacy system and then posts them. Plan it carefully, because a conversion can't be undone${c('ma')}.</p>
    <p>You can load lines with the Create Asset Additions spreadsheet or with the Fixed Asset Mass Additions Import (file-based) template. The template has these tabs: FA_MASS_ADDITIONS for the asset, FA_MASSADD_DISTRIBUTIONS for the assignments, and FA_MC_MASS_RATES for reporting currencies${c('imp')}.</p>`,
  process: `<ol><li><b>Load:</b> Add Assets in Spreadsheet, pick the book and asset type, enter the assets and submit${c('legacy')}.</li>
    <li><b>Verify:</b> on Prepare Source Lines, search the lines, then Prepare All to edit them in a spreadsheet${c('legacy')}${c('prep')}.</li>
    <li><b>Post:</b> set lines to Post and choose Submit and Post Mass Additions, or Post All from the infotile. Check the Post Mass Additions report${c('legacy')}.</li>
    <li><b>Check:</b> run the Asset Additions Report for method, life, in-service date, cost and accumulated depreciation. Fix with Change Financial Details or mass adjustments. Use What-if Analysis to check projected expense${c('legacy')}.</li>
    <li><b>Depreciate:</b> run Calculate Depreciation for the conversion period and check the Journal Entry Reserve Ledger report${c('legacy')}.</li>
    <li><b>Clean up:</b> run Delete Mass Additions${c('legacy')}.</li>
    <li><b>Tax books:</b> Copy from Corporate. Use Perform Initial Mass Copy if you're importing into the last period of the prior fiscal year, or Perform Periodic Mass Copy for the first period of the current year${c('legacy')}.</li></ol>`,
  accounting: `<p>Converted assets bring their cost and accumulated depreciation. Check that the totals for each asset account are correct before running depreciation${c('legacy')}.</p>`,
  config: `<table><tr><th>Action</th><th>Allowed for</th></tr>
    <tr><td>Change Book</td><td>Payables invoice lines and lines from the Mass Additions Import template${c('gbook')}</td></tr>
    <tr><td>Not allowed</td><td>Lines from Projects, Add Asset page or Create Asset Additions spreadsheet; split lines; merged children (changing the parent moves them); cost adjustment lines${c('gbook')}</td></tr></table>`,
  flow: [['Load', 'Spreadsheet or FBDI'], ['Verify', 'Prepare Source Lines'], ['Post', 'Post Mass Additions'], ['Check and depreciate', 'Additions report; reserve ledger'], ['Copy to tax books', 'Initial or periodic mass copy']],
  example: `<p>Vision Gulf loads 500 assets into its corporate book, posts them and runs the Asset Additions Report. It fixes three wrong lives with Change Financial Details, runs depreciation and checks the Journal Entry Reserve Ledger report. Finally it runs Delete Mass Additions${c('legacy')}.</p>`,
  gotchas: `<ul><li>In the import template, don't reorder or delete columns. You can hide the ones you don't use${c('imp')}.</li>
    <li>Changing the book (Change Book action) moves the line to queue Book Changed. Complete the required fields, then set it to Post${c('gbook')}${c('cbook')}.</li>
    <li>You can change only to another corporate book of the same primary ledger${c('gbook')}.</li>
    <li>Tax books should start their first period at the same time as the corporate book${c('legacy')}.</li></ul>`,
  reports: `<p>Use the Post Mass Additions report, the Asset Additions Report and the Journal Entry Reserve Ledger report${c('legacy')}.</p>`,
  security: `<p>Workbooks use desktop integration for Excel and sign in with your Fusion credentials${c('legacy')}.</p>`,
  takeaways: `<ul><li>A conversion can't be undone, so verify before depreciating.</li><li>Use initial or periodic mass copy depending on the conversion period.</li><li>Change Book works only for Payables and import lines.</li></ul>`,
}));

FFA.topics['fa-1b-5'] = T(['fixp', 'imp', 'posted'], c => ({
  learn: `<ul><li>Finding which mass additions failed to post and why.</li><li>Correcting and resubmitting.</li></ul>`,
  usecases: `<ul><li>Post All for Vision India ended in warning, and 12 of 400 lines didn't become assets.</li></ul>`,
  concept: `<p>Post Mass Additions reports, line by line, what succeeded and what failed. You correct the failed source lines and run the process again${c('fixp')}.</p>`,
  process: `<ol><li>Open the log of the Post Mass Additions process${c('fixp')}.</li>
    <li>In the Post Mass Additions Execution Report section, note the failed source lines${c('fixp')}.</li>
    <li>Correct them directly, or from the Exceptions link (queue Error) with Prepare All to a spreadsheet. Set the corrected lines to Post${c('imp')}.</li>
    <li>Resubmit Post Mass Additions, and repeat until every row posts${c('imp')}${c('fixp')}.</li></ol>`,
  accounting: `<p>Failed lines create no asset and no accounting until they post${c('posted')}.</p>`,
  config: `<table><tr><th>Symptom</th><th>Fix</th></tr>
    <tr><td>Book not in the list of values: no lines in Post</td><td>Set the ready lines to Post${c('posted')}</td></tr>
    <tr><td>Book not effective for the lines</td><td>Check the book's effective dates on Edit Book${c('posted')}</td></tr>
    <tr><td>Calculate Depreciation errored</td><td>Fix and rerun it, then post${c('posted')}</td></tr>
    <tr><td>Calculate Depreciation running</td><td>Wait for it to finish, then post${c('posted')}</td></tr></table>`,
  flow: [['Post Mass Additions', 'Warning or error'], ['Log', 'Execution Report section'], ['Fix lines', 'Queue Post'], ['Resubmit', 'Until all post']],
  example: `<p>Vision India's log lists 12 lines with no location. The asset accountant opens Exceptions, chooses Prepare All, adds the locations, sets the lines to Post and clicks Submit and Post Mass Additions${c('imp')}.</p>`,
  gotchas: `<ul><li>You can't post while Calculate Depreciation is running for the corporate book${c('posted')}.</li></ul>`,
  reports: `<p>The Execution Report section of the log is the place to start${c('fixp')}.</p>`,
  security: `<p>Same access as additions.</p>`,
  takeaways: `<ul><li>Read the log, fix the lines, post again.</li></ul>`,
}));

FFA.topics['fa-1b-6'] = T(['sec', 'secex', 'rcinit', 'rcg', 'direct', 'vcur', 'vacc', 'when'], c => ({
  learn: `<ul><li>How a Payables asset invoice is cleared in a [[Secondary ledger|secondary ledger]] tax book.</li><li>Adding a new [[Reporting currency|reporting currency]] to a book that already has assets.</li><li>Direct transactions in a different-currency tax book.</li></ul>`,
  usecases: `<ul><li>Vision Gulf adds a USD reporting currency to its AED asset book after go-live.</li><li>Vision US keeps a tax book in a secondary ledger in another currency.</li></ul>`,
  concept: `<p>In the secondary ledger, Assets uses the same conversion rate as the Payables invoice accounting. Payables clearing and Assets cost are therefore equal, and the clearing account fully clears${c('sec')}.</p>
    <p>Assets converts transactions for reporting currencies at the journal entry level when they're submitted. If only the currency differs and the chart of accounts is the same, use a reporting currency rather than a secondary ledger${c('when')}.</p>`,
  process: `<ol><li><b>New reporting currency on an existing book:</b> make the initialization period the one after the latest open period. Initialize right after opening the new period, with no new transactions or depreciation in it, and account everything in the closed period first${c('rcinit')}.</li>
    <li>Run Translate Asset Transactions to Reporting Currency, phase 1${c('rcinit')}.</li>
    <li>Run Load Interface File for Import with the .zip of rates or costs${c('rcinit')}.</li>
    <li>Run the same process, phase 2${c('rcinit')}.</li>
    <li>Check balances on Asset Inquiry with the Currency menu${c('rcinit')}${c('vcur')}.</li></ol>`,
  accounting: `<p>Example: a EUR 1,000 invoice is accounted at CAD 1,563.45 in the primary ledger and USD 1,420.70 in the secondary ledger. The corporate book debits Cost CAD 1,563.45 and credits Cost Clearing. After Perform Periodic Mass Copy, the tax book debits Cost USD 1,420.70 and credits Cost Clearing. Clearing nets to zero in both ledgers${c('secex')}.</p>
    <p>Initializing a reporting currency creates no accounting entries. Enter the opening balances in General Ledger yourself. New transactions after that are accounted in the reporting currency${c('rcg')}.</p>`,
  config: `<table><tr><th>Template tab</th><th>Use</th></tr>
    <tr><td>FA_MC_MASS_RATES (Mass Additions Import)</td><td>Tax book cost or rate, using the Secondary Ledger Tax Book column${c('direct')}</td></tr>
    <tr><td>FA_ADJ_RATES_INT_V (Mass Adjustments Import)</td><td>Rates for adjustments and invoice additions${c('direct')}</td></tr></table>`,
  flow: [['Payables invoice', 'Primary and secondary accounting'], ['Corporate book', 'Asset added'], ['Mass copy', 'Tax book in secondary ledger at the same rate'], ['Clearing', 'Nets to zero in both ledgers']],
  example: `<p>Vision Gulf (AED) adds a USD reporting currency in Mar-26. It closes Feb-26, accounts all transactions, and opens Mar-26 without entering anything. It runs phase 1, loads the rates file, runs phase 2, then enters the USD opening balances in General Ledger${c('rcinit')}${c('rcg')}.</p>`,
  gotchas: `<ul><li>Balances can't be initialized for books with leased or group assets${c('rcg')}.</li>
    <li>Every asset in the book needs a rate or cost. If one is missing, phase 2 errors, and you purge the data with Purge Interface Tables and reload${c('rcg')}.</li>
    <li>When both cost and rate are given, the cost is used. UI and spreadsheet transactions use daily rates only${c('direct')}.</li>
    <li>Don't edit assets loaded by file import in the spreadsheets or edit pages. Purge and reimport instead${c('direct')}.</li></ul>`,
  reports: `<p>To view converted accounting, open Asset Inquiry > Transactions > View Accounting and pick the reporting ledger${c('vacc')}.</p>`,
  security: `<p>Asset books are secured by book; see 1A.1.</p>`,
  takeaways: `<ul><li>The secondary ledger uses the Payables rate, so clearing clears.</li><li>A new reporting currency is a two-phase translate with a load in between, and needs manual GL opening balances.</li></ul>`,
}));
})();
