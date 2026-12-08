---
title: "Prepare fixed-asset setup and opening balances"
description: "Prepare fixed-asset classifications, depreciation-book data and opening-balance templates, and assign an incentive law."
---
# Prepare fixed-asset setup and opening balances

Fixed-asset configuration and migration require finance approval. The setup checklist below describes the documented preparation; it does not mean that every asset account or depreciation book is already configured in your environment.

## Prepare the setup

Provide the administrator with the approved:

- **FA Classes** and **FA Subclasses**, including each subclass's class and **Default FA Posting Group**.
- **FA Locations**.
- **FA Posting Groups** and their acquisition, depreciation, disposal and other required G/L accounts.
- **FA Journal Setup** for the relevant depreciation books and users.
- **Incentive Law** codes and descriptions, if required.

For acquisition VAT, check the general and VAT product posting groups on the asset's **acquisition G/L account**. Do not assume that entering groups on an item or on the fixed-asset card replaces that setup.

## Prepare migration data

Use the approved, separate templates for:

1. The fixed-asset register.
2. Each asset's depreciation-book lines.
3. Opening balances.

For opening balances, the documented template requires two lines per asset and depreciation book: acquisition cost and accumulated depreciation to the agreed cutover date. Have finance reconcile those balances before import and posting.

Confirm the required tax/local and IFRS books and their G/L integration. In the documented accounting-book approach, the tax/local book posts to G/L and the IFRS book is used in the fixed-asset subsystem; differences are entered as [IFRS adjustments](accounting-books.md).

## Assign an incentive law

Maintain the code and description in **Incentive Law**. On the fixed-asset card, the **Incentive Law** field becomes available after a **Depreciation Book Code** has been entered. Select the approved law where it applies.
