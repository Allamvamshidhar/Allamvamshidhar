// Revenue Management section 1C (rm-1c-1 … rm-1c-3).
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const U = t => S('fafrm', t);
const SRC = {
  sdt: U('Source Document Types'),
  so: U('System Options'),
  inv: U('Invalid Line Handling Options'),
  invp: U('How Invalid Source Document Lines are Processed'),
  item: U('Item Relationships'),
  prof: U('Configure Revenue Management Profile Options'),
  wo: U('Revenue Write-Off Account'),
  cls: U('Classify Contract Revisions'),
  immh: U('How Revenue Is Allocated Due to Immaterial Changes'),
  pds: U('Pricing Dimension Structures and Value Sets'),
  pd: U('Pricing Dimensions'),
  band: U('Pricing Dimension Bands'),
  eff: U('Create Standalone Selling Price Effective Periods'),
  sspp: U('Standalone Selling Price Profiles'),
  ig: U('Item Groups'),
  excl: U('Standalone Sales Pool Exclusion Rules'),
  cir: U('Contract Identification Rules'),
  plan: U('Performance Satisfaction Plans'),
  poir: U('Performance Obligation Identification Rules'),
  pot: U('Performance Obligation Templates'),
  ipot: U('Implied Performance Obligation Templates'),
  aser: U('Additional Satisfaction Event Rules'),
  frz: U('Update the Freeze Date for Revenue Accounting Contracts'),
};
const L = (h, t) => `<a href="#t--${h}">${t}</a>`;

FFA.topics['rm-1c-1'] = T(['sdt', 'so', 'inv', 'invp', 'item', 'prof', 'wo', 'cls', 'immh'], c => ({
  learn: `<ul><li>What a source document type controls.</li><li>The five groups of system options.</li><li>Reject line versus Reject contract.</li><li>The two performance profile options.</li></ul>`,
  usecases: `<ul><li>Vision US starts bringing orders from a non-Oracle order system.</li><li>A volume spike makes Identify Customer Contracts slow.</li></ul>`,
  concept: `<p>A <b>source document type</b> names where documents come from (sales orders, service contracts, invoices). It assigns the satisfaction measurement model, the satisfaction plan when the model is Period, and defaults for revision intent and other attributes${c('sdt')}. Oracle and EBS types are predefined; you can add your own${c('sdt')}.</p>
    <p>System options on Manage System Options for Revenue Management cover processing, currency conversion, reference currency for SSPs, integration, and revenue accounting and thresholds${c('so')}.</p>`,
  process: `<ol><li>Review predefined source document types; add one for each other source${c('sdt')}.</li>
    <li>Third-party sources: set up item relationships in Product Information Management; the Spoke System value must match the Source System code on the import template${c('item')}.</li>
    <li>Set system options: Invalid Line Handling, Conversion Rate Type, Disable Override from Source${c('so')}, and the Revenue Write-Off account${c('wo')}.</li>
    <li>Tune Number of Processes and Processing Unit Size to your line volume${c('prof')}.</li></ol>`,
  config: `<table><tr><th>Setting</th><th>Detail</th></tr>
    <tr><td>Invalid Line Handling</td><td>Reject line: build the contract from valid lines only. Reject contract: wait until all lines are valid. Blank means Reject line${c('inv')}</td></tr>
    <tr><td>Disable Override from Source</td><td>Ignore conversion data on the lines and use the system option rate type${c('so')}</td></tr>
    <tr><td>Number of Processes</td><td>Child processes per run; default 8${c('prof')}</td></tr>
    <tr><td>Processing Unit Size</td><td>Lines per batch; default 1000${c('prof')}</td></tr>
    <tr><td>Recommended up to 200,000 lines</td><td>10 processes, unit size 100${c('prof')}</td></tr>
    <tr><td>Immaterial Change Type default</td><td>On the source document type${c('immh')}</td></tr>
    <tr><td>Default revision intent</td><td>On the source document type${c('cls')}</td></tr></table>`,
  accounting: `<p>Contract accounts and thresholds sit in the revenue accounting part of system options${c('so')}; entries are in ${L('rm--rm-1b-1', 'contract accounting')}.</p>`,
  flow: [['Source type', 'Model, plan, defaults'], ['Item relationships', 'Third-party only'], ['System options', 'Lines, currency, accounts'], ['Profile options', 'Performance']],
  example: `<p>Vision US (illustrative): all lines of an order must stay in one contract, so Invalid Line Handling is set to Reject contract. One bad line holds the whole order until it is fixed.</p>`,
  gotchas: `<ul><li>Reject contract: valid lines show a related line error until the invalid ones are fixed${c('invp')}.</li>
    <li>Reject line: a corrected line becomes a new contract if the existing one is frozen${c('invp')}.</li>
    <li>A change to Invalid Line Handling applies from the save onward${c('inv')}.</li></ul>`,
  reports: `<p>Not described for these topics.</p>`,
  security: `<p>Not described for these topics.</p>`,
  takeaways: `<ul><li>Source type sets model and plan defaults.</li><li>Choose Reject contract only when lines must stay together.</li><li>Scale processes with volume.</li></ul>`,
}));

FFA.topics['rm-1c-2'] = T(['pds', 'pd', 'band', 'eff', 'sspp', 'ig', 'excl'], c => ({
  learn: `<ul><li>Pricing dimensions, structures and combinations.</li><li>Quantity, amount and set bands.</li><li>Effective periods, SSP profiles, item groups and exclusion rules.</li></ul>`,
  usecases: `<ul><li>Vision US prices differently for government and commercial customers and by deal size.</li><li>Clearance sales of old models would drag observed SSPs down.</li></ul>`,
  concept: `<p>Pricing dimensions split sales into similar groups, such as region, customer type or deal size${c('pds')}. They are segments of a pricing dimension key flexfield structure, up to 30 segments, assigned to an SSP profile${c('pd')}. Each combination of values gets its own SSP; three segments of five values allow up to 125 SSPs${c('pd')}.</p>
    <p>An <b>SSP profile</b> gathers pricing attributes for similar products: SSP representation, pricing dimension assignment, defaults for observed SSP calculation, range policy and assigned items${c('sspp')}.</p>`,
  process: `<ol><li>Analyse pricing policy and define pricing dimension structures and value sets${c('pds')}.</li>
    <li>Define bands for range-type dimensions${c('band')}.</li>
    <li>Create SSP effective periods in Setup and Maintenance, Manage Standalone Selling Price Effective Periods, before contracts and SSPs${c('eff')}.</li>
    <li>Create SSP profiles and assign items, item groups, memo lines or templates; click Create SSP for the upload spreadsheet${c('sspp')}.</li>
    <li>Add exclusion rules for sales that shouldn't count toward observed SSPs${c('excl')}.</li></ol>`,
  config: `<table><tr><th>Item</th><th>Detail</th></tr>
    <tr><td>Quantity band</td><td>Price depends on quantity sold${c('band')}</td></tr>
    <tr><td>Amount band</td><td>Price depends on total value sold${c('band')}</td></tr>
    <tr><td>Set band</td><td>Assigns a set name, such as region from bill-to country${c('band')}</td></tr>
    <tr><td>SSP Tolerance Usage</td><td>Median, High or Low${c('sspp')}</td></tr>
    <tr><td>Minimum standalone sales</td><td>Below it, the observed SSP is Suggested Invalid${c('sspp')}</td></tr>
    <tr><td>Item group</td><td>Items sharing a pricing policy, usually a percentage SSP${c('ig')}</td></tr></table>`,
  accounting: `<p>No direct accounting; SSPs drive allocation (${L('rm--rm-1a-2', 'SSP')}).</p>`,
  flow: [['Pricing policy', 'Analyse'], ['Dimensions + bands', 'Structure'], ['Effective periods', 'Dates'], ['SSP profile', 'Items + SSPs']],
  example: `<p>Oracle's example: North America, Government, 1,000,000–4,999,999 USD gets a 17% SSP discount; the same band for Commercial also gets 17%, and 10,000,000 USD or more gets 32%${c('pds')}.</p>`,
  gotchas: `<ul><li>Bands must not have gaps: 0–100 then 101–1000 leaves 100.1 with no band. Use 0–100 then 100–1000; 100 falls in the lower band${c('band')}.</li>
    <li>The contract date picks the SSP effective period${c('eff')}.</li>
    <li>If a segment has no value for a line, its default is used if defined${c('pd')}.</li>
    <li>An observed SSP set to Don't Establish Price releases its sales back to the pool${c('sspp')}.</li></ul>`,
  reports: `<p>Standalone Selling Price Report; see ${L('rm--rm-1d-2', 'reports')}.</p>`,
  security: `<p>Not described for these topics.</p>`,
  takeaways: `<ul><li>Dimensions mirror pricing policy.</li><li>No gaps in bands.</li><li>Effective periods come first.</li></ul>`,
}));

FFA.topics['rm-1c-3'] = T(['cir', 'poir', 'plan', 'pot', 'ipot', 'aser', 'frz'], c => ({
  learn: `<ul><li>Contract and performance obligation identification rules.</li><li>Four satisfaction plan types.</li><li>Performance obligation templates, implied templates and additional satisfaction event rules.</li></ul>`,
  usecases: `<ul><li>Vision US wants orders from one customer within 30 days treated as one contract.</li><li>A promotion adds a free accessory that isn't on the order.</li></ul>`,
  concept: `<p><b>Contract identification rules</b> say which source document types they process and how lines group into accounting contracts, for example by customer, time frame or PO number${c('cir')}. <b>Performance obligation identification rules</b> group lines into obligations within a contract and set the satisfaction method and allocation exemption${c('poir')}.</p>`,
  process: `<ol><li>Review the predefined rules; create your own if needed. Rules run in priority order${c('cir')}${c('poir')}.</li>
    <li>Create satisfaction plans for Period-model obligations${c('plan')}.</li>
    <li>Create performance obligation templates for packages sold together${c('pot')}, and implied templates for obligations not on any source line${c('ipot')}.</li>
    <li>Define additional satisfaction event rules on Create Additional Satisfaction Event Rule${c('aser')}.</li></ol>`,
  config: `<table><tr><th>Rule or plan</th><th>Predefined options</th></tr>
    <tr><td>Contract identification</td><td>By party within a 30-day time frame · by source document · by source document line${c('cir')}</td></tr>
    <tr><td>Obligation identification</td><td>By item · by item classification · by source document line${c('poir')}</td></tr>
    <tr><td>Satisfaction plans</td><td>Daily revenue rate, all periods · Daily revenue rate, partial periods · Fixed schedule · Variable schedule${c('plan')}</td></tr>
    <tr><td>Additional event rule</td><td>Event type; basis date (contract date, first fulfillment date, fully satisfied date); days after; priority${c('aser')}</td></tr></table>`,
  accounting: `<p>A template can mark its obligation exempt from allocation, so it is left out of the transaction price allocation${c('pot')}.</p>`,
  flow: [['Contract rule', 'Group lines'], ['Obligation rule', 'Group within'], ['Templates', 'Packages + implied'], ['Plans + events', 'Timing']],
  example: `<p>Vision US (illustrative): Vision US uses the predefined source document rule, so all lines of one sales order form one accounting contract, while a second order from the same customer becomes another.</p>`,
  gotchas: `<ul><li>Predefined identification rules can't be deactivated${c('cir')}.</li>
    <li>For your own attributes, use extensible attributes 41 to 60 to stay compatible with Oracle sources${c('cir')}${c('poir')}.</li>
    <li>Templates: lower priority number is evaluated first; none are predefined${c('pot')}.</li>
    <li>Fixed schedule takes the duration from the plan; the daily and variable plans need start and end dates on the data${c('plan')}.</li>
    <li>Immaterial changes don't apply to Fixed or Variable plans${c('plan')}.</li>
    <li>The contract identification rule's freeze period sets the freeze date${c('frz')}.</li></ul>`,
  reports: `<p>Not described for these topics.</p>`,
  security: `<p>Not described for these topics.</p>`,
  takeaways: `<ul><li>Rules run by priority.</li><li>Templates for packages; implied templates for unwritten promises.</li><li>Plan type sets the revenue pattern.</li></ul>`,
}));
})();
