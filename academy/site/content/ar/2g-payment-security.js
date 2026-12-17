// Section 2G (Payment data security): ar-2g-1.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const I = t => S('fairp', t);
const SRC = {
  sec: I('Options for System Security'),
  enc: I('Enable Encryption of Sensitive Payment Information'),
  pci: I('PCI DSS Credit Card Processing Requirements'),
  tok: I('How You Enable Credit Card Tokenization'),
  leg: I('How Imported Legacy Credit Cards Are Processed'),
  pii: I('Removal of Personally Identifiable Information'),
};

FFA.topics['ar-2g-1'] = T(['sec', 'enc', 'pci', 'tok', 'leg', 'pii'], c => ({
  learn: `<ul><li>Your PCI DSS responsibilities when Receivables takes card payments.</li><li>Enabling credit card tokenization.</li><li>Importing legacy cards that are already tokenized.</li></ul>`,
  usecases: `<ul><li>Vision US starts accepting card payments and must keep card numbers out of the application.</li><li>Vision US migrates saved customer cards from its old billing system.</li></ul>`,
  concept: `<p>PCI DSS applies to anyone who stores, processes or transmits cardholder data. Card processing in Receivables runs through Oracle Payments, only in Oracle data centers certified for PCI DSS, using supported payment gateways${c('pci')}.</p>
    <p>Tokenization replaces a card number with a token from a third-party token service provider, which keeps the real number${c('tok')}.</p>
    <p>Encryption, masking and removal of personal data are shared Payments settings, taught in <a href="#t--ap--ap-2g-6">AP 2G.6</a>${c('sec')}${c('enc')}${c('pii')}.</p>`,
  process: `<ol><li>On Manage System Security Options, click Edit Tokenization Payment System and select the tokenization provider${c('tok')}.</li>
    <li>On Create Payment System, select Credit card tokenization and enter the predefined settings' values${c('tok')}.</li>
    <li>For legacy cards: tokenize them with the provider, configure the ORA_IBY_DTK_RUN lookup, fill the Import Legacy Credit Cards spreadsheet, generate the CSV, upload to fin/payments/import and run the import${c('leg')}.</li>
    <li>Review the log for rejected records and reload them in a new spreadsheet${c('leg')}.</li></ol>`,
  accounting: `<p>Security setup has no accounting impact${c('pci')}.</p>`,
  config: `<table><tr><th>Your responsibility</th><th>Rule${c('pci')}</th></tr>
    <tr><td>Tokenization and masking</td><td>Card numbers tokenized or truncated: at most first six or last four digits shown</td></tr>
    <tr><td>Movement of card data</td><td>Only within supported business flows; never by file transfer, email, attachments or descriptive flexfields</td></tr>
    <tr><td>Gateway agreements</td><td>Your own ongoing agreement with the supported gateway</td></tr></table>
    <table><tr><th>Legacy import rule</th><th>Detail${c('leg')}</th></tr>
    <tr><td>Card numbers</td><td>Must be tokenized before import</td></tr>
    <tr><td>Spreadsheet columns</td><td>Don't reorder or delete; you may hide unused ones</td></tr>
    <tr><td>Owner level</td><td>Customer account or customer account site use</td></tr>
    <tr><td>Reloading rejects</td><td>New spreadsheet with a different unique Origin Site Purpose Source Reference</td></tr></table>`,
  flow: [['Enable', 'Tokenization payment system'], ['Configure', 'Payment system tokenization settings'], ['Migrate', 'Tokenize, then import legacy cards'], ['Protect', 'Masking and encryption (AP 2G.6)']],
  example: `<p>Vision US enables tokenization, then has its legacy card numbers tokenized by the provider. It imports the tokens at customer account level with the Import Legacy Credit Cards spreadsheet; two rejected rows are fixed and reloaded with new source references${c('leg')}.</p>`,
  gotchas: `<ul><li>Never send card data, even tokens, by email or file transfer, or store it in flexfields${c('pci')}.</li>
    <li>The legacy template can't import tokens for customers created directly in the UI${c('leg')}.</li>
    <li>Tokenization settings are predefined for the supported provider; you only enter values${c('tok')}.</li></ul>`,
  reports: `<p>The Import Legacy Credit Cards log lists failed records${c('leg')}.</p>`,
  security: `<p>Card numbers shown in the application must be tokenized or truncated${c('pci')}.</p>`,
  takeaways: `<ul><li>Tokenize, truncate, and keep card data in supported flows.</li><li>Legacy cards must be tokens before import.</li></ul>`,
}));
})();
