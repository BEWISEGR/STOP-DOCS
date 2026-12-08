---
title: "Inspect packaging and shipping readiness"
description: "Find related license plates, check packaged quantities and partial-shipment rules, and avoid treating package deletion as a stock reversal."
---
# Inspect packaging and shipping readiness

## Find the order's license plates

Use **Related License Plates** from sales or transfer order cards and lists. The action is available in the **Warehouse** menu under **Processing**, and supports selection of multiple list records.

The related count concerns non-shipped license plates. If no plates are found, check the selected documents before creating more packaging.

## Review packaging

The documented packing process starts in **Insight Works License Plates** with **Initialize Packaging**, followed by selection of the relevant bin and order.

Inspect the proposed lines, items, variants, and quantities before packing. Do not assume initialization selected only the intended work or consolidated duplicate item/variant lines.

Before dispatch, check physical contents against the license-plate record and print the required label through the configured license-plate label process.

## Ready for Shipping

All relevant license plates must be finished and closed.

- A sales order with partial packaging can be ready only when **Shipping Advice = Partial**.
- **Shipping Advice = Complete** does not allow that partial-packaging case.
- A transfer order can allow partial packaging when all its license plates are finished and closed.

Check both the source document and its related plates when readiness is unexpected. Packaging readiness is not confirmation of payment, fiscal transmission, or carrier collection.

## Corrections and deletion

Closed packages cannot be edited or deleted through the normal flow. Ask an authorized supervisor to apply the approved correction process; do not assume every operator can reopen them.

Deleting an eligible license plate or line updates packaged quantities in the associated storing logs and source lines. It does not reverse posted assembly or registered stock movements.

Before deleting anything, identify whether assembly has already been posted and whether the physical goods have moved. Resolve those transactions separately through the approved warehouse and accounting controls.
