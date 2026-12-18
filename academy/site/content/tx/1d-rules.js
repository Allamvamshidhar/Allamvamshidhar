// Tax section 1D: tax rules (tx-1d-1 … tx-1d-3).
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const I = t => S('faitx', t);
const SRC = {
  rules: I('Tax Rules'),
  order: I('Tax Rules Processing Order'),
  qual: I('Tax Rule Qualifiers'),
  cons: I('Considerations for Setting Up Tax Rules'),
  direct: I('Direct Tax Rate Rules'),
  dfs: I('Tax Determining Factor Sets and Condition Sets'),
  zones: I('How Tax Zones Work in Tax Rules'),
  simsub: I('How You Simulate Subledger Transactions'),
  sim: I('Simulating Tax on Transaction Data'),
  ctl: I('Tax Controls and Defaults'),
};
const L = (h, t) => `<a href="#t--${h}">${t}</a>`;

FFA.topics['tx-1d-1'] = T(['rules', 'order', 'qual', 'cons', 'direct'], c => ({
  learn: `<ul><li>The tax rule types and which step each controls.</li><li>How rules are ordered and when evaluation stops.</li><li>When not to write a rule.</li></ul>`,
  usecases: `<ul><li>A lower rate for one customer class.</li><li>A tax that applies only to Receivables invoices.</li></ul>`,
  concept: `<p>Rules handle exceptions to the defaults. Each rule type is one step of determination. Rules of a type are evaluated in priority order; the first that evaluates true wins and evaluation stops. If none does, the default is used${c('rules')}.</p>
    <p>Rule types: Place of Supply, Tax Applicability, Tax Registration Determination, Tax Status Determination, Tax Rate Determination, Taxable Basis, Tax Calculation, Tax Recovery Rate Determination, Direct Tax Rate Determination, Account Based and Tax Classification Based Direct Tax Rate Determination${c('rules')}.</p>`,
  process: `<ol><li>Decide if a rule is needed: only where a result differs from the default${c('cons')}.</li>
    <li>Define it for a tax regime, configuration owner and tax; rate rules also need the status; recovery rules the recovery type${c('rules')}.</li>
    <li>Optionally add an event class or tax event class (qualifier), geography, effective dates and reference text${c('rules')}${c('qual')}.</li>
    <li>Attach determining factors and condition sets (see ${L('tx--tx-1d-2', '1D.2')}); set the rule order and enable it${c('rules')}.</li>
    <li>Test in the Tax Simulator (see ${L('tx--tx-1d-3', '1D.3')}).</li></ol>`,
  config: `<table><tr><th>Ordering factor</th><th>Effect</th></tr>
    <tr><td>Subscription</td><td>Common: global owner's rules. Party-specific: that party's. Common with party overrides: both, combined in order${c('order')}</td></tr>
    <tr><td>Event class rules</td><td>Evaluated before tax event class rules, then generic rules, regardless of overall order${c('order')}${c('rules')}</td></tr>
    <tr><td>Effective dates / disabled</td><td>Rules not covering the transaction date, or disabled, are ignored${c('order')}</td></tr>
    <tr><td>Geography on header</td><td>Doesn't change order but improves performance${c('rules')}</td></tr></table>`,
  flow: [['Need?', 'Differs from default'], ['Rule type', 'Step'], ['Qualifiers', 'Event, geography'], ['Conditions', 'Factor sets'], ['Order', 'First true wins'], ['Test', 'Simulator']],
  example: `<p>A direct tax rate rule fits when specific conditions drive a specific tax, status and rate with no variation. If it doesn't evaluate true, applicability rules run next${c('direct')}.</p>`,
  gotchas: `<ul><li>Performance falls as rules and conditions grow; keep them few${c('cons')}.</li>
    <li>If most results differ from the default, define a rule for the default too, or make the least frequent result the default${c('cons')}.</li>
    <li>Prefer recovery rate rules over many specific rates${c('rules')}.</li></ul>`,
  reports: `<p>Tax Simulator rule details show which rule fired.</p>`,
  security: `<p>Tax setup access.</p>`,
  takeaways: `<ul><li>Rules only for exceptions.</li><li>First true rule wins; else the default.</li><li>Event class rules go first.</li></ul>`,
}));

FFA.topics['tx-1d-2'] = T(['dfs', 'zones'], c => ({
  learn: `<ul><li>Determining factor classes, class qualifiers and factor names.</li><li>Party, product, place and process.</li><li>Tax zones and generic locations in rules.</li></ul>`,
  usecases: `<ul><li>A rule that applies only when the ship-to is in a group of counties.</li></ul>`,
  concept: `<p>A determining factor is an attribute that affects the result, such as location, registration status or a fiscal classification. Factors are grouped in classes (for example Accounting or Geography), qualified where a class has more than one possible value (for example which location type), and named within the class${c('dfs')}.</p>
    <p>Conceptually, factors fall into party, product, place and process${c('dfs')}. Condition sets give the values that make a rule true${c('dfs')}.</p>`,
  process: `<ol><li>Create a determining factor set listing the factors.</li><li>Create condition sets with operators and values for each factor${c('dfs')}.</li>
    <li>For geography: class Geography, qualifier the location type, factor the zone type (such as county)${c('zones')}.</li></ol>`,
  config: `<table><tr><th>Generic location</th><th>Order to cash</th><th>Procure to pay</th></tr>
    <tr><td>Bill-from</td><td>First-party legal entity</td><td>Supplier${c('zones')}</td></tr>
    <tr><td>Bill-to</td><td>Customer</td><td>First-party legal entity${c('zones')}</td></tr>
    <tr><td>Ship-to</td><td>Customer ship-to site</td><td>First-party legal entity${c('zones')}</td></tr>
    <tr><td>Ship-from</td><td>First-party legal reporting unit</td><td>Supplier ship-from site${c('zones')}</td></tr></table>`,
  flow: [['Factor class', 'Geography, party…'], ['Qualifier', 'Which location'], ['Factor', 'Zone type'], ['Condition set', 'Values'], ['Rule', 'Result']],
  example: `<p>Vision US (illustrative) creates a tax zone of selected counties and a rule with Geography / Ship-to / County zone, so a special rate applies only to deliveries there.</p>`,
  gotchas: `<ul><li>Each condition must resolve to a valid value or range${c('dfs')}.</li><li>Tax zones can also be rule qualifiers${c('zones')}.</li></ul>`,
  reports: `<p>Tax Simulator.</p>`,
  security: `<p>Tax setup access.</p>`,
  takeaways: `<ul><li>Class → qualifier → name → condition.</li><li>Party, product, place, process.</li></ul>`,
}));

FFA.topics['tx-1d-3'] = T(['sim', 'simsub', 'ctl'], c => ({
  learn: `<ul><li>Testing setup without real transactions.</li><li>Copying live transactions into the simulator.</li></ul>`,
  usecases: `<ul><li>Checking a new rate before go-live.</li><li>Finding why tax didn't calculate on an invoice.</li></ul>`,
  concept: `<p>The Tax Simulator validates new and existing setup for procure-to-pay and order-to-cash. You enter transactions or copy live ones, and see the attributes that affect tax${c('sim')}. A tax can be enabled for simulation without being enabled for transactions${c('ctl')}.</p>`,
  process: `<ol><li>Enable the tax for simulation${c('ctl')}.</li>
    <li>Create a simulated transaction: Document Event Class, Document Date, Legal Entity, Business Unit, Currency, Supplier or Customer, Line Amount${c('sim')}.</li>
    <li>Or copy a Payables, Purchasing or Receivables transaction and change lines as needed${c('simsub')}.</li>
    <li>Review tax lines and the rule details; fix setup and retry.</li><li>Purge simulator data with the process when done${c('sim')}.</li></ol>`,
  flow: [['Enable', 'For simulation'], ['Enter / copy', 'Transaction'], ['Calculate', 'Tax lines'], ['Review', 'Rules fired'], ['Fix', 'Retry']],
  example: `<p>Vision US copies a Receivables invoice where tax was missing, sees no jurisdiction matched the ship-to, adds the jurisdiction and retests.</p>`,
  gotchas: `<ul><li>Not copied: referencing, applied or adjusted documents, tax-only lines, canceled lines${c('simsub')}.</li></ul>`,
  reports: `<p>Simulator line and rule details.</p>`,
  security: `<p>Tax setup access.</p>`,
  takeaways: `<ul><li>Simulate before enabling for transactions.</li><li>Copy real transactions to debug.</li></ul>`,
}));
})();
