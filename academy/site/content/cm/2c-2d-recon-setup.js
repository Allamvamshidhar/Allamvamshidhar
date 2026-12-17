// Sections 2C (reconciliation setup) and 2D (transaction creation rules): cm-2c-1, cm-2c-2, cm-2d-1.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const I = t => S('fairp', t);
const SRC = {
  ttm: I('Overview of Transaction Type Mapping'),
  tol: I('Overview of Tolerance Rules'),
  mr: I('Reconciliation Matching Rules'),
  rs: I('Overview of Reconciliation Rules Sets'),
  tcr: I('Overview of Bank Statement Transaction Creation Rules'),
  ext: S('faofc', 'Overview of External Cash Transactions'),
};

FFA.topics['cm-2c-1'] = T(['ttm', 'tol'], c => ({
  learn: `<ul><li>Why you map cash transaction types.</li><li>How date and amount tolerances behave in manual and automatic reconciliation.</li></ul>`,
  concept: `<p><b>Transaction type mapping</b> links a cash transaction type to Payables payment methods, Receivables payment methods and Payroll payment types. Statement lines carry cash transaction types too, so matching rules can use this common attribute${c('ttm')}.</p>
    <p><b>Tolerance rules</b> set date and amount tolerances that warn or prevent when reconciliation breaches them. Amount tolerances suit foreign currency rounding, rate movements or a fee netted into the line. Date tolerances suit checks that clear days or weeks after issue${c('tol')}.</p>`,
  config: `<table><tr><th></th><th>Manual reconciliation</th><th>Automatic reconciliation</th></tr>
    <tr><td>Where assigned</td><td>Optionally on the bank account${c('tol')}</td><td>On a matching rule in the rule set${c('tol')}</td></tr>
    <tr><td>Date breach</td><td>Warning. You can still reconcile${c('tol')}</td><td>Prevents reconciliation, when the rule matches on date${c('tol')}</td></tr>
    <tr><td>Amount tolerance</td><td colspan="2">One-to-one only. In 1-M, M-1 and M-M, amounts must be equal and the amount tolerance is ignored${c('tol')}</td></tr>
    <tr><td>Difference within tolerance</td><td>—</td><td>Created automatically as an external transaction (one-to-one)${c('tol')}</td></tr></table>`,
  example: `<p>Oracle's example: with ±USD 5 and ±1% on a USD 100 line, the smaller tolerance (USD 1) applies, so the transaction must be between USD 99 and USD 101${c('tol')}. Vision US uses the same rule for card settlements.</p>`,
  gotchas: `<ul><li>No tolerance in a rule means an exact match is needed${c('tol')}.</li>
    <li>When both percentage and amount are set, the more conservative one applies${c('tol')}.</li></ul>`,
  takeaways: `<ul><li>Map transaction types so rules can match on them.</li><li>Amount tolerance: one-to-one only.</li></ul>`,
}));

FFA.topics['cm-2c-2'] = T(['mr', 'rs'], c => ({
  learn: `<ul><li>Matching rule components: sources, types, grouping, criteria, advanced criteria.</li><li>How to sequence a rule set.</li></ul>`,
  concept: `<p>Matching rules are assigned to reconciliation rule sets, and rule sets to bank accounts. Autoreconciliation then applies them${c('mr')}. A rule set is a group of matching and tolerance rules, built as a parent-child structure with sequenced rules${c('rs')}.</p>`,
  config: `<table><tr><th>Component</th><th>Values</th></tr>
    <tr><td>Transaction Sources</td><td>Payables, Receivables, Payroll, Journals, External. One or several${c('mr')}</td></tr>
    <tr><td>Matching Type</td><td>One to One, One to Many, Many to One, Many to Many, Zero Amount${c('mr')}</td></tr>
    <tr><td>Grouping Attributes</td><td>Statement lines grouped for M-1 and M-M; system transactions grouped for 1-M and M-M${c('mr')}</td></tr>
    <tr><td>Matching Criteria</td><td>Amount, Date, Reconciliation reference, Transaction type. Date, type and reference can be used only once they're grouping attributes${c('mr')}</td></tr>
    <tr><td>Advanced Matching Criteria</td><td>Extra conditions, for example Statement.Transaction Type equals ACH. Case-sensitive option. Both sides must have the same data type${c('mr')}</td></tr></table>`,
  process: `<ol><li>Put one-to-one rules ahead of other types${c('rs')}.</li>
    <li>Put rules for sources where the bank gives a reference ID first (lower sequence), and rules without reference IDs last${c('rs')}.</li>
    <li>For rejected payments, enable the opt-in <b>Automatic Reconciliation of Reject Payments</b> and set the bank transaction code's transaction type to Reversal${c('rs')}.</li></ol>`,
  example: `<p>Vision India's rule set: (10) Payables 1-1 on reconciliation reference and amount; (20) Receivables M-1 grouped by remittance batch number; (30) Journals 1-1 on amount and date with a 3-day date tolerance${c('mr')}${c('rs')}.</p>`,
  gotchas: `<ul><li>With several sources in a 1-M or M-M rule, groups can mix sources. Add Transaction Source as a grouping attribute to keep each group to one source${c('mr')}.</li>
    <li>Zero Amount rules group by transaction date and source. The transaction date becomes the cleared date${c('mr')}.</li>
    <li>On Create Reconciliation Matching Rule, the reference, date and type check boxes are disabled when the type isn't One to One${c('mr')}.</li></ul>`,
  takeaways: `<ul><li>Sequence: one-to-one and reference-based rules first.</li></ul>`,
}));

FFA.topics['cm-2d-1'] = T(['tcr', 'ext'], c => ({
  learn: `<ul><li>Creating external transactions for fees and interest from unreconciled statement lines.</li></ul>`,
  concept: `<p>Bank statement transaction creation rules find unreconciled statement lines, then create and account a transaction for them. They're used for first-notice items such as bank charges, fees and interest${c('tcr')}. The transactions created are external cash transactions${c('ext')}.</p>`,
  process: `<ol><li>Create the rules as separate objects, then assign them to the bank account on Manage Bank Account in sequence. That sequence is the account's rule set${c('tcr')}.</li>
    <li>Run autoreconciliation, then any manual reconciliation${c('tcr')}.</li>
    <li>Run the <b>Bank Statement Transaction Creation</b> program, or set Generate Cash Transactions on Autoreconciliation (1D.1)${c('tcr')}.</li></ol>`,
  example: `<p>Vision Gulf's bank charges AED 50 a month in maintenance fees under transaction code 698. A creation rule on the AED account creates the external transaction and accounts it to bank charges${c('tcr')}.</p>`,
  gotchas: `<ul><li>Reconcile first. Otherwise you may create external transactions for lines that already have transactions in the application${c('tcr')}.</li></ul>`,
  takeaways: `<ul><li>Reconcile, then create. The rules belong to the bank account.</li></ul>`,
}));
})();
