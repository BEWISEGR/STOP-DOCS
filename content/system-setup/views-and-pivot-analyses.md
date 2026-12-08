---
title: "Views and Pivot Analyses"
description: "Understand personal and shared list views and how to share pivot analysis results."
---

# Views and Pivot Analyses

Business Central separates list views and pivot analyses from security permissions.

## List views

- A personal view is available to the user who saved it.
- An administrator can create shared views through profile customization.
- Users assigned to the profile can use the shared views.
- The reviewed requirement found no per-user permission mechanism that uniquely restricts a view or makes it editable by only selected users.

## Pivot analyses

- A pivot analysis saved in a user's list is available only to that user.
- Profiles do not provide a standard sharing mechanism for pivot analyses.
- A user can share a saved analysis by copying and sending its link.

## Prerequisites

- A user must have the required profile.
- The profile administrator must customize the relevant page.
- Data security permissions remain controlled separately and do not grant or revoke access to views or pivot analyses.

::: warning
Do not rely on table security filters to control whether a user can edit a view or pivot analysis. The reviewed sources confirm that these permissions address table data, not saved views or pivot analyses.
:::
