// Section 1I: Average balance processing (gl-1i-1).
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const SRC = {
  ov: S('faugl', 'Overview of Average Balance Processing'),
  key: S('faugl', 'Key Aspects of Average Balance Processing'),
  amt: S('faugl', 'Amount Types for Average Balance Processing'),
  back: S('faugl', 'Backdated Transactions and Average Balances'),
  ex: S('faugl', 'Examples of Average Balances'),
  setup: S('faugl', 'Set Up Average Balance Processing'),
  pre: S('faugl', 'Oracle General Ledger Predefined Reports'),
};

FFA.topics['gl-1i-1'] = T(['ov', 'key', 'amt', 'back', 'ex', 'setup', 'pre'], c => ({
  learn: `<ul><li>What an average balance is and who needs it.</li><li>Effective dates, transaction calendars and balancing by effective date.</li><li>Setup options and what can't be changed later.</li></ul>`,
  concept: `
    <p><b>The accounting idea.</b> A period-end balance shows one day. A bank whose loans jump on the last day looks bigger than it was all month. An <b>average balance</b> = sum of daily ending balances ÷ calendar days in the period${c('ov')}. Regulators of financial institutions often require average balance sheets; others use them for profitability analysis${c('ov')}.</p>
    <p>Fusion tracks averages by each transaction's <b>effective date</b>, not posting date, and keeps them in a separate average balances cube${c('ov')}${c('key')}.</p>`,
  process: `
    <ul><li><b>Transaction calendar</b>: marks business days and holidays; posting on non-business days is checked unless allowed. Ledgers in one ledger set can use different transaction calendars${c('key')}.</li>
      <li><b>Balancing by effective date</b>: debits must equal credits for each effective date, or the journal is rejected or suspense-posted. Imported journals must balance by effective date within each source${c('key')}.</li>
      <li><b>Backdated entries</b>: adjust end-of-day and aggregate balances from the effective date onward, if that date is in an open period${c('back')}.</li></ul>
    <table><tr><th>Amount type</th><th>Meaning</th></tr>
      <tr><td>End-of-Day (EOD)</td><td>Balance at the end of a day${c('amt')}</td></tr>
      <tr><td>Daily Activity</td><td>Today's EOD − yesterday's EOD${c('amt')}</td></tr>
      <tr><td>PATD / QATD / YATD</td><td>Sum of EOD balances ÷ days in period, quarter or year to date${c('amt')}</td></tr></table>`,
  accounting: `<p>Three days, account A opening 0${c('ex')}:</p>
    <table><tr><th>Day</th><th class="num">Activity</th><th class="num">EOD</th><th class="num">Aggregate</th><th class="num">Average</th></tr>
      <tr><td>1</td><td class="num">1,000</td><td class="num">1,000</td><td class="num">1,000</td><td class="num">1,000</td></tr>
      <tr><td>2</td><td class="num">100</td><td class="num">1,100</td><td class="num">2,100</td><td class="num">1,050</td></tr>
      <tr><td>3</td><td class="num">0</td><td class="num">1,100</td><td class="num">3,200</td><td class="num">1,066.67</td></tr></table>
    <p>A 500 entry posted on day 3 with effective date day 1 changes the day-3 aggregate to 4,700 and the average to 1,566.66${c('back')}.</p>`,
  config: `<table><tr><th>Field</th><th>What it does</th><th>Changeable after use</th></tr>
    <tr><td>Enable Average Balances (Specify Ledger Options)${c('setup')}</td><td>Turns on average balances for the ledger</td><td>Convert standard → average before the first period opens; average → standard before accounting configuration is submitted${c('setup')}</td></tr>
    <tr><td>Include Income Statement Accounts${c('setup')}</td><td>Also average revenue and expense (default: balance sheet only)</td><td>New ledgers only${c('setup')}</td></tr>
    <tr><td>Transaction Calendar${c('setup')}</td><td>Business days; Manage Transaction Calendars (Financial Reporting Structures); Mon–Fri default business days</td><td>Holidays maintained over time</td></tr>
    <tr><td>Net Income Account${c('setup')}</td><td>Non-postable owners' equity account capturing net income for retained earnings averages; resets to zero at year end; hidden if income statement accounts are included</td><td></td></tr>
    <tr><td>Posting controls${c('setup')}</td><td>Cutoff date in an open period after which batches can't post</td><td></td></tr></table>`,
  flow: [['Accounting calendar'], ['Transaction calendar', 'Holidays'], ['Ledger: Enable Average Balances'], ['Post with effective dates'], ['Report PATD/QATD/YATD']],
  example: `<p>A Vision Gulf finance company must file an average balance sheet with the regulator. Its ledger enables average balances with a UAE transaction calendar (weekends and UAE public holidays marked as non-business days) and a net income account. A loan booked late with an effective date of the 5th corrects all averages from the 5th.</p>`,
  usecases: `<ul><li>Regulatory average balance sheets${c('ov')}.</li><li>Profitability on average assets or deposits${c('ov')}.</li></ul>`,
  gotchas: `<ul><li>No allocations on average daily balances cubes; average balances aren't translated${c('ov')}.</li><li>Only actual balances are averaged; no budget or encumbrance${c('amt')}.</li><li>You can't enter journals that change average balances directly${c('setup')}.</li><li>Non-business days still count in the number of days${c('setup')}.</li></ul>`,
  reports: `<ul><li>Inquire and Analyze Average Balances page, Smart View, Financial Reports${c('key')}.</li><li>Average Balances Trial Balance, Average Balance Audit Account Analysis${c('key')}${c('pre')}.</li></ul>`,
  takeaways: `<ul><li>Average = daily balances ÷ days, by effective date.</li><li>Decide at ledger creation: conversion windows are short.</li><li>Transaction calendar and balancing by effective date are enforced.</li></ul>`,
}));
})();
