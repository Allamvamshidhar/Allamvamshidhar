#!/usr/bin/env bash
# Re-downloads the Oracle 26D source PDFs (not committed: Oracle copyright, ~55 MB) and extracts text.
set -euo pipefail
cd "$(dirname "$0")"; mkdir -p pdf txt
B=https://docs.oracle.com/en/cloud/saas/financials/26d; C=https://docs.oracle.com/en/cloud/saas/applications-common/26d
for u in $B/faigl/implementing-enterprise-structures-and-general-ledger.pdf $B/faugl/using-general-ledger.pdf \
  $B/fafcf/implementing-common-features-for-financials-and-project-management.pdf $B/faiac/implementing-accounting-hub.pdf \
  $B/faisl/implementing-subledger-accounting.pdf $B/fausl/using-subledger-accounting.pdf $B/oafrm/security-reference-for-financials.pdf \
  $B/facsf/getting-started-with-your-financials-implementation.pdf $B/ocuar/using-analytics-and-reports-for-financials.pdf \
  $B/faups/using-financials-for-the-public-sector.pdf $C/oacpr/using-common-features.pdf $C/oafsm/using-functional-setup-manager.pdf \
  $C/faesc/understanding-enterprise-structures.pdf $C/faser/securing-erp.pdf \
  $B/faipp/implementing-payables-invoice-to-pay.pdf $B/fappp/using-payables-invoice-to-pay.pdf \
  $B/faofc/using-receivables-credit-to-cash.pdf $B/fairp/implementing-receivables-credit-to-cash.pdf \
  $B/faalm/using-assets.pdf $B/faias/implementing-assets.pdf $B/fautx/using-tax.pdf $B/faitx/implementing-tax.pdf $B/fawde/using-expenses.pdf $B/faiex/implementing-expenses.pdf $B/fafrm/using-revenue-management.pdf $B/faula/using-lease-accounting.pdf $B/faila/implementing-lease-accounting.pdf \
  https://docs.oracle.com/en/cloud/saas/procurement/26d/oaprc/using-procurement.pdf; do
  f=pdf/$(basename "$u"); [ -s "$f" ] || curl -sS --retry 3 -o "$f" "$u"
  pdftotext -layout "$f" "txt/$(basename "$f" .pdf).txt"
done
