---
title: "Files and transfer allocation"
description: "Understand item file storage and allocate variants on transfer orders."
---

# Files and transfer allocation

This guide covers two supported areas: storing files associated with items and allocating quantities by variant on transfer orders.

## Add or review item files

Use the item file function in the item card or item-related page rather than attaching files to lot records.

Before uploading a file:

- Confirm that the item file type is configured.
- Use a filename that follows the organization's naming convention.
- Confirm whether a file type is marked unique.

A unique file type can prevent another upload of the same type unless the existing file is replaced through the supported process.

## Allocate variants on a transfer order

1. Open a transfer order.
2. Add an item line.
3. Choose **Quantity Allocation**.
4. In the allocation matrix, enter quantities for the required variants.
5. Close the matrix to apply the allocation.

The allocation process replaces or updates the relevant item lines by variant. To reopen the matrix after an allocation has been entered, add a new line for the same item without a variant code, as this is a supported way to restore the matrix view.

The transfer availability in the matrix is based on the selected transfer-from location.

## Troubleshooting

- If a file is rejected as duplicate, verify the file type and uniqueness setting.
- If quantity allocation does not open after a previous allocation, use a new unvariantized item line and reopen it.
- If no allocation matrix is available, confirm that the item has variants and that the transfer order is in an editable state.
