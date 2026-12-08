---
title: "Maximum discounts"
description: "Set a maximum allowed discount on an item and understand how sales documents handle discount limits."
---

# Maximum discounts

An item can have a maximum allowed discount percentage. The setting is checked when a sales price list is applied or when a discount is entered manually on a sales line.

## Set the limit

1. Open the item card.
2. Enter the required percentage in **Maximum Allowed Discount**.
3. Save the item.

Use a percentage that matches the agreed commercial rule for the item.

## Use a price list

When a sales price list gives a discount above the item limit, the system displays a message and replaces the price-list discount with the item maximum.

If a customer or agreement has a separate discount rule, confirm that rule before changing the item limit.

## Enter a discount manually

1. Add the item to a sales order or sales invoice.
2. Enter or change the line discount.
3. If the percentage exceeds the item limit, the system displays an error and prevents the excessive percentage.

## Troubleshooting

- Verify that the item card limit is populated.
- Check whether the line uses an agreed price, because an agreed price may have different discount behavior.
- Confirm the applicable customer, price list, and discount setup rather than relying on one page alone.
