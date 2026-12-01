---
id: index
title: "Dynamic Approvals"
sidebar_label: "Dynamic Approvals"
---

# Dynamic Approvals

![Dynamic Approvals banner](pathname:///odoo/20/dynamic_approvals/screenshots/banner.gif)

*Multi-level, org-chart-driven approval workflows for any Odoo 20 document — no code changes.*

## Overview

Dynamic Approvals lets managers put any Odoo action button — Confirm, Validate, Post, and similar — behind a configurable approval chain built visually as an org chart. When a user clicks a protected button, the action is held until every approver in the chain signs off; only then does the original button run, automatically. Rules can differ per record: for example one approval path for local purchase orders and another for imports, or amount tiers where small orders need one manager and large ones need three.

Works out of the box with purchase orders, sales orders, vendor bills, customer invoices, expenses, stock transfers, partner onboarding — and any other screen you use.

Module: `dx_dynamic_approvals` · Odoo version: **20** (Community & Enterprise)

## Key features

- **Visual org-chart rule builder** — add approval levels by drag-and-drop, no technical setup.
- **Approve on any button of any model** — pick the screen and the button you want protected.
- **Conditions per rule** — one button can have several approval paths; each rule only applies to records that match its filter (e.g. amount ranges, order type).
- **Different approvers per level** — named users, a user group, the requester's direct manager, the department manager, or a person taken from the document itself.
- **Amount tiers for the same level** — give each approver their own condition, e.g. a manager approves up to 5,000 while anything larger escalates.
- **Any / All approval mode** — a level can pass with one signature or require every listed approver.
- **Backward (step-back) rejection** — a mid-chain rejection returns the document to the previous approver for correction instead of killing the whole request.
- **Strict approver-only security** — only the assigned approver can approve or reject their step; even administrators cannot bypass it.
- **Live approval status on every document** — an avatar in the form header shows whose turn it is; clicking it opens the workflow.
- **Rich activity log** — start, approval, send-back and rejection events post colour-coded notes on both the approval request and the underlying document.
- **My Approvals inbox** — one menu shows only the requests waiting on you, and clicking a row opens the actual document.

## Who uses this app

- **Managers / approvers** review and approve or send back requests from **Approvals ‣ My Approvals** or directly on the document.
- **Employees (requesters)** simply use the normal buttons; when something needs approval, the workflow popup explains where it is stuck.
- **Administrators** design approval rules under **Approvals ‣ Configuration**.

## Before you install

- Odoo 20 with the **Approvals-related apps you plan to protect** (Purchase, Sales, Accounting, Inventory, Expenses…).
- If you want the "Direct Manager" and "Department Manager" approver types, your employees must have their **manager and department set up in the Employees app**.
- Users need an approval permission; administrators manage rules.

## Installation

1. Open **Apps**, find **Dynamic Approvals**, and click **Install**.
2. A new root menu **Approvals** appears with *My Approvals*, *All Requests* and *Configuration*.

## Creating your first approval rule

Go to **Approvals ‣ Configuration ‣ Approval Rules** and create a rule:

1. **Name** the rule (e.g. "Purchase Orders over 100,000").
2. Choose the **Model** (the kind of document, e.g. Purchase Order) and the **Button** you want to protect (e.g. Confirm). The button list is detected from the screen automatically.
3. Optionally set a **Condition Domain** so the rule applies only to some records — the filter builder uses the same familiar interface as Odoo list filters, and a plain-language summary shows who/what it covers.
4. Open the **Approval Steps** tab to design the hierarchy.

![Approval rule with org chart](pathname:///odoo/20/dynamic_approvals/screenshots/screenshot_1_rule_org_chart.png)

*An approval rule showing its multi-level org-chart hierarchy of approvers.*

### Building the hierarchy

Click **Add Approver** to open the level builder:

1. Choose the **approver type** — specific users, a user group, the requester's manager, the department manager, or a person from a field on the document.
2. For each approver you can attach a **personal rule** — for example "this approver only decides when the amount is between 5,000 and 10,000". The dialog shows a plain-language summary of each rule and a live preview of who will approve.
3. Pick **Any / All** for the level and whether the requester may approve their own request.
4. Reorder levels by dragging, or use move up/move down.

![Step rule dialog](pathname:///odoo/20/dynamic_approvals/screenshots/screenshot_2_step_rule_dialog.png)

*Editing one approval level: approvers, per-user amount rules, and the level condition.*

Rules are applied in order — the first rule whose condition matches the record wins, so place specific rules above general ones.

## Requesting and approving

### The requester's experience

A user opens a purchase order and clicks **Confirm** as always. Because the action needs approval, the confirm doesn't execute — instead the workflow popup opens showing the approval chain, who has already signed, and whose turn it is now. The document is automatically registered as an approval request.

![Header avatar and blocked button](pathname:///odoo/20/dynamic_approvals/screenshots/screenshot_3_header_avatar_and_intercept.png)

*The form header shows the current approver's avatar; clicking the protected button opens the workflow instead of executing it.*

![Workflow popup and strict lock](pathname:///odoo/20/dynamic_approvals/screenshots/screenshot_4_workflow_popup_and_strict_lock.png)

*The workflow dialog: progress bar, org chart, and the notice shown to anyone who is not the assigned approver.*

### The approver's experience

The assigned approver gets a to-do activity and sees their avatar highlighted in the document header. Inside the popup they can add an optional comment and click **Approve**. When a level needs several people (All mode), each signs off in turn. Once the final level approves, the original button runs automatically — the purchase order confirms itself, with no further action from the requester.

### Rejecting or sending back

- Rejecting at the **first level** rejects the whole request. The requester sees the reason, can fix the document and click **Resubmit** to run the chain again.
- Rejecting at a **later level** sends the request **back to the previous approver** for correction — earlier approvals are cleared only for the affected step, and everyone follows the story through the chatter notes.

![Backward rejection and chatter](pathname:///odoo/20/dynamic_approvals/screenshots/screenshot_5_backward_rejection_and_chatter.png)

*A mid-chain send-back: the previous approver is asked to correct, with full history in the chatter.*

## Tracking requests

- **Approvals ‣ My Approvals** — only the requests waiting for *your* decision. Clicking a row opens the underlying document straight away, so you can review it in context.
- **Approvals ‣ All Requests** — every request with its state (Pending, Approved, Rejected, Cancelled) and requester.

![My Approvals direct open](pathname:///odoo/20/dynamic_approvals/screenshots/screenshot_6_my_approvals_direct_open.png)

*My Approvals list — one click jumps to the document awaiting your decision.*

## Watch it in action

![Demo: org-chart rule builder](pathname:///odoo/20/dynamic_approvals/screenshots/promo_1_org_chart_rule_builder.gif)

*Building the approval hierarchy and amount tiers in the rule designer.*

![Demo: multi-level approval and auto-confirm](pathname:///odoo/20/dynamic_approvals/screenshots/promo_2_multi_step_approval_flow.gif)

*A purchase order moving through several approval levels, then confirming itself.*

![Demo: backward rejection flow](pathname:///odoo/20/dynamic_approvals/screenshots/promo_3_backward_rejection_flow.gif)

*Level 2 sending the request back to Level 1 for correction.*

![Demo: direct document open](pathname:///odoo/20/dynamic_approvals/screenshots/promo_4_direct_list_to_document.gif)

*Opening the document directly from the My Approvals list.*

## Tips and best practice

- **Order matters** — rules run top-to-bottom by sequence; keep exception rules (imports, high amounts) above the general one.
- **Use Manager / Department Manager approver types** so the chain follows your org structure automatically when people join or move.
- **Only the assigned approver can act** — if someone reports "nothing happens when I click Approve", check whose avatar is highlighted; the popup tells you exactly who is holding the request.
- A document already approved for an action can proceed freely; cancelling a request releases the button for a fresh request.
- Approvals also trap the action when triggered from automated/imported flows, not just from the interface — the guard is absolute.

## Support

Dynexcel provides 90 days of free bug-fix support, free installation assistance and customizations on request.

- Email: **support@dynexcel.com**
- WhatsApp: **+92 300 0049390**
- Helpdesk portal: **dynexcel.com/helpdesk/customer-care-1**
- YouTube: **@dynexcel**

![Dynamic Approvals icon as installed in Odoo](pathname:///odoo/20/dynamic_approvals/screenshots/icon.png)

![Banner (static)](pathname:///odoo/20/dynamic_approvals/screenshots/banner.png)

![Dynexcel logo](pathname:///odoo/20/dynamic_approvals/screenshots/dynexcel_logo_white.png)
