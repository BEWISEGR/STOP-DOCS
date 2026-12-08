---
title: "Item, Attribute, and Variant Migration"
description: "Migration considerations for items, attributes, variants, units of measure, references, and item codes."
---

# Item, Attribute, and Variant Migration

## Items and variants

Prepare item and variant templates only for approved, active source records. Confirm that source weight, unit, and variant data are mapped to target fields.

For variant migration:

1. Import variants with the required attribute IDs where available.
2. Validate variant records.
3. Add or reconcile attribute names after the identifiers are established.
4. Import attribute-value translations and validate their relations.

The source notes explicitly warn against reversing this order because it can create large numbers of relation errors.

## Attributes and translations

Update Greek translations where requested and preserve the approved English base description. Where source records contain no Greek translation, do not manufacture one.

## Units of measure

The reviewed work distinguished item weight from measurements stored on item units of measure. In the confirmed scope, use gross and net weight on the item where dimensions and volume are not supplied.

Remove or correct unknown units of measure before import. Reconcile rounding precision for decimal units.

The reviewed setup email also confirms that quantity rounding precision is maintained in the Item Unit of Measure table for each item and unit of measure.

## Item references and codes

Validate item references, barcodes, customer item codes, and related units of measure. A source record with no corresponding active item should be excluded or corrected before migration.

::: warning
Do not assume that an item, variant, attribute, or unit code exists in the target environment. Import errors should be reviewed against the approved source template.
:::
