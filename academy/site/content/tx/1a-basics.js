// Tax section 1A: how tax is decided (tx-1a-1, tx-1a-2).
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const U = t => S('fautx', t), I = t => S('faitx', t);
const SRC = {
  calc: U('Tax Calculation on Transactions'),
  det: U('Tax Determination'),
  comp: U('How You Use Tax Setup Components in Tax Determination Process'),
  sim: U('Tax Simulator'),
  tpb: U('Tax Point Basis'),
  tpbt: U('Tax Point Basis Determination on Transactions'),
  tpbh: U('Tax Point Basis Hierarchy'),
  tpbap: U('Tax Calculation on Payables Transactions Using Tax Point Basis'),
  min: I('Minimum Tax Configuration'),
};
const L = (h, t) => `<a href="#t--${h}">${t}</a>`;

FFA.topics['tx-1a-1'] = T(['calc', 'det', 'comp', 'min'], c => ({
  learn: `<ul><li>The order in which Oracle Fusion Tax decides the taxes on a transaction line.</li><li>When defaults are enough and when you need tax rules.</li><li>Why a tax can drop off a transaction.</li></ul>`,
  usecases: `<ul><li>A Vision US Receivables invoice to a customer in another state: which state's tax applies?</li><li>A Vision Gulf purchase where only part of the tax can be recovered.</li></ul>`,
  concept: `<p>Tax is worked out by evaluating the transaction's details against your tax setup${c('calc')}. The setup gives defaults for each tax, and tax rules change the result when the law needs more than one outcome${c('calc')}${c('det')}.</p>
    <p>Three levels of complexity${c('det')}:</p>
    <ul><li><b>No rules</b>: the tax's default status, rate and recovery rate are used. Rates can still vary by product (tax exceptions), location (tax jurisdictions) or party (exemptions).</li>
    <li><b>Simple rules</b>: one rate with a few clear exceptions, handled with a small set of rules.</li>
    <li><b>Complex regimes</b>: applicability and rates vary by origin, destination, registration and more; rules drive each step.</li></ul>`,
  process: `<ol><li><b>First party</b>: from the business unit on the transaction, using its own configuration or its legal entity's, per the party tax profile's Use subscription of the legal entity option${c('det')}.</li>
    <li><b>Tax regimes and candidate taxes</b>: regimes whose country or zone matches the transaction location and that the configuration owner subscribes to; then the taxes in them, enabled and effective on the transaction date${c('det')}${c('calc')}.</li>
    <li><b>Applicability, place of supply and jurisdiction</b>: direct rate rules first, then applicability rules or the default. If no jurisdiction is found for the place of supply, the tax doesn't apply${c('det')}.</li>
    <li><b>Tax registration</b>: whose registration counts for each tax${c('det')}.</li>
    <li><b>Tax status and tax rate</b>: the default status and rate, a jurisdiction rate if defined, then any exception or exemption${c('calc')}.</li>
    <li><b>Taxable basis and calculation</b>: usually the line amount, through the tax's formulas, then rounding${c('calc')}.</li>
    <li><b>Recovery</b>: for purchases, the recovery rate splits tax into recoverable and nonrecoverable${c('calc')}.</li></ol>`,
  accounting: `<p>Determination produces tax lines; accounting comes later from the subledger (see ${L('tx--tx-1e-4', 'Tax 1E.4')}). Recoverable tax and nonrecoverable tax are accounted differently${c('calc')}.</p>`,
  flow: [['First party', 'BU or LE'], ['Regimes', 'Country + subscription'], ['Applicability', 'Place of supply'], ['Registration', 'Whose number'], ['Status + rate', 'Default or rule'], ['Calculate', 'Basis + rounding'], ['Recovery', 'Purchases']],
  example: `<p>Oracle's own example: UK VAT on goods is generally supplied from the ship-from country. If a UK legal entity ships from its French warehouse to a German customer, no UK VAT jurisdiction exists in France, so UK VAT doesn't apply${c('det')}.</p>
    <p>Vision Gulf (illustrative): one regime and one tax with a single default rate and full recovery needs no rules at all.</p>`,
  gotchas: `<ul><li>A tax that isn't enabled and effective on the transaction date never becomes a candidate${c('calc')}.</li>
    <li>Missing jurisdiction for the place of supply silently removes the tax${c('det')}.</li>
    <li>Start from defaults and add rules only where the law gives more than one result${c('det')}.</li></ul>`,
  reports: `<p>Use the Tax Simulator to see each step for a test transaction (see ${L('tx--tx-1d-3', 'Tax 1D.3')}).</p>`,
  security: `<p>Tax setup needs access to the tax setup tasks; transaction users see the results on tax lines.</p>`,
  takeaways: `<ul><li>Regime → tax → applicability → registration → status → rate → calculation → recovery.</li><li>Defaults first, rules for exceptions.</li><li>No jurisdiction, no tax.</li></ul>`,
}));

FFA.topics['tx-1a-2'] = T(['tpb', 'tpbt', 'tpbh', 'tpbap'], c => ({
  learn: `<ul><li>The four tax point basis values.</li><li>Where you set it and the order it's read in.</li><li>How the transaction type can change it.</li></ul>`,
  usecases: `<ul><li>A country that taxes services only when the invoice is paid.</li><li>Recovery allowed only when goods are received.</li></ul>`,
  concept: `<p>Tax point basis decides the event on which a tax is reported${c('tpb')}:</p>
    <table><tr><th>Value</th><th>Reported as of</th></tr>
    <tr><td>Invoice</td><td>The invoice date; the default${c('tpb')}</td></tr>
    <tr><td>Payment</td><td>The payment date. Recoverable tax goes to an interim account at invoice accounting, and a proportion is recovered as each payment is accounted. Sales tax liability works the same way${c('tpb')}</td></tr>
    <tr><td>Accounting</td><td>The invoice's accounting date${c('tpb')}</td></tr>
    <tr><td>Delivery</td><td>The receipt date; the rate is taken as of receipt. For sales, the shipment date${c('tpb')}</td></tr></table>`,
  process: `<ol><li>Set tax point basis on the tax.</li><li>For exceptions, set it on a tax registration rule, the tax rate or the party tax registration. Evaluation order: tax registration rule, tax rate, party tax registration, then tax${c('tpb')}${c('tpbh')}.</li>
    <li>For delivery-based recovery accounted at receipt, enable Allow delivery-based tax calculation on the configuration owner tax options and set Report Delivery-Based Taxes on to Receipt${c('tpb')}.</li></ol>`,
  accounting: `<p>With Payment basis, invoice accounting debits the recoverable tax to an interim account; payment accounting moves the proportionate amount to the recoverable account${c('tpb')}.</p>`,
  flow: [['Invoice', 'Default'], ['Payment', 'Interim, then recover'], ['Accounting', 'Accounting date'], ['Delivery', 'Receipt / shipment']],
  example: `<p>Vision Gulf (illustrative) pays a supplier invoice with a Payment-basis tax in two halves. Half the recoverable tax moves from interim to recoverable with each payment, and each half is reported on its payment date${c('tpb')}.</p>`,
  gotchas: `<ul><li>Delivery isn't valid for unmatched Payables invoices or Receivables invoices; the basis is adjusted to Invoice${c('tpbt')}.</li>
    <li>Self-assessed delivery-based taxes use the invoice date${c('tpbt')}.</li>
    <li>For consigned purchases, consumption is the event for delivery-based recovery${c('tpb')}.</li></ul>`,
  reports: `<p>Tax registers report by tax point date (see ${L('tx--tx-1f-1', 'Tax 1F.1')}).</p>`,
  security: `<p>Tax setup access.</p>`,
  takeaways: `<ul><li>Invoice is the default.</li><li>Rule, rate, registration, tax: most specific wins.</li><li>Payment basis uses an interim account.</li></ul>`,
}));
})();
