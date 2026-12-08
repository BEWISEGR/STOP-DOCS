---
title: "Create and follow pre-picking work"
description: "Create inventory movements from pre-pick documents and interpret the supported WMS status sequence."
---
# Create and follow pre-picking work

Start with released sales orders and correctly configured warehouse locations, bins, and item variants.

1. Select the released order or orders.
2. Choose **Create Pre-Pick Document** to create the internal movement.
3. Review the internal movement and choose **Create Inventory Movement**.
4. Have the picker handle the inventory movement using the approved take-bin and place-bin procedure.
5. Register the movement and review the order's resulting WMS status.

This flow uses inventory movements created from internal movements, not a separate inventory-pick workflow.

## WMS status

| Stage | WMS Status |
| --- | --- |
| Order released | Initialize |
| Pre-pick document created | Draft Pre-Picked |
| Inventory movement created | To be picked |
| A movement line has positive Qty. to Handle | Picking |
| Movement registered | Picked (Partial) or Picked (Total) |

Deleting linked internal or inventory movement work can reverse the corresponding status. Do not edit a status as a substitute for checking its linked documents.

## Prevent duplicate or conflicting work

An existing open internal movement for the sales order or its linked assembly order can block another pre-pick document. Continue with **Create Inventory Movement** on the existing movement, or have the supervisor resolve obsolete work.

Availability for draft pre-picking accounts for quantities in license plates and other open internal movements for the same location, from-bin, item, and variant.

Changing quantity can be restricted when a line has pre-picked quantity, direct movement lines, or associated assembly movements. Resolve the linked work rather than assuming reopening the order removes every restriction.

## Find remaining outbound work

**Order Processing** supports location and item filters and multiple color/size selections. Its results identify open outbound lines whose outstanding quantity exceeds their pre-picked quantity.

Review the remaining quantities, select lines, and choose **Proceed to Sales Order List**. From the order list, select the required orders and choose **Create Pre-Pick**.

Check related transfers separately where applicable. A message that no lines match the filters does not prove that the warehouse has no other outstanding work.
