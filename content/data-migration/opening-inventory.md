---
title: "Opening Inventory Migration"
description: "Prepare and validate trial opening inventory before import."
---

# Opening Inventory Migration

Use a separate trial run before production opening-inventory migration.

## Before import

- Confirm the item, unit of measure, location, and bin for every row.
- Verify serial-number and lot-number tracking.
- Remove null lot or serial values where the target field does not accept them.
- Confirm that quantity rounding precision matches the item unit of measure.
- Keep document numbers within the supported length.
- Use the positive adjustment entry type exactly as required by the target environment.
- Review that every bin exists in the target location.
- Keep the template column positions and avoid cutting and pasting individual columns because XML mapping identifies each column.
- Use separate inventory files by location where this improves monitoring.

The fixed trial template confirms the required line structure includes journal template and batch, line number, item number, posting date, entry type, document number, location, quantity, unit amount, variant, bin, serial number, and lot number.

## Review the trial result

After importing a trial journal, check:

1. Items and variants
2. Quantities and units
3. Serial and lot assignments
4. Locations and bins
5. Document line numbering
6. Opening balances and valuation

## Troubleshooting

- If a quantity differs from 1, 0, or -1 for a serial-tracked item, stop and correct the source row.
- If a unit of measure does not exist, add or approve the unit of measure before retrying.
- If a bin is not valid for the location, remove it or add the approved bin setup.
- If a shipment date triggers a date notification during an open-order run, use the approved work date and re-test.
