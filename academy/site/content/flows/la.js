// Flow lab: Lease Accounting, expense lease lifecycle. Process flow: 26D faula names the accounting events but prints no journal lines.
(function () {
const S = FFA.S, U = t => S('faula', t);
const SRC = { proc: U('Overview of the Lease Processes'), val: U('Validate Leases'), gen: U('Generate Lease Schedules'), act: U('Activate Leases'), pay: U('Process Expense Lease Payments'),
  accr: U('Process Expense Lease Accruals'), ca: U('Create Accounting'), swp: U('Sweep Lease Transactions'), pt: U('Create Payment Terms for Expense Leases') };
(FFA.flows = FFA.flows || []).push(FFA.topic(SRC, ['proc', 'val', 'gen', 'act', 'pay', 'accr', 'ca', 'swp', 'pt'], c => ({
  id: 'la-expense-lease', module: 'la', title: 'Lease Accounting: book an expense lease, pay it, accrue it, amend it', process: true,
  intro: `Vision India leases a warehouse. Follow the lease from entry to month-end, and see which accounting event each step creates ${c('pt')}.`,
  topics: ['la-1b-1', 'la-1b-2', 'la-1b-3', 'la-1c-1'],
  start: 'v',
  steps: {
    v: { title: 'Validate the lease', did: `Actions › Validate. Errors and warnings show on the Validations tab; fix and validate again ${c('val')}.`, entries: [],
      note: `Status becomes Validated ${c('val')}.`, choices: [['Generate schedules', 'g']] },
    g: { title: 'Generate schedules', did: `Actions › Generate Schedules. The Schedules tab shows amortization, payment and accrued schedules ${c('gen')}.`, entries: [],
      note: `Liability and right-of-use are amortized daily, using a daily compounding rate derived from the annual rate ${c('gen')}.`, choices: [['Activate', 'a']] },
    a: { title: 'Activate', did: `Actions › Activate, then Attach Lease Details Report to finalize the version ${c('act')}.`, entries: [], event: 'Lease Booking event (unprocessed until accounting runs)',
      note: `Activation creates a Lease Booking accounting event ${c('act')}.`, choices: [['Run Create Accounting', 'ca1']] },
    ca1: { title: 'Create Accounting', did: `Run Create Accounting with Lease Accounting as the source ${c('ca')}.`, entries: [], event: 'Lease Booking journal created',
      note: `It accounts Lease Booking and Lease Expense transactions ${c('ca')}.`, choices: [['Pay this month\'s rent', 'p']] },
    p: { title: 'Approve and export the payment', did: `Process Expense Lease Payments: approve, export to Payables and import the invoices; then Create Accounting ${c('pay')}.`, entries: [], event: 'Lease Payments Approval event: lease liability reduced',
      note: `Approving a payment with Lease Liability enabled creates an event that reduces the liability ${c('pay')}. The invoice is then paid in Payables.`, choices: [['Close the month', 'ac']] },
    ac: { title: 'Period-end accruals', did: `Process Expense Lease Accruals for the period, then Create Accounting ${c('accr')}.`, entries: [], event: 'Lease Expense event: amortization and interest; liability reclassified short/long term',
      note: `Accruals record amortization and interest, and reclassify the liability into short term (next 12 months) and long term if Reclassify Lease Liability is set ${c('accr')} ${c('act')}.`,
      choices: [['Amend the lease (rent changes)', 'am'], ['The GL period closed with entries unaccounted', 'sw'], ['Done for this month', 'done']] },
    am: { title: 'Amend, then rerun the three actions', did: `Amend the lease, then Validate, Generate Schedules and Activate again ${c('proc')}.`, entries: [], event: 'Lease Revision event',
      note: `Rerun the actions after every amendment, termination, impairment and option change ${c('proc')}. Scope decreases create the Lease Revision event with gain or loss ${c('pt')}.`, choices: [['Close the month', 'done']] },
    sw: { title: 'Sweep lease transactions', did: `Run Sweep Lease Transactions in Review mode, then Update mode; then Create Accounting ${c('swp')}.`, entries: [], event: 'Stuck transactions moved to the next open period',
      note: `Update mode moves transaction dates in the closed period to the next open period ${c('swp')}.`, choices: [['Done', 'done']] },
    done: { title: 'Month closed', did: 'All lease events for the period are accounted and transferred.', entries: [], note: `Repeat payments and accruals every period ${c('accr')}.`, end: true },
  },
})));
})();
