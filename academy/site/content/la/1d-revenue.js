// Lease Accounting section 1D (la-1d-1).
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const U = t => S('faula', t);
const SRC = {
  rl: U('Create Revenue Leases'),
  ra: U('Create Assets for Revenue Leases'),
  rp: U('Create Payment Terms for Revenue Leases'),
  gen: U('Generate Lease Schedules'),
  pp: U('Process Payments for Property Revenue Leases'),
  mrp: U('Manage Revenue Lease Payments'),
  tie: U('Process Payment Tiebacks for Property Revenue Leases'),
  racc: U('Process Accruals for Property Revenue Leases'),
  ust: U('Update Lease Status for Property Revenue Leases'),
  rexp: U('Process Expirations for Property Revenue Leases'),
  rvp: U('Review Properties'),
  imp: U('Import Properties'),
};
const L = (h, t) => `<a href="#t--${h}">${t}</a>`;

FFA.topics['la-1d-1'] = T(['rl', 'ra', 'rp', 'gen', 'pp', 'mrp', 'tie', 'racc', 'ust', 'rexp', 'rvp', 'imp'], c => ({
  learn: `<ul><li>How a revenue (lessor) lease differs from an expense lease.</li><li>Lease and nonlease revenue.</li><li>Billing through Receivables AutoInvoice, tiebacks and revenue accruals.</li><li>Properties and the property import.</li></ul>`,
  usecases: `<ul><li>Vision Gulf FZE lets out floors of a building it owns and must bill tenants monthly.</li><li>A property portfolio must be loaded before tenant leases can point to it.</li></ul>`,
  concept: `<p>A revenue lease uses Lease Type Revenue. Its primary accounting classification is Operating Lease and its asset type is Property${c('rl')}. Each asset on the lease selects a property${c('ra')}.</p>
    <p>On each payment term the revenue method is Lease Revenue or Nonlease Revenue. Lease revenue runs from lease start to lease end; nonlease revenue from payment start to payment end${c('rp')}.</p>`,
  process: `<ol><li>Load properties with the Property Definitions Import template and check them in Review Properties${c('imp')}${c('rvp')}.</li>
    <li>Create the lease (New from the Actions menu, Lease Type Revenue), add assets and payment terms${c('rl')}${c('ra')}${c('rp')}.</li>
    <li>Validate, Generate Schedules, Activate${c('gen')}.</li>
    <li>Run Process Properties and Revenue Lease Actions from the Process Lease Payments link and again from the Process Lease Payment Tieback link, so Receivables invoices show in the schedules${c('gen')}.</li>
    <li>Run <b>Process Payments for Property Revenue Leases</b>: approve, export to Receivables and launch AutoInvoice import; then Create Accounting${c('pp')}.</li>
    <li>Run <b>Process Payment Tiebacks for Property Revenue Leases</b> with Action Type Lease Payments Tiebacks${c('tie')}.</li>
    <li>At period end run <b>Process Accruals for Property Revenue Leases</b> (Revenue Accruals, To Period, Accrual Date), then Create Accounting${c('racc')}.</li></ol>`,
  config: `<table><tr><th>Item</th><th>Detail</th></tr>
    <tr><td>Default accounts (payment terms and options)</td><td>Accrued Asset, Receivables, Receivables Clearing, Revenue${c('rp')}</td></tr>
    <tr><td>Amortization start date</td><td>Defaults to lease start date; can't be updated for a new revenue lease${c('rl')}</td></tr>
    <tr><td>Migrated lease</td><td>Enter the Accrued Asset Balance${c('rp')}</td></tr>
    <tr><td>Property code</td><td>11 characters, unique for its parent; top level unique in the business unit${c('imp')}</td></tr></table>`,
  accounting: `<p>The revenue payment terms use the same five SLA event classes listed for expense leases${c('rp')}; see ${L('la--la-1b-3', 'accounting events')}. Payments and accruals each need Create Accounting afterwards${c('pp')}${c('racc')}.</p>`,
  flow: [['Import Properties', 'Review'], ['Revenue lease', 'Activate'], ['Process Payments', 'AutoInvoice'], ['Tiebacks', 'Invoices on schedule'], ['Revenue Accruals', 'Create Accounting']],
  example: `<p>Vision Gulf (illustrative): a 3-year tenant lease has Base Rent as Lease Revenue and a cleaning charge as Nonlease Revenue. Rent revenue spreads over the lease dates; cleaning over its own payment dates.</p>`,
  gotchas: `<ul><li>At least one lease revenue payment is required${c('rp')}.</li>
    <li>Without the Process Properties and Revenue Lease Actions runs, Receivables invoices don't show on the schedules${c('gen')}.</li>
    <li>Update Lease Status for Property Revenue Leases can activate, attach the report, cancel, discard amendments or generate schedules in bulk${c('ust')}.</li>
    <li>Expirations: run Review Mode first to list leases past their end date with no open options, then Update Mode${c('rexp')}.</li>
    <li>The tieback page tells you to select Import Expense Leases from the side panel; the process itself is Process Payment Tiebacks for Property Revenue Leases${c('tie')}.</li></ul>`,
  reports: `<p>Manage Revenue Lease Payments searches payments by business unit, customer or due date${c('mrp')}. The revenue Lease Abstraction report is in ${L('la--la-1e-2', 'reports')}.</p>`,
  security: `<p>Not described for this topic.</p>`,
  takeaways: `<ul><li>Revenue leases are operating property leases.</li><li>Bill through Receivables AutoInvoice.</li><li>Properties first.</li></ul>`,
}));
})();
