// Section 2D (Calendars and conventions): fa-2d-1.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const I = t => S('faias', t);
const SRC = {
  fy: I('Fiscal Years'),
  cal: I('Considerations for Creating Calendars'),
  cr: I('Create an Asset Calendar'),
  conv: I('Prorate and Retirement Conventions'),
};

FFA.topics['fa-2d-1'] = T(['fy', 'cal', 'cr', 'conv'], c => ({
  learn: `<ul><li>Fiscal years, depreciation calendars and prorate calendars.</li><li>Prorate conventions for the first year and retirement conventions for the last.</li><li>Which periods must exist before you start.</li></ul>`,
  usecases: `<ul><li>Vision India needs an April–March fiscal year; Vision US and Vision Gulf use January–December.</li><li>Vision US's tax book uses a quarterly calendar.</li><li>A company that needs a 4-4-5 calendar.</li></ul>`,
  concept: `<p>A <b>fiscal year</b> is usually twelve periods. Define fiscal years from the earliest date placed in service to at least one year beyond the current one. Different corporate books can use different fiscal years, and a tax book can use a different fiscal year from its corporate book${c('fy')}.</p>
    <p>Each book needs a <b>depreciation calendar</b>, which sets the number of periods. It also needs a <b>prorate calendar</b>, which maps each date to a prorate period and so to a rate in the rate table. One calendar can serve both roles and many books${c('cal')}.</p>
    <p>A <b>prorate convention</b> and the date placed in service give the prorate date. That date decides first-year depreciation: half-year puts every asset at mid-year, while following month starts the month after service. A <b>retirement convention</b> does the same for the last year, if your country needs a different rule for retirements${c('conv')}.</p>`,
  process: `<ol><li>Prerequisites: system controls, then fiscal years${c('cal')}.</li>
    <li>Manage Calendars > Create. Enter the name, fiscal year name, periods per year and period suffix${c('cr')}.</li>
    <li>Add the first period (name, number, start and end dates). The next periods fill in automatically when you enter the month prefix. Save${c('cr')}.</li>
    <li>Create prorate conventions covering every date from the oldest in-service date to the end of the current fiscal year${c('conv')}.</li>
    <li>Assign the depreciation and prorate calendars to each book (see 2C.1)${c('cal')}.</li></ol>`,
  accounting: `<p>The calendar decides which period depreciation lands in, and the prorate convention decides how much is taken in the first and last year${c('cal')}${c('conv')}.</p>`,
  config: `<table><tr><th>Setting</th><th>Meaning</th></tr>
    <tr><td>Periods per Year</td><td>For example 12 for monthly${c('cr')}</td></tr>
    <tr><td>Period Suffix</td><td>For example Calendar${c('cr')}</td></tr>
    <tr><td>Prorate periods</td><td>12 for monthly rules; 365 for daily rules${c('conv')}</td></tr>
    <tr><td>Divide depreciation</td><td>By days in each period, or evenly${c('cal')}</td></tr></table>`,
  flow: [['Fiscal years', 'Oldest in-service date + 1 year ahead'], ['Calendars', 'Depreciation and prorate'], ['Conventions', 'Prorate and retirement'], ['Books', 'Assign calendars']],
  example: `<p>Vision India defines fiscal years from April to March and a monthly calendar with periods APR to MAR. It uses a following-month prorate convention, so a machine placed in service on 20 June starts depreciating in July${c('fy')}${c('cr')}${c('conv')}.</p>`,
  gotchas: `<ul><li>Depreciation fails if the current fiscal year is the last one set up. Keep one future year defined${c('fy')}.</li>
    <li>Set up periods from the oldest in-service date to the end of the current year, with at least one period before the current period. Assets adds the next year's periods and conventions automatically at year end${c('cal')}${c('conv')}.</li>
    <li>For a 4-4-5 calendar, give the fiscal years and calendars matching uneven start and end dates${c('cal')}.</li></ul>`,
  reports: `<p>The calendar sets the period list for depreciation and reports (see 1N.1)${c('cal')}.</p>`,
  security: `<p>Setup task for implementers (see 2A.1).</p>`,
  takeaways: `<ul><li>Two calendars per book: depreciation and prorate.</li><li>Keep a future fiscal year defined.</li><li>Prorate convention = first year; retirement convention = last year.</li></ul>`,
}));
})();
