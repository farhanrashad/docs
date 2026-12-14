# Dynexcel Documentation Instructions

This document defines the standard workflow for adding or updating Dynexcel Odoo module documentation.

## Required Reference Information

For each documentation request, provide:

- Odoo version, for example `18`, `19` or `20`
- Technical Odoo module name from the module manifest
- Module source folder path
- Documentation/reference file or folder path
- Any required category, workflow, naming or publishing notes

The technical module name must be taken from the actual module source or manifest. Do not invent a technical name from a display title.

## Source Review

Before writing documentation:

1. Inspect the module manifest and confirm its technical name, display name, version and dependencies.
2. Review the module README, models, views, security files, data files, wizards, scheduled actions and workflows relevant to the documented behavior.
3. Read all supplied documentation/reference files completely. Preserve every substantive feature and add useful explanation where the source supports it.
4. Keep Odoo 18, Odoo 19 and Odoo 20 content separate. Do not assume that a feature, menu, model or screenshot exists in another version.
5. Mark planned, optional, future or unavailable functionality clearly. Never document unsupported behavior as completed functionality.

## Versioned Location and URLs

Documentation is organized under the versioned portal paths:

```text
docs/odoo/18/<category>/<module_name>/
docs/odoo/19/<category>/<module_name>/
docs/odoo/20/<category>/<module_name>/
```

The category comes from the module manifest `category`, using only its
top-level segment, lowercased and kebab-cased (for example
`Accounting/Reporting` becomes `accounting`, `Supply Chain/Manufacturing`
becomes `supply-chain`). The module directory uses the technical module name
without the `de_` or `dx_` prefix (for example `de_apollo_connector` becomes
`sales/apollo_connector`).

The module landing page is `index.md`. The canonical module URL is:

```text
/odoo/<version>/<category>/<module_name>/
```

The URL is generated from the module directory path. Do not manually invent a
different URL or use the display name in the path. A new module is published
by creating this directory and its landing page:

```text
docs/odoo/<version>/<category>/<module_name>/index.md
```

The landing page must start with frontmatter so that `index` is never used as
the visible page or sidebar label:

```yaml
---
id: index
title: Module Display Name
sidebar_label: Module Display Name
---
```

The version sidebar is generated from these directories at build time. A
category or module directory containing Markdown files is included
automatically; no separate sidebar entry is required for each module.

The left sidebar link text uses the module display name, while the URL uses the technical module name without the `de_`/`dx_` prefix. Every module entry must be clickable and must open its module landing page. Sub-pages such as installation, configuration and workflow remain nested below that module.

Add the module to the sidebar for its own Odoo version only. Use the category and nested module structure already defined for that version; do not add a module to another version without source evidence.

## Screenshots and Images

The module's original source files must remain unchanged. For every module:

1. Recursively find every `.png` file under:

   ```text
   <module>/static/description/img/
   ```

2. Copy every PNG into:

   ```text
   assets/odoo/<version>/<category>/<module_name>/screenshots/
   ```

3. Preserve the original filename and source ordering. Preserve nested relative folders if duplicate names require them.
4. Display every copied PNG in the relevant module documentation page. Do not copy screenshots without referencing them in Markdown.
5. Use meaningful alt text and a short caption or heading for each screenshot.
6. Use actual module screenshots only. Do not replace missing screenshots with AI-generated images or mockups.
7. Verify the source PNG count, copied PNG count and Markdown reference count before completion.

Recommended Markdown form:

```markdown
### Device configuration

![ZKTeco device configuration](pathname:///odoo/18/integrations/zkteco_attend/screenshots/1.png)

_Device configuration form in Odoo._
```

## Module Page Structure

Use only sections supported by the source, normally:

- Overview and purpose
- Key features
- Audience and user roles
- Dependencies and prerequisites
- Installation
- Configuration
- Step-by-step workflows
- Screenshots
- Security and access behavior
- Technical notes and data flow
- Troubleshooting and common errors
- Known limitations and Community/Enterprise boundaries
- Validation or test scenarios
- Related modules and future extensions

Keep instructions practical and explain the Odoo menu path, required values, expected result and relevant screenshot for each user workflow.

## Validation Checklist

Before reporting completion:

- Every sidebar module link opens the correct versioned module page.
- The URL contains the correct Odoo version, category and technical module name.
- Odoo 18, Odoo 19 and Odoo 20 sidebars are independent.
- Every source PNG is copied and displayed.
- All Markdown links and image paths resolve.
- The documentation site builds successfully with `npm run build`.
- The rendered pages are checked for desktop and mobile layout issues.
- Existing legacy redirects continue to work where configured.
- Only requested documentation, assets, navigation and build files are changed.
- Unrelated working-tree changes are preserved.

## Change Report

The completion report must list:

- Documentation pages added or updated
- Technical module name and Odoo version
- Screenshot source path and number of PNGs copied
- Sidebar/category changes
- Build and link-validation results
- Any source gaps, missing screenshots or unverified behavior

Do not modify module source code unless the user separately requests an implementation change.
