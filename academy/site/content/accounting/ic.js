// Accounting impact for intercompany and allocation topics (26D faugl).
(function () {
const S = FFA.S, G = t => S('faugl', t), acc = FFA.acc, je = FFA.je;
const SRC = { xla: G('Examples of Cross-Ledger Allocations'), dist: G('How do I enter provider and receiver distributions for intercompany transactions?'),
  gen: G('Example of Generating Intercompany Receivables and Intercompany Payables Accounts for Manual Transactions') };

acc('gl-1d-2', SRC, c => je([['Provider side', `Your distribution (for example CR Revenue or cost recovery), plus the intercompany receivable line Intercompany adds: DR Intercompany Receivable ${c('dist')}`],
  ['Receiver side', `Your distribution (for example DR Expense), plus CR Intercompany Payable ${c('dist')}`]])
  + `<p>The receivable and payable accounts are built from the first provider and receiver distributions' primary balancing segment values and the intercompany balancing rules ${c('dist')} ${c('gen')}.</p>`);
acc('gl-1d-7', SRC, c => `<p>Oracle's example: marketing cost held in the US ledger is allocated 250 each to the UK and Canada ledgers, with Process Cross-Ledger Allocations and Use Intercompany Accounts selected ${c('xla')}.</p>` + je([
  ['Corporate ledger', `CR the allocation account 500 (the cost leaving); DR Intercompany Receivable 250 for each of the two ledgers ${c('xla')}`],
  ['Each receiving ledger', `DR Marketing expense 250, CR Intercompany Payable 250 ${c('xla')}`]]) + `<p>Intercompany balancing rules supply the receivable and payable accounts ${c('xla')}.</p>`);
acc('gl-1b-15', SRC, c => `<p>Generate General Ledger Allocations creates allocation journals. Within one ledger they move cost between accounts or departments. Across ledgers, if you choose Use Intercompany Accounts, intercompany balancing rules add the receivable and payable lines that balance each ledger ${c('xla')}.</p>`);
})();
