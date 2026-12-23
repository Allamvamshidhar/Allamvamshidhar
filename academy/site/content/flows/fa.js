// Flow lab: Fixed Assets, invoice to retirement. Entry structure follows the 26D Assets journal examples
// (additions, retirements, reinstatements); amounts are our own consistent Vision India example (INR, quarterly periods).
(function () {
const S = FFA.S, A = t => S('faalm', t);
const SRC = { add: A('Review Journal Entries for Addition Transactions'), ret: A('Review Journal Entries for Retirement Transactions'),
  rein: A('Review Journal Entries for Reinstatement Transactions'), reindep: A('How Depreciation for Reinstatements Is Calculated') };
(FFA.flows = FFA.flows || []).push(FFA.topic(SRC, Object.keys(SRC), c => ({
  id: 'fa-invoice-to-retirement', module: 'fa', title: 'Fixed Assets: invoice, addition, depreciation, sale and reinstatement',
  intro: `Vision India buys a ₹4,00,000 server: straight-line, 4-year life, so ₹25,000 depreciation a quarter. Follow it from the supplier invoice to its sale, and undo the sale. Oracle's own examples use the same account structure ${c('add')} ${c('ret')}.`,
  topics: ['fa-1b-2', 'fa-1a-2', 'fa-1d-1', 'fa-1g-1', 'fa-1g-2'],
  start: 'ap',
  steps: {
    ap: { title: 'Supplier invoice in Payables', did: 'Validate and account the ₹4,00,000 invoice, charging the line to the Asset Clearing account.',
      entries: [['Asset Clearing', 400000, 0], ['Liability', 0, 400000]],
      note: `Payables debits Asset Clearing and credits Liability. Assets later credits the same clearing account, so a zero clearing balance means every capital invoice became an asset ${c('add')}.`,
      choices: [['Add the asset in the quarter it was bought', 'add'], ['The asset is added 5 quarters late (catch-up depreciation)', 'late']] },
    add: { title: 'Add the asset and run depreciation', did: 'Post the mass addition, run depreciation for the quarter, and run Create Accounting for Assets.',
      entries: [['Asset Cost', 400000, 0], ['Depreciation Expense', 25000, 0], ['Asset Clearing', 0, 400000], ['Accumulated Depreciation', 0, 25000]],
      note: `Assets debits Asset Cost and credits Asset Clearing; depreciation debits Depreciation Expense and credits Accumulated Depreciation ${c('add')}.`,
      choices: [['Depreciation runs for 7 more quarters', 'dep']] },
    late: { title: 'Late addition with catch-up', did: 'The server went into service 5 quarters ago but is only added now. Run depreciation and Create Accounting.',
      entries: [['Asset Cost', 400000, 0], ['Depreciation Expense', 25000, 0], ['Depreciation Expense (Adjustment)', 125000, 0], ['Asset Clearing', 0, 400000], ['Accumulated Depreciation', 0, 150000]],
      note: `When an asset is added after its in-service date, Assets books this quarter's depreciation plus the missed quarters as a separate adjustment line, all in the current period ${c('add')}. That's why late capitalisation creates a spike in depreciation expense.`,
      choices: [['Depreciation runs for 2 more quarters', 'deplate']] },
    deplate: { title: 'Depreciation, 2 more quarters', did: 'Run depreciation and Create Accounting each quarter.',
      entries: [['Depreciation Expense', 50000, 0], ['Accumulated Depreciation', 0, 50000]], note: `Same entry every period ${c('add')}. Accumulated depreciation is now ₹2,00,000, the same as the on-time path.`,
      choices: [['Sell the server for ₹3,00,000 with ₹50,000 removal cost', 'sale']] },
    dep: { title: 'Depreciation, 7 more quarters', did: 'Run depreciation and Create Accounting each quarter.',
      entries: [['Depreciation Expense', 175000, 0], ['Accumulated Depreciation', 0, 175000]], note: `Same entry every period ${c('add')}. Net book value is now ₹4,00,000 − ₹2,00,000 = ₹2,00,000.`,
      choices: [['Sell the server for ₹3,00,000 with ₹50,000 removal cost', 'sale']] },
    sale: { title: 'Record the proceeds and the removal cost', did: 'Receivables records the ₹3,00,000 sale receipt; Payables pays the ₹50,000 removal invoice.',
      entries: [['Bank', 300000, 0], ['Proceeds of Sale Clearing', 0, 300000], ['Cost of Removal Clearing', 50000, 0], ['Bank', 0, 50000]],
      note: `Proceeds come in through Receivables to Proceeds of Sale Clearing, and removal costs through Payables to Cost of Removal Clearing ${c('ret')}.`,
      choices: [['Retire the asset in Assets', 'retire']] },
    retire: { title: 'Retire the asset', did: 'Retire the full cost, entering proceeds ₹3,00,000 and cost of removal ₹50,000, then run Create Accounting for Assets.',
      entries: [['Accumulated Depreciation', 200000, 0], ['Proceeds of Sale Clearing', 300000, 0], ['Cost of Removal Gain', 50000, 0], ['Net Book Value Retired Gain', 200000, 0],
        ['Asset Cost', 0, 400000], ['Proceeds of Sale Gain', 0, 300000], ['Cost of Removal Clearing', 0, 50000]],
      note: `Gain or loss = proceeds − cost of removal − net book value retired + revaluation reserve retired = 3,00,000 − 50,000 − 2,00,000 = ₹50,000 gain ${c('ret')}. Each component gets its own line, and gain and loss accounts can differ ${c('ret')}. To book only the net, use the same account for gain and loss, and enable <b>Merge Matching Lines</b> in the journal line definition ${c('ret')}.`,
      choices: [['Oops, wrong asset: reinstate it in the same quarter', 'rein']], end: true },
    rein: { title: 'Reinstate in the same quarter', did: 'Reinstate the asset and run Create Accounting for Assets.',
      entries: [['Asset Cost', 400000, 0], ['Proceeds of Sale Gain', 300000, 0], ['Cost of Removal Clearing', 50000, 0],
        ['Accumulated Depreciation', 0, 200000], ['Proceeds of Sale Clearing', 0, 300000], ['Cost of Removal Gain', 0, 50000], ['Net Book Value Retired Gain', 0, 200000]],
      note: `Reinstatement debits cost back, restores accumulated depreciation, reverses the gain or loss lines, and reverses the clearing entries ${c('rein')}. No extra depreciation is calculated when you reinstate in the same period you retired ${c('reindep')}. The ₹3,00,000 now sits in Proceeds of Sale Clearing until the sale itself is reversed.`, end: true },
  },
})));
})();
