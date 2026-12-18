// Section 1B (Accounting rules), part 1: sla-1b-1, sla-1b-2.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const I = t => S('faisl', t);
const SRC = {
  am: I('Accounting Method'),
  amc: I('Create an Accounting Method'),
  rs: I('Subledger Journal Entry Rule Set'),
  rsc: I('Create a Journal Entry Rule Set'),
  jl: I('Journal Line Rules'),
  jlc: I('Create a Journal Line Rule'),
};

FFA.topics['sla-1b-1'] = T(['am', 'amc'], c => ({
  learn: `<ul><li>What an [[Accounting method|accounting method]] groups, and why its status matters.</li><li>How to change a predefined method safely.</li><li>Assigning a method to a ledger.</li></ul>`,
  usecases: `<ul><li>Vision US needs its own Payables invoice accounting, so it replaces one rule set assignment in the method its ledger uses.</li><li>Vision India's secondary ledger needs a different method from its primary.</li></ul>`,
  concept: `<p>An accounting method groups journal entry rule sets, one per event class or event type, so a whole set of accounting treatments is assigned to a ledger at once. Different methods on related ledgers give different accounting representations${c('am')}.</p>
    <p>You can build top-down (method first, then the rules it needs) or bottom-up (rules first, then assign them)${c('am')}.</p>
    <p>A new method is <b>Incomplete</b>. It becomes Incomplete again whenever a component of an assigned rule changes. Create Accounting uses only methods with active rule set assignments${c('am')}.</p>`,
  process: `<ol><li>Accounting method page: Create; enter name, short name and optionally the chart of accounts${c('amc')}.</li>
    <li>In Journal Entry Rule Set Assignments, add the event class, event type and rule set${c('amc')}.</li>
    <li>Click Activate in the Assignments region, then Save and Close${c('amc')}.</li>
    <li>Assign the method to the ledger: Specify Ledger Options, Subledger Accounting region, select the method${c('amc')}.</li></ol>`,
  accounting: `<p>The method decides which rule set, and so which accounts, each event in that ledger uses${c('am')}.</p>`,
  config: `<table><tr><th>Rule</th><th>Effect</th></tr>
    <tr><td>Method has a chart of accounts</td><td>Only ledgers with that chart can use it; rule sets must use the same chart or none${c('am')}</td></tr>
    <tr><td>Method has no chart of accounts</td><td>Any ledger can use it${c('am')}</td></tr>
    <tr><td>Change a predefined method</td><td>End-date the existing assignment and add a new one with a start date${c('am')}</td></tr>
    <tr><td>Activation</td><td>From the method page, or the Activate Subledger Journal Entry Rule Set Assignments process${c('am')}</td></tr></table>`,
  flow: [['Rules', 'Line, account, description'], ['Rule set', 'Per event class or type'], ['Method', 'Groups rule sets'], ['Activate', 'Status complete'], ['Ledger', 'Assigned method']],
  example: `<p>Vision US copies the predefined Payables invoice rule set and changes one account rule. In its method it end-dates the old invoice assignment, adds the copy from 1 January, and activates. Until it activates, the method stays Incomplete and can't be used to create accounting${c('am')}.</p>`,
  gotchas: `<ul><li>Editing any rule used by an assigned rule set makes the method Incomplete; reactivate the assignments${c('am')}.</li>
    <li>A method tied to one chart of accounts can't be assigned to a ledger with another chart${c('am')}.</li></ul>`,
  reports: `<p>The Create Accounting execution report shows events that failed; see 1C.1.</p>`,
  security: `<p>Setup task; see 2A.1.</p>`,
  takeaways: `<ul><li>Method = set of rule sets for a ledger.</li><li>Change predefined methods by end-dating assignments.</li><li>Always activate after a change.</li></ul>`,
}));

FFA.topics['sla-1b-2'] = T(['rs', 'rsc', 'jl', 'jlc'], c => ({
  learn: `<ul><li>What a journal entry rule set holds at header and line level.</li><li>Journal line rules: side, accounting class, conditions and merge.</li><li>Copying from a corresponding line and business flows.</li></ul>`,
  usecases: `<ul><li>Vision India wants a tax line only when an invoice has tax.</li><li>Vision US wants debit and credit lines to the same account netted into one line.</li></ul>`,
  concept: `<p>A <b>journal entry rule set</b> defines the complete journal for an event class or type. Oracle predefines rule sets for every subledger; to change one, copy it, rename it and modify the copy and its assignments${c('rs')}.</p>
    <ul><li><b>Header</b>: accounting date (required), accrual reversal accounting date and description rule${c('rs')}.</li>
    <li><b>Lines</b>: journal line rule, account rule (account combination or segment), line description rule and supporting references${c('rs')}.</li></ul>
    <p>One journal is created per event per ledger${c('rs')}.</p>
    <p>A <b>journal line rule</b> belongs to an event class and sets the side (Debit, Credit, Gain or Loss), the accounting class, conditions and options${c('jl')}. A Payables invoice credits liability; its payment needs a separate rule that debits it${c('jl')}.</p>`,
  process: `<ol><li>Create journal line rules: name, short name, event class, side and accounting class; repeat for the other side${c('jlc')}.</li>
    <li>Create the rule set: name, event class and type, chart of accounts and header description rule${c('rsc')}.</li>
    <li>Add credit and debit lines, each with its line rule, account combination rule, description rule and optional segment rule${c('rsc')}.</li>
    <li>Add supporting references, Save, then Actions > Activate${c('rsc')}.</li>
    <li>Assign the rule set in the accounting method (see 1B.1).</li></ol>`,
  accounting: `<p>Accounting classes label lines; for a validated Payables invoice, Item Expense and Liability${c('jl')}. Switch Debit and Credit puts a negative amount on the opposite side as a positive amount${c('jl')}.</p>`,
  config: `<table><tr><th>Merge Matching Lines</th><th>Result</th></tr>
    <tr><td>All</td><td>Matching DR and CR lines net into one line${c('jl')}</td></tr>
    <tr><td>Debit or Credit</td><td>Merged separately by side; may leave both a DR and a CR line${c('jl')}</td></tr>
    <tr><td>No</td><td>Never merged${c('jl')}</td></tr></table>
    <table><tr><th>Link Journal Lines</th><th>Use</th></tr>
    <tr><td>None</td><td>The line doesn't depend on another entry${c('jl')}</td></tr>
    <tr><td>Copy from corresponding line</td><td>Copy the account or a segment from the single offsetting line, for example the balancing segment${c('jl')}</td></tr>
    <tr><td>Business flow</td><td>Keep account, rate and supporting references from the related transaction, such as invoice to payment. Not available in Accounting Hub${c('jl')}</td></tr></table>`,
  flow: [['Event', 'Class and type'], ['Line rules', 'Conditions true?'], ['Account rules', 'Accounts'], ['Description rules', 'Text'], ['Journal', 'One per event per ledger']],
  example: `<p>Vision India's invoice tax line rule has the condition Line Type = Tax, Oracle's own example. An invoice with no tax gets no tax line${c('jl')}. Vision US sets Merge Matching Lines = All on a clearing line rule, so a debit and a credit to the same account and class net to one line${c('jl')}.</p>`,
  gotchas: `<ul><li>If no line rule's condition is true, no journal is created and the event is still set to Processed${c('jl')}.</li>
    <li>Constants in conditions can't contain " , &amp; | ( ) or '. ABC (123) is invalid${c('jl')}.</li>
    <li>Copy from corresponding line works only with exactly one offsetting line${c('jl')}.</li>
    <li>Subledger gain or loss amounts apply to the primary ledger only; they aren't converted to reporting currencies or nonvaluation secondary ledgers${c('jl')}.</li>
    <li>Sources used in description or account rules must be assigned to the rule set's event class${c('rs')}.</li></ul>`,
  reports: `<p>Use the journal reports in 1C.5 to see merged lines and accounting classes.</p>`,
  security: `<p>Setup task; see 2A.1.</p>`,
  takeaways: `<ul><li>Rule set = header + lines for one event class or type.</li><li>Line rule = side, class, conditions, merge.</li><li>Never edit predefined rule sets: copy them.</li></ul>`,
}));
})();
