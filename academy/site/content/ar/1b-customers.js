// Section 1B (Customers): ar-1b-1 to ar-1b-4.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const I = t => S('fairp', t);
const SRC = {
  party: I('Customer and Party Structure'),
  newc: I('Does a new customer belong to a customer account?'),
  addr: I('Guidelines for Customer Addresses'),
  acinfo: I('Customer Account Information'),
  pc: I('How You Use Customer Profile Classes'),
  pcver: I('How You Update and Version Profile Classes'),
  pcdef: I('When are profile class defaults used?'),
  pccc: I('How You Set Up a Customer Profile for Credit Checks'),
  acrel: I('Customer Account Relationships'),
  hier: I('Customer Hierarchies and Paying Relationships'),
  diff: I("What's the difference between an account relationship and a paying relationship?"),
  deact: I('What happens if a customer hierarchy type is deactivated?'),
  prel: I('How You Use Party Relationships'),
  imp: I('How You Import Customer Data'),
  simp: I('Guidelines for Uploading Customer Data Using a Simplified Spreadsheet'),
  upval: I('Examples of Validations in Customer Spreadsheet Upload Data'),
  whyup: I("Why can't I upload the customer spreadsheet?"),
  errs: I('Why are there errors in the customer upload batch?'),
  merge: I('How You Merge Customers'),
  dup: I('What happens if I enter customer information that already exists?'),
  list: I('Customer Listing Report'),
};

FFA.topics['ar-1b-1'] = T(['party', 'newc', 'addr', 'acinfo'], c => ({
  learn: `<ul><li>The difference between a party, a customer, a [[Customer account|customer account]] and a site.</li><li>What a customer needs before you can bill it.</li><li>What address business purposes do.</li></ul>`,
  usecases: `<ul><li>Setting up a new buyer for Vision India so the first invoice can be raised.</li><li>Keeping one company with separate accounts for separate lines of business.</li></ul>`,
  concept: `<p>Receivables customers live in the trading community model${c('party')}:</p>
    <table><tr><th>Term</th><th>Meaning</th></tr>
    <tr><td>Party</td><td>An organization or person that can do business with you. It exists apart from any relationship${c('party')}.</td></tr>
    <tr><td>Customer</td><td>A party you have a selling relationship with${c('party')}.</td></tr>
    <tr><td>Customer account</td><td>The terms and conditions of doing business with the party. One party can have many accounts, for example one per line of business${c('party')}.</td></tr>
    <tr><td>Party site / customer site</td><td>A party site is where the party is located; a customer site is a party site used by a customer account${c('party')}.</td></tr>
    <tr><td>Identifying address</td><td>The one party site address that identifies the party${c('party')}.</td></tr>
    <tr><td>Contact</td><td>A person who acts for a party or account, at account or site level${c('party')}.</td></tr></table>
    <p>Creating the customer party alone doesn't let you bill it. You need at least one customer account and one account site with a <b>Bill-to</b> purpose${c('newc')}.</p>`,
  process: `<ol><li>Create the customer (organization or person) with its account and address. The address becomes an account site${c('addr')}.</li>
    <li>Assign business purposes to the site and mark one site Primary per purpose${c('addr')}.</li>
    <li>On bill-to sites, enter reference accounts (revenue, freight, receivable, AutoInvoice clearing, tax, unbilled receivable, deferred revenue). [[AutoAccounting]] uses them when it depends on Bill-to Site${c('addr')}.</li>
    <li>In Payment Details, assign receipt methods and payment instruments (credit cards, bank accounts). Receipt method date ranges can't overlap${c('acinfo')}.</li>
    <li>Add contacts in the Communication section${c('acinfo')}.</li></ol>`,
  config: `<table><tr><th>Business purpose</th><th>Use${c('addr')}</th></tr>
    <tr><td>Bill-to</td><td>Receives bills. At least one is required to process transactions.</td></tr>
    <tr><td>Ship-to</td><td>Receives goods. Needs a related bill-to site in the same or a related account.</td></tr>
    <tr><td>Deliver-to</td><td>Receives all or part of goods sent to a ship-to site.</td></tr>
    <tr><td>Statements</td><td>Gets one consolidated statement for all bill-to sites of the account. Must also be a bill-to site.</td></tr>
    <tr><td>Dunning</td><td>Receives dunning letters.</td></tr>
    <tr><td>Late Charge</td><td>Holds the late charge policy, used when the profile option Statement, Dunning, and Late Charges Site Profiles Used is Yes.</td></tr>
    <tr><td>Bills of lading</td><td>Manages carrier contracts.</td></tr></table>`,
  example: `<p>Vision India sells to one retail group through two accounts: one for stores and one for its online business${c('party')}. The head office is a bill-to site with a Statements purpose too, so it gets one statement covering both stores' bill-to sites${c('addr')}. Each store warehouse is a ship-to site pointing at that bill-to site${c('addr')}.</p>`,
  gotchas: `<ul><li>Fixing an address updates every account site that uses it. Business purposes and account address details aren't shared${c('addr')}.</li>
    <li>An inactive site can still take receipts, because it may have open transactions. It can't take new transactions${c('addr')}.</li>
    <li>End-date a business purpose instead of deleting it; a deleted purpose has to be created again${c('addr')}.</li>
    <li>Create the reference data set for account sites before creating or importing customers${c('addr')}.</li>
    <li>The primary bank account per currency is the default for automatic receipts${c('acinfo')}.</li></ul>`,
  security: `<p>Users need a data role for the business units and reference data sets used by customer account sites${c('addr')}.</p>`,
  takeaways: `<ul><li>Party → customer account → account site → site purpose.</li><li>No bill-to site, no billing.</li><li>Reference accounts on the bill-to site feed AutoAccounting.</li></ul>`,
}));

FFA.topics['ar-1b-2'] = T(['pc', 'pcver', 'pcdef', 'pccc'], c => ({
  learn: `<ul><li>What a [[Customer profile class|customer profile class]] holds and where it's assigned.</li><li>The three ways to save a profile class change.</li><li>Which defaults come from the profile.</li></ul>`,
  usecases: `<ul><li>Grouping customers by payment behaviour, size or credit risk.</li><li>Changing payment terms for every customer in a class at once.</li></ul>`,
  concept: `<p>A profile class groups customer accounts by industry, location, size, creditworthiness, volume or payment cycle${c('pc')}. A new account gets the profile class DEFAULT. A new site gets none: you assign its first profile on the Create Site Profile page${c('pc')}.</p>
    <p>You can change profile details for one account or site without touching the class. Profiles are effective-dated, and the transaction or receipt date decides which version applies${c('pc')}.</p>`,
  process: `<p>When you save a change to a profile class, choose one option. The Propagate Customer Profile Class Update process applies it${c('pcver')}:</p>
    <table><tr><th>Option</th><th>Effect${c('pcver')}</th></tr>
    <tr><td>Apply changes to new profiles only</td><td>Class record only; existing profiles unchanged.</td></tr>
    <tr><td>Apply changes to unmodified profiles and version existing unmodified profiles</td><td>New version (start = system date) for profiles nobody customized; old version ends the day before.</td></tr>
    <tr><td>Apply changes to all profiles and version all existing profiles</td><td>New version for every profile using the class.</td></tr></table>
    <p>See the versions on the Profile History tab${c('pcver')}.</p>`,
  config: `<p><b>Defaults that come from the profile</b> and their search order${c('pcdef')}:</p>
    <table><tr><th>Setting</th><th>Search order</th></tr>
    <tr><td>Match Receipts By, AutoMatch rule set</td><td>Site profile → account profile → lockbox → system options</td></tr>
    <tr><td>AutoCash rule set</td><td>Site profile → account profile → system options</td></tr>
    <tr><td>AutoInvoice grouping rule</td><td>Transaction source → site profile → account profile → system options</td></tr>
    <tr><td>[[Payment terms]]</td><td>Site profile → account profile → transaction type</td></tr>
    <tr><td>Tax printing</td><td>Site profile → account profile → system options; else Total Tax Only</td></tr></table>
    <p><b>Credit check fields</b> in Credit and Collections${c('pccc')}: Credit Limit, Tolerance (% over limit), Conversion Rate Type, Include in credit check, Expiration Offset Days.</p>`,
  example: `<p>Vision US has three classes: prompt payers, late payers with high late charges, and mostly-on-time payers with early payment discounts, as in Oracle's example${c('pc')}. It changes the late payers' terms and picks "unmodified profiles" so that two customers with negotiated terms keep them${c('pcver')}.</p>`,
  gotchas: `<ul><li>Payment terms from the site or account profile can be changed on the transaction only if Override terms is enabled${c('pcdef')}.</li>
    <li>Credit authorization expiry: with no Expiration Offset Days, Oracle adds 5 days to the shipment date, else the sales order date, else the authorization date${c('pccc')}.</li>
    <li>If Include in credit check is off, the customer is skipped by credit checking${c('pccc')}.</li></ul>`,
  takeaways: `<ul><li>Account gets DEFAULT; sites get nothing until you assign one.</li><li>Site profile beats account profile.</li><li>Pick the save option carefully: it decides which customers change.</li></ul>`,
}));

FFA.topics['ar-1b-3'] = T(['acrel', 'hier', 'diff', 'deact', 'prel'], c => ({
  learn: `<ul><li>One-way and reciprocal account relationships.</li><li>[[Paying relationship|Paying relationships]]: Pay Any and Pay Below.</li><li>Party relationships for contacts.</li></ul>`,
  usecases: `<ul><li>A parent company paying its subsidiaries' invoices.</li><li>One account receiving invoices for another.</li></ul>`,
  concept: `<p><b>Account relationship</b>: flat, between two customer accounts. By default it's one-way: the parent can apply receipts to the related account's debit items, not the reverse. Enable Reciprocal to allow both${c('acrel')}. Bill To and Ship To options let one account handle invoices and shipments for the other${c('acrel')}.</p>
    <p><b>Paying relationship</b>: assigned to a customer hierarchy${c('hier')}${c('diff')}.
    <ul><li><b>Pay Any</b>: any party in the hierarchy can pay for any other.</li><li><b>Pay Below</b>: a party pays for itself and everyone below it.</li></ul></p>
    <p><b>Party relationship</b>: a role between two parties (employee, subsidiary, contact) with a time period. Used to add those parties as contacts of accounts or sites${c('prel')}.</p>`,
  process: `<ol><li>Edit Account → Relationships tab to add account relationships${c('acrel')}.</li>
    <li>Decide the system option <b>Allow payment of unrelated transactions</b>. If enabled, any account can pay any other account's debit items; leave it off to restrict payment to defined relationships${c('acrel')}.</li>
    <li>For group structures, assign a paying relationship to a hierarchy. Predefined hierarchies: Customer, Trading Community party, and Duns and Bradstreet${c('hier')}.</li></ol>`,
  flow: [['Hierarchy', 'Group parent and children.'], ['Paying relationship', 'Pay Any or Pay Below.'], ['Receipt', 'Can be applied within the allowed parties.']],
  example: `<p>A customer group buys from Vision US: a parent, a USA subsidiary, and a regional branch under it. With Pay Below, the parent pays for everyone, the USA subsidiary pays for itself and the branch, and the branch pays only for itself${c('hier')}.</p>`,
  gotchas: `<ul><li>If a hierarchy type is deactivated, its paying relationship assignments stop being valid. End-date each one on or before the deactivation date${c('deact')}.</li>
    <li>With Allow payment of unrelated transactions on, account relationships still control billing and shipping but no longer restrict payment${c('acrel')}.</li></ul>`,
  takeaways: `<ul><li>Account relationship: two accounts, one-way or reciprocal.</li><li>Paying relationship: whole hierarchy, Pay Any or Pay Below.</li></ul>`,
}));

FFA.topics['ar-1b-4'] = T(['imp', 'simp', 'upval', 'whyup', 'errs', 'merge', 'dup', 'list', 'newc'], c => ({
  learn: `<ul><li>Customer Import (FBDI) vs Upload Customers from Spreadsheet.</li><li>The uniqueness rules that cause upload errors.</li><li>How to merge duplicates and check results.</li></ul>`,
  usecases: `<ul><li>Migrating Vision Gulf's legacy customer master.</li><li>Loading a batch of new dealers mid-year.</li></ul>`,
  concept: `<table><tr><th></th><th>Customer Import</th><th>Upload Customers from Spreadsheet</th></tr>
    <tr><td>Scope</td><td>Parties, party sites, accounts, account sites, site uses, profiles, payment methods, bank accounts into Receivables and the Trading Community Model registry${c('imp')}</td><td>Customers, contacts, bill-to reference accounts and customer bank accounts only${c('imp')}${c('simp')}</td></tr>
    <tr><td>Template</td><td>Customer Import FBDI template, 19 interface table tabs${c('imp')}</td><td>Simplified template with four worksheets${c('simp')}</td></tr>
    <tr><td>Load</td><td>Load Interface File for Import, import process Import Trading Community Data in Bulk${c('imp')}</td><td>One process: creates the batch, loads and imports${c('simp')}</td></tr></table>`,
  process: `<ol><li>Set up first: account address sets, profile classes, reference accounts, banks, tax registrations, flexfields${c('simp')}.</li>
    <li>Fill the template. Don't move or delete columns. Enter ! to clear a field on an existing profile${c('imp')}${c('simp')}.</li>
    <li>Upload the generated .zip file, not a .csv or the .xlsm${c('whyup')}.</li>
    <li>Fix errors. Some can be fixed in the Correct Customer Data spreadsheet; errors on profile class, payment method, reference account or bank account need a new upload${c('errs')}.</li>
    <li>Run the Customer Listing Report with Last Update Date = the upload date to review what loaded${c('list')}.</li></ol>
    <p>Merge: select a customer on Manage Customers, then Actions → Merge Record, and choose the original and duplicate records${c('merge')}. With Data Quality installed, duplicate entry is prevented, confirmed or offered for review depending on setup${c('dup')}.</p>`,
  reports: `<p><b>Customer Listing Report</b>: five tabs (general, address, contact, reference account, payment information). It shows sites even when a tab has no data, which helps spot gaps after an upload. Copy and extend it in OTBI with the Receivables Customer Real Time subject area${c('list')}.</p>`,
  example: `<p>Vision Gulf loads 3,000 customers. Two rows share a customer number but have different customer names, so both fail the customer number validation${c('upval')}. The team corrects the name, reuploads, and runs the listing report for that day${c('list')}.</p>`,
  gotchas: `<ul><li>Each customer needs a unique combination of customer number, account number and site number; each contact a unique person number${c('errs')}.</li>
    <li>Same person number with two different names fails; two person numbers with the same name pass, because two people can share a name${c('upval')}.</li>
    <li>Imported accounts get no DEFAULT profile. Provide the account profile in the import${c('newc')}.</li>
    <li>Oracle's best practice is at most 50,000 records per tab${c('imp')}.</li></ul>`,
  takeaways: `<ul><li>Full model → Customer Import. Customers only → spreadsheet upload.</li><li>Uniqueness of customer, account, site and person numbers is the main error source.</li><li>Verify with the Customer Listing Report.</li></ul>`,
}));
})();
