# Verification log

Release used: **Oracle Fusion Cloud Financials 26D** (checked 2026-12-17; 26D, 26C, 26B all load).

## Source access issues
| Date | Source | Issue | Action |
|---|---|---|---|
| 2026-12-17 | community.oracle.com/customerconnect | Returns Oracle firewall error page (`fw_error_www`, HTTP 403) to automated requests, even with host allowed | No posts read. Awaiting decision (topic map, item 1) |
| 2026-12-17 | fafaq/financials-questions-and-answers.pdf | Downloaded file is empty | Use HTML pages instead |
| 2026-12-17 | readiness/erp/<rel>/fin<rel>/ | URL in brief redirects; correct path is `fins<rel>` | Used `fins26a`…`fins27a` |

## Not found in docs (26D)
| Item | Searched | Result |
|---|---|---|
| GL "mass changes" | FAIGL, FAUGL, FAUPS | 0 hits |
| GL "mass approval" | FAIGL, FAUGL, FAUPS | 0 hits |
| "Auto-accounting rules" in GL | FAIGL, FAUGL | GL documents "Accounting Automation"; AutoAccounting is a Receivables term |
| "Establishments" | FAIGL | 1 passing mention only |
| "Permanently Closed" period status | FAIGL, FAUGL | 1 mention in FAIGL; full status matrix still to confirm |

## Unverified items (field knowledge)
_None yet: content not written._
