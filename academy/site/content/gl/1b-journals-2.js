// Section 1B (part 2): topics gl-1b-2 to gl-1b-7. Same pattern as 1b-journals.js: each topic has its own sources, numbered by key order.
(function () {
const D = 'https://docs.oracle.com/en/cloud/saas/financials/26d/faugl/', I = 'https://docs.oracle.com/en/cloud/saas/financials/26d/faigl/';
const L = (t, u) => ({ label: 'Using General Ledger 26D › ' + t, url: D + u });
const LI = (t, u) => ({ label: 'Implementing General Ledger 26D › ' + t, url: I + u });
const SRC = {
  capture: L('Journal Capture Options', 'journal-capture-options.html#s20026797'),
  over: L('Overview of Journal Entry and Actions', 'overview-of-journal-entry-and-actions.html#s20026789'),
  manpost: L('Automatic or Manual Journal Posting', 'automatic-or-manual-journal-posting.html#s20026792'),
  comp: L('Journal Entry Components', 'journal-entry-components.html#s20026806'),
  fx: L('Enter Foreign Currency Journals', 'enter-foreign-currency-journals.html#s20027269'),
  chcur: L('What happens if I change the currency on a journal entry?', 'what-happens-if-i-change-the-currency-on-a-journal-entry.html#s20027221'),
  balcur: L('How You Require Manual Journals Balance by Entered Currency', 'how-you-require-manual-journals-balance-by-entered-currency.html#s20076394'),
  single: L('How You Limit a Journal to a Single Currency', 'how-you-limit-a-journal-to-a-single-currency.html#s20076422'),
  rtguide: LI('Guidelines for Creating Conversion Rate Types', 'guidelines-for-creating-conversion-rate-types.html#s20030273'),
  rtex: LI('Examples of Using Conversion Rate Types in a Journal', 'examples-of-using-conversion-rate-types-in-a-journal.html#s20030654'),
  stat: L('Example of Statistical Journal Entry', 'example-of-statistical-journal-entry.html#s20026808'),
  dff: L('Financial Descriptive Flexfields', 'financial-descriptive-flexfields.html#s20034968'),
  dffsearch: L('How You Search for Journal Descriptive Flexfields', 'how-you-search-for-journal-descriptive-flexfields.html#s20035103'),
  attaudit: L('Journal Attachments Audit', 'journal-attachments-audit.html#u30246800'),
  copy: L('How can I copy a journal entry?', 'how-can-i-copy-a-journal-entry.html#s20027223'),
  wb: L('How You Create Journals in Workbooks', 'how-you-create-journals-in-workbooks.html#s20065194'),
  wbopt: L('Configure Import Submission Options for Journal Creation Spreadsheet', 'configure-import-submission-options-for-journal-creation.html#s20081708'),
  wbbal: L('Examples of Balancing Validations in Journal Workbook Upload', 'examples-of-balancing-validations-in-journal-workbook-upload.html#s20048474'),
  group: L('Group ID in Journal Spreadsheet', 'group-id-in-journal-spreadsheet.html#u30227820'),
  atturl: L('Attachment URLs in Journal Spreadsheet', 'attachment-urls-in-journal-spreadsheet.html#u30243336'),
  imp: L('How Journals Are Imported', 'how-journals-are-imported.html#s20028345'),
  impdata: L('How Journal Import Data Is Processed', 'how-journal-import-data-is-processed.html#s20064369'),
  codes: L('Error Codes for Journal Import', 'error-codes-for-journal-import.html#s20051243'),
  freeze: L('How can I prevent edits to journal entries created from journal import?', 'how-can-i-prevent-edits-to-journal-entries-created-from-journal.html#s20026786'),
  inv: L('How can I add the Inverse Conversion Rate field to the Journal pages?', 'how-can-i-add-the-inverse-conversion-rate-field-to-the-journal.html#s20029323'),
  ledopt: LI('Specify Ledger Options', 'specify-ledger-options.html#s20032251'),
  sus: L('What happens if I use suspense posting or other options to post an unbalanced journal entry?', 'what-happens-if-i-use-suspense-posting-or-other-options-to-post.html#s20029025'),
};
// Each topic lists the source keys it uses; citation numbers follow that list.
function topic(keys, t) {
  const c = k => { const i = keys.indexOf(k); if (i < 0) throw new Error('cite ' + k + ' not in topic sources'); return `<a class="cite" href="${SRC[k].url}" target="_blank" rel="noopener" title="${SRC[k].label}">[${i + 1}]</a>`; };
  const o = t(c); o.release = '26D'; o.sources = keys.map(k => SRC[k]); return o;
}

FFA.topics['gl-1b-2'] = topic(['capture', 'over', 'comp', 'copy', 'chcur', 'manpost'], c => ({
  learn: `<ul><li>When a manual journal is the right tool, and when it isn't.</li><li>How to fill the Create Journal page: batch, journal and lines.</li><li>The difference between Save, Complete and Post.</li><li>How to copy a journal instead of retyping it.</li></ul>`,
  concept: `
    <p><b>The accounting idea.</b> Most entries reach the ledger automatically from subledgers. A person types an entry only for things no system produced: fixing a mistake, moving a balance to the right account, or accruing something unusual.</p>
    <p><b>What Oracle says.</b> Fusion captures journals four ways: manually, in spreadsheets, by import, and automatically${c('capture')}. Use manual entry for journals that happen once or rarely, such as error corrections, reclassifications and accruals for unusual transactions. It's the slowest method and the most open to human error${c('capture')}.</p>
    <div class="note tip"><b>Rule of thumb</b>If you key the same entry every month, it shouldn't be manual. Use a spreadsheet template, a recurring journal or an allocation instead.</div>`,
  process: `
    <h3>Create a manual journal</h3>
    <ol>
      <li>Journals work area → <b>Create Journal</b> task${c('chcur')}.</li>
      <li><b>Batch</b>: name (optional; Fusion names it if blank), description, accounting period${c('comp')}.</li>
      <li><b>Journal</b>: [[Ledger|ledger]], journal name, accounting date, [[Journal category|category]] and currency. Source defaults to Manual. Description and [[Control total|control total]] are optional${c('comp')}.</li>
      <li><b>Lines</b>: one account and one amount per line, debits equal to credits${c('comp')}. You can view the combined description of the whole account combination on every line while you enter${c('over')}.</li>
      <li><b>Save</b> (creates it, Incomplete), <b>Complete</b> (submits it for posting)${c('over')}, or click <b>Post</b> on the journal page during creation or later${c('manpost')}.</li></ol>
    <h3>Copy instead of retyping</h3>
    <p>Open a journal from Manage Journals and choose <b>Copy</b> in the Batch Actions menu. The whole batch is copied. Delete journals you don't need, change the batch name, period and accounting date, then save. The copy is an unposted batch with source <b>AutoCopy</b> instead of Manual${c('copy')}.</p>`,
  accounting: `
    <p>A reclassification moves an amount already posted to the wrong account. Vision India booked ₹60,000 of electricity to Rent:</p>
    <table><tr><th>Line</th><th>Account</th><th class="num">Debit ₹</th><th class="num">Credit ₹</th></tr>
      <tr><td>1</td><td>101-1100-62200-000-0000 Utilities</td><td class="num">60,000</td><td></td></tr>
      <tr><td>2</td><td>101-1100-62100-000-0000 Rent</td><td></td><td class="num">60,000</td></tr></table>
    <p>Net effect: Rent goes down, Utilities goes up, total expense unchanged.</p>`,
  config: `
    <table><tr><th>Field (Create Journal)</th><th>What it does</th><th>Default</th><th>Allowed values</th><th>Downstream impact</th><th>Change after use?</th></tr>
      <tr><td>Accounting Period (batch)</td><td>Period for every journal in the batch${c('comp')}</td><td>The latest open period. ✓ Checked in a test instance (Dec 2026)</td><td>Open or Future Enterable periods${c('comp')}</td><td>Posting only in an open period${c('over')}</td><td>Until posted${c('over')}</td></tr>
      <tr><td>Accounting Date</td><td>Date of the entry; also the default conversion date${c('chcur')}</td><td>—</td><td>A date in the batch period</td><td>Drives the rate picked for foreign currency</td><td>Until posted</td></tr>
      <tr><td>Category</td><td>Kind of entry${c('comp')}</td><td>—</td><td>Categories not excluded from manual entry</td><td>Used by approval, reversal and sequencing rules</td><td>Until posted</td></tr>
      <tr><td>Currency</td><td>Entered currency${c('comp')}</td><td>Ledger currency. ✓ Checked in a test instance (Dec 2026)</td><td>Enabled currencies, or STAT</td><td>Recalculates entered and accounted amounts when changed${c('chcur')}</td><td>Only while unposted${c('chcur')}</td></tr>
      <tr><td>Control Total</td><td>Check figure for your lines${c('comp')}</td><td>Blank</td><td>Any amount</td><td>None on balances</td><td>Until posted</td></tr></table>`,
  flow: [['Need an entry', 'One-off correction, reclass or unusual accrual'], ['Create Journal', 'Batch → journal → lines'], ['Save', 'Incomplete'], ['Complete or Post', 'Post = save + complete + post'], ['Repeat later?', 'Copy the batch (source AutoCopy)']],
  example: `
    <p>Vision Gulf FZE's accountant finds AED 12,000 of sales-team travel booked to cost centre 1100 Admin instead of 1200 Sales. She creates batch <code>MAR-27 Reclass travel</code>, category Adjustment, currency AED, two lines (debit cost centre 1200, credit cost centre 1100), attaches the email from the sales manager and clicks <b>Post</b>.</p>
    <p>Next month the same mistake happens. She copies the batch, changes period and date, and posts. The copy shows source AutoCopy${c('copy')}.</p>`,
  usecases: `<table><tr><th>Situation</th><th>Manual journal?</th></tr>
    <tr><td>Correct a wrong account on a posted entry</td><td>Yes: reclass journal${c('capture')}</td></tr>
    <tr><td>One-time accrual for an unusual legal fee</td><td>Yes${c('capture')}</td></tr>
    <tr><td>Monthly rent accrual, same every month</td><td>No: recurring journal or spreadsheet template${c('capture')}</td></tr>
    <tr><td>Thousands of lines from a payroll system</td><td>No: import${c('capture')}</td></tr></table>`,
  gotchas: `<ul>
    <li>A journal is available for posting only once it's saved, completed and, if needed, approved${c('over')}. Use Save if someone must review first.</li>
    <li>Currency can be changed only on an unposted journal${c('chcur')}.</li>
    <li>A copied batch has source AutoCopy, so source-based rules (approval, reversal criteria) treat it differently from Manual${c('copy')}. ⚠ Unverified — field knowledge: check your approval rules include AutoCopy.</li>
    <li>Posted journals can't be changed: reverse or enter a correcting journal${c('over')}.</li></ul>`,
  reports: `<ul><li>See 1B.1 for the Journal Batch Summary Report and Posting Execution report.</li></ul>`,
  security: `<ul><li>Your data access set must give write access to the ledger or its balancing or management segment values to create the journal${c('comp')}.</li><li>The Post privilege can be separated from create/edit${c('over')}.</li></ul>`,
  takeaways: `<ul><li>Manual = one-off: corrections, reclasses, unusual accruals.</li><li>Save → Complete → Post; the Post button does all three.</li><li>Copy a batch to reuse it; the copy's source is AutoCopy.</li></ul>`,
}));

FFA.topics['gl-1b-3'] = topic(['fx', 'chcur', 'rtguide', 'rtex', 'balcur', 'single', 'inv', 'codes'], c => ({
  learn: `<ul><li>What makes a journal "foreign currency".</li><li>The four predefined conversion rate types and when to use each.</li><li>How conversion date and rate are picked.</li><li>Two ledger options that tighten currency rules: balance by currency and single currency per journal.</li></ul>`,
  concept: `
    <p><b>The accounting idea.</b> A company keeps its books in one currency (Vision India: INR). When it records something priced in another currency, it must convert the amount at a rate and date. The original amount is the <i>entered</i> amount; the converted one is the <i>accounted</i> amount.</p>
    <p><b>In Fusion</b>, a currency is foreign if it isn't the ledger currency or a reporting currency used with the journal${c('fx')}. You pick a <b>[[Conversion rate type|conversion rate type]]</b> and a <b>conversion date</b>, and Fusion looks up the rate, except for the User type, where you type it${c('rtguide')}.</p>
    <table><tr><th>Rate type</th><th>Meaning</th><th>Typical use${c('rtex')}</th></tr>
      <tr><td><b>Spot</b></td><td>Rate from the daily rates table for the date</td><td>Volatile currency with rates loaded daily</td></tr>
      <tr><td><b>Corporate</b></td><td>Company-set rate from the daily rates table</td><td>Stable currency with one rate used across divisions for the month</td></tr>
      <tr><td><b>User</b></td><td>You enter the rate on the journal</td><td>One-off transaction in a currency you don't maintain rates for</td></tr>
      <tr><td><b>Fixed</b></td><td>Fixed relationship between currencies</td><td>The doc's example is the French franc fixed to the euro from 1 January 1999</td></tr></table>
    <p>You can define more rate types; they can't be deleted${c('rtguide')}. Rate types also feed reporting-currency and secondary-ledger conversion, revaluation and translation${c('rtguide')}.</p>`,
  process: `
    <ol>
      <li>Create Journal; set <b>Currency</b> to the foreign currency${c('fx')}.</li>
      <li>Pick the <b>Conversion Rate Type</b>. For User, type the <b>Conversion Rate</b>${c('fx')}.</li>
      <li><b>Conversion Date</b> defaults to the accounting date. Change it to use another day's rate, but it must stay within the journal's accounting period${c('chcur')}.</li>
      <li>For a single-currency journal, conversion details sit on the journal; for a cross-currency journal, on each line${c('chcur')}.</li>
      <li>Enter lines in the foreign currency; Fusion calculates accounted amounts. Post.</li></ol>
    <p>To show the <b>Inverse Conversion Rate</b> field on the journal pages, add it with Personalization${c('inv')}.</p>`,
  accounting: `
    <p>Vision India pays a US consultant USD 2,000, booked at a User rate of 83.00 (illustrative rate):</p>
    <table><tr><th>Line</th><th>Account</th><th class="num">Entered USD</th><th class="num">Accounted ₹</th></tr>
      <tr><td>Dr</td><td>101-1300-62300-000-0000 Consulting (illustrative account)</td><td class="num">2,000</td><td class="num">1,66,000</td></tr>
      <tr><td>Cr</td><td>101-0000-21100-000-0000 Trade payables</td><td class="num">2,000</td><td class="num">1,66,000</td></tr></table>
    <p>Later rate changes on the open payable are handled by revaluation (1F).</p>`,
  config: `
    <table><tr><th>Setting</th><th>Where</th><th>What it does</th><th>Default</th><th>Downstream impact</th><th>Change after use?</th></tr>
      <tr><td>Conversion rate types</td><td>Manage Conversion Rate Types${c('rtguide')}</td><td>Rate families, e.g. Spot, Corporate, User, Fixed</td><td>Four predefined</td><td>Used by journals, reporting currencies, revaluation, translation</td><td>Can't be deleted${c('rtguide')}</td></tr>
      <tr><td>Enforce Inverse Relationship</td><td>Rate type${c('rtguide')}</td><td>Keeps B→A as the inverse of A→B in daily rates</td><td>Not stated in docs</td><td>Editing one rate updates the other</td><td>Not stated</td></tr>
      <tr><td>Pivot / contra currencies, Enable Cross Rates, Allow Cross Rates Override</td><td>Rate type${c('rtguide')}</td><td>Derive EUR↔CAD from USD↔EUR and USD↔CAD</td><td>Override off</td><td>Run Daily Rates Import and Calculation after adding contras</td><td>Yes; old cross rates stay until deleted${c('rtguide')}</td></tr>
      <tr><td>Require manually entered journals balance by currency</td><td>Specify Ledger Options › Journal Processing Balancing${c('balcur')}</td><td>Manual and spreadsheet journals must balance per entered currency or can't be saved</td><td>Off ⚠ Unverified — field knowledge</td><td>Auto-enabled on secondary ledgers and reporting currencies${c('balcur')}</td><td>Not stated</td></tr>
      <tr><td>Limit a journal to a single currency</td><td>Specify Ledger Options › Journal Processing Entry, plus Limit Journal to Single Currency on Manage Journal Sources${c('single')}</td><td>One currency per journal for that source; import splits journals by currency</td><td>Off ⚠ Unverified — field knowledge</td><td>Not allowed for Allocations, AutoCopy, Balance Transfer, Closing Journal, Revaluation sources${c('single')}</td><td>Not stated</td></tr></table>`,
  flow: [['Pick currency', 'Foreign = not ledger or reporting currency'], ['Pick rate type', 'Spot / Corporate / User / Fixed / custom'], ['Conversion date', 'Defaults to accounting date; must be in period'], ['Rate', 'From daily rates, or typed for User'], ['Accounted amount', 'Calculated; post']],
  example: `
    <p>Vision US Inc follows the doc's pattern${c('rtex')}: <b>Corporate</b> for CAD (stable, one monthly rate), <b>Spot</b> for MXN-type volatile currencies, <b>User</b> for a one-off HKD invoice. Vision India turns on <b>Require manually entered journals balance by currency</b>, so a USD/INR cross-currency journal that balances in INR but not in USD can't be saved${c('balcur')}.</p>`,
  usecases: `<table><tr><th>Need</th><th>Use</th></tr>
    <tr><td>Group-wide monthly rate</td><td>Corporate rate type${c('rtex')}</td></tr>
    <tr><td>Daily market rate</td><td>Spot${c('rtex')}</td></tr>
    <tr><td>Rate agreed with a bank on one deal</td><td>User${c('fx')}</td></tr>
    <tr><td>Auditors want each currency to balance on its own</td><td>Balance by currency option${c('balcur')}</td></tr>
    <tr><td>Interface sends mixed currencies but you want one per journal</td><td>Single-currency option + source setting${c('single')}</td></tr></table>`,
  gotchas: `<ul>
    <li>No rate in the daily rates table for that type and date → the journal can't convert. In import this is error EC06${c('codes')}.</li>
    <li>Conversion date must be inside the journal's period${c('chcur')}.</li>
    <li>Changing the currency recalculates entered and accounted amounts, and is allowed only before posting${c('chcur')}.</li>
    <li>Turning off Enable Cross Rates stops new cross rates but keeps old ones until you delete them${c('rtguide')}.</li></ul>`,
  reports: `<ul><li>Daily rates and their maintenance are covered in 2E (currencies and conversion rates).</li></ul>`,
  security: `<ul><li>Same as any journal: write access to the ledger through your data access set.</li></ul>`,
  takeaways: `<ul><li>Spot, Corporate, User, Fixed are predefined; User needs a typed rate.</li><li>Conversion date defaults to accounting date and must be in period.</li><li>Balance-by-currency and single-currency are ledger options that flow to secondary ledgers and reporting currencies.</li></ul>`,
}));

FFA.topics['gl-1b-4'] = topic(['stat', 'comp', 'codes', 'ledopt'], c => ({
  learn: `<ul><li>What statistical amounts are and why finance tracks them.</li><li>How a STAT journal differs from a money journal.</li><li>How statistics feed allocations.</li></ul>`,
  concept: `
    <p><b>The accounting idea.</b> Some numbers finance needs aren't money: headcount, square metres, units produced. They drive cost sharing, such as splitting rent by floor space.</p>
    <p><b>In Fusion</b>, you record them in a journal with the <b>STAT</b> currency. Debits don't have to equal credits${c('stat')}${c('comp')}. Posted statistical balances can then be used in allocation journals${c('stat')}.</p>`,
  process: `<ol><li>Create Journal, currency <b>STAT</b>${c('stat')}.</li><li>Enter lines with the statistical account and quantity.</li><li>Post. The balance builds up like any account balance.</li></ol>`,
  accounting: `
    <p>Vision US hires staff. Headcount journal (STAT):</p>
    <table><tr><th>Cost centre</th><th class="num">Debit</th><th class="num">Credit</th></tr>
      <tr><td>1200 Sales</td><td class="num">12</td><td></td></tr>
      <tr><td>1300 Finance</td><td class="num">10</td><td class="num">4</td></tr>
      <tr><td>1100 Admin</td><td class="num">8</td><td></td></tr>
      <tr><th>Total</th><th class="num">30</th><th class="num">4</th></tr></table>
    <p>Same shape as Oracle's headcount example: totals don't match, and that's allowed${c('stat')}.</p>`,
  flow: [['Count something', 'Headcount, area, units'], ['STAT journal', 'Debits ≠ credits allowed'], ['Post', 'Builds a statistical balance'], ['Allocate', 'Use as a driver']],
  example: `<p>Vision India shares office rent across cost centres by headcount. Each month HR's headcount goes in as a STAT journal; the rent allocation (1B.14) reads those balances.</p>`,
  usecases: `<ul><li>Headcount for cost allocation${c('stat')}.</li><li>Floor space for rent sharing.</li><li>Units produced for cost-per-unit reporting.</li></ul>`,
  gotchas: `<ul><li>Statistical entries post without balancing${c('stat')}.</li><li>To enter monetary and statistical amounts on the same journal line, enable the ledger option <b>Allow mixed statistical and monetary journals</b>${c('ledopt')}.</li><li>In import, the statistical amount belongs in the entered debit or credit column, otherwise error EM07${c('codes')}.</li></ul>`,
  security: `<ul><li>Same as any journal.</li></ul>`,
  takeaways: `<ul><li>STAT currency, no balancing needed.</li><li>Main purpose: drivers for allocations and ratios.</li></ul>`,
}));
FFA.topics['gl-1b-5'] = topic(['dff', 'dffsearch', 'attaudit', 'atturl'], c => ({
  learn: `<ul><li>What a descriptive flexfield (DFF) is and its three kinds of segments.</li><li>How to make extra fields appear only for one ledger or one account.</li><li>How to attach and audit supporting documents.</li></ul>`,
  concept: `
    <p><b>The business idea.</b> Auditors often want more than accounts and amounts: a voucher number, a contract reference, a litigation file. Rather than squeezing these into descriptions, Fusion gives you extra configurable fields.</p>
    <p>A [[Descriptive flexfield|descriptive flexfield]] has <b>global segments</b> (always shown if enabled), a <b>context segment</b> (decides which extra fields appear) and <b>context-sensitive segments</b> (shown for a given context value)${c('dff')}. GL has DFFs on journal batches and journals, among others${c('dff')}.</p>`,
  process: `
    <h3>Make fields depend on the ledger or the account</h3>
    <p>Oracle's example${c('dffsearch')}:</p>
    <ol>
      <li>Find each ledger's ID on Manage Primary Ledgers (add the Ledger ID column from View › Columns).</li>
      <li>In <b>Manage General Ledger Descriptive Flexfields</b>, set the <b>Journal Lines</b> flexfield (code GL_JE_LINES) context to default from the Ledger ID parameter. Add required segments under each ledger ID context.</li>
      <li>For account-based fields, set the <b>Journals Captured Information</b> flexfield (GL_CAPTURED_INFO) context to default from the Natural Account parameter, and add segments under contexts such as the legal-expense account value.</li>
      <li>Deploy each flexfield. The prompts appear on Create Journal and the Create Journal spreadsheet, and required ones must be filled to save.</li></ol>
    <h3>Search by DFF</h3><p>On Manage Journals Advanced Search, add global and context segments; after you pick a context value, its segments appear in Add Fields${c('dffsearch')}.</p>
    <h3>Attachments</h3>
    <p>In the Create Journal spreadsheet's Single Journal tab, the <b>Journal Attachment URLs</b> field takes several URLs starting http://, https:// or ftp://, separated by <code>|</code>. They're saved at batch level${c('atturl')}.</p>
    <p>To audit attachment activity (insert, check in, delete, update, download), enable <b>Journal Batch Attachments</b> and <b>Journal Header Attachments</b> in <b>Manage Audit Policies</b> for product General Ledger${c('attaudit')}.</p>`,
  config: `
    <table><tr><th>Setting</th><th>What it does</th><th>Default</th><th>Downstream impact</th></tr>
      <tr><td>Journal Lines DFF (GL_JE_LINES) context = Ledger ID${c('dffsearch')}</td><td>Fields per ledger</td><td>Not configured</td><td>Required segments block saving until filled</td></tr>
      <tr><td>Journals Captured Information DFF (GL_CAPTURED_INFO) context = Natural Account${c('dffsearch')}</td><td>Fields per account value</td><td>Not configured</td><td>Same, on Create Journal and spreadsheet</td></tr>
      <tr><td>Audit policy: Journal Batch / Journal Header Attachments${c('attaudit')}</td><td>Tracks attachment activity</td><td>Off</td><td>Viewable in Audit Reports; only UI-added attachments are audited</td></tr></table>`,
  flow: [['Need extra info', 'Voucher no., file ref'], ['Configure DFF', 'Context by ledger or account'], ['Deploy', 'Fields appear on page and spreadsheet'], ['Enter journal', 'Required fields enforced'], ['Search / audit', 'Advanced Search; Audit Reports']],
  example: `<p>Vision India must quote a source voucher number on every journal line; Vision US doesn't. Using the Journal Lines DFF with the ledger ID as context, only Vision India's journals show a required <i>Source Voucher Number</i>. For account 62100 Rent, a <i>Lease agreement no.</i> field is added through the Captured Information DFF, following Oracle's account-based pattern${c('dffsearch')}.</p>`,
  usecases: `<ul><li>Country-specific statutory references per ledger${c('dffsearch')}.</li><li>Extra evidence for sensitive accounts (legal, insurance)${c('dffsearch')}.</li><li>Linking supporting documents stored elsewhere by URL${c('atturl')}.</li><li>Audit trail of who downloaded or deleted attachments${c('attaudit')}.</li></ul>`,
  gotchas: `<ul><li>Only attachments added through the user interface are audited${c('attaudit')}.</li><li>Spreadsheet attachment URLs land on the batch, not the journal${c('atturl')}.</li><li>Changes need a flexfield deploy before users see them${c('dffsearch')}.</li></ul>`,
  security: `<ul><li>Enabling audit needs the Manage Audit Policies privilege (FND_MANAGE_AUDIT_POLICIES_PRIV); viewing audit history needs View Audit History (FND_VIEW_AUDIT_HISTORY_PRIV)${c('attaudit')}.</li></ul>`,
  takeaways: `<ul><li>DFF = global + context + context-sensitive segments.</li><li>Use ledger ID or natural account as context to show fields only where needed.</li><li>Attachment audit is opt-in through Manage Audit Policies.</li></ul>`,
}));

FFA.topics['gl-1b-6'] = topic(['wb', 'wbopt', 'wbbal', 'group', 'atturl'], c => ({
  learn: `<ul><li>Why finance teams prefer the Excel journal workbook for volume.</li><li>Setup, download, the two worksheets and submission options.</li><li>How the upload groups lines and checks balancing.</li><li>How to change the default submission option.</li></ul>`,
  concept: `<p><b>The idea.</b> Typing 300 lines on a web page is slow. The <b>Create Journals</b> workbook lets you prepare journals offline in Excel, share them for review, or keep them as templates for recurring entries${c('wb')}.</p>`,
  process: `
    <ol>
      <li><b>Setup</b>: install the Excel add-in from Tools › <b>Download Desktop Integration Installer</b>${c('wb')}.</li>
      <li><b>Download</b>: Journals work area › <b>Create Journal in Spreadsheet</b> (Create Encumbrance Journal in Spreadsheet for encumbrances)${c('wb')}.</li>
      <li><b>Enter</b>: <i>Single Journal</i> sheet = one journal for one ledger; <i>Multiple Journals</i> sheet = many journals and batches across ledgers${c('wb')}.</li>
      <li><b>Submit</b> on the Create Journal ribbon. Initial checks (accounting date, valid category) show in the Status Viewer${c('wb')}.</li>
      <li>Choose a submission option${c('wb')}:
        <ul><li><b>Save to Interface</b>: run import and posting later.</li><li><b>Submit Journal Import</b>: post later.</li><li><b>Submit Journal Import and Posting</b> (default).</li></ul>
        Extra options: <b>Import Descriptive Flexfields</b>, <b>Defer Account Validations to Journal Import</b> (faster for high volume; combinations are validated and created by Import Journals; third-party control accounts aren't checked), <b>Send Email Notification for Journal Import Failures</b>.</li></ol>
    <h3>Group ID</h3>
    <p>Profile option <code>GLDI_GROUP_ID_AUTO_GENERATED</code> (set at Site level in Manage General Ledger Profile Options): <b>No</b> (default) puts your user ID in Group ID and lets you change it; <b>Yes</b> leaves it blank and assigns a sequence number on submit, shown in the confirmation${c('group')}.</p>`,
  accounting: `<p>No different from a manual journal. What changes is validation: lines are grouped into a journal when batch name and description, source, journal name and description, ledger, category, clearing company and (if legal-entity sequencing is on) legal entity match${c('wbbal')}.</p>`,
  config: `
    <table><tr><th>Setting</th><th>What it does</th><th>Default</th><th>Allowed values</th><th>Downstream impact</th></tr>
      <tr><td>GLDI_GROUP_ID_AUTO_GENERATED (profile)${c('group')}</td><td>How Group ID is filled</td><td>No</td><td>No / Yes</td><td>Yes = system sequence, not editable</td></tr>
      <tr><td>Lookup type GL_JE_PROCESSING_OPTIONS, code FDI_DEFAULT_SUBMIT_OPTION${c('wbopt')}</td><td>Default submission option</td><td>Submit Journal Import and Posting</td><td>Meaning DEFAULT_SAVE, DEFAULT_IMPORT, DEFAULT_IMPORT_POST</td><td>Changes what users get by default</td></tr>
      <tr><td>Lookup codes FDI_HIDE_… (e.g. FDI_HIDE_SAVE_TO_INTERFACE, FDI_HIDE_DEFER_ACCT_VAL)${c('wbopt')}</td><td>Hide options in the submit dialog</td><td>None hidden</td><td>Enabled codes hide options</td><td>At least one option must stay in each of the Submission Option and Import Descriptive Flexfield groups</td></tr>
      <tr><td>Balancing Threshold Percent / Amount (ledger options)${c('wbbal')}</td><td>Tolerance for accounted-amount differences in single-currency journals</td><td>Not stated</td><td>Percent or amount</td><td>Above the larger of the two, the journal is unbalanced</td></tr></table>`,
  flow: [['Install add-in', 'Tools work area'], ['Download', 'Create Journal in Spreadsheet'], ['Enter', 'Single or Multiple Journals sheet'], ['Submit', 'Validations in Status Viewer'], ['Import + post', 'Or save to interface / import only']],
  example: `
    <p>Vision US Inc's quarter-end adjustments arrive from five managers. The accountant keeps one Multiple Journals workbook, collects lines, and submits with <b>Submit Journal Import and Posting</b>.</p>
    <p>One EUR line has entered debit 240 = credit 240 but accounted 270.40 vs 270.82. The difference is 0.155%, under the ledger's 1% threshold, so it's balanced, the same arithmetic as Oracle's example${c('wbbal')}. If any journal on the sheet were unbalanced, <b>none</b> would upload${c('wbbal')}.</p>`,
  usecases: `<ul><li>Month-end accruals from several preparers.</li><li>Recurring entries kept as a template and updated monthly${c('wb')}.</li><li>Journals for several ledgers in one go (Multiple Journals sheet)${c('wb')}.</li><li>Supporting documents as URLs on the Single Journal tab${c('atturl')}.</li></ul>`,
  gotchas: `<ul>
    <li>One unbalanced journal stops the whole worksheet from uploading${c('wbbal')}.</li>
    <li>Different clearing companies on lines of the same journal name are validated as separate journals, so each must balance${c('wbbal')}.</li>
    <li>Journals must balance to upload if balance-by-currency is on, or if it's off and suspense isn't enabled${c('wb')}.</li>
    <li>Defer Account Validations skips third-party control account checks at upload${c('wb')}.</li></ul>`,
  reports: `<ul><li>Status Viewer pane shows upload results${c('wb')}; import results are in the Import Journals process log.</li></ul>`,
  security: `<ul><li>Same journal privileges and data access as the web page.</li></ul>`,
  takeaways: `<ul><li>Workbook = volume and templates; Single vs Multiple Journals sheets.</li><li>Default submit = import and post; change it with GL_JE_PROCESSING_OPTIONS.</li><li>All journals on the sheet must balance or nothing uploads.</li></ul>`,
}));

FFA.topics['gl-1b-7'] = topic(['imp', 'impdata', 'codes', 'freeze', 'sus'], c => ({
  learn: `<ul><li>How data from other systems becomes GL journals.</li><li>The FBDI route: template → CSV → Load Interface File for Import → Import Journals.</li><li>How to fix or delete rows that fail.</li><li>How to read import error codes.</li></ul>`,
  concept: `
    <p><b>The idea.</b> Detailed transactions live in [[Subledger|subledgers]] and other systems (payroll, a legacy ERP). GL needs their accounting, in summary or detail. <b>Journal import</b> brings it in${c('imp')}.</p>
    <p>All imports go through the GL interface table (GL_INTERFACE). Each load is identified by <b>source and group ID</b>; Import Journals processes one table at a time${c('imp')}. GL's own processes, such as allocations, revaluation and balance transfers, also create journals through journal import${c('imp')}.</p>`,
  process: `
    <h3>1. Load the interface</h3>
    <ol><li>Get the <b>Journal Import</b> Excel template from the File-Based Data Import for Financials guide${c('impdata')}.</li>
      <li>Fill the GL_INTERFACE tab. Don't reorder or delete columns; hide unused ones${c('impdata')}.</li>
      <li>Click <b>Generate CSV File</b> (creates a .zip)${c('impdata')}.</li>
      <li>Scheduled Processes › <b>Load Interface File for Import</b>, Import Process = Import Journals, Data File = your zip${c('impdata')}.</li></ol>
    <h3>2. Import</h3>
    <p>Journals work area › <b>Import Journals</b>, enter parameters${c('impdata')}. Journals can be created in an open or future enterable period, but posted only in an open one${c('imp')}.</p>
    <h3>3. Fix errors</h3>
    <ul><li><b>Correct</b>: read the log, open <b>Correct Import Errors</b>, search by Source and Group ID, fix and Upload (if you save to the interface, rerun Import Journals)${c('impdata')}.</li>
      <li><b>Delete</b>: <b>Delete Import Data</b> task with the Import Journals process ID${c('impdata')}.</li>
      <li>Rows still NEW and never imported: <b>Purge Interface Tables</b> with Import Process = Import Journals and the load request ID${c('impdata')}.</li></ul>`,
  accounting: `<p>Imported journals follow the same balancing rules at posting. If unbalanced and suspense posting is allowed, import still processes them (warning WU01); if not allowed, error EU02${c('codes')}. At posting, GL adds balancing lines in this order: suspense, journal rounding, intercompany, entered currency, rounding by balancing segment${c('sus')}.</p>`,
  config: `
    <table><tr><th>Setting</th><th>What it does</th><th>Default</th><th>Downstream impact</th></tr>
      <tr><td>Journal source: <b>Import Using Key</b>${c('imp')}</td><td>Identifies the source by a language-independent key</td><td>Not stated</td><td>Recommended when importing in a foreign language</td></tr>
      <tr><td>Journal source: <b>Freeze Journals</b>${c('freeze')}</td><td>Stops edits to imported journals</td><td>Not stated</td><td>Yes = no edits; Partial - Allow Import Correction Only = edits only in the correction spreadsheet</td></tr>
      <tr><td>Period status${c('imp')}</td><td>Open or Future Enterable to import</td><td>—</td><td>Posting needs Open</td></tr>
      <tr><td>Cross-validation rules${c('imp')}</td><td>Checked only when import creates a new combination</td><td>—</td><td>Existing combinations aren't rechecked</td></tr></table>`,
  flow: [['Source system', 'Payroll, legacy ERP'], ['Template → CSV', 'GL_INTERFACE tab'], ['Load Interface File', 'Import Process = Import Journals'], ['Import Journals', 'Creates unposted journals'], ['Errors?', 'Correct Import Errors or Delete Import Data'], ['Post', 'Open period']],
  example: `<p>Vision Gulf FZE's third-party payroll sends a monthly file. The analyst loads it with Load Interface File for Import, then runs Import Journals with source Payroll (illustrative source) and the group ID. Import fails with <b>EP01</b>: the date isn't in any open or future enterable period${c('codes')}. She opens the period, reruns Import Journals, then posts. The source has Freeze Journals = Yes, so nobody can change payroll journals in GL${c('freeze')}.</p>`,
  usecases: `<ul><li>Non-Oracle subledgers (payroll, billing)${c('imp')}.</li><li>Historical balances from a legacy ledger at go-live${c('imp')}.</li><li>Foreign currency and encumbrance journals${c('imp')}.</li></ul>`,
  gotchas: `<ul>
    <li>Control accounts don't block import${c('imp')}.</li>
    <li>Cross-validation applies only to new combinations created by import${c('imp')}.</li>
    <li>Additional Information can't be imported; enter it on the journal pages${c('impdata')}.</li>
    <li>Error codes appear in the Import Journals log on Scheduled Processes${c('codes')}; see the Errors library for the common ones.</li></ul>`,
  reports: `<ul><li>Import Journals log and output: error codes per row${c('codes')}.</li></ul>`,
  security: `<ul><li>EM29 means you lack access to that ledger and account combination${c('codes')}: check your data access set.</li></ul>`,
  takeaways: `<ul><li>Everything enters via GL_INTERFACE, keyed by source + group ID.</li><li>Load Interface File for Import → Import Journals → post.</li><li>Fix rows with Correct Import Errors, or remove them with Delete Import Data / Purge Interface Tables.</li></ul>`,
}));
})();
