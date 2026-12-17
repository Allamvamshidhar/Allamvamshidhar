# Payables (AP) topic map: draft for approval

Release 26D. Same layout as GL: **1. How to use** (process), **2. Configuration**, **3. What's New**. Each topic gets the usual blocks: Concept, Process, Accounting impact, Configuration field tables, Process flow, Example, Use cases, Gotchas, Errors, Reports, Security and Sources.

**Sources** (Oracle Help Center 26D, all public PDFs and HTML):

| Code | Guide | Used for |
|---|---|---|
| FAPPP | Using Payables Invoice to Pay | Invoices, payments, reports, close |
| FAIPP | Implementing Payables Invoice to Pay | Options, configuration, disbursements setup |
| OAPRC | Using Procurement (Supplier chapters only) | Suppliers |
| OAFRM | Security Reference for Financials | Job roles |
| FAUSL / FAUGL | Using Subledger Accounting / Using General Ledger | Accounting and AP-to-GL links back to GL topics |
| Readiness | Financials What's New 26A–26D | What's New |

**Sample data:** the Vision Group again. Vision India Pvt Ltd (101, INR), Vision US Inc (201, USD) and Vision Gulf FZE (301, AED), each with one Payables business unit. Suppliers are made up and labelled illustrative.

**Out of scope (separate modules later):** Cash Management and bank reconciliation, Expenses, Oracle Tax setup (only the Payables side is covered), and purchasing (purchase orders are explained only as far as matching needs).

---

## 1. How to use (55 topics)

### 1A. Payables foundations
| ID | Topic | Level | Main source |
|---|---|---|---|
| ap-1a-1 | Invoice to pay in one picture: invoice → validate → approve → pay → account → close | basic | FAPPP Invoices, Payments |
| ap-1a-2 | How invoice components fit together: header, lines, distributions, installments | basic | How Invoice Components Fit Together |
| ap-1a-3 | Vision Group in Payables: business units, ledgers, sample suppliers | basic | (sample data) |
| ap-1a-4 | Payables security: business unit access and data | intermediate | Payables Security |

### 1B. Suppliers
| ID | Topic | Level | Main source |
|---|---|---|---|
| ap-1b-1 | The supplier model: supplier, addresses, sites, site assignments, contacts | basic | OAPRC Oracle Supplier Model |
| ap-1b-2 | Create a supplier, profile change requests and approval | basic | Create Supplier; Request/Approve Supplier Profile Change |
| ap-1b-3 | Import, merge and inactivate suppliers | intermediate | Import Suppliers; Merge Suppliers; Inactivate Suppliers Based on Activity |
| ap-1b-4 | Supplier bank accounts and bank account validation | intermediate | FAIPP Set Up a Supplier's Bank Account; Bank Account Validation Service |
| ap-1b-5 | Supplier registration and taxpayer ID sharing | intermediate | Supplier Registration Process; Supplier Taxpayer ID Sharing |

### 1C. Invoices
| ID | Topic | Level | Main source |
|---|---|---|---|
| ap-1c-1 | Invoice types: standard, credit memo, debit memo, prepayment, withholding, interest… | basic | Invoice Types |
| ap-1c-2 | Create an invoice; the Invoices landing page | basic | Invoices Landing Page |
| ap-1c-3 | Invoice line types and distributions; distribution sets | basic | Invoice Line Types; Invoice Distributions |
| ap-1c-4 | Matching to purchase orders and receipts; Match in Full | intermediate | Matching Invoice Lines; Creating Invoices Using Match in Full |
| ap-1c-5 | Freight and miscellaneous charge allocations | intermediate | Freight and Miscellaneous Charge Allocations |
| ap-1c-6 | Taxes and withholding tax on invoices | intermediate | Taxes on Invoices; Define Payables Setup for Withholding Tax |
| ap-1c-7 | Payment terms and installments | basic | Payment Terms; Invoice Installments; How Installments Are Recalculated |
| ap-1c-8 | Prepayments: create, apply, unapply | intermediate | Prepayments |
| ap-1c-9 | Invoice corrections: price, quantity, amount | intermediate | Invoice Corrections |
| ap-1c-10 | Recurring invoices | intermediate | Example of Creating Recurring Invoices |
| ap-1c-11 | Invoice import: spreadsheet, FBDI, interface tables, Import Payables Invoices | intermediate | AP_INVOICES_INTERFACE; AP_INVOICE_LINES_INTERFACE; Import Payables Invoices Report |
| ap-1c-12 | Scanned and electronic invoices: IDR, routing incomplete invoices, supplier portal | intermediate | Scan Invoices Using IDR; Routing Incomplete Invoices; Electronic Invoices |
| ap-1c-13 | Deferred expenses and multiperiod accounting | advanced | Deferred Expenses |
| ap-1c-14 | Invoices for assets, projects, cost management and landed cost | advanced | Track as Asset; Projects; Cost Management; Landed Cost |
| ap-1c-15 | Automated intercompany cross charge of Payables invoices | advanced | Automated Intercompany Cross Charge of Payables Invoices |
| ap-1c-16 | Payment requests | intermediate | FAIPP Payment Requests; Payment Requests Import Report |
| ap-1c-17 | Payables Agent (AI invoice processing) | advanced | Overview of Payables Agent |

### 1D. Validation and holds
| ID | Topic | Level | Main source |
|---|---|---|---|
| ap-1d-1 | How invoices are validated | basic | How Invoices Are Validated |
| ap-1d-2 | Invoice tolerances: price and quantity | intermediate | Invoice Tolerances; PO Quantity Tolerance; Price Corrections and Tolerances |
| ap-1d-3 | Holds: types, how they work, releasing | basic | Types of Holds; Invoice Holds and Releases; How Invoice Holds Work |
| ap-1d-4 | Tax calculation holds and account holds | intermediate | How Tax Calculation Holds Work; Fix an Account Hold |
| ap-1d-5 | Hold routing and consolidated hold notifications | advanced | Routing Invoices with Manually-Releasable Holds; Consolidating Hold Notification |

### 1E. Invoice approval
| ID | Topic | Level | Main source |
|---|---|---|---|
| ap-1e-1 | How invoices are approved; approval actions | basic | How Invoices Are Approved; Considerations for Approval Actions |
| ap-1e-2 | Approval rules in spreadsheet and workflow notifications | intermediate | Create/Manage Workflow Rules Using a Spreadsheet; Payables Workflow Notifications |
| ap-1e-3 | Excluding approval for imported invoices | intermediate | Exclude Approval for Invoices Imported from a Specific Source |

### 1F. Payments
| ID | Topic | Level | Main source |
|---|---|---|---|
| ap-1f-1 | Payment process requests: selection, review, build, format | basic | How Payment Process Requests Are Processed; PPR Template |
| ap-1f-2 | Pay through dates, payment dates, credits and Maximize Credits | intermediate | Pay Through Dates…; Maximize Credits; Credits Up to Zero |
| ap-1f-3 | Payment types (quick, manual, single, PPR), actions and statuses | basic | Considerations for Payment Types; Payment Actions, Types, and Statuses |
| ap-1f-4 | Electronic and check payments, positive pay, remittance advice | intermediate | Electronic Payments; Check Payments; Positive Pay; Separate Remittance Advice |
| ap-1f-5 | Skipped and spoiled documents; payment file errors | intermediate | Skipped and Spoiled Payment Documents; Resolving Transmission/Validation Errors |
| ap-1f-6 | Cross-currency and third-party payments | advanced | Cross-Currency Payments; Third-Party Payments |
| ap-1f-7 | Centralized payment processing; defaulting bank accounts and profiles | advanced | Centralized Payment Processing Across BUs; Population by Company Codes |
| ap-1f-8 | Payment approval | intermediate | How Payment Approval Is Processed |
| ap-1f-9 | Interest on overdue invoices | intermediate | Interest Invoices; How Interest Is Calculated |
| ap-1f-10 | Voids, payment status changes and escheatment | intermediate | How Payment Statuses Change; How Payments Are Escheated |
| ap-1f-11 | ISO 20022 SEPA and CGI credit transfers | advanced | ISO 20022 grouping, validations, mapping |

### 1G. Accounting
| ID | Topic | Level | Main source |
|---|---|---|---|
| ap-1g-1 | How invoices and payments are accounted | basic | How Invoices and Payments Are Accounted |
| ap-1g-2 | Variance accounts, missing conversion rates, cross-currency payment accounting | advanced | Variance Accounts; Missing Conversion Rates; Cross-Currency Payments Accounted |
| ap-1g-3 | Payment accounting options: at payment issue or clearing | intermediate | Guidelines for Payment Accounting Options |

### 1H. Period close and reconciliation
| ID | Topic | Level | Main source |
|---|---|---|---|
| ap-1h-1 | Closing a Payables period: exceptions, sweep, cancelling unsubmitted invoices | basic | Considerations for Closing a Payables Period; Period Close Exceptions; Unaccounted Transactions and Sweep |
| ap-1h-2 | Payables to GL reconciliation (links to GL 1C.11) | intermediate | Prepare Payables to GL Reconciliation; Payables to Ledger Reconciliation Report |
| ap-1h-3 | Trial balance, posted registers and open items revaluation | intermediate | Payables Trial Balance; Posted Invoice/Payment Register; Open Items Revaluation |

### 1I. Reports and analytics
| ID | Topic | Level | Main source |
|---|---|---|---|
| ap-1i-1 | Predefined invoice reports: aging, registers, audit listings, matching | basic | Oracle Fusion Payables Predefined Reports and invoice report pages |
| ap-1i-2 | Payments reports: cash requirement, discounts, payment register, PPR status | basic | Payments report pages |
| ap-1i-3 | US 1099 and withholding tax reports | intermediate | Submit US 1096 and 1099 Reports; Withholding Tax Reports |
| ap-1i-4 | Payables OTBI subject areas | intermediate | Payables Subject Areas, Folders, and Attributes |

## 2. Configuration (28 topics)

### 2A. Common options for Payables and Procurement
| ID | Topic | Level | Main source |
|---|---|---|---|
| ap-2a-1 | Manage Common Options: default distributions, accrual, escheatment (field table) | intermediate | Guidelines for Common Options; Default Distributions; Accruing Expense Items; Escheatment Options |
| ap-2a-2 | Automatic offsets and offset segments | advanced | Automatic Offsets; Offset Segments; balanced liability examples |

### 2B. Invoice options
| ID | Topic | Level | Main source |
|---|---|---|---|
| ap-2b-1 | Manage Invoice Options (field table) | intermediate | Guidelines For Invoice Options |
| ap-2b-2 | Document sequencing and attachment security | intermediate | Document Sequencing in Payables; Manage Attachment Security |
| ap-2b-3 | Discount and interest allocation methods | advanced | Discount Allocation Methods; Interest Allocation Methods |

### 2C. Payment options
| ID | Topic | Level | Main source |
|---|---|---|---|
| ap-2c-1 | Manage Payment Options and payment accounting (field table) | intermediate | Manage Payment Options; Payment Accounting Options |

### 2D. Payables configuration
| ID | Topic | Level | Main source |
|---|---|---|---|
| ap-2d-1 | Payables calendar and period frequencies | basic | Payables Calendar Period Frequencies; How Periods Are Generated |
| ap-2d-2 | Payment terms setup and reference data sharing | intermediate | Payment Terms; Reference Data Sharing; Terms Based on Days |
| ap-2d-3 | Distribution sets | basic | Distribution Sets |
| ap-2d-4 | Invoice tolerance setup and PO quantity tolerance | intermediate | Invoice Tolerances; Setting Up Tolerance Validation for PO Quantity |
| ap-2d-5 | Hold and release names | intermediate | Invoice Holds and Releases |
| ap-2d-6 | Transaction account definition (TAD) | advanced | Setting Up TAD; Activating TAD |
| ap-2d-7 | Auditing Payables business objects | intermediate | Business Objects for Payables |
| ap-2d-8 | Lease accounting invoices | advanced | Accounting Configuration for Lease Accounting Invoices |

### 2E. Tax reporting and withholding
| ID | Topic | Level | Main source |
|---|---|---|---|
| ap-2e-1 | Tax reporting and withholding tax options (field table) | intermediate | Withholding Tax Options; Calculation Point; Income Tax Reporting Options |
| ap-2e-2 | Withholding tax codes, rate types, classifications, certificates | advanced | Withholding Tax Codes; Rate Types; Classifications; Certificates and Exceptions |
| ap-2e-3 | US 1099 setup: income tax regions and reporting entities | intermediate | How You Use US 1099 Reporting; Reporting Entities; Reporting Limit Methods |

### 2F. Invoice processing and approval setup
| ID | Topic | Level | Main source |
|---|---|---|---|
| ap-2f-1 | Automated invoice processing: imaging, email intake, IDR options | intermediate | Integrated Invoice Imaging; Receiving Invoice Images from Email; IDR Options |
| ap-2f-2 | Invoice approval setup: rule attributes and rules | intermediate | Attributes for Invoice Approval Rules; How Invoices Are Approved |

### 2G. Disbursements (Payments setup)
| ID | Topic | Level | Main source |
|---|---|---|---|
| ap-2g-1 | Payment methods, usage rules and defaulting | intermediate | Payment Methods; Usage Rules; Payment Method Defaulting |
| ap-2g-2 | Payment process profiles (field table) | intermediate | Payment Process Profiles |
| ap-2g-3 | Formats, validations and Analytics Publisher templates | advanced | How You Set Up Formats; Options for Validations; user-defined validations |
| ap-2g-4 | Transmission configurations, payment systems and encryption (PGP) | advanced | Transmission Configurations; Payment Systems; PGP |
| ap-2g-5 | Payment approval setup and Granting Payment Function Access | intermediate | How You Set Up Payment Approval; Granting Payment Function Access |
| ap-2g-6 | Payments security: encryption, masking, PII removal | intermediate | Options for System Security; Enable Encryption; Removal of PII |

### 2H. Rapid implementation and business events
| ID | Topic | Level | Main source |
|---|---|---|---|
| ap-2h-1 | Invoice and payment configuration for rapid implementation | basic | Overview of Invoice and Payment Configuration for Rapid Implementation |
| ap-2h-2 | Business events for Payables and Payments | advanced | Business Events for Payables/Payments; profile options |

### 2I. Security
| ID | Topic | Level | Main source |
|---|---|---|---|
| ap-2i-1 | Payables job roles and duties | intermediate | OAFRM Payables job role pages (confirmed before writing) |

## 3. What's New (1 topic)
| ID | Topic | Level | Main source |
|---|---|---|---|
| ap-3-1 | Payables and Payments: 26A–26D, 27A upcoming, opt-in expirations | intermediate | Financials What's New readiness pages |

**Total: 84 topics.** Plus: section quizzes, a Payables errors library (target 40+), a standalone Q&A bank (target 150+), glossary terms, and VERIFICATION.md sections.
