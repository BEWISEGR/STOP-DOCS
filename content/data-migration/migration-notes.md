---
title: "Open Orders and Profiles"
description: "Source-supported notes for open-order trials and role-profile migration."
---

# Open Orders and Profiles

## Open sales and purchase orders

Open-order migration is not fully documented as a standard end-user procedure in the reviewed sources. Where templates have been prepared, migration teams should validate:

- Header and line records
- Dimensions included in source columns
- Work dates and shipment dates
- Location and line-level dimensions
- Sales-order document type and packed-order variant
- Purchase-order template fields

For sales-order imports, the sources warn that location changes can trigger dimension-update notifications and that sale-line imports should use an approved earlier work date to avoid shipment-date notifications.

## Role profiles

Migrating role profiles requires a sandbox personalization pass first. The reviewed sources state that approved role profiles and their page personalizations are then migrated to production using the standard Microsoft procedure.

Do not assume that every proposed role or personalization has been approved for migration.

## BOMs and printing

The reviewed email explains that BOM component imports use a component-item template and yellow data-entry columns. A branded item can be modeled as a BOM item with variants.

An assembly BOM line identifies the consumable item and any resources required for the assembly. Separate custom header and line tables hold printing codes for each customer and produced item.

Complete only the approved yellow-entry columns and validate the customer, item, variant, and resource relations after import.

## Stock-keeping units

For a store replenishment setup, create and migrate stock-keeping units with:

- Location
- Variant
- Replenishment method
- Transfer-from location
- Reordering policy
- Safety stock
- Maximum inventory
- Order multiple

Use the planning worksheet and calculate the plan for the target location. Do not copy private store or inventory values into public documentation.

## Contact migration

Before retrying a contact import, shorten values that exceed the target field limits. The fixed error source identifies company names, job titles, and other text fields such as county as fields that require correction.

## Outstanding gaps

- Final open-purchase-order templates
- Final open-sales-order and packed-sales-order field mappings
- Final shortage and surplus setup
- Confirmed production status for several active migration tasks
