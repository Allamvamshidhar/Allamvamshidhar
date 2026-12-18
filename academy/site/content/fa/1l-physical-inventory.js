// Section 1L (Physical inventory): fa-1l-1.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const A = t => S('faalm', t);
const SRC = {
  ov: A('Overview of Physical Inventory'),
  imp: A('How Physical Inventory Interface Import Data Is Processed'),
  st: A('How Physical Inventory Posting Statuses Are Set'),
  proc: A('Process Physical Inventory Data'),
  cmp: A('How Physical Inventory Comparison Data Is Processed'),
  fix: A('Physical Inventory Corrective Actions'),
};

FFA.topics['fa-1l-1'] = T(['ov', 'imp', 'st', 'proc', 'cmp', 'fix'], c => ({
  learn: `<ul><li>Why you count assets and compare the count with the book.</li><li>Loading count data and running the comparison.</li><li>Reading each status and fixing the differences.</li></ul>`,
  usecases: `<ul><li>Vision India's auditors ask for proof that its Hyderabad laptops exist.</li><li>Vision US finds desks in a different room from the one in the book.</li></ul>`,
  concept: `<p>Physical inventory confirms that assets exist and are in use. You record each asset's location, units and employee, compare that with the book, and reconcile the differences${c('ov')}.</p>
    <ul><li>Only assets with <b>In physical inventory</b> ticked are compared${c('ov')}.</li>
    <li>Each count row needs a unique identifier: asset number, tag number or serial number. The comparison tries them in that order${c('ov')}${c('cmp')}.</li>
    <li>Location and units are always compared; employee number and name are compared if entered${c('ov')}.</li>
    <li>Without any identifier, the process tries description, category, asset key, model number and manufacturer${c('cmp')}.</li></ul>`,
  process: `<ol><li>Enable Allow Physical Inventory on the book, and tick In Physical Inventory on the assets${c('imp')}.</li>
    <li>Load the count with either method${c('proc')}:<ul><li><b>Spreadsheet:</b> Manage Physical Inventory > Enter, choose the book and a unique inventory name, then fill the ADFdi sheet and click Submit.</li><li><b>FBDI:</b> fill FA_INVENTORY_INT in the Physical Inventory Interface template, then run Load Interface File for Import.</li></ul></li>
    <li>Run Asset Physical Inventory Comparison for the book and inventory name. It compares only rows in status New${c('imp')}${c('cmp')}.</li>
    <li>On Manage Physical Inventory, check the statuses. Select a row and click Review to open it in the spreadsheet${c('imp')}.</li>
    <li>Fix differences, set the rows back to New and compare again${c('fix')}.</li></ol>`,
  accounting: `<p>The comparison creates no accounting. Corrections are ordinary transfers, retirements, reinstatements or additions. Rectify difference creates a draft mass transaction to post, and those transactions carry the accounting${c('st')}${c('fix')}.</p>`,
  config: `<table><tr><th>Status</th><th>Meaning</th></tr>
    <tr><td>New</td><td>Ready to compare${c('st')}</td></tr>
    <tr><td>Fully matched</td><td>Count agrees with the book. The inventory date is stamped on the asset${c('st')}</td></tr>
    <tr><td>Difference</td><td>Location, units or employee differ${c('st')}</td></tr>
    <tr><td>Asset not in book</td><td>No unique asset found${c('st')}</td></tr>
    <tr><td>Noninventory asset</td><td>The asset isn't marked In Physical Inventory${c('st')}</td></tr>
    <tr><td>Multiple matches</td><td>More than one asset matched${c('st')}</td></tr>
    <tr><td>Rectify difference / Transaction pending</td><td>You request a fix; a draft mass transaction is created. After posting it, set New and compare again${c('st')}</td></tr>
    <tr><td>Delete</td><td>Remove a wrong count row${c('st')}</td></tr></table>`,
  flow: [['Count', 'Location, units, employee'], ['Load', 'Spreadsheet or FBDI, status New'], ['Compare', 'Asset Physical Inventory Comparison'], ['Fix', 'Transfer, retire, add'], ['Recompare', 'Status New again']],
  example: `<p>Vision US's book shows a computer in room 549, but the count finds it in room 346. The comparison returns Difference. Vision US either transfers the asset to room 346 or moves the computer back${c('ov')}${c('fix')}.</p>`,
  gotchas: `<ul><li>Fewer units counted than booked: retire the units or the asset. More counted: create an assignment, reinstate retired units or add new assets${c('fix')}.</li>
    <li>Group assets can't be in physical inventory (see 1I.1).</li>
    <li>If the comparison ends in error or warning, read the log for the failing rows${c('imp')}.</li></ul>`,
  reports: `<p>Results are on Manage Physical Inventory, and in the Reconcile Physical Inventory spreadsheet${c('imp')}${c('cmp')}.</p>`,
  security: `<p>Asset books are secured by book; see 1A.1.</p>`,
  takeaways: `<ul><li>Only In physical inventory assets are compared.</li><li>Identifiers in order: asset number, tag, serial.</li><li>Fix, set New, compare again.</li></ul>`,
}));
})();
