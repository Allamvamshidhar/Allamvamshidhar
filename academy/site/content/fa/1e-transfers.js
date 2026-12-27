// Section 1E (Transfers): fa-1e-1, fa-1e-2.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const A = t => S('faalm', t);
const SRC = {
  tr: A('Transfer Assets'),
  mass: A('Perform a Mass Transfer'),
  asg: A('Change Asset Assignments'),
  imp: A('How Mass Transfers Import Data Is Processed'),
  wb: A('Perform a Mass Transfer or Unit Adjustment Using an Integrated Workbook'),
  units: A('How can I adjust the number of units in an asset?'),
  how: A('How You Transfer Assets to Another Book'),
  sla: A('Subledger Accounting Rules'),
  acct: A('Accounting for Transfers Between Books'),
  acc: A('Access Requirements for Transferring Assets to Another Book'),
  pre: A('Prerequisites for Transferring Assets to Another Book'),
  gd: A('Guidelines for Transferring Assets from One Book to Another'),
  prj: A('Guidelines for Transferring Project Assets to Another Book'),
  same: A('Transfer Assets to Another Book Within the Same Ledger'),
  diff: A('Transfer Assets to Another Book in a Different Ledger'),
};

FFA.topics['fa-1e-1'] = T(['tr', 'mass', 'asg', 'imp', 'wb', 'units'], c => ({
  learn: `<ul><li>Moving an asset to a new expense account, employee or location inside the same book.</li><li>Mass transfers from the page, a spreadsheet or the FBDI template.</li><li>Changing the number of units on an asset.</li></ul>`,
  usecases: `<ul><li>A Vision India laptop moves from the Hyderabad finance team to the Pune sales team.</li><li>Vision US moves every asset at a closing office to a new location in one batch.</li><li>Vision Gulf finds an asset of 21 laptops really holds 20.</li></ul>`,
  concept: `<p>An asset's <b>assignment</b> (distribution) holds its units, depreciation expense account, employee and location. A <b>transfer</b> moves units from one assignment to another in the same [[Asset book|asset book]]: you empty the old assignment and add a new one${c('tr')}${c('units')}.</p>
    <p>You can transfer one asset on the Transfer Assets page, many assets with a <b>mass transfer</b> by location filter${c('mass')}, or upload rows with the Transfer Assets in Spreadsheet workbook${c('wb')} or the Fixed Asset Mass Transfers Import template${c('imp')}.</p>
    <p>A <b>unit adjustment</b> changes the asset's total units, for example when a count was wrong${c('units')}${c('asg')}.</p>`,
  process: `<p><b>Single transfer</b>${c('tr')}</p><ol><li>Open Transfer Assets and search for the asset.</li><li>On the current assignment, enter 0 in New Units.</li><li>Add Row with the new expense account, employee and location, and the units.</li><li>Submit.</li></ol>
    <p><b>Mass transfer</b>${c('mass')}</p><ol><li>Transfer Assets > Mass tab > Create.</li><li>Enter the book, batch name and transfer date.</li><li>Enter the selection criteria and the From and To location filters.</li><li>Save.</li></ol>
    <p><b>Unit adjustment</b>${c('units')}${c('asg')}</p><ol><li>Use Adjust Units on the asset.</li><li>Change New Units on the assignment, or Add Row for a new one.</li><li>Submit.</li></ol>
    <p><b>FBDI mass transfers</b>${c('imp')}</p><ol><li>Fill the FA_TRANSFERS_T and FA_TRANSFER_DISTS_T tabs and import.</li><li>From the Transfers infotile, Prepare the rows, set status Post, and click Save and Post Transactions. This runs Post Mass Transfers.</li></ol>`,
  accounting: `<p>A transfer reclassifies the asset's cost and reserve to the new assignment's accounts, and later depreciation is charged to the new expense account. ✓ Checked in a test instance (Dec 2026): cost and reserve reclass lines, then depreciation to the new expense account. If the book's cost and reserve accounts don't carry the cost centre, both reclass sides hit the same accounts. The 26D pages for this topic don't describe the entries. Create Accounting for Assets creates the journals (see 1A.2).</p>`,
  config: `<table><tr><th>Field</th><th>Meaning</th></tr>
    <tr><td>New Units</td><td>Units after the change; 0 empties an assignment${c('tr')}${c('units')}</td></tr>
    <tr><td>Expense account, employee, location</td><td>The assignment's new values${c('tr')}</td></tr>
    <tr><td>Transfer date</td><td>Date of a mass transfer${c('mass')}</td></tr>
    <tr><td>From / To Location Filter</td><td>Which assets a mass transfer picks up, and where they go${c('mass')}</td></tr>
    <tr><td>Import status</td><td>New, On Hold, Post, Error or Delete${c('imp')}</td></tr></table>`,
  flow: [['Find asset', 'Transfer Assets page'], ['Old assignment', 'New Units = 0'], ['New assignment', 'Add Row with account, employee, location'], ['Submit', 'Depreciation follows the new account']],
  example: `<p>Vision Gulf has one asset of 21 laptops, but a count finds 20. It uses Adjust Units to change the units from 21 to 20. It then updates the descriptive details so the record matches the floor${c('asg')}.</p>`,
  gotchas: `<ul><li>Post Mass Transfers can't run while Calculate Depreciation for the book is running or has ended in error${c('imp')}.</li>
    <li>FBDI rows that fail go to status Error. Find them with Query by Example on the status, correct them and post again${c('imp')}.</li></ul>`,
  reports: `<p>The Post Mass Transfers process log shows the rows processed${c('imp')}.</p>`,
  security: `<p>Asset books are secured by book; see 1A.1.</p>`,
  takeaways: `<ul><li>A transfer changes the assignment, not the asset or book.</li><li>Old row to 0, new row added.</li><li>Mass transfers wait for depreciation to finish.</li></ul>`,
}));

FFA.topics['fa-1e-2'] = T(['how', 'sla', 'acct', 'acc', 'pre', 'gd', 'prj', 'same', 'diff'], c => ({
  learn: `<ul><li>Moving an asset from one asset book to another, in the same ledger or a different one.</li><li>Gross method compared with Net book value method.</li><li>The setup, security and intercompany accounting it needs.</li></ul>`,
  usecases: `<ul><li>Vision US moves a machine to a sister company's book in the same ledger.</li><li>Vision India sells a server to Vision Gulf, whose book sits in another ledger. Across ledgers this is a related-party sale.</li></ul>`,
  concept: `<p>A book transfer moves an asset from a <b>source book</b> to a <b>destination book</b>. The two books can be in the same [[Ledger|ledger]] or in different ledgers${c('how')}.</p>
    <ul><li><b>Gross method:</b> a transfer-out in the source book and a transfer-in addition in the destination. The cost basis is either the source cost and reserve, or the source NBV with zero reserve${c('same')}.</li>
    <li><b>Net book value method:</b> treated as a related-party sale. It is a book transfer retirement in the source book and a transfer-in addition in the destination. It is the only method allowed across ledgers${c('same')}${c('how')}.</li></ul>
    <p>Freight, nonrecoverable tax and miscellaneous fees can be added. They are capitalized in the destination asset and included in the intercompany receivable. Removal costs are not capitalized${c('how')}.</p>`,
  process: `<p><b>Prerequisites</b>${c('pre')}</p><ol><li>Opt in to Fixed Assets Transfer Between Asset Books.</li><li>On Manage Asset Books, edit the source book and enable Allow transfer to another book.</li><li>Across ledgers only: in Manage Standard Lookups, open ORA_ERP_CONTROLLED_CONFIG and enable code FA_37408007.</li></ol>
    <p><b>Transfer</b>${c('same')}${c('diff')}</p><ol><li>Transfer Assets: select the source book and the asset, then click Transfer Asset to Another Book.</li><li>Enter the destination book, transfer type, cost basis, destination category, asset number and tag number.</li><li>Across ledgers, also enter the conversion rate type and rate, and the Reporting Currency Rate Basis.</li><li>Add the destination assignments; units must equal the source units.</li><li>Submit. This runs Post Online Assets Transactions.</li><li>On Asset Inquiry, the source asset shows zero cost and NBV. Destination Book Details shows the new asset.</li></ol>`,
  accounting: `<p>Accounting uses the <b>Book Transfer</b> event class in both books. Each book gets its own balanced entries, and intercompany receivable and payable lines are created automatically${c('how')}${c('acct')}.</p>
    <p>Oracle's Net book value example: cost 22,000.00, reserve 5,866.67, NBV 16,133.33${c('acct')}.</p>
    <table><tr><th>Book</th><th>Debit</th><th>Credit</th></tr>
    <tr><td>Source</td><td>Accumulated depreciation 5,866.67; NBV retired 16,133.33; Intercompany receivable 16,133.33</td><td>Cost 22,000.00; Proceeds of sale 16,133.33</td></tr>
    <tr><td>Destination</td><td>Cost 16,133.33 (reserve zero)</td><td>Intercompany payable 16,133.33</td></tr></table>
    <p>There's no gain or loss when the transfer is at NBV${c('gd')}.</p>
    <p><b>SLA setup:</b> the predefined Book Transfer journal entry rule set takes the receivable and payable accounts from the books' Book Controls. To fill the intercompany segment, copy the rule set and use counterparty sources such as Counterparty primary balancing segment value${c('sla')}:</p>
    <ol><li>Create an account rule of type Segment for the intercompany segment.</li><li>Use it on the Book Transfer Destination Payables and Source Receivables journal line rules.</li><li>Assign the rule set to the Book Transfer event class for the ledger's accounting method.</li><li>Activate it.</li><li>Run Update Subledger Option.</li></ol>`,
  config: `<table><tr><th>Field</th><th>Meaning</th></tr>
    <tr><td>Transfer Type</td><td>Gross method or Net book value method; across ledgers it defaults to NBV${c('same')}${c('diff')}</td></tr>
    <tr><td>Cost Basis</td><td>Cost and reserve, or Net book value. Across ledgers there is also Transfer amount, with zero reserve${c('same')}${c('diff')}</td></tr>
    <tr><td>Transfer Date</td><td>Defaults to the last day of the open period${c('same')}</td></tr>
    <tr><td>Posting Status</td><td>Post by default; set New to post later${c('same')}</td></tr>
    <tr><td>Destination Category</td><td>Keep the source category or choose another${c('same')}</td></tr>
    <tr><td>Destination Tag Number</td><td>Must be unique across all books${c('same')}</td></tr>
    <tr><td>Reporting Currency Rate Basis</td><td>Use historical rate, or Use rate as of transfer date. The second is required if reporting currencies differ${c('diff')}</td></tr></table><h3>The page, drawn</h3>${FFA.screen('Transfer Asset to Another Book', [
      ['', [['Destination Book', 'Vision Gulf corporate book'], ['Transfer Date', 'Last day of the open period', `The default${c('same')}.`],
        ['Transfer Type', 'Net book value method', `Defaults to this across ledgers and must stay${c('diff')}. Same ledger: Gross method is also allowed${c('same')}.`],
        ['Cost Basis', 'Transfer amount', `Cost and reserve of the source asset, Net book value of the source asset, or Transfer amount (across ledgers only)${c('diff')}.`],
        ['Posting Status', 'Post', `Set New to post later${c('same')}.`], ['Destination Category', 'Source category or another'],
        ['Destination Asset Number', 'Blank to generate'], ['Destination Tag Number', 'Must differ from the source tag'],
        ['Conversion Rate Type', 'A GL rate type', `Across ledgers${c('diff')}.`], ['Conversion Rate', 'Only if the type is User', `Across ledgers${c('diff')}.`]]],
      ['Destination Assignment Details', [['Units, expense account, location, employee', 'Units must equal the source units', `${c('same')}`]]]], 'Values are a Vision India to Vision Gulf example.')}`,
  flow: [['Prerequisites', 'Opt in; Allow transfer to another book'], ['Transfer Asset to Another Book', 'Type, basis, destination'], ['Post Online Assets Transactions', 'Source to zero; new asset'], ['Create accounting', 'Book Transfer event class; intercompany lines']],
  example: `<p>Vision India transfers a server to Vision Gulf's book in another ledger. The Transfer Type defaults to Net book value method. Vision India enters a conversion rate type for INR to AED and adds Vision Gulf's assignment with the same units. After posting, Vision India's asset shows zero cost. Vision Gulf has a new asset at the converted NBV with zero reserve, and intercompany entries are raised in both books${c('diff')}${c('how')}.</p>`,
  gotchas: `<ul><li>You can't transfer an asset that is:${c('gd')}<ul><li>backdated to its addition period;</li><li>carrying bonus depreciation;</li><li>revalued or impaired;</li><li>leased;</li><li>a group asset or a group member. Remove a member from its group first.</li></ul></li>
    <li>Only full transfers of capitalized assets are allowed${c('gd')}.</li>
    <li>Repeat the transfer in each tax book. Mass Copy doesn't apply to book transfers${c('gd')}.</li>
    <li>If the books have different numbers of reporting currency books, use Net book value method${c('gd')}.</li>
    <li>Project assets lose their project link. Later project cost adjustments must be posted as new source-book assets and transferred separately. Wait for the Projects tie back first${c('prj')}.</li></ul>`,
  reports: `<p>With Gross method, the cost shows in the Book Transfer column of the Cost Detail, Cost Summary, Reserve Summary and Reserve Detail reports. It is negative in the source book and positive in the destination. With Net book value method, it shows as a Retirement in the source and an Addition in the destination${c('how')}.</p>`,
  security: `<p>Asset Accountant and Asset Accounting Manager have this access. For a custom role, it needs four things${c('acc')}:</p>
    <ul><li>The privilege Transfer Fixed Asset to Another Asset Book.</li><li>A data security policy on Fixed Asset Book with the action Transfer Fixed Asset to Another Book.</li><li>Book access through Manage Asset Book Data Access for Users.</li><li>Then run Retrieve Latest LDAP Changes and Import User and Role Application Security Data.</li></ul>`,
  takeaways: `<ul><li>Across ledgers: Net book value method only, treated as a related-party sale.</li><li>The Book Transfer event class drives the intercompany entries.</li><li>Many asset types can't be transferred, so check the guidelines first.</li></ul>`,
}));
})();
