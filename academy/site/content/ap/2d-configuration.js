// Section 2D: Payables configuration ap-2d-1 to ap-2d-8.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const P = t => S('fappp', t), IP = t => S('faipp', t);
const SRC = {
  cal: IP("What's a Payables calendar?"),
  freq: IP('Considerations for Payables Calendar Period Frequencies'),
  gen: IP('How Periods for Payables Calendars Are Generated'),
  terms: IP('Payment Terms'),
  rds: IP('Payment Terms and Reference Data Sharing'),
  tdays: IP('Example of Creating Payment Terms Based on Days'),
  dset: IP('Distribution Sets'),
  tol: IP('Invoice Tolerances'),
  poqty: IP('Setting Up Tolerance Validation for PO Quantity'),
  hr: IP('Invoice Holds and Releases'),
  route: P('How Routing Invoices with Manually-Releasable Holds Are Processed'),
  tadov: P('Overview of Transaction Account Definition'),
  tadcfg: IP('Configuring Subledger Accounting for TAD'),
  tadact: IP('Activating Transaction Account Definition'),
  aud: IP('Auditing Payables Business Objects'),
  audset: IP('Payables Setup Business Objects'),
  audtx: IP('Payables Transaction Business Objects'),
  lease: IP('Accounting Configuration for Lease Accounting Invoices'),
};

FFA.topics['ap-2d-1'] = T(['cal', 'freq', 'gen'], c => ({
  learn: `<ul><li>What Payables calendars are for.</li><li>Period frequencies and how periods are generated.</li></ul>`,
  concept: `<p>Payables calendars support automatic withholding tax, payment terms, key indicator reporting and recurring invoices. You create them on <b>Manage Payables Calendars</b>, and their periods are separate from GL accounting periods${c('cal')}.</p>`,
  config: `<table><tr><th>Frequency</th><th>Periods per year</th><th>Pattern</th></tr>
      <tr><td>4-4-5 / 4-5-4 / 5-4-4</td><td>12</td><td>Four-week periods with a five-week period in each quarter (third, second or first)${c('freq')}</td></tr>
      <tr><td>Monthly</td><td>12</td><td>Each month${c('freq')}</td></tr>
      <tr><td>Quarterly</td><td>4</td><td>Three months each${c('freq')}</td></tr>
      <tr><td>Weekly</td><td>52</td><td>Seven days each${c('freq')}</td></tr>
      <tr><td>Other</td><td>User-defined</td><td>Periods entered manually${c('freq')}</td></tr></table>
    <p>Generation uses period frequency, periods per year, start date and period name format. Weekly and quarterly names combine frequency, number and year, e.g. Quarter1-15${c('gen')}.</p>`,
  example: `<p>For its monthly rent recurring invoices, Vision US creates a Monthly General Purpose calendar starting 1 January; Vision India creates one starting 1 April to match its fiscal year${c('gen')}.</p>`,
  gotchas: `<ul><li>Choosing Other means you must enter every period yourself${c('gen')}.</li><li>Calendar-based payment terms fail where no period covers the terms date (1C.7).</li></ul>`,
  takeaways: `<ul><li>Payables calendars ≠ accounting calendars.</li><li>Used by withholding, terms, key indicators and recurring invoices.</li></ul>`,
}));

FFA.topics['ap-2d-2'] = T(['terms', 'rds', 'tdays'], c => ({
  learn: `<ul><li>Creating payment terms.</li><li>Sharing them across BUs with reference data sets.</li></ul>`,
  concept: `<p>Payment terms are shared by <b>assignment to multiple sets, no common values allowed</b>. The reference group is <b>Payables Payment Terms</b>, with business unit as the determinant${c('rds')}. A term must be assigned to a set before it can be used${c('rds')}.</p>`,
  process: `<ol><li>Assign each BU a reference data set for Payables Payment Terms${c('rds')}.</li>
    <li>Generate a data role for the set with the template <b>Financials Common Module Template for SetID</b> and give it to the implementor${c('rds')}.</li>
    <li>On <b>Manage Payment Terms</b>, create the term: installment rows with Due Percent, Days and discount fields, and the sets in Set Assignment${c('tdays')}${c('rds')}.</li></ol>`,
  config: `<p>Each term line can have up to three discounts and can be a percentage or fixed amount${c('terms')}.</p>`,
  example: `<p>Oracle's sharing example: Net 45 in a North America set used by the US and Canada BUs; Net 30 in both North America and Europe sets, so France can use it too${c('rds')}. Vision Group could keep one VISION set for group-wide terms and a VISION_IN set for India-only ones.</p>`,
  gotchas: `<ul><li>Assign the <b>Immediate</b> payment term to the BU's set before defining Common Options for Payables and Procurement${c('rds')}.</li>
    <li>A term in the common set is available only to BUs that use the common set, unless it's also assigned to other sets${c('rds')}.</li></ul>`,
  takeaways: `<ul><li>Terms live in reference data sets.</li><li>Data role needed to assign sets.</li><li>Immediate term first.</li></ul>`,
}));

FFA.topics['ap-2d-3'] = T(['dset'], c => ({
  learn: `<ul><li>Setting up distribution sets for non-PO invoices (see 1C.3 for entry).</li></ul>`,
  concept: `<p>Distribution sets create distributions automatically for invoices not matched to POs${c('dset')}.</p>`,
  config: `<table><tr><th>Setting</th><th>Detail</th></tr>
      <tr><td>Type</td><td>100 percent (known split, can include negatives) or 0 percent (amounts at entry)${c('dset')}</td></tr>
      <tr><td>Income tax type</td><td>For federally reported (1099) suppliers${c('dset')}</td></tr>
      <tr><td>Project information</td><td>Copied to distributions, overridable${c('dset')}</td></tr>
      <tr><td>Descriptive flexfields</td><td>Copied to distributions${c('dset')}</td></tr>
      <tr><td>Default</td><td>Site Assignments tab of the supplier site${c('dset')}</td></tr></table>`,
  example: `<p>Oracle's example: an advertising supplier's expense split across four departments by a set on its site assignment${c('dset')}.</p>`,
  gotchas: `<ul><li>Tax codes aren't used in distribution sets${c('dset')}.</li></ul>`,
  takeaways: `<ul><li>100% or 0% sets.</li><li>Default per site assignment.</li></ul>`,
}));

FFA.topics['ap-2d-4'] = T(['tol', 'poqty'], c => ({
  learn: `<ul><li>Defining tolerance sets and enabling Supplier Portal overbilling (behaviour in 1D.2).</li></ul>`,
  concept: `<p>Tolerances are defined by quantity or amount, as percentages or amounts, then assigned to supplier sites${c('tol')}.</p>`,
  process: `<ol><li>Define quantity-based and amount-based tolerances${c('tol')}.</li>
    <li>Assign them to supplier sites, or set defaults in the Matching section of Manage Invoice Options${c('poqty')}.</li>
    <li>For Portal overbilling: Setup and Maintenance › Financials › Payables › Manage Invoice Options › Self-Service Invoices: Allow overbilled quantity for quantity-based matches and/or Allow overbilling for amount-based matches${c('poqty')}.</li></ol>`,
  example: `<p>Vision Gulf defines "GULF-QTY-5" with Received Percentage 5 and Price Percentage 2 and assigns it to all logistics suppliers' sites${c('tol')}.</p>`,
  gotchas: `<ul><li>Zero = no variance; active with no value = infinite variance${c('tol')}.</li><li>Overbilled invoices still hold if they exceed tolerance${c('poqty')}.</li></ul>`,
  takeaways: `<ul><li>Define, then assign to sites.</li><li>Overbilling is an invoice option.</li></ul>`,
}));

FFA.topics['ap-2d-5'] = T(['hr', 'route'], c => ({
  learn: `<ul><li>Creating your own hold and release names.</li></ul>`,
  concept: `<p>On <b>Manage Invoice Holds and Releases</b> you define holds and releases, each tied to a type. For each hold you decide whether accounting is allowed and whether it uses the holds resolution workflow${c('hr')}.</p>
    <table><tr><th>User-defined allowed</th><th>Types</th></tr>
      <tr><td>Holds</td><td>Invoice Hold Reason, Invoice Line Reason${c('hr')}</td></tr>
      <tr><td>Releases</td><td>Hold Quick Release Reason, Invoice Quick Release Reason, Invoice Release Reason, Matching Release Reason, Variance Release Reason${c('hr')}</td></tr></table>`,
  config: `<p>Select <b>Allow Holds Resolution Routing</b> on the hold to send it through the workflow (1D.5)${c('route')}.</p>`,
  example: `<p>Vision India creates the hold "GST Registration Check" (Invoice Hold Reason, accounting not allowed, routing enabled) for invoices whose supplier GSTIN is being verified${c('hr')}${c('route')}.</p>`,
  gotchas: `<ul><li>Validation uses the predefined holds and releases; you can query them on the same page${c('hr')}.</li></ul>`,
  takeaways: `<ul><li>Own holds only under two hold types.</li><li>Set accounting and routing per hold.</li></ul>`,
}));

FFA.topics['ap-2d-6'] = T(['tadov', 'tadcfg', 'tadact'], c => ({
  learn: `<ul><li>Deriving invoice expense accounts with Transaction Account Definition.</li><li>When TAD applies.</li></ul>`,
  concept: `<p>Payables uses SLA's <b>Transaction Account Definition</b> (TAD) to derive expense and multiperiod accrual accounts on item, freight and miscellaneous lines when invoices are created, by import or online. Rules use Oracle-predefined sources from invoice header, lines, distributions, setups, projects and more; you can't define your own sources${c('tadov')}.</p>
    <p>TAD applies when it's enabled in invoice options, the invoice is Standard, Debit Memo or Credit Memo, the line isn't PO-matched, has no distributions yet, isn't cancelled, has no account or distribution set from the user or setups, and the invoice isn't incomplete${c('tadov')}.</p>`,
  process: `<ol><li>Review sources: Define Subledger Accounting for Invoicing and Payments › Manage Transaction Account Types${c('tadov')}.</li>
    <li>Build account rules and the transaction account definition, assigned at ledger and subledger level${c('tadcfg')}.</li>
    <li>Activate: Manage Payables Invoice Options, scope Business Unit, <b>Account Derivation Method</b> = Transaction Account Definition${c('tadact')}.</li></ol>`,
  example: `<p>Oracle's case derives company from legal entity, cost centre from BU and natural account from a supplier site flexfield, with two constant segments${c('tadcfg')}. Vision US could derive cost centre from BU the same way so non-PO invoices need no manual coding.</p>`,
  gotchas: `<ul><li>Derivation runs at import and at validation (online or batch)${c('tadov')}.</li><li>Payment requests and prepayments are out of scope${c('tadov')}.</li></ul>`,
  takeaways: `<ul><li>TAD codes non-PO lines automatically.</li><li>Turn it on per BU in invoice options.</li></ul>`,
}));

FFA.topics['ap-2d-7'] = T(['aud', 'audset', 'audtx'], c => ({
  learn: `<ul><li>Enabling audit on Payables setup and transaction objects.</li></ul>`,
  concept: `<p>Auditing records create, change and delete actions on business objects and attributes so you can report who changed what. For transaction objects it records changes and deletions${c('aud')}; changes made by scheduled processes aren't recorded${c('audtx')}.</p>`,
  process: `<ol><li>Setup and Maintenance › <b>Manage Audit Policies</b>${c('aud')}.</li><li>Configure Business Object Attributes, Product = Payables${c('aud')}.</li><li>Select objects and attributes${c('aud')}.</li></ol>`,
  config: `<p>Example setup object: <b>General Payables Options</b> (AP_SYSTEM_PARAMETERS_ALL, behind Manage Invoice Options and Manage Payment Options), with attributes such as Create interest invoices and Always take discount audited by default${c('audset')}. Example transaction object: Correct Import Errors Invoice Headers (AP_INVOICES_INTERFACE)${c('audtx')}.</p>`,
  example: `<p>Vision US audits General Payables Options so its auditors can see when Always take discount was last changed and by whom${c('audset')}.</p>`,
  takeaways: `<ul><li>Manage Audit Policies › Payables.</li><li>User changes are logged; scheduled-process changes aren't.</li></ul>`,
}));

FFA.topics['ap-2d-8'] = T(['lease'], c => ({
  learn: `<ul><li>Using lease and property attributes in Payables accounting rules.</li></ul>`,
  concept: `<p>Lease accounting invoices in Payables carry lease and property details that you can use as SLA sources, so their accounting matches the upstream Lease Accounting transactions${c('lease')}.</p>`,
  config: `<p>Sources include Lease Number, Lease Type, Accounting Classification, Asset Type, Party Name, Property Name, Code, Location, Type, Hierarchical Code and Number, Asset Number and Category, Payment Purpose, Payment Type, Option Type, Transaction Type, Schedule Type, ROU Flag Value, Liability Flag Value, Install Site, Item Category and descriptive flexfield values on the Payment and Assets tabs${c('lease')}.</p>`,
  example: `<p>Vision Gulf uses Property Code to send each office lease invoice to the right cost centre${c('lease')}.</p>`,
  takeaways: `<ul><li>Lease attributes are available as accounting sources.</li></ul>`,
}));
})();
