// Flow lab: General Ledger, a foreign-currency receivable through revaluation, reversal and settlement.
// Revaluation behaviour from 26D faugl "Revaluation Process"; amounts are a Vision India example (INR ledger, USD invoice).
(function () {
const S = FFA.S, G = t => S('faugl', t), O = t => S('faofc', t);
const SRC = { reval: G('Revaluation Process'), ov: G('Overview of Revaluation Unrealized Gains or Losses'), is: G('How Income Statement Accounts Are Revalued'),
  ar: O('Receivables Accrual Accounting Entries'), fxr: O('Guidelines for Applying Receipts and On-Account Credit Memos') };
(FFA.flows = FFA.flows || []).push(FFA.topic(SRC, Object.keys(SRC), c => ({
  id: 'gl-revaluation', module: 'gl', title: 'General Ledger: revaluing a foreign-currency receivable, reversal and settlement',
  intro: `Vision India (ledger currency INR) bills a US customer $1,000 when the rate is ₹83, so it records ₹83,000. The rupee moves before the customer pays. See what revaluation books at month end, what happens next month, and what's realized when the cash arrives.`,
  topics: ['gl-1b-3', 'gl-1c-5', 'gl-1b-10'],
  start: 'inv',
  steps: {
    inv: { title: 'Invoice in USD', did: 'Complete a $1,000 invoice at ₹83 (conversion rate type Corporate).',
      entries: [['Receivables', 83000, 0], ['Revenue', 0, 83000]], note: `Standard invoice entry, in INR at the invoice rate ${c('ar')}.`,
      choices: [['Month end: the rate rises to ₹84', 'up'], ['Month end: the rate falls to ₹82', 'down']] },
    up: { title: 'Run revaluation (rate ₹84)', did: 'Run the revaluation definition for the receivables account range; the journal posts automatically.',
      entries: [['Receivables', 1000, 0], ['Unrealized Gain', 0, 1000]],
      note: `Revaluation adjusts the INR balance of foreign-currency accounts to the period-end rate. A debit adjustment is offset to the Unrealized Gain account ${c('reval')}. The journal is created, balanced and posted automatically ${c('ov')}.`,
      choices: [['Next period: reversal', 'uprev']] },
    uprev: { title: 'Next period: the revaluation reverses', did: 'AutoReverse reverses the revaluation journal on the first day of the next period.',
      entries: [['Unrealized Gain', 1000, 0], ['Receivables', 0, 1000]],
      note: `Balance sheet revaluations are reversed in the next period; AutoReverse can do it for you ${c('reval')}. The receivable is back at its invoice value, ₹83,000.`,
      choices: [['Customer pays $1,000 when the rate is ₹85', 'pay85']] },
    down: { title: 'Run revaluation (rate ₹82)', did: 'Run the same revaluation definition.',
      entries: [['Unrealized Loss', 1000, 0], ['Receivables', 0, 1000]],
      note: `A credit adjustment is offset to the Unrealized Loss account. If the gain and loss accounts are the same, only the net is posted ${c('reval')}.`,
      choices: [['Next period: reversal', 'downrev']] },
    downrev: { title: 'Next period: the revaluation reverses', did: 'AutoReverse reverses the journal.',
      entries: [['Receivables', 1000, 0], ['Unrealized Loss', 0, 1000]], note: `Reversed in the next period ${c('reval')}.`,
      choices: [['Customer pays $1,000 when the rate is ₹81', 'pay81']] },
    pay85: { title: 'Receipt at ₹85', did: 'Apply a $1,000 receipt at ₹85 to the invoice.', tag: 'derived',
      entries: [['Cash', 85000, 0], ['Receivables', 0, 83000], ['Realized Gain', 0, 2000]],
      note: `When the receipt rate differs from the invoice rate, Receivables records a realized gain or loss ${c('fxr')}. The receivable clears at its original ₹83,000. Revaluation never touched the realized amount; it only showed the value at month end.`, end: true },
    pay81: { title: 'Receipt at ₹81', did: 'Apply a $1,000 receipt at ₹81.', tag: 'derived',
      entries: [['Cash', 81000, 0], ['Realized Loss', 2000, 0], ['Receivables', 0, 83000]],
      note: `Realized loss of ₹2,000 ${c('fxr')}. Income statement accounts revalued with the PTD method are the exception to reversal: they aren't reversed ${c('is')}.`, end: true },
  },
})));
})();
