---
title: "Attributes and variants"
description: "Create item attributes and variants, rank attribute values, and filter item lists by attributes."
---

# Attributes and variants

Attributes such as color and size can be assigned to an item and used to create variants. Attribute values must be maintained in a consistent order so allocation matrices appear predictably.

## Prerequisites

- The item can be tracked by variants.
- Attribute types for the item attributes are configured.
- The item has no variants when you assign or change its attributes, unless the existing variants are first removed and no longer used.

## Rank attribute values

1. Open **Item Attribute Values**.
2. Find the relevant value.
3. Enter a value in the **Rank** field.
4. Open item variants and confirm the corresponding rank fields where available.

A rank controls the order in which values appear in allocation matrices. Renumber ranks when a new value is inserted between existing values.

## Filter the item list

1. Open the **Items** list.
2. On the Home tab, choose **Filter by Attributes**.
3. Select the required attribute values.
4. Choose **OK**.

The list applies item and variant criteria automatically. If no variant matches the selected values, the system returns a message and no matching result. Leaving all selections empty restores the normal item list.

For a report that supports only a variant filter, generate the filter string by using the attribute selection, copy the displayed filter, and paste it into the report request page.

## Troubleshooting

- Do not use the standard variant filter when many codes are possible; use attribute filtering when available.
- Remove only variants that are no longer used before changing an item attribute assignment.
- If a matrix appears in the wrong order, check the rank values on both color and size attribute values.
