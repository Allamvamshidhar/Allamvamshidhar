// Revenue Management section 1B (rm-1b-1, rm-1b-2).
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const U = t => S('fafrm', t);
const SRC = {
  acc: U('Accounting in Revenue Management'),
  cacl: U('Contract Asset and Contract Liability Accounts'),
  ca: U('Contract Asset Account'),
  cl: U('Contract Liability Account'),
  disc: U('Allocation Discount Account'),
  clr: U('Contract Clearing Account'),
  wo: U('Revenue Write-Off Account'),
  basic: U('Basic Accounting Entries in Revenue Management'),
  ex: U('Example of ASC 606 and IFRS-15 Accounting'),
  res: U('Clear Residual Account Balances on Fully Satisfied Contracts'),
  resp: U('Residual Account Balance Write-Off Process'),
  resc: U('Considerations for Clearing Residual Account Balances'),
  resr: U('Contract Residual Account Balance Write-Off Report'),
  sweep: U('Sweep Transactions to Another Period'),
};
const L = (h, t) => `<a href="#t--${h}">${t}</a>`;

FFA.topics['rm-1b-1'] = T(['acc', 'cacl', 'ca', 'cl', 'disc', 'clr', 'wo', 'basic', 'ex'], c => ({
  learn: `<ul><li>The five contract accounts and what each holds.</li><li>Entries for initial performance, satisfaction and billing.</li><li>Why the allocation discount and clearing accounts end at zero.</li></ul>`,
  usecases: `<ul><li>Vision US's controller asks why invoices hit Revenue Clearing and not Revenue.</li><li>Month-end review finds a balance in the allocation discount account mid-contract.</li></ul>`,
  concept: `<p>The basic accounting document is the revenue contract, with its performance obligations${c('acc')}. Contract asset is the right to payment for what you've transferred; contract liability is the obligation to transfer${c('cacl')}. Both are booked at revenue (allocated) values${c('ca')}${c('cl')}.</p>
    <p>Invoices are at customer prices, so the <b>allocation discount</b> account absorbs the difference: debit when allocated is more than invoiced (a discount), credit when less (a premium). Later invoices bring it to zero by contract end${c('disc')}. The <b>contract clearing</b> account receives the invoice side and should always be zero once all processes complete${c('clr')}. The <b>Revenue Write-Off</b> account takes small rounding differences and is set in Manage System Options for Revenue Management${c('wo')}.</p>`,
  process: `<ol><li>First activity (fulfilment or invoice) creates the initial performance event for the whole obligation${c('acc')}${c('basic')}.</li>
    <li>Each satisfaction moves the amount from liability to revenue${c('acc')}.</li>
    <li>Each bill applied to the contract clears contract asset, with the discount difference${c('acc')}.</li>
    <li>If an earlier-dated event arrives later, the initial performance event is reversed and recreated at the earlier date${c('acc')}.</li></ol>`,
  accounting: `<table><tr><th>Event</th><th>Debit</th><th>Credit</th></tr>
    <tr><td>Initial performance</td><td>Contract Asset</td><td>Contract Liability${c('acc')}</td></tr>
    <tr><td>Satisfaction</td><td>Contract Liability</td><td>Contract Revenue${c('acc')}</td></tr>
    <tr><td>Billing</td><td>Contract Revenue Clearing (and Discount Clearing for a discount)</td><td>Contract Asset (and Discount Clearing for a premium)${c('acc')}${c('disc')}</td></tr>
    <tr><td>Reversal of initial performance</td><td>Contract Liability</td><td>Contract Asset${c('acc')}</td></tr>
    <tr><td>Reversal of satisfaction</td><td>Contract Revenue</td><td>Contract Liability${c('acc')}</td></tr>
    <tr><td>Reversal of billing</td><td>Contract Asset</td><td>Contract Revenue Clearing, Contract Discount Clearing${c('acc')}</td></tr></table>`,
  config: `<table><tr><th>Measurement model</th><th>Oracle's example</th></tr>
    <tr><td>Period based</td><td>Annual subscription recognized monthly; month-end is the accounting date${c('acc')}</td></tr>
    <tr><td>Quantity based</td><td>An event each time a laptop of ten is delivered${c('acc')}</td></tr>
    <tr><td>Percentage based</td><td>A bridge, by percentage complete${c('acc')}</td></tr></table>`,
  flow: [['Initial performance', 'Dr asset / Cr liability'], ['Satisfaction', 'Dr liability / Cr revenue'], ['Billing', 'Dr clearing / Cr asset'], ['Discount', 'Nets to zero']],
  example: `<p>Oracle's 12-month phone plan example: SSPs 300 (phone) and 960 (network), total 1,260; transaction price 1,200. Oracle rounds the network share to 76.4%, so network gets 914.40 and the phone 285.60. The phone's 285.60 is recognized on day one; network is 76.40 a month. Each 100 monthly invoice credits contract asset 76.40 and discount clearing 23.80; after 12 months 23.80 × 12 = 285.60 offsets the phone's discount${c('ex')}.</p>
    <p>Vision US (illustrative, from ${L('rm--rm-1a-2', 'the SSP example')}): server allocated 540 but invoiced 600, so billing is Dr Clearing 600 / Cr Asset 540 / Cr Discount 60. Support allocated 360, invoiced 300: Dr Clearing 300, Dr Discount 60 / Cr Asset 360. Discount nets to zero.</p>`,
  gotchas: `<ul><li>Invoices and obligations needn't have the same values; obligations use relative allocation${c('ca')}.</li>
    <li>An invoice that isn't a receivable under the standard has no asset to match; move it to a contra receivables account${c('clr')}.</li>
    <li>Whether fulfilment or invoicing comes first, the initial performance event is the same Dr asset / Cr liability${c('basic')}.</li></ul>`,
  reports: `<p>Revenue Contract Account Activity report; see ${L('rm--rm-1d-2', 'reports')}.</p>`,
  security: `<p>Not described for these topics.</p>`,
  takeaways: `<ul><li>Asset and liability first, revenue on satisfaction.</li><li>Clearing should be zero.</li><li>Discount nets to zero by contract end.</li></ul>`,
}));

FFA.topics['rm-1b-2'] = T(['res', 'resp', 'resc', 'resr', 'wo', 'sweep'], c => ({
  learn: `<ul><li>Why residual balances remain on finished contracts.</li><li>Running Residual Account Balance Write-Off.</li><li>Sweeping unresolved errors to the next period.</li></ul>`,
  usecases: `<ul><li>Vision US has hundreds of expired contracts with a few cents left in contract asset.</li><li>Close is due but some Revenue Management transactions still fail accounting.</li></ul>`,
  concept: `<p>Small balances can stay in Contract Asset, Contract Liability and Contract Discount from billing differences, immaterial-change reallocation or rounding${c('res')}. The write-off process clears them against the Revenue Write-Off account; SLA rules decide the GL account, such as Revenue${c('res')}.</p>`,
  process: `<ol><li>Define the Revenue Write-Off account in Manage System Options for Revenue Management${c('res')}${c('wo')}.</li>
    <li>Run <b>Residual Account Balance Write-Off</b> in Review Draft mode with ledger, threshold, latest activity date and full satisfaction date range${c('resp')}.</li>
    <li>Check the Contract Residual Account Balance Write-Off report${c('resr')}.</li>
    <li>Run again in Perform Final Adjustment mode with an accounting date${c('resp')}.</li>
    <li>For errors at close: run <b>Sweep Transactions to Another Period</b>, Subledger Transactions = Revenue Management, Review first, then Sweep${c('sweep')}.</li></ol>`,
  config: `<table><tr><th>Status</th><th>Meaning</th></tr>
    <tr><td>Not eligible for final adjustment</td><td>Initial status${c('res')}</td></tr>
    <tr><td>No residual balance</td><td>Fully satisfied, nothing left${c('res')}</td></tr>
    <tr><td>Eligible for final adjustment</td><td>Fully satisfied${c('res')}</td></tr>
    <tr><td>Final adjusted</td><td>Write-off journals created${c('res')}</td></tr></table>`,
  accounting: `<p>The write-off clears the residual in asset, liability or discount, offset to Revenue Write-Off${c('res')}${c('resr')}.</p>`,
  flow: [['Fully satisfied', 'Eligible'], ['Review Draft', 'Report'], ['Final Adjustment', 'Journals'], ['Final adjusted', 'Closed']],
  example: `<p>Vision US (illustrative): threshold 1.00 USD. A contract with 0.40 left in contract liability is picked up; one with 5.00 is not.</p>`,
  gotchas: `<ul><li>A written-off contract is closed: no discard, modification or more billing; later revisions and bills are rejected${c('res')}${c('resc')}.</li>
    <li>Eligible means fully satisfied and expired, or fully satisfied after an early immaterial termination; Exclude from Automatic Write-Off must be No or blank${c('res')}.</li>
    <li>Contracts already written off manually: set Exclude from Automatic Write-Off to Yes${c('res')}.</li>
    <li>Sweep moves from a close pending period to an open or future enterable one${c('sweep')}.</li></ul>`,
  reports: `<p>Contract Residual Account Balance Write-Off report${c('resr')}; write-off journals also show in View Accounting, Contract Activity Detail and Revenue Contract Account Activities${c('resc')}. Sweep produces the Sweep Distributions to Another Period Report${c('sweep')}.</p>`,
  security: `<p>Sweep lists only ledgers you have access to${c('sweep')}.</p>`,
  takeaways: `<ul><li>Review Draft first.</li><li>Final adjusted means closed for good.</li><li>Sweep, then close.</li></ul>`,
}));
})();
