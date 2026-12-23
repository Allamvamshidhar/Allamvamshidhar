// Flow lab: Advanced Collections, a delinquent customer from dunning to dispute, promise and adjustment. Process flow; the only accounting is in Receivables.
(function () {
const S = FFA.S, U = t => S('faofc', t), I = t => S('fairp', t);
const SRC = { wa: U('Overview of Advanced Collections Work Area'), dun: U('Overview of Dunning'), ags: I('Aged or Staged Dunning'), cptp: U('Create Promise to Pay'), ptp: U('Promise to Pay'),
  ptpu: U('When does the customer account get updated with the promise to pay information?'), disp: U('Create a Dispute'), dbal: U("How does the dispute apply to my customer's outstanding balance?"),
  adj: U('Create an Adjustment Request'), cc: U('Make Credit Card Payments') };
(FFA.flows = FFA.flows || []).push(FFA.topic(SRC, ['wa', 'dun', 'ags', 'cptp', 'ptp', 'ptpu', 'disp', 'dbal', 'adj', 'cc'], c => ({
  id: 'co-delinquent-customer', module: 'co', title: 'Advanced Collections: a delinquent customer, from dunning letter to dispute, promise or payment', process: true,
  intro: `A Vision US customer is 45 days late on a 1,000 USD invoice. Collections creates no journals itself; disputes, adjustments and payments are recorded in Receivables ${c('dbal')} ${c('adj')}.`,
  topics: ['co-1a-1', 'co-1a-2', 'co-1a-3', 'co-1a-4'],
  start: 'dl',
  steps: {
    dl: { title: 'Delinquency identified', did: `Delinquency Identification marks the overdue transaction; the customer appears under Delinquent Customers ${c('ags')} ${c('wa')}.`, entries: [],
      event: 'Customer listed as delinquent', note: `You see it only if you're set up as a collector and assigned to the customer ${c('wa')}.`, choices: [['Send a dunning letter', 'dn']] },
    dn: { title: 'Dunning letter', did: `The dunning process sends the letter by email, fax or print using the customer's dunning contact and template ${c('dun')}.`, entries: [], event: 'Dunning event recorded; follow-up call may be assigned',
      note: `Aged dunning follows the oldest overdue item; staged dunning follows days since the last letter ${c('ags')}.`,
      choices: [['The customer calls: freight was overcharged', 'ds'], ['The customer promises to pay next week', 'pr'], ['The customer pays now by card', 'pc']] },
    ds: { title: 'Dispute the freight', did: `Select the transaction, Dispute, choose the section and reason, enter the amount, and submit; a dispute number is returned ${c('disp')}.`, entries: [], event: 'Dispute submitted for approval',
      note: `One dispute per section; the amount can't exceed the current value ${c('disp')}.`, choices: [['Dispute approved', 'dsa']] },
    dsa: { title: 'Dispute approved', did: 'Approval in Receivables creates a credit memo.', entries: [], event: 'Receivables credit memo applied to the invoice',
      note: `The balance drops only when approval creates the credit memo ${c('dbal')}. Accounting: see the Receivables Flow lab.`, choices: [['Write off a small remainder', 'adj'], ['Customer promises the rest', 'pr']] },
    adj: { title: 'Adjustment request', did: `Adjust: choose the Receivables Activity, type, reason and amount, and submit ${c('adj')}.`, entries: [], event: 'Receivables adjustment (approved automatically within your limit)',
      note: `Within your approval limit for the currency it's approved at once; above it, it goes for approval ${c('adj')}.`, end: true },
    pr: { title: 'Promise to pay', did: `Select the transaction, Promise, enter a future date and amount, and submit ${c('cptp')}.`, entries: [], event: 'Promise recorded on the account',
      note: `The account updates immediately ${c('ptpu')}.`, choices: [['Paid on time', 'prk'], ['Not paid by the date', 'prb']] },
    prk: { title: 'Promise kept', did: `After cash application, Promise Reconciliation runs ${c('ptp')}.`, entries: [], event: 'Promise status: Fulfilled', note: `Fulfilled means paid on the promised date ${c('ptp')}.`, end: true },
    prb: { title: 'Promise broken', did: `Promise Reconciliation finds no payment ${c('ptp')}.`, entries: [], event: 'Promise broken; back to collection',
      note: `Schedule Promise Reconciliation after cash application so statuses are current ${c('ptpu')}.`, choices: [['Send the next dunning letter', 'dn']] },
    pc: { title: 'Card payment', did: `Choose credit card on the transaction; the full amount defaults and can be reduced ${c('cc')}.`, entries: [], event: 'Receivables receipt created and applied',
      note: `One transaction and one payment type at a time ${c('cc')}.`, end: true },
  },
})));
})();
