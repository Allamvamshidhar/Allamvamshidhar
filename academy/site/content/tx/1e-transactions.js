// Tax section 1E: tax on transactions (tx-1e-1 … tx-1e-4).
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const U = t => S('fautx', t), I = t => S('faitx', t);
const SRC = {
  ap: U('Examples of Tax Handling on Payables Transactions'),
  tol: U('Tax Overrides and Tolerances on Payables Transactions'),
  recd: U('Tax Recovery Distributions'),
  self: I('How Self-Assessed Taxes Are Processed'),
  tp3: I('Considerations for Specifying Third-Party Tax Profile Options'),
  ar: U('Examples of Tax Handling on Receivables Transactions'),
  aradj: U('Example of Tax Treatment on Receivables Adjustments'),
  whc: I('Considerations for Setting Up Withholding Tax'),
  whd: I('Define Tax Configuration Setup for Withholding Tax'),
  who: I('How You Set Up Configuration Owner Tax Options for Withholding Taxes'),
  whr: U('How can I review withholding taxes?'),
  apacc: U('Accounting for Tax on Payables Transactions'),
  aracc: U('Accounting for Tax on Receivables Transactions'),
  acct: U('Tax Account Configuration'),
};
const L = (h, t) => `<a href="#t--${h}">${t}</a>`;

FFA.topics['tx-1e-1'] = T(['ap', 'tol', 'recd', 'self', 'tp3'], c => ({
  learn: `<ul><li>When tax is calculated on a Payables invoice.</li><li>Override tolerances and the hold they cause.</li><li>Self-assessed taxes.</li></ul>`,
  usecases: `<ul><li>A supplier charges a slightly different tax from what Oracle calculates.</li><li>A supplier doesn't charge a tax that Vision must self-assess.</li></ul>`,
  concept: `<p>Tax is calculated for standard invoices, prepayments, credit memos, debit memos and expense reports. It runs on validation, when you open the tax lines, or with Calculate Taxes${c('ap')}. Depending on security and setup, you can override tax attributes or enter manual tax lines${c('ap')}.</p>
    <p><b>Self-assessed tax</b>: tax the first party calculates and owes itself. Tax lines are created but no invoice line, so the supplier isn't paid it; distributions record expense or recovery and the liability${c('self')}.</p>`,
  process: `<ol><li>Enter the invoice; review defaulted tax determinants on header and line${c('ap')}.</li>
    <li>Validate; tax lines are created${c('ap')}.</li>
    <li>If you override tax, the variance is checked against the tolerance; too big → invoice hold${c('tol')}.</li>
    <li>For self-assessment, the party profile allows offset or self-assessed taxes${c('tp3')}; self-assessed totals show separately in tax charges${c('self')}.</li></ol>`,
  config: `<table><tr><th>Setting</th><th>Where</th><th>Effect</th></tr>
    <tr><td>Tax tolerance amount and percentage</td><td>Configuration owner tax options${c('tol')}</td><td>The lower of the two limits triggers a hold${c('tol')}</td></tr>
    <tr><td>Perform additional applicability for imported documents</td><td>Event class option${c('self')}</td><td>Extra taxes found on imported invoices become self-assessed${c('self')}</td></tr></table>`,
  accounting: `<p>Oracle's recovery example: item expense 10,000 and 5,000, recoverable tax 1,300 and nonrecoverable tax 650, each credited to liability${c('recd')}. Self-assessed tax credits the tax liability account instead of payables${c('self')}.</p>`,
  flow: [['Enter', 'Determinants'], ['Validate', 'Tax lines'], ['Override?', 'Tolerance check'], ['Hold', 'If exceeded'], ['Account', 'Recoverable / nonrecoverable']],
  example: `<p>Oracle's tolerance example: limits of 15 USD and 10%. Calculated 100, overridden to 112: the variance of 12 is under 15 but over 10%, so the invoice goes on hold${c('tol')}.</p>`,
  gotchas: `<ul><li>Self-assessed tax isn't in the invoice total${c('self')}.</li><li>Track self-assessed liability with Account Analysis and Open Account Balance Listing${c('self')}.</li></ul>`,
  reports: `<p>Account Analysis Report; Open Account Balance Listing${c('self')}.</p>`,
  security: `<p>Override and manual tax line access depend on security settings${c('ap')}.</p>`,
  takeaways: `<ul><li>Tax calculates on validation.</li><li>Override beyond tolerance → hold.</li><li>Self-assessed tax isn't paid to the supplier.</li></ul>`,
}));

FFA.topics['tx-1e-2'] = T(['ar', 'aradj', 'aracc'], c => ({
  learn: `<ul><li>Tax on Receivables invoices and credit memos.</li><li>How adjustments affect tax and tax reporting.</li></ul>`,
  usecases: `<ul><li>A customer short-pays and you adjust tax.</li><li>A credit memo for a returned item.</li></ul>`,
  concept: `<p>Receivables captures tax determinants on the transaction; tax lines appear as you enter header and lines. You can override attributes or add manual tax lines if security and setup allow${c('ar')}. Tax is calculated on both On Account and Applied credit memos${c('ar')}.</p>
    <p>Adjustments reach the tax repository only if the Receivables activity has the Recoverable option; otherwise they stay in Receivables and you still pay the original tax${c('aradj')}.</p>`,
  process: `<ol><li>Enter the transaction; review tax lines${c('ar')}.</li>
    <li>Set nonrecoverable tax accounts for discounts and nonclaimable adjustments, and finance charge tax accounts${c('ar')}.</li>
    <li>For adjustments, choose a Receivables activity; tax adjustments spread proportionately over the tax lines${c('aradj')}.</li></ol>`,
  accounting: `<p>AutoAccounting derives interim tax accounts (constant, bill-to site, salesperson, transaction type or tax rate); Subledger Accounting gives the final accounting. Liability is credited unless the tax point basis is Payment, when an interim account is used until payment${c('aracc')}.</p>`,
  flow: [['Enter', 'Tax lines'], ['Credit memo', 'On account / applied'], ['Adjust', 'Activity: recoverable?'], ['Account', 'AutoAccounting + SLA']],
  example: `<p>Oracle's adjustment example: two lines with taxes A and B and a -125 CAD tax adjustment, spread across the tax lines in proportion${c('aradj')}.</p>`,
  gotchas: `<ul><li>Only invoice, line and tax adjustments go to the tax repository${c('aradj')}.</li></ul>`,
  reports: `<p>Tax registers (see ${L('tx--tx-1f-1', '1F.1')}).</p>`,
  security: `<p>Override access depends on security settings${c('ar')}.</p>`,
  takeaways: `<ul><li>Recoverable activity → adjustment in tax reports.</li><li>Payment basis → interim account.</li></ul>`,
}));

FFA.topics['tx-1e-3'] = T(['whc', 'whd', 'who', 'whr'], c => ({
  learn: `<ul><li>Payables withholding versus Oracle Fusion Tax withholding.</li><li>Calculation point and tax authority invoices.</li></ul>`,
  usecases: `<ul><li>Withholding part of a supplier payment for the tax authority.</li></ul>`,
  concept: `<p>Use Payables withholding for basic needs in most countries and Oracle Fusion Tax for complex needs${c('whc')}. Tax withholding is set with the Define Tax Configuration tasks, choosing Withholding Tax on each page${c('whd')}.</p>`,
  process: `<ol><li>Withholding tax regime at country level; Withholding Buckets Level (Legal entity default, or Business unit) can't change after saving${c('whd')}.</li>
    <li>Taxes: enabled for transactions only (no simulation); set the calculation point${c('whd')}.</li>
    <li>Configuration owner withholding options per event class (standard or prepayment invoices): Apply Withholding, Calculation Point (Invoice, Payment or Both), Tax Invoice Creation Point, Include Discount, Rounding Level, Tax Determination Date${c('who')}.</li>
    <li>Review on the invoice: Taxes section › Withholding Taxes tab; Manage Tax Details for detail lines and rules evaluated${c('whr')}.</li></ol>`,
  config: `<table><tr><th>Calculation Point</th><th>Allowed Tax Invoice Creation Point</th></tr>
    <tr><td>Both</td><td>Blank, Payment, Both${c('who')}</td></tr>
    <tr><td>Invoice</td><td>Blank, Invoice, Payment${c('who')}</td></tr>
    <tr><td>Payment</td><td>Blank, Payment${c('who')}</td></tr></table>`,
  flow: [['Regime', 'Country'], ['Tax', 'Calc point'], ['Owner options', 'Event class'], ['Invoice', 'Withholding lines'], ['Authority invoice', 'Creation point']],
  example: `<p>Vision India (illustrative) withholds at Payment with the tax authority invoice also at Payment, so withholding and the authority invoice are created when the supplier is paid.</p>`,
  gotchas: `<ul><li>Both is only available with the WHTTAXREGIME regime determination set${c('who')}.</li>
    <li>Tax Determination Date defaults to the accounting date${c('who')}.</li>
    <li>Withholding amounts on tax lines are in entered currency${c('whr')}.</li></ul>`,
  reports: `<p>Withholding tax lines and rules on the invoice${c('whr')}.</p>`,
  security: `<p>Allow Manual Withholding controls manual withholding lines${c('who')}.</p>`,
  takeaways: `<ul><li>Payables for simple, Tax for complex.</li><li>Calculation point limits the invoice creation point.</li></ul>`,
}));

FFA.topics['tx-1e-4'] = T(['acct', 'apacc', 'aracc'], c => ({
  learn: `<ul><li>Which tax accounts exist and where they're set.</li><li>Payables and Receivables tax journals.</li></ul>`,
  usecases: `<ul><li>Separate recoverable tax accounts per tax for the return.</li></ul>`,
  concept: `<p>Default tax accounts are set on the tax and flow to rates and jurisdictions; you can override them. Set them for a primary ledger, or ledger plus business unit (used first)${c('acct')}. Subledger Accounting decides the final accounts${c('acct')}.</p>`,
  process: `<ol><li>On the tax, choose the Tax Accounts Creation Method: new accounts, or use accounts from an existing tax (copied read only)${c('acct')}.</li>
    <li>Set tax expense, tax recoverable and liability accounts on the tax, rate or jurisdiction${c('acct')}.</li>
    <li>For self-assessed taxes with recovery, define a recovery account on the recovery rates${c('acct')}.</li></ol>`,
  accounting: `<table><tr><th>Payables, unmatched invoice</th><th>Debit</th><th>Credit</th></tr>
    <tr><td>Recoverable tax</td><td>Tax recoverable (from recovery setup, else tax rate)</td><td>Payables${c('apacc')}</td></tr>
    <tr><td>Nonrecoverable tax</td><td>Tax expense if set on the rate</td><td>Payables${c('apacc')}</td></tr></table>
    <p>Receivables: liability is credited, or an interim account when tax point basis is Payment${c('aracc')}.</p>`,
  flow: [['Tax', 'Default accounts'], ['Rate / jurisdiction', 'Override'], ['Transaction', 'Distributions'], ['SLA', 'Final accounts']],
  example: `<p>Vision US sets tax accounts at ledger plus business unit for its main BU, and at ledger level for others.</p>`,
  gotchas: `<ul><li>Business unit accounts are used before primary ledger accounts${c('acct')}.</li></ul>`,
  reports: `<p>Tax Reconciliation reports (see ${L('tx--tx-1f-1', '1F.1')}).</p>`,
  security: `<p>Tax setup access.</p>`,
  takeaways: `<ul><li>Accounts default down from the tax.</li><li>SLA has the final word.</li></ul>`,
}));
})();
