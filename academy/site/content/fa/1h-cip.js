// Section 1H (Construction in process): fa-1h-1.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const A = t => S('faalm', t);
const SRC = {
  cip: A('Construction-in-Process Assets'),
  cap: A('How can I capitalize a CIP asset?'),
  rev: A('How can I reverse capitalize an asset that should not have been capitalized?'),
  slt: A('Transfer Source Lines from CIP Assets to Capitalized Assets'),
};

FFA.topics['fa-1h-1'] = T(['cip', 'cap', 'rev', 'slt'], c => ({
  learn: `<ul><li>What a [[CIP asset|CIP asset]] is and how its cost builds up.</li><li>Capitalizing a CIP asset when it goes into service.</li><li>Reversing a capitalization made in error.</li></ul>`,
  usecases: `<ul><li>Vision India builds a new warehouse over 14 months, collecting materials and labour invoices.</li><li>Vision US capitalized a server room early and must undo it in the same month.</li></ul>`,
  concept: `<p>A CIP asset is one you build over time that isn't yet in service. You add costs as you incur them, such as materials and labour. CIP assets don't depreciate. When the asset is complete you place it in service and it starts depreciating${c('cip')}.</p>
    <p>Track CIP detail in Oracle Project Costing, or in Assets using the asset key, for example by project name. If you use Project Costing you don't also need to track it in Assets${c('cip')}.</p>
    <p>CIP assets can be copied automatically to a tax book. They then capitalize there when the corporate asset capitalizes, even if the books are in different periods. You can't transact on CIP assets directly in the tax book${c('cip')}.</p>`,
  process: `<ol><li>Add the CIP asset and its source lines as costs arrive (see 1B).</li>
    <li><b>Capitalize:</b> Capitalize CIP Assets panel tab. Search, select the asset and click Capitalize${c('cap')}.</li>
    <li><b>Reverse capitalize:</b> same tab. Search for the capitalized asset, select it (or several) and click Reverse Capitalize${c('rev')}.</li>
    <li>To capitalize only part of the CIP cost, transfer source lines from the CIP asset to a capitalized asset (see 1C.2)${c('slt')}.</li></ol>`,
  accounting: `<p>On capitalization Assets${c('cip')}:</p><ul><li>changes the asset type from CIP to Capitalized;</li><li>sets the date placed in service to the date you enter;</li><li>sets the cost to the sum of the source lines;</li><li>defaults the depreciation rules from the category;</li><li>creates an addition, or converts the CIP addition to an addition if added this period.</li></ul>
    <p>Reverse capitalization does the opposite. The type goes back to CIP. The addition becomes an addition-and-void (prior-period additions) or a CIP addition (current-period additions). A CIP reverse transaction is created for assets capitalized in a prior period. The date placed in service doesn't change${c('cip')}.</p>
    <p>⚠ Unverified — field knowledge: in GL, capitalizing moves the balance from the CIP cost account to the asset cost account of the category.</p>`,
  config: `<table><tr><th>Setting</th><th>Effect</th></tr>
    <tr><td>Asset key</td><td>Groups CIP assets, for example by project${c('cip')}</td></tr>
    <tr><td>Copy CIP assets to the tax book</td><td>New CIP assets are added to the tax book automatically. Switching it off later leaves copied assets in place${c('cip')}</td></tr></table>`,
  flow: [['CIP asset', 'Costs added as source lines'], ['No depreciation', 'Not in service'], ['Capitalize', 'Type Capitalized; in-service date; rules from category'], ['Depreciation starts', 'Next run']],
  example: `<p>Vision India finishes its warehouse in March. On Capitalize CIP Assets it selects the asset and clicks Capitalize. The cost becomes the sum of 40 source lines, the type changes to Capitalized and March depreciation starts${c('cap')}${c('cip')}.</p>`,
  gotchas: `<ul><li>Reverse capitalize only in the period you capitalized, and only if no other transaction was done on the asset${c('cip')}.</li>
    <li>If the corporate and tax fiscal years differ, the tax book may capitalize in a different fiscal year${c('cip')}.</li></ul>`,
  reports: `<p>The asset's Transactions on Asset Inquiry show the CIP addition, the addition and any CIP reverse (see 1N.1)${c('cip')}.</p>`,
  security: `<p>Asset books are secured by book; see 1A.1.</p>`,
  takeaways: `<ul><li>CIP doesn't depreciate until capitalized.</li><li>Capitalize sets cost, date and rules.</li><li>Reverse only in the same period with no other transactions.</li></ul>`,
}));
})();
