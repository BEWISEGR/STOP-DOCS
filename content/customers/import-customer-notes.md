---
title: "Import customer notes from Excel"
description: "Add notes to customer records by importing a two-column Excel worksheet."
---
# Import customer notes from Excel

Use **Import Notes From Excel** on the Customers list to add notes to customer records in bulk.

## Prerequisites

Prepare an Excel workbook with one header row and two columns:

| Column | Contents |
| --- | --- |
| A | Customer No. |
| B | Note text |

Use a customer number that exists in Business Central. Data begins on row 2.

## Import notes

1. Open **Customers**.
2. Choose **Import Notes From Excel**.
3. Select the workbook and the worksheet containing the customer numbers and notes.
4. Confirm the import completes successfully.

The import reads the first two columns by position. Each data row adds a note to the customer identified in column A; it does not replace existing notes.

## Outcome

The imported notes are associated with their matching customer records.

## Troubleshooting

- If a customer cannot be found, check the customer number in column A.
- If the wrong data is imported, confirm that the selected worksheet has the customer number in column A and the note in column B, with data starting on row 2.
- If the import action is not available, ask an administrator to check that the required extension is enabled and that you have access to the Customers list.

::: warning
The separate **Clear All Notes** action is not part of this procedure. Do not use it to troubleshoot an import; it can remove record links beyond the notes you intend to change.
:::
