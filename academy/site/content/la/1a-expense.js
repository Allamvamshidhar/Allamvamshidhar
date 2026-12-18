// Lease Accounting section 1A (la-1a-1 … la-1a-4).
(function () {
const S = FFA.S, T = (keys, fn) => FFA.topic(SRC, keys, fn);
const U = t => S('faula', t);
const SRC = {
  ov: U('Overview of Lease Accounting'),
  kf: U('Key Features'),
  land: U('Overview of Lease Landing Page'),
  cre: U('Overview of Lease Creation'),
  can: U('Cancel Leases'),
  exp: U('Create Expense Leases'),
  ast: U('Create Assets for Expense Leases'),
  pay: U('Create Payment Terms for Expense Leases'),
  pia: U('Create Payment Increase Agreements for Expense Leases'),
  opt: U('Create Options for Expense Leases'),
  mil: U('Create Milestones for Expense Leases'),
  rgt: U('Create Rights for Expense Leases'),
  obl: U('Create Obligations for Expense Leases'),
};
const L = (h, t) => `<a href="#t--${h}">${t}</a>`;

FFA.topics['la-1a-1'] = T(['ov', 'kf', 'land', 'cre', 'can'], c => ({
  learn: `<ul><li>What Oracle Lease Accounting covers.</li><li>The lease landing page and the activity side panel.</li><li>Lease status and version status, from Draft to Active and Finalized.</li></ul>`,
  usecases: `<ul><li>Vision India Pvt Ltd rents offices and equipment and must put right-of-use assets and lease liabilities on its balance sheet.</li><li>Vision US Inc wants rent invoices to reach Payables automatically from the lease.</li></ul>`,
  concept: `<p>Lease Accounting keeps leases in one repository. It covers expense and revenue leases, generates payment and revenue schedules, and passes them to Payables and Receivables${c('ov')}. For expense leases it calculates right-of-use (ROU) and lease liability amortization under IFRS 16 and ASC 842${c('ov')}.</p>
    <p>Balances come from discounting the cash flows with the lease's discount rate${c('kf')}. Interest uses Daily Compounding Interest; amortization is Daily or Periodical${c('kf')}.</p>
    <p>You work in two places: the Lease landing page (Navigator > Lease Accounting > Leases) and the Lease Accounting Dashboard${c('ov')}${c('land')}.</p>`,
  process: `<ol><li>Search or create leases in the landing page's Lease Information section; the Actions menu holds New, Edit, Amend Lease, Manage Options, Terminate Leases, Impair Lease and Cancel Lease${c('land')}.</li>
    <li>Fill the lease tabs: Overview, Assets, Payments, Payment Increase Agreement, Options, Milestones, Rights and Obligations${c('cre')}.</li>
    <li>Validate, generate schedules, then activate; see ${L('la--la-1b-1', 'activation')}${c('cre')}.</li>
    <li>Run payments, accruals, accounting and reports from the activity side panel${c('land')}.</li></ol>`,
  config: `<table><tr><th>Lease status</th><th>Version status</th><th>Meaning</th></tr>
    <tr><td>Draft</td><td>Working</td><td>Drafted, not submitted${c('cre')}</td></tr>
    <tr><td>Draft</td><td>Validated</td><td>Validated, no schedules yet${c('cre')}</td></tr>
    <tr><td>Draft</td><td>Completed</td><td>Schedules generated${c('cre')}</td></tr>
    <tr><td>Active</td><td>Booked</td><td>Lease activated${c('cre')}</td></tr>
    <tr><td>Active</td><td>Finalized</td><td>Lease Details report generated and attached${c('cre')}</td></tr></table>`,
  accounting: `<p>Accounting, accruals, Payables invoices and amendments run only on Active, Finalized leases${c('cre')}. Entries are in ${L('la--la-1b-3', 'lease accounting events')}.</p>`,
  flow: [['Create', 'Draft / Working'], ['Validate', 'Validated'], ['Schedules', 'Completed'], ['Activate', 'Active / Booked'], ['Attach report', 'Finalized']],
  example: `<p>Vision India (illustrative): a new office lease is saved as Draft, validated, schedules are generated and reviewed, and it is activated. Payables invoices start only once the Lease Details report is attached and the version is Finalized.</p>`,
  gotchas: `<ul><li>Only Draft leases can be edited; active leases are read-only and change through amendments${c('land')}.</li>
    <li>If the Attach Lease Details Report button is disabled, enable the ORA_FLA_OPTIN_OPTIONS lookup${c('cre')}.</li>
    <li>The Schedules tab empties once the lease is active; the schedules live in the Lease Details report attached to each version${c('cre')}.</li>
    <li>Cancel Lease works only on a lease that hasn't been finalized or booked${c('can')}.</li></ul>`,
  reports: `<p>Lease reports run from the side panel; see ${L('la--la-1e-2', 'reports')}${c('land')}.</p>`,
  security: `<p>See ${L('la--la-1e-1', 'setup')} for job roles and business functions.</p>`,
  takeaways: `<ul><li>One repository for expense and revenue leases.</li><li>Draft, then Active, then Finalized.</li><li>Downstream work needs Finalized.</li></ul>`,
}));

FFA.topics['la-1a-2'] = T(['exp', 'cre'], c => ({
  learn: `<ul><li>The fields on Create Lease.</li><li>Exempt, Finance Lease and Operating Lease.</li><li>Amortization dates, discount rate index and rate adder.</li><li>How liability, ROU and expense are calculated, and migrated leases.</li></ul>`,
  usecases: `<ul><li>Vision India signs a five-year office lease and must classify and measure it.</li><li>Vision US moves existing leases into Lease Accounting midway through their life.</li></ul>`,
  concept: `<p>An expense lease has an asset type, Equipment Lease or Property Lease, and a primary accounting classification: Exempt, Finance Lease or Operating Lease${c('exp')}.</p>
    <p><b>Lease liability</b> discounts the cash flows flagged Liability that fall due on or after the amortization start date, using the rate from the lease's discount rate index; interest is calculated with that rate${c('exp')}. <b>ROU</b> discounts the cash flows flagged ROU the same way, unless you supply an ROU value for a migrated lease${c('exp')}. <b>Lease expense</b> for a non-migrated lease is the average cash outflow per period${c('exp')}.</p>`,
  process: `<ol><li>From the landing page choose New: enter business unit, lease type Expense, asset type, legal entity, number, start and end dates, party, classification and discount rate index, then Save and Continue${c('exp')}.</li>
    <li>On the Overview tab set the Options Class (lease or asset level) and Payment Increase Applicable; Yes enables the Payment Increase Agreements tab after saving${c('exp')}.</li>
    <li>Check the Amortizations section: amortization start date (defaults to lease start), end date, proration Days/Month, discount rate and any rate adder${c('exp')}.</li>
    <li>For a lease taken over midlife, tick Migrated Lease, choose the ROU basis Gross or Net, and enter the migration date${c('exp')}.</li></ol>`,
  config: `<table><tr><th>Field</th><th>Rule</th></tr>
    <tr><td>Amortization Start Date</td><td>Defaults to lease start; can be later${c('exp')}</td></tr>
    <tr><td>Amortization End Date</td><td>Same as lease end, unless options change it${c('exp')}</td></tr>
    <tr><td>Rate Adder</td><td>Extra rate above the index rate${c('exp')}</td></tr>
    <tr><td>Discount rate fields</td><td>Not available for Exempt leases${c('exp')}</td></tr>
    <tr><td>Note types</td><td>Compliance, General, Leasing Activities (default), Legal${c('exp')}</td></tr></table>`,
  accounting: `<p>Finance leases amortize a supplied ROU value straight-line over the remaining life; operating leases amortize it as lease expense minus interest${c('exp')}. Amortization expense comes from the ROU balance between the amortization start date and the lease or asset end date${c('exp')}.</p>`,
  flow: [['Create Lease', 'Type, class, index'], ['Overview', 'Options class, increases'], ['Amortization', 'Dates, rate'], ['Migration', 'If midlife']],
  example: `<p>Vision India (illustrative): office lease 1 April 2026 to 31 March 2031, Property Lease, Operating Lease, discount rate index for five-year leases. A one-month fit-out period means amortization starts 1 May 2026.</p>
    <p>Oracle's migrated-lease example: an ROU value of 100,000 and projected interest of 10,000 give total lease expense of 110,000${c('exp')}.</p>`,
  gotchas: `<ul><li>For a migrated lease you supply the ROU carrying values; Lease Accounting calculates the liability${c('exp')}.</li>
    <li>Exempt leases have no discount rate fields${c('exp')}.</li>
    <li>The lease's tabs, including Validations, Schedules, Attachments and History, are listed on Overview of Lease Creation${c('cre')}.</li></ul>`,
  reports: `<p>The Lease Details report shows the schedules once the lease is active${c('cre')}.</p>`,
  security: `<p>Not described for these topics.</p>`,
  takeaways: `<ul><li>Classification drives the treatment.</li><li>Liability and ROU come from flagged cash flows.</li><li>Midlife leases are migrated.</li></ul>`,
}));

FFA.topics['la-1a-3'] = T(['ast', 'pay', 'pia'], c => ({
  learn: `<ul><li>Adding assets.</li><li>Payment terms: purpose, type, frequency, stubs.</li><li>The ROU and Liability flags.</li><li>Payment increase agreements.</li></ul>`,
  usecases: `<ul><li>Vision India pays monthly rent plus quarterly maintenance with 5% increases each year.</li><li>An initial direct cost must go into ROU without becoming a liability.</li></ul>`,
  concept: `<p>Assets carry location and start and end dates; the asset end date starts out the same as the lease end date${c('ast')}. Payment terms hold the cash flows; each term's Accounting subtab says whether it counts toward ROU, Liability or Intercompany${c('pay')}.</p>
    <p>Payment increases (escalations) raise a payment by a fixed percentage, a fixed amount, an index-linked percentage, or the lower or higher of these${c('pia')}.</p>`,
  process: `<ol><li>On the Assets tab add each asset${c('ast')}.</li>
    <li>On the Payments tab pick a payment template, supplier and site, asset, start date, amount, arrears, purpose, type, frequency and either an end date or a number of payments${c('pay')}.</li>
    <li>On the Accounting subtab tick Right-of-Use and Liability as needed, and set tax and accounts${c('pay')}.</li>
    <li>If increases apply, create a payment increase agreement on its tab: template, fixed % or amount, first assessment date, frequency (annual or semiannual) and years${c('pia')}.</li></ol>`,
  config: `<table><tr><th>Item</th><th>Values or rule</th></tr>
    <tr><td>Frequency</td><td>Annually, Monthly, One Time, Quarterly, Semiannually${c('pay')}</td></tr>
    <tr><td>End date vs number of payments</td><td>One or the other, not both${c('pay')}</td></tr>
    <tr><td>Right-of-Use only</td><td>Capitalize into ROU without liability, such as initial direct cost${c('pay')}</td></tr>
    <tr><td>Stub (equipment)</td><td>Always in the last payment period${c('pay')}</td></tr>
    <tr><td>Stub (property)</td><td>First, last or both, whichever is partial${c('pay')}</td></tr>
    <tr><td>First assessment date</td><td>Not before lease start or after lease end${c('pia')}</td></tr></table>`,
  accounting: `<p>Default accounts on payment terms include Right-of-Use, Lease Liability, Lease Expense, Accumulated Amortization, Amortization Expense, Interest Expense, Payables Clearing, Payables Liability, Gain or Loss, Foreign Exchange Gain or Loss, Noncompliance Expense and Accrued Liability${c('pay')}.</p>`,
  flow: [['Asset', 'Location, dates'], ['Payment term', 'Template, supplier'], ['Flags', 'ROU, Liability'], ['Increase', 'Fixed or index']],
  example: `<p>Vision India (illustrative): rent INR 100,000 monthly in arrears, flagged ROU and Liability; maintenance quarterly, flagged neither, so it isn't capitalized; a fixed 5% annual increase on rent from the first anniversary.</p>`,
  gotchas: `<ul><li>A partial final month is prorated with the lease's proration rule and created as a stub, which you can edit${c('pay')}.</li>
    <li>With Compound basis, each increase builds on the previous base plus increase${c('pia')}.</li>
    <li>A payment line can be split to change periods after an amendment date${c('pay')}.</li>
    <li>Total Payment Schedules shows base, increase and final amounts${c('pay')}.</li></ul>`,
  reports: `<p>Payment schedules appear on the Schedules tab with the Payables invoices${c('pay')}.</p>`,
  security: `<p>Not described for these topics.</p>`,
  takeaways: `<ul><li>The flags decide what is capitalized.</li><li>End date or count, never both.</li><li>Increases need Payment Increase Applicable = Yes.</li></ul>`,
}));

FFA.topics['la-1a-4'] = T(['opt', 'mil', 'rgt', 'obl'], c => ({
  learn: `<ul><li>Recording options on a lease.</li><li>Milestones and notifications.</li><li>Rights and obligations as lease abstract data.</li></ul>`,
  usecases: `<ul><li>Vision US has a five-year renewal option and needs a reminder six months before it can be exercised.</li><li>Facilities staff need to see who pays for HVAC repairs.</li></ul>`,
  concept: `<p>Options carry their own payment details and ROU and Liability flags, like payment terms${c('opt')}. Milestones record key dates and remind people so options and other date-sensitive items aren't missed${c('mil')}. Rights record entitlements such as parking or sublease${c('rgt')}; obligations record duties such as maintenance and who pays${c('obl')}.</p>`,
  process: `<ol><li>On the Options tab add each option with payment template, supplier, option type, dates, amount and frequency; set the accounting flags${c('opt')}.</li>
    <li>On the Milestones tab pick a milestone type, object, milestone date, first notice date and notification frequency${c('mil')}.</li>
    <li>On Rights and Obligations add rights (type, grant type, key date) and obligations (type, responsibility, paid by, amount)${c('rgt')}${c('obl')}.</li>
    <li>Run Process Milestone Notifications to send reminders; see ${L('la--la-1e-2', 'side panel processes')}.</li></ol>`,
  config: `<table><tr><th>Item</th><th>Values</th></tr>
    <tr><td>Milestone type</td><td>Lease Expiration, Asset Expiration, Exercise Option${c('mil')}</td></tr>
    <tr><td>Milestone status</td><td>Pending, Notified, Past Due, Completed, Canceled${c('mil')}</td></tr>
    <tr><td>Notification frequency</td><td>One Time (default) to Annual${c('mil')}</td></tr>
    <tr><td>Grant type</td><td>Consult Legal, Silent, Yes, No${c('rgt')}</td></tr>
    <tr><td>Paid By</td><td>Lessee, Manager${c('obl')}</td></tr></table>`,
  accounting: `<p>Option payments flagged ROU or Liability are measured like payment terms${c('opt')}. Rights and obligations are records only; the pages describe no accounting for them.</p>`,
  flow: [['Options', 'Payments + flags'], ['Milestones', 'Dates + notices'], ['Rights', 'Entitlements'], ['Obligations', 'Duties + payer']],
  example: `<p>Vision US (illustrative): Exercise Option milestone dated 30 June 2030, first notice 1 January 2030, monthly reminders to the lease administrator.</p>`,
  gotchas: `<ul><li>The first notice date can't be after the milestone date; it defaults to the milestone date${c('mil')}.</li>
    <li>Delete the milestone date and no notification is sent${c('mil')}.</li>
    <li>Milestones can also be added from the Milestones subtab of an asset, payment or option${c('mil')}.</li>
    <li>Rights and obligations can be canceled from their tables${c('rgt')}${c('obl')}.</li></ul>`,
  reports: `<p>The dashboard shows upcoming milestones and options; see ${L('la--la-1e-2', 'dashboard')}.</p>`,
  security: `<p>Not described for these topics.</p>`,
  takeaways: `<ul><li>Options can change measurement.</li><li>Milestones protect deadlines.</li><li>Rights and obligations are abstract data.</li></ul>`,
}));
})();
