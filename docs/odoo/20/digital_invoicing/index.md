---
id: index
title: "Digital Invoicing (FBR)"
sidebar_label: "Digital Invoicing (FBR)"
---

# Digital Invoicing (FBR)

![Digital Invoicing banner](pathname:///odoo/20/digital_invoicing/screenshots/banner.gif)

*FBR Digital Invoicing integration for Pakistan — built for Odoo 20 Accounting.*

## Overview

This module connects Odoo Accounting with the FBR's IRIS Digital Invoicing system for Pakistan. Once configured, invoices you post in Odoo are sent to FBR automatically, the FBR invoice number and QR code are stored on the invoice, and both appear on the printed invoice. All the FBR reference data your documents need — provinces, document types, HS codes, UOMs, transaction types, tax rates and SRO schedules — is imported straight from FBR into Odoo.

Module: `de_digital_invoicing` · Odoo version: **20**

![FBR logo](pathname:///odoo/20/digital_invoicing/screenshots/fbr-logo.png)

## Key features

- **Automatic invoice submission to FBR IRIS** when an invoice or bill is posted (in production mode).
- **Sandbox and production environments** with a one-click switch, so you can test safely before going live.
- **Sandbox scenario testing** — submit an invoice against any official FBR test scenario and read the full response.
- **Master data import from FBR** — provinces, document types, HS codes, units of measure, transaction types, tax rates, SRO items and business-activity scenarios.
- **Product-level FBR configuration** — set the HS code and FBR unit of measure on each product; valid UOMs are loaded live for the chosen HS code.
- **Tax classification for FBR** — every tax is tagged as GST, Extra Tax, Further Tax, Withholding or FED, and the totals appear on the invoice.
- **FBR registration verification on contacts** — check a customer's or vendor's NTN/CNIC against FBR and see whether they are Registered or Unregistered.
- **QR code and FBR logo on the printed invoice** once the invoice has an FBR number.
- **API request/response logs** with automatic cleanup, so every submission is auditable.

## Who uses this app

- **Accountants** post invoices and bills and watch the FBR result on the chatter.
- **Finance managers** configure the connection, import master data and review the API logs.
- **Sales staff** benefit indirectly — customer registration details are verified on the contact form.

## Before you install

You need:

1. The Odoo **Accounting** (Invoicing) app installed.
2. Your company's **FBR Security Token** for the IRIS digital invoicing web service (available from your FBR taxpayer portal for your sandbox or production profile).
3. Pakistani **NTN/CNIC** details for your company and your registered trading partners.

## Installation

1. Open **Apps**, find **Digital Invoicing**, and click **Install**.
2. A new **Digital Invoicing** section appears under **Accounting ‣ Configuration**, and a **Digital Invoicing** settings block appears under **Accounting ‣ Settings**.

## Configuration

Open **Accounting ‣ Settings** and scroll to the **Digital Invoicing** block:

1. Tick **Digital Invoicing** to switch the integration on.
2. Select the **Integration Mode** — *Sandbox* for testing, *Production* for live submission.
3. Paste your **Security Token** for that environment (the sandbox and production URLs are pre-filled and can be adjusted).
4. Upload your **FBR logo** (a default FBR digital-invoicing logo is preloaded).
5. Choose optional display settings:
   - **Show QR Code & DI Logo on Invoice**
   - **Show HS Code on Invoice**
6. In production mode you can also tick **Auto-Post Digital Invoices** — every posted invoice/bill is then submitted to FBR automatically.
7. Set the **HS/UOM Sales Annexure ID** used when looking up units of measure (default is FBR's standard sales-tax annexure).
8. Select your company's **Business Activity** scenarios so the sandbox test list matches what you actually do.
9. Optionally enable **FBR API logs** and a retention window in days.

![FBR digital invoicing logo used on reports](pathname:///odoo/20/digital_invoicing/screenshots/fbr_di_invoice_logo.png)

*The digital-invoicing logo that prints beside the QR code on submitted invoices.*

## Importing FBR master data

In the same settings block, click **Import FBR Data** to pull everything in one go, or use the individual shortcut buttons. Imported data lives under **Accounting ‣ Configuration ‣ Digital Invoicing**:

- **Document Type** — maps each Odoo document (invoice, bill, credit/debit note…) to its FBR invoice type.
- **HS Code** — FBR item description codes for your products.
- **UOM** — FBR units of measure.
- **Transaction Type** — FBR sale types attached to your taxes.
- **Tax Rates** and **SRO / SRO Item** — the official rate and SRO references.
- **Scenarios / Applicable Scenarios** — FBR sandbox test scenarios and your business-activity selection.

These screens are read-only references refreshed from FBR whenever you re-import.

## Preparing your products and taxes

**Products** — open any product and use the **Digital Invoicing** section:

- Pick the **HS Code**; the allowed FBR **Unit of Measure** list updates automatically for that code.
- Set the **Retail Price** if your FBR reporting needs it.

**Taxes** — open each tax used on invoices:

1. In the new **Digital Invoicing** tab, choose the **Sale Type** (FBR transaction type).
2. Pick the **Tax Rate** — the list is filtered to rates matching the tax percentage.
3. Optionally click **Fetch FBR SRO** to download that day's SRO schedules and items.

Also make sure your tax **groups** carry the right FBR classification (GST, Extra Tax, Further Tax, Withholding, FED) — standard groups are created automatically on install.

**Contacts** — open a customer or vendor and fill the **Digital Invoicing** tab:

- Enter the **NTN** (or STRN) and **CNIC** — the format is validated as you type.
- Choose **Registration Type** (Registered / Unregistered), or click **Verify FBR** to look it up live from FBR; **Re-verify** forces a fresh check. The result and date are recorded, and a message is logged in the chatter.

## Submitting an invoice

### Production (live) submission

1. Create the invoice or bill as usual and click **Post**.
2. With auto-post enabled, the invoice is sent to FBR immediately; otherwise use the on-screen **Validate Invoice** and **Post to FBR** buttons that appear on posted drafts awaiting submission.
3. Check the chatter:
   - A green **FBR Submission Successful** note shows the **FBR Invoice Number** and date, and the QR code appears on the invoice.
   - A red **Blocked / Missing Mandatory Fields** note lists exactly what is missing (for example an HS code on a line) — fix it and submit again.
4. Print the invoice: the QR code, FBR logo and FBR invoice number print alongside the usual layout.

For **credit and debit notes**, pick the reason (sales return, price variation, shortage, excess, shipping cost, others) in the Other Info tab; the original invoice's FBR number is included automatically.

### Sandbox testing

While your company is in sandbox mode, posted invoices show a **Submit Scenario** button:

1. Click it and choose one of the FBR test scenarios (limited to your configured business activities).
2. Submit — the complete FBR response is posted on the chatter so you can see exactly what FBR accepted or rejected and why.

## Watching the API logs

On any submitted invoice, a smart button shows the number of FBR log entries. Managers can also review **Accounting ‣ Configuration ‣ Digital Invoicing ‣ Log** to see each request, its response, and whether it succeeded or failed. Old entries are removed automatically according to the retention days you configured.

## Watch it in action

![Demo: instant submission and QR](pathname:///odoo/20/digital_invoicing/screenshots/promo_1.gif)

*Instant invoice submission with the QR code generated on the invoice.*

![Demo: master data and HS code sync](pathname:///odoo/20/digital_invoicing/screenshots/promo_2.gif)

*Automated import of FBR master data and live HS-code / UOM configuration.*

![Demo: sandbox scenario testing](pathname:///odoo/20/digital_invoicing/screenshots/promo_3.gif)

*Running FBR sandbox scenarios and reading the response on the invoice.*

## Tips and troubleshooting

- **401/403 errors** — the security token is wrong or the integration mode doesn't match the token (sandbox token vs production token). Update it in Settings.
- **Submission blocked for missing fields** — the chatter note names the exact invoice lines; usually a missing HS code, unit of measure or FBR-classified tax.
- **Document type not found** — re-import **Document Type** master data so your invoice/bill types are mapped.
- **Nothing submits automatically** — auto-post only runs in production mode with the toggle enabled; in sandbox use **Submit Scenario**.
- **QR code not printing** — the QR appears only after a successful FBR submission, not on plain drafts.

## About the app store page graphics

The module ships these store-listing images with the Odoo 20 build; the detailed configuration screenshots shown on the store page belong to the Odoo 18 release of this module.

![App logo](pathname:///odoo/20/digital_invoicing/screenshots/di_logo.png)

## Support

Dynexcel provides 90 days of free support with this module.

![Dynexcel logo](pathname:///odoo/20/digital_invoicing/screenshots/dynexcel-logo.png)

![Dynexcel icon](pathname:///odoo/20/digital_invoicing/screenshots/dynexcel-icon.png)

- Email: **info@dynexcel.com**
- Phone: **+92 300 0049390**
- App icon as installed in Odoo:
  ![Module icon](pathname:///odoo/20/digital_invoicing/screenshots/icon.png)
