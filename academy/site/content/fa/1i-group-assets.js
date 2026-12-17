// Section 1I (Group assets): fa-1i-1.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const A = t => S('faalm', t);
const SRC = {
  dep: A('Group Asset Depreciation'),
  gd: A('Guidelines for Creating Group and Member Assets'),
  cr: A('Create a Group Asset'),
  rules: A('Specify Group Asset Rules'),
  mem: A('Add a Member Asset to a Group Asset'),
  sa: A('Add a Standalone Asset to a Group Asset'),
  tax: A('Guidelines for Copying Group Assets to the Tax Book'),
  ret: A('Adjust Retirements for Group Assets'),
};

FFA.topics['fa-1i-1'] = T(['dep', 'gd', 'cr', 'rules', 'mem', 'sa', 'tax', 'ret'], c => ({
  learn: `<ul><li>Why some regulations need assets depreciated as a pool ([[Group asset|group assets]]).</li><li>Creating a group asset and adding members.</li><li>Group rules: over-depreciation, reduction rate, tracking.</li></ul>`,
  usecases: `<ul><li>Vision India depreciates plant and machinery as a block for Indian group asset compliance.</li><li>Vision US pools telecom equipment for FCC reporting.</li></ul>`,
  concept: `<p>A <b>group asset</b> pools member assets. Depreciation parameters are set once at group level, and Calculate Depreciation usually stores one amount for the group. It supports US FCC and FERC, Canada CCA and Indian group asset reporting${c('dep')}.</p>
    <ul><li>Capitalized and CIP assets in the same corporate book can be members${c('gd')}.</li>
    <li>Group rules override the members' rules. Member transactions are amortized adjustments, and expensed adjustments aren't allowed${c('gd')}.</li>
    <li>Cost is tracked per member and summed to the group. Accumulated depreciation is tracked only for the group${c('gd')}.</li>
    <li>Group attributes can't be changed once members are added${c('gd')}.</li></ul>`,
  process: `<p><b>Create a group asset</b>${c('cr')}</p><ol><li>Add Asset: Asset Type Group, with category, description, units, expense account and location. Cost is disabled.</li><li>Enter the in-service date, which is the group's depreciation start.</li><li>Under Financial Details, set the salvage value type (Percent or Sum of member asset), method, Depreciate, prorate convention and, optionally, YTD depreciation.</li><li>Optionally set Depreciation Limit Type on Advance rules, then fill the Group Asset Rules tab and Submit.</li></ol>
    <p><b>Add a member</b>${c('mem')}</p><ol><li>Add Asset with type Capitalized or CIP and its cost.</li><li>Keep YTD Depreciation and Depreciation Reserve at 0.00, then select the Group Asset Number. Amortize is ticked automatically.</li><li>Submit.</li></ol>
    <p><b>Add an existing asset:</b> Adjust Assets > Actions > Change Group Asset. Pick the group and the amortization start date, then Submit${c('sa')}.</p>`,
  accounting: `<p>Member cost posts to GL per member when you run Create Accounting. The Group Asset Summary and Group Asset Detail reports show reserve at group level${c('gd')}.</p>
    <p>Retiring a member reduces group cost and reserve according to the retirement option${c('gd')}. Removal costs and proceeds known only later can go straight to the group with Actions > Adjust Retirement. Removal cost debits group accumulated depreciation, and proceeds credit it${c('ret')}.</p>`,
  config: `<table><tr><th>Group rule</th><th>Meaning</th></tr>
    <tr><td>Over Depreciate</td><td>Do not allow (default): reserve can't exceed recoverable cost. Allow: it can, but depreciation stops. Allow and depreciate: continues until cost is zero; rate-based methods only${c('rules')}</td></tr>
    <tr><td>Reduction Rate Percent</td><td>Reduces the depreciable basis, for the 50 percent rule in Canada and India. It applies to additions, financial transactions or retirements by option${c('rules')}</td></tr>
    <tr><td>Recapture excess reserve</td><td>Reserve may exceed recoverable cost without recognizing a gain${c('rules')}</td></tr>
    <tr><td>Limit net proceeds to cost</td><td>Only when Recognize Gain and Loss = Do not recognize${c('rules')}</td></tr>
    <tr><td>Tracking Method / Depreciate By</td><td>Calculate member asset amount, then Group method or Member method${c('rules')}</td></tr>
    <tr><td>Sum member asset depreciation to group</td><td>Group depreciation = sum of member depreciation${c('rules')}</td></tr></table>`,
  flow: [['Create group', 'Type Group; rules'], ['Add members', 'Reserve 0; amortized'], ['Depreciate', 'At group level'], ['Retire member', 'Group cost and reserve reduce']],
  example: `<p>Vision India creates a group asset for plant and machinery, with a reduction rate for the 50 percent rule. Each new machine is added as a member with zero reserve. Depreciation is calculated once for the group${c('rules')}${c('mem')}${c('dep')}.</p>`,
  gotchas: `<ul><li>A member's in-service date can't be earlier than the group's. A prior-period member is an amortized adjustment from its in-service date${c('gd')}.</li>
    <li>Units of production methods aren't allowed for groups or members${c('cr')}.</li>
    <li>A member with non-zero YTD or reserve can't be added. The Group Asset Number field is disabled${c('mem')}.</li>
    <li>Group and member assets can't be parent or child assets, and physical inventory isn't supported${c('cr')}.</li>
    <li>Different balancing segments on the group's lines need Allow intercompany member on the book${c('cr')}.</li>
    <li>If the tax book doesn't allow groups, members copy as standalone assets. Group adjustments never copy${c('tax')}.</li>
    <li>Group and member assets can't be transferred to another book (see 1E.2).</li></ul>`,
  reports: `<p>Group Asset Summary and Group Asset Detail reports${c('gd')}.</p>`,
  security: `<p>Asset books are secured by book; see 1A.1.</p>`,
  takeaways: `<ul><li>Cost per member, reserve per group.</li><li>Group rules win; member changes are amortized.</li><li>Set group attributes carefully: they lock once members exist.</li></ul>`,
}));
})();
