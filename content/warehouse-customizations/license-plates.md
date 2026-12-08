---
title: "License Plates and Warehouse Receipts"
description: "How to select license plate templates and change bins during warehouse receipt."
---

# License Plates and Warehouse Receipts

Use this guidance when creating license plates or changing a proposed receipt bin on a scanner.

## Select a license plate template

### Prerequisites

- A license plate template exists for the items being received.
- The warehouse activity is open on the scanner.

### Procedure

1. Start the license plate action on the scanner.
2. Scan the label for the required license plate template.
3. Continue with the license plate creation using the selected template.

The standard template label method is the confirmed approach. A separate manual template-selection dialog is not required for the current process.

## Select a subset of license plates for shipment

For a warehouse shipment that contains several selected license plates:

1. Select the license plates to include in the shipment.
2. Confirm that the device configuration has **Update Shipment on Pick** disabled.
3. Create the shipment for the selected license plates.

This allows the shipment to contain fewer license plates than were collected for the overall pick.

## Change the bin on a warehouse receipt

### Prerequisites

- The warehouse receipt is open in the scanner.
- The target bin belongs to the location or zone that should receive the items.

### Procedure

1. On the warehouse receipt line, open the **Change Bin** menu.
2. Select or enter the target bin.
3. Confirm the change.

The scanner menu must have **Change Bin** visible for the receipt profile. The change is intended to support a different bin than the one proposed by the standard receipt suggestion.

## Troubleshooting

- If **Change Bin** is missing, review the scanner menu for the warehouse receipt application and restore the action to the menu.
- If the scanner proposes a bin from another zone, do not assume the proposal is final. Confirm the target bin before posting.
- If a license plate template is not recognized, verify the label and then continue by using the standard license plate template action.
