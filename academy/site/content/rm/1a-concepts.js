// Revenue Management section 1A (rm-1a-1 … rm-1a-4).
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const U = t => S('fafrm', t);
const SRC = {
  ov: U('Overview of Revenue Management'),
  std: U('IFRS 15 and ASC 606 Revenue Standards'),
  five: U('Five Key Steps to Revenue Recognition'),
  imp: U('How Revenue Basis Import Data Is Processed'),
  frz: U('Update the Freeze Date for Revenue Accounting Contracts'),
  ssp: U('Overview of Standalone Selling Prices'),
  ossp: U('Overview of Observed Standalone Selling Prices'),
  calc: U('How Observed Standalone Selling Prices Are Calculated'),
  resw: U('When the Residual Approach is Used to Estimate the Standalone Selling Price'),
  resh: U('How the Standalone Selling Price Is Estimated Using the Residual Approach'),
  rng: U('Standalone Selling Price Ranges'),
  pol: U('Standalone Selling Price Policy for Ranges'),
  rec: U('How Revenue Recognition Is Processed'),
  ver: U('Can Revenue Management receive different versions of sublines or satisfaction events?'),
  ase: U('Revenue Recognition for Additional Satisfaction Events'),
  impl: U("What's an implied performance obligation?"),
  imm: U('Immaterial Contract Changes'),
  immh: U('How Revenue Is Allocated Due to Immaterial Changes'),
  immg: U('Guidelines for Performing Immaterial Changes'),
  pros: U('Prospective Accounting for Immaterial Price Changes'),
  cls: U('Classify Contract Revisions'),
  desc: U('Update Descriptive Attributes without Invoking Contract Modifications'),
  disc: U('Discard Customer Contracts'),
};
const L = (h, t) => `<a href="#t--${h}">${t}</a>`;

FFA.topics['rm-1a-1'] = T(['ov', 'std', 'five', 'imp', 'frz'], c => ({
  learn: `<ul><li>The five ASC 606 / IFRS 15 steps and where Revenue Management does each one.</li><li>What data comes in: contract, billing and satisfaction.</li><li>The basic run order: import, validate, identify, allocate, recognize.</li></ul>`,
  usecases: `<ul><li>Vision US Inc sells hardware with a year of support in one order and must spread revenue by obligation, not by invoice.</li><li>An auditor asks how the company meets ASC 606 for bundled sales.</li></ul>`,
  concept: `<p>The standard's core principle: recognize revenue to show the transfer of goods or services, at the amount the business expects to be entitled to${c('std')}. Revenue Management stores imported sales data centrally and groups it into customer contracts and performance obligations using rules you define${c('ov')}.</p>
    <p>The five steps are: identify the contract, identify the performance obligations, determine the transaction price, allocate it, and recognize revenue when each obligation is satisfied${c('five')}. An obligation is distinct if the customer can benefit from it on its own or with readily available resources, and the promise is separately identifiable${c('five')}.</p>
    <p>Three kinds of data flow in: contract data (such as sales order lines), billing data (such as invoices) and satisfaction data (such as shipments or milestones)${c('ov')}.</p>`,
  process: `<ol><li>Bring in source data from an integrated Oracle application or the Revenue Basis Data Import template${c('ov')}${c('imp')}.</li>
    <li>Run <b>Validate Customer Contract Source Data</b> and correct errors in the Correct Contract Document Errors spreadsheet${c('imp')}.</li>
    <li>Run <b>Identify Customer Contracts</b> to create or revise contracts and performance obligations${c('imp')}.</li>
    <li>When the contract is frozen, the transaction price is set and allocated across obligations by relative standalone selling price${c('frz')}${c('ov')}.</li>
    <li>Revenue is recognized as each obligation is satisfied, at a point in time or over time${c('ov')}; see ${L('rm--rm-1a-3', 'recognition')}.</li></ol>`,
  config: `<table><tr><th>Step</th><th>Where it happens</th></tr>
    <tr><td>1 Identify contract</td><td>User-defined rules group data into contracts${c('ov')}; see ${L('rm--rm-1c-3', 'contract identification rules')}</td></tr>
    <tr><td>2 Identify obligations</td><td>User-defined rules group data into obligations${c('ov')}</td></tr>
    <tr><td>3 Transaction price</td><td>Determined per accounting contract${c('ov')}</td></tr>
    <tr><td>4 Allocate</td><td>Relative share of standalone selling prices${c('ov')}; see ${L('rm--rm-1a-2', 'SSP')}</td></tr>
    <tr><td>5 Recognize</td><td>Satisfaction events or satisfaction plans${c('ov')}</td></tr></table>`,
  accounting: `<p>Revenue Management uses Subledger Accounting; business events (initial performance, billing, satisfaction, revisions and returns) trigger accounting events${c('ov')}. The entries are in ${L('rm--rm-1b-1', 'contract accounts')}.</p>`,
  flow: [['Source data', 'Order, invoice, import'], ['Validate', 'Fix errors'], ['Identify', 'Contracts + obligations'], ['Freeze', 'Price final'], ['Allocate', 'By SSP'], ['Recognize', 'On satisfaction']],
  example: `<p>Vision US (illustrative): an order has a server and a year of support. Revenue Management makes one contract with two obligations. The server's share is recognized at shipment; support's share is spread over twelve months.</p>`,
  gotchas: `<ul><li>A contract waits for its freeze date before the transaction price is determined; you can freeze up to 1,000 contracts at once from Manage Customer Contracts${c('frz')}.</li>
    <li>The accounting contract isn't the same as a legal contract; several may be combined into one${c('five')}.</li>
    <li>Variable consideration is included only to the extent a significant reversal is not probable${c('five')}.</li></ul>`,
  reports: `<p>See ${L('rm--rm-1d-2', 'reports')}.</p>`,
  security: `<p>Not described for these topics.</p>`,
  takeaways: `<ul><li>Five steps, one central repository.</li><li>Validate, then Identify Customer Contracts.</li><li>No freeze, no allocation.</li></ul>`,
}));

FFA.topics['rm-1a-2'] = T(['ssp', 'ossp', 'calc', 'resw', 'resh', 'rng', 'pol'], c => ({
  learn: `<ul><li>What a standalone selling price (SSP) is and why allocation needs it.</li><li>Four ways to supply SSPs.</li><li>Observed SSPs, the residual approach, and SSP ranges.</li></ul>`,
  usecases: `<ul><li>Vision US gives a bundle discount and must spread it across the server and support.</li><li>A new product has no sales history and no SSP.</li></ul>`,
  concept: `<p>The SSP is the price you would get selling the item on its own. It is the basis for allocating the transaction price, not a valuation of the deal${c('ssp')}. A discount exists when the sum of SSPs exceeds what the customer pays; it is spread proportionately unless evidence ties it to only some obligations${c('ssp')}. Without SSPs Revenue Management can't allocate${c('ssp')}.</p>
    <p>SSP representation types: Percentage of Base Unit Price, Discount Percentage of Unit List Price, Gross Margin and Unit Price${c('ssp')}.</p>`,
  process: `<ol><li>Supply SSPs one of four ways: upload them with the Create Standalone Selling Prices spreadsheet from the SSP profile; send them on the line as Unit SSP in the Revenue Basis Data Import template; run <b>Calculate Observed Standalone Selling Prices</b>; or use the residual approach${c('ssp')}.</li>
    <li>For observed SSPs, review results on the Overview page: Pending Establishment (Establish, or move to Pending Research) and Pending Research (exclude lines, then recalculate)${c('calc')}.</li>
    <li>At allocation the application uses the SSP imported on the line; otherwise it looks up the repository by representation type, pricing dimension combination, currency, effective period and unit of measure; otherwise it reports the SSP as missing${c('ssp')}.</li></ol>`,
  config: `<table><tr><th>Option</th><th>What it does</th></tr>
    <tr><td>Observed SSP status</td><td>Suggested Valid or Suggested Invalid against the SSP profile's criteria${c('calc')}</td></tr>
    <tr><td>Residual approach</td><td>Set Use Residual Approach = Y on the line, or tick it on the performance obligation template${c('resw')}</td></tr>
    <tr><td>SSP range</td><td>Upload low and high points, or a midpoint plus tolerance %${c('rng')}</td></tr>
    <tr><td>Range policy</td><td>For Below low point, In range and Above high point choose SSP Low Point, SSP Midpoint, SSP High Point, Selling Price or Sales Point${c('pol')}</td></tr>
    <tr><td>Reference currency</td><td>Define SSPs in one currency; converted to the line currency when assigned${c('ssp')}</td></tr></table>`,
  accounting: `<p>The allocated amount, not the invoice amount, becomes each obligation's revenue; the difference is tracked through the allocation discount account. See ${L('rm--rm-1b-1', 'entries')}.</p>`,
  flow: [['SSP source', 'Upload, line, observed, residual'], ['Lookup', 'Line first, then repository'], ['Range test', 'Below, in, above'], ['Allocate', 'Relative SSP']],
  example: `<p>Vision US (illustrative): server SSP 600, support SSP 400, total 1,000. The customer pays 900. Allocation: server 900 × 600/1,000 = 540; support 900 × 400/1,000 = 360. The 100 discount is shared 60/40.</p>`,
  gotchas: `<ul><li>A list price or contract price may be, but isn't presumed to be, the SSP${c('ssp')}.</li>
    <li>The residual approach is allowed only when prices are highly variable or not yet established${c('ssp')}.</li>
    <li>A negative computed residual SSP shows in the Computed Residual SSP column, and the extended SSP is set to zero${c('resh')}.</li>
    <li>With Use Residual Approach on a line, the unit SSP sent on that line is ignored${c('resw')}.</li>
    <li>Any revenue contract with only one performance obligation counts as a standalone sale${c('calc')}.</li>
    <li>From the Subscription Management integration, Unit SSP is filled with the unit list price${c('ssp')}.</li></ul>`,
  reports: `<p>The Standalone Selling Price Report; see ${L('rm--rm-1d-2', 'reports')}.</p>`,
  security: `<p>Not described for these topics.</p>`,
  takeaways: `<ul><li>No SSP, no allocation.</li><li>Line SSP beats repository SSP.</li><li>Residual only for variable or new prices.</li></ul>`,
}));

FFA.topics['rm-1a-3'] = T(['rec', 'ver', 'ase', 'impl'], c => ({
  learn: `<ul><li>Point in time versus over time.</li><li>Require Complete versus Allow Partial.</li><li>The three satisfaction measurement models and additional satisfaction events.</li></ul>`,
  usecases: `<ul><li>Vision US must not recognize installation revenue until the customer accepts the work.</li><li>A 12-month support line should recognize monthly.</li></ul>`,
  concept: `<p>Each obligation is satisfied at a point in time (all revenue when fully satisfied) or over time (as each portion is satisfied)${c('rec')}. Two attributes decide timing: the satisfaction method and the satisfaction measurement model${c('rec')}.</p>
    <p>Implied performance obligations are promises from business practice or published policy, such as warranties with a licence; they are part of the contract even if not written in it${c('impl')}.</p>`,
  process: `<ol><li>Quantity and Percentage models: the source application sends satisfaction events, for example quantities shipped${c('rec')}.</li>
    <li>Period model: the source sends the satisfaction plan and plan dates; <b>Recognize Revenue</b> creates events for every period in advance${c('rec')}. Missing plan or dates must be entered on Manage Customer Contracts${c('rec')}.</li>
    <li>If additional satisfaction event rules apply, import their fulfilment on the VRM_SOURCE_DOC_ADDL_SUBLINES tab and validate${c('ase')}.</li>
    <li>For implied obligations: create events manually for Quantity or Percentage; Period ones get events automatically at each period end${c('rec')}.</li></ol>`,
  config: `<table><tr><th>Setting</th><th>Values</th></tr>
    <tr><td>Satisfaction method</td><td>Require Complete (all promised details satisfied) · Allow Partial (incrementally)${c('rec')}</td></tr>
    <tr><td>Measurement model</td><td>Measure Quantity Satisfied · Measure Percentage Satisfied · Measure Period Satisfied${c('rec')}</td></tr>
    <tr><td>Additional satisfaction event</td><td>Customer acceptance, proof of delivery, payment${c('ase')}</td></tr>
    <tr><td>Additional event status</td><td>Fully satisfied, Extent satisfied, Not started${c('ase')}</td></tr></table>`,
  accounting: `<p>A satisfaction event moves the amount from contract liability to contract revenue; see ${L('rm--rm-1b-1', 'entries')}.</p>`,
  flow: [['Obligation', 'Method + model'], ['Events', 'Source or plan'], ['Extra conditions', 'Acceptance etc.'], ['Recognize', 'Full or partial']],
  example: `<p>Vision US (illustrative): installation is Require Complete with a Customer Acceptance rule. Installation finishes in March but acceptance arrives in April, so revenue is recognized in April.</p>`,
  gotchas: `<ul><li>Revenue isn't recognized until all assigned additional satisfaction events are fulfilled${c('ase')}.</li>
    <li>A contract modification or return re-evaluates additional event rules for all revenue lines${c('ase')}.</li>
    <li>Revenue Management doesn't accept new versions of sublines; send extra positive or negative events instead. Sublines apply only to the Quantity model${c('ver')}.</li></ul>`,
  reports: `<p>The Open Performance Obligation Report; see ${L('rm--rm-1d-2', 'reports')}.</p>`,
  security: `<p>Not described for these topics.</p>`,
  takeaways: `<ul><li>Method decides whole or partial.</li><li>Model decides how progress is measured.</li><li>Additional events can hold revenue back.</li></ul>`,
}));

FFA.topics['rm-1a-4'] = T(['imm', 'immh', 'immg', 'pros', 'cls', 'desc', 'disc'], c => ({
  learn: `<ul><li>Immaterial changes and prospective accounting.</li><li>Revision intent: estimate correction versus contract modification.</li><li>Discarding contracts to reprocess them.</li></ul>`,
  usecases: `<ul><li>A Vision US customer ends support early.</li><li>The implementation team changed identification rules during transition and needs to rebuild contracts.</li></ul>`,
  concept: `<p>Immaterial changes are small modifications or estimate corrections: terminating a line, adding a line, or both${c('imm')}. Remaining unrecognized revenue is reallocated across open and new obligations prospectively; past revenue stays${c('imm')}.</p>
    <p>ASC 606 and IFRS 15 disclosures need revisions classified as Variable Consideration Estimation Correction or Contract Modification${c('cls')}.</p>`,
  process: `<ol><li>Import the revision through the Revenue Basis Data Import template with Termination Date, Immaterial Change Type = Immaterial and Contract Revision Date${c('immh')}.</li>
    <li>Review results in Edit Customer Contract, Immaterial Revision Details subtab${c('immh')}.</li>
    <li>Set the revision intent from the source, by default per source document type, or manually on Manage Customer Contracts${c('cls')}.</li>
    <li>To rebuild: run <b>Discard Customer Contracts</b>, change the setup, then run Identify Customer Contracts again${c('disc')}.</li></ol>`,
  config: `<table><tr><th>Item</th><th>Rule</th></tr>
    <tr><td>Immaterial default</td><td>Set Immaterial Change Type to Immaterial on the source document type; override on import${c('immh')}</td></tr>
    <tr><td>Prospective treatment</td><td>Period model with Daily Rate Partial Periods plan${c('imm')}${c('immh')}</td></tr>
    <tr><td>Retrospective instead</td><td>Contracts from templates, residual SSP contracts, Quantity or Percent models${c('immh')}</td></tr>
    <tr><td>Predefined intent</td><td>Project Billing: Estimate Correction; Receivables and sales orders: Contract Modification${c('cls')}</td></tr></table>`,
  accounting: `<p>Revenue up to the termination date (one day before the revision date) stays; revenue after it is reversed; the rest is reallocated from the revision date${c('imm')}. Existing open obligations use inception-date SSPs; new lines use revision-date SSPs${c('immh')}.</p>`,
  flow: [['Revision', 'Imported'], ['Classify', 'Immaterial? intent?'], ['Reallocate', 'Remaining revenue'], ['Or discard', 'Rebuild']],
  example: `<p>Vision US (illustrative): 12-month support of 1,200 terminated after 6 months as immaterial. The 600 recognized stays; the remaining unrecognized amount is reallocated to open obligations from the revision date.</p>`,
  gotchas: `<ul><li>A mix of material and immaterial revisions processed together makes the whole contract material${c('immg')}.</li>
    <li>Several revisions together use the earliest revision date${c('immg')}.</li>
    <li>Contracts with immaterial changes can't be discarded${c('immg')}.</li>
    <li>Discard sets status Discarded, transaction price zero, and reverses any accounting; discarded contracts are read-only${c('disc')}.</li>
    <li>Changing descriptive attributes (record types U and V) doesn't modify the contract; rules use the new values only if the contract is discarded and reprocessed${c('desc')}.</li>
    <li>Prospective accounting also handles minor unit price changes${c('pros')}.</li></ul>`,
  reports: `<p>See ${L('rm--rm-1d-2', 'reports')}.</p>`,
  security: `<p>You can discard contracts only in ledgers you have access to${c('disc')}.</p>`,
  takeaways: `<ul><li>Immaterial = prospective; past revenue stays.</li><li>Mixed batch = material.</li><li>Discard, fix setup, re-identify.</li></ul>`,
}));
})();
