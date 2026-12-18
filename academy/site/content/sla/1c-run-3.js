// Section 1C, part 3: sla-1c-4.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const U = t => S('fausl', t);
const SRC = {
  ar: S('faisl', 'Accrual Reversals'),
  arex: U('Examples of Accrual Reversal'),
  arp: U('How You Submit the Create Accrual Reversal Accounting Process'),
  mpa: U('Multiperiod Accounting'),
  mpex: U('Example of Multiperiod Accounting'),
  mpc: U('Considerations for Multiperiod Accounting'),
  mpr: U('Access the Create Multiperiod Accounting Execution Report'),
};

FFA.topics['sla-1c-4'] = T(Object.keys(SRC), c => ({
  learn: `<ul><li>Automatic accrual reversals in SLA and the three reversal date sources.</li><li>Multiperiod accounting: deferral and recognition across periods.</li><li>The processes to schedule and the rules to set up.</li></ul>`,
  usecases: `<ul><li>Vision US accrues goods received but not invoiced at month end and wants the accrual reversed on day one of next month.</li><li>Vision India pays a 12-month service contract upfront and wants the expense recognized monthly from April to March.</li></ul>`,
  concept: `<p><b>Accrual reversal</b>: when the Accrual Reversal Accounting Date Source attribute has a value, Create Accounting creates the accrual and its reversal together${c('ar')}. Application sources for the date: <b>Next Day</b>, <b>First Day of Next Accounting Period</b>, <b>Last Day of Next Accounting Period</b>; any standard date source also works${c('ar')}.</p>
    <p><b>Multiperiod accounting</b> spreads one event's accounting over several periods, mainly to defer revenue or prepaid expense${c('mpa')}. The initial entry books the deferral; the Create Multiperiod Accounting process books each period's recognition${c('mpa')}.</p>`,
  process: `<p><b>Accrual reversal</b>${c('ar')}:</p><ol>
    <li>Manage Accounting Attributes: assign a date source to Accrual Reversal Accounting Date Source for the event class, as a non-default assignment.</li>
    <li>Select that date source on the journal entry rule set for the event type.</li>
    <li>Create Accounting creates the accrual and reversal.</li>
    <li>Schedule Create Accrual Reversal Accounting each period, before close, to finalize Incomplete reversals.</li></ol>
    <p><b>Multiperiod</b>${c('mpa')}:</p><ol>
    <li>Write a user-defined formula for the amount to recognize; assign it to Entered Amount.</li>
    <li>Assign sources to Multiperiod Start Date and Multiperiod End Date.</li>
    <li>Define multiperiod classes (lookup ORA_XLA_MULTIPERIOD_CLASS).</li>
    <li>A non-multiperiod journal line rule with the class for the deferral; a multiperiod line rule with the same class for recognition.</li>
    <li>Put both in one rule set (deferral account rule, expense or revenue account rule), assign to the method.</li>
    <li>Schedule Create Multiperiod Accounting after Create Accounting, for the primary and each subledger-level secondary ledger.</li></ol>`,
  accounting: `<p>Accrual: Dr Accrual Expense / Cr Accrual Liability on the 30th; the reversal swaps them on the first day of the next period${c('arex')}.</p>
    <p>Multiperiod: each period's amount = formula result to date − amount already recognized, so rounding is absorbed. Oracle's 300 fee over 6 months gives 50 a month by periods, or 50.54, 50.55, 48.91… by days${c('mpex')}.</p>`,
  config: `<table><tr><th>Setting</th><th>Where</th></tr>
    <tr><td>Accrual Reversal Accounting Date Source</td><td>Manage Accounting Attributes; rule set${c('ar')}</td></tr>
    <tr><td>Reversal Method (switch Dr/Cr or negative)</td><td>Manage Subledger Accounting Options${c('ar')}</td></tr>
    <tr><td>Multiperiod Start / End Date</td><td>Accounting attributes${c('mpa')}</td></tr>
    <tr><td>Multiperiod class</td><td>Lookup ORA_XLA_MULTIPERIOD_CLASS${c('mpa')}</td></tr>
    <tr><td>Period to process</td><td>Specific, or Current / Earliest Open / Latest Open Period${c('mpa')}</td></tr></table>`,
  flow: [['Event', 'With dates'], ['Create Accounting', 'Accrual/deferral'], ['Reversal or recognition', 'Scheduled process'], ['Each period', 'Before close'], ['GL', 'Transferred']],
  example: `<p>Vision India pays 12,000 INR on 1-Apr for a service contract running to 31-Mar. Create Accounting books 12,000 to prepaid; Create Multiperiod Accounting recognizes 1,000 a month to expense, by period count, using a formula like Oracle's NumberOfGLPeriod example${c('mpex')}${c('mpa')}.</p>`,
  gotchas: `<ul><li>Don't also enable GL journal reversal for that source and category when SLA handles accrual reversal${c('ar')}.</li>
    <li>A reversal dated in a closed period moves to the next open or future period; it may be Incomplete or in error depending on the end date and period status${c('ar')}.</li>
    <li>Each period is processed once per transaction; moving the start date back doesn't reprocess earlier periods, and the catch-up goes in the next period${c('mpc')}.</li>
    <li>Extending the end date after recognition can create a negative catch-up entry${c('mpc')}.</li>
    <li>No multiperiod entries for a disabled secondary ledger or reporting currency, or one added after the journal became Final${c('mpc')}.</li>
    <li>Draft preview of multiperiod entries covers one period only${c('mpa')}.</li></ul>`,
  reports: `<p>Create Accrual Reversal Accounting execution report${c('arp')}; Create Multiperiod Accounting Execution Report (rerun by request ID)${c('mpr')}.</p>`,
  security: `<p>Process submission privileges; see 2A.1.</p>`,
  takeaways: `<ul><li>Accrual reversal: date source attribute + scheduled reversal process.</li><li>Multiperiod: formula + start/end dates + two line rules with one class.</li><li>Schedule both every period before close.</li></ul>`,
}));
})();
