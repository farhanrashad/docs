---
id: index
title: "Apollo Connector"
sidebar_label: "Apollo Connector"
---

# Apollo Connector

![Apollo Connector banner](pathname:///odoo/20/apollo_connector/screenshots/banner.gif)

*Apollo Connector for Odoo 20 — two-way sync between Odoo CRM and Apollo.io.*

## Overview

Apollo Connector links your Odoo CRM with your Apollo.io account so your sales team works from one clean pipeline. Import opportunities, contacts and companies from Apollo into Odoo, push new Odoo leads and contacts back to Apollo, and keep both sides matched automatically — no duplicate records and no manual copy-paste.

Module: `de_apollo_connector` · Odoo version: **20**

![Apollo logo](pathname:///odoo/20/apollo_connector/screenshots/apollo_logo.png)

## Key features

- **Connect one or more Apollo accounts** — each connection is a separate "instance" with its own API key, its own lists, and its own default salesperson and team.
- **Import from Apollo into Odoo** — pull opportunities, contacts and companies into Odoo CRM in bulk or list by list.
- **Export from Odoo to Apollo** — push your Odoo contacts and leads/opportunities up to Apollo with one click.
- **Apollo Lists with auto-import** — see your Apollo lists inside Odoo, mark the important ones for automatic, incremental import (only records changed since the last import are fetched).
- **Background sync queue with retries** — long imports run in the background; failed jobs retry automatically and you can run or reset them by hand.
- **Smart duplicate handling** — records are matched by Apollo ID, email or website, and you choose whether Odoo updates the existing record or skips it.
- **Complete sync log** — every import/export is recorded with success/error status and counts of records created, updated, skipped and failed.

## Who uses this app

- **Sales managers** set up the Apollo connection, fetch lists, and decide the import and duplicate rules.
- **Salespeople** use the imported opportunities and contacts in the normal CRM screens and can search/enrich prospects without leaving Odoo.

## Before you install

You need:

1. An **Apollo.io** account with an **API key** (found in your Apollo account settings).
2. The Odoo **CRM** app installed — this module adds itself inside CRM.

## Installation

1. Open **Apps**, find **Apollo Connector**, and click **Install**.
2. After installation, new **Apollo** menus appear inside the CRM app.

## Setting up your Apollo account

Go to **CRM ‣ Configuration ‣ Apollo ‣ Instances** and create a new instance:

- Give it a name (for example your company or Apollo plan name).
- Paste your **Apollo API key**.
- Choose the **company** this connection belongs to.

Then use the buttons on the form in this order:

1. **Test Connection** — verifies your key. The status moves to *Verified*.
2. **Confirm** — activates the instance.
3. **Fetch Apollo Lists** — downloads your Apollo lists into Odoo.

![Apollo instance form](pathname:///odoo/20/apollo_connector/screenshots/screen_1_multi_account.png)

*The instance form: enter the API key, test the connection, then confirm it. Multiple Apollo accounts can be managed side by side.*

## Choosing what gets imported and how

Open your instance and use the **Auto-Import & Defaults** tab:

- **Auto-Import Lists** — let scheduled runs keep your marked Apollo lists fresh automatically.
- **Import Target** — choose whether records come in as contacts, leads/opportunities, or both.
- **Deduplication Policy** — *Update Existing* refreshes matched records; *Skip Existing* leaves them untouched.
- **Auto Enrich on Import** — newly imported records are enriched from Apollo right away (this consumes Apollo credits).
- **Default Salesperson / Default Team** — who owns imported records.

![Auto-import and defaults](pathname:///odoo/20/apollo_connector/screenshots/screen_2_auto_import_defaults.png)

*Auto-import settings and default owner/team for records coming from Apollo.*

## Keeping Odoo settings and CRM updates in sync

In **CRM ‣ Settings**, the **Apollo** section offers two switches:

- **Auto update contacts** — a daily job pushes changed Odoo contacts to Apollo.
- **Auto update leads** — a daily job pushes changed Odoo opportunities to Apollo.

While you edit a contact or an opportunity, Odoo quietly marks it as "needs updating in Apollo"; the export (manual or scheduled) then clears the mark.

## Importing and exporting with one click

On an active instance, the **Settings** tab gives manager-level buttons:

- **Import Stages / Contacts / Accounts / Deals** — pull data from Apollo into Odoo (each button shows when it last ran).
- **Export Contacts / Export Leads** — push your Odoo records up to Apollo.

## Working with Apollo Lists

Go to **CRM ‣ Apollo ‣ Apollo Lists**. Each list shows its Apollo ID, record count, and its own overrides for target, enrichment, tags, and owner/team.

- **Import Now** — import this list's records into Odoo immediately.
- **Queue** — schedule the import to run in the background.
- Tick **Auto-Import** on a list to include it in the hourly automatic import.

![Apollo Lists](pathname:///odoo/20/apollo_connector/screenshots/screen_3_apollo_lists.png)

*Your Apollo lists inside Odoo, each ready for an immediate or queued import.*

The importer is **incremental**: it stops as soon as it reaches records older than the list's last successful import, so repeated imports stay fast.

## Monitoring the sync queue

Go to **CRM ‣ Apollo ‣ Sync Queue**. Every background job appears here with a status badge — *Pending*, *In Progress*, *Done*, *Failed* — along with its attempt count and error message.

- **Run Now** on a pending or failed job to execute it immediately.
- **Reset to Pending** to retry a failed job (jobs also retry automatically up to three times).

![Sync Queue](pathname:///odoo/20/apollo_connector/screenshots/screen_4_sync_queue.png)

*The sync queue with status badges, retry counts and Run Now / Reset buttons.*

## What your team sees in CRM

Imported opportunities and contacts live in the normal CRM screens. Each synced record carries an **Apollo** page on its form showing the Apollo reference, whether it was enriched, the last sync date, and whether it is waiting to be pushed to Apollo. From list views you can use the **Sync Apollo** and **Enrich from Apollo** actions, and managers can run a **Search People** prospect search directly from the opportunities list.

![CRM opportunities created from Apollo](pathname:///odoo/20/apollo_connector/screenshots/screen_5_crm_opportunities.png)

*Opportunities and contacts created and updated by the connector, visible in the standard CRM views.*

## Checking what happened — Sync Logs

Go to **CRM ‣ Configuration ‣ Apollo ‣ Sync Logs** for a full audit trail. Each entry shows the operation (list fetch, list import, export, enrichment), whether it succeeded, and how many records were created, updated, skipped or failed.

![Sync Logs](pathname:///odoo/20/apollo_connector/screenshots/screen_6_sync_logs.png)

*Sync log history with per-operation status and record counts.*

## Watch it in action

![Demo: automated list import](pathname:///odoo/20/apollo_connector/screenshots/promo_1_list_import.gif)

*Automatic, incremental import of Apollo lists into Odoo CRM.*

![Demo: multiple Apollo accounts](pathname:///odoo/20/apollo_connector/screenshots/promo_2_multi_account.gif)

*Configuring and running more than one Apollo account from Odoo.*

![Demo: background sync queue](pathname:///odoo/20/apollo_connector/screenshots/promo_3_queue_sync.gif)

*The background sync queue processing imports and enrichment jobs.*

## Tips and troubleshooting

- **"Invalid API key" errors** — double-check the key on the instance form; keys are shown only to sales managers.
- **"Paid plan required" errors** — some Apollo search and enrichment endpoints need a paid Apollo subscription.
- **Rate limit errors** — the connector waits and retries automatically; if it still fails, run the job again later from the Sync Queue.
- **Nothing imports** — make sure the instance is in *Active* state and that you fetched lists first.
- Enrichment consumes Apollo credits; keep **Auto Enrich on Import** off unless you want every imported record enriched.

## About the app store page graphics

The images below ship with the module's store listing and are reproduced here for completeness.

![Recommended app badge](pathname:///odoo/20/apollo_connector/screenshots/recommended_app.png)

![Recommended badge](pathname:///odoo/20/apollo_connector/screenshots/recommended.png)

![Suggested products](pathname:///odoo/20/apollo_connector/screenshots/suggested_products.png)

![Odoo versions promotion](pathname:///odoo/20/apollo_connector/screenshots/odoo_versions_promotion.png)

![Helpdesk app demo](pathname:///odoo/20/apollo_connector/screenshots/helpdesk.gif)

![Report Builder app demo](pathname:///odoo/20/apollo_connector/screenshots/report_builder.gif)

![Subscription service demo](pathname:///odoo/20/apollo_connector/screenshots/subscription.gif)

![Pointer graphic](pathname:///odoo/20/apollo_connector/screenshots/pointer.png)

## Support

Dynexcel provides 90 days of free support with this module.

![Dynexcel logo](pathname:///odoo/20/apollo_connector/screenshots/dynexcel-logo.png)

![Support icon](pathname:///odoo/20/apollo_connector/screenshots/support-icon.png)

- Email: **info@dynexcel.com** — scan to email directly:
  ![Email QR code](pathname:///odoo/20/apollo_connector/screenshots/email-qr-code.png)
- WhatsApp: **+92 300 0049390** — scan to chat:
  ![WhatsApp QR code](pathname:///odoo/20/apollo_connector/screenshots/whatsapp-qr-code.png)
- App icon as installed in Odoo:
  ![Apollo Connector icon](pathname:///odoo/20/apollo_connector/screenshots/icon.png)
