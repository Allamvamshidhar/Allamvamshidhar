
## Fixed Assets 1E (Transfers)
- All facts from faalm 26D sections a113–a128 and "How can I adjust the number of units in an asset?".
- The in-book transfer pages give steps only, not journal entries. The fa-1e-1 accounting note is tagged "⚠ Unverified — field knowledge".
- "Accounting for Transfers Between Books": the Gross method example table in the 26D text has figures that don't add up as described (it says NBV basis; cost 276,000 vs receivable 207,000). Only the consistent Net book value example (22,000 / 5,866.67 / 16,133.33) is used.
- Errors fa-masstr-blocked and fa-masstr-rows-error come from the error table and correction steps in "How Mass Transfers Import Data Is Processed".

## Fixed Assets 1F (Tax books)
- Sources: faalm a76–a80 (26D). Oracle's mass copy example (14,000 + 1,000) is used with Vision US as the company; the figures are Oracle's.
- The line linking the book-to-tax NBV difference to deferred depreciation ties to 1D.2 ("Deferred Depreciation").
- No errors added: the pages describe failure output but give no specific Oracle error-and-fix pairs beyond the gotchas.

## Fixed Assets 1G (Retirements)
- Sources: faalm a178–a194 (26D).
- "Review Journal Entries for Retirement Transactions": the 26D example is internally inconsistent. The text says accumulated depreciation is debited 2,500 and the table says 2,000, and the gain/loss lines don't match the formula. The page's formula and list of entry components are used. The Vision India figures are an illustration worked from that formula, labelled as such.
- The reinstatement example (4,000 / 500 / 250 / 2,750 / 2,000) is consistent and is quoted as Oracle's.
- Error fa-massret-error comes from step 9 of "Perform a Mass Cost Retirement".

## Fixed Assets 1H (CIP) and 1I (Group assets)
- Sources: faalm a131–a133 and a44–a52 (26D), plus "Transfer Source Lines from CIP Assets to Capitalized Assets" for the cross-link.
- The CIP-to-cost-account GL movement isn't described in these pages, so it's tagged "⚠ Unverified — field knowledge".
- Group options marked "See the Group Asset Options topic in the Implementing Assets guide" (Recognize Gain or Loss, Terminal Gain or Loss, Tracking Method) are only named here. They're explained in config section 2 from faias.
- No errors added: these pages give rules, not error and fix pairs.

## Fixed Assets 1J (Leases)
- Sources: faalm a34–a43 (26D).
- The lessor, lease number and description in Oracle's "Create a Leased Asset" example are not reproduced. The example uses Vision US with Oracle's amounts (60 months, 1,000, 5%, 800).
- The termination example (250,000 at 6.33%, and so on) is generic, with no company names, and is quoted as Oracle's.
- The 26D text says the lease liability to be retired is "minus the increase in the termination penalty" in the formula but "plus" in the worked example. The topic gives the formula as written.

## Fixed Assets 1K (Impairment and revaluation)
- Sources: faalm a159–a177 (26D).
- The company name in Oracle's CGU example is not reproduced. Its figures are applied to Vision Gulf and labelled as Oracle's.
- Conflict: "How can I roll back an impairment transaction?" says the status changes to Deleted after rollback, but "How Impairment Status Is Set" lists Rollback Complete. The topic shows only the status table.
- Conflict: "How can I delete an impairment transaction?" names Depreciation Failed and Posting Failed statuses, while the status table uses Preview Failed and Post Failed. The topic quotes the delete rule as written.

## Fixed Assets 1L (Physical inventory)
- Sources: faalm a153–a158 (26D). Three errors come from "Physical Inventory Corrective Actions".
- "Process Physical Inventory Data" says to search for the Manage Physical Inventory task in the Scheduled Processes work area. The comparison page says to open it from the Assets landing page Tasks panel. The topic names only the task.

## Fixed Assets 1M (Approvals and Transaction Console)
- Sources: faalm a95–a112 (26D).
- The sample user names and book names in Oracle's rule examples are not reproduced; only the banding pattern is described.
- fa-approval-failed combines three pages: rules must be exhaustive, the console shows failing rule conditions, and Recover restarts after the fix.

## Fixed Assets 1N (Reports and period close)
- Sources: faalm a195–a202 plus the close-related pages already used in 1A and 1D.
- "Assets Subject Areas, Folders, and Attributes" says Assets has eight subject areas but lists three in the 26D text. Only the three listed are named.
- The advice to close Assets before GL is tagged "⚠ Unverified — field knowledge".

## Fixed Assets 2A (Rapid implementation and flexfields)
- Sources: faias i3–i10 and i15 (26D). The MOS KB reference in "Implement Assets" is not followed: it needs a login.

## Fixed Assets 2B and 2C (Locations, system controls and books)
- Sources: faias i11–i14, i16–i24 and "Group Asset Options" (26D).
- The book and ledger names and sample account values in Oracle's "Create a Corporate Book" and "Create a Tax Book" are not reproduced; only the field names are used.
- Error fa-ma-not-transferred is the untransferred-invoice case in "Example of an Asset Book Using the Primary Balancing and Natural Account Segments".

## Fixed Assets 2D and 2E (Calendars, conventions, capitalization thresholds)
- Sources: faias i25–i33 (26D). Error fa-deprn-no-next-fy comes from the note in "Fiscal Years".

## Fixed Assets 2F (Depreciation methods)
- Sources: faias i34–i42 (26D). The annuity figures are Oracle's example, quoted without company names.

## Fixed Assets 2G (Categories, CGUs, price indexes)
- Sources: faias i43–i51, i65, i66 (26D). The book and account values in Oracle's category examples are not reproduced.

### FA 2H.1 — profile options, segregation of duties, enablement, aliases (faias)
- All six profile options, defaults and ranges paraphrased from "Assets Profile Options" (26D). The Default Book "effect" text is truncated in the PDF extraction; only "book shown by default" is stated.
- Role-copy steps, privilege codes, lookup types ORA_FA_ALLOW_OVERRIDE / ORA_FA_ALLOW_REVAL and profile code FA_IMPAIRMENT_PREPARER are taken verbatim as identifiers (names, not prose).
- Oracle's example alias "HQ" replaced with a Vision alias in use cases; no unverified claims added.

### FA 2I.1 — Assets security (oafrm, faser, faalm)
- Duty comparison built from the 26D Security Reference role hierarchies (Asset Accountant p.582ff, Asset Accounting Manager p.616ff). Only duties listed in those tables are shown.
- Book data-access steps from faalm "Access Requirements for Transferring Assets to Another Book" (Manage Asset Book Data Access for Users, spreadsheet, LDAP processes). Oracle's sample user name in faser "Data Access" not reproduced.

### FA 3.1 — What's New 26A–27A (readiness pages, public)
- Features taken from the Financials What's New TOCs 26A–27A (Assets and related Lease Accounting entries) and each feature page, fetched from docs.oracle.com readiness (no login). Enablement paraphrased from each page's "Steps to enable and configure".
- Opt-in expirations: optin.html (current Opt-In Expirations) lists Assets entries only up to the annuity depreciation method (introduced 24C, expired 25B). Lease Accounting "No Longer Optional From" dates come from the feature pages.
- Idea Lab references on feature pages point to Customer Connect (login) — not followed.
