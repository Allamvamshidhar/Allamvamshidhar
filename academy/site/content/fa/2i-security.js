// Section 2I (Assets security): fa-2i-1.
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const R = t => S('oafrm', t);
const SRC = {
  aa: R('Asset Accountant (Job Role)'),
  aam: R('Asset Accounting Manager (Job Role)'),
  da: S('faser', 'Data Access'),
  bt: S('faalm', 'Access Requirements for Transferring Assets to Another Book'),
  sod: S('faias', 'Segregation of Transaction Entry and Posting Duties'),
};

FFA.topics['fa-2i-1'] = T(Object.keys(SRC), c => ({
  learn: `<ul><li>What the two predefined Assets job roles can do, and how they differ.</li><li>Why a role alone isn't enough: users also need access to asset books.</li><li>How to grant book access.</li></ul>`,
  usecases: `<ul><li>Vision India gives its fixed-asset clerks Asset Accountant and its FA lead Asset Accounting Manager.</li><li>A Vision US accountant must not see Vision Gulf's book.</li><li>A user needs to transfer assets between two corporate books.</li></ul>`,
  concept: `<p>Fusion security links three things: <b>who</b> (the user), <b>what</b> (the job role) and <b>which data</b> (the security context). For Assets, the security context is the <b>asset book</b>${c('da')}.</p>
    <p><b>Asset Accountant</b> performs additions, adjustments, transfers and retirements, and checks asset details, transactions and accounting through inquiry and reports${c('aa')}.</p>
    <p><b>Asset Accounting Manager</b> does all of that and also maintains asset books and Assets setup. It manages the department's people and work${c('aam')}.</p>
    <p>The data policies are scoped to "the asset books they are authorized to access". For example, an Asset Accountant can add, change and retire assets only in those books${c('aa')}.</p>`,
  process: `<ol><li>Assign the job role to the user (or a custom copy of it; see 2H.1 for segregation-of-duties roles)${c('sod')}.</li>
    <li>Setup and Maintenance > Manage Asset Book Data Access for Users. Search for the user and click Authorize Data Access${c('bt')}.</li>
    <li>In the Authorize Data Access for Users spreadsheet, enter Asset book as the Security Context and the book name as the Security Context Value. Upload it and confirm the row updated${c('bt')}.</li>
    <li>Run Retrieve Latest LDAP Changes and Import User and Role Application Security Data${c('bt')}.</li></ol>`,
  accounting: `<p>Both roles include the Subledger Accounting Manager duty. That duty creates accounting, reviews journal entries, and runs account analysis and period close exceptions reports${c('aa')}${c('aam')}.</p>`,
  config: `<table><tr><th>Duty</th><th>Asset Accountant</th><th>Asset Accounting Manager</th></tr>
    <tr><td>Fixed Asset Transaction Management: acquisitions, financial info, depreciation rules, capitalization, depreciation, copying to tax books, transfers, unit adjustments, retirements and reinstatements</td><td>Yes</td><td>Yes</td></tr>
    <tr><td>Fixed Asset Inquiry and Fixed Asset Reporting</td><td>Yes</td><td>Yes</td></tr>
    <tr><td>Import Fixed Asset; Upload data for Assets Import; Download data for Assets Export</td><td>Yes</td><td>Yes</td></tr>
    <tr><td>Subledger Accounting Manager and Reporting</td><td>Yes</td><td>Yes</td></tr>
    <tr><td>Fixed Asset Administration (setups)</td><td>No</td><td>Yes</td></tr>
    <tr><td>Fixed Asset Business Intelligence Management (OBIA dashboard)</td><td>No</td><td>Yes</td></tr>
    <tr><td>Functional Setups</td><td>No</td><td>Yes</td></tr></table>
    <p>Sources: role hierarchy and duty tables${c('aa')}${c('aam')}.</p>`,
  flow: [['User', 'Who'], ['Job role', 'What: Asset Accountant or Manager'], ['Asset book access', 'Which data'], ['LDAP and import processes', 'Make it effective']],
  example: `<p>A Vision India clerk is given Asset Accountant and access to the VISION INDIA CORP book only. The clerk can add and retire assets in that book. They can't see Vision US's book or change category setup, which needs Fixed Asset Administration${c('aa')}${c('aam')}${c('da')}.</p>`,
  gotchas: `<ul><li>A job role without book access shows no books.${c('da')}</li>
    <li>Transferring assets to another book also needs the Transfer Fixed Asset to Another Asset Book privilege, through a data security policy on Fixed Asset Book. Both predefined roles already have it${c('bt')}.</li>
    <li>Both roles include Payables Invoice Inquiry and Customer Account Inquiry through Fixed Asset Inquiry and other duties${c('aa')}.</li></ul>`,
  reports: `<p>The policy Submit Fixed Assets Reports is scoped to authorized books, so reports return only those books${c('aa')}.</p>`,
  security: `<p>For full privilege lists, see the Security Reference pages under Sources${c('aa')}${c('aam')}.</p>`,
  takeaways: `<ul><li>Accountant = transactions and inquiry; Manager = that plus setup.</li><li>Data context = asset book.</li><li>Grant books in Manage Asset Book Data Access for Users, then run the LDAP and import processes.</li></ul>`,
}));
})();
