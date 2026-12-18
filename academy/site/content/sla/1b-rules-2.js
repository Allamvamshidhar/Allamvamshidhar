// Section 1B (Accounting rules), part 2: sla-1b-3, sla-1b-4.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const I = t => S('faisl', t);
const SRC = {
  ar: I('Account Rules'),
  ard: I('How You Define Account Rules'),
  arc: I('Create Account Rules and Mapping Set'),
  ms: I('Mapping Sets'),
  msd: I('How You Define Mapping Sets'),
  msi: I('Import Subledger Accounting Mappings'),
  msx: S('faiac', 'How can I use a mapping set across subledger applications?'),
};

FFA.topics['sla-1b-3'] = T(['ar', 'ard', 'arc'], c => ({
  learn: `<ul><li>The three account rule types and four value types.</li><li>How a segment rule overrides one segment of an account rule.</li><li>Conditions, priorities, alternate and suspense accounts.</li></ul>`,
  usecases: `<ul><li>Vision US wants the standard Payables liability account, but with the cost center taken from a condition for one business unit.</li><li>Vision India wants a constant account for one event and a derived account for another.</li></ul>`,
  concept: `<p>Account rules decide the account on each journal line, optionally under conditions${c('ar')}.</p>
    <ul><li><b>Account combination</b>: the whole account, for example the full supplier liability account${c('ar')}.</li>
    <li><b>Segment</b>: one segment, such as company or cost center${c('ar')}.</li>
    <li><b>Value set</b>: for rules shared across charts of accounts whose segments use the same value set${c('ard')}.</li></ul>
    <p>Each rule line gets its value from a <b>Source</b> (an account source), a <b>Constant</b> (simplest), a <b>Mapping set</b>, or <b>another Account rule</b>${c('ard')}.</p>
    <p><b>Combining rules</b>: assign an account combination rule and a segment rule to the same line. The segment rule overrides that segment. If none of the segment rule's conditions is met, the account rule's segment stays${c('ar')}.</p>
    <p><b>Priorities</b>: each rule detail line can have a condition. Create Accounting checks them in priority order and uses the first one that is met${c('ar')}.</p>`,
  process: `<ol><li>Manage Account Rules > Create: name, short name, chart of accounts and rule type${c('arc')}.</li>
    <li>In Rules, add lines with value type and value, for example Constant with a full account${c('arc')}.</li>
    <li>For a segment rule: Rule Type Segment, pick the segment, then Value Type Mapping Set or another type${c('arc')}.</li>
    <li>Add conditions to lines where needed, and order them by priority${c('ar')}.</li>
    <li>Assign the rules to lines in the journal entry rule set (see 1B.2) and reactivate the accounting method (1B.1).</li></ol>`,
  accounting: `<p>If the derived account is end-dated on or before the accounting date and GL has an alternate account, the alternate is used. The original is kept on the line for audit${c('ar')}.</p>`,
  config: `<table><tr><th>Rule type</th><th>Chart of accounts</th><th>Note</th></tr>
    <tr><td>Account combination</td><td>Required for constants${c('ard')}</td><td>Constant, source, mapping set or account rule</td></tr>
    <tr><td>Segment</td><td>Required for constants; without a chart, works by segment qualifier${c('ard')}</td><td>Overrides one segment</td></tr>
    <tr><td>Value set</td><td>None</td><td>Shared across charts using the same value set${c('ard')}</td></tr></table>`,
  flow: [['Line', 'Journal line rule'], ['Account rule', 'Priority 1, 2, …'], ['Segment rule', 'Overrides one segment'], ['Validate', 'Alternate or suspense'], ['Account', 'On the journal']],
  example: `<p>Vision US uses Oracle's predefined Payables liability rule for the whole account. It adds a segment rule for the cost center with one condition that picks out one business unit (⚠ Unverified — field knowledge: which business unit source is available for the condition depends on the event class; check the sources list). For that business unit the cost center is replaced; for others no condition is met, so the full account rule stands${c('ar')}.</p>`,
  gotchas: `<ul><li>Account rule references can go only two levels deep; a third level fails at compile or activation${c('ar')}.</li>
    <li>An invalid alternate account leaves the journal Invalid. Submitting Create Accounting with the process event parameter set to Invalid Account replaces invalid accounts with the ledger's suspense account${c('ar')}.</li>
    <li>To share a rule across applications, every source it uses must be available to the event class${c('ar')}.</li>
    <li>Constants in conditions can't contain " , &amp; | ( ) or '${c('ar')}.</li></ul>`,
  reports: `<p>Check derived accounts in the journal reports and Account Analysis (1C.5).</p>`,
  security: `<p>Setup task; see 2A.1.</p>`,
  takeaways: `<ul><li>Three types: account, segment, value set.</li><li>Segment rules override; no condition met means no override.</li><li>Max two levels of rule references.</li></ul>`,
}));

FFA.topics['sla-1b-4'] = T(['ms', 'msd', 'msi', 'msx', 'arc'], c => ({
  learn: `<ul><li>When to use a [[Mapping set|mapping set]] instead of account rule conditions.</li><li>Output types, inputs, wildcards and defaults.</li><li>Loading large mappings by import.</li></ul>`,
  usecases: `<ul><li>Vision US sends each supplier type to its own expense account.</li><li>Vision India maps region names to a region segment code.</li></ul>`,
  concept: `<p>A mapping set turns input values into an output account, segment or value set value. It is simpler than complex account rule conditions${c('ms')}.</p>
    <ul><li>Up to 10 transaction or reference attributes as inputs${c('ms')}.</li>
    <li>A default output for unmatched inputs${c('ms')}.</li>
    <li>Wildcards (*) to ignore an input for some rows${c('ms')}.</li>
    <li>Enter rows on the page, or export a spreadsheet and import it${c('ms')}.</li></ul>
    <p>The account rule that uses the mapping set fills the account or segment with the output${c('msd')}.</p>`,
  process: `<ol><li>Manage Mapping Sets > Create: name, short name and output type${c('arc')}.</li>
    <li>Select and add the input sources, chosen from the event class where the set will be used${c('arc')}${c('msd')}.</li>
    <li>Enter the chart of accounts and segment (for segment output), then the mappings; mark one row as default with Set Default${c('arc')}${c('msd')}.</li>
    <li>Create a segment or account rule with Value Type Mapping Set and assign it in the rule set${c('arc')}.</li>
    <li>Over 2,000 rows: use the Subledger Accounting Mappings Import template, Load Interface File for Import, then the Import Accounting Setup process${c('msi')}.</li></ol>`,
  accounting: `<p>Oracle's example: Services maps to 01-100-6120-000 and Consulting to 01-400-6110-000. A Manufacturing supplier invoice gets no account unless there's a default row or another rule priority${c('msd')}.</p>`,
  config: `<table><tr><th>Output type</th><th>Can be used by</th></tr>
    <tr><td>Account combination</td><td>Account combination rule with no chart, or the same chart${c('msd')}</td></tr>
    <tr><td>Segment</td><td>Segment rule with the same chart and segment, or no chart with a matching segment label${c('msd')}</td></tr>
    <tr><td>Value set</td><td>Value set rule with the same value set, or a segment rule whose segment uses that value set${c('msd')}</td></tr></table>`,
  flow: [['Source value', 'Up to 10 inputs'], ['Mapping rows', 'Specific first, * for any'], ['Default row', 'If nothing matches'], ['Account rule', 'Value type Mapping Set'], ['Journal line', 'Account or segment']],
  example: `<p>Vision US creates a mapping set on Supplier Type with output type Account Combination, using Oracle's rows (Services, Consulting) and a default row for every other type. A rule with Value Type Mapping Set is assigned to the Payables expense line. Invoices from any supplier type now get an account${c('msd')}${c('arc')}.</p>
    <p>Oracle's region example: East → 01, South → 02, West → 03 for a Region segment${c('ms')}.</p>`,
  gotchas: `<ul><li>No match and no default: the segment comes from the account combination rule if one is assigned, otherwise an exception is raised${c('msd')}.</li>
    <li>Once an input is *, every later input in that row must be * too. Don't leave inputs blank${c('msd')}.</li>
    <li>Changing mapping rows needs no reactivation of the method; just run Create Accounting to test${c('msd')}.</li>
    <li>Input values must match the lookup code or value set value exactly${c('msd')}.</li>
    <li>A mapping set can't be used by another subledger application. Use setup export and import to copy it${c('msx')}.</li>
    <li>Import: short name in upper case, dates YYYY-MM-DD, Default Mapping only blank, N or Y, one default row. If any row fails to load, all loaded rows are deleted so you can fix and resubmit${c('msi')}.</li></ul>`,
  reports: `<p>The Import Accounting Setup output lists the uploaded files and any errors${c('msi')}.</p>`,
  security: `<p>To upload mappings without the implementation consultant role, give a role the Manage Subledger Mapping Sets and Manage Subledger Mapping Set Value privileges, plus FSCM Load Interface Administration${c('msi')}.</p>`,
  takeaways: `<ul><li>Mapping set = input values → output.</li><li>Always add a default row.</li><li>No reactivation after editing rows.</li></ul>`,
}));
})();
