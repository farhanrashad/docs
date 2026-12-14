---
id: index
title: "Accounting Enterprise Reports"
sidebar_label: "Accounting Enterprise Reports"
---

# Accounting Enterprise Reports

![Accounting Enterprise Reports banner](pathname:///odoo/20/accounting/account_enterprise/screenshots/banner.gif)

*Enterprise-style financial statements and a split-view bank reconciliation workspace for Odoo 20 Community — interactive reports, audit ledgers, aged and tax reports, plus PDF/XLSX exports, with no Enterprise licence required.*

## Overview

This app brings a complete financial reporting suite to Odoo 20 Community. Statements are built live on your journal entries and rendered in an interactive viewer with KPI cards, charts, live search, an audit drawer and annotations. On top of the reports, it adds a modern **split-view bank reconciliation** workspace so statement lines can be matched to invoices, bills and counterpart entries from a single screen.

Every report supports **full drill-down**, multi-period and multi-column comparison, and formatted **PDF** and **XLSX** exports.

Module: `dx_account_enterprise` · Odoo version: **20**

## Key features

- **Configurable report engine** — lines, expressions, columns, filters and variants define each financial report.
- **Financial statements** — Profit & Loss, Balance Sheet, Cash Flow Statement (operating, investing, financing) and an Executive Summary with key ratios; hierarchical expand/collapse with drill-down.
- **Audit and partner reports** — Trial Balance (initial balance, period debit/credit, ending balance), General Ledger, Journal Audit, Partner Ledger, Aged Receivable and Aged Payable (At Date, 1-30, 31-60, 61-90, 91-120, Older).
- **Tax report** — summarised sales taxes, purchase taxes and net tax payable/receivable.
- **Split-view bank reconciliation** — statement lines on the left, Match Items / Partner / Account / Models on the right, with an Odoo-style search bar (journal chip, cash in/out, matched filters, favourites) and a `Validate & Next (Ctrl+Enter)` shortcut.
- **Searchable analytic distribution** — type-to-filter analytic dropdowns with the native "Search More…" dialog and multi-plan percentage splits.
- **Tax / WHT and reconciliation models** — one-click templates such as Internal Transfers and Bank Fees, plus "save as model".
- **Exports and views** — one-click PDF/XLSX exports and Table / Split / Chart view modes that keep the active filters and comparisons.

## Who uses this app

| Role | What they do |
|---|---|
| **Accountant** | Runs statements, ledgers and bank reconciliation, and exports board-ready reports. |
| **Read-only / Auditor** | Views all journals, entries and reports without editing rights, using drill-down to source documents. |
| **Accounting manager** | Configures the report engine and external values, and manages report variants. |

The module also surfaces the full Accounting roles (Basic, Read-Only/Auditor, Accountant, Manager) on the user form, matching Enterprise behaviour.

## Before you install

- Odoo **Accounting** and **Analytic Accounting** apps (the module depends on `account`, `analytic` and `web`).
- An existing chart of accounts with some posted journal entries so the reports have data to display.

## Installation and setup

1. Open **Apps**, search for **Accounting Enterprise Reports**, and click **Install**.
2. The Invoicing root app is renamed to **Accounting**, and the report menus appear under **Accounting ‣ Reporting**.
3. Manager-only configuration lives under **Accounting ‣ Configuration ‣ Reporting**:
   - **Financial Reports** — define and edit the report engine (lines, expressions, columns and variants).
   - **Report External Values** — provide values referenced by report expressions.

## Where the reports live

| Group | Menu | Reports |
|---|---|---|
| **Statements** | Accounting ‣ Reporting ‣ Statements | Balance Sheet, Profit and Loss, Cash Flow Statement, Executive Summary |
| **Audit Reports** | Accounting ‣ Reporting ‣ Audit Reports | General Ledger, Trial Balance, Journal Audit |
| **Partner Reports** | Accounting ‣ Reporting ‣ Partner Reports | Partner Ledger, Aged Receivable, Aged Payable |
| **Taxes & Fiscal** | Accounting ‣ Reporting ‣ Taxes & Fiscal | Tax Report |
| **Bank Matching** | Accounting ‣ Transactions ‣ Bank Reconciliation | Split-view bank reconciliation workspace |

## Financial statements

Open any statement to get a live, hierarchical view with expandable lines, KPI cards and charts. Use the filters to change the date range, add comparison periods or columns, and scope by journal or analytic account.

![Profit and Loss](pathname:///odoo/20/accounting/account_enterprise/screenshots/screenshot_01_profit_and_loss.png)

*Profit and Loss with operating income, COGS, expenses and net profit hierarchy.*

![Report filters and exports](pathname:///odoo/20/accounting/account_enterprise/screenshots/screenshot_02_report_filters_exports.png)

*Filter by date, comparison periods, journals and analytic accounts — then export to PDF or XLSX.*

![Balance Sheet](pathname:///odoo/20/accounting/account_enterprise/screenshots/screenshot_03_balance_sheet.png)

*Balance Sheet with assets, liabilities and equity, and balanced real-time totals.*

![Cash Flow Statement](pathname:///odoo/20/accounting/account_enterprise/screenshots/screenshot_04_cash_flow.png)

*Cash Flow with operating, investing and financing movements and closing cash.*

## Audit, partner and tax reports

![Trial Balance](pathname:///odoo/20/accounting/account_enterprise/screenshots/screenshot_05_trial_balance.png)

*Trial Balance with initial balance, period debit/credit and ending balance.*

![General Ledger](pathname:///odoo/20/accounting/account_enterprise/screenshots/screenshot_06_general_ledger.png)

*General Ledger with running balances and expandable move lines.*

![Partner Ledger](pathname:///odoo/20/accounting/account_enterprise/screenshots/screenshot_07_partner_ledger.png)

*Partner Ledger for customer and vendor balances with drill-down to documents.*

![Aged Receivable](pathname:///odoo/20/accounting/account_enterprise/screenshots/screenshot_08_aged_receivable.png)

*Aged Receivable across At Date, 1-30, 31-60, 61-90, 91-120 and Older buckets.*

![Aged Payable](pathname:///odoo/20/accounting/account_enterprise/screenshots/screenshot_09_aged_payable.png)

*Aged Payable to plan vendor payments and cash outflow.*

![Tax Report](pathname:///odoo/20/accounting/account_enterprise/screenshots/screenshot_10_tax_report.png)

*Tax Report with sales taxes, purchase taxes and net tax.*

## Bank reconciliation workspace

Open **Accounting ‣ Transactions ‣ Bank Reconciliation** (the "Bank Matching" action). The bank journal card also shows a **"to reconcile"** button that opens the workspace pre-filtered to unreconciled statement lines.

![Bank reconciliation matching](pathname:///odoo/20/accounting/account_enterprise/screenshots/screenshot_11_bank_recon_matching.png)

*Split-view matching: statement lines on the left, match items and validation on the right.*

![Bank reconciliation accounts, tax and analytics](pathname:///odoo/20/accounting/account_enterprise/screenshots/screenshot_12_bank_recon_account_analytics.png)

*Assign counterpart accounts, tax/WHT and multi-plan analytic distribution.*

![Bank reconciliation search and models](pathname:///odoo/20/accounting/account_enterprise/screenshots/screenshot_13_bank_recon_models.png)

*Odoo-style search bar (journal, cash in/out, matched) with one-click reconciliation models.*

## Watch it in action

![Real-time Profit & Loss and Balance Sheet](pathname:///odoo/20/accounting/account_enterprise/screenshots/promo_1_financial_reports.gif)

*Live financial statements with drill-down.*

![Smart bank reconciliation workspace](pathname:///odoo/20/accounting/account_enterprise/screenshots/promo_2_bank_reconciliation.gif)

*The split-view bank matching workflow.*

![Trial balance, ledgers and exports](pathname:///odoo/20/accounting/account_enterprise/screenshots/promo_3_audit_exports.gif)

*Audit reports and formatted PDF/XLSX exports.*

![Invoice matching and analytic split](pathname:///odoo/20/accounting/account_enterprise/screenshots/promo_4_bank_recon_matching.gif)

*Matching invoices, balanced validation and analytic split.*

## Tips and troubleshooting

- **A report is empty** — confirm the date range covers posted entries; draft journal entries are not included.
- **Export has the wrong columns** — export preserves the currently active filters, comparison periods and columns; set them before exporting.
- **No "to reconcile" button on the bank card** — finish the bank journal setup first; the button only appears once the journal is configured.
- **Analytic field has too many options** — use the type-to-filter dropdown, or open the "Search More…" dialog for the full list.

## Support

Dynexcel provides 90 days of free bug-fix support, free installation assistance and customizations on request.

- Email: **support@dynexcel.com**
- WhatsApp: **+92 300 0049390**
- Helpdesk portal: **dynexcel.com/helpdesk/customer-care-1**
- YouTube: **@dynexcel**
