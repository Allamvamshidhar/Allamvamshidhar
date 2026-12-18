// Section 1B (Accounting rules), part 3: sla-1b-5, sla-1b-6, sla-1b-7.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const I = t => S('faisl', t), U = t => S('fausl', t);
const SRC = {
  dr: I('Description Rules'),
  drc: I('Create Description Rules and a User-Defined Formula'),
  cond: I('Examples of Creating Condition'),
  udf: I('Create a User-Defined Formula'),
  udfm: I('Manage User-Defined Formulas'),
  sr: I('Supporting References'),
  src: I('Create Supporting References'),
  sra: I('Assign Supporting References'),
  srv: I('View and Delete Supporting Reference Assignments'),
  srcon: U('Considerations for Supporting Reference Assignments'),
  srib: U('Adjust Supporting Reference Initial Balances'),
  aaa: I('Accounting Attribute Assignments'),
  acu: I('Accounting Class Usages'),
};

FFA.topics['sla-1b-5'] = T(['dr', 'drc', 'cond', 'udf', 'udfm'], c => ({
  learn: `<ul><li>Building journal descriptions from literals and sources.</li><li>Writing conditions with sources, segments and AND/OR.</li><li>User-defined formulas and where they can be used.</li></ul>`,
  usecases: `<ul><li>Vision US wants "Intercompany Invoice" plus the invoice number on intercompany invoice journals.</li><li>Vision India wants a monthly accrual that builds up through the quarter.</li></ul>`,
  concept: `<p>A <b>description rule</b> sets the content and order of a journal header or line description, from literals and sources, optionally under a condition${c('dr')}. Oracle's example: the literal "Loan Origination Date" plus the source Origination Date gives "Loan Origination Date 11/01/11"${c('dr')}.</p>
    <p>A <b>user-defined formula</b> derives a number, text or date from sources, functions and conditions. You can use it in journal line rules, account rules, mapping sets, description rules and supporting references${c('udfm')}.</p>
    <p><b>Conditions</b> combine sources, segments, operators and values with AND or OR. For an account source you must name a segment, or All for the full account${c('cond')}.</p>`,
  process: `<ol><li>Manage User-Defined Formulas > Create: name, data type and event class${c('udf')}.</li>
    <li>Build the expression with Insert Function (for example IF THEN ELSE and Concatenate) and Source; Validate, Save, then Actions > Change Status > Activate${c('udf')}.</li>
    <li>Manage Description Rules > Create: in Description Details, type literals and insert sources or the formula${c('drc')}.</li>
    <li>Assign the description rule at header or line level in the journal entry rule set (see 1B.2)${c('drc')}.</li></ol>`,
  accounting: `<p>Oracle's accrual formula: "Fund Balance" / 3 * "Month Number in the Quarter", assigned to Entered Amount. With a fund balance of 1,200 the accruals are 400, 800 and 1,200, each reversed the next month${c('udfm')}.</p>`,
  config: `<table><tr><th>Formula syntax</th><th>Rule</th></tr>
    <tr><td>Sources</td><td>In double quotes${c('udfm')}</td></tr>
    <tr><td>Constants</td><td>In single quotes${c('udfm')}</td></tr>
    <tr><td>Dates</td><td>YYYY-MON-DD${c('udfm')}</td></tr>
    <tr><td>Functions</td><td>Concatenate, Substring, ToText, FirstDayOfMonth, AddMonth, Round, NumberOfGLPeriod and others${c('udfm')}</td></tr></table>`,
  flow: [['Sources', 'Event class'], ['Formula', 'Optional'], ['Description rule', 'Literals + sources'], ['Rule set', 'Header or line'], ['Journal', 'Description text']],
  example: `<p>Oracle's formula: IF "Project Number" IS NOT NULL AND "Invoice Date" >= '2015-Jan-01' THEN project number + invoice number, ELSE supplier name + invoice number. Vision US uses the same pattern: project invoices dated after the cut-off show the project number in the description; others show the supplier name${c('udfm')}.</p>`,
  gotchas: `<ul><li>A reversal copies the original header and line descriptions${c('dr')}.</li>
    <li>A formula that uses ToText can't be used in a rule condition${c('udfm')}.</li>
    <li>User-defined formulas aren't supported in Transaction Account Builder${c('udf')}.</li>
    <li>A source used in several subledgers shows a suffix such as (Payable, S, S): owner, system or application source, source or formula${c('cond')}.</li>
    <li>Description rule sources must be assigned to the rule set's event class${c('dr')}.</li></ul>`,
  reports: `<p>Descriptions appear on subledger journals and, depending on summarization, in GL (see 2A.1).</p>`,
  security: `<p>Setup task; see 2A.1.</p>`,
  takeaways: `<ul><li>Description = literals + sources.</li><li>Formulas work in five rule components, not in TAB.</li><li>Activate formulas before use.</li></ul>`,
}));

FFA.topics['sla-1b-6'] = T(['sr', 'src', 'sra', 'srv', 'srcon', 'srib'], c => ({
  learn: `<ul><li>What supporting references store and when to use them.</li><li>With and without balances, and their limits.</li><li>Assigning them to journal line rules and loading initial balances.</li></ul>`,
  usecases: `<ul><li>Vision US wants receivables balances by salesperson without adding a salesperson segment.</li><li>Vision India needs to reconcile journal lines back to supplier invoices.</li></ul>`,
  concept: `<p>Supporting references store extra source values on subledger journal lines. Use them to report, reconcile back to the source, or keep balances by attributes that aren't in the chart of accounts${c('sr')}${c('srcon')}.</p>
    <p>Define one once and link one source per event class to it, so the same reference collects values from different subledgers${c('sr')}.</p>
    <ul><li><b>With balances</b>: balances by account plus reference values. Balance sheet balances carry forward to the first period of the year; profit and loss balances reset to zero. Up to 30 can be defined${c('sr')}.</li>
    <li><b>Without balances</b>: up to 30 per journal line${c('sr')}.</li></ul>`,
  process: `<ol><li>Manage Supporting References > With Balances tab > Create: name, short name and sources by subledger application${c('src')}.</li>
    <li>Assignments tab > Add Assignments: choose application and event class, then the references and journal line rules${c('sra')}.</li>
    <li>View or delete assignments on the same tab${c('srv')}.</li>
    <li>To bring in legacy balances, download the Adjust Supporting Reference Balances spreadsheet and load the initial balances${c('srib')}.</li></ol>`,
  accounting: `<p>Initial balance and adjustment journals are created in Final status but aren't transferred to GL. The offset line has no supporting reference values${c('srib')}.</p>`,
  config: `<table><tr><th>Item</th><th>Limit or rule</th></tr>
    <tr><td>References with balances</td><td>30; consider adding sources to predefined ones instead${c('sr')}</td></tr>
    <tr><td>References without balances</td><td>30 per journal line${c('sr')}</td></tr>
    <tr><td>Assignments</td><td>Only on user-defined journal entry rule sets${c('srcon')}</td></tr>
    <tr><td>Page display</td><td>Up to 1,000 assignments; narrow the search${c('srcon')}</td></tr></table>`,
  flow: [['Define', 'With or without balances'], ['Link sources', 'One per event class'], ['Assign', 'To journal line rules'], ['Account', 'Values on lines'], ['Report', 'Balances by reference']],
  example: `<p>Vision US defines a supporting reference with balances, linking salesperson from Receivables. It assigns it to its copied Receivables revenue line rule. After Create Accounting, it can report receivables balances by salesperson, Oracle's own example use${c('sr')}${c('srcon')}.</p>`,
  gotchas: `<ul><li>Supporting references cost accounting performance; use a description if you don't need balances or reports${c('sr')}.</li>
    <li>Balances aren't updated for future enterable periods until the period opens${c('sr')}.</li>
    <li>Initial balances don't migrate with configuration packages; load them in each environment${c('srib')}.</li>
    <li>Predefined rule sets can't take new assignments; copy them first${c('srcon')}.</li></ul>`,
  reports: `<p>Use the Supporting References Report (see 1C.5).</p>`,
  security: `<p>Setup task; see 2A.1.</p>`,
  takeaways: `<ul><li>Balances by dimensions outside the chart of accounts.</li><li>30 with balances; 30 without per line.</li><li>Assign only on user-defined rule sets.</li></ul>`,
}));

FFA.topics['sla-1b-7'] = T(['aaa', 'acu'], c => ({
  learn: `<ul><li>The optional accounting attributes: exchange gain or loss, reconciliation reference, control reference.</li><li>What accounting class usages are for.</li></ul>`,
  usecases: `<ul><li>Vision US wants GL clearing account reconciliation to match lines by a reference from Payables.</li><li>Vision Gulf invoices in USD and needs one exchange gain or loss line per entry.</li></ul>`,
  concept: `<p>Beyond the five required attributes (see 1A.1), optional attribute groups change how journals are built${c('aaa')}:</p>
    <ul><li><b>Exchange Gain or Loss Account</b>: used when no Gain or Loss journal line rule exists${c('aaa')}.</li>
    <li><b>Gain or Loss Reference</b>: lines with the same reference are grouped to calculate one gain or loss amount${c('aaa')}.</li>
    <li><b>Reconciliation Reference</b>: carried to GL for clearing account reconciliation${c('aaa')}.</li>
    <li><b>Control Reference</b>: header total must equal the sum of line values, or Create Accounting reports an error${c('aaa')}.</li></ul>
    <p><b>Accounting class usages</b> group accounting classes so a report or process picks only matching journal lines, for example lines that create mass additions${c('acu')}.</p>`,
  process: `<ol><li>Reconciliation reference: assign a source to the attribute for the event class on Manage Accounting Attributes${c('aaa')}.</li>
    <li>Define a journal line rule that assigns a source to Reconciliation Reference${c('aaa')}.</li>
    <li>Add that line rule to the rule set in the ledger's method and activate${c('aaa')}.</li>
    <li>Accounting class usages: Manage Accounting Class Usages; copy a predefined definition to change it${c('acu')}.</li></ol>`,
  accounting: `<p>Oracle recommends assigning a header source such as Transaction Number to Gain or Loss Reference, so each journal gets at most one gain or loss line. Assign the entered currency code instead to get one line per currency${c('aaa')}.</p>`,
  config: `<table><tr><th>Attribute</th><th>Level</th><th>Required</th></tr>
    <tr><td>Exchange Gain / Loss Account</td><td>Header</td><td>No${c('aaa')}</td></tr>
    <tr><td>Gain or Loss Reference</td><td>Line</td><td>No${c('aaa')}</td></tr>
    <tr><td>Reconciliation Reference</td><td>Line</td><td>No${c('aaa')}</td></tr>
    <tr><td>Transfer to GL Indicator</td><td>Header</td><td>No${c('aaa')}</td></tr>
    <tr><td>Multiperiod Start / End Date</td><td>Line</td><td>All or none${c('aaa')}</td></tr></table>`,
  flow: [['Source', 'Transaction value'], ['Attribute', 'Event class assignment'], ['Line rule', 'Override if needed'], ['Journal', 'Attribute filled'], ['GL / reports', 'Reconcile, gain or loss']],
  example: `<p>Vision Gulf books a USD invoice and pays it at a different rate. No Gain or Loss line rule is defined, so the Exchange Gain and Exchange Loss Account sources are used. With Transaction Number as Gain or Loss Reference, the payment journal gets one gain or loss line${c('aaa')}.</p>`,
  gotchas: `<ul><li>Create Accounting raises an exception if it can't create a gain or loss line: no Gain or Loss line rule and no source mapped, or the source is empty${c('aaa')}.</li>
    <li>Control Reference treats empty line values as zero${c('aaa')}.</li>
    <li>Predefined accounting class usage definitions can't be changed or deleted${c('acu')}.</li></ul>`,
  reports: `<p>Reports and processes that use accounting class usages read only lines in the grouped classes${c('acu')}.</p>`,
  security: `<p>Setup task; see 2A.1.</p>`,
  takeaways: `<ul><li>Reconciliation reference feeds GL clearing reconciliation.</li><li>Gain or loss reference controls how many gain or loss lines you get.</li><li>Class usages filter lines for processes.</li></ul>`,
}));
})();
