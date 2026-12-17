// Section 2G: Disbursements setup ap-2g-1 to ap-2g-6.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const IP = t => S('faipp', t);
const SRC = {
  pm: IP('Payment Methods'),
  usage: IP('Usage Rules'),
  pmdef: IP('Payment Method Defaulting'),
  ppp: IP('Payment Process Profiles'),
  psa: IP('Payment System Accounts'),
  fmt: IP('How You Set Up Formats'),
  ftype: IP("What's a format type?"),
  val: IP('Options for Validations'),
  bip: IP('How You Use Oracle Analytics Publisher to Modify Templates for Use with Formats'),
  proto: IP('Transmission Protocols'),
  tcfg: IP('How You Set Up Transmission Configurations'),
  ttest: IP('How You Test the Transmission Configuration'),
  psys: IP('How You Set Up a Payment System'),
  pgp: IP('How You Configure Pretty Good Privacy (PGP) Encryption and Digital Signature for Outbound and Inbound Messages'),
  papset: IP('How You Set Up Payment Approval'),
  gpfa: IP('How You Implement the Granting Payment Function Access Setup Task'),
  sec: IP('Options for System Security'),
  enc: IP('Enable Encryption of Sensitive Payment Information'),
  pii: IP('Removal of Personally Identifiable Information'),
};

FFA.topics['ap-2g-1'] = T(['pm', 'usage', 'pmdef'], c => ({
  learn: `<ul><li>How many payment methods to create.</li><li>Usage rules and defaulting rules for straight-through processing.</li></ul>`,
  concept: `<p>A [[Payment method|payment method]] is how you pay: electronic (EFT, wire, bill payable) or printed (check)${c('pm')}. Predefined methods such as Check and Electronic need less knowledge from invoice entry clerks, but may mean more work later in the payment process. More granular methods, such as an Italy-specific EFT, let validations run as early as invoice entry${c('pm')}.</p>`,
  config: `<table><tr><th>Setup</th><th>Conditions</th></tr>
      <tr><td>Payment method usage rules</td><td>Source product, business unit, first-party legal entity, transaction type, domestic/foreign currency or payee location${c('usage')}</td></tr>
      <tr><td>Payment process profile usage rules</td><td>Payment method, business unit, disbursement bank account, currency${c('usage')}</td></tr>
      <tr><td>Payment method defaulting rules</td><td>Source product, BU, first-party legal entity, transaction type, domestic/foreign; applied in your priority order, first match wins${c('pmdef')}</td></tr>
      <tr><td>Payment method default basis (Manage Disbursement System Options)</td><td>Based Only on Payment Method Defaulting Rules Setup, or Override Defaulting Rules when Default Method Set for Payee${c('pmdef')}</td></tr></table>`,
  example: `<p>Vision Gulf creates "Gulf Local Transfer" with a usage rule for BU Vision Gulf FZE only, so Vision India's invoice clerks never see it${c('usage')}. A defaulting rule puts it on every Vision Gulf invoice in AED${c('pmdef')}.</p>`,
  gotchas: `<ul><li>Payment methods are available on all transactions by default until you add usage rules${c('usage')}.</li>
    <li>Two profiles whose usage rules both fit a document payable need a user to choose. Keep rules no broader than needed${c('usage')}.</li>
    <li>Granular methods mean many methods, so set up defaulting rules too${c('pm')}.</li></ul>`,
  takeaways: `<ul><li>Usage rules decide what's offered; defaulting rules decide what's filled in.</li></ul>`,
}));

FFA.topics['ap-2g-2'] = T(['ppp', 'psa', 'usage', 'fmt'], c => ({
  learn: `<ul><li>What a payment process profile controls and how it links to formats and payment systems.</li></ul><p>How profiles are picked at payment time is in <a href="#t--ap--ap-1f-7">1F.7</a>.</p>`,
  concept: `<p>A [[Payment process profile|payment process profile]] tells Payments how to process a disbursement and how to transmit the payment file or positive pay file. For electronic transmission it's specific to one payment system and its accounts; you choose a transmission configuration for each enabled payment system account${c('ppp')}. Each profile is linked to a format${c('fmt')}.</p>`,
  config: `<table><tr><th>Area</th><th>What it holds</th></tr>
      <tr><td>Grouping and formatting</td><td>Document payable grouping, payment grouping, payment file format${c('usage')}</td></tr>
      <tr><td>Usage Rules tab</td><td>Payment method, BU, disbursement bank account, currency${c('usage')}</td></tr>
      <tr><td>Payment system accounts</td><td>Transmission configuration per account${c('psa')}</td></tr></table>
    <p>⚠ Unverified — field knowledge: the 26D implementation guide has no complete field-by-field table for the Create Payment Process Profile page. Confirm tabs and fields in your pod.</p>`,
  example: `<p>Vision US has "US NACHA CCD" (Electronic, Vision US bank account, USD) and "US Check" (Check, same bank). Because the usage rules don't overlap, Payments picks the profile without help${c('usage')}.</p>`,
  gotchas: `<ul><li>If no profile is given on the payment process request, Payments looks for one whose usage rules match. If none matches, a user must choose${c('usage')}.</li></ul>`,
  takeaways: `<ul><li>Profile = format + grouping + transmission.</li><li>Unique usage rules give straight-through processing.</li></ul>`,
}));

FFA.topics['ap-2g-3'] = T(['fmt', 'ftype', 'val', 'bip'], c => ({
  learn: `<ul><li>Formats, format types and Analytics Publisher templates.</li><li>Where to put validations.</li></ul>`,
  concept: `<p>A format is a data file with an Oracle Analytics Publisher template applied. Each format has one template and one data extract${c('fmt')}. The format type tells the application what the format is for: the message type and the data extract${c('ftype')}.</p>`,
  process: `<ol><li>Set up the template in Analytics Publisher first${c('fmt')}.</li><li>Setup and Maintenance › Financials › Payments › <b>Manage Formats</b>: choose the format type and link the template${c('fmt')}.</li><li>Optionally assign validations on Edit Format${c('fmt')}.</li></ol>`,
  config: `<table><tr><th>Format type</th><th>Data extract</th></tr>
      <tr><td>Disbursement Payment File Formats</td><td>Disbursement Extract${c('fmt')}</td></tr>
      <tr><td>Disbursement Positive Pay File Formats</td><td>Disbursement Positive Pay Extract${c('fmt')}</td></tr>
      <tr><td>Disbursement Separate Remittance Advice Formats</td><td>Disbursement Extract${c('fmt')}</td></tr>
      <tr><td>Disbursement Payment Process Request Status Report Formats</td><td>Disbursement Payment Process Request Extract${c('fmt')}</td></tr></table>
    <table><tr><th>Validation tied to</th><th>Document payable checked when</th></tr>
      <tr><td>Payment method</td><td>Invoice saved, and installment selected for payment${c('val')}</td></tr>
      <tr><td>Payment file format</td><td>Installment selected for payment; payment file checked when created${c('val')}</td></tr></table>`,
  example: `<p>Vision US's bank limits payment detail to 60 characters. The validation goes on the bank's format so it applies only to that bank, as Oracle advises${c('val')}. A shared service centre that wants a specialist to fix failures centrally would also choose the format${c('val')}.</p>`,
  gotchas: `<ul><li>A new template needs a new format and a new payment process profile. Changing an existing template under the same name doesn't${c('bip')}.</li>
    <li>The Identity format (IBY_IDENTITY) outputs the raw XML extract, which helps with diagnosis${c('fmt')}.</li>
    <li>Predefined validations can't be changed, though some have parameters${c('val')}.</li>
    <li>Prefer standard formats your bank supports, such as EDIFACT or NACHA${c('fmt')}.</li></ul>`,
  takeaways: `<ul><li>Format = template + extract.</li><li>Validate early on the method, or centrally on the format.</li></ul>`,
}));

FFA.topics['ap-2g-4'] = T(['proto', 'tcfg', 'ttest', 'psys', 'psa', 'pgp'], c => ({
  learn: `<ul><li>Payment systems, transmission configurations and PGP payload security.</li></ul>`,
  concept: `<p>A <b>payment system</b> is the bank or processor that handles your payments. It isn't needed for printed checks, though positive pay may still need one${c('psys')}. A <b>transmission protocol</b> lists the parameters. A <b>transmission configuration</b> gives the values for one bank${c('tcfg')}. Both are linked through the payment process profile${c('proto')}.</p>`,
  process: `<ol><li>Manage Payment Systems: create the system with its formats, protocols and required settings${c('psys')}.</li>
    <li>Enter the bank-provided values (for example a Submitter ID) in the payment system account${c('psys')}.</li>
    <li>Manage Transmission Configurations: choose a protocol (SFTP, HTTP, HTTPS, AS2) and enter its values${c('tcfg')}.</li>
    <li>Click <b>Test</b> to check the setup. It's active only when all mandatory parameters have values${c('ttest')}.</li>
    <li>For PGP, generate or exchange keys, set up the outbound and inbound configurations, upload the bank's public key and download yours${c('pgp')}.</li></ol>`,
  config: `<p>PGP covers outbound payment and positive pay files, and inbound acknowledgments and bank statements${c('pgp')}.</p>`,
  example: `<p>Vision India connects to its bank over SFTP with PGP encryption. Its IT team generates the signing key pair and sends the public key to the bank${c('pgp')}.</p>`,
  gotchas: `<ul><li>After a production-to-test refresh, point the transmission configuration at the bank's test server before running payments. Otherwise the test environment can send files to the bank's production server${c('tcfg')}. Oracle also asks for a payments wallet migration here, documented in a My Oracle Support note. That note needs a login, so it isn't used here.</li>
    <li>A tunneling configuration must never point to another tunneling configuration or to itself${c('tcfg')}.</li>
    <li>Even when you send files offline, you may still need the payment system, because its attributes go into the file${c('psys')}.</li></ul>`,
  security: `<p>Settings marked secured in the payment system account are masked${c('psys')}.</p>`,
  takeaways: `<ul><li>Payment system + account + transmission configuration, all on the profile.</li><li>Repoint transmission after every refresh.</li></ul>`,
}));

FFA.topics['ap-2g-5'] = T(['papset', 'gpfa'], c => ({
  learn: `<ul><li>Turning on payment approval and writing its rules.</li><li>Restricting the Disbursement Process Management Duty.</li></ul><p>How approval runs is in <a href="#t--ap--ap-1f-8">1F.8</a>.</p>`,
  process: `<ol><li>Manage Disbursement System Options: select <b>Enable payment approval</b>. Select the Payment Process Request Status Report format with <b>Automatically submit at payment process request completion</b>${c('papset')}.</li>
    <li>Agree a payment approval policy: when to start, the criteria (such as bank account or pay group) and the approvers${c('papset')}.</li>
    <li>Manage Task Configurations for Financials › PaymentApproval task › Assignees › Go to rule, then edit the rules${c('papset')}.</li></ol>`,
  concept: `<p><b>Granting Payment Function Access</b> is optional. Use it only to restrict the Disbursement Process Management Duty (IBY_DISBURSEMENT_PROCESS_MANAGEMENT_DUTY), which covers supplier payments, customer refunds and expense reimbursements${c('gpfa')}.</p>`,
  example: `<p>Vision US routes every payment process request on its main operating account to the treasurer${c('papset')}.</p>`,
  gotchas: `<ul><li>Only payments from payment process requests go through approval. Payments created on the Create Payments page don't${c('papset')}.</li><li>Approval rules route notifications only in sequence${c('papset')}.</li></ul>`,
  security: `<p>Oracle's steps use Authorization Policy Manager terms: job role = external role, duty role = application role${c('gpfa')}.</p>`,
  takeaways: `<ul><li>Payment approval stops the request at Review Proposed Payments.</li></ul>`,
}));

FFA.topics['ap-2g-6'] = T(['sec', 'enc', 'pii'], c => ({
  learn: `<ul><li>Encryption, masking and key rotation for bank and card data.</li><li>Removing personal data.</li></ul>`,
  process: `<ol><li>Setup and Maintenance › Financials › Payments › <b>Manage System Security Options</b>${c('enc')}.</li>
    <li>Click <b>Apply Quick Defaults</b> and select Automatically create wallet file and master encryption key, Encrypt credit card data and Encrypt bank account data${c('enc')}.</li>
    <li>Set masking digits and the subkey rotation policy. Rotate the master key once a year or as your policy requires${c('sec')}.</li></ol>`,
  concept: `<p>The master encryption key (stored in Oracle Platform Security Services) encrypts subkeys, and the subkeys encrypt the data. Rotating the master key doesn't encrypt the bank account numbers again${c('sec')}. Bank account encryption covers supplier, customer and employee accounts, not internal bank accounts${c('sec')}.</p>`,
  config: `<table><tr><th>Option</th><th>Note</th></tr>
      <tr><td>Masking</td><td>Bank accounts: up to six first or last digits shown. Cards: up to four${c('sec')}</td></tr>
      <tr><td>Tokenization</td><td>Card data through a third-party tokenization payment system${c('sec')}</td></tr>
      <tr><td>Imported data</td><td>Run Encrypt Bank Account Data (or Encrypt Credit Card Data) straight after import${c('sec')}</td></tr></table>`,
  example: `<p>Vision Group masks supplier bank accounts to show the last four digits in every application${c('sec')}.</p>`,
  gotchas: `<ul><li>You can run <b>Remove Personally Identifiable Information in Financials</b> for a party if you have the matching privilege. Removed data can't be recovered${c('pii')}.</li>
    <li>Card encryption or tokenization must be enabled before importing cards into Expenses${c('enc')}.</li></ul>`,
  security: `<p>Removal needs the privilege Remove Personally Identifiable Information in Financials${c('pii')}.</p>`,
  takeaways: `<ul><li>Apply Quick Defaults for encryption.</li><li>Run the encrypt programs after imports.</li></ul>`,
}));
})();
