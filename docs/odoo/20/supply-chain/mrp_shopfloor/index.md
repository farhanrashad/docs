---
id: index
title: "Shop Floor"
sidebar_label: "Shop Floor"
---

# Shop Floor

![Shop Floor banner](pathname:///odoo/20/supply-chain/mrp_shopfloor/screenshots/banner.gif)

*A standalone, tablet-ready Shop Floor MES kiosk for Odoo 20 Community — PIN operator login, mandatory SOP gates, live timers, scrap and downtime logging, and switchable dark and light factory themes.*

## Overview

This app turns Odoo 20 Community Manufacturing into a touch-first shop-floor execution system. It installs a dedicated top-level **Shop Floor** application that opens a full-screen kiosk. Operators log in with a 4-digit PIN (or badge card), see only their work orders, and follow a step-by-step worksheet with mandatory SOP instructions, barcode component verification, in-process quality checks and live timers.

The kiosk is company-scoped and multi-terminal, with an auto-generated read-only URL per work centre, and it can run in a high-contrast **Dark** or clean **Light** theme. No Enterprise licence is required.

Module: `dx_mrp_shopfloor` · Odoo version: **20**

## Key features

- **Standalone Shop Floor app** — a top-level application tile that opens the full-screen MES kiosk directly.
- **Kiosk mode settings** — configure terminal ID, plant location, default theme, auto-lock and PIN requirements from Manufacturing settings, with a quick "Launch Kiosk" option.
- **Single kiosk user + employee PIN login** — log in once as the kiosk user, then operators switch seamlessly with a 4-digit PIN or badge card; operators can change their own PIN from the kiosk.
- **Role-isolated workspace** — each operator sees only their assigned work orders, live digital timers, a KPI summary strip, and a barcode/MO filter bar.
- **Mandatory SOP execution gate** — step-by-step Standard Operating Procedure instructions configured on BoM operations; a work order cannot be marked Done until every SOP step is checked off.
- **Interactive worksheet** — SOP checklist, BOM component barcode verification, in-process QC (Pass/Fail) checkpoints, +1/+5/Custom quantity registration, scrap logging, and work-centre Block/Andon alerts.
- **Light and Dark modes** — instant high-contrast Dark Mode and a clean Light Mode, persisted per terminal or defaulted from settings.
- **Bilingual interface** — quick toggle between English and Nastaliq Urdu for shop-floor operators.

## Who uses this app

| Role | What they do |
|---|---|
| **Operator** | Signs in with a PIN, runs their work orders, checks SOP steps, logs quantities, scrap and blocks. |
| **Production supervisor** | Reviews progress; assigns work orders, work centres and terminal codes. |
| **Manufacturing administrator** | Enables kiosk mode, sets terminal IDs and themes, and defines SOP instructions on BoM operations. |

Access is granted through the **Shop Floor Kiosk Operator** group.

## Before you install

- Odoo **Manufacturing (MRP)**, **Employees** and **Barcode** apps — the module depends on `mrp`, `hr` and `barcodes`.
- Work centres, BoMs with operations, and employees (who will sign in at the kiosk) defined in advance.
- A tablet or PC on the shop floor with a browser; a barcode scanner is optional but recommended.

## Installation and setup

1. Open **Apps**, find **Shop Floor**, and click **Install**.
2. A new top-level **Shop Floor** app appears that launches the kiosk window.
3. Go to **Manufacturing ‣ Configuration ‣ Settings** and open the **Shop Floor Kiosk Mode** block:
   - **Shop Floor Kiosk Mode** — enable the kiosk, set the **Terminal ID** (e.g. `SF-KIOSK-04`) and copy the auto-generated read-only **Kiosk URL**.
   - **Employee PIN Login & Role Isolation** — require the 4-digit PIN, enable strict work-order isolation, and set the auto-lock minutes.
   - **Appearance** — choose the default **Light** or **Dark** theme.
4. On each work centre, set a mandatory **terminal code** (e.g. `SF-KIOSK-04`) to generate a dedicated read-only URL that filters operations for that machine and its authorised operators.

![Global Manufacturing kiosk settings](pathname:///odoo/20/supply-chain/mrp_shopfloor/screenshots/08_mrp_settings_kiosk.png)

*Kiosk mode, terminal ID and the auto-generated read-only kiosk URL in Manufacturing settings.*

![Per-work-centre terminal code and URL](pathname:///odoo/20/supply-chain/mrp_shopfloor/screenshots/09_workcenter_terminal_url.png)

*A work centre's terminal code and its dedicated station URL.*

## The kiosk, step by step

1. **Select the operator** — tap the operator's card in the directory (searchable by name, badge ID or work centre).
2. **Enter the PIN** — a touch-friendly 4-digit keypad verifies the badge and unlocks the station.

![Kiosk login and PIN pad](pathname:///odoo/20/supply-chain/mrp_shopfloor/screenshots/01_kiosk_login_dark.png)

*Company-branded kiosk login with the operator directory and 2-step PIN keypad.*

3. **Operator workspace** — the station shows a live KPI strip (In-Progress, Ready/Pending, Units Produced, OEE) and work-order cards that can be filtered by status or by scanning an MO barcode.

![Operator workspace — dark mode](pathname:///odoo/20/supply-chain/mrp_shopfloor/screenshots/02_kiosk_workspace_dark.png)

*The live workspace in Dark Mode with the KPI strip and work-order cards.*

![Operator workspace — light mode](pathname:///odoo/20/supply-chain/mrp_shopfloor/screenshots/03_kiosk_workspace_light.png)

*The same workspace in high-visibility Light Mode.*

4. **Run the worksheet** — start the operation, work through the SOP checklist, scan BOM components, record QC checkpoints and produced quantities with +1 / +5 / Custom buttons, and track the live duration timer.

![Worksheet with the locked SOP gate](pathname:///odoo/20/supply-chain/mrp_shopfloor/screenshots/04_worksheet_instructions_locked.png)

*The SOP checklist alongside the live timer; the completion gate stays locked while steps remain.*

![Worksheet unlocked at 100% SOP](pathname:///odoo/20/supply-chain/mrp_shopfloor/screenshots/05_worksheet_completed_unlocked.png)

*Once all SOP steps are verified, the completion button unlocks.*

5. **Quick actions** — from the three-dot menu on a card, report scrap, raise a Block/Downtime alert, or open full work-order details.

![Work order quick options menu](pathname:///odoo/20/supply-chain/mrp_shopfloor/screenshots/06_options_popup.png)

*The card action menu for scrap, downtime blocks and details.*

6. **Change PIN** — operators update their own 4-digit PIN from the kiosk header; it syncs straight to their Odoo Employee record.

![Self-service PIN change](pathname:///odoo/20/supply-chain/mrp_shopfloor/screenshots/07_change_pin_modal.png)

*The self-service Change PIN modal.*

## Configuring SOP instructions

SOP steps are defined on the **Instructions** tab of a BoM operation. Every Manufacturing Order created from that BoM inherits the instructions into the kiosk worksheet, where they become a mandatory gate before the operation can be completed.

![BoM operation SOP instructions](pathname:///odoo/20/supply-chain/mrp_shopfloor/screenshots/10_bom_operation_instructions.png)

*Ordered SOP steps configured on a BoM operation.*

## Watch it in action

![Supply Chain: access and security](pathname:///odoo/20/supply-chain/mrp_shopfloor/screenshots/promo_pin_kiosk.gif)

*Two-step PIN kiosk login and the live KPI dashboard.*

![SOP execution gate and live timer](pathname:///odoo/20/supply-chain/mrp_shopfloor/screenshots/promo_execution_instructions.gif)

*The mandatory instruction gate, component scan and live timer.*

![Quick actions, scrap/block and dual themes](pathname:///odoo/20/supply-chain/mrp_shopfloor/screenshots/promo_options_themes.gif)

*Report scrap, raise a block, change PIN and switch themes.*

## Tips and troubleshooting

- **Mark Done is greyed out** — the work order has SOP instructions that are not yet all checked off; complete every step (the counter shows n/n) to unlock it.
- **Operators see each other's work orders** — enable **Employee PIN Login & Role Isolation** and strict isolation in the kiosk settings.
- **Wrong work orders on a terminal** — confirm the work centre's terminal code and open the station URL for that terminal.
- **Keep the kiosk URL secret** — it is the station's sign-in door; treat it like a shared login link.

## Support

Dynexcel provides 90 days of free bug-fix support, free installation assistance and customizations on request.

- Email: **support@dynexcel.com**
- WhatsApp: **+92 300 0049390**
- Helpdesk portal: **dynexcel.com/helpdesk/customer-care-1**
- YouTube: **@dynexcel**
