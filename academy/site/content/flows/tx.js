// Flow lab: Tax. Recoverable vs nonrecoverable tax on a Payables invoice, following 26D "Example of Tax Recovery Distributions";
// Vision India example (INR, 18% rate, illustrative).
(function () {
const S = FFA.S, T = t => S('fautx', t), O = t => S('faofc', t);
const SRC = { rec: T('Example of Tax Recovery Distributions'), ar: O('Receivables Accrual Accounting Entries') };
(FFA.flows = FFA.flows || []).push(FFA.topic(SRC, Object.keys(SRC), c => ({
  id: 'tx-recovery', module: 'tx', title: 'Tax: recoverable and nonrecoverable tax on purchases, and output tax on sales',
  intro: `Vision India buys ₹10,000 of goods to resell and ₹5,000 of computers for its own office, with tax at an illustrative 18%. A tax rule decides how much tax can be reclaimed, and that decides where the tax is booked ${c('rec')}.`,
  topics: ['tx-1a-1', 'tx-1b-2', 'tx-1d-1', 'tx-1e-1'],
  start: 'inv',
  steps: {
    inv: { title: 'Enter the supplier invoice', did: 'Enter both lines and calculate tax. Set the intended use: Resale for the goods; none for the computers.', entries: [],
      note: `In Oracle's example, the default recovery rate is 0% recoverable, and a tax rule applies a 100% recovery rate when the intended use is Resale ${c('rec')}.`,
      choices: [['Validate and account the invoice', 'acc']] },
    acc: { title: 'Account the invoice', did: 'Validate the invoice and run Create Accounting.',
      entries: [['Item Expense (goods)', 10000, 0], ['Item Expense (computers)', 5000, 0], ['Recoverable Tax', 1800, 0], ['Nonrecoverable Tax', 900, 0], ['Liability', 0, 17700]],
      note: `Tax on the goods matches the Resale rule, so it's 100% recoverable and goes to the Recoverable Tax account, an asset you claim back. Tax on the computers falls back to the default 0% recovery, so it's nonrecoverable. Nonrecoverable tax is part of the purchase cost ${c('rec')}.`,
      choices: [['Now sell the goods for ₹15,000 + 18% tax', 'sale']] },
    sale: { title: 'Sell the goods', did: 'Complete a Receivables invoice for ₹15,000 + ₹2,700 tax.',
      entries: [['Receivables', 17700, 0], ['Revenue', 0, 15000], ['Tax', 0, 2700]],
      note: `Output tax is credited to the Tax account on the invoice ${c('ar')}. In general accounting terms, when you settle with the tax authority the input tax reclaimed (₹1,800) is offset against this output tax. The ₹900 nonrecoverable tax stays in cost.`, end: true },
  },
})));
})();
