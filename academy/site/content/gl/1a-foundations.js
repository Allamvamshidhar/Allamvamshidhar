// Section 1A: GL foundations. Concept-first topics that the rest of the GL module builds on.
(function () {
const I = 'https://docs.oracle.com/en/cloud/saas/financials/26d/faigl/', U = 'https://docs.oracle.com/en/cloud/saas/financials/26d/faugl/';
const SRC = {
  cycle: { label: 'Using General Ledger 26D › Example of an Accounting Cycle', url: U + 'example-of-an-accounting-cycle.html#s20029725' },
  prevent: { label: 'Using General Ledger 26D › How to Prevent a General Ledger Period from Closing When Open Subledger Periods Exist', url: U + 'how-to-prevent-a-general-ledger-period-from-closing-when-open.html#s20072027' },
  es: { label: 'Implementing Enterprise Structures and GL 26D › Overview of Enterprise Structures', url: I + 'overview.html#s20029802' },
  subl: { label: 'Implementing Enterprise Structures and GL 26D › Ledgers and Subledgers', url: I + 'ledgers-and-subledgers.html#s20027934' },
  psr: { label: 'Implementing Enterprise Structures and GL 26D › Primary Ledgers, Secondary Ledgers, and Reporting Currencies', url: I + 'primary-ledgers-secondary-ledgers-and-reporting-currencies.html#s20031971' },
  lebu: { label: 'Implementing Enterprise Structures and GL 26D › Ledgers, Legal Entities, Balancing Segments, and Business Units', url: I + 'ledgers-legal-entities-balancing-segments-and-business-units.html#s20027872' },
  coa: { label: 'Implementing Enterprise Structures and GL 26D › Chart of Accounts', url: I + 'chart-of-accounts.html#s20027886' },
  coac: { label: 'Implementing Enterprise Structures and GL 26D › Chart of Accounts Components', url: I + 'chart-of-accounts-components.html#s20030163' },
  cal: { label: 'Implementing Enterprise Structures and GL 26D › Accounting Calendar Options', url: I + 'accounting-calendar-options.html#s20030088' },
  cur: { label: 'Implementing Enterprise Structures and GL 26D › Considerations for Defining Currencies', url: I + 'considerations-for-defining-currencies.html#s20033496' },
  opts: { label: 'Implementing Enterprise Structures and GL 26D › Specify Ledger Options', url: I + 'specify-ledger-options.html#s20032251' },
  rapid: { label: 'Implementing Enterprise Structures and GL 26D › How Charts of Accounts, Ledgers, Legal Entities, and Business Units Are Created Using Spreadsheets', url: I + 'how-charts-of-accounts-ledgers-legal-entities-and-business-units.html#s20035557' },
  thick: { label: 'Implementing Enterprise Structures and GL 26D › Thick Versus Thin General Ledger', url: I + 'thick-versus-thin-general-ledger.html#s20030207' },
};
// Each topic cites a subset of SRC; numbers follow the order of that topic's own list.
const cites = keys => { const c = k => `<a class="cite" href="${SRC[k].url}" target="_blank" rel="noopener" title="${SRC[k].label}">[${keys.indexOf(k) + 1}]</a>`; return { c, sources: keys.map(k => SRC[k]) }; };

// ---------- 1A.1 ----------
{ const { sources } = cites([]);
FFA.topics['gl-1a-1'] = {
  release: '26D',
  learn: `<ul><li>Debits and credits, and why every entry balances.</li><li>The five account types and where each one lands in the financial statements.</li><li>Accrual accounting vs cash accounting.</li><li>What a period and a trial balance are.</li></ul>
    <div class="note">This topic is general accounting, not Oracle-specific, so it has no Oracle citations. Everything after it maps these ideas to Fusion.</div>`,
  concept: `
    <h3>Double entry</h3>
    <p>Every business event changes at least two accounts by the same amount. One side is a <b>debit</b> (Dr), the other a <b>credit</b> (Cr). Total debits always equal total credits, which is how the books stay in balance.</p>
    <h3>The five account types</h3>
    <table><tr><th>Type</th><th>Examples</th><th>Increases with</th><th>Statement</th></tr>
      <tr><td>Asset</td><td>Bank, receivables, equipment</td><td>Debit</td><td>Balance sheet</td></tr>
      <tr><td>Liability</td><td>Payables, accrued liabilities, loans</td><td>Credit</td><td>Balance sheet</td></tr>
      <tr><td>Equity</td><td>Share capital, retained earnings</td><td>Credit</td><td>Balance sheet</td></tr>
      <tr><td>Revenue</td><td>Sales, interest income</td><td>Credit</td><td>Income statement</td></tr>
      <tr><td>Expense</td><td>Rent, salaries, utilities</td><td>Debit</td><td>Income statement</td></tr></table>
    <div class="note tip"><b>Memory aid</b>Assets and expenses grow on the left (debit). Liabilities, equity and revenue grow on the right (credit).</div>
    <h3>Accrual vs cash</h3>
    <p><b>Cash accounting</b> records income and costs when money moves. <b>Accrual accounting</b> records them when they are earned or incurred, even if no money has moved yet. Most companies, and the reporting standards they follow, use accruals. An <b>accrual</b> is an entry for a cost or income that belongs to this period but hasn't been invoiced or paid yet.</p>
    <h3>Periods and the trial balance</h3>
    <p>Books are kept in <b>periods</b>, usually months, that add up to a financial year. At any point you can list every account with its debit or credit balance: that list is the <b>trial balance</b>. If the debit and credit columns don't add up to the same total, something is wrong.</p>
    <p>At year end, income and expense balances are moved into <b>retained earnings</b> so the new year starts with zero profit. Balance sheet accounts carry forward.</p>`,
  accounting: `
    <p>Vision India Pvt Ltd in December 2026:</p>
    <table><tr><th>Event</th><th>Debit</th><th>Credit</th><th class="num">₹</th></tr>
      <tr><td>Rent for December, invoice arrives in January (accrual)</td><td>Rent expense</td><td>Accrued liabilities</td><td class="num">5,00,000</td></tr>
      <tr><td>Sells services to a customer on credit</td><td>Trade receivables</td><td>Sales revenue</td><td class="num">12,00,000</td></tr>
      <tr><td>Customer pays</td><td>Bank</td><td>Trade receivables</td><td class="num">12,00,000</td></tr>
      <tr><td>Pays the January rent invoice</td><td>Accrued liabilities</td><td>Bank</td><td class="num">5,00,000</td></tr></table>`,
  example: `
    <p>Trial balance of Vision India after the four events above (opening bank balance ₹20,00,000 from share capital):</p>
    <table><tr><th>Account</th><th class="num">Debit ₹</th><th class="num">Credit ₹</th></tr>
      <tr><td>11100 Bank</td><td class="num">27,00,000</td><td></td></tr>
      <tr><td>12100 Trade receivables</td><td class="num">0</td><td></td></tr>
      <tr><td>24100 Accrued liabilities</td><td></td><td class="num">0</td></tr>
      <tr><td>Share capital</td><td></td><td class="num">20,00,000</td></tr>
      <tr><td>41100 Sales revenue</td><td></td><td class="num">12,00,000</td></tr>
      <tr><td>62100 Rent expense</td><td class="num">5,00,000</td><td></td></tr>
      <tr><th>Total</th><th class="num">32,00,000</th><th class="num">32,00,000</th></tr></table>
    <p>Profit is ₹12,00,000 − ₹5,00,000 = ₹7,00,000, even though the rent was paid in a later month. That is accrual accounting at work.</p>`,
  gotchas: `<ul><li>Debit doesn't mean "bad" or "decrease". It's just the left side.</li><li>A balanced trial balance doesn't prove the books are right: an entry posted to the wrong expense account still balances.</li><li>Accruals made at month end are usually reversed at the start of the next month, so the real invoice isn't counted twice. Fusion automates this (see Journal reversals).</li></ul>`,
  takeaways: `<ul><li>Every entry balances: debits = credits.</li><li>Assets and expenses increase with debits; liabilities, equity and revenue with credits.</li><li>Accrual accounting records events when they happen, not when cash moves.</li><li>The trial balance lists all balances for a period; income and expenses roll into retained earnings at year end.</li></ul>`,
  sources,
};
}

// ---------- 1A.2 ----------
{ const { c, sources } = cites(['cycle', 'subl', 'prevent']);
FFA.topics['gl-1a-2'] = {
  release: '26D',
  learn: `<ul><li>How a transaction travels from Payables or Receivables into General Ledger.</li><li>The month-end steps in Fusion, in order.</li><li>How Fusion can stop a GL period closing while subledgers are still open.</li></ul>`,
  concept: `
    <p><b>The business idea.</b> Detailed work happens in specialised modules: suppliers' invoices in Payables, customer invoices in Receivables, assets in Assets. The general ledger holds the summary that becomes the financial statements.</p>
    <p><b>How Fusion does it.</b> Detail is captured in the [[Subledger|subledgers]] and periodically imported and posted to the ledger in summary or detail${c('subl')}. [[Subledger Accounting]] defines the accounting rules, creates the journal entries for subledger transactions and sends them to GL with an audit trail${c('subl')}.</p>
    <p>Oracle's own example of a month in GL runs through these tasks${c('cycle')}:</p>
    <ol>
      <li>Open the accounting period.</li>
      <li>Enter manual journals (standard, statistical, intercompany).</li>
      <li>Import journals from subledgers; fix or delete any that failed import and import again.</li>
      <li>Define and generate recurring and allocation journals.</li>
      <li>Review and edit unposted journals.</li>
      <li>Post journals, manually or automatically, and check the Posting Execution and Automatic Posting Execution reports for errors.</li>
      <li>Reverse journals as needed (accruals can reverse automatically when the next period opens).</li>
      <li>Revalue foreign currency balances.</li>
      <li>Translate subsidiary balances into the parent's currency.</li>
      <li>Consolidate the subsidiaries.</li>
      <li>Run financial reports and inquiries.</li>
      <li>Close the period and open the next one.</li></ol>`,
  flow: [['Subledgers', 'Payables, Receivables, Assets…'], ['Create Accounting', 'Subledger Accounting builds the journals'], ['Transfer to GL', 'Journals land in GL'], ['Post', 'Balances update'], ['Period end', 'Revalue, translate, consolidate'], ['Report and close', 'Financial statements, close period']],
  example: `
    <p><b>Vision India's December close</b>, following the cycle:</p>
    <table><tr><th>Working day</th><th>Who</th><th>What</th></tr>
      <tr><td>1 Dec</td><td>GL accountant</td><td>Opens Dec-26 (Nov-26 stays open until close)</td></tr>
      <tr><td>Daily</td><td>Payables, Receivables</td><td>Invoices and receipts accounted and sent to GL</td></tr>
      <tr><td>WD+1</td><td>GL accountant</td><td>Rent and utilities accruals; recurring journals for depreciation-style charges</td></tr>
      <tr><td>WD+2</td><td>Payables and Receivables</td><td>Close their periods once all transactions are accounted</td></tr>
      <tr><td>WD+3</td><td>GL accountant</td><td>Revalues the USD bank account; posts all journals; clears errors</td></tr>
      <tr><td>WD+4</td><td>Group finance</td><td>Translates Vision US (USD) and Vision Gulf (AED) results into INR and consolidates</td></tr>
      <tr><td>WD+5</td><td>Controller</td><td>Reviews reports, closes Dec-26</td></tr></table>`,
  config: `
    <h3>Stop GL closing while subledgers are open</h3>
    <p>On a primary ledger you can enable <b>Prevent General Ledger Period Closure When Open Subledger Periods Exist</b> in the Period Close section of <b>Specify Ledger Options</b> (Setup and Maintenance › Financials › General Ledger)${c('prevent')}. Once enabled, the GL period can't close if any of these exist${c('prevent')}:</p>
    <ul><li><b>Period status exception:</b> the period is still open in Assets, Cost Management, Payables, Project Foundation, Receivables or Revenue Management. Assets is excluded by default; you can exclude others through the lookup type <code>ORA_GL_INCLD_STRICT_PRD_CLOSE</code> (Manage General Ledger Lookup Values). This check doesn't apply to Intercompany.</li>
      <li><b>Transaction exceptions:</b> unprocessed or untransferred subledger transactions, pending rows in the GL interface, or unposted GL journals. These are always checked when the option is on.</li></ul>`,
  gotchas: `<ul>
    <li>Even without that option, you <b>can't close a GL period that has pending intercompany transactions</b> in statuses such as Approved, Error, Received, Sent or Transferred to provider/receiver GL${c('prevent')}.</li>
    <li>Subledger exclusions are set once and apply to every primary ledger that has the option enabled${c('prevent')}.</li>
    <li>Excluding a subledger skips only the period status check; its transaction exceptions are still checked${c('prevent')}.</li></ul>`,
  usecases: `<table><tr><th>Situation</th><th>Recommendation</th></tr>
    <tr><td>Auditors expect no reopening of closed periods</td><td>Enable the prevent-closure option so everything is accounted before GL closes${c('prevent')}</td></tr>
    <tr><td>A subledger closes on its own timetable (for example Revenue Management)</td><td>Exclude it from the period status check, keep transaction checks${c('prevent')}</td></tr></table>`,
  takeaways: `<ul><li>Subledgers hold the detail; Subledger Accounting turns it into journals; GL holds the summary.</li><li>Month end: open → enter/import → post → reverse → revalue → translate → consolidate → report → close.</li><li>The prevent-closure ledger option enforces "subledgers first, GL last".</li></ul>`,
  sources,
};
}

// ---------- 1A.3 ----------
{ const { c, sources } = cites(['subl', 'psr', 'lebu']);
FFA.topics['gl-1a-3'] = {
  release: '26D',
  learn: `<ul><li>The three sample companies used in every example in this course.</li><li>Why they need three primary ledgers instead of one.</li><li>Their chart of accounts, calendars and currencies.</li></ul>`,
  concept: `
    <p>Every example in this course uses one fictional group, so examples connect from topic to topic and module to module.</p>
    <table><tr><th>Company</th><th>Role</th><th>Company segment</th><th>Ledger currency</th><th>Calendar</th></tr>
      <tr><td><b>Vision India Pvt Ltd</b></td><td>Parent, Bengaluru</td><td>101</td><td>INR</td><td>April–March, monthly</td></tr>
      <tr><td><b>Vision US Inc</b></td><td>Subsidiary, Texas</td><td>201</td><td>USD</td><td>January–December, monthly</td></tr>
      <tr><td><b>Vision Gulf FZE</b></td><td>Subsidiary, Dubai</td><td>301</td><td>AED</td><td>January–December, monthly</td></tr></table>
    <h3>Why three ledgers?</h3>
    <p>Oracle says you need multiple ledgers when companies need different account structures, different accounting calendars or different ledger (functional) currencies${c('subl')}. Our group hits two of those:</p>
    <ul><li>Vision India's year runs April–March; the others run January–December (different calendars).</li>
      <li>Each keeps its books in local currency: INR, USD, AED (different currencies).</li></ul>
    <p>So each company gets its own <b>[[Primary ledger|primary ledger]]</b>. Oracle's guidance for subsidiaries in several countries is exactly this: one primary ledger per country with its local currency, chart of accounts, calendar and accounting method${c('psr')}${c('lebu')}.</p>
    <h3>Shared chart of accounts</h3>
    <p>All three use the same chart of accounts, so group reporting lines up: <b>Company – Cost centre – Account – Intercompany – Future</b>, for example <code>101-1100-62100-000-0000</code>.</p>
    <table><tr><th>Segment</th><th>Sample values</th></tr>
      <tr><td>Company</td><td>101 Vision India, 201 Vision US, 301 Vision Gulf</td></tr>
      <tr><td>Cost centre</td><td>0000 none, 1100 Administration, 1200 Sales, 1300 Finance</td></tr>
      <tr><td>Account</td><td>11100 Bank, 12100 Trade receivables, 21100 Trade payables, 24100 Accrued liabilities, 31100 Retained earnings, 41100 Sales revenue, 62100 Rent, 62200 Utilities</td></tr>
      <tr><td>Intercompany</td><td>000 none, or the trading partner's company value (101, 201, 301)</td></tr>
      <tr><td>Future</td><td>0000 (reserved for later use)</td></tr></table>
    <h3>Reporting to the parent</h3>
    <p>The parent reports in INR. Vision US and Vision Gulf results are converted to INR each month. Oracle offers <b>translation</b> or <b>[[Reporting currency|reporting currencies]]</b> for this${c('psr')}; which one we use, and why, is covered in the Translation topic.</p>`,
  example: `
    <p>How the same ₹/$/AED event looks across the group: each company pays one month's office rent.</p>
    <table><tr><th>Company</th><th>Journal line (Dr)</th><th class="num">Amount</th></tr>
      <tr><td>Vision India</td><td>101-1100-62100-000-0000</td><td class="num">₹5,00,000</td></tr>
      <tr><td>Vision US</td><td>201-1100-62100-000-0000</td><td class="num">$12,000</td></tr>
      <tr><td>Vision Gulf</td><td>301-1100-62100-000-0000</td><td class="num">AED 40,000</td></tr></table>
    <p>Same account 62100, same cost centre, different company value and ledger. Group reports can add them up once the US and UAE figures are in INR.</p>`,
  usecases: `<table><tr><th>If your group…</th><th>Then…</th></tr>
    <tr><td>Has subsidiaries in several countries reporting to local authorities</td><td>One primary ledger per country${c('lebu')}</td></tr>
    <tr><td>Only has sales offices abroad, all managed from head office</td><td>One primary ledger with a balancing segment value per legal entity; fewer ledgers means no consolidation needed${c('lebu')}</td></tr>
    <tr><td>Shares one chart of accounts and calendar across all companies</td><td>Can consolidate in a single ledger and report per company by balancing segment${c('subl')}</td></tr></table>`,
  gotchas: `<ul><li>Sharing a chart of accounts doesn't let companies share a ledger if their calendars or currencies differ${c('subl')}.</li><li>Company values (101, 201, 301) are balancing segment values; each is assigned to its legal entity (see Enterprise structure).</li></ul>`,
  takeaways: `<ul><li>Vision India (101, INR, Apr–Mar), Vision US (201, USD, Jan–Dec), Vision Gulf (301, AED, Jan–Dec).</li><li>Different calendars and currencies mean three primary ledgers.</li><li>One shared chart of accounts keeps group reporting consistent.</li></ul>`,
  sources,
};
}

// ---------- 1A.4 ----------
{ const { c, sources } = cites(['es', 'lebu', 'psr']);
FFA.topics['gl-1a-4'] = {
  release: '26D',
  learn: `<ul><li>The three ways every enterprise is structured: legal, management and functional.</li><li>How legal entities, ledgers, balancing segments and business units connect in Fusion.</li></ul><p>This is the big picture only. Setup is in <i>2A. Enterprise structure</i>.</p>`,
  concept: `
    <p>Oracle describes three structures in every enterprise${c('es')}:</p>
    <table><tr><th>Structure</th><th>Plain meaning</th><th>In Fusion</th></tr>
      <tr><td><b>Legal</b></td><td>The registered companies that own assets, employ people, pay tax and file accounts</td><td>[[Legal entity|Legal entities]]</td></tr>
      <tr><td><b>Management</b></td><td>How leadership runs and measures the business: divisions, lines of business, profit and cost centres</td><td>Divisions, [[Business unit|business units]] and the chart of accounts</td></tr>
      <tr><td><b>Functional</b></td><td>Teams by what they do: sales, manufacturing, finance</td><td>Departments and organisations</td></tr></table>
    <h3>How the pieces connect</h3>
    <ul>
      <li><b>Legal entities are assigned to ledgers</b>, primary and secondary${c('lebu')}.</li>
      <li><b>[[Balancing segment|Primary balancing segment values]] are assigned to legal entities</b> first; then extra values can be assigned to the ledger itself for non-legal-entity entries such as adjustments${c('lebu')}.</li>
      <li><b>Business units</b> must be connected to a primary ledger and a default legal entity, and can record transactions across legal entities${c('lebu')}.</li>
      <li>A primary ledger can have <b>[[Secondary ledger|secondary ledgers]]</b> and <b>reporting currencies</b> attached for other accounting or currency views${c('lebu')}${c('psr')}.</li></ul>`,
  flow: [['Enterprise', 'Vision Group'], ['Legal entity', 'Vision India Pvt Ltd'], ['Balancing segment value', 'Company 101'], ['Primary ledger', 'Vision India INR'], ['Business unit', 'Vision India BU: Payables, Receivables']],
  example: `
    <table><tr><th>Legal entity</th><th>Balancing segment value</th><th>Primary ledger</th><th>Business unit</th></tr>
      <tr><td>Vision India Pvt Ltd</td><td>101</td><td>Vision India INR</td><td>Vision India BU</td></tr>
      <tr><td>Vision US Inc</td><td>201</td><td>Vision US USD</td><td>Vision US BU</td></tr>
      <tr><td>Vision Gulf FZE</td><td>301</td><td>Vision Gulf AED</td><td>Vision Gulf BU</td></tr></table>
    <p>When a Vision India Payables clerk enters a supplier invoice in <i>Vision India BU</i>, the accounting goes to the <i>Vision India INR</i> ledger with company 101, which belongs to legal entity <i>Vision India Pvt Ltd</i>.</p>`,
  gotchas: `<ul><li>A balancing segment value must be assigned to a legal entity before values are assigned directly to the ledger${c('lebu')}.</li><li>The same primary balancing segment value can be assigned to more than one ledger; the Balancing Segment Value Assignments report shows assignments across accounting setups so you can spot errors${c('lebu')}.</li><li>The management structure doesn't have to mirror the legal one${c('es')}.</li></ul>`,
  takeaways: `<ul><li>Legal → legal entities; management → divisions, business units, chart of accounts; functional → departments.</li><li>Legal entity ↔ balancing segment value ↔ ledger ↔ business unit is the chain every transaction follows.</li></ul>`,
  sources,
};
}

// ---------- 1A.5 ----------
{ const { c, sources } = cites(['lebu', 'subl', 'coa', 'coac', 'cal', 'cur', 'rapid', 'thick']);
FFA.topics['gl-1a-5'] = {
  release: '26D',
  learn: `<ul><li>The four building blocks of every Fusion ledger: chart of accounts, calendar, currency and accounting method.</li><li>Segments, value sets and segment labels in plain words.</li><li>Which choices are hard to change later.</li></ul>`,
  concept: `
    <p>Oracle creates a primary ledger by combining a <b>chart of accounts, accounting calendar, ledger currency and accounting method</b>${c('lebu')}. The ledger then sets these for its subledgers too${c('subl')}. Practitioners call these "the 4 C's"; that nickname isn't Oracle's.</p>
    <h3>1. Chart of accounts</h3>
    <p>The [[Chart of accounts|chart of accounts]] is the shape of every account string. It's made of <b>[[Segment|segments]]</b> (company, cost centre, account…), each with a <b>[[Value set|value set]]</b> that holds the allowed values${c('coa')}. A full string such as <code>101-1100-62100-000-0000</code> is an <b>[[Account combination|account combination]]</b>${c('coa')}.</p>
    <p><b>[[Segment label|Segment labels]]</b> tell Fusion what a segment means${c('coa')}:</p>
    <table><tr><th>Label</th><th>What it does</th><th>Required?</th></tr>
      <tr><td>Primary balancing</td><td>Every journal must balance for each value (usually company). Second and third balancing labels also exist.</td><td>Yes</td></tr>
      <tr><td>Natural account</td><td>Sets the account type: asset, liability, expense, revenue or equity</td><td>Yes</td></tr>
      <tr><td>Cost center</td><td>Groups costs by function; needed for Assets and for Expenses approval limits</td><td>Optional (required for those uses)</td></tr>
      <tr><td>Intercompany</td><td>Segment used by intercompany balancing</td><td>Optional</td></tr></table>
    <p>Two kinds of rules protect it: <b>security rules</b> limit who can use which values, and <b>[[Cross-validation rule|cross-validation rules]]</b> stop invalid combinations being created${c('coa')}${c('coac')}.</p>
    <h3>2. Accounting calendar</h3>
    <p>The [[Accounting calendar|calendar]] defines the year and its periods. Fusion generates common calendars (monthly, weekly, 4-4-5, 4-5-4, 5-4-4, 4-week, quarterly, yearly) from a few options${c('cal')}. [[Adjusting period|Adjusting periods]] can be added at year end or quarter end${c('cal')}.</p>
    <h3>3. Currency</h3>
    <p>The ledger currency is what the books are kept in. Transactions in other currencies are converted into it. A currency code can't be changed once the currency is enabled${c('cur')}.</p>
    <h3>4. Accounting method</h3>
    <p>The [[Accounting method|subledger accounting method]] is the set of rules that turns subledger transactions into journals (the rapid implementation spreadsheet assigns the standard accrual method by default)${c('rapid')}. Details are in <i>1G. Subledger Accounting</i>.</p>`,
  config: `
    <table><tr><th>Choice</th><th>Why it matters</th><th>Change later?</th></tr>
      <tr><td>Value set validation</td><td>Only <b>Independent</b> validation is allowed for chart of accounts value sets; dependent value sets aren't supported${c('coa')}</td><td>Choose correctly up front</td></tr>
      <tr><td>Calendar start date</td><td>If you'll run translation, start a full year before the first translation period; translation can't run in the first calendar period, and earlier years can't be added once the first period is opened${c('cal')}</td><td>No</td></tr>
      <tr><td>Calendar options (start date, period frequency, adjusting periods, name format)</td><td>Hard to change once any period is open or future enterable${c('cal')}</td><td>Very difficult</td></tr>
      <tr><td>Currency code</td><td>Can't change after enabling${c('cur')}</td><td>No</td></tr></table>`,
  example: `
    <p>Vision India's four building blocks:</p>
    <table><tr><th>Block</th><th>Vision India choice</th><th>Reason</th></tr>
      <tr><td>Chart of accounts</td><td>Company–Cost centre–Account–Intercompany–Future; Company is primary balancing, Account is natural account, Cost centre has the cost center label, Intercompany has the intercompany label</td><td>Same chart for the whole group</td></tr>
      <tr><td>Calendar</td><td>Monthly, April–March, one adjusting period at year end; starts April 2025 so translation can run from April 2026</td><td>Indian financial year</td></tr>
      <tr><td>Currency</td><td>INR</td><td>Statutory books in rupees</td></tr>
      <tr><td>Accounting method</td><td>Standard accrual</td><td>Accrual-based reporting</td></tr></table>`,
  usecases: `<table><tr><th>Question</th><th>Guidance</th></tr>
    <tr><td>How detailed should the chart be?</td><td>A <b>thin</b> GL keeps few segments and values and leaves analysis to other systems; a <b>thick</b> GL captures many details and posts often. Most companies sit in between${c('thick')}.</td></tr>
    <tr><td>Do we need a cost centre segment?</td><td>Yes if you'll use Oracle Assets or Expenses approval limits${c('coa')}.</td></tr></table>`,
  gotchas: `<ul><li>Don't use names like SEGMENT1 as segment labels; use meaningful ones${c('coa')}.</li><li>Every segment value has a "post" setting, Yes by default${c('coa')}.</li><li>Fix the calendar before opening any period: once a period is open or future enterable you can't edit it${c('cal')}.</li></ul>`,
  takeaways: `<ul><li>A ledger = chart of accounts + calendar + currency + accounting method.</li><li>Primary balancing and natural account labels are mandatory.</li><li>Calendar start date and currency code are effectively permanent.</li></ul>`,
  sources,
};
}
})();
