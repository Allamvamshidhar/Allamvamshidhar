// Daily insights, batch 15: Tax setup and Expenses. Each paraphrases the cited 26D FAQ page. Append only.
(function () {
const S = FFA.S, I = t => S('faitx', t), W = t => S('fawde', t);
const add = (src, meta, fn) => (FFA.insights = FFA.insights || []).push(Object.assign(FFA.topic({ a: src }, ['a'], fn), meta));

add(I('What happens during spreadsheet upload?'), { id: 'ins-tx-upload-noupdate', title: 'Tax spreadsheet upload adds new records only, and skips what already exists', modules: ['tx'], level: 'intermediate', topics: ['tx-1b-3'] }, c => ({
  problem: `A rate was changed in the workbook and re-uploaded, but nothing changed.`,
  flow: [['Rule', `Upload compares with existing setup and inserts only records that don't exist ${c('a')}.`]],
  resolution: `<ol><li>Update existing setup on screen, or through the worksheets that allow updates ${c('a')}.</li></ol>`,
  why: `A re-upload isn't an update.`,
}));
add(I('Can I update an existing tax configuration using spreadsheet upload?'), { id: 'ins-tx-upload-update-fields', title: 'Spreadsheet updates to tax setup are limited to some rate and recovery rate fields', modules: ['tx'], level: 'intermediate', topics: ['tx-1b-3', 'tx-1b-2'] }, c => ({
  problem: `Can the rapid setup workbook update any existing field?`,
  flow: [['Rule', `Only specific tax rate and tax recovery rate fields, on named worksheets ${c('a')}.`]],
  resolution: `<ol><li>Change everything else on screen ${c('a')}.</li></ol>`,
  why: `Plan mass changes around it.`,
}));
add(I('How can I identify the cause of an error during a tax spreadsheet upload?'), { id: 'ins-tx-upload-log', title: 'Tax workbook upload failed: read the log on Monitor Upload and Download Processes', modules: ['tx'], level: 'basic', topics: ['tx-1b-3'] }, c => ({
  problem: `The tax configuration upload ended with an error.`,
  flow: [['Where', `Manage Tax Regimes › Monitor Upload and Download Processes › output and log for the process ID ${c('a')}.`]],
  resolution: `<ol><li>Correct the spreadsheet and upload again ${c('a')}.</li></ol>`,
  why: `The log gives the row and the reason.`,
}));
add(I("What's the difference between the Tax Configuration Workbook and the Tax Implementation Workbook?"), { id: 'ins-tx-two-workbooks', title: 'Tax Configuration Workbook for common setup, Tax Implementation Workbook for your organization', modules: ['tx'], level: 'intermediate', topics: ['tx-1b-3'] }, c => ({
  problem: `Which workbook loads a state sales tax rate, and which loads your own setup?`,
  flow: [['Configuration', `Common tax setup, for example a state sales tax rate for everyone ${c('a')}.`], ['Implementation', `Setup specific to your organization, in Tax and supporting products ${c('a')}.`]],
  resolution: `<ol><li>Load common setup first, then organization setup. ⚠ Unverified — field knowledge.</li></ol>`,
  why: `The wrong workbook rejects the rows.`,
}));
add(I('Can I only use the rapid implementation task list to create my tax configuration?'), { id: 'ins-tx-task-lists', title: 'Three ways to build tax setup: rapid, standard and advanced task lists', modules: ['tx'], level: 'basic', topics: ['tx-1b-3'] }, c => ({
  problem: `Is rapid implementation the only option?`,
  flow: [['Options', `Rapid implementation, Define Tax Configuration, Define Advanced Tax Configuration ${c('a')}.`]],
  resolution: `<ol><li>Rapid for the basics; advanced for complex rules ${c('a')}.</li></ol>`,
  why: `Mix them as needed.`,
}));
add(I("What's the minimum setup to enable a tax for transactions or simulation?"), { id: 'ins-tx-minimum-enable', title: 'Minimum before enabling a tax: the tax itself plus its direct rule defaults', modules: ['tx'], level: 'intermediate', topics: ['tx-1b-3', 'tx-1d-1'] }, c => ({
  problem: `Enable for simulation is greyed out on a new tax.`,
  flow: [['Minimum', `Complete the tax pages and the direct defaults: place of supply, registration, calculation formula, taxable basis ${c('a')}.`]],
  resolution: `<ol><li>Fill the defaults, then enable ${c('a')}.</li></ol>`,
  why: `Without defaults the engine can't calculate.`,
}));
add(I('What happens if I use a subscription from a legal entity?'), { id: 'ins-tx-le-subscription', title: 'Use legal entity tax subscription locks the business unit tax profile', modules: ['tx'], level: 'advanced', topics: ['tx-1c-1', 'tx-1b-4'] }, c => ({
  problem: `The business unit tax profile can't be edited.`,
  flow: [['Effect', `The business unit uses the legal entity's tax setup, and you can't update the business unit profile ${c('a')}.`]],
  resolution: `<ol><li>Decide this at design time ${c('a')}.</li></ol>`,
  why: `It changes where tax setup lives.`,
}));
add(I("What's the difference between using tax exemptions and tax rules to modify the taxable nature of a transaction?"), { id: 'ins-tx-exempt-vs-rule', title: 'Tax rule vs exemption: only the exemption leaves a reportable tax line', modules: ['tx'], level: 'advanced', topics: ['tx-1c-3', 'tx-1d-1'] }, c => ({
  problem: `Exempt sales are missing from the tax report.`,
  flow: [['Applicability rule', `Excludes the transaction; no tax lines, so it's missing from many tax reports ${c('a')}.`], ['Exemption', `On the customer's party tax profile; creates a tax line you can report ${c('a')}.`]],
  resolution: `<ol><li>Use exemptions where exempt sales must be reported ${c('a')}.</li></ol>`,
  why: `Many returns ask for exempt sales.`,
}));
add(I('How to stop a tax from applying in Procurement but still run in other modules?'), { id: 'ins-tx-stop-procurement', title: 'Stop a tax on POs only: configuration owner tax options for Purchase Order event class', modules: ['tx'], level: 'advanced', topics: ['tx-1b-4', 'tx-1e-1'] }, c => ({
  problem: `Tax on POs confuses buyers, but invoices still need it.`,
  flow: [['How', `Configuration owner tax option for the event class Purchase Order and Agreement for Enterprise Tax; deselect Allow tax applicability ${c('a')}.`]],
  resolution: `<ol><li>Set it for the business unit or legal entity ${c('a')}.</li></ol>`,
  why: `Event-class options target one flow.`,
}));
add(I('How to enable tax calculation on rounded amounts for Payables invoices?'), { id: 'ins-tx-rounded-calc', title: 'Calculate AP tax on rounded entered amounts to cut conversion rounding differences', modules: ['tx', 'ap'], level: 'advanced', topics: ['tx-1e-1'] }, c => ({
  problem: `USD invoices in Vision India show paisa differences between line and tax conversion.`,
  flow: [['What it does', `Calculates tax on rounded entered amounts before converting to ledger currency ${c('a')}.`]],
  resolution: `<ol><li>Enable it where rounding noise matters ${c('a')}.</li></ol>`,
  why: `Less reconciliation noise.`,
}));
add(I('When do I use Oracle Fusion Tax to update the Payables withholding tax setup?'), { id: 'ins-tx-wht-in-tax', title: 'Payables withholding setup: some details live only in Oracle Tax', modules: ['tx', 'ap'], level: 'advanced', topics: ['tx-1e-3'] }, c => ({
  problem: `Withholding works in Payables but a single rate on the total basis isn't possible.`,
  flow: [['Rule', `No need to redo Payables setup in Tax, but some details, such as rate schedules for a single rate on the total taxable basis, are set only in Tax ${c('a')}.`]],
  resolution: `<ol><li>Add those details in Tax ${c('a')}.</li></ol>`,
  why: `Two places to look.`,
}));
add(I('Can I adjust the monthly limits once they\'re created?'), { id: 'ins-tx-exempt-limit-adjust', title: 'Adjust a supplier exemption limit with a signed adjustment', modules: ['tx'], level: 'advanced', topics: ['tx-1c-3'] }, c => ({
  problem: `A supplier's monthly exemption limit must drop by 25,000.`,
  flow: [['How', `Adjust Exemption Limit › enter −25,000 in Adjustment; it subtracts from the current month ${c('a')}.`]],
  resolution: `<ol><li>Use a negative value to reduce ${c('a')}.</li></ol>`,
  why: `No need to recreate the limit.`,
}));
add(I('When does a party tax profile get created for a third party?'), { id: 'ins-tx-third-party-ptp', title: 'Third-party tax profiles are created with the customer or supplier', modules: ['tx'], level: 'basic', topics: ['tx-1c-1'] }, c => ({
  problem: `Where do a supplier's tax registrations go?`,
  flow: [['Auto', `Creating a customer or supplier with tax setup creates its tax profile; edit it ${c('a')}.`], ['Manual', `Create Third-Party Tax Profile or Site Tax Profile ${c('a')}.`]],
  resolution: `<ol><li>Edit the auto-created profile ${c('a')}.</li></ol>`,
  why: `Registrations drive tax.`,
}));
add(I("What's the difference between legal classifications and fiscal classifications?"), { id: 'ins-tx-legal-vs-fiscal', title: 'Legal classifications give status; fiscal classifications decide the tax', modules: ['tx'], level: 'intermediate', topics: ['tx-1c-2'] }, c => ({
  problem: `Two similar fields on a party tax profile.`,
  flow: [['Legal', `Tied to a legal entity; gives legal status in a country and guides tax determination ${c('a')}.`], ['Fiscal', `Decide when tax applies, how much and how much is recoverable ${c('a')}.`]],
  resolution: `<ol><li>Base rules on fiscal classifications ${c('a')}.</li></ol>`,
  why: `Avoids a wrong condition.`,
}));
add(I("Why are controls and defaults important?"), { id: 'ins-tx-defaults', title: 'Tax setup defaults flow from regime to tax to rate: set them high', modules: ['tx'], level: 'basic', topics: ['tx-1b-4', 'tx-1b-1'] }, c => ({
  problem: `Every new tax needs the same values typed again.`,
  flow: [['Rule', `Values entered on the regime default to each tax under it, and so on ${c('a')}.`]],
  resolution: `<ol><li>Set defaults at the highest level ${c('a')}.</li></ol>`,
  why: `Less setup, fewer mistakes.`,
}));
add(W('Can I classify cash expenses as personal?'), { id: 'ins-ex-personal', title: 'Only corporate card expenses can be marked Personal', modules: ['ex'], level: 'basic', topics: ['ex-1b-2', 'ex-1a-1'] }, c => ({
  problem: `An employee wants to mark a cash expense as personal.`,
  flow: [['Rule', `Cash expenses can't be Personal; corporate card ones can; default is Business ${c('a')}.`]],
  resolution: `<ol><li>Don't claim personal cash at all ${c('a')}.</li></ol>`,
  why: `Personal only makes sense for card charges.`,
}));
add(W('Can I charge an expense item to a different cost center?'), { id: 'ins-ex-cost-center', title: 'Charging an expense to another cost centre needs Override Expense Account Allocation', modules: ['ex'], level: 'intermediate', topics: ['ex-1c-2'] }, c => ({
  problem: `A cross-team trip should go to the other team's cost centre.`,
  flow: [['Rule', `Needs the Override Expense Account Allocation privilege ${c('a')}.`]],
  resolution: `<ol><li>Grant it to those who need it ${c('a')}.</li></ol>`,
  why: `Controls who can move cost.`,
}));
add(W('Can I charge an expense item to a project and task?'), { id: 'ins-ex-project', title: 'Project expenses need the duty role and a project-enabled expense type', modules: ['ex'], level: 'intermediate', topics: ['ex-1a-1'] }, c => ({
  problem: `The project fields don't appear on an expense.`,
  flow: [['Rule', `Project Expense Allocation Duty, and a project-enabled expense type ${c('a')}.`]],
  resolution: `<ol><li>Check both ${c('a')}.</li></ol>`,
  why: `Two causes, two fixes.`,
}));
add(W('Can I enter corporate card transactions in the expense spreadsheet?'), { id: 'ins-ex-spreadsheet-cash', title: 'The expense spreadsheet takes cash expenses only', modules: ['ex'], level: 'basic', topics: ['ex-1a-1'] }, c => ({
  problem: `Offline, an employee tries to add card charges in the spreadsheet.`,
  flow: [['Rule', `Only cash transactions ${c('a')}.`]],
  resolution: `<ol><li>Card charges come from the card feed ${c('a')}.</li></ol>`,
  why: `Avoids double claims.`,
}));
add(W('Can I edit the recurring frequency of a recurring expense?'), { id: 'ins-ex-recurring', title: 'Recurring expense frequency can\'t be edited; duplicating drops the schedule', modules: ['ex'], level: 'basic', topics: ['ex-1a-1'] }, c => ({
  problem: `A monthly internet claim should become quarterly.`,
  flow: [['Rule', `Delete it and create a new recurring expense ${c('a')}.`]],
  resolution: `<ol><li>Recreate it ${c('a')}.</li></ol>`,
  why: `Duplicating won't help: the copy isn't recurring.`,
}));
add(W('How can I enforce corporate card usage policies?'), { id: 'ins-ex-card-usage', title: 'Force corporate card use with a cash limit per expense category', modules: ['ex'], level: 'intermediate', topics: ['ex-1b-2', 'ex-1c-1'] }, c => ({
  problem: `Employees pay hotels in cash and claim it.`,
  flow: [['How', `Manage Corporate Card Usage Policies: cash limit per category; above it, a warning or error ${c('a')}.`]],
  resolution: `<ol><li>Use an error for hotels and air ${c('a')}.</li></ol>`,
  why: `Card data is better audit evidence.`,
}));
add(W('How can I request for cash advance in a foreign currency?'), { id: 'ins-ex-advance-fx', title: 'A foreign-currency advance only nets against reports in the same currency', modules: ['ex'], level: 'intermediate', topics: ['ex-1b-1'] }, c => ({
  problem: `A USD advance didn't net against an INR expense report.`,
  flow: [['Rule', `The unapplied advance applies only to reports whose reimbursement currency matches ${c('a')}.`]],
  resolution: `<ol><li>Submit the report in the advance currency ${c('a')}.</li></ol>`,
  why: `Advances stay open otherwise.`,
}));
add(W('How can I resolve a corporate card dispute?'), { id: 'ins-ex-card-dispute', title: 'Recording a card dispute in Expenses doesn\'t resolve it', modules: ['ex'], level: 'basic', topics: ['ex-1b-2'] }, c => ({
  problem: `An employee disputed a charge in Expenses and thought that was enough.`,
  flow: [['Rule', `Contact the card provider; the record in the app doesn't resolve anything ${c('a')}.`]],
  resolution: `<ol><li>Call the issuer ${c('a')}.</li></ol>`,
  why: `Avoids unpaid card balances.`,
}));
add(W('When can an auditor return an expense report to a worker?'), { id: 'ins-ex-return', title: 'Auditors can return a report only before the invoice is created', modules: ['ex'], level: 'intermediate', topics: ['ex-1a-2'] }, c => ({
  problem: `An auditor wants a receipt added to an approved report.`,
  flow: [['Rule', `Ready for Payment Processing, active employee, approvals complete, no invoice yet ${c('a')}.`]],
  resolution: `<ol><li>Return it before invoices are created ${c('a')}.</li></ol>`,
  why: `After that it's a Payables problem.`,
}));
add(W("What's the reason I haven't been notified of my employee's expense report submission?"), { id: 'ins-ex-no-notify', title: 'No approval notification: auto-approved small amounts, or approval can\'t find you', modules: ['ex'], level: 'basic', topics: ['ex-1a-2', 'ex-1c-1'] }, c => ({
  problem: `A manager never saw an employee's report.`,
  flow: [['Reasons', `Immaterial amount auto-approved, or approval couldn't identify the supervisor, project manager or cost centre manager ${c('a')}.`]],
  resolution: `<ol><li>Check the employee's assignment ${c('a')}.</li></ol>`,
  why: `It's usually HR data.`,
}));
add(W('What can I do if my handwritten tip didn\'t show up in the receipt total while creating an expense?'), { id: 'ins-ex-tip', title: 'Expense Assistant allows up to 20% over the printed card receipt for tips', modules: ['ex'], level: 'basic', topics: ['ex-1a-1'] }, c => ({
  problem: `The scanned receipt missed the tip.`,
  flow: [['Card expenses', `No correction needed; up to 20% over the printed amount is accepted ${c('a')}.`]],
  resolution: `<ol><li>Leave it for card expenses ${c('a')}.</li></ol>`,
  why: `No manual edits.`,
}));
add(W('How can I be reimbursed for expenses that were incurred during a previous work assignment?'), { id: 'ins-ex-prev-assignment', title: 'Card charges from a previous assignment can still be claimed', modules: ['ex'], level: 'basic', topics: ['ex-1b-2'] }, c => ({
  problem: `An employee moved business units with charges still open.`,
  flow: [['How', `They show with Previous Assignment checked; add them to a report ${c('a')}.`]],
  resolution: `<ol><li>Claim them normally ${c('a')}.</li></ol>`,
  why: `Avoids lost charges.`,
}));
add(W('Can I request confirmation of a prior approval from a manager when the expense report is assigned to me for audit?'), { id: 'ins-ex-confirm-manager', title: 'Auditors can ask the manager to confirm approval', modules: ['ex'], level: 'intermediate', topics: ['ex-1a-2'] }, c => ({
  problem: `An auditor doubts a manager really reviewed a report.`,
  flow: [['How', `Audit Expense Report › Actions › Confirm Manager Approval; the first approver gets a notification ${c('a')}.`]],
  resolution: `<ol><li>Use it for high-value reports ${c('a')}.</li></ol>`,
  why: `A control that leaves a record.`,
}));
add(W('How can I enable expense auditors to audit expense reports for specific business units?'), { id: 'ins-ex-auditor-bu', title: 'Scope expense auditors by business unit with data roles', modules: ['ex'], level: 'intermediate', topics: ['ex-1a-2'] }, c => ({
  problem: `India auditors see Gulf reports.`,
  flow: [['How', `Assign business unit–specific expense auditor data roles ${c('a')}.`]],
  resolution: `<ol><li>Give each auditor only their business units ${c('a')}.</li></ol>`,
  why: `Least privilege.`,
}));
add(W('Can I upload multiple receipts and create several expenses at once?'), { id: 'ins-ex-one-receipt', title: 'Expense Assistant: one receipt at a time', modules: ['ex'], level: 'basic', topics: ['ex-1a-1'] }, c => ({
  problem: `A batch of receipts uploaded together didn't create expenses.`,
  flow: [['Rule', `Upload one, wait for processing, then the next ${c('a')}.`]],
  resolution: `<ol><li>Upload one by one ${c('a')}.</li></ol>`,
  why: `Saves retrying.`,
}));
})();
