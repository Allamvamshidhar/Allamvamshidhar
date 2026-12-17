// Section 1B: Suppliers (ap-1b-1 to ap-1b-5). Supplier setup is documented in Using Procurement; bank accounts in Implementing Payables.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const R = t => S('oaprc', t), IP = t => S('faipp', t);
const SRC = {
  model: R('Oracle Supplier Model'),
  sites: R('Supplier Sites and Supplier Site Assignments'),
  create: R('Create a Supplier and Supplier Site'),
  pcr: R('Supplier Profile Change Requests'),
  imp: R('Create Suppliers with the Import Suppliers Process'),
  purge: R('How You Purge Supplier Interface Records'),
  merge: { label: 'Using Procurement 26D › Merge Suppliers (chapter Supplier Profiles, PDF p. 65)', url: 'https://docs.oracle.com/en/cloud/saas/procurement/26d/oaprc/using-procurement.pdf' },
  inact: R('How You Automatically Inactivate Suppliers Based on Activity'),
  bank: IP("Set Up a Supplier's Bank Account"),
  bav: IP('Bank Account Validation Service'),
  reg: R('Supplier Registration Process'),
  tin: R('Supplier Taxpayer ID Sharing'),
};

FFA.topics['ap-1b-1'] = T(['model', 'sites'], c => ({
  learn: `<ul><li>Why a supplier is global but a site belongs to a business unit.</li><li>Addresses, sites, site assignments and contacts.</li><li>Where bank accounts and tax registrations can sit.</li></ul>`,
  concept: `<p>A supplier is a <b>global</b> record: it isn't created in a business unit. A procurement BU builds its relationship with the supplier by creating a [[Supplier site|site]], which holds the controls for how procure-to-pay transactions run with that supplier${c('model')}.</p>
    <table><tr><th>Part</th><th>What it holds</th></tr>
      <tr><td>Address</td><td>Contacts, bank accounts, tax registrations, the sites using it${c('model')}</td></tr>
      <tr><td>Site</td><td>Procurement BU, address, site purposes (Purchasing, Pay, Procurement Card, Primary Pay, Sourcing Only), and subtabs for purchasing, receiving, invoicing and payment controls${c('sites')}</td></tr>
      <tr><td>[[Site assignment]]</td><td>Which client BUs can use the site, with the bill-to BU, liability, prepayment and bill payable distributions, and withholding tax settings${c('sites')}</td></tr>
      <tr><td>Contact</td><td>Contact address, user account${c('model')}</td></tr></table>
    <p>Tax registrations and bank accounts can be defined at supplier, address or site level. A site has exactly one address, but one address can serve several sites${c('model')}.</p>`,
  accounting: `<p>The site assignment holds the default <b>liability distribution</b> for new invoices, plus prepayment and bill payable distributions${c('sites')}. A wrong liability account here flows onto every new invoice for that BU.</p>`,
  example: `<p>Lakeside Office Supply (illustrative) has one address in Chicago and one site, "CHICAGO-PAY", with purpose Purchasing and Pay. The site is assigned to Vision US BU, so Vision US can raise POs and enter invoices against it. Vision India can't until a site assignment exists for its BU.</p>`,
  usecases: `<ul><li>Two procurement BUs buy from the same supplier address: create two sites on one address${c('model')}.</li><li>A supplier needs tighter invoice tolerances: set them on the site instead of the BU policy${c('sites')}.</li></ul>`,
  gotchas: `<ul><li>Without an active site assignment you can't create purchase orders or invoices for that site${c('sites')}.</li><li>The bill-to BU, not the client BU, takes the liability. Usually they're the same${c('sites')}.</li></ul>`,
  takeaways: `<ul><li>Supplier = global; site = BU relationship; assignment = which BUs may transact.</li><li>Default liability account lives on the site assignment.</li></ul>`,
}));

FFA.topics['ap-1b-2'] = T(['create', 'sites', 'pcr'], c => ({
  learn: `<ul><li>The steps to create a supplier, address, site, assignment and contact.</li><li>How supplier profile change requests are approved.</li></ul>`,
  concept: `<p>You create the supplier once, then add addresses, sites and contacts${c('create')}. Suppliers can also request changes to their own profile through Oracle Supplier Portal; those changes go to the buying organization for approval${c('pcr')}.</p>`,
  process: `<ol><li>Suppliers › <b>Create Supplier</b>: enter Name, Tax Country and Tax Registration Number, then Create${c('create')}.</li>
    <li>Profile tab: Supplier Type, optional Parent Supplier; tick One-time Supplier for a single transaction${c('create')}.</li>
    <li>Addresses tab › Create: name, country, address lines, language and Address Purpose (at least Purchasing)${c('create')}.</li>
    <li>Sites tab › Create: choose the address; site names can be up to 240 characters${c('create')}.</li>
    <li>Site Assignments subtab › <b>Autocreate Assignments</b> (often only right for the first site; others may need manual assignments)${c('create')}.</li>
    <li>Contacts tab › Create: first name, last name, email, Administrative contact${c('create')}.</li></ol>`,
  config: `<table><tr><th>Site assignment field</th><th>What it does</th><th>Required</th></tr>
      <tr><td>Client BU</td><td>The requisitioning or invoicing BU served by the procurement BU${c('sites')}</td><td>Yes${c('sites')}</td></tr>
      <tr><td>Bill-to BU</td><td>The BU that processes invoices and takes the liability${c('sites')}</td><td>Yes${c('sites')}</td></tr>
      <tr><td>Ship-to / Bill-to Location</td><td>Default locations on purchasing documents${c('sites')}</td><td>No</td></tr>
      <tr><td>Inactive Date</td><td>When the assignment stops being active${c('sites')}</td><td>No</td></tr>
      <tr><td>Liability / Prepayment / Bill Payable Distribution</td><td>Default accounts for new invoices, prepaid expenses and future-dated payments${c('sites')}</td><td>No</td></tr>
      <tr><td>Distribution Set</td><td>Default debit accounts${c('sites')}</td><td>No</td></tr></table>`,
  flow: [['Supplier change', 'Supplier Self Service Administrator edits the profile in Supplier Portal.'], ['Check', 'No approval-required area changed → processed automatically; otherwise the whole request goes for approval.'], ['Approve', 'Approvers (Approval Management Service) approve or reject; approvers with Edit Supplier Profile Change Request can edit it.'], ['Notify', 'The submitter is told the outcome.']],
  example: `<p>Desert Logistics LLC (illustrative) updates its bank account in Supplier Portal. Payments is an area Vision Gulf requires approval for, so the whole request goes to the supplier manager, who approves it${c('pcr')}.</p>`,
  gotchas: `<ul><li>One change in an approval-required area sends the <b>whole</b> request for approval${c('pcr')}.</li><li>Autocreate Assignments may assign more BUs than you want for later sites${c('create')}.</li></ul>`,
  security: `<p>Supplier users need the Supplier Self Service Administrator job role to manage profile information${c('pcr')}.</p>`,
  takeaways: `<ul><li>Supplier → address → site → assignment → contact.</li><li>Supplier-initiated changes go through profile change request approval.</li></ul>`,
}));

FFA.topics['ap-1b-3'] = T(['imp', 'purge', 'merge', 'inact'], c => ({
  learn: `<ul><li>Importing suppliers with FBDI.</li><li>Merging duplicate suppliers and sites.</li><li>Inactivating suppliers automatically.</li></ul>`,
  concept: `<p>The Supplier Import processes create, update and delete supplier records from external systems. Load the FBDI file with Load Interface File for Import, then run each import (Import Suppliers, Import Supplier Addresses, Import Supplier Sites, Import Supplier Site Assignments, Import Supplier Contacts and others)${c('imp')}.</p>`,
  process: `<ol><li>Fill the templates. Each begins with Batch ID (to process a subset) and Import Action (Create or Update)${c('imp')}.</li>
    <li>Load the file to the interface tables (POZ_SUPPLIERS_INT, POZ_SUP_ADDRESSES_INT, POZ_SUPPLIER_SITES_INT, POZ_SITE_ASSIGNMENTS_INT…)${c('imp')}.</li>
    <li>Run the import processes with Import Options = All, New or Rejected, and Report Exceptions Only = Yes or No${c('imp')}.</li>
    <li>Read the PDF report: rejected records show the reason${c('imp')}.</li>
    <li>Clean up with Purge Supplier Interface Records (Processed, New, Rejected or All); the purge is permanent${c('purge')}.</li></ol>`,
  config: `<table><tr><th>Inactivate Suppliers parameter</th><th>What it does</th></tr>
      <tr><td>Suppliers with No Transactions</td><td>Targets suppliers with no POs, invoices or sourcing transactions in the period${c('inact')}</td></tr>
      <tr><td>Months Since Last Transaction</td><td>For example 24 = no transactions in 24 months${c('inact')}</td></tr>
      <tr><td>Paid One-Time Suppliers</td><td>Inactivates one-time suppliers who've received at least one payment${c('inact')}</td></tr>
      <tr><td>Generate inactivation list only</td><td>Review the list before inactivating${c('inact')}</td></tr></table>`,
  example: `<p>After go-live Vision India finds two records for Sunrise IT Services. The supplier manager merges the duplicate's sites into the main supplier; once all its sites are merged, the duplicate supplier becomes inactive${c('merge')}.</p>`,
  usecases: `<ul><li>Merge after an acquisition or a duplicate entry${c('merge')}.</li><li>Run Inactivate Suppliers monthly, as Oracle recommends, to reduce fraud risk${c('inact')}.</li></ul>`,
  gotchas: `<ul><li>A merge can't be undone${c('merge')}.</li><li>A supplier is merged only when all its sites have been merged${c('merge')}.</li><li>Inactivation also inactivates supplier contacts and their user accounts${c('inact')}.</li><li>Supplier numbers can contain non-numeric characters, so legacy numbers can be kept${c('imp')}.</li></ul>`,
  takeaways: `<ul><li>Load with FBDI, then run the import process for each object.</li><li>Merges are permanent; preview inactivations first.</li></ul>`,
}));

FFA.topics['ap-1b-4'] = T(['bank', 'bav', 'pcr'], c => ({
  learn: `<ul><li>Where a supplier bank account can be defined.</li><li>Domestic vs international payment rules.</li><li>What the bank account validation service checks.</li></ul>`,
  concept: `<p>To pay a supplier electronically you need a bank account in the supplier profile, at supplier, address or site level${c('bank')}.</p>`,
  process: `<ol><li>Manage Suppliers › find the supplier › Edit${c('bank')}.</li><li>Choose the level: Profile › Payments › Bank Accounts (supplier), the address's Payments tab, or the site's Payments tab${c('bank')}.</li><li>Create: account number, bank, branch (picking the branch fills the bank), IBAN for European countries, currency${c('bank')}.</li><li>Upload supporting documents; optionally add joint owners and intermediary accounts${c('bank')}.</li></ol>`,
  config: `<table><tr><th>Field</th><th>Effect</th></tr>
      <tr><td>Bank and branch</td><td>Optional for domestic check payments; required for electronic international payments${c('bank')}</td></tr>
      <tr><td>Allow international payments</td><td>Only selectable with bank and branch; without it no international payments are created${c('bank')}</td></tr>
      <tr><td>Currency</td><td>Set: used only for that currency. Blank: multicurrency account${c('bank')}</td></tr>
      <tr><td>IBAN</td><td>Validated by the account's country${c('bank')}</td></tr></table>`,
  example: `<p>Vision Gulf pays Desert Logistics in AED from a UAE bank: domestic. When Vision US pays the same supplier's UAE account from a US bank, the countries differ, so it's international: the account needs bank, branch and Allow international payments${c('bank')}.</p>`,
  gotchas: `<ul><li>Promoting a prospective supplier with no active bank account or assignment gives an error when that requirement is used${c('bank')}.</li><li>The validation service (a paid partner-bank service) shows Verified, Failed or Inconclusive, but the status is informational and doesn't stop processing${c('bav')}.</li></ul>`,
  security: `<p>Bank account changes made by suppliers in Supplier Portal are profile change requests, subject to the buying organization's approval${c('pcr')} (1B.2).</p>`,
  takeaways: `<ul><li>Bank accounts at supplier, address or site level.</li><li>International = different countries; needs bank, branch and the international flag.</li></ul>`,
}));

FFA.topics['ap-1b-5'] = T(['reg', 'tin'], c => ({
  learn: `<ul><li>How suppliers register: self-service and internal.</li><li>Prospective vs spend authorized suppliers.</li><li>Sharing one taxpayer ID across related suppliers.</li></ul>`,
  concept: `<p>Companies can ask to become suppliers through <b>supplier registration</b>, either themselves (external) or through an employee (internal). A registration is either <b>prospective</b> (negotiation and qualification only, no financials) or <b>spend authorized</b> (all transactions, including invoices and payments)${c('reg')}.</p>`,
  process: `<ol><li>External: send the registration URL from Configure Procurement Business Function (Procurement offering, Procurement Foundation)${c('reg')}.</li><li>The supplier verifies their email with a one-time access code, enters company, contacts, addresses, bank accounts and more, and submits${c('reg')}.</li><li>The buying organization reviews and approves the request${c('reg')}.</li></ol>`,
  config: `<p><b>Taxpayer ID sharing</b>: with the Allow Taxpayer ID Sharing Across Suppliers feature opted in, suppliers in the same parent-child hierarchy can share one taxpayer ID. Set the Parent Supplier first, then on Profile › Income Tax set Taxpayer Country and Taxpayer ID to match the parent and confirm${c('tin')}.</p>`,
  example: `<p>An illustrative Vision US supplier has two legal subsidiaries billing separately but reporting under the parent's taxpayer ID. The supplier manager links them as children and shares the ID, which Oracle says improves tax reporting and payment processing${c('tin')}.</p>`,
  gotchas: `<ul><li>Payables can only invoice and pay spend authorized suppliers; prospective suppliers have no financial transactions${c('reg')}.</li><li>When creating a child that will share the ID, leave Taxpayer ID empty on Create Supplier${c('tin')}.</li></ul>`,
  takeaways: `<ul><li>Prospective → spend authorized before Payables can transact.</li><li>Shared taxpayer ID needs the opt-in and a parent-child hierarchy.</li></ul>`,
}));
})();
