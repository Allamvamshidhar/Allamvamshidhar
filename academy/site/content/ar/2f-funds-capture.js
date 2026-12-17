// Section 2F (Funds capture setup): ar-2f-1 to ar-2f-2.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const I = t => S('fairp', t);
const SRC = {
  psys: I('How You Set Up a Payment System'),
  psa: I('Payment System Accounts'),
  multi: I('How You Set Up Payment System Connections for Multiple Business Units'),
  multifaq: I('Can I set up payment system connections for multiple business units?'),
  tok: I('Import and Export Tokenization Setup Data'),
  cred: I('Import a Security Credential File'),
  clone: I('Considerations for Environment Cloning'),
  ttest: I('How You Test the Transmission Configuration'),
  ftype: I("What's a format type?"),
  fcpp: I('Funds Capture Process Profiles'),
  ext: I('External Settlement of Credit Card and Bank Accounts'),
  extfaq: I('How can I record a credit card or bank account settlement performed outside Oracle Cloud?'),
  grp: I('Examples of Settlement Grouping Rules'),
  route: I('Routing Rules'),
  reeval: I('Reevaluate Routing Rules During Receipt Remittance'),
  code: I("What's a payment code?"),
  bic: I("What's a bank instruction code?"),
  prc: I("What's a payment reason code?"),
  ver: I("What's an online verification?"),
};

FFA.topics['ar-2f-1'] = T(['psys', 'psa', 'multi', 'multifaq', 'tok', 'cred', 'clone', 'ttest', 'ftype', 'fcpp'], c => ({
  learn: `<ul><li>Gateway vs processor payment systems, and payment system accounts.</li><li>What a funds capture process profile controls.</li><li>Credentials, tokenization data and environment cloning.</li></ul>`,
  usecases: `<ul><li>Vision US captures card payments through a gateway, with separate merchant accounts per business unit.</li><li>Vision India direct-debits customer bank accounts through its bank.</li></ul>`,
  concept: `<p>A payment system is the bank or third-party processor or gateway that Payments uses for funds capture. A gateway sits between you and a processor; a processor deals directly with banks and card institutions${c('psys')}.</p>
    <p>A funds capture process profile holds the rules for one payment system: message formats, settlement batching and transmission. It is chosen for each transaction by routing rules on the internal payee${c('fcpp')}.</p>
    <p>Formats and transmission configurations are shared with disbursements; see <a href="#t--ap--ap-2g-3">AP 2G.3</a> and <a href="#t--ap--ap-2g-4">AP 2G.4</a>. Funds capture format types include authorization and settlement, accompanying letter and payer notification${c('ftype')}.</p>`,
  process: `<ol><li>Create the payment system (Manage Payment Systems): instrument types, formats, protocols and required settings${c('psys')}.</li>
    <li>Create payment system accounts with the values the payment system gives you; secured settings are masked${c('psys')}.</li>
    <li>Import any security credential file with Import Security Credential Job and assign it to the transmission configuration${c('cred')}.</li>
    <li>Test the transmission configuration${c('ttest')}.</li>
    <li>Create the funds capture process profile: verification or authorization, settlement, acknowledgment and payer notification formats; creation rules; accounts${c('fcpp')}.</li></ol>`,
  accounting: `<p>Funds capture setup creates no accounting itself; it controls how payments are formatted, batched and transmitted${c('fcpp')}.</p>`,
  config: `<table><tr><th>Factor</th><th>Gateway</th><th>Processor${c('psys')}</th></tr>
    <tr><td>Connection</td><td>Easier</td><td>More rigorous security and connectivity</td></tr>
    <tr><td>Fees</td><td>Extra, often per transaction</td><td>Not applicable</td></tr>
    <tr><td>Volume</td><td>Lower-volume merchants</td><td>Higher-volume merchants</td></tr>
    <tr><td>Online/offline</td><td>All online</td><td>Authorizations real time; settlements and credits offline in batches</td></tr></table>
    <table><tr><th>Profile section</th><th>Holds${c('fcpp')}</th></tr>
    <tr><td>Verification (bank account) or Authorization (credit card)</td><td>Outbound and inbound response formats</td></tr>
    <tr><td>Settlement</td><td>Settlement format; online for gateways, batch for processors</td></tr>
    <tr><td>Acknowledgment; Notification to Payer</td><td>Acknowledgment formats; payer notification format and delivery</td></tr>
    <tr><td>Creation Rules</td><td>Settlement grouping, batch limits by amount or count</td></tr>
    <tr><td>Accounts</td><td>Payment system accounts, each with up to three transmission configurations (authorization or verification, settlement, acknowledgment)${c('psa')}</td></tr></table>`,
  flow: [['Payment system', 'Gateway or processor'], ['Accounts', 'Values from the payment system'], ['Credentials', 'Import and assign'], ['Profile', 'Formats, rules, accounts'], ['Routing', 'Internal payee rules pick the profile']],
  example: `<p>Vision US uses a card gateway with one merchant account per business unit. It enters default connection settings at payment system level and each business unit's settings on its payment system account; a business unit without an account uses the payment system level values${c('multi')}${c('multifaq')}.</p>`,
  gotchas: `<ul><li>Separate business-unit connections need tokenization enabled on Manage System Security Options first${c('multi')}.</li>
    <li>Before importing a credential file, create the Payments master encryption key; delete the uploaded file once imported${c('cred')}.</li>
    <li>After cloning an environment, migrate the payments wallet and update transmission configurations before running any batch, or files may go to the bank's production server. An end date on a configuration doesn't stop a profile using it${c('clone')}.</li>
    <li>To test cards in a production-like copy, export test tokenization data first and import it back after the copy (Import Security Credential Job)${c('tok')}.</li>
    <li>Even when you send files manually, the payment system and account supply attributes the file needs; without them the bank rejects it${c('psys')}.</li></ul>`,
  reports: `<p>The Test button on a transmission configuration returns functional and raw messages${c('ttest')}.</p>`,
  security: `<p>Secured payment system settings are masked; credential files must be password-protected${c('psys')}${c('cred')}.</p>`,
  takeaways: `<ul><li>Payment system → accounts → profile → routing.</li><li>After a refresh, fix the wallet and transmission first.</li></ul>`,
}));

FFA.topics['ar-2f-2'] = T(['fcpp', 'ext', 'extfaq', 'grp', 'route', 'reeval', 'code', 'bic', 'prc', 'ver'], c => ({
  learn: `<ul><li>How settlement grouping builds settlement batches.</li><li>Routing rules and default routing.</li><li>External settlement, reevaluating routing at remittance, payment codes and online verification.</li></ul>`,
  usecases: `<ul><li>Vision US groups settlements by business unit and settlement date.</li><li>Vision Gulf's cards are settled by a legacy system outside Oracle Cloud.</li></ul>`,
  concept: `<p>Routing rules on the internal payee compare transaction attributes, such as payment method, business unit, amount and currency, and pick the payment system account and funds capture process profile. Rules are evaluated by priority${c('route')}.</p>
    <p>Settlement grouping attributes on the profile put settlements that share the same values into one settlement batch${c('fcpp')}${c('grp')}.</p>`,
  process: `<ol><li>On Manage Internal Payees, select the payee and Manage Routing Rules; create rules per payment method and set priorities${c('route')}.</li>
    <li>Set Default Routing for when no rule applies${c('route')}.</li>
    <li>On the profile, choose settlement grouping attributes and batch limits${c('fcpp')}.</li>
    <li>Optionally enable Use for external settlement or Reevaluate routing rules${c('ext')}${c('reeval')}.</li></ol>`,
  accounting: `<p>With external settlement, authorization and verification are marked Succeeded at automatic receipt creation, and settlement is marked Succeeded when the remittance batch is submitted, with no settlement batch${c('ext')}${c('extfaq')}.</p>`,
  config: `<table><tr><th>Setting</th><th>Detail</th></tr>
    <tr><td>Settlement grouping (e.g. business unit, first-party legal entity, settlement date)</td><td>One batch per unique combination${c('grp')}</td></tr>
    <tr><td>Use for external settlement</td><td>Credit Card, Debit Card and Bank Account profiles; route by external payee bank account${c('ext')}</td></tr>
    <tr><td>Reevaluate routing rules (Settlement section)</td><td>Bank Account profiles only; re-route when the remittance bank account changes; no effect without direct debit authorization${c('reeval')}</td></tr>
    <tr><td>Bank instruction codes</td><td>Up to two per profile, passed at file header level${c('bic')}</td></tr>
    <tr><td>Payment reason codes</td><td>Country-specific codes for regulatory reporting${c('prc')}</td></tr>
    <tr><td>Online verification</td><td>Outbound and inbound verification formats on the profile${c('ver')}</td></tr></table>`,
  flow: [['Transaction', 'Payment method, BU, amount, currency'], ['Routing', 'Rules by priority, then default'], ['Profile', 'Authorize or verify'], ['Settle', 'Grouped batches, or external']],
  example: `<p>Vision US groups by business unit, first-party legal entity and settlement date. Two settlements for one business unit on 1 March go in one batch; one for another business unit the same day goes in a second; a 1 April settlement goes in a third${c('grp')}.</p>`,
  gotchas: `<ul><li>If no routing rule matches, Payments uses the Default Routing for the payment method type${c('route')}.</li>
    <li>The account and profile used for authorization are reused for settlement and refunds${c('route')}.</li>
    <li>Online verification checks a bank account is valid but holds no funds, and not every payment system offers it${c('ver')}.</li>
    <li>For multiple gateways with tokenized cards, route by business unit in the Tokenization and Transaction Routing Rules section${c('route')}.</li>
    <li>Payment code types: bank instruction, delivery channel and payment reason${c('code')}.</li></ul>`,
  reports: `<p>Create Settlement Batches groups settlements using the profile's rules${c('grp')}.</p>`,
  security: `<p>Routing rules are set on internal payees under the Customer Payments functional area${c('route')}.</p>`,
  takeaways: `<ul><li>Routing picks the profile; grouping builds batches.</li><li>External settlement records success without a settlement batch.</li></ul>`,
}));
})();
