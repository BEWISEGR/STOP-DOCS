---
title: "Check portal-linked assembly prerequisites"
description: "Understand the Business Central setup and blocking checks associated with configured portal assembly processing."
---
# Check portal-linked assembly prerequisites

This guide covers Business Central prerequisites, not a scanner or portal screen-by-screen manual. Confirm that your deployed portal and extension versions support the intended flow.

## Configuration checks

In **Sales & Receivables Setup > Portal Web App Integration**, the configured flow uses:

- **PWA Assembly Item Default Nos**.
- **PWA Extra Comps Default Nos**.
- **PWA Extra Comps Prod. Posting Group**.
- **PWA Extra Comps Inv. Posting Group**.
- **PWA Extra Comps UoM**.

An assembly item's purchased main component must already exist and must not belong to a Print/Logo category. Extra print components require the appropriate Print/Logo category and **Print Stamp/Logo** setup.

Locations require the applicable **To-Assembly** and **From-Assembly** bins, and operators need the appropriate permissions. Check the actual item structure and stock before processing a linked order.

## Investigate a blocked completion

Check the linked order and license plate, the component stock, and whether the plate is in the location's To-Assembly bin. Inspect **PWA Assembly Orders Logs** for the specific failure.

**Assembly On Hold** can be set when a sales order has linked assembly orders, **Applies-to Doc. Type = Payment**, and **Applies-to Doc. No.** is blank. Entering the document number clears that field-based hold; it is not independent verification that money has been received.

An **Initial** assembly procedure can also block affected item creation, BOM access, unblocking, or document-line entry. Have the responsible owner select the valid procedure rather than bypassing the check.

Do not repeatedly complete a plate after an error without checking the logs and posted results. Portal completion can post assembly and alter license-plate contents; recovery needs the approved operational process.
