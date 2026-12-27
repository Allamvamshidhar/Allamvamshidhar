// fa-1d-4: worked example of first-year depreciation prorated by days, and every period after it to the end of life.
// The figures follow a calculation the user checked against their own instance (Dec 2026); the rules are cited from 26D.
(function () {
const S = FFA.S;
const SRC = {
  calc: S('faalm', 'How Depreciation Is Calculated'), one: S('faalm', 'How is an asset with a 1 month life depreciated?'),
  conv: S('faias', 'Prorate and Retirement Conventions'), book: S('faias', 'Create a Corporate Book'),
};
const n = v => v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const M = 175000 / 12;                       // 14,583.33 a month, Evenly
const FY = [131849.32, 175000, 175000, 43150.68];
// [fiscal year, months, Evenly amounts, By days amounts]
const R = [
  ['2026', 'Apr', 15182.65, 14383.56], ['2026', 'May–Dec (each)', M, '14,383.56 (30-day months) or 14,863.01 (31-day months)'],
  ['2027', 'Jan–Dec (each)', M, 'Day rate 479.45 × days in the month, e.g. Feb 13,424.66'],
  ['2028', 'Jan–Dec (each)', M, 'Leap year: day rate 478.14 × days, e.g. Feb 13,866.12'],
  ['2029', 'Jan', M, 14863.01], ['2029', 'Feb', M, 13424.66], ['2029', 'Mar', 13984.02, 14863.01],
];
const cell = v => typeof v === 'number' ? n(v) : v;
const bar = (y, v, col) => `<div style="display:flex;align-items:center;gap:8px;margin:3px 0"><span style="width:44px">${y}</span><span style="display:inline-block;height:16px;width:${(v / 175000 * 70).toFixed(1)}%;background:${col};border-radius:3px"></span><span>${n(v)}</span></div>`;

FFA.topics['fa-1d-4'] = FFA.topic(SRC, ['calc', 'conv', 'book', 'one'], c => ({
  learn: `<ul><li>How Oracle Assets works out depreciation for the first, partial year when the prorate convention counts days.</li><li>Why the first month's depreciation is higher than the months after it.</li><li>The full month-by-month schedule to the last period of the asset's life, under both Divide Depreciation choices.</li></ul>`,
  usecases: `<ul><li>Vision US capitalizes a USD 525,000 server rack on 1 April and the controller asks why April's depreciation isn't 525,000 ÷ 36.</li><li>An auditor asks you to tie the year's depreciation back to the number of days the asset was in service.</li></ul>`,
  concept: `<p><b>In simple words:</b> Oracle first decides how much depreciation belongs to the whole fiscal year, then splits that amount across the months.</p>
    <ol><li><b>Fiscal-year amount.</b> The prorate convention and date placed in service give the prorate date. When your reporting rules count days, the prorate convention has 365 periods, one per day, so the first year's amount depends on the exact day you added the asset${c('conv')}.</li>
    <li><b>Split into periods.</b> The depreciation calendar and the Divide Depreciation option share that fiscal-year amount across periods. <i>Evenly</i> divides the annual depreciation by the number of periods in the year. <i>By days</i> divides it by the days the asset depreciates in the year and multiplies by the days in each period${c('calc')}.</li></ol>
    <p>A life of 3 years placed in service mid-year touches 4 fiscal years, because the asset's life has more fiscal years than its calendar life when it starts during a year${c('calc')}.</p>`,
  process: `<p><b>Vision US Inc</b> (fiscal year January–December). Cost USD 525,000, straight line, 3-year life, no salvage, date placed in service 1 April 2026. Daily prorate convention, monthly depreciation calendar.</p>
    <table class="tbl"><tr><th>Step</th><th>Working</th><th>Result</th></tr>
    <tr><td>1. Annual depreciation</td><td>525,000 ÷ 3</td><td>175,000.00</td></tr>
    <tr><td>2. Monthly depreciation (Evenly)</td><td>175,000 ÷ 12</td><td>14,583.33</td></tr>
    <tr><td>3. Days in service in 2026</td><td>1 Apr to 31 Dec</td><td>275 days</td></tr>
    <tr><td>4. Depreciation for 2026, by days</td><td>175,000 ÷ 365 × 275</td><td><b>131,849.32</b></td></tr>
    <tr><td>5. What 9 normal months would give</td><td>14,583.33 × 9</td><td>131,250.00</td></tr>
    <tr><td>6. Difference</td><td>131,849.32 − 131,250.00</td><td>599.32</td></tr>
    <tr><td>7. April (first period)</td><td>14,583.33 + 599.32</td><td><b>15,182.65</b></td></tr></table>
    <p>So with <i>Evenly</i>, May to December each take 14,583.33, and April carries the extra 599.32 so that 2026 totals exactly the 275 days' worth. ✓ Matches the user's test-instance figures (Dec 2026); 26D states the fiscal-year rule and the Evenly split but doesn't spell out that the difference lands in the first period.</p>`,
  example: `<h4>Every period to the end of life</h4>
    <table class="tbl"><tr><th>Fiscal year</th><th>Period</th><th>Divide Depreciation = Evenly</th><th>Divide Depreciation = By days</th></tr>
    ${R.map(([y, p, e, d]) => `<tr><td>${y}</td><td>${p}</td><td>${cell(e)}</td><td>${cell(d)}</td></tr>`).join('')}
    </table>
    <p><b>Totals per fiscal year:</b> 2026 131,849.32 · 2027 175,000.00 · 2028 175,000.00 · 2029 43,150.68 (90 days, 1 Jan to 31 Mar) · life 525,000.00.</p>
    ${bar('2026', FY[0], '#1e88e5')}${bar('2027', FY[1], '#43a047')}${bar('2028', FY[2], '#43a047')}${bar('2029', FY[3], '#fb8c00')}
    <p><b>Last year, Evenly:</b> January and February take the normal 14,583.33; March takes what is left, 43,150.68 − 29,166.66 = 13,984.02, so the asset ends at zero net book value on 31 March 2029. ⚠ Unverified — field knowledge: this mirrors the first-year behaviour; run depreciation to the final period in a test instance to confirm.</p>
    <p><b>By days</b> avoids the first-month jump: each month is the day rate × the days in that month (175,000 ÷ 365 = 479.45 a day; 175,000 ÷ 366 = 478.14 in 2028)${c('calc')}. Rounding of a cent or two is settled by the system; check which period takes it in your instance.</p>`,
  config: `<p>The two choices that drive this example are on the corporate book: the prorate calendar and Divide Depreciation (Evenly or By days)${c('book')}${c('one')}.</p>
    ${FFA.screen('Create Corporate Book: depreciation fields', [['Book details', [['Ledger', 'Vision US primary ledger'], ['Depreciation Calendar', 'Monthly, January–December', 'The periods depreciation is posted to.'], ['Prorate Calendar', 'Daily', 'One prorate period per day, so the first year is measured in days.'], ['Current Period', 'Apr-26'], ['Divide Depreciation', 'Evenly | By days', 'Evenly: equal months, first period catches up. By days: amount follows the days in each month.']]]], 'Values are this example\'s, not defaults.')}`,
  accounting: `<p>Each period: debit depreciation expense, credit accumulated depreciation, for that period's amount. Create Accounting for Assets sends the journals to General Ledger (see <a href="#t--fa--fa-1d-1">1D.1</a>)${c('calc')}.</p>
    <table class="tbl"><tr><th>Period</th><th>Dr Depreciation expense</th><th>Cr Accumulated depreciation</th></tr><tr><td>Apr-26</td><td>15,182.65</td><td>15,182.65</td></tr><tr><td>May-26</td><td>14,583.33</td><td>14,583.33</td></tr></table>`,
  gotchas: `<ul><li>Don't check April against cost ÷ 36. The first period includes the catch-up for the days counted in the year.</li><li>A 1-month-life asset fully depreciates in its addition period under Evenly, but can spill into the next month under By days when the prorate date is after the first of the month${c('one')}.</li><li>Changing Divide Depreciation changes the monthly pattern, not the fiscal-year total.</li></ul>`,
  takeaways: `<ul><li>Fiscal-year amount first (prorate convention, by days here), then the split across periods (Evenly or By days).</li><li>Evenly: equal months, with the first period absorbing the difference.</li><li>A 3-year life starting 1 April spans 4 fiscal years and ends on 31 March of the fourth.</li></ul>`,
}));
})();
