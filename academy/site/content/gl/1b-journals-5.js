// gl-1b-18: journal entry types at a glance. Original summary; every Fusion fact is cited to 26D. Dr/Cr lines are general accounting, marked as such.
(function () {
const S = FFA.S, G = t => S('faugl', t), I = t => S('faigl', t);
const SRC = {
  comp: G('Journal Entry Components'), rev: G('Journal Reversals'), rec: G('Overview of Recurring Journals'), rtype: G('Types of Recurring Journals'),
  alloc: G('Overview of Allocations and Periodic Entries'), auto: G('Create an AutoPost Criteria Set'),
  sle: S('fausl', 'Overview of Subledger Journal Entry'), fa: S('faalm', 'Run the Create Accounting for Assets Process'),
  icb: I('Intercompany Balancing Rules'), cal: I('How Charts of Accounts, Ledgers, Legal Entities, and Business Units Are Created Using Spreadsheets'), calopt: I('Accounting Calendar Options'),
};
const L = (h, t) => `<a href="#t--${h}">${t}</a>`;
const R = (type, who, tool, ex, go) => `<tr><td><b>${type}</b></td><td>${who}</td><td>${tool}</td><td>${ex}</td><td>${go}</td></tr>`;

FFA.topics['gl-1b-18'] = FFA.topic(SRC, ['comp', 'sle', 'fa', 'rev', 'rec', 'rtype', 'alloc', 'icb', 'cal', 'calopt', 'auto'], c => ({
  learn: `<ul><li>The eight kinds of journal you meet in a Fusion ledger, and which tool creates each one.</li><li>Which ones you key in GL and which ones you must fix at source.</li><li>Where in this course each type is taught in depth.</li></ul>`,
  usecases: `<ul><li>An interviewer asks "what types of journal entries have you handled in Fusion?"</li><li>A new accountant at Vision India wants to know why some journals can be edited in GL and others can't.</li></ul>`,
  concept: `<p>"Journal type" isn't a field in Fusion. Every journal is a batch, a journal and lines${c('comp')}; what differs is <b>who creates it and with which tool</b>. Grouping them this way is a teaching aid, not an Oracle classification.</p>
    <table class="tbl"><tr><th>Type</th><th>Created by</th><th>Fusion tool</th><th>Vision India example (INR)</th><th>Learn it in</th></tr>
    ${R('Subledger (automatic)', 'Payables, Receivables, Cash Management, Assets…', `Create Accounting applies accounting rules to events${c('sle')}`, 'Supplier invoice 50,000: Dr Expense / Cr Liability', L('gl--gl-1g-1', '1G.1'))}
    ${R('Manual', 'GL accountant', 'Create Journal, or a spreadsheet', 'Bank charges keyed from a bank advice', L('gl--gl-1b-2', '1B.2') + ', ' + L('gl--gl-1b-6', '1B.6'))}
    ${R('Accrual with reversal', 'GL accountant', `A journal with a reversal period and method; reversal criteria sets reverse it automatically${c('rev')}`, 'March electricity 18,000 accrued, reversed in April', L('gl--gl-1b-10', '1B.10'))}
    ${R('Recurring', 'GL, on a schedule', `Recurring journals: skeleton, standard or formula${c('rtype')}`, 'Monthly rent 75,000 as a standard entry', L('gl--gl-1b-13', '1B.13'))}
    ${R('Allocation', 'GL, from balances', `Calculation Manager rules on the GL balances cube${c('alloc')}`, 'IT cost spread to cost centres by headcount', L('gl--gl-1b-14', '1B.14') + ', ' + L('gl--gl-1b-15', '1B.15'))}
    ${R('Reclass', 'GL accountant', `A manual journal; Oracle lists reclassifications among journals you may reverse${c('rev')}`, 'Marketing 20,000 moved from cost centre A to B', L('gl--gl-1b-2', '1B.2'))}
    ${R('Intercompany', 'GL balancing, or the Intercompany module', `Intercompany balancing rules build the receivable and payable lines${c('icb')}`, 'Vision India pays a cost for Vision Gulf', L('gl--gl-1d-1', '1D.1') + ', ' + L('gl--gl-2g-3', '2G.3'))}
    ${R('Depreciation', 'Assets', `Create Accounting for Assets${c('fa')}`, 'Laptop 1,20,000 over 5 years: 2,000 a month', L('fa--fa-1d-1', 'FA 1D.1') + ', ' + L('fa--fa-1n-2', 'FA 1N.2'))}
    </table>
    <p><b>Adjusting-period entries</b> are a ninth case: ordinary manual journals entered in an adjusting period, which keeps closing and audit adjustments out of monthly activity${c('cal')}. The calendar's adjusting period frequency decides how many are created and when${c('calopt')}. See ${L('gl--gl-2d-1', '2D.1')}.</p>`,
  process: `<ol><li>Ask where the transaction started. If a subledger owns it, account it there and let Create Accounting send it to GL${c('sle')}.</li><li>If it's a one-off with no subledger, key a manual journal.</li><li>If it must undo itself next month, give it a reversal period and method, or let a reversal criteria set do it${c('rev')}.</li><li>If it repeats with the same accounts, use a recurring journal${c('rec')}; if it's driven by balances, use an allocation rule${c('alloc')}.</li><li>Post, by hand or with an AutoPost criteria set${c('auto')}.</li></ol>`,
  accounting: `<p>The Dr/Cr lines in the table are standard double entry for teaching, not taken from an Oracle page. Your accounts come from your chart of accounts and, for subledger journals, your accounting rules.</p>
    <p><b>Reclass vs reversal.</b> A reversal backs out a whole journal. A reclass leaves the original in place and moves only the amount: Dr Marketing (CC B) 20,000 / Cr Marketing (CC A) 20,000. Profit doesn't change.</p>`,
  flow: `<ol><li>Transaction</li><li>Subledger or GL entry</li><li>Journal (batch, journal, lines)${c('comp')}</li><li>Post</li><li>Balances and reports</li></ol>`,
  example: `<p>Vision India, March close:</p><ul><li>Payables invoices and Assets depreciation arrive through Create Accounting.</li><li>The accountant keys an electricity accrual of 18,000 with April as the reversal period${c('rev')}.</li><li>Rent of 75,000 is generated from a standard recurring journal${c('rtype')}.</li><li>IT costs are allocated to cost centres from the balances cube${c('alloc')}.</li><li>A 20,000 miscoding is reclassed with a manual journal.</li></ul>`,
  gotchas: `<ul><li>Recurring journals still exist in 26D alongside Calculation Manager allocations${c('rec')}${c('alloc')}. Some study notes say allocations replaced them; the 26D guide documents both.</li><li>Fix a subledger journal at source, not in GL, so the subledger and GL stay reconciled. See ${L('gl--gl-1g-3', '1G.3')}.</li><li>A goods-received-not-invoiced accrual is created by the receipt accounting, not by a manual GL accrual. ⚠ Unverified — field knowledge.</li></ul>`,
  reports: `<p>Journals reports and the trial balance: see ${L('gl--gl-1h-6', '1H.6')}.</p>`,
  security: `<p>Who can enter, approve and post depends on your GL job roles and data access sets: see ${L('gl--gl-2h-1', '2H.1')}.</p>`,
  takeaways: `<ul><li>"Type" means who made the journal and with which tool, not a field.</li><li>Subledger and depreciation journals are fixed at source; manual, accrual, reclass and adjustment journals are keyed in GL.</li><li>Recurring journals and allocations are both in 26D.</li></ul>`,
}));
})();
