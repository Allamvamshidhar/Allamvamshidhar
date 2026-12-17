// Section 2A: Enterprise structure configuration (gl-2a-1 to gl-2a-8).
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const I = t => S('faigl', t), U = t => S('faesc', t);
const SRC = {
  ov: I('Overview of Enterprise Structures'),
  model: I('Model Your Enterprise Management Structure'),
  esc: I('How You Establish Enterprise Structures Using the Enterprise Structures Configurator'),
  roll: I('How You Roll Back an Enterprise Structure Configuration'),
  uhc: I("What's an ultimate holding company?"),
  ent: I('Define Enterprises'),
  nonhcm: I('Enterprise Information for Non-HCM Users'),
  loc: I('Locations'),
  locin: I('What happens if I inactivate a location?'),
  jur: I('Jurisdictions'),
  auth: I('Legal Authorities'),
  jurc: I('Create Legal Jurisdictions, Addresses and Authorities'),
  le: I('Model Legal Entities'),
  lec: I('Create Legal Entities, Registrations, and Reporting Units'),
  lru: I('Plan Legal Reporting Units'),
  ptp: I('When does a party tax profile get created for a legal entity?'),
  bu: U('Business Units'),
  bf: U('Business Functions'),
  ssc: U('Shared Service Centers'),
  rds: I('Reference Data Sets and Sharing Methods'),
  rdsdef: I("What's the default reference data set?"),
  rdsov: I('What happens if I override the set assignment?'),
  div: U('Divisions'),
  cc: U('Cost Centers and Departments'),
  diag: I('Overview of Diagnostic Tests for Enterprise Structures Setup'),
  rep: I('Enterprise Structures Setup Report'),
  imp: I('Setup Data Import and Export for Oracle Fusion Financials'),
};

FFA.topics['gl-2a-1'] = T(['ov', 'model'], c => ({
  learn: `<ul><li>The three structures every enterprise has.</li><li>Which Fusion objects implement each.</li><li>What is required and what is optional.</li></ul>`,
  concept: `
    <p><b>The idea.</b> A group is described three ways: who it is in law, how management runs it, and what work people do${c('ov')}.</p>
    <table><tr><th>Structure</th><th>Meaning</th><th>Fusion objects</th></tr>
      <tr><td>Legal</td><td>Registered companies that own assets, employ, pay tax</td><td>[[Legal entity|Legal entities]]${c('ov')}</td></tr>
      <tr><td>Management</td><td>Divisions, lines of business, profit and cost centres</td><td>Divisions, [[Business unit|business units]], chart of accounts${c('ov')}</td></tr>
      <tr><td>Functional</td><td>Sales, manufacturing, finance teams</td><td>Departments and organisations${c('ov')}</td></tr></table>
    <table><tr><th>Object</th><th>Required?</th></tr>
      <tr><td>Enterprise</td><td>Yes: umbrella for all organisations${c('model')}</td></tr>
      <tr><td>Legal entities</td><td>Yes; map to balancing segment values if you use intercompany${c('model')}</td></tr>
      <tr><td>Ledger</td><td>At least one, to record accounting${c('model')}</td></tr>
      <tr><td>Business units</td><td>Yes: financial transactions are processed in them${c('model')}</td></tr>
      <tr><td>Shared service centre</td><td>Optional; must be a business unit${c('model')}</td></tr>
      <tr><td>Divisions</td><td>Optional; cost centre hierarchy or second balancing segment${c('model')}</td></tr>
      <tr><td>Departments</td><td>Yes: track employees${c('model')}</td></tr></table>`,
  example: `<p>Vision Group: legal = Vision India Pvt Ltd, Vision US Inc, Vision Gulf FZE; management = two divisions (Software, Services) across all three; functional = Finance, Sales, Delivery departments in each company.</p>`,
  usecases: `<ul><li>Workshop questions: how many ledgers, which segments balance, where AP/AR run${c('model')}.</li></ul>`,
  gotchas: `<ul><li>Management hierarchies needn't mirror legal ones, but must be represented in the chart of accounts to report${c('ov')}.</li></ul>`,
  takeaways: `<ul><li>Legal, management, functional.</li><li>Enterprise, legal entity, ledger, BU and department are required.</li></ul>`,
}));

FFA.topics['gl-2a-2'] = T(['esc', 'roll', 'uhc'], c => ({
  learn: `<ul><li>What the Enterprise Structures Configurator (ESC) creates.</li><li>How to enable it, compare scenarios, load and roll back.</li></ul>`,
  concept: `<p>ESC is an interview-based guided flow (Establish Enterprise Structures task) that creates divisions, legal entities, business units and reference data sets, then job and position structures${c('esc')}.</p>`,
  process: `<ol><li>Enable the <b>Enterprise Structures Guided Flow</b> feature on Configure Offerings${c('esc')}.</li><li>Create one or more configurations to compare scenarios${c('esc')}.</li><li>Review the result: divisions, legal entities, BUs, sets, management reporting structure${c('esc')}.</li><li>Load <b>one</b> configuration; then maintain objects with individual tasks${c('esc')}.</li></ol>`,
  config: `<table><tr><th>Item</th><th>Rule</th></tr>
    <tr><td>Guided flow feature off</td><td>Use individual tasks; no multiple configurations${c('esc')}</td></tr>
    <tr><td>Roll Back Configuration button</td><td>Removes structures created by the loaded configuration; automatic rollback if loading errors${c('roll')}</td></tr>
    <tr><td>Ultimate holding company</td><td>Top legal entity from the enterprise legal name; used only to build an organisation tree${c('uhc')}</td></tr></table>`,
  example: `<p>Vision Group's consultant builds two ESC configurations (one BU per country vs one BU per country per division), reviews both with the CFO, loads the first and later adds a fourth BU with Manage Business Units.</p>`,
  gotchas: `<ul><li>Only one configuration can be loaded${c('esc')}.</li></ul>`,
  takeaways: `<ul><li>ESC is optional but fast for a first structure.</li><li>After load, use individual tasks.</li></ul>`,
}));

FFA.topics['gl-2a-3'] = T(['ent', 'nonhcm', 'loc', 'locin', 'jur', 'auth', 'jurc'], c => ({
  learn: `<ul><li>The enterprise record.</li><li>Locations and location sets.</li><li>Legal jurisdictions and legal authorities.</li></ul>`,
  concept: `
    <p>An <b>enterprise</b> is the collection of legal entities under common control; it's created for you and defined before any other organisation${c('ent')}. Outside HCM, you usually only change its name in Manage Enterprise HCM Information${c('nonhcm')}.</p>
    <p>A <b>location</b> is a physical address used by workforce structures and external organisations; each location belongs to a set (or the common set)${c('loc')}.</p>
    <p>A <b>jurisdiction</b> is a territory where legislation applies: Identifying, Income Tax or Transaction Tax${c('jur')}. A <b>legal authority</b> is the body that makes or enforces law or collects tax; tax authorities are a subset${c('auth')}.</p>`,
  config: `
    <p><b>Manage Legal Jurisdictions</b>${c('jurc')}</p>
    <table><tr><th>Field</th><th>What it does</th></tr>
      <tr><td>Name, Territory</td><td>Unique name and country</td></tr>
      <tr><td>Legislative Category</td><td>e.g. Income tax</td></tr>
      <tr><td>Identifying</td><td>Yes = first jurisdiction a legal entity registers with in the country</td></tr>
      <tr><td>Start / End Date</td><td>Validity</td></tr>
      <tr><td>Legal Entity Registration Code, Legal Reporting Unit Registration Code</td><td>Registration number labels (e.g. EIN or TIN)</td></tr>
      <tr><td>Legal Functions</td><td>Optional</td></tr></table>
    <p>Also: <b>Manage Legal Address</b> (country, address, postal code, geography, time zone) and <b>Manage Legal Authorities</b> (name, tax authority type, address)${c('jurc')}.</p>`,
  flow: [['Enterprise name'], ['Locations'], ['Legal addresses'], ['Jurisdictions'], ['Authorities'], ['Legal entities (2A.4)']],
  example: `<p>Vision India defines an Indian identifying jurisdiction with the corporate registration number as the legal entity registration code; Vision Gulf defines a UAE jurisdiction. Legal addresses are created first because legal entities select them.</p>`,
  gotchas: `<ul><li>Inactivated locations stay available to components already using them${c('locin')}.</li><li>Some countries (e.g. India, Brazil) require legal authority details on tax reports${c('auth')}.</li><li>Transaction tax jurisdictions are set up in Oracle Tax, not here${c('jur')}.</li></ul>`,
  takeaways: `<ul><li>Addresses and jurisdictions come before legal entities.</li><li>Identifying jurisdiction defines the main registration.</li></ul>`,
}));

FFA.topics['gl-2a-4'] = T(['le', 'lec', 'lru', 'ptp', 'model'], c => ({
  learn: `<ul><li>What a legal entity means for transactions, ledgers and intercompany.</li><li>Creating legal entities, registrations and legal reporting units.</li></ul>`,
  concept: `<p>A legal entity owns assets and bears obligations; transactions carry it explicitly or derive it from the business unit${c('le')}. Relationships it affects: business units, divisions, ledgers, balancing segments, consolidation, intercompany, legal employer and payroll${c('le')}. Map legal entities to balancing segment values to use intercompany${c('model')}.</p>`,
  config: `
    <p><b>Manage Legal Entity</b>${c('lec')}</p>
    <table><tr><th>Field</th><th>What it does</th><th>Default</th></tr>
      <tr><td>Country, Name, Legal Entity Identifier</td><td>Identity</td><td>Country defaults</td></tr>
      <tr><td>Start Date / End Date</td><td>Validity</td><td>Blank start = creation date</td></tr>
      <tr><td>Payroll statutory unit, Legal employer</td><td>HCM roles of the entity</td><td>Off</td></tr>
      <tr><td>Identifying Jurisdiction, Legal Address</td><td>Registration context; address must already exist</td><td></td></tr>
      <tr><td>Place of Registration, registration number</td><td>Registration details</td><td></td></tr></table>
    <ul><li>A registration with the legal entity's name is created by default; add more with Manage Legal Entity Registrations${c('lec')}.</li>
      <li>Each legal entity has at least one <b>legal reporting unit</b> (establishment), e.g. per state or country of registration${c('lru')}.</li>
      <li>A party tax profile is created automatically${c('ptp')}.</li>
      <li>Set the legal entity as scope for later tasks via Select and Add${c('lec')}.</li></ul>`,
  flow: [['Legal address'], ['Manage Legal Entity'], ['Registrations'], ['Legal reporting units'], ['Assign to ledger + BSV (2E.3)']],
  example: `<p>Vision India Pvt Ltd: identifier IN0001, identifying jurisdiction India, registered address in Hyderabad, extra legal reporting unit for the Bengaluru branch registered for state taxes.</p>`,
  gotchas: `<ul><li>Legal entities that trade with each other also need to exist as customers and suppliers for intercompany invoicing${c('le')}.</li></ul>`,
  takeaways: `<ul><li>Legal entity = who is legally obliged.</li><li>Registration and LRU are created with it.</li></ul>`,
}));

FFA.topics['gl-2a-5'] = T(['bu', 'bf', 'ssc'], c => ({
  learn: `<ul><li>What a business unit is and does.</li><li>Business functions.</li><li>Shared service centres and the service provider model.</li></ul>`,
  concept: `<p>A business unit performs business functions, can process transactions for many legal entities, is assigned to <b>one primary ledger</b> when it produces financial transactions, and secures transaction data${c('bu')}. Uses: management reporting, transaction processing, data security, reference data sharing${c('bu')}.</p>`,
  config: `<p><b>Business functions</b>${c('bf')}: Billing and revenue management, Collections management, Customer contract management, Customer payments, Expense management, Incentive compensation, Materials management, Payables invoicing, Payables payments, Procurement, Procurement contract management, Project accounting, Receiving, Requisitioning, Sales.</p>
    <p><b>Service provider model</b>: a BU with Procurement serves Requisitioning BUs; Payables Payment serves Payables Invoicing BUs; Customer Payments serves Billing and Revenue Management BUs${c('ssc')}.</p>`,
  example: `<p>Vision India's Hyderabad BU is a shared service centre: it runs payables payments for Vision India BU and Vision Gulf BU. Users there get business unit security for both.</p>`,
  gotchas: `<ul><li>Keep BUs at or below legal entity level (1:1 or many per legal employer); BUs above legal entities can make transactions fail${c('bu')}.</li></ul>`,
  security: `<p>Roles are assigned with BU data security; shared service centre users get access to many BUs${c('bu')}${c('ssc')}.</p>`,
  takeaways: `<ul><li>BU = where transactions are processed.</li><li>One primary ledger per BU.</li><li>Service providers centralise procurement and payments.</li></ul>`,
}));

FFA.topics['gl-2a-6'] = T(['rds', 'rdsdef', 'rdsov'], c => ({
  learn: `<ul><li>What reference data sets are.</li><li>The three sharing methods.</li><li>Default set and overrides.</li></ul>`,
  concept: `<p>Reference data (payment terms, transaction types…) is grouped into <b>sets</b> assigned to BUs, asset books, cost organisations or project units, so you balance central control with local autonomy${c('rds')}.</p>
    <table><tr><th>Method</th><th>Example</th></tr>
      <tr><td>One set only, no common values</td><td>Asset prorate conventions${c('rds')}</td></tr>
      <tr><td>One set only, with common values</td><td>Receivables transaction types: common set + BU set${c('rds')}</td></tr>
      <tr><td>Multiple sets, no common values</td><td>Payables payment terms: Net 30 in many sets${c('rds')}</td></tr></table>`,
  config: `<p>Each BU has a <b>default reference data set</b> for all reference data groups; override it per group in Manage Set Assignments${c('rdsdef')}${c('rdsov')}. Use the predefined <b>Enterprise</b> set for enterprise-wide data${c('rds')}.</p>`,
  example: `<p>Vision Group defines payment terms centrally in one set for all BUs, but each country BU keeps its own Receivables transaction types alongside common ones.</p>`,
  gotchas: `<ul><li>Changing a set affects every BU using it${c('rds')}.</li></ul>`,
  takeaways: `<ul><li>Sets share setup across BUs.</li><li>Pick sharing per object type.</li></ul>`,
}));

FFA.topics['gl-2a-7'] = T(['div', 'cc'], c => ({
  learn: `<ul><li>Divisions in the chart of accounts.</li><li>Cost centres vs departments.</li><li>Two ways to code cost centres.</li></ul>`,
  concept: `<p>A <b>division</b> is a business-oriented subdivision, a profit centre or group of profit and cost centres, which can span countries and companies; it must be represented in the chart of accounts${c('div')}. A <b>cost centre</b> is the smallest unit for collecting costs (where, not what); a <b>department</b> is an organisation with workers and objectives${c('cc')}.</p>`,
  config: `<table><tr><th>Cost centre coding</th><th>Pros / cons</th></tr>
    <tr><td>Unique value per cost centre (e.g. PL04 US, G3J1 India)</td><td>Easy hierarchies across ledgers; more values${c('cc')}</td></tr>
    <tr><td>Balancing segment + standard cost centre (101-PL04, 201-PL04)</td><td>Fewer values, consistent meaning; cost-centre-only trees can't isolate one legal entity${c('cc')}</td></tr></table>`,
  example: `<p>Vision Group uses standard cost centres (1100 Finance, 2100 Sales) in every company, so 101-1100 is India Finance and 201-1100 US Finance.</p>`,
  takeaways: `<ul><li>Divisions live in the COA (hierarchy or segment).</li><li>Choose the cost centre coding method early.</li></ul>`,
}));

FFA.topics['gl-2a-8'] = T(['diag', 'rep', 'imp'], c => ({
  learn: `<ul><li>Health checks for enterprise setup.</li><li>The setup report.</li><li>Moving setup between environments.</li></ul>`,
  process: `<ul><li><b>Diagnostic tests</b>: chart of accounts, value sets, hierarchy versions, calendars, legal entities and LRUs, ledgers. Run from Settings and Actions → Run Diagnostics Tests with the Application Diagnostics Regular User role${c('diag')}.</li>
    <li><b>Enterprise Structures Setup Report</b>: scheduled process with a Chart of Accounts parameter; lists COA, segments, value sets, ledgers, legal entities, BUs, hierarchies; HTML, PDF, RTF, Excel, PowerPoint, CSV${c('rep')}.</li>
    <li><b>Setup data export/import</b>: tasks before export, before import, after import and not needing import${c('imp')}.</li></ul>`,
  gotchas: `<ul><li>Account combinations aren't exported: ensure dynamic insertion is enabled on the target chart of accounts${c('imp')}.</li><li>The Diagnostics Viewer role can see but not run tests${c('diag')}.</li></ul>`,
  security: `<p>Setup report duty roles: General Accounting Setup Review, Enterprise Structures Administration${c('rep')}.</p>`,
  takeaways: `<ul><li>Run diagnostics and the setup report before sign-off.</li><li>Check the manual steps around export/import.</li></ul>`,
}));
})();
