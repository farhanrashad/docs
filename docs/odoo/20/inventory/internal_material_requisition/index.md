---
id: index
title: "Internal Material Requisitions"
sidebar_label: "Internal Material Requisitions"
---

# Internal Material Requisitions

![Internal Material Requisitions banner](pathname:///odoo/20/inventory/internal_material_requisition/screenshots/banner.gif)

*Controlled store requisition and issue for Odoo 20 — employees request material without Inventory access, managers approve, storekeepers issue, and costs post to the right cost centre.*

## Overview

This app replaces paper slips and risky direct Inventory access with a controlled four-stage workflow: **Request, Approval, Store Issue and Cost-Center Accounting**. Requesters work in a dedicated **Requisitions** app, so they never need Inventory rights. Every step — submission, approval, store issue and receipt confirmation — is logged on the requisition's chatter for a full audit trail.

Module: `dx_internal_material_requisition` · Odoo version: **20**

## Key features

- **No Inventory access needed for requesters** — employees request consumables, tools, spare parts or PPE from a dedicated app.
- **Source and destination locations** — pick the source warehouse and per-line source location with a live available-stock indicator, and set a mandatory destination/consumption location.
- **Approval workflow** — the department manager gets a to-do activity, can adjust approved quantities, approve, or reject with a mandatory reason; auto-approval can be enabled in Settings.
- **Controlled store issue** — storekeepers generate and reserve an internal `stock.picking` transfer in one click, using the employee's Work Contact as the partner, with partial-issue support.
- **Cost centre and analytic accounting** — the requisition's analytic account is applied automatically to the stock valuation debit lines and the analytic lines.
- **Receipt acknowledgment and reporting** — requisitioner receipt confirmation, a printable QWeb PDF Requisition / Store Issue Slip, and a Pivot/Graph Requisition Analysis.
- **Predefined filters** — one-click queues for My Requests, To Approve, To Issue and Urgent.

## Who uses this app

| Role | What they do |
|---|---|
| **Requester** | Creates and submits material requisitions and confirms receipt. |
| **Approver** | Reviews requisitions, adjusts approved quantities, approves or rejects with a reason. |
| **Storekeeper** | Creates the store-issue transfer and issues the material. |
| **Administrator** | Configures settings and manages requisition access rights. |

These map to the module's security groups (Requester, Approver, Storekeeper, Administrator) under the **Material Requisition** privilege in the Supply Chain category.

## Before you install

- Odoo **Inventory** (with landed/valuation accounting), **Employees**, **Analytic Accounting** apps — the module depends on `stock_account`, `hr`, `analytic` and `mail`.
- Define your warehouses and source locations, and set up Employees (with a Department and Work Contact) before requester employees start raising requests.

## Installation and setup

1. Open **Apps**, find **Internal Material Requisitions**, and click **Install**.
2. A new **Requisitions** app appears with the **Requisitions** and **Reporting** menus.
3. Go to **Inventory ‣ Configuration ‣ Settings ‣ Requisition** and review:
   - **Require Approval** — when disabled, requisitions are automatically approved on submit.
   - **Consumption Location** — the default virtual location used for internal store issues.
4. Assign users to **Requester**, **Approver**, **Storekeeper** or **Administrator** under the **Material Requisition** access rights.

## Day-to-day workflow

**1. Material request** — a requester opens **Requisitions ‣ Requisitions ‣ My Requisitions ‣ New** and fills in the request date, department, cost centre, source and destination locations, and products. Each line shows the live available stock for its source location (green/red indicator) alongside approved and issued quantities.

![Requisition form, locations, live stock and audit trail](pathname:///odoo/20/inventory/internal_material_requisition/screenshots/01_requisition_form.png)

*The requisition form: store-issue smart button, department/cost centre, per-line source and destination locations, live stock and the chatter audit trail.*

**2. Department approval** — the manager receives an automatic to-do activity, reviews the request, can adjust the approved quantities, and either approves or rejects with a mandatory reason.

![All requisitions with predefined filters](pathname:///odoo/20/inventory/internal_material_requisition/screenshots/02_all_requisitions_filters.png)

*The All Requisitions list with the My Requests, To Approve, To Issue and Urgent filters and live status badges.*

**3. Store issue** — once approved, the storekeeper presses **Create Store Issue** to generate and reserve an internal transfer linked to the employee's Work Contact. Partial issues are supported, and the requisition lifecycle moves **Approved → Issue In Progress → Issued** as the transfers validate.

![Controlled store issue and lifecycle](pathname:///odoo/20/inventory/internal_material_requisition/screenshots/03_store_issue_flow.png)

*The Create Store Issue button and the five-stage lifecycle.*

**4. Receipt and costing** — the requester acknowledges receipt on delivery, while stock valuation books the analytic entries and journal items to the requisition's cost centre.

## Reporting and printing

Under **Requisitions ‣ Reporting ‣ Requisition Analysis**, analyse departmental consumption by department, cost centre, product and month using Pivot and Graph views. Print the formatted **Material Requisition / Store Issue Slip** (PDF) with four approval and handover signature blocks.

![Requisition analysis and printable slip](pathname:///odoo/20/inventory/internal_material_requisition/screenshots/04_requisition_analysis.png)

*Requisition analysis by department, cost centre, product and month, plus the printable PDF slip.*

## Tips and troubleshooting

- **Requester cannot see Inventory menus** — that is by design; requesters use the Requisitions app only.
- **Requisition approved instantly** — check **Require Approval** in Inventory settings; when it is off, submissions auto-approve.
- **Create Store Issue button is hidden** — it only shows when approved quantities remain unissued and there is no open transfer; it hides again once an issue is created.
- **Costs landed on the wrong cost centre** — verify the requisition's analytic account (cost centre) before approval; it is applied at stock valuation.

## Support

Dynexcel provides 90 days of free bug-fix support, free installation assistance and customizations on request.

- Email: **support@dynexcel.com**
- WhatsApp: **+92 300 0049390**
- Helpdesk portal: **dynexcel.com/helpdesk/customer-care-1**
- YouTube: **@dynexcel**
