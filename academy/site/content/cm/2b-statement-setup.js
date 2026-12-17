// Section 2B (statement processing setup): cm-2b-1 to cm-2b-3.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const I = t => S('fairp', t);
const SRC = {
  parse: I('Overview of Parse Rule Sets'),
  codes: I('Overview of Bank Statement Transaction Codes'),
  bai: I('How You Map Configurable BAI2 Transaction Codes'),
  ucm: I('How You Set Up Wildcard Support for Bank Statement Processing Using UCM Protocol'),
  pay: I('How You Set Up Oracle Fusion Payments for Cash Management'),
  ebs: S('faofc', 'How You Process Electronic Bank Statements'),
};

FFA.topics['cm-2b-1'] = T(['parse', 'ebs'], c => ({
  learn: `<ul><li>What parse rules do, and their fields and syntax.</li></ul>`,
  concept: `<p>Parse rule sets transform data during statement import by moving data from one field to another. They're most often used to split the statement line addenda into more specific line fields. You assign a parse rule set to the bank account${c('parse')}.</p>`,
  config: `<table><tr><th>Field</th><th>Meaning</th></tr>
    <tr><td>Sequence</td><td>Processing order${c('parse')}</td></tr><tr><td>Transaction Code</td><td>Statement line type the rule applies to${c('parse')}</td></tr>
    <tr><td>Source Field</td><td>Interface field holding the data${c('parse')}</td></tr><tr><td>Target Field</td><td>Statement line field to fill${c('parse')}</td></tr>
    <tr><td>Rule</td><td>Syntax <code>[LITERAL](&lt;[MATCHING TOKEN],[START-END]&gt;)[LITERAL]</code>${c('parse')}</td></tr>
    <tr><td>Overwrite</td><td>Overwrite existing target data, or skip${c('parse')}</td></tr></table>
    <table><tr><th>Token</th><th>Meaning</th></tr>
    <tr><td>N</td><td>A number</td></tr><tr><td>.</td><td>Decimal position</td></tr><tr><td>X</td><td>Alphanumeric</td></tr>
    <tr><td>~</td><td>Everything to the end or the next literal</td></tr><tr><td>START / END</td><td>Positions from the parse position. END can be a number or ~${c('parse')}</td></tr></table>`,
  example: `<p>Oracle's examples include extracting a rate with <code>RTE (N.NN)</code>, which gives 3.76, and a counterparty with <code>CPTY: (X~)</code>${c('parse')}. Vision US uses a rule like <code>CustRef (X~)</code> to lift the customer reference into a field its matching rules use.</p>`,
  gotchas: `<ul><li>Parse rules run in the import phase, so fix a rule before you import${c('ebs')}.</li></ul>`,
  takeaways: `<ul><li>Parse rules populate matching fields from addenda text.</li></ul>`,
}));

FFA.topics['cm-2b-2'] = T(['codes', 'bai', 'ebs'], c => ({
  learn: `<ul><li>Internal transaction codes and code map groups.</li><li>Mapping configurable BAI2 codes to get the right debit or credit.</li></ul>`,
  concept: `<p>Bank statement transaction codes (also called statement codes) identify the type of each statement line, for example 115 Lockbox Deposit, 475 Check paid and 698 Miscellaneous Fee. Cash Management keeps one normalized set and maps each bank's codes to it through Payments code map groups${c('codes')}.</p>
    <p>For BAI2, the transaction code decides whether a line is a debit or a credit. Map configurable BAI2 codes to standard codes to get the right flow indicator${c('bai')}.</p>`,
  process: `<ol><li>Setup and Maintenance: Financials &gt; Payments (or Customer Payments) &gt; <b>Manage Code Map Groups</b>${c('bai')}.</li>
    <li>Edit <b>BAI2 Bank Statements</b>. In Mappings, add Field <b>CE_TRX_CODE</b>${c('bai')}.</li>
    <li>Add values, for example Input 856 → Output 275 (standard credit) and Input 868 → Output 575 (standard debit)${c('bai')}.</li>
    <li>Save. On import, 856 lines come in as 275 CREDIT and 868 lines as 575 DEBIT${c('bai')}.</li></ol>`,
  example: `<p>Vision US's bank uses its own codes 856 and 868. Without the mapping, the flow indicator would be wrong. With it, credits and debits import correctly${c('bai')}.</p>`,
  gotchas: `<ul><li>Delivered code map groups give only basic mappings. Modify them or create your own${c('ebs')}.</li></ul>`,
  takeaways: `<ul><li>One internal code set. Code map groups translate each bank's codes.</li></ul>`,
}));

FFA.topics['cm-2b-3'] = T(['pay', 'ucm'], c => ({
  learn: `<ul><li>Setting up payees and payment method usage rules for ad hoc payments and transfers.</li><li>Retrieving several statement files with a UCM wildcard.</li></ul>`,
  process: `<p><b>Payments setup for Cash Management</b>${c('pay')}:
    <ol><li>Create the payee in Cash Management: Name (required), Tax Registration Number, Active. This is separate from procurement suppliers and is used only for ad hoc payments.</li>
    <li>Add the payee's bank account: country, account number, currency, account type, check digit, account name, secondary reference, bank, branch, routing transit number, BIC code, Active.</li>
    <li>In Payments, on the payment method's <b>Usage Rules</b> tab, open <b>Cash Management</b> and select <b>Enable for use in Cash Management</b>. Choose All or Specific, and apply the transaction types Bank Account Transfer and Ad Hoc Payment.</li>
    <li>Review the payment method defaulting rules and prioritize the Cash Management payment method.</li></ol></p>
    <p><b>UCM wildcard retrieval</b>${c('ucm')}:
    <ol><li>Manage Transmission Configuration (Financials &gt; Payments): select <b>Universal Content Management Protocol</b> and create.</li>
    <li>Upload the statement files to the account through File Import and Export.</li>
    <li>Run Process Electronic Bank Statements and select that transmission configuration.</li></ol></p>`,
  example: `<p>Vision Gulf's middleware drops several MT940 files into UCM each morning. One wildcard transmission configuration picks them all up${c('ucm')}.</p>`,
  gotchas: `<ul><li>Oracle says you must also review and edit the Payments setup to make payments successfully. Creating the payee alone isn't enough${c('pay')}.</li></ul>`,
  takeaways: `<ul><li>Cash Management payees are separate from suppliers.</li><li>Usage rules enable payment methods for Cash Management.</li></ul>`,
}));
})();
