// Section 2D (AutoAccounting): ar-2d-1.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const I = t => S('fairp', t);
const SRC = {
  types: I('AutoAccounting Account Types and Segment Values'),
  guide: I('Guidelines for Creating an AutoAccounting Structure'),
  ex: I('Example of Deriving Accounting Flexfield Segments in AutoAccounting'),
  sla: I('When does AutoAccounting create subledger accounting?'),
};

FFA.topics['ar-2d-1'] = T(['types', 'guide', 'ex', 'sla'], c => ({
  learn: `<ul><li>What [[AutoAccounting|AutoAccounting]] defaults and why it must exist before transactions.</li><li>Account types and the sources each segment can use.</li><li>How AutoAccounting relates to Subledger Accounting.</li></ul>`,
  usecases: `<ul><li>Vision India takes company from a constant, cost center from the salesperson and product from the item.</li><li>Vision US uses its own Subledger Accounting rules to override revenue segments.</li></ul>`,
  concept: `<p>AutoAccounting sets the default GL accounts for manual and imported transactions. It must be defined before you enter transactions, with one structure per account type; users can override the defaults${c('types')}${c('guide')}.</p>
    <p>Create Receivables Accounting creates the [[Subledger Accounting|subledger]] entries. The predefined Subledger Accounting setup accepts AutoAccounting's accounts unchanged; if you define your own rules, they overwrite the defaulted accounts or segments${c('sla')}${c('ex')}.</p>`,
  process: `<ol><li>For each account type, assign each segment a source table or a constant${c('types')}.</li>
    <li>Set up the accounts on the sources: salespersons, transaction types, items or memo lines, tax rate codes${c('guide')}.</li>
    <li>Enter a test transaction and check the derived accounts${c('guide')}.</li></ol>`,
  accounting: `<p>Unbilled Receivable is used when revenue is recognized before billing (In Arrears); Unearned Revenue when billing comes before recognition (In Advance)${c('types')}.</p>
    <p>If revenue, clearing, tax, unbilled or unearned accounts depend on salesperson and there are several salespersons, Receivables creates a distribution for each${c('guide')}.</p>`,
  config: `<table><tr><th>Account type</th><th>Segment sources${c('guide')}</th></tr>
    <tr><td>Receivable</td><td>Constant, bill-to site, salesperson, transaction type</td></tr>
    <tr><td>Revenue</td><td>Constant, bill-to site, salesperson, transaction type, standard item</td></tr>
    <tr><td>Freight</td><td>Constant, bill-to site, salesperson, transaction type, standard item (revenue flexfield)</td></tr>
    <tr><td>Tax</td><td>As revenue, plus tax rate code</td></tr>
    <tr><td>AutoInvoice Clearing, Unearned Revenue</td><td>Constant, bill-to site, salesperson (revenue flexfield), transaction type, standard item (revenue flexfield)</td></tr>
    <tr><td>Unbilled Receivable</td><td>Same, but salesperson uses the receivable flexfield</td></tr></table>
    <p>Bills receivable account types (Bills Receivable, Factored, Remitted, Unpaid) use Drawee Site and, for factored and remitted, Remittance Banks${c('types')}.</p>`,
  flow: [['Structure', 'Source per segment, per account type'], ['Sources', 'Accounts on salesperson, type, item, tax code'], ['Transaction', 'Defaults derived'], ['Accounting', 'Create Receivables Accounting; SLA rules may override']],
  example: `<p>Vision India's revenue account Company-Cost Center-Account-Product: Company is constant 101, Cost Center comes from the salesperson, Account from the transaction type and Product from the memo line. A Consulting invoice by a Mumbai salesperson takes that salesperson's cost center and the Consulting memo line's product${c('ex')}.</p>`,
  gotchas: `<ul><li>If AutoAccounting can't derive every segment, the account is incomplete and the transaction can't be completed until you fill it in${c('guide')}.</li>
    <li>A constant must be a valid value for the segment${c('types')}.</li>
    <li>You must define a clearing account even if Create clearing is off${c('guide')}.</li>
    <li>With standard item for freight, you can't import header-level freight through AutoInvoice${c('guide')}.</li>
    <li>For a Line with a Freight inventory item, revenue scheduling rules for the freight account are used${c('types')}.</li></ul>`,
  reports: `<p>Check derived accounts on the transaction's distributions before running Create Receivables Accounting${c('sla')}.</p>`,
  security: `<p>AutoAccounting is setup data, typically maintained by implementers.</p>`,
  takeaways: `<ul><li>Define it before any transaction.</li><li>Incomplete segments block completion.</li><li>Your own SLA rules win over AutoAccounting.</li></ul>`,
}));
})();
