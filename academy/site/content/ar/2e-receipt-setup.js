// Section 2E (Receipt sources, batch numbering, shared service model): ar-2e-1.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const I = t => S('fairp', t);
const SRC = {
  ssm: I('Create a Shared Service Model in Receivables'),
  batch: I('How does automatic batch numbering work?'),
  rs: I('Where are receipt sources used?'),
};

FFA.topics['ar-2e-1'] = T(['ssm', 'batch', 'rs'], c => ({
  learn: `<ul><li>Where receipt sources are used and how automatic batch numbers increment.</li><li>Setting up a servicing business unit for customer payments.</li><li>Cross-business-unit receipt processing.</li></ul>`,
  usecases: `<ul><li>Vision US centralizes cash application for its US billing business units in one servicing business unit.</li><li>A customer pays two business units' invoices with one receipt.</li></ul>`,
  concept: `<p>Receipt sources are used only with receipt batches and remittance batches: automatic receipt batches, lockbox receipts and spreadsheet receipts. The Automatic Receipts source is used by the automatic receipt and remittance processes without you entering it${c('rs')}.</p>
    <p>In a shared service model, one servicing [[Business unit|business unit]] processes customer payments for client billing business units through a service provider relationship. All business units must belong to the same [[Ledger|ledger]]${c('ssm')}.</p>`,
  process: `<ol><li>Assign business functions: Customer Payments to the servicing business unit; Billing and Revenue Management to each client business unit${c('ssm')}.</li>
    <li>On Manage Service Provider Relationships, add the servicing business unit under Customer Payments Service Providers for each client${c('ssm')}.</li>
    <li>Optionally enable Allow any business unit to process receipts (system options, Billing and Revenue tab) for business units outside the relationship${c('ssm')}.</li>
    <li>To apply one receipt across business units, use Add Open Receivables with Include transactions from all business units${c('ssm')}.</li></ol>`,
  accounting: `<p>Cross-business-unit receipts stay within one ledger, because every business unit involved must share it${c('ssm')}.</p>`,
  config: `<table><tr><th>Setting</th><th>Effect</th></tr>
    <tr><td>Batch Number Starts After (Automatic Receipts source)</td><td>Enter 999 to start batches at 1000; each batch adds 1${c('batch')}</td></tr>
    <tr><td>Customer Payments business function</td><td>Required on the servicing business unit${c('ssm')}</td></tr>
    <tr><td>Billing and Revenue Management business function</td><td>Required on each client business unit${c('ssm')}</td></tr>
    <tr><td>Allow any business unit to process receipts</td><td>Any business unit in the ledger can process this unit's payments${c('ssm')}</td></tr>
    <tr><td>Include transactions from all business units</td><td>On Add Open Receivables, per receipt${c('ssm')}</td></tr></table>`,
  flow: [['Functions', 'Customer Payments; Billing and Revenue Management'], ['Relationship', 'Client → servicing BU'], ['Receipts', 'Manual, spreadsheet, lockbox, automatic'], ['Apply', 'Across business units in one ledger']],
  example: `<p>Vision US has two billing business units in ledger Vision US. It sets up a servicing business unit with Customer Payments and links both clients to it. A customer's single receipt is applied to invoices from both, using Include transactions from all business units${c('ssm')}.</p>`,
  gotchas: `<ul><li>All business units must be in the same ledger${c('ssm')}.</li>
    <li>The shared service model supports manual, spreadsheet, lockbox and automatic receipts${c('ssm')}.</li>
    <li>You don't enter the Automatic Receipts source; the processes use it${c('rs')}.</li></ul>`,
  reports: `<p>Automatic receipt and remittance batches carry the incremented batch numbers${c('batch')}.</p>`,
  security: `<p>Receipts are processed in the servicing business unit, which receives payments for all its client business units${c('ssm')}.</p>`,
  takeaways: `<ul><li>One servicing BU, many clients, one ledger.</li><li>Receipt sources are for batches only.</li></ul>`,
}));
})();
