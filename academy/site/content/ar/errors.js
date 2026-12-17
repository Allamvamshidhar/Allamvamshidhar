// Receivables errors library. Only fixes supported by Oracle 26D pages.
(function () {
const S = FFA.S;
FFA.errors.ar = [
{ id: 'ar-no-remit-to', title: 'Transaction can\'t be completed, or AutoInvoice rejects it: no remit-to address', cause: 'A remit-to address is required to complete a transaction. AutoInvoice rejects every transaction for which it can\'t determine one.', fix: ['Define a remit-to address that covers the customer site\'s location, or a default remit-to address.', 'Resubmit AutoInvoice for the rejected lines.'], prevention: 'Define remit-to addresses (step 5 of the seven setups) before go-live.', topics: ['ar-1a-1', 'ar-2b-3'], sources: [S('fairp', 'Simple Configuration to Operate Receivables')] }
];
})();
