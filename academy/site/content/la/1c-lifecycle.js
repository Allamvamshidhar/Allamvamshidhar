// Lease Accounting section 1C (la-1c-1 … la-1c-2).
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const U = t => S('faula', t), I = t => S('faila', t);
const SRC = {
  proc: U('Overview of the Lease Processes'),
  amd: U('Create Lease Amendment'),
  res: U('Resume Changes'),
  rvw: U('Review Changes'),
  dis: U('Discard Changes'),
  can: U('Cancel Options'),
  exe: U('Exercise Options'),
  term: U('Terminate a Lease or an Asset'),
  sup: U('Lease Supplier Amendments'),
  land: U('Overview of Lease Landing Page'),
  bimp: U('Bulk Impairments'),
  rimp: U('Generate Lease Impairments Report'),
  feat: I('Enable Lease Accounting Features'),
};
const L = (h, t) => `<a href="#t--${h}">${t}</a>`;

FFA.topics['la-1c-1'] = T(['amd', 'res', 'rvw', 'dis', 'proc'], c => ({
  learn: `<ul><li>The four amendment subtypes.</li><li>Rules for the amendment commencement date.</li><li>Reviewing old and new numbers before activation.</li></ul>`,
  usecases: `<ul><li>Vision India adds a second floor to an office lease (scope increase).</li><li>Vision Gulf shortens a warehouse lease (scope decrease, gain or loss).</li><li>A cost centre on lease payments was wrong (nonfinancial edit).</li></ul>`,
  concept: `<p>You can't edit an active lease; you amend it. Select the lease and choose Amend Lease from the Actions menu${c('amd')}.</p>
    <p>Amendments either reduce ROU and liability or recalculate the liability. A reduction compares the reduced ROU and liability to get gain or loss. A recalculation adds the liability difference to, or subtracts it from, both liability and ROU${c('amd')}.</p>`,
  process: `<ol><li>Amend Lease: enter Amendment Name, Subtype of Amendment, Amendment Commencement Date, Prepared By and Notes; Save and Continue${c('amd')}.</li>
    <li>Change the tabs. The lease is in Working version status and Draft lease status${c('amd')}.</li>
    <li>Validate, Generate Schedules, review, then Activate. The lease returns to Finalized and Active${c('amd')}.</li>
    <li>Stopped half way? Use Resume Changes. Abandon with Discard Changes${c('res')}${c('dis')}.</li>
    <li>Before activating, use View Changes and the Modification Summary subtab in the Schedules tab to compare old and new figures${c('rvw')}.</li></ol>`,
  config: `<table><tr><th>Subtype</th><th>What you can do</th></tr>
    <tr><td>Scope Increase</td><td>Add assets, payment terms or options; extend the asset term; change the index rate or rate adder or move to a new index${c('amd')}</td></tr>
    <tr><td>Scope Decrease</td><td>Shorten the lease or an asset, change payments, add termination and purchase options; gain or loss and a Lease Revision event${c('amd')}</td></tr>
    <tr><td>No Scope Change</td><td>Change asset information that doesn't change scope${c('amd')}</td></tr>
    <tr><td>Edit Nonfinancial Data</td><td>For example change code combinations for accounting classes on payments${c('amd')}</td></tr></table>`,
  accounting: `<p>Scope Decrease generates the Lease Revision accounting event with the gain or loss${c('amd')}. Any scope change uses the discount rate on the amendment commencement date${c('amd')}. See ${L('la--la-1b-3', 'accounting events')}.</p>`,
  flow: [['Amend Lease', 'Subtype + date'], ['Edit tabs', 'Working / Draft'], ['Schedules', 'Modification Summary'], ['Activate', 'Finalized / Active']],
  example: `<p>Vision Gulf (illustrative): a 5-year warehouse lease is cut to 3 years with a Scope Decrease. The reduced ROU and liability are compared, the difference is posted as gain or loss, and the History tab shows the new version.</p>`,
  gotchas: `<ul><li>The amendment commencement date can't be in the future, nor before another amendment's commencement date${c('amd')}.</li>
    <li>Process or hold all payments dated before the amendment commencement date first${c('amd')}.</li>
    <li>The Modification Summary can be exported only between generating schedules and activation${c('rvw')}.</li>
    <li>Run Validate, Generate Schedules and Activate on every amendment so gain or loss reconciles${c('proc')}.</li></ul>`,
  reports: `<p>History tab for versions; Modification Summary for before and after${c('rvw')}.</p>`,
  security: `<p>Not described for these topics.</p>`,
  takeaways: `<ul><li>Active leases change only by amendment.</li><li>No future or out-of-order dates.</li><li>Review before you activate.</li></ul>`,
}));

FFA.topics['la-1c-2'] = T(['can', 'exe', 'term', 'sup', 'land', 'bimp', 'rimp', 'feat'], c => ({
  learn: `<ul><li>Cancelling and exercising options.</li><li>Terminating a lease or one asset.</li><li>Impairments and supplier amendments.</li></ul>`,
  usecases: `<ul><li>Vision US decides not to renew a lease (cancel renewal option).</li><li>Vision India leaves a building early (termination).</li><li>A supplier merges with another and invoices must go to the new one.</li></ul>`,
  concept: `<p>Options, terminations and impairments are all started from the Actions menu of the landing page: Manage Options, Terminate Leases, Impair Lease${c('land')}. Each creates a new lease version that you validate, schedule and activate${c('can')}${c('term')}.</p>`,
  process: `<ol><li><b>Cancel option:</b> Manage Options, Manage Option = Cancel Option, choose the Option Type and Effective Date; Cancel and Review; Validate, Generate Schedules, Activate, Attach Lease Details Report${c('can')}.</li>
    <li><b>Exercise option:</b> same page with Exercise Option; Exercise and Review; then the same steps${c('exe')}.</li>
    <li><b>Terminate:</b> Terminate Leases, Termination Type Lease or Asset, Effective Date; for an asset use Terminate and Review; then Validate, Generate Schedules, Activate, Attach Lease Details Report${c('term')}.</li>
    <li><b>Supplier amendment:</b> amend the lease and change Supplier, Supplier Site, PO fields or Payment Term in the Payments tab${c('sup')}.</li>
    <li><b>Impair:</b> Impair Lease from Actions, or bulk through FBDI, which supports No Scope Change impairments${c('land')}${c('bimp')}.</li></ol>`,
  config: `<table><tr><th>Event</th><th>Result</th></tr>
    <tr><td>Cancel option</td><td>Status Canceled; ROU and liability for the option closed with gain or loss; may cause a scope decrease${c('can')}</td></tr>
    <tr><td>Exercise option</td><td>Option payment generated, can become a Payables invoice; no scope change${c('exe')}</td></tr>
    <tr><td>Termination</td><td>Gain or loss calculated; later payments truncated; negative contraction payments you can update${c('term')}</td></tr>
    <tr><td>Supplier amendment</td><td>Earlier invoices dated before the amendment commencement date regenerated, with debit memos for the prior ones${c('sup')}</td></tr></table>
    <p>Option types: Adjustment, Allowance, Bargain Purchase, Construction Warranty, Early Termination, Expansion, Fair Market Value, Holdover, Purchase, Renewal, Residual${c('exe')}.</p>`,
  accounting: `<p>Cancellations and terminations close balances and book gain or loss${c('can')}${c('term')}. Run the three actions after every termination, impairment and option change so gain or loss reconciles; see ${L('la--la-1b-1', 'processing')}.</p>`,
  flow: [['Manage Options / Terminate / Impair', 'New version'], ['Review', 'Validate'], ['Schedules', 'Activate'], ['Attach report', 'Finalized']],
  example: `<p>Vision US (illustrative): it cancels a renewal option. The option status becomes Canceled, it stops amortizing, and the change is treated as a Scope Decrease.</p>`,
  gotchas: `<ul><li>Option effective date must be on or before the earliest start date of all open options${c('can')}.</li>
    <li>Terminations only for past or application-dated leases; effective date after the lease amortization date${c('term')}.</li>
    <li>The lessor can't change in a supplier amendment; it is done payment by payment${c('sup')}.</li>
    <li>Supplier amendments also work on options and rent increases${c('sup')}.</li>
    <li>Lease Impairments and Lease Supplier Amendments are opt-in features, delivered disabled${c('feat')}.</li></ul>`,
  reports: `<p>Generate Lease Impairments Report from the side panel (Business Unit, To Period; optional Legal Entity, Lease Number, From Period)${c('rimp')}. New suppliers show in the Lease Abstract and Lease Impairments reports${c('sup')}.</p>`,
  security: `<p>Not described for these topics.</p>`,
  takeaways: `<ul><li>Cancel can decrease scope; exercise doesn't.</li><li>Terminate truncates payments.</li><li>Supplier changes regenerate invoices.</li></ul>`,
}));
})();
