---
title: "Item descriptions and category information"
description: "Maintain Greek item descriptions, item categories, and the legal obligations category column."
---

# Item descriptions and category information

Several additional item fields help users classify and find items.

## Greek description

The **Greek Description** field on an item card reflects the description from the item's translation with the appropriate Greek language code.

To maintain it:

1. Open the item card.
2. Open item translations.
3. Enter or update the description for the Greek language code.
4. Return to the item card or item list and verify that the field is updated.

The field appears on the item list and can be used as a filter.

## Item category description

The item category description is shown as a category description field on item pages and can identify a missing category.

An item category is required for a new item before it can be saved and used. If an item category is removed from an existing item, the category description is cleared and the item cannot be left incomplete.

When a category has been assigned, use the item category description field to review the category without opening the category table. Category structure must be maintained consistently; for migration and setup work, use the approved category design rather than creating additional levels without authorization.

## Warning text

The item card can contain a **Warning** field for text that should alert a user when the item is selected on a document line.

Keep warning text short and practical. The confirmed field length is 150 characters.

## Item types and service items

Inventory and service items should use item categories according to the approved setup. A service or expense item must not be treated as an inventory item merely because it appears in a document line.

If the account, VAT, or expense setup was not supplied by the approved administration process, do not invent a posting setup. Ask the administrator to confirm the item's category and posting configuration.

## Legal obligations category

The item list includes a read-only **Legal Oblig. Category** column.

1. Open an item.
2. Assign the `LEGAL OBLIG. CATEGOR` default dimension.
3. Select a dimension value.
4. Return to the item list and verify the column and filter.

Changing or removing the default dimension updates the item-list value. Renaming a dimension value also updates the displayed name.

## Troubleshooting

- Confirm that item translations use the supported Greek language code.
- Deleting a Greek translation should clear or remove the derived description; verify the field after the deletion if it appears stale.
- Use the item category filter before migration or bulk updates to identify uncategorized items.
- If the item card blocks closing, verify that it has an approved Item Category code.
