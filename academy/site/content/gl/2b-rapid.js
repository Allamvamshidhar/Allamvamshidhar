// Section 2B: Rapid implementation spreadsheet (gl-2b-1).
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const SRC = {
  ov: S('faigl', 'Overview of Enterprise Structures Rapid Implementation'),
  cr: S('faigl', 'Create Chart of Accounts, Ledger, Legal Entities, and Business Units in Spreadsheets'),
  how: S('faigl', 'How Charts of Accounts, Ledgers, Legal Entities, and Business Units Are Created Using Spreadsheets'),
  central: S('faigl', 'Centralized Management of Chart of Accounts Configurations'),
};

FFA.topics['gl-2b-1'] = T(['ov', 'cr', 'how', 'central'], c => ({
  learn: `<ul><li>What the Rapid Implementation for General Ledger workbook creates.</li><li>Every sheet and its rules.</li><li>Validate, generate, upload, and what you can't change afterwards.</li></ul>`,
  concept: `
    <p>The rapid implementation workbook sets up the core financial structure in one pass: chart of accounts (value sets, values, structure, instance), account hierarchies, a <b>monthly</b> accounting calendar, legal entities, primary ledgers with legal entity to primary balancing segment assignments, business units, sequences, and some subledger accounting setup${c('ov')}. It also generates sample financial reports and account groups${c('ov')}.</p>
    <p>Each primary ledger gets the standard accrual accounting method, and a balances cube is created per unique chart of accounts + calendar${c('cr')}. All business functions are enabled for BUs created this way${c('cr')}.</p>`,
  process: `
    <ol><li>Get the workbook: Manage Chart of Accounts Configurations → <b>Download Setup Template</b>, or task <b>Create Chart of Accounts, Ledger, Legal Entities, and Business Units in Spreadsheet</b> in an implementation project with Define Financials Configuration for Rapid Implementation${c('how')}.</li>
      <li>Fill in the sheets; add segment sheets and extra hierarchies with the buttons${c('how')}.</li>
      <li><b>Step 1: Validate</b>: errors appear on a validation report sheet; optionally preview the sample report${c('how')}.</li>
      <li><b>Step 2: Generate Chart of Accounts File</b> → ChartOfAccounts.xml${c('how')}.</li>
      <li><b>Step 3: Generate Ledger, LE, and BU File</b> → FinancialsCommonEntities.xml${c('how')}.</li>
      <li>Upload Chart of Accounts task (Upload Enterprise Structures and Hierarchies) with the first file; check no errors${c('how')}.</li>
      <li>Upload Ledger, Legal Entities, and Business Units task with the second file${c('how')}.</li></ol>`,
  config: `
    <p><b>Chart of Accounts, Calendar, and Ledger sheet</b>${c('how')}</p>
    <table><tr><th>Field</th><th>What it does</th><th>Rule / changeable after</th></tr>
      <tr><td>Name</td><td>Ledger name; one primary ledger per country on the legal entities sheet, country code appended (e.g. "Vision Ledger IN", "Vision Ledger US")</td><td>All share the same COA, hierarchies and calendar</td></tr>
      <tr><td>Currency</td><td>Only if no legal entities (single ledger); otherwise derived from country</td><td>Can't change after setup</td></tr>
      <tr><td>Period Frequency</td><td>Calendar frequency</td><td>Pattern can't be altered later</td></tr>
      <tr><td>Adjusting Periods</td><td>Number of adjusting periods</td><td>Fixed</td></tr>
      <tr><td>Fiscal Year Start Date</td><td>Calendar start</td><td>Can't change after submission. Start a full year before the first period you'll translate</td></tr>
      <tr><td>Segment, Short Prompt, Display Width</td><td>Segments (value sets are created from them), UI prompt, size</td><td>Leave room for growth</td></tr>
      <tr><td>Segment Label</td><td>Primary Balancing and Natural Account required and exclusive; others optional and combinable; Intercompany adds a sheet</td><td>Not supported to change once used</td></tr></table>
    <table><tr><th>Sheet</th><th>Key rules</th></tr>
      <tr><td>Business Units</td><td>Name + default legal entity; BU gets that legal entity's primary ledger${c('how')}</td></tr>
      <tr><td>Companies and Legal Entities</td><td>Up to nine parent levels; child = company value with legal entity name, identifier, country, address, registration numbers; legal entity data not allowed on extra hierarchy sheets${c('how')}</td></tr>
      <tr><td>Natural Accounts</td><td>Parent/child, description, <b>account type</b> (general or expanded), financial category. Must tag Revenue - Top Revenues Parent Account and Expense - Top Operating Expenses; optional Top Cost of Sales. Intercompany receivable/payable expanded types create a COA-level intercompany balancing rule${c('how')}</td></tr>
      <tr><td>Financial Sequences</td><td>Restart (Annually, Monthly, Never) and Initial Value for AP invoices, payments, AR invoices, credit memos, adjustments, subledger and GL journals${c('how')}</td></tr></table>`,
  flow: [['Download workbook'], ['Fill sheets'], ['Step 1 Validate', 'Preview report'], ['Step 2 + 3 Generate files'], ['Upload COA file'], ['Upload ledger/LE/BU file'], ['Review and submit config (2E.7)']],
  accounting: `<p>Account types drive year-end: a wrong type sends balances to retained earnings or rolls them forward wrongly${c('how')}.</p>`,
  example: `<p>Vision Group enters ledger name "Vision Ledger", legal entities in India, US and UAE, so three primary ledgers are created on one chart and calendar. Because India's year is April–March and the others' January–December, the team realises one calendar won't fit all and creates the US and Gulf ledgers manually instead (see 2D.1).</p>`,
  usecases: `<ul><li>Greenfield implementations with standard structures${c('ov')}.</li><li>Later: add hierarchies or versions with Generate File for This Hierarchy Only and the Upload Hierarchy option${c('how')}.</li></ul>`,
  gotchas: `<ul>
    <li>It's a one-time initialisation; the ledger framework (COA, calendar, currency) is permanent after upload${c('ov')}${c('how')}.</li>
    <li>Calendar is monthly-type only; period names can be changed only before a period is opened${c('ov')}${c('how')}.</li>
    <li>It creates a standard ledger; convert to average balances before the first period is opened${c('how')}.</li>
    <li>Upload the COA file first and confirm success before the ledger file${c('how')}.</li></ul>`,
  takeaways: `<ul><li>One workbook, two files, two uploads.</li><li>Primary ledgers per country share one COA and calendar.</li><li>Decide calendar and segments carefully: they're permanent.</li></ul>`,
}));
})();
