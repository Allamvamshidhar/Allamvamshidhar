// Section 2C (System controls and books): fa-2c-1, fa-2c-2.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const I = t => S('faias', t);
const SRC = {
  sc: I('System Controls'),
  gd: I('Guidelines for Creating or Modifying Asset Books'),
  corp: I('Create a Corporate Book'),
  tax: I('Create a Tax Book'),
  rule: I('Guidelines for Transferring Asset Invoices Using Rule-Based Accounting'),
  ex: I('Example of an Asset Book Using the Primary Balancing and Natural Account Segments'),
  lk: I('Enable the Allow Group Asset Lookup for Your Book'),
  gr: I('Guidelines for Defining Group Asset Rules in Your Corporate Book'),
  gs: I('Set Up Group Assets in the Corporate Book'),
  go: I('Group Asset Options'),
};

FFA.topics['fa-2c-1'] = T(['sc', 'gd', 'corp', 'tax', 'rule', 'ex'], c => ({
  learn: `<ul><li>System controls: enterprise name, oldest in-service date, flexfields and numbering.</li><li>Corporate and tax books and how they relate to ledgers.</li><li>Routing Payables invoices to the right book by clearing account.</li></ul>`,
  usecases: `<ul><li>Vision Group sets one corporate book per company: Vision India (101), Vision US (201) and Vision Gulf (301).</li><li>Vision US adds a tax book that keeps a quarterly calendar.</li><li>Two books share one ledger, so invoices must reach the right book.</li></ul>`,
  concept: `<p><b>System controls</b> hold these settings${c('sc')}:</p>
    <ul><li>The enterprise name shown on reports.</li><li>The oldest date placed in service, which can only change before calendars are assigned to books.</li><li>One structure each for the category, location and asset key flexfields.</li><li>The starting asset number. Manual numbers must be below it, and you can tick Prevent user entered asset number.</li></ul>
    <p>An [[Asset book|asset book]] has its own depreciation rules, accounts and calendars, and access is secured by book${c('gd')}.</p>
    <ul><li>An asset belongs to exactly one <b>corporate book</b> and any number of <b>tax books</b>${c('gd')}.</li>
    <li>Several corporate books can post to different ledgers or the same ledger${c('gd')}.</li>
    <li>A tax book can use another calendar. It can post to the corporate ledger or to a [[Secondary ledger|secondary ledger]] of it, which needs SLA enabled, Valuation Method Ledger = No, and Assets enabled for SLA there${c('gd')}.</li></ul>`,
  process: `<ol><li>Prerequisites: ledgers, asset accounts, system controls, fiscal years, calendars, prorate conventions and reference data sets${c('gd')}.</li>
    <li>Manage Books > Create. Enter the name, Book Class (Corporate or Tax), ledger, depreciation and prorate calendars, current period, Divide Depreciation and Last Depreciation Run${c('corp')}.</li>
    <li>Tick options such as Depreciate if retire in the first year, Allow amortized changes, Allow cost sign changes and Allow ledger posting${c('corp')}.</li>
    <li>Enter the default accounts: NBV retired, proceeds of sale and cost of removal gain, loss and clearing, plus deferred depreciation expense and reserve${c('corp')}.</li>
    <li>Choose the reference data sets and group rules. For a tax book, set the Associated Corporate Book and tick Allow mass copy${c('corp')}${c('tax')}.</li>
    <li>Several books in one ledger: set Invoice Rules (Natural Account plus Primary Balancing, Cost Center or Second Balancing). Give each book its own clearing accounts in its categories${c('rule')}.</li></ol>`,
  accounting: `<p>The book's accounts receive the retirement gain and loss, clearing and deferred depreciation entries (see 1G.1 and 1D.2)${c('corp')}. Create Mass Additions sends a line to a book when the invoice distribution matches a category clearing account under that book's invoice rules${c('rule')}.</p>`,
  config: `<table><tr><th>Setting</th><th>Meaning</th></tr>
    <tr><td>Starting asset number</td><td>Auto numbers start here; manual numbers must be lower${c('sc')}</td></tr>
    <tr><td>Reference data sets</td><td>Which bonus rules, ceilings, methods, prorate conventions, queue names, retirement and unplanned types the book sees${c('gd')}</td></tr>
    <tr><td>Divide Depreciation</td><td>Evenly or by days (see 1D.1)${c('corp')}</td></tr>
    <tr><td>Allow mass copy (tax)</td><td>Enables initial and periodic mass copy${c('tax')}</td></tr>
    <tr><td>Invoice Rules</td><td>Natural Account is always on; Primary Balancing, Cost Center and Second Balancing are optional${c('rule')}</td></tr></table>`,
  flow: [['System controls', 'Numbering, oldest date'], ['Calendars and conventions', '2D.1'], ['Corporate book', 'Ledger, accounts, rules'], ['Tax book', 'Associated corporate book'], ['Invoice rules', 'Clearing account routing']],
  example: `<p>Oracle's example: two books share a ledger, with Natural Account + Primary Balancing on. Book 1's categories use clearing accounts with balancing segment 01, and book 2's use 02. Invoices coded 01-…-1570 go to book 1 and 02-…-1580 go to book 2. An invoice with balancing segment 03 stays untransferred until a category with a 03 clearing account exists${c('ex')}.</p>`,
  gotchas: `<ul><li>If only Natural Account is enabled on a book, all eligible lines go to that book${c('rule')}.</li>
    <li>With Primary Balancing enabled, set up categories for every balancing segment with no gaps${c('ex')}.</li>
    <li>Converting legacy assets: set the starting number above the legacy range so they keep their numbers${c('sc')}.</li></ul>`,
  reports: `<p>Book setup feeds every Assets report (see 1N.1)${c('gd')}.</p>`,
  security: `<p>Users see and update only the books they're given access to${c('gd')}.</p>`,
  takeaways: `<ul><li>One corporate book per asset; many tax books.</li><li>Tax books can sit in a secondary ledger.</li><li>Invoice rules plus clearing accounts route invoices to books.</li></ul>`,
}));

FFA.topics['fa-2c-2'] = T(['lk', 'gr', 'gs', 'go'], c => ({
  learn: `<ul><li>Turning on group depreciation for a corporate book.</li><li>Book-level group options and which can't be undone.</li><li>Category-level group options: gain or loss, terminal gain, tracking.</li></ul>`,
  usecases: `<ul><li>Vision India enables group assets in its corporate book for Indian block depreciation (see 1I.1).</li></ul>`,
  concept: `<p>Group assets need the book to allow them. The category then sets how member retirements and tracking work${c('gs')}${c('go')}.</p>`,
  process: `<ol><li>Manage Fixed Assets Lookups: lookup type ORA_FA_ALLOW_GROUP. Add a code equal to the book name, with the reference data set, Enabled and the meaning${c('lk')}.</li>
    <li>Edit Book: tick Allow amortized changes. On Advanced Rules tick Allow group depreciation${c('gs')}${c('gr')}.</li>
    <li>Optionally tick Allow CIP members, Allow CIP depreciation, Allow member tracking and Allow intercompany member${c('gs')}.</li>
    <li>On categories, set the group options (below)${c('go')}.</li></ol>`,
  accounting: `<p>Allow intercompany member lets members carry a different balancing segment from the group, and intercompany entries balance it${c('gr')}. Under Recognize Gain or Loss = Do not recognize, proceeds, removal cost and retired cost go to the group reserve with no gain or loss${c('go')}.</p>`,
  config: `<table><tr><th>Option</th><th>Effect</th></tr>
    <tr><td>Allow amortized changes / Allow group depreciation</td><td>Required${c('gr')}</td></tr>
    <tr><td>Allow CIP members</td><td>Optional; can't be disabled once saved${c('gs')}</td></tr>
    <tr><td>Allow CIP depreciation</td><td>Needs Allow CIP members${c('gs')}</td></tr>
    <tr><td>Allow member tracking</td><td>Optional; can't be disabled once saved${c('gs')}</td></tr>
    <tr><td>Recognize Gain or Loss</td><td>Do not recognize, or Immediately when retired (member reserve = member cost ÷ group cost × group reserve)${c('go')}</td></tr>
    <tr><td>Terminal Gain or Loss</td><td>Recognize at end of year, Do not recognize, or Immediately when retired${c('go')}</td></tr>
    <tr><td>Tracking Method</td><td>Allocate group amount (with Distribute excess or Reduce excess), or Calculate member asset amount (Depreciate By Group or Member)${c('go')}</td></tr>
    <tr><td>Group Asset Number (category)</td><td>Assets in the category join this group automatically${c('go')}</td></tr></table>`,
  flow: [['Lookup ORA_FA_ALLOW_GROUP', 'Book code'], ['Edit Book', 'Group depreciation'], ['Optional rules', 'CIP, tracking, intercompany'], ['Category options', 'Gain/loss, tracking']],
  example: `<p>Vision India adds its corporate book to ORA_FA_ALLOW_GROUP and ticks Allow group depreciation. It sets the plant category to Recognize Gain or Loss = Do not recognize and Terminal Gain or Loss = Recognize at end of year${c('lk')}${c('go')}.</p>`,
  gotchas: `<ul><li>Allow group depreciation only appears after the lookup code is added${c('lk')}.</li>
    <li>Allow CIP members and Allow member tracking are one-way switches${c('gs')}.</li>
    <li>Recapture excess reserve can only be updated when Over Depreciate = Do not allow${c('go')}.</li></ul>`,
  reports: `<p>Group reports (see 1N.1)${c('go')}.</p>`,
  security: `<p>Setup task for implementers (see 2A.1).</p>`,
  takeaways: `<ul><li>Lookup first, then Allow group depreciation.</li><li>Some options can't be turned off.</li><li>Category options decide retirement and tracking behaviour.</li></ul>`,
}));
})();
