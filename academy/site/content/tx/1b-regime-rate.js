// Tax section 1B: regime to rate (tx-1b-1 … tx-1b-4).
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const I = t => S('faitx', t);
const SRC = {
  reg: I('Tax Regimes'),
  ctl: I('Tax Controls and Defaults'),
  rset: I('Tax Rate Setup'),
  rov: I('Overview of Tax Rates'),
  rec: I('Tax Recovery'),
  crec: I('Considerations for Tax Recovery'),
  min: I('Minimum Tax Configuration'),
  rapid: I('Overview of Define Taxes for Rapid Implementation'),
  opt: I('Tax Configuration Options'),
  incl: I('Inclusive Taxes'),
  rnd: I('Tax Amount Rounding'),
};
const L = (h, t) => `<a href="#t--${h}">${t}</a>`;

FFA.topics['tx-1b-1'] = T(['reg', 'ctl', 'rset', 'opt'], c => ({
  learn: `<ul><li>What a tax regime, tax, tax status and tax jurisdiction each do.</li><li>How defaults flow down from regime to tax.</li></ul>`,
  usecases: `<ul><li>Vision US needs state, county and city sales tax.</li><li>Vision Gulf needs one country-wide VAT.</li></ul>`,
  concept: `<table><tr><th>Component</th><th>What it is</th></tr>
    <tr><td>Tax regime</td><td>Groups similar taxes, sets the geography they apply in, passes defaults to its taxes, and gives one registration for all its taxes${c('reg')}</td></tr>
    <tr><td>Tax</td><td>One tax in a regime, with its own statuses, rates and rules. Defaults come from the regime and can be changed at tax level${c('ctl')}</td></tr>
    <tr><td>Tax status</td><td>The taxable nature of a product for a tax; groups similar rates. Each tax needs at least one status and one default status${c('rset')}</td></tr>
    <tr><td>Tax jurisdiction</td><td>The tax in a specific geographical area (country, state, county, city or tax zone), using the Trading Community Model geography${c('rset')}</td></tr></table>`,
  process: `<ol><li>Make sure first parties, geographies and zones, and ledgers exist (see ${L('tx--tx-1b-3', '1B.3')}).</li>
    <li>Create the tax regime: per country per tax type, per state or province, or for a tax zone across countries${c('reg')}.</li>
    <li>Associate the regime with every first-party legal entity and business unit subject to it${c('reg')}.</li>
    <li>Create taxes; review the controls and defaults inherited from the regime, such as tax currency, minimal accountable unit, precision and conversion rate type${c('ctl')}.</li>
    <li>Create statuses (at least one default) and jurisdictions where rates vary by area${c('rset')}.</li>
    <li>Enable the tax for simulation to test it, and for transactions when it is ready${c('ctl')}.</li></ol>`,
  config: `<table><tr><th>Field (tax)</th><th>Meaning</th></tr>
    <tr><td>Enable tax for simulation</td><td>Tax is available in the Tax Simulator${c('ctl')}</td></tr>
    <tr><td>Enable tax for transactions</td><td>Tax is used on real transactions${c('ctl')}</td></tr>
    <tr><td>Tax Currency</td><td>Default from the regime${c('ctl')}</td></tr>
    <tr><td>Minimal Accountable Unit</td><td>Smallest unit, for example 0.05 GBP${c('ctl')}</td></tr>
    <tr><td>Tax Precision</td><td>Decimal places for rounding${c('ctl')}</td></tr></table>`,
  flow: [['Regime', 'Country / zone'], ['Tax', 'Defaults from regime'], ['Status', 'At least one default'], ['Jurisdiction', 'Where rates vary'], ['Rate', 'See 1B.2']],
  example: `<p>Oracle's example: US Sales and Use Tax applies by jurisdictions defined for state, county and city geographies${c('rset')}. Vision US follows that pattern; Vision Gulf (illustrative) needs one regime, one tax, one standard status.</p>`,
  gotchas: `<ul><li>You must create the regime before its taxes${c('reg')}.</li>
    <li>A regime not associated with a first party is never considered for its transactions${c('reg')}.</li></ul>`,
  reports: `<p>Review setup in the Tax Simulator before enabling for transactions.</p>`,
  security: `<p>As the global configuration owner, the Create Tax Regime privilege lets you update all tax configuration data${c('opt')}.</p>`,
  takeaways: `<ul><li>Regime → tax → status → rate; jurisdictions for area-based rates.</li><li>Defaults flow down from the regime.</li></ul>`,
}));

FFA.topics['tx-1b-2'] = T(['rset', 'rov', 'rec', 'crec'], c => ({
  learn: `<ul><li>Default rates, jurisdiction rates and rate periods.</li><li>How recovery rates split purchase tax.</li><li>Which accounts recoverable and nonrecoverable tax go to.</li></ul>`,
  usecases: `<ul><li>A rate increase on a fixed date.</li><li>A company that sells both taxable and exempt supplies and can only partly recover purchase tax.</li></ul>`,
  concept: `<p>Each tax status needs at least one tax rate; extra rates can be set per jurisdiction${c('rset')}. Rates can be percentages or quantity based (an amount per unit)${c('rset')}. Rate determination uses the default rate, an effective rate period, jurisdiction rates and tax rules; then exceptions or exemptions can modify it${c('rov')}.</p>
    <p><b>Recovery</b> is full or partial recovery of purchase tax to offset tax collected on sales; the authority sets the recovery rate${c('rec')}.</p>`,
  process: `<ol><li>Manage Tax Rates and Tax Recovery Rates: create the default rate for each status${c('rov')}.</li>
    <li>Add jurisdiction rates only where they differ from the default${c('rset')}.</li>
    <li>For a rate change, end-date the rate period and add a new one${c('rov')}; periods on a rate can't overlap${c('rset')}.</li>
    <li>Create recovery rates; add Determine Recovery Rate rules only where recovery depends on factors such as intended use, party classification or location${c('crec')}.</li>
    <li>Set accounts: a recovery account on the recovery rate for separate tracking, otherwise the tax rate's liability/recovery account${c('crec')}.</li></ol>`,
  accounting: `<p>Recoverable tax uses the recovery rate's account, or the tax rate's account if that is blank. Nonrecoverable tax goes to the tax rate's expense account, or the item's charge account if none is set${c('crec')}.</p>`,
  flow: [['Status', 'Default rate'], ['Jurisdiction', 'Exception rates'], ['Periods', 'No overlap'], ['Recovery', 'Default or rules'], ['Accounts', 'Recovery / expense']],
  example: `<p>Oracle's Canada example: HST is 13% in most participating provinces, with exceptions of 12% and 15%. Define one 13% rate with no jurisdiction and two jurisdiction rates for the exceptions${c('rset')}.</p>`,
  gotchas: `<ul><li>Rate codes must be unique per configuration owner and jurisdiction${c('rset')}.</li>
    <li>No recovery rule applies → the default recovery rate is used${c('crec')}.</li></ul>`,
  reports: `<p>Recovery details show on invoice distributions${c('rec')}.</p>`,
  security: `<p>Tax setup access.</p>`,
  takeaways: `<ul><li>Default rate plus exceptions keeps setup small.</li><li>End-date and add rate periods for changes.</li><li>Recoverable vs nonrecoverable accounts differ.</li></ul>`,
}));

FFA.topics['tx-1b-3'] = T(['min', 'rapid', 'reg'], c => ({
  learn: `<ul><li>The minimum setup to calculate tax.</li><li>The rapid implementation task list and spreadsheets.</li></ul>`,
  usecases: `<ul><li>Getting Vision Gulf's single VAT working quickly.</li></ul>`,
  concept: `<p>Minimum tax configuration is two steps: define the tax regime (with its subscription by the legal entity or business unit), then define the taxes (basics, controls and defaults, rule defaults and tax accounts)${c('min')}.</p>`,
  process: `<ol><li>Prerequisites: first parties (legal entities, business units), tax geographies and zones, ledgers and accounts${c('min')}.</li>
    <li>Party tax profiles are created automatically for legal entities and business units${c('min')}.</li>
    <li>Use Define Taxes for Rapid Implementation: rapid setup spreadsheets create regimes, taxes, rates and thresholds${c('rapid')}.</li>
    <li>Use the standard Define Tax Configuration task lists for maintenance the spreadsheets don't support${c('rapid')}.</li></ol>`,
  config: `<table><tr><th>Task</th><th>Required to enable taxes</th></tr>
    <tr><td>Manage Tax Regimes</td><td>Yes${c('rapid')}</td></tr>
    <tr><td>Manage Taxes</td><td>Yes${c('rapid')}</td></tr>
    <tr><td>Run Jurisdiction and Rates Upload Program (US content provider)</td><td>No${c('rapid')}</td></tr></table>`,
  flow: [['Prerequisites', 'Parties, geography, ledger'], ['Regime', 'Subscribe'], ['Taxes', 'Defaults + accounts'], ['Rates', 'Spreadsheet'], ['Enable', 'Simulate, then transact']],
  example: `<p>Vision Gulf (illustrative) uploads one regime, one tax and one 5% rate through the rapid spreadsheets, then tests in the Tax Simulator.</p>`,
  gotchas: `<ul><li>Missing geography or zones blocks jurisdictions and place of supply.</li></ul>`,
  reports: `<p>Tax Simulator.</p>`,
  security: `<p>Tax setup access.</p>`,
  takeaways: `<ul><li>Regime + taxes = minimum.</li><li>Rapid spreadsheets for the bulk, standard tasks for the rest.</li></ul>`,
}));

FFA.topics['tx-1b-4'] = T(['opt', 'ctl', 'rnd', 'incl'], c => ({
  learn: `<ul><li>Configuration owners and content subscriptions.</li><li>How rounding is set.</li><li>Inclusive tax handling.</li></ul>`,
  usecases: `<ul><li>Sharing one setup across Vision US business units.</li><li>Prices quoted including tax.</li></ul>`,
  concept: `<p><b>Configuration owner</b>: the business unit, legal entity or global configuration owner that owns the setup. A parent first-party organization can own setup that other first parties share${c('opt')}. <b>Subscriptions</b> decide which owner's setup a first party uses${c('opt')}.</p>
    <p><b>Rounding</b> uses tax precision, minimum accountable unit, rounding level (Header or Line) and rounding rule (Up, Down, Nearest)${c('rnd')}.</p>
    <p><b>Inclusive taxes</b> are set manually on tax lines or automatically from the tax, rate and tax profiles: standard noninclusive, standard inclusive or special inclusive handling${c('incl')}.</p>`,
  process: `<ol><li>Set configuration options on the regime or the legal entity tax profile${c('opt')}.</li>
    <li>Set precision and minimum accountable unit on the tax${c('ctl')}${c('rnd')}.</li>
    <li>Rounding rule and level come from configuration owner tax options, event class options, party tax profiles, then the tax${c('rnd')}.</li>
    <li>For inclusive pricing, set the option on the tax, rate or party profiles${c('incl')}.</li></ol>`,
  flow: [['Owner', 'BU / LE / global'], ['Subscription', 'Whose setup'], ['Rounding', 'Precision, unit, rule'], ['Inclusive', 'Manual or automatic']],
  example: `<p>Vision US (illustrative) keeps one global configuration so all its business units share it, rounds Nearest at Line level, and uses standard noninclusive handling.</p>`,
  gotchas: `<ul><li>With a third-party tax provider, your rounding must be at least as detailed as the provider's${c('rnd')}.</li>
    <li>Manual inclusive changes need tax line edit privileges and setup that allows it${c('incl')}.</li></ul>`,
  reports: `<p>Tax Simulator shows rounding level per line.</p>`,
  security: `<p>Create Tax Regime privilege for the global configuration owner${c('opt')}.</p>`,
  takeaways: `<ul><li>Owner + subscription decide which setup applies.</li><li>Rounding: precision, unit, level, rule.</li></ul>`,
}));
})();
