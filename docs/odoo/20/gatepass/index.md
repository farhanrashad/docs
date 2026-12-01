---
id: index
title: "Gate Pass & Vehicle Security"
sidebar_label: "Gate Pass & Vehicle Security"
---

# Gate Pass & Vehicle Security Management

![Gate Pass banner](pathname:///odoo/20/gatepass/screenshots/banner.gif)

*Gate security for factories and warehouses on Odoo 20 — four gate pass types, an offline guard kiosk, and two-stage weighbridge (kanta) control tied to your sales, purchase and inventory documents.*

## Overview

This app runs the movement of trucks and materials through your gate, and links every movement back to Odoo. Security guards work on a simple full-screen **kiosk** that even works when the internet is down: they select themselves with a PIN, search or scan the incoming truck, weigh it, photograph the load and driver documents, and release it. Store and dispatch managers approve passes, the weighbridge tolerance automatically blocks mismatched loads, and management gets dashboards and analysis of everything that entered or left.

Four pass types are supported:

- **RGP — Returnable Gate Pass**: material leaving for repair, calibration, job work or as an empty container, with an expected return date and partial-return tracking.
- **NRGP — Non-Returnable Gate Pass**: goods leaving permanently — customer deliveries, sample dispatches, scrap sales, vendor returns.
- **IGP — Inward Gate Pass**: trucks arriving with purchases (or without a purchase order, which are held and flagged).
- **Inter-Unit Pass**: movements between your own sites or sister concerns.

Module: `dx_gatepass` · Odoo version: **20**

## Key features

- **Offline-capable guard kiosk** at its own secret link — guard selection, PIN login, auto-lock, camera photos, QR/barcode scanning, and automatic sync of everything recorded while offline.
- **Two-stage weighbridge (kanta)**: first weighment at entry, second at exit; weight variance against the expected load raises a soft warning or hard-blocks the pass until a manager overrides with a reason.
- **ERP enforcement**: delivery orders can require an approved NRGP, and incoming receipts (GRN) can require an inward gate pass — including automatic linking across multi-step receiving routes.
- **Purchase integration**: inward material arrives even without a PO — the pass is flagged "Pending PO" and one click creates the purchase order from its lines.
- **Repair & subcontractor custody**: RGP items move to a custody stock location, overdue returns alert the maintenance and audit teams daily.
- **Executive dashboard and analysis reports** with CSV export — movement analysis, weighbridge variance analysis, turnaround times.
- **Printable QR gate pass slip** with signature blocks for store, gate-out and gate-in guards.
- **Full audit trail** — every gate event, photo and weighment is logged on the pass's chatter with guard name and timestamp.

## Who uses this app

| Role | What they do |
|---|---|
| **Security guard** | Works only in the kiosk: verifies trucks, weighs, photographs, releases. |
| **Store / dispatch approver** | Creates and approves gate passes in Odoo. |
| **Maintenance manager** | Tracks items out on RGP for repair and receives overdue alerts. |
| **Internal audit** | Read-only access to passes, weighments and vehicle logs. |
| **Gate pass administrator** | Configures tolerances, guards, enforcement options, and overrides hard blocks. |

## Before you install

- Odoo **Inventory, Sales and Purchase** apps (the module connects to them).
- Define your teams in **Employees** — guards are employees with a **PIN** and a "Gate Pass Guard" flag.
- A tablet or PC at the gate with a camera (for photos) and a browser — internet is optional, the kiosk works offline.

## Installation and setup

1. Open **Apps**, find **Gate Pass & Vehicle Security Management**, and click **Install**.
2. A new root menu **Gate Pass** appears with Dashboard, Operations, Reporting and Configuration.
3. Open **Gate Pass ‣ Configuration ‣ Settings** and review the three blocks:

**Gate Controls & ERP Enforcement**
- *Require IGP for GRN* (on by default) — receipts cannot be validated without an inward gate pass.
- *Require NRGP for delivery* — outgoing deliveries need a non-returnable pass.
- *Require photos at gate* — guards must attach a truck/load photo before release.

**Weighbridge (Kanta) & Repair Custody**
- *Weight tolerance %* (default 0.5%) — how far actual weight may drift from expected before warning.
- *Hard-block on variance* — when on, out-of-tolerance passes are blocked until a manager overrides.
- *Repair location* and *transit location* used for RGP custody moves.
- *Weighbridge API key* — for weighbridge hardware that pushes weights automatically.

**Standalone Guard Kiosk**
- Choose which employees are guards, then **copy the kiosk link** (or regenerate it). Open that link on the gate device — full screen, no Odoo menus, no login screen.

![Gate Pass settings](pathname:///odoo/20/gatepass/screenshots/10_settings_config.png)

*The settings screen: gate enforcement, weighbridge tolerance and the kiosk link.*

## Day-to-day: creating and approving passes

Gate passes are created either in Odoo or straight from the gate kiosk.

**From Odoo:** **Gate Pass ‣ Operations ‣ Gate Passes ‣ New**, pick the pass type, and add the items. For deliveries and purchases you can also press the **Gate Pass** smart button or header action on the sales order, purchase order or transfer — the items, weights and parties are filled in for you.

**Flow on the form:** Draft → **Submit** → **Approve** (by the store/dispatch approver) → the guard completes the crossing at the gate.

![Gate pass list](pathname:///odoo/20/gatepass/screenshots/02_gatepass_list.png)

*The gate pass register — colour-coded states and weighment badges at a glance.*

![Inward gate pass form](pathname:///odoo/20/gatepass/screenshots/03_gatepass_form_igp.png)

*An inward gate pass with its items, weighbridge tab and gate stamps.*

### Returnable passes and repair custody

RGP requires an **expected return date**. When the truck gates out, stocked items are moved to the repair-custody location automatically. As material comes back, the guard creates a **Return IGP**, and the returned quantities reconcile against the original pass — *Partially Returned* until everything is back. A daily check alerts the maintenance and audit teams about overdue RGPs, with days-outside counts.

![Repair custody and chatter photos](pathname:///odoo/20/gatepass/screenshots/05_gatepass_chatter_photos.png)

*Chatter with colour-coded gate events and the truck/CNIC photos attached by the guard.*

## The guard kiosk, step by step

Open the kiosk link on the gate device:

1. **Select the guard** — tap your name from the employee grid.
2. **Enter PIN** — the numeric keypad locks the screen after a minute of idle time; guards can change their PIN from the menu.
3. **Main queue** — the left panel lists passes *Ready at Gate* (approved and waiting) and *Confirmed*. The search box matches QR scans, pass number, vehicle, driver, CNIC or transporter. The badge in the top bar shows anything waiting to sync when offline.

![Kiosk guard selection](pathname:///odoo/20/gatepass/screenshots/11_kiosk_guard_select.png)

*Guard selection screen on the kiosk.*

![Kiosk PIN pad](pathname:///odoo/20/gatepass/screenshots/12_kiosk_pin_pad.png)

*PIN login — the same keypad style as attendance kiosks.*

![Kiosk main queue](pathname:///odoo/20/gatepass/screenshots/13_kiosk_main_queue.png)

*The gate terminal: search/scan toolbar, ready and confirmed queues, and the detail panel.*

4. **Truck arriving with goods** — press **+ New Truck Entry (IGP)**: select one or more open purchase orders (or log material with no PO — it is held as *Pending PO* and buyers are notified), fill vehicle/driver details, record the first weighment if already weighed, then **Create & Post**.

![Kiosk new truck entry](pathname:///odoo/20/gatepass/screenshots/14_kiosk_new_igp_draft.png)

*New inward entry: PO selection, vehicle and driver, first weighment, draft or post.*

5. **On the pass panel** — photograph the truck/load and the driver's CNIC or licence, adjust item quantities, record the second weighment, set the gate date and in/out times (each has a "Now" shortcut), then press **Post & Confirm** or **Confirm Gate Out / Gate In**.

![Kiosk weighment and times](pathname:///odoo/20/gatepass/screenshots/15_kiosk_detail_weigh_times.png)

*Two-stage kanta entry and gate time stamps on the pass panel.*

6. **Print the slip** — every pass prints with a QR code, party and vehicle details, item list with serials, weighbridge summary and three signature lines.

![Printed QR slip](pathname:///odoo/20/gatepass/screenshots/16_kiosk_print_qr_slip.png)

*The printed gate pass slip with QR and signature blocks.*

When the device was offline, everything queues on it and syncs the moment the connection returns — press the **Pending Sync** badge to sync now.

## Weighbridge control

Each weighment record holds a kanta slip number, tare, gross and the calculated net weight, compared with the expected weight from the pass (for deliveries, Odoo uses the shipping weight from the transfer). The result is calculated automatically:

- **Within tolerance** — pass proceeds.
- **Beyond tolerance** — soft warning on the chatter (default), or the pass is **Hard-Blocked** if the company option is enabled; a gate pass administrator can override with a stated reason, which stays on the record.
- Only one weighment entered (gross or tare) shows as **partial** — the classic first-weigh-at-entry, second-weigh-at-exit pattern.

![Weighbridge tab](pathname:///odoo/20/gatepass/screenshots/04_gatepass_weighbridge_tab.png)

*The Weighbridge (Kanta) tab on a gate pass: tickets, weights, variance and result.*

![Weighbridge logs](pathname:///odoo/20/gatepass/screenshots/06_weighbridge_logs.png)

*All weighbridge tickets under Operations ‣ Weighbridge (Kanta) Logs.*

Weighbridge hardware can also push weights directly using the API key in settings — those tickets appear marked as device-originated.

## Vehicle and driver register

Every gate crossing writes a vehicle log — number, driver, CNIC, transporter, entry and exit times, and the guard on duty — under **Gate Pass ‣ Operations ‣ Vehicle & Driver Logs**.

![Vehicle and driver logs](pathname:///odoo/20/gatepass/screenshots/07_vehicle_driver_logs.png)

*The vehicle and driver register for the gate.*

## Dashboards and reports

**Gate Pass ‣ Dashboard** — an executive view: today's in/out counts by pass type, a 7-day trend, open repair custody, blocked alerts and the latest vehicle movements.

![Dashboard](pathname:///odoo/20/gatepass/screenshots/01_dashboard.png)

*The dashboard with KPI cards, trend and alerts.*

**Gate Pass ‣ Reporting ‣ Gate Pass Analysis** — interactive movement analysis: group by type, state, partner or date, review turnaround times, export to CSV.

![Movement analysis](pathname:///odoo/20/gatepass/screenshots/08_analysis_movement.png)

*Gate pass analysis with grouping and turnaround insight.*

**Gate Pass ‣ Reporting ‣ Weighbridge & Variance Analysis** — the same depth for kanta records: OK, warning, blocked and partial weighments with variance.

![Weighbridge variance analysis](pathname:///odoo/20/gatepass/screenshots/09_analysis_weighbridge.png)

*Weighbridge variance analysis report.*

## Watch it in action

![Demo: dashboard and analysis](pathname:///odoo/20/gatepass/screenshots/01_dashboard_and_analysis.gif)

*Dashboard KPIs and the two analysis reports.*

![Demo: PIN login to gate release](pathname:///odoo/20/gatepass/screenshots/02_kiosk_pin_to_gate.gif)

*Guard login through to confirming a truck at the gate.*

![Demo: weighbridge and slip printing](pathname:///odoo/20/gatepass/screenshots/03_kiosk_weighbridge_and_print.gif)

*Recording weighments and printing the QR slip at the kiosk.*

![Demo: ERP integration overview](pathname:///odoo/20/gatepass/screenshots/04_erp_integration_overview.gif)

*How sales, purchase and inventory documents link to gate passes.*

## Tips and troubleshooting

- **A guard cannot approve** — guards verify and release at the gate; approval belongs to the store/dispatch approver group.
- **Delivery won't validate** — if *Require NRGP for Delivery* or the per-operation-type "Gate Pass Required" switch is on, create and approve the pass first.
- **Receipt blocked without a pass** — that's the *Require IGP for GRN* rule working as intended; the guard creates the inward pass, then the receipt validates.
- **Kiosk shows the wrong data after an outage** — press the Pending Sync badge; items that still fail show the server's message per action.
- **Keep the kiosk link secret** — it is the gate's sign-in door; regenerate it from Settings if a device is lost.
- Material with no PO is not lost — it is held and the buyer is notified so the PO can be raised from the pass itself.

## Support

Dynexcel provides 90 days of free bug-fix support, free installation assistance and customizations on request.

- Email: **support@dynexcel.com**
- WhatsApp: **+92 300 0049390**
- Helpdesk portal: **dynexcel.com/helpdesk/customer-care-1**
- YouTube: **@dynexcel**

![Gate Pass icon as installed in Odoo](pathname:///odoo/20/gatepass/screenshots/icon.png)

![Banner (static)](pathname:///odoo/20/gatepass/screenshots/banner.png)

![Dynexcel logo](pathname:///odoo/20/gatepass/screenshots/dynexcel_logo.png)
