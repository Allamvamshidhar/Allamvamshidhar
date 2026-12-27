// Flow lab: one Payables invoice through Subledger Accounting. Entry shapes follow the cited 26D pages (draft vs final,
// mapping set default output, multiperiod initial and periodic entries, manual subledger adjustments); amounts are our own
// consistent Vision US example (USD 12,000 annual software subscription, January to December).
(function () {
const S = FFA.S, U = t => S('fausl', t), I = t => S('faisl', t);
const SRC = { run: U('How You Submit Accounting Process'), map: I('Mapping Sets'), rule: I('Account Rules'), entry: U('Overview of Subledger Journal Entry'),
  mp: U('Multiperiod Accounting'), mpex: U('Example of Multiperiod Accounting'), adj: U('How You Manage Subledger Journal Adjustments') };
(FFA.flows = FFA.flows || []).push(FFA.topic(SRC, Object.keys(SRC), c => ({
  id: 'sla-invoice-to-gl', module: 'sla', title: 'Subledger Accounting: one invoice from rules to GL, with a mapping miss, deferral and adjustment',
  intro: `Vision US enters a USD 12,000 invoice for a one-year software subscription, January to December. Follow how Subledger Accounting turns it into a journal: draft, a mapping set with no matching row, final accounting, spreading the cost over 12 months, and correcting a cost center after transfer. Account names are illustrative.`,
  topics: ['sla-1a-1', 'sla-1b-3', 'sla-1b-4', 'sla-1c-1', 'sla-1c-3', 'sla-1c-4'],
  start: 'draft',
  steps: {
    draft: { title: 'Create Accounting in Draft', did: 'Validate the invoice, then run Create Accounting in Draft mode to see the journal before committing it.',
      entries: [['Software Expense (cost center 200)', 12000, 0], ['Liability', 0, 12000]],
      note: `A Draft journal can be reviewed but not transferred to GL ${c('run')}. Use it to check the accounts your rules produce before you account in Final.`,
      choices: [['The accounts look right: account in Final', 'final'], ['The cost center is 000, not 200', 'map']] },
    map: { title: 'Mapping set hit its default row', did: 'The cost center segment comes from a mapping set keyed on the invoice requester\'s department. That department has no row, so the default output 000 was used.',
      entries: [['Software Expense (cost center 000)', 12000, 0], ['Liability', 0, 12000]],
      note: `A mapping set returns its default output when no input value matches ${c('map')}. The segment rule using it overrides only that segment of the account ${c('rule')}. Add the missing row (or import it from the spreadsheet) and run Draft again: cost center 200 now appears ${c('map')}.`,
      choices: [['Row added, Draft shows cost center 200: account in Final', 'final']] },
    final: { title: 'Create Accounting in Final and transfer to GL', did: 'Run Create Accounting in Final mode with Transfer to General Ledger set to Yes.',
      entries: [['Software Expense (cost center 200)', 12000, 0], ['Liability', 0, 12000]],
      note: `Only Final journals can be transferred to GL ${c('run')}. When the journal is completed it gets its sequence number, and matching secondary ledger and reporting currency journals are created where they apply ${c('entry')}.`,
      choices: [['Policy says spread the subscription over 12 months', 'mp'], ['After transfer, the cost center turns out to belong to 300', 'adj']] },
    mp: { title: 'Defer and recognise monthly (multiperiod accounting)', did: 'With multiperiod rules, the invoice books the full cost to Prepaid Expense. Create Multiperiod Accounting then runs each month.',
      entries: [['Prepaid Expense', 12000, 0], ['Liability', 0, 12000], ['Software Expense (January)', 1000, 0], ['Prepaid Expense', 0, 1000]],
      note: `Multiperiod accounting spreads one event over several periods: the initial entry books the deferral, then each period recognises its share ${c('mp')}. Oracle's loan fee example works the same way: 300 booked as unearned, then 50 a month for six months ${c('mpex')}. Here, 12,000 ÷ 12 = 1,000 a month; schedule the process every period before close.`, end: true },
    adj: { title: 'Manual subledger adjustment', did: 'Enter a manual subledger journal in the Payables application that moves the cost from cost center 200 to 300, then complete it.',
      entries: [['Software Expense (cost center 300)', 12000, 0], ['Software Expense (cost center 200)', 0, 12000]],
      note: `A manual subledger adjustment keeps the link to the transaction, which a GL manual journal would lose, so audit and reconciliation stay easier ${c('adj')}. Manual entries in the primary ledger don't flow to secondary ledgers; enter those separately if you need them ${c('entry')}.`, end: true },
  },
})));
})();
