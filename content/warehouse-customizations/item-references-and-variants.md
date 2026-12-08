---
title: "Item References and Product Variants"
description: "Scan item references, enter quantities, and recognize variants in warehouse activities."
---

# Item References and Product Variants

Warehouse scanners can use configured item references and item-variant information during warehouse activities.

## Scan an item reference

### Prerequisites

- The item reference is configured in the system.
- A quantity per base unit of measure is maintained for the barcode quantity.
- The Warehouse Insight customization is installed.

### Procedure

1. Open the warehouse activity in the scanner.
2. Scan the item reference.
3. Review the item and quantity presented in the scanner dialog.
4. Enter the number of boxes or the quantity requested by the dialog.
5. Confirm the action.

The quantity associated with the barcode can be multiplied by the number entered in the dialog.

## Review variant information

When a quantity dialog is used for an item variant, review the variant values and item description before confirming. The scanner is configured to show the full item-variant description rather than relying only on the basic item description.

## Troubleshooting

If a known item reference is not recognized:

1. Verify that the item reference record exists and is configured for the correct unit of measure.
2. Check that the quantity associated with the barcode is maintained.
3. Clear the Warehouse Insight cache on the scanner if cached item-reference data may be stale.
4. Retry the scan.

Do not reuse another item's reference as a workaround. Stop and have the master-data owner correct the item reference.
