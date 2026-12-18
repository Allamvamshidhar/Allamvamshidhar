// Tax section 1C: parties, products and exemptions (tx-1c-1 … tx-1c-3).
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const I = t => S('faitx', t);
const SRC = {
  ptp: I('Party Tax Profiles'),
  tp3: I('Considerations for Specifying Third-Party Tax Profile Options'),
  reg: I('Tax Registrations'),
  creg: I('Considerations for Setting Up Tax Registrations'),
  tfc: I('Overview of Transaction-Based Fiscal Classifications'),
  pfc: I('Overview of Product-Based Fiscal Classifications'),
  iu: I('Intended Use Fiscal Classifications'),
  exm: I('Tax Exemptions'),
  cexm: I('Considerations for Tax Exemptions'),
  exc: I('How Tax Exception is Applied to a Transaction Line'),
};
const L = (h, t) => `<a href="#t--${h}">${t}</a>`;

FFA.topics['tx-1c-1'] = T(['ptp', 'tp3', 'reg', 'creg'], c => ({
  learn: `<ul><li>What a party tax profile holds, for first parties and third parties.</li><li>Tax registrations and their three levels.</li></ul>`,
  usecases: `<ul><li>A Vision Gulf customer that also sells to Vision Gulf.</li><li>Vision US registered in several states.</li></ul>`,
  concept: `<p>A tax profile holds a party's tax information: defaults, registrations, exemptions, party fiscal classifications, reporting codes, configuration options and service subscriptions. Profiles exist for first parties, third parties and tax authorities${c('ptp')}.</p>
    <p>A <b>tax registration</b> records a party's obligation with a tax authority for a jurisdiction; its number appears on invoices and returns${c('reg')}.</p>`,
  process: `<ol><li>First parties: legal entity, legal reporting unit and business unit profiles. A legal reporting unit profile is created automatically for the headquarters legal entity; add others as needed${c('ptp')}.</li>
    <li>Third parties: customer, customer site, supplier and supplier site profiles${c('tp3')}.</li>
    <li>Set a separate registration for each distinct first-party requirement; third-party registrations are optional${c('reg')}${c('creg')}.</li>
    <li>Choose the level: tax regime, tax, or tax jurisdiction${c('reg')}.</li></ol>`,
  config: `<table><tr><th>Option (third-party profile)</th><th>Effect</th></tr>
    <tr><td>Allow tax applicability</td><td>Calculate taxes when this party acts as a supplier, for example a customer that also supplies${c('tp3')}</td></tr>
    <tr><td>Allow offset taxes</td><td>Record Payables liabilities for reverse charges, self-assessment and US consumer's use tax${c('tp3')}</td></tr>
    <tr><td>Registration Number</td><td>Validated where validation rules exist${c('creg')}</td></tr></table>`,
  flow: [['First party', 'LE, LRU, BU'], ['Third party', 'Customer / supplier + sites'], ['Registration', 'Regime, tax or jurisdiction'], ['Determination', 'Used on transactions']],
  example: `<p>Vision US registers for each state's sales tax at jurisdiction level, so the right number prints on invoices to customers in each state.</p>`,
  gotchas: `<ul><li>Bank tax profiles are view only; change the bank record instead${c('tp3')}.</li>
    <li>Exemptions exist on customer profiles only, not supplier profiles${c('tp3')}.</li></ul>`,
  reports: `<p>Registration numbers appear on tax documents and returns${c('reg')}.</p>`,
  security: `<p>Tax setup access for profiles.</p>`,
  takeaways: `<ul><li>Profiles for first parties, third parties and authorities.</li><li>Registrations at regime, tax or jurisdiction level.</li></ul>`,
}));

FFA.topics['tx-1c-2'] = T(['tfc', 'pfc', 'iu'], c => ({
  learn: `<ul><li>Transaction, product and intended use fiscal classifications.</li><li>How they feed tax rules.</li></ul>`,
  usecases: `<ul><li>Food taxed differently from electronics.</li><li>Purchases for resale versus internal use.</li></ul>`,
  concept: `<table><tr><th>Classification</th><th>Use</th></tr>
    <tr><td>Transaction business category</td><td>The type of transaction on a line${c('tfc')}</td></tr>
    <tr><td>Transaction fiscal classification</td><td>Groups business categories to keep rules small${c('tfc')}</td></tr>
    <tr><td>Document fiscal classification</td><td>Related documents that change tax${c('tfc')}</td></tr>
    <tr><td>User-defined fiscal classification</td><td>When none of the others fits${c('tfc')}</td></tr>
    <tr><td>Product fiscal classification / product category</td><td>Items via the Inventory catalog, or product categories without Inventory${c('pfc')}</td></tr>
    <tr><td>Intended use</td><td>How the item will be used; inventory based or noninventory based${c('iu')}</td></tr></table>`,
  process: `<ol><li>Set up Manage Transaction-Based Fiscal Classifications${c('tfc')}.</li>
    <li>Set up Manage Product-Based Fiscal Classifications${c('pfc')}.</li>
    <li>Use them as factors in tax rules (see ${L('tx--tx-1d-2', '1D.2')}).</li>
    <li>At transaction time, intended use defaults and can be overridden; the overridden value drives tax${c('iu')}.</li></ol>`,
  flow: [['Classify', 'Transaction, product, use'], ['Default', 'On the line'], ['Rule', 'Factor'], ['Tax result', 'Status / rate']],
  example: `<p>Oracle's example: UK VAT exempts children's clothing and normal foods, and purchases unrelated to taxable sales may be partly or not recoverable${c('pfc')}.</p>`,
  gotchas: `<ul><li>Prefer classifications that are derived automatically over user-defined ones${c('tfc')}.</li></ul>`,
  reports: `<p>Tax Simulator shows the factors on each line.</p>`,
  security: `<p>Tax setup access.</p>`,
  takeaways: `<ul><li>Classifications describe the transaction so rules can act on it.</li><li>Intended use can be overridden on the line.</li></ul>`,
}));

FFA.topics['tx-1c-3'] = T(['exm', 'cexm', 'exc'], c => ({
  learn: `<ul><li>Exemptions (customer based) versus exceptions (product based).</li><li>Exemption statuses and tax handling.</li></ul>`,
  usecases: `<ul><li>A government customer exempt from sales tax.</li><li>A special rate for one product.</li></ul>`,
  concept: `<p><b>Tax exemptions</b> apply to a customer or customer site, optionally for specific products, for a legal entity or business unit (not the global owner). They reduce or increase the rate by a percentage or replace it${c('exm')}${c('cexm')}.</p>
    <p><b>Tax exceptions</b> apply special rates to products; they belong to a regime, owner and tax and can target a status, rate or jurisdiction${c('exc')}.</p>`,
  process: `<ol><li>Enable exemptions: Tax Exemption Override Control profile option; Allow tax exemptions at regime, tax and status as needed; Allow exemptions in the configuration owner tax option for the event class, with bill-to or sold-to party basis${c('cexm')}.</li>
    <li>Create a record per exemption for the customer or site${c('cexm')}.</li>
    <li>For exceptions, set Allow tax exceptions at regime level (override at tax and status) and create the exception for items or product classifications${c('exc')}.</li></ol>`,
  config: `<table><tr><th>Exemption status</th><th>When it applies</th></tr>
    <tr><td>Primary</td><td>All transactions${c('exm')}</td></tr>
    <tr><td>Manual, Unapproved</td><td>Only when the certificate number and exempt reason on the transaction match${c('exm')}</td></tr>
    <tr><td>Rejected, Discontinued</td><td>Never${c('exm')}</td></tr></table>
    <p>Tax handling on a Receivables line: Standard uses Primary exemptions only; Exempt also considers Manual and Unapproved with the matching certificate${c('exm')}.</p>`,
  flow: [['Enable', 'Profile + options'], ['Record', 'Customer / site'], ['Transaction', 'Tax handling'], ['Rate', 'Modified']],
  example: `<p>Oracle's example: the US Federal Government is exempt from tax on direct sales${c('cexm')}. Vision US records a Primary exemption for such a customer.</p>`,
  gotchas: `<ul><li>Only one product fiscal classification per regime can be used in item exceptions${c('exc')}.</li>
    <li>The rate's setup is what's evaluated for exceptions${c('exc')}.</li></ul>`,
  reports: `<p>Tax registers show exempt lines.</p>`,
  security: `<p>The Tax Exemption Override Control profile option controls whether tax handling shows on transaction lines${c('cexm')}.</p>`,
  takeaways: `<ul><li>Exemption = customer; exception = product.</li><li>Primary exemptions always apply.</li></ul>`,
}));
})();
