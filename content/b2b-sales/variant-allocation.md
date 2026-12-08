---
title: "Allocate sales quantities by variant"
description: "Use Quantity Allocation to enter sales quantities by color and size, and check prices after allocation."
---
# Allocate sales quantities by variant

Use **Quantity Allocation** for items configured with supported color and size attributes.

1. Add the item to a sales-document line.
2. Open **Quantity Allocation**. On pages without a line **Related Information** group, look under **Functions**.
3. Enter quantities against the required color and size combinations.
4. Review the resulting variant lines and quantities before continuing.

Allocation updates the variant lines and changes the original item line into a comment showing the allocated total. Leaving the matrix without making an allocation should not convert the line.

The two-dimensional matrix marks blocked combinations as unavailable for entry. Selecting a cell lets you inspect inventory for the line's location. Check the item, variant, and location if a combination is missing or unavailable.

## Recheck prices

Creating variant lines runs Business Central's price validation again. A price entered manually on the original line is not automatically carried into every generated variant line.

Review the price-list result on the final lines and apply any authorized price changes there. Do not rely on the pre-allocation price.

For demand and supply figures, see [Sales-order availability](order-availability.md).
