// Section 2E: Tax reporting and withholding ap-2e-1 to ap-2e-3.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const IP = t => S('faipp', t);
const SRC = {
  wopt: IP('Withholding Tax Options'),
  itopt: IP('Income Tax Reporting Options'),
  wsetup: IP('Define Payables Setup for Withholding Tax'),
  wcode: IP('Withholding Tax Codes'),
  wrate: IP('Withholding Tax Code Rate Types'),
  wcls: IP('Withholding Tax Classifications'),
  wcert: IP('Withholding Tax Certificates and Exceptions'),
  wthr: IP('How can I set thresholds for withholding taxes?'),
  t1099: IP('How You Use US 1099 Reporting'),
  limit: IP('Guidelines for Reporting Limit Methods for Income Tax Regions'),
  rent: IP('Reporting Entities'),
};

FFA.topics['ap-2e-1'] = T(['wopt', 'itopt', 'wsetup'], c => ({
  learn: `<ul><li>The withholding and income tax reporting options on one page.</li><li>When withholding is calculated.</li></ul>`,
  concept: `<p>One task, <b>Manage Tax Reporting and Withholding Tax Options</b>, holds both the withholding tax options and the income tax reporting options for an invoice business unit${c('wopt')}${c('itopt')}. If withholding is calculated at invoice validation, the withheld amount is based on the invoice amount. If it's calculated at payment, it's based on the payment amount${c('wsetup')}.</p>`,
  config: `<h4>Withholding tax options</h4><table><tr><th>Field</th><th>Meaning</th></tr>
      <tr><td>Event Class</td><td>Standard invoices (including credit and debit memos) or prepayment invoices${c('wopt')}</td></tr>
      <tr><td>Apply Withholding</td><td>Turns withholding on${c('wopt')}</td></tr>
      <tr><td>Process Transaction Taxes</td><td>Calculate withholding on transaction tax lines${c('wopt')}</td></tr>
      <tr><td>Allow Manual Withholding</td><td>Create and adjust manual withholding lines${c('wopt')}</td></tr>
      <tr><td>Regime Determination Set</td><td>WHTSTCC or WHTTAXREGIME${c('wopt')}</td></tr>
      <tr><td>Calculation Point</td><td>Invoice, Payment or Both${c('wopt')}</td></tr>
      <tr><td>Tax Invoice Creation Point</td><td>When the tax authority invoice is created. With calculation point Invoice: blank, Invoice or Payment. With Payment: blank or Payment${c('wopt')}</td></tr>
      <tr><td>Include Discount</td><td>For calculation at payment: Yes includes the discount in the taxable basis, No excludes it, blank follows the taxable basis formula${c('wopt')}</td></tr>
      <tr><td>Rounding Level</td><td>Per withholding rate per invoice, or per invoice line${c('wopt')}</td></tr></table>
    <h4>Income tax reporting options</h4><table><tr><th>Field</th><th>Meaning</th></tr>
      <tr><td>Use combined filing program</td><td>For US 1099 Combined Federal and State Filing; produces K records${c('itopt')}</td></tr>
      <tr><td>Use supplier tax region</td><td>Default distribution tax region from the 1099 supplier${c('itopt')}</td></tr>
      <tr><td>Income tax region</td><td>One region for all 1099 payments${c('itopt')}</td></tr>
      <tr><td>Include withholding distributions in income tax reports</td><td>Report federal tax withheld; distributions get type MISC4. Enabling it runs Update 1099 Withholding Tax Distributions${c('itopt')}</td></tr></table>`,
  process: `<ol><li>Enable Apply Withholding and set the options${c('wsetup')}.</li><li>Create each tax authority as a supplier with type Tax Authority${c('wsetup')}.</li><li>Create withholding tax codes, then classifications${c('wsetup')}.</li><li>Enter withholding details for suppliers${c('wsetup')}.</li><li>Define certificates for rate exceptions${c('wsetup')}.</li></ol>`,
  accounting: `<p>Withholding creates a negative withholding tax line: on a 100 USD invoice with 20 USD withheld, the line is −20 and the installment's unpaid amount is 80${c('wsetup')}.</p>`,
  example: `<p>Vision India sets Calculation Point = Invoice and Tax Invoice Creation Point = Invoice, so its withholding authority invoices are created at validation${c('wopt')}. Vision US doesn't apply withholding but enables Include withholding distributions for backup withholding on 1099 suppliers${c('itopt')}.</p>`,
  gotchas: `<ul><li>Automatic withholding is calculated only once. It isn't calculated for a tax after you enter a manual line for it, or for manual payments and refunds when it applies at payment${c('wsetup')}.</li>
    <li>Manually created withholding lines need income tax type and region entered by hand${c('itopt')}.</li></ul>`,
  reports: `<p>Withholding Tax Reports by Invoice, Payment, and Supplier; Payables Withholding Tax by Tax Authority Report; Payables Withholding Tax Letter${c('wsetup')}.</p>`,
  takeaways: `<ul><li>Calculation Point decides the basis (invoice or payment).</li><li>Tax Invoice Creation Point decides when the authority invoice is created.</li></ul>`,
}));

FFA.topics['ap-2e-2'] = T(['wcode', 'wrate', 'wcls', 'wcert', 'wthr'], c => ({
  learn: `<ul><li>Building withholding codes, rate types and classifications.</li><li>Compounding, certificates and thresholds.</li></ul>`,
  concept: `<p>A withholding tax code names a withholding rate. It uses Oracle Fusion Tax's regime-to-rate setup: regime, tax, tax status, tax rate. Each code is defined for a business unit, country, regime, tax and status${c('wcode')}. When you create the tax, you give it a tax authority (a supplier of type Tax Authority) so you can create withholding invoices${c('wcode')}.</p>`,
  config: `<table><tr><th>Rate type</th><th>Use</th></tr>
      <tr><td>Percentage</td><td>Flat rate; can be combined with thresholds at tax level${c('wrate')}</td></tr>
      <tr><td>Gross amount rate schedule</td><td>Rates by invoice amount ranges, per document or period${c('wrate')}</td></tr>
      <tr><td>Withheld amount rate schedule</td><td>Rates by withheld amount ranges${c('wrate')}</td></tr></table>
    <p>Tax status choices: Exempt from tax, Tax penalty, Reduced tax rate, Standard tax rate, Zero tax rate${c('wcode')}. Enable <b>Create withholding tax classification</b> on the code to create a matching classification automatically${c('wcode')}.</p>`,
  process: `<ol><li>Create codes (with rate periods for rate changes)${c('wrate')}.</li><li>Group codes into classifications, optionally with compounding precedence${c('wcls')}.</li><li>Default the classification on the supplier site assignment${c('wcls')}.</li><li>Add certificates or invoice exceptions${c('wcert')}.</li><li>Add thresholds on percentage codes${c('wthr')}.</li></ol>`,
  example: `<p>Oracle's compounding example: tax A 10% (precedence 1) and tax B 5% (precedence 2) on 100 USD give 10 and 4.50. Without compounding, two 10% codes give two 10 USD lines${c('wcls')}. Vision Gulf could add a document-based minimum threshold of 10 so tiny amounts aren't withheld, as in Oracle's threshold example${c('wthr')}.</p>`,
  gotchas: `<ul><li>Only one certificate applies at a time: with overlapping dates, priority 1 wins. Use rate 0 for exemption. Certificate and exception rates override all rates for the tax${c('wcert')}.</li>
    <li>Before certificates: enable Apply Withholding, create codes and enter supplier withholding details${c('wcert')}.</li>
    <li>Standard is the only predefined certificate type; add more on Manage Tax Lookup Codes${c('wcert')}.</li></ul>`,
  takeaways: `<ul><li>Code → classification → supplier site.</li><li>Certificates and exceptions override rates.</li></ul>`,
}));

FFA.topics['ap-2e-3'] = T(['t1099', 'limit', 'rent', 'itopt'], c => ({
  learn: `<ul><li>Setting up US 1099 reporting for Vision US.</li><li>Tax regions, reporting limits and reporting entities.</li></ul>`,
  concept: `<p>Payments to US 1099 reportable suppliers are reported to the IRS. You mark suppliers federally reportable, classify invoice distributions by Income Tax Type and report at year end${c('t1099')}.</p>`,
  process: `<ol><li>Enable combined filing if you take part in the Combined Filing Program${c('t1099')}.</li><li>Enable withholding distributions in income tax reports (type MISC4)${c('t1099')}.</li><li>Define income tax regions on Manage Tax Regions, if combined filing${c('t1099')}.</li><li>Define reporting entities on Manage Reporting Entities, each with primary balancing segment values${c('t1099')}${c('rent')}.</li><li>Enter 1099 details on the supplier's Income Tax tab${c('t1099')}.</li><li>Before year end, run the US 1099 Invoice Exceptions and Supplier Exceptions reports and fix what they show${c('t1099')}.</li></ol>`,
  config: `<table><tr><th>Reporting limit method</th><th>Compares limit to</th></tr>
      <tr><td>Same as federal</td><td>Federal limit, predefined as 600 USD${c('limit')}</td></tr>
      <tr><td>Compare individually</td><td>Sum of payments per 1099 MISC type${c('limit')}</td></tr>
      <tr><td>Compare sum</td><td>Sum of payments across all MISC types${c('limit')}</td></tr></table>
    <p>No limit entered means a limit of zero${c('limit')}.</p>`,
  example: `<p>Vision US creates a reporting entity "Vision US" with its balancing segment value 201. US 1099 reports for that entity then add up paid distributions for company 201${c('rent')}.</p>`,
  gotchas: `<ul><li>Balancing segment values must be unique across reporting entities${c('rent')}.</li><li>If you file electronically but don't use combined filing, leave combined filing off${c('itopt')}.</li><li>A distribution set's income tax type overrides the supplier's${c('t1099')}.</li></ul>`,
  reports: `<p>US 1099 Forms, US 1096 Form, US 1099 Electronic Media, US 1099 Payments Report${c('t1099')}.</p>`,
  takeaways: `<ul><li>Supplier flag + distribution income tax type drive 1099.</li><li>Reporting entity = balancing segments.</li></ul>`,
}));
})();
