---
id: index
title: "Sprints"
sidebar_label: "Sprints"
---

# Sprints — Agile Project Management

![Sprints banner](pathname:///odoo/20/project_agile/screenshots/banner.png)

*A standalone agile workspace for Odoo 20 — spaces, boards, sprints, backlog, gantt, roadmap, workload, meetings and documents in one app.*

## Overview

Sprints turns Odoo's project features into a modern agile tool that looks and feels like the dedicated products your team already knows. You organize work in **Spaces and Folders**, run work in **Sprints** with a **Scrum board** and **backlog**, plan visually on **Gantt and Roadmap** timelines, balance people on a **Workload** grid, and hold **Meetings** with agendas, minutes, action items and even browser recordings — all without touching or replacing the standard Project app. Your existing projects and tasks stay exactly where they are; Sprints adds the agile layer on top.

Module: `dx_project_agile` · Odoo version: **20** (Community & Enterprise)

## Key features

- **Workspaces (Spaces & Folders)** — group projects into private or company-wide spaces with owners and members; folders nest one level deep.
- **Scrum made automatic** — mark a project as Scrum and get sprints, story points and a sprint duration; starting a sprint sets its dates for you, and only one sprint is ever active per project.
- **Jira-style issues** — every task gets an issue key like `WEB-14`, an issue type (Epic, Story, Task, Bug, Sub-task, and more you can define), priority stars, assignee avatars and an epic link.
- **Configurable boards** — Kanban or list, grouped by status, assignee, type, priority, sprint or epic, with swimlanes, WIP limits, and four ready-made boards: Sprint Board, All Work, By Assignee, Bug Triage.
- **Backlog with drag-and-drop** — plan sprints, assign Fibonacci story points (0, 1, 2, 3, 5, 8, 13, 21), set priorities, and bulk-update many issues at once.
- **Summary dashboard** — completed/updated/created/due-soon KPIs you can click to drill into the matching issues, a status donut, priority and type breakdowns, and a team activity feed.
- **Gantt, Roadmap and Workload** — schedule issues visually, roll them up into a roadmap, and see each person's weekly load.
- **Inbox and Activities** — a unified mail inbox across issues, meetings and documents (with mentions and unread filters) plus your due/overdue to-dos; convert any message into an issue.
- **Meetings** — planning, stand-up, refinement, review and retro meetings with agenda, minutes, action items that convert to issues, and in-browser audio/video recording (with consent checkbox).
- **Documents** — manage specs, design assets and release artifacts with draft → review → approved states, versions, tags and attachments tied to projects, sprints or issues.
- **Sprint completion wizard** — finishing a sprint asks where unfinished work goes: back to the backlog, into an existing sprint, or a new one.
- **Side panel on every issue** — open issues as popups with the discussion panel already beside them.

## Who uses this app

- **Scrum teams** — board, backlog, daily stand-ups, sprint reviews.
- **Project/product managers** — spaces, roadmaps, workload, document approvals.
- **Anyone who just needs to see "what's mine today"** — the Activities view and Inbox.

## Before you install

- The Odoo **Project** app. Sprints builds on projects and tasks, so nothing needs migrating.
- Decide which projects will run as Scrum; others can keep the normal project workflows untouched.

## Installation

1. Open **Apps**, find **Sprints**, and click **Install**.
2. A new root menu **Sprints** appears. Your standard Project app is unchanged.

## Setting up your workspace

Go to **Sprints ‣ Configuration ‣ Workspaces** to create a **Space** (you can then add **Folders** inside it):

- Give the space an owner, members and a colour.
- Choose its visibility: **Invited Users Only** or **All Internal Users**.
- Add existing projects to the space, or create new ones from it.

Then switch workspaces from the sidebar tree in the dashboard:

![Workspace switcher](pathname:///odoo/20/project_agile/screenshots/screen_02_workspace_switcher.png)

*The sidebar tree: spaces, folders and projects with open-issue counts.*

To make a project agile, open the project's settings and set its methodology to **Scrum**. Sprints then asks for an **issue key prefix** (like `WEB`), a sprint length in weeks (default 2), and where unfinished issues should go when a sprint ends.

## Running a sprint

1. **Sprints ‣ Sprints ‣ New** — pick the Scrum project; the end date is calculated from the project's sprint length. Write the sprint goal.
2. Press **Start Sprint**. A project can have only one active sprint at a time.
3. Drag issues from the **Backlog** into the sprint on the Issues tab, and set story points as you estimate.
4. Watch progress on the sprint form — done issues, committed vs completed points, and a progress bar.
5. Press **Complete Sprint** when the time is up. If issues remain open, the wizard asks whether they go back to the backlog, into another sprint, or into a brand-new one — the project's default choice is pre-selected.

![Backlog](pathname:///odoo/20/project_agile/screenshots/screen_09_issues_backlog.png)

*Issues and backlog list with sprints, story points and drag-and-drop planning.*

## Day-to-day on the board

Open **Sprints ‣ Dashboard** to enter the Sprint Hub. The tabs across the top switch your view of the selected projects:

### Summary

KPI cards for work Completed, Updated, Created and Due Soon — click any card to open the matching issue list. A donut shows status distribution, with priority and type breakdowns and a live team activity feed.

![Summary KPIs](pathname:///odoo/20/project_agile/screenshots/screen_01_summary_kpis.png)

*The Summary tab: KPI cards and status donut.*

![KPI drawer](pathname:///odoo/20/project_agile/screenshots/screen_04_kpi_drawer.png)

*Clicking a KPI opens a drawer listing exactly those issues.*

### Board

Your sprint work as a Kanban or list board, with drag-and-drop between columns, priority stars on cards, swimlanes and WIP limits.

![Kanban board](pathname:///odoo/20/project_agile/screenshots/screen_07_kanban_board.png)

*A sprint board with cards, priority stars and status columns.*

### Issues

The searchable, filterable list of everything — filter by type, epic, sprint or the Backlog preset.

### Gantt and Roadmap

![Gantt timeline](pathname:///odoo/20/project_agile/screenshots/screen_15_gantt_timeline.png)

*Gantt timeline of scheduled issues.*

### Workload

![Team workload](pathname:///odoo/20/project_agile/screenshots/screen_16_team_workload.png)

*Weekly workload grid per person.*

### Inbox and Activities

All messages across your issues, meetings and documents in one mail-like view (filter to Mentions, Unread or Sent), plus a calendar-style list of your due and overdue to-dos. Any message can be converted into an issue with one click.

### Creating issues

Press the global **+ Create** button for the quick-create dialog — pick project, type, epic, sprint, priority and dates without leaving the board.

![Quick create](pathname:///odoo/20/project_agile/screenshots/screen_05_quick_create.png)

*The quick-create issue dialog.*

![Issue types](pathname:///odoo/20/project_agile/screenshots/screen_06_issue_types.png)

*Issue types configuration — icons, colours and levels (epic, standard, sub-task).*

### Working an issue

Click any card to open the issue popup; the discussion panel sits alongside it, and epic parents show their child issues as a stat button.

![Task popup](pathname:///odoo/20/project_agile/screenshots/screen_12_task_popup.png)

*Issue popup with the side discussion panel.*

## Meetings

**Sprints ‣ Meetings** opens the meetings page: a list plus a full meeting room.

- Create planning, daily stand-up, refinement, review or retro meetings; attach them to a project, sprint or issue.
- The room holds attendees, an agenda, live minutes, and **action items** you can convert into issues with one click.
- **Record the meeting in the browser** (audio or screen) — the recording tab appears only after you note participants' consent; recordings attach to the meeting alongside uploaded files or external links.
- Start a meeting instantly from the dashboard header or an issue form — attendees are filled from the issue's assignees.

![Meeting room](pathname:///odoo/20/project_agile/screenshots/screen_17_meetings_room.png)

*The meeting room: agenda, minutes, action items and recordings.*

![Meeting actions](pathname:///odoo/20/project_agile/screenshots/screen_18_meeting_actions.png)

*Action items inside a meeting, ready to convert into issues.*

## Documents

**Sprints ‣ Documents** manages three kinds of files in one place:

- **Documents** — specs, guides; **Assets** — design files; **Artifacts** — builds, with a build number and environment (dev/staging/prod).
- Move them through **Draft → In Review → Approved**, archive when obsolete, tag them, and attach files or links. Documents link to the project, sprint, issue or meeting they belong to.

## More from the gallery

These captures from the module's showcase cover the same features in more detail:

![Board overview](pathname:///odoo/20/project_agile/screenshots/screen_03_board.png)

*The board tab.*

![Status donut](pathname:///odoo/20/project_agile/screenshots/screen_03_status_donut.png)

*Status donut on the summary page.*

![Backlog section](pathname:///odoo/20/project_agile/screenshots/screen_04_backlog.png)

*Backlog section with unscheduled issues.*

![Summary view](pathname:///odoo/20/project_agile/screenshots/screen_01_summary.png)

*Summary dashboard overview.*

![Quick create (alternate)](pathname:///odoo/20/project_agile/screenshots/screen_02_quick_create.png)

*Quick create in context.*

![Gantt and workload](pathname:///odoo/20/project_agile/screenshots/screen_05_gantt_workload.png)

*Gantt and workload views side by side.*

![Meetings list](pathname:///odoo/20/project_agile/screenshots/screen_06_meetings.png)

*Meetings list view.*

![Board configuration](pathname:///odoo/20/project_agile/screenshots/screen_08_board_config.png)

*Configuring a saved board: grouping, swimlanes, WIP limits, extra filters.*

![Search filters](pathname:///odoo/20/project_agile/screenshots/screen_10_search_filters.png)

*Search and filter presets for issues.*

![Priority stars](pathname:///odoo/20/project_agile/screenshots/screen_11_priority_stars.png)

*Priority control on issue cards.*

![Start meeting from issue](pathname:///odoo/20/project_agile/screenshots/screen_13_task_meeting.png)

*Starting a meeting directly from an issue.*

![Issue chatter](pathname:///odoo/20/project_agile/screenshots/screen_14_task_chatter.png)

*Discussion panel on an issue.*

![Searchable assignee](pathname:///odoo/20/project_agile/screenshots/screen_19_searchable_assignee.png)

*Assigning people with the searchable picker.*

![All in one](pathname:///odoo/20/project_agile/screenshots/screen_20_all_in_one.png)

*The hub at a glance.*

## Watch it in action

![Demo: overview and planning](pathname:///odoo/20/project_agile/screenshots/pitch_01_overview_planning.gif)

*Summary KPIs, drill-down and quick planning.*

![Demo: execution boards](pathname:///odoo/20/project_agile/screenshots/pitch_02_execution_boards.gif)

*Boards, backlog and issue popups during execution.*

![Demo: timeline and meetings](pathname:///odoo/20/project_agile/screenshots/pitch_03_timeline_meetings.gif)

*Gantt, workload and the meeting room.*

![Demo: collaboration](pathname:///odoo/20/project_agile/screenshots/pitch_collaboration.gif)

*Inbox, mentions and activities.*

![Demo: workflow](pathname:///odoo/20/project_agile/screenshots/pitch_workflow.gif)

*The end-to-end sprint workflow.*

## Tips and best practice

- One active sprint per project keeps commitments honest — complete or extend the current one before starting the next.
- Use **Epics** for features that span sprints, and the epic swimlane on the board to see them roll up.
- Save boards for recurring angles: a *Bug Triage* board grouped by priority, a *By Assignee* board for stand-ups.
- Keep the **Documents** approvals flow for release artifacts — the artifact kind records build number and environment.
- Space visibility protects confidential programs: *Invited Users Only* hides a space and its projects from everyone else.

## Support

Dynexcel provides 90 days of free bug-fix support, free installation assistance and customizations on request.

- Email: **support@dynexcel.com**
- WhatsApp: **+92 300 0049390**
- Helpdesk portal: **dynexcel.com/helpdesk/customer-care-1**
- YouTube: **@dynexcel**

![Sprints icon as installed in Odoo](pathname:///odoo/20/project_agile/screenshots/icon.png)

![Sprints icon (vector)](pathname:///odoo/20/project_agile/screenshots/icon.svg)

![Dynexcel logo (light background)](pathname:///odoo/20/project_agile/screenshots/dynexcel_logo_dark.png)

![Dynexcel logo (dark background)](pathname:///odoo/20/project_agile/screenshots/dynexcel_logo_white.png)
