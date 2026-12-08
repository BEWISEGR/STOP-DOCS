---
title: "Pre-Picking Documents"
description: "Create pre-picking movements only for released sales or transfer orders."
---

# Pre-Picking Documents

Pre-picking prepares warehouse movements before the final warehouse shipment or transfer activity. The system validates the source order before a pre-picking document is created.

## Prerequisites

- The source document is a released sales order or released transfer order.
- The warehouse location uses the pre-picking process.
- The required inventory-movement configuration is available.

## Create pre-picking

1. Open the pre-picking action from the appropriate warehouse process.
2. Select the released sales order or transfer order.
3. Confirm the document creation.

If the source order is not released, the process stops and instructs you to release the order first.

## Outcome

The pre-picking process creates the warehouse movement needed for later picking or transfer work. Later warehouse activities should use the resulting movement rather than creating an inconsistent duplicate.

## Troubleshooting

- If the system reports that a sales order or transfer order is not released, open the source document, complete the release process, and retry.
- If pre-picking lines are duplicated for the same item, variant, and bin, wait for the consolidated-line scanner feature to be confirmed in the environment. Do not manually merge source-document lines in the movement.
- If an inventory movement is not visible in a custom pre-picking menu, verify that the movement uses the configured pre-picking numbering or format and that the scanner profile is refreshed.
