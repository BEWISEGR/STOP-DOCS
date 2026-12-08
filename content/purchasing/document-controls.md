---
title: "Review purchase document controls"
description: "Check purchase delivery locations, automatic release archives, posting descriptions, and supported posted-invoice corrections."
---
# Review purchase document controls

## Delivery location and document information

A new purchase order defaults **Ship-to** to **Location**. Select the appropriate **Location Code** under **Shipping & Payment** rather than assuming a fixed receiving location.

**Posting Description** is available on purchase orders, invoices, credit memos, and return orders. **Posting Date** is available on **Purch. Receipt Lines**, and **Payment Method Code** is available on the purchase invoice.

With the configured posting-document setup, changing **Posting Document Code** can change **Payment Method Code**. Recheck the payment method after changing the code.

For VAT-number lookup and branch-filtered posting codes, see [Document details](../b2b-sales/document-details.md).

## Release archives

Purchase orders automatically archive when their status changes from **Open** to **Released**, including individual, bulk, and automatic release. The archive reflects the Released status.

Check the archived version before relying on it as the record of an approval or release.

## Correct a vendor invoice reference

On **Posted Purchase Invoice**, use **Update Document** to change **Vendor Invoice No.** through the supported correction process.

Review the resulting document reference and corresponding external-document references in general ledger, vendor ledger, and value entries. This action is not a way to rewrite posted amounts or tax treatment.

## Review account and classification descriptions

Purchase order, invoice, credit memo, and return-order lines provide account and expense-classification codes with descriptions. Personalize the relevant columns or select a code to inspect its description.

Values depend on the line's posting groups. Existing lines may need posting-group revalidation after setup changes. If a code is cleared, its description should also clear; investigate stale or unexpected values before posting.
