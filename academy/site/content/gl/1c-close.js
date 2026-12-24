// Section 1C: Period close (gl-1c-1 to gl-1c-13).
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const SRC = {
  comp: S('faugl', 'Journal Entry Components'),
  postov: S('faugl', 'Overview of Journal Posting'),
  firstp: S('faugl', 'Overview of Opening First Period'),
  openp: S('faugl', 'Opening a Period'),
  prevent: S('faugl', 'How to Prevent a General Ledger Period from Closing When Open Subledger Periods Exist'),
  arch: S('faigl', 'Validating Accounting Data'),
  monitor: S('faugl', 'Overview of Close Monitor'),
  pcc: S('faugl', 'Period Close Components'),
  rtguide: S('faigl', 'Guidelines for Creating Conversion Rate Types'),
  daily: S('faugl', 'Enter Daily Rates Using the Daily Rates Spreadsheet'),
  upd: S('faugl', 'Update Currency Rates'),
  hist: S('faugl', 'When do I use historical rates?'),
  reval: S('faugl', 'Revaluation Process'),
  revalug: S('faugl', 'Overview of Revaluation Unrealized Gains or Losses'),
  revalms: S('faugl', 'Overview of Revaluation Tracking by Multiple Segments'),
  trans: S('faugl', 'Translation and Reporting Currencies'),
  transhow: S('faugl', 'How General Ledger Account Balances Are Translated'),
  transdel: S('faugl', 'How Translated Balances Are Deleted'),
  fx: S('faugl', 'Set Up FX Transfer and FX Revaluation'),
  fxex: S('faugl', 'Example of Income Statement Account Balance Transfer to FX Position Accounts and Revaluation'),
  consov: S('faugl', 'Overview of Consolidation Methods'),
  consro: S('faugl', 'Example of Reporting Only Consolidation Method'),
  consbt: S('faugl', 'Example of Balance Transfer Consolidation Method'),
  conspc: S('faugl', 'Reporting Only or Balance Transfer Consolidation Methods'),
  elim: S('faugl', 'Examples of Elimination Entries'),
  closov: S('faugl', 'Overview of Closing Journals'),
  closbs: S('faugl', 'How Closing Journals for Balance Sheet Accounts Are Created'),
  closis: S('faugl', 'How Closing Journals for Income Statement Accounts Are Created'),
  clearov: S('faugl', 'Overview of Clearing Accounts Reconciliation'),
  clearset: S('faugl', 'Set Up Clearing Accounts Reconciliation'),
  cleartype: S('faugl', 'Reconciliation Types'),
  clearauto: S('faugl', 'How Clearing Accounts Are Reconciled Automatically'),
  clearmf: S('faugl', "What's the difference between reconciling clearing accounts manually and automatically?"),
  clearrep: S('faugl', 'Clearing Accounts Reconciliation Reports'),
  recon: S('faugl', 'Account Reconciliation and Subledgers'),
  reconrep: S('faugl', 'General Ledger Reconciliation Reports'),
  optov: S('faugl', 'Overview of Optimized Maintenance for Account Balances'),
  optcons: S('faugl', 'Considerations for Optimized Maintenance for Account Balances'),
  dash: S('faugl', 'General Accounting Dashboard'),
  infol: S('faugl', 'General Accounting Infolets'),
  acctgrp: S('faugl', 'Account Groups'),
  ledopt: S('faigl', 'Specify Ledger Options'),
};

FFA.topics['gl-1c-1'] = T(['comp', 'postov', 'transhow', 'arch', 'prevent'], c => ({
  learn: `<ul><li>Why periods have statuses.</li><li>The five statuses and what each lets you do.</li><li>Which statuses translation and archiving care about.</li></ul>`,
  concept: `<p><b>The idea.</b> A period status is a gate. It stops people posting into months that are finished or not started, which keeps reported numbers stable.</p>
    <table><tr><th>Status</th><th>Enter journals</th><th>Post</th><th>Notes</th></tr>
      <tr><td><b>Never Opened</b></td><td>No</td><td>No</td><td>Not usable for translation${c('transhow')}</td></tr>
      <tr><td><b>Future Enterable</b></td><td>Yes${c('comp')}</td><td>No${c('comp')}</td><td>Imports and allocations can create journals here; not usable for translation${c('transhow')}</td></tr>
      <tr><td><b>Open</b></td><td>Yes</td><td>Yes${c('postov')}</td><td>Prior open periods can be posted; later balances roll forward${c('postov')}</td></tr>
      <tr><td><b>Closed</b></td><td>No</td><td>No</td><td>Closing prevents more entry or posting${c('postov')}. Can be reopened with Open Period. ✓ Checked in a test instance (Dec 2026)</td></tr>
      <tr><td><b>Permanently Closed</b></td><td>No</td><td>No</td><td>Required (with Never Opened) for archiving a year${c('arch')}. Can't be reopened ⚠ Unverified — field knowledge</td></tr></table><p class="small">⚠ Unverified — field knowledge: the No/No entries for Never Opened, Closed and Permanently Closed are standard behaviour but not stated as a table in the 26D docs.</p>`,
  process: `<p>Keep all but the current periods closed to prevent posting in the wrong period${c('postov')}. Translation can run for Open, Closed and Permanently Closed periods${c('transhow')}.</p>`,
  flow: [['Never Opened'], ['Future Enterable', 'Enter, not post'], ['Open', 'Enter and post'], ['Closed', 'Locked, reopenable'], ['Permanently Closed', 'Final']],
  example: `<p>On 2-Jan-27 Vision US has Dec-26 Open (late adjustments), Jan-27 Open, Feb-27 Future Enterable (payroll interfaces can load ahead), and Nov-26 Closed.</p>`,
  usecases: `<ul><li>Future Enterable for early interface loads${c('comp')}.</li><li>Permanently Closed before archiving old years${c('arch')}.</li></ul>`,
  gotchas: `<ul><li>"Entered" isn't "posted": Future Enterable journals wait.</li><li>Closing can be blocked by open subledgers or pending intercompany (1C.2)${c('prevent')}.</li></ul>`,
  takeaways: `<ul><li>Five statuses; only Open allows posting.</li><li>Future Enterable allows entry and import ahead of time.</li><li>Permanently Closed is for good.</li></ul>`,
}));

FFA.topics['gl-1c-2'] = T(['firstp', 'openp', 'prevent', 'optov'], c => ({
  learn: `<ul><li>Opening the first and later periods, and where to do it.</li><li>What opening a new year does to income statement accounts.</li><li>Stopping the GL from closing while subledgers are still open.</li></ul>`,
  concept: `<p>Opening prepares a period for entry${c('openp')}. At the start of a new fiscal year, income and expense accounts start again from zero and the prior year's net result goes to retained earnings${c('openp')}.</p>`,
  process: `
    <h3>Open</h3><ul><li>First period: <b>Open First Period</b> task in the ledger's setup task list, for primary, secondary and reporting currency ledgers${c('firstp')}.</li><li>Later: Close Status region on the General Accounting Dashboard, <b>Manage Accounting Periods</b> in the Period Close work area, or Process Monitoring${c('firstp')}.</li></ul>
    <h3>Close with checks</h3><ol><li>Specify Ledger Options (primary ledger) › Period Close › <b>Prevent General Ledger Period Closure When Open Subledger Periods Exist</b>${c('prevent')}.</li><li>Exclude subledgers if needed with lookup <code>ORA_GL_INCLD_STRICT_PRD_CLOSE</code> in Manage General Ledger Lookup Values (Assets is excluded by default)${c('prevent')}.</li></ol>`,
  config: `<table><tr><th>Setting</th><th>Effect</th><th>Default</th></tr>
    <tr><td>Prevent General Ledger Period Closure When Open Subledger Periods Exist${c('prevent')}</td><td>Blocks close if Assets, Cost Management, Payables, Project Foundation, Receivables or Revenue Management periods are open, or if there are untransferred subledger transactions, pending GL interface rows or unposted GL journals</td><td>Off</td></tr>
    <tr><td>ORA_GL_INCLD_STRICT_PRD_CLOSE lookup${c('prevent')}</td><td>Exclude subledgers from the status check; transaction checks still apply; set once for all primary ledgers using the option</td><td>Assets excluded</td></tr></table>`,
  flow: [['Open period', 'Dashboard or Manage Accounting Periods'], ['Month activity'], ['Subledgers close'], ['GL close', 'Checks if option is on'], ['Next period open']],
  example: `<p>Vision India enables the prevent option. On 3-Apr-27 the March close fails: one Payables business unit is still open and two unposted manual journals exist. The controller closes AP, posts the journals, then closes Mar-27.</p>`,
  usecases: `<ul><li>Enforcing "subledgers first, GL last"${c('prevent')}.</li><li>Reducing reopens of closed periods${c('prevent')}.</li></ul>`,
  gotchas: `<ul><li>Whatever the option, you can't close a GL period with intercompany transactions in Approved, Error, Received, Sent, Transferred to provider/receiver GL or Transferred to Receivables status${c('prevent')}.</li><li>With Optimized Maintenance for Account Balances, zero opening rows for income statement accounts aren't created at year start${c('openp')}${c('optov')}.</li></ul>`,
  takeaways: `<ul><li>Open First Period once; then dashboard or Manage Accounting Periods.</li><li>Turn on the prevent-close option for a disciplined close.</li><li>Pending intercompany always blocks the close.</li></ul>`,
}));

FFA.topics['gl-1c-3'] = T(['monitor', 'pcc', 'dash'], c => ({
  learn: `<ul><li>What the Close Monitor shows.</li><li>How to set it up: ledger set, managers, account group.</li><li>The period close components you configure.</li></ul>`,
  concept: `<p>The <b>Close Monitor</b> shows close status for a period across GL, Payables, Receivables, Assets, Projects and Costing, by ledger and by consolidation node of a hierarchical [[Ledger set|ledger set]], with the manager for each node and a summary income statement${c('monitor')}.</p>`,
  process: `<ol><li>Build the ledger set hierarchy; members share chart of accounts and calendar, and a common currency (or a balance-level reporting currency)${c('monitor')}.</li><li><b>Manage Close Monitor Setup</b>: assign a manager (from HCM) and logo per node, and an account group with total revenues and total expenses lines${c('monitor')}.</li><li>Rapid implementation creates the <i>Close Monitor Summary Income Statement</i> account group, or run Generate Financial Reports and Account Groups${c('monitor')}.</li><li>Open from the Open Subledgers infolet or the Close Monitor task in Period Close${c('monitor')}.</li></ol>
    <h3>Period close components${c('pcc')}</h3><ul><li><b>Manage Allocations and Periodic Entries</b> (Calculation Manager).</li><li><b>Manage Revaluations</b>.</li><li><b>Manage Historical Rates</b> (FBDI template or workbook in Currency Rates Manager).</li></ul>`,
  flow: [['Ledger set hierarchy'], ['Managers + account group'], ['Close Monitor', 'Status by module'], ['Act', 'Drill to the open item']],
  example: `<p>Vision Group's ledger set: Group → India, US, Gulf. Each node shows its controller, which subledgers are still open, and revenue and expense to date in USD (India and Gulf through balance-level reporting currencies in USD).</p>`,
  usecases: `<ul><li>Group close status at a glance${c('monitor')}.</li><li>Who to call about a late entity${c('monitor')}.</li></ul>`,
  gotchas: `<ul><li>Secondary ledgers and reporting currencies show Payables/Receivables/Projects status from their primary ledger${c('monitor')}.</li><li>The account group must have total revenue and total expense lines${c('monitor')}.</li></ul>`,
  takeaways: `<ul><li>Close Monitor = ledger-set hierarchy + managers + account group.</li><li>Configure allocations, revaluations and historical rates as close components.</li></ul>`,
}));

FFA.topics['gl-1c-4'] = T(['rtguide', 'daily', 'upd', 'hist', 'pcc'], c => ({
  learn: `<ul><li>Daily rates vs historical rates.</li><li>Entering and updating daily rates.</li><li>When historical rates are needed.</li></ul>`,
  concept: `<p><b>Daily rates</b> convert foreign currency journals, feed reporting currencies and secondary ledgers, and drive revaluation and translation${c('rtguide')}. <b>Historical rates</b> are user-set weighted rates for equity and other historical accounts during translation${c('pcc')}.</p>`,
  process: `
    <h3>Daily rates</h3><ol><li>Period Close › <b>Manage Currency Rates</b> (Currency Rates Manager) › Daily Rates tab${c('daily')}.</li><li><b>Create in Spreadsheet</b>: From/To currency, rate type, date range, rate; Submit; check Record Status${c('daily')}.</li><li>Update a single rate in the Daily Rates tab; Inverse Rate is shown beside it${c('upd')}.</li></ol>
    <h3>Historical rates</h3><p>Manage Historical Rates task (Historical Rates tab) or the Historical Rates Import FBDI template${c('pcc')}. Use for equity and investment in subsidiary, stabilising long-term accounts, highly inflationary remeasurement, weighted averages${c('hist')}.</p>`,
  config: `<table><tr><th>Item</th><th>Rule</th></tr><tr><td>Rate types${c('rtguide')}</td><td>See 1B.3 and 2D.2</td></tr><tr><td>Historical rates${c('hist')}</td><td>Define before translation, or you must retranslate</td></tr></table>`,
  flow: [['Rate source', 'Treasury or external feed'], ['Daily rates', 'Spreadsheet or load'], ['Historical rates', 'Equity accounts'], ['Used by', 'Journals, revaluation, translation']],
  example: `<p>Vision Group loads Corporate USD/INR and USD/AED rates daily from treasury through the spreadsheet. Vision India's share capital is translated at a historical rate so group equity doesn't swing with the rupee.</p>`,
  usecases: `<ul><li>Daily treasury rates${c('daily')}.</li><li>Equity at historical rates${c('hist')}.</li></ul>`,
  gotchas: `<ul><li>Define historical rates before translation${c('hist')}.</li></ul>`,
  takeaways: `<ul><li>Daily rates for conversion, revaluation, translation; historical rates for equity-type accounts.</li><li>Maintain both in Currency Rates Manager.</li></ul>`,
}));

FFA.topics['gl-1c-5'] = T(['reval', 'revalug', 'revalms', 'pcc'], c => ({
  learn: `<ul><li>Why revalue foreign currency balances.</li><li>Defining a revaluation: accounts, rate type, PTD/YTD, gain/loss accounts.</li><li>Generating, reversing and reading the execution report.</li></ul>`,
  concept: `<p><b>The idea.</b> Vision India owes a US supplier USD 10,000, booked at 82. At month end the rate is 84. The rupee liability is now higher: an unrealised loss. Revaluation restates such balances at the current rate${c('reval')}.</p>
    <p>Adjustments post to the account with the offset to unrealised gain (debit adjustments) or unrealised loss (credit adjustments); using the same account for both posts the net${c('reval')}. Revaluation follows FAS 52 and IAS 21${c('reval')}.</p>`,
  process: `<ol><li><b>Manage Revaluations</b>: define account ranges, gain/loss accounts and rate type${c('pcc')}.</li><li>Typical: current rate + YTD for balance sheet; average rate + PTD for income statement (YTD also allowed)${c('reval')}.</li><li>Select parents with "Is a last descendant of" for balancing and natural account segments; share definitions across ledgers with the same chart of accounts${c('reval')}.</li><li>Generate (optionally post automatically, or schedule; the period increments each scheduled run)${c('reval')}.</li><li>Balance sheet revaluations reverse next period (AutoReverse can do it); PTD income statement revaluations don't${c('reval')}.</li></ol>`,
  accounting: `<table><tr><th>Account</th><th class="num">Dr ₹</th><th class="num">Cr ₹</th></tr><tr><td>Unrealised loss</td><td class="num">20,000</td><td></td></tr><tr><td>21100 Trade payables (USD)</td><td></td><td class="num">20,000</td></tr></table><p>USD 10,000 × (84 − 82). Reversed on day one of next month.</p>`,
  config: `<table><tr><th>Field</th><th>Purpose</th></tr><tr><td>Accounts to revalue</td><td>Ranges or parent values${c('reval')}</td></tr><tr><td>Unrealized Gain / Loss Account</td><td>Offsets; same account = net${c('reval')}</td></tr><tr><td>Rate type and method (YTD/PTD)</td><td>Separate definitions per account class${c('reval')}</td></tr><tr><td>Tracking by multiple segments</td><td>Gain/loss tracked by more segments than balancing segment${c('revalms')}</td></tr></table>`,
  flow: [['Rates loaded'], ['Run revaluation', 'Per definition'], ['Journal', 'Gain/loss by balancing segment'], ['Post'], ['Reverse next period', 'Balance sheet only']],
  example: `<p>Vision India runs revaluation on the last day of each month for foreign currency payables, receivables and bank (Corporate rate, YTD), then translation for group reporting.</p>`,
  usecases: `<ul><li>Foreign currency receivables, payables, bank, loans${c('reval')}.</li></ul>`,
  gotchas: `<ul><li>Missing rate → that currency isn't revalued; process ends with a warning listing it${c('reval')}.</li><li>Always revalue before translation${c('reval')}.</li><li>Revaluation journals replicate to reporting currencies; define their CTA account first${c('revalug')}.</li></ul>`,
  reports: `<ul><li><b>Revaluation Execution report</b>: rates, gain/loss account, accounts, batches and totals${c('reval')}.</li></ul>`,
  takeaways: `<ul><li>Revaluation restates foreign currency balances at current rates.</li><li>Balance sheet: YTD, reverse next period. Income statement: PTD, no reversal.</li><li>Run before translation.</li></ul>`,
}));

FFA.topics['gl-1c-6'] = T(['trans', 'transhow', 'transdel'], c => ({
  learn: `<ul><li>What translation is and when you need it.</li><li>Rate types and rules: PTD vs YTD.</li><li>How the CTA arises.</li><li>Settings you can't easily change later.</li></ul>`,
  concept: `<p><b>The idea.</b> A group reporting in USD needs Vision India's INR balances in USD. Translation restates the whole trial balance into another currency${c('trans')}.</p>
    <p>In Fusion it runs for a <b>balance-level</b> [[Reporting currency|reporting currency]]: <b>Translate General Ledger Account Balances</b>${c('trans')}.</p>
    <table><tr><th>Accounts</th><th>Rule</th><th>Rate</th></tr><tr><td>Assets, liabilities</td><td>Always YTD</td><td>Period End rate type</td></tr><tr><td>Revenue, expense</td><td>PTD (default) or YTD</td><td>Period Average rate type for PTD</td></tr><tr><td>Owner's equity</td><td>PTD (default) or YTD</td><td>Historical rates override${c('trans')}</td></tr></table>`,
  process: `<ol><li>Set rate types and rules on the reporting currency, and Retained Earnings and <b>Cumulative Translation Adjustment</b> accounts in ledger options${c('trans')}.</li><li>Load daily and historical rates.</li><li>Run translation for the period. The first period you run becomes the initial translation period; you can't translate earlier ones later${c('transhow')}.</li><li>Rerun after more posting or rate changes${c('transhow')}.</li></ol>`,
  accounting: `<p>Translated debits and credits for each balancing segment combination are totalled; the difference goes to CTA${c('transhow')}. Oracle's example: assets 100,000 MXP × 0.75 = 75,000 CAD, liabilities 60,000 × 0.75 = 45,000, equity 40,000 × historical 0.70 = 28,000 → CTA 2,000 CAD${c('transhow')}.</p>`,
  config: `<table><tr><th>Setting</th><th>Change after first translation?</th></tr><tr><td>Translation rules, rate types, retained earnings, CTA account, initial period, account type classification</td><td>Only by deleting translated balances, rebuilding the balances cube and retranslating${c('trans')}${c('transdel')}</td></tr></table>`,
  flow: [['Revalue'], ['Rates'], ['Translate', 'Balance-level reporting currency'], ['CTA', 'Plug to equity'], ['Report', 'Group currency']],
  example: `<p>Vision India has a USD balance-level reporting currency. Each month after revaluation the group accountant translates it; Vision Gulf does the same for AED → USD.</p>`,
  usecases: `<ul><li>Group reporting in one currency${c('trans')}.</li><li>Remeasurement: same process with net income account as CTA${c('trans')}.</li></ul>`,
  gotchas: `<ul><li>Can't translate the calendar's first defined period${c('trans')}.</li><li>New balancing segment values need their own first run${c('transhow')}.</li><li>Average balances aren't translated${c('transhow')}.</li><li>No rate in the whole period → error${c('transhow')}.</li><li>Rebuilding the balances cube after deleting translations: contact Oracle Support first${c('transdel')}.</li></ul>`,
  takeaways: `<ul><li>Translation = balance-level reporting currency + rate types + rules + CTA.</li><li>Pick the first period and settings carefully; changes mean delete and retranslate.</li></ul>`,
}));

FFA.topics['gl-1c-7'] = T(['fx', 'fxex'], c => ({
  learn: `<ul><li>Why banks track FX positions.</li><li>The FX Transfer and FX Revaluation setup spreadsheet.</li></ul>`,
  concept: `<p>Financial services firms track foreign currency income and expense as currency <i>positions</i>. Fusion transfers income statement balances to FX position accounts and revalues them${c('fxex')}.</p>`,
  process: `<ol><li>Create position, counter-position and FX gain/loss accounts as valid values${c('fx')}.</li><li>Setup and Maintenance › <b>Manage Accounts for FX Transfer and FX Revaluation in Spreadsheet</b> (Visual Builder Add-In for Excel)${c('fx')}.</li><li>Tabs: FX Revaluation Setups (balance sheet FX position accounts, off-balance sheet adjustment account) and FX Transfer Setups (income statement to position accounts)${c('fx')}.</li><li>Download first, then add or change rows and upload${c('fx')}.</li></ol>`,
  config: `<ul><li>Position and counter-position accounts unique per income statement account${c('fx')}.</li><li>Balance sheet FX position and counter-position must differ${c('fx')}.</li></ul>`,
  flow: [['Income statement in FX'], ['FX transfer', 'To position accounts'], ['FX revaluation'], ['Gain/loss']],
  example: `<p>Not used by the Vision group (non-financial). A bank subsidiary would use it for USD fee income held in an AED ledger.</p>`,
  usecases: `<ul><li>Banks and financial services FX position reporting${c('fxex')}.</li></ul>`,
  gotchas: `<ul><li>Check the Visual Builder service host URL points to your instance${c('fx')}.</li></ul>`,
  takeaways: `<ul><li>Specialised FX position accounting set up in one spreadsheet.</li></ul>`,
}));

FFA.topics['gl-1c-8'] = T(['consov', 'conspc', 'consro', 'consbt', 'elim'], c => ({
  learn: `<ul><li>Three consolidation approaches.</li><li>Reporting-only vs balance transfer: pros, cons, steps.</li><li>Eliminating intercompany balances.</li></ul>`,
  concept: `<table><tr><th>Method</th><th>When${c('consov')}</th></tr>
    <tr><td><b>Reporting only</b></td><td>Same chart of accounts and calendar; data stays in each ledger; consolidate with ledger sets in reports</td></tr>
    <tr><td><b>Balance transfer</b></td><td>Different charts or calendars; transfer balances to a corporate ledger each period</td></tr>
    <tr><td><b>Financial Management (EPM)</b></td><td>Complex ownership, minority interests, non-GL data</td></tr></table>`,
  process: `
    <h3>Balance transfer${c('consbt')}</h3><ol><li>Translate ledgers not in the corporate currency.</li><li>Create a chart of accounts mapping.</li><li>Run <b>Transfer Ledger Balances</b> (any source/target) or <b>Transfer Balances to Secondary Ledger</b> (balance-level secondary), choosing mapping, amount type, periods, journal import, summary journals, automatic posting.</li><li>Book eliminations and adjustments in the corporate ledger.</li></ol>
    <h3>Eliminations</h3><p>Oracle's example uses Calculation Manager rules posting to an <b>elimination ledger</b> in each ledger set${c('elim')}.</p>`,
  accounting: `<p>Vision US sells USD 10,000 of services to Vision Gulf. Elimination: Dr IC payable (Gulf) / Cr IC receivable (US); Dr IC revenue (US) / Cr IC expense (Gulf), all 10,000, as in Oracle's two-level example${c('elim')}.</p>`,
  flow: [['Close entities'], ['Translate'], ['Transfer (if needed)'], ['Eliminate'], ['Report group']],
  example: `<p>Vision India uses a local chart of accounts and April–March calendar, so the group uses <b>balance transfer</b> into a USD corporate ledger. If all three shared one chart and calendar, reporting-only via a ledger set would be faster${c('conspc')}.</p>`,
  usecases: `<ul><li>Standard global chart: reporting only${c('consro')}.</li><li>Local charts or calendars: balance transfer${c('consbt')}.</li></ul>`,
  gotchas: `<ul><li>Balance transfers go stale: reverse and rerun when source balances change${c('conspc')}.</li><li>Check translations are current before reviewing consolidated balances${c('conspc')}.</li></ul>`,
  takeaways: `<ul><li>Same chart + calendar → reporting only. Different → balance transfer. Complex → EPM.</li><li>Eliminate in an elimination or corporate ledger.</li></ul>`,
}));

FFA.topics['gl-1c-9'] = T(['closov', 'closbs', 'closis', 'openp'], c => ({
  learn: `<ul><li>What happens automatically at year end.</li><li>When statutory closing journals are needed.</li><li>Income statement vs balance sheet closing journals.</li></ul>`,
  concept: `<p>Opening the first period of a new year resets income and expense to zero and rolls the result into retained earnings automatically${c('openp')}. Some countries (Greece, Italy, Portugal, Spain, Colombia, Mexico and others) also want <b>auditable closing journals</b>${c('closov')}.</p>
    <ul><li><b>Create Income Statement Closing Journals</b>: income statement balances to retained earnings${c('closov')}.</li><li><b>Create Balance Sheet Closing Journals</b>: asset, liability, equity balances to a closing account${c('closov')}.</li></ul>`,
  process: `<ol><li>Set up adjusting periods on the last day of the year and the first day of the next${c('closbs')}.</li><li>Open the adjusting period; post all adjustments; print the trial balance${c('closbs')}.</li><li>Run the closing processes (balance sheet: last-day adjusting period recommended)${c('closbs')}.</li><li>Open the new year; reverse and post the balance sheet closing journals to repopulate${c('closbs')}.</li></ol>`,
  config: `<ul><li>Actual balances only${c('closbs')}.</li><li>Separate closing account per primary (and second/third) balancing segment${c('closbs')}.</li><li>Optional income offset account keeps income statement balances in place${c('closis')}.</li></ul>`,
  flow: [['Adjusting period open'], ['Adjustments posted'], ['Closing journals'], ['Open new year'], ['Reverse BS closing']],
  example: `<p>Vision India's Indian GAAP books don't require closing journals; the automatic roll to retained earnings suffices. A future Spanish subsidiary would run both processes in ADJ-DEC.</p>`,
  usecases: `<ul><li>Statutory year-end closing entries${c('closov')}.</li></ul>`,
  gotchas: `<ul><li>Stop closing journals replicating to secondary ledgers and reporting currencies with a journal conversion rule; run the processes there directly${c('closov')}.</li><li>Adjustments after closing: reverse the closing entries, adjust, rerun${c('closbs')}.</li><li>Income statement closing in the first period of a year closes only that period${c('closis')}.</li></ul>`,
  takeaways: `<ul><li>Retained earnings roll is automatic; closing journals are for audit and statutory needs.</li><li>Use adjusting periods and exclude closing journals from replication.</li></ul>`,
}));

FFA.topics['gl-1c-10'] = T(['clearov', 'clearset', 'cleartype', 'clearauto', 'clearmf', 'clearrep', 'ledopt'], c => ({
  learn: `<ul><li>What a clearing account is and why it needs reconciling.</li><li>Setup: ledger option, Reconcile attribute, reconciliation types.</li><li>Automatic then manual reconciliation.</li></ul>`,
  concept: `<p>A clearing account should net to zero over time (payroll clearing, GRNI-type accounts). Clearing accounts reconciliation matches the in and out journal lines so you see only those that explain the balance${c('clearov')}. Matching uses accounted amounts${c('clearov')}.</p>`,
  process: `<ol><li>Specify Ledger Options › Reconciliation › <b>Enable reconciliation</b>${c('clearset')}.</li><li>Manage Chart of Accounts Value Set Values: <b>Reconcile</b> = Yes on clearing natural accounts; run <b>Inherit Segment Value Attributes</b>${c('clearset')}.</li><li><b>Manage Clearing Accounts Reconciliation</b>: reconciliation types (chart of accounts or ledger level) with account matching rule and filter${c('cleartype')}.</li><li>Run automatic reconciliation, then reconcile the rest manually; reverse wrong matches${c('clearov')}.</li></ol>`,
  config: `<table><tr><th>Setting</th><th>Values</th></tr><tr><td>Account matching rule${c('cleartype')}</td><td>By Primary Balancing Segment, Natural Account / + Cost Center / By Account Combination</td></tr><tr><td>Level${c('cleartype')}</td><td>Chart of accounts (recommended) or ledger; ledger-level types run first</td></tr></table>`,
  flow: [['Enable ledger'], ['Mark accounts'], ['Reconciliation type'], ['Auto reconcile'], ['Manual for the rest']],
  example: `<p>Vision US reconciles its payroll clearing account monthly: automatic matching clears 95% of lines; the accountant matches the rest manually.</p>`,
  usecases: `<ul><li>Payroll, suspense, intercompany clearing${c('clearov')}.</li></ul>`,
  gotchas: `<ul><li>Run Inherit Segment Value Attributes after setting Reconcile${c('clearset')}.</li><li>Setup must be complete to see types in the Reconciled Transactions report${c('clearset')}.</li></ul>`,
  reports: `<ul><li>Clearing accounts reconciliation reports${c('clearrep')}.</li></ul>`,
  takeaways: `<ul><li>Enable ledger + Reconcile attribute + reconciliation types.</li><li>Automatic first, manual for the remainder.</li></ul>`,
}));

FFA.topics['gl-1c-11'] = T(['recon', 'reconrep', 'infol'], c => ({
  learn: `<ul><li>Reconciling Payables and Receivables to GL.</li><li>The reconciliation reports and best practices.</li></ul>`,
  concept: `<p>Subledger balances (open invoices) must equal the GL control account. Fusion's reconciliation reports compare them and find the exceptions${c('recon')}: incomplete accounting, mismatched amounts, manual journals to the account, journals from other sources.</p>`,
  process: `<ol><li>Post all subledger journals for the period${c('reconrep')}.</li><li>Close AP and AR periods, then run <b>Prepare Payables/Receivables to General Ledger Reconciliation</b>${c('recon')}${c('infol')}.</li><li>Review <b>Payables to Ledger</b> and <b>Receivables to Ledger Reconciliation</b> reports; drill to detail${c('recon')}.</li><li>Use <b>Account Analysis</b> for other accounts${c('recon')}.</li></ol>`,
  flow: [['Subledgers closed'], ['Extract'], ['Reconciliation report'], ['Explain differences'], ['Sign off']],
  example: `<p>Vision India's AP to GL report shows a ₹40,000 difference: a manual journal posted to 21100 Trade payables. Making 21100 a control account stops this next time${c('recon')}.</p>`,
  usecases: `<ul><li>Monthly AP/AR/Cash to GL sign-off${c('reconrep')}.</li></ul>`,
  gotchas: `<ul><li>Summary is a snapshot at extract time; detail is real time. Extract after periods close${c('recon')}.</li><li>Make payables/receivables accounts control accounts${c('recon')}.</li></ul>`,
  reports: `<ul><li>Payables to Ledger, Receivables to Ledger, Cash to General Ledger Reconciliation reports${c('reconrep')}.</li><li>AP and AR Reconciliation infolets${c('infol')}.</li></ul>`,
  takeaways: `<ul><li>Close subledgers, extract, reconcile, fix control-account leaks.</li></ul>`,
}));

FFA.topics['gl-1c-12'] = T(['optov', 'optcons', 'openp'], c => ({
  learn: `<ul><li>What the Optimized Maintenance for Account Balances opt-in changes.</li><li>The trade-offs before you switch it on.</li></ul>`,
  concept: `<p>Normally every account balance row rolls forward each period, even dormant ones, so balance tables and cubes keep growing. With this opt-in, income statement balances in a new year are created only from the first period with posted activity${c('optov')}. It applies to primary, secondary and reporting currency ledgers, standard and average balances${c('optov')}.</p>`,
  process: `<p>Opt in through the new features opt-in. It <b>can't be reverted</b>${c('optov')}.</p>`,
  config: `<table><tr><th>Consideration${c('optcons')}</th><th>Impact</th></tr><tr><td>Project-to-date balances</td><td>PJTD for income statement accounts may no longer be accurate</td></tr><tr><td>Account reclassifications</td><td>Review before opting in</td></tr><tr><td>Prior period posting</td><td>Review before opting in</td></tr></table>`,
  flow: [['Opt in', 'Permanent'], ['New year'], ['IS rows created only on activity']],
  example: `<p>Vision US with millions of dormant account combinations opts in after confirming nobody reports PJTD income statement balances.</p>`,
  usecases: `<ul><li>Large ledgers with many dormant combinations${c('optov')}.</li></ul>`,
  gotchas: `<ul><li>Permanent${c('optov')}.</li><li>Zero opening rows aren't created at year start${c('openp')}.</li></ul>`,
  takeaways: `<ul><li>Performance gain; PJTD trade-off; can't undo.</li></ul>`,
}));

FFA.topics['gl-1c-13'] = T(['dash', 'infol', 'acctgrp'], c => ({
  learn: `<ul><li>What the General Accounting Dashboard shows.</li><li>The infolets.</li><li>Account groups and the Account Monitor.</li></ul>`,
  concept: `<p>The dashboard flags late close tasks, poor performers, high expenses, unreconciled accounts and unallocated balances${c('dash')}. Infolets: Journals and Intercompany, AP and AR Reconciliation, Intercompany Reconciliation, Revenues and Expenses, Unallocated Balances, Open Subledgers, Close Calendar, and Budgetary Control for budget managers${c('dash')}.</p>
    <p><b>Account groups</b> save balance queries and tolerance rules; accounts outside tolerance appear in the Account Monitor${c('acctgrp')}.</p>`,
  process: `<ol><li>Account Monitor › View › Account Group › Manage${c('acctgrp')}.</li><li>Add accounts, comparison (budget, prior year, PTD/QTD/YTD) and tolerance (percent or amount)${c('acctgrp')}.</li><li>Share across users or ledgers${c('acctgrp')}.</li></ol>`,
  config: `<table><tr><th>Setting</th><th>Note</th></tr><tr><td>Tolerance rule${c('acctgrp')}</td><td>Increase/decrease above or below percent or amount</td></tr><tr><td>Dynamically derive ledger${c('acctgrp')}</td><td>Reuse a group across ledgers with the same chart</td></tr></table>`,
  flow: [['Dashboard'], ['Infolet alert'], ['Drill'], ['Fix']],
  example: `<p>Vision US monitors travel expense: if it rises more than 15% versus budget, it shows on the Account Monitor during close.</p>`,
  usecases: `<ul><li>Close cockpit for accountants${c('dash')}.</li><li>Exception monitoring of key accounts${c('acctgrp')}.</li></ul>`,
  gotchas: `<ul><li>Run the reconciliation extracts to refresh AP/AR infolets${c('infol')}.</li></ul>`,
  takeaways: `<ul><li>Dashboard + infolets for close; account groups for exception monitoring.</li></ul>`,
}));
})();
