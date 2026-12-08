---
title: "Dimensions and Posting Setup"
description: "Overview of dimensions, mandatory accounting dimensions, number-series setup, and journal batches."
---

# Dimensions and Posting Setup

Use dimensions consistently across master data, documents, and accounting entries.

## Prepare dimensions

The reviewed setup covers dimensions for branches, sales channels, customer categories, product categories, cost centers, and expense types. Final values are not guaranteed until an approved setup file is imported.

Before confirming setup:

1. Use approved, non-overlapping dimension values.
2. Add a clearly defined not-applicable value if required.
3. Decide which accounting accounts require dimensions.
4. Use the approved setup template rather than ad hoc values.
5. Reconcile dimension values after import.

## Number series and posting document codes

Set up number series and posting document codes for sales, purchases, general journals, cash receipts, and payments. Assign the resulting series to the appropriate journals and document types.

When a document code is associated with dimensions, verify the document header and related lines before posting.

The reviewed email guidance also describes general journal import options:

- Standard journals
- Recurring general journals
- A configuration package for importing journal lines from Excel

If Excel import is used, enter the journal batch name in the template and use the renumber-document-numbers action before the batch is posted. Mandatory accounting dimensions can be prepared with a default-dimension import template.

## Company bank accounts and payment methods

Company bank accounts can include approved current accounts and other financial accounts. Company bank accounts can be shown on sales documents.

Issuing cheque banks are handled separately as cheque-bank references: mark the bank account as a Cheque Bank Account, and use the cheque-bank and branch-code lookup fields when configuring cheque setup. Marked cheque banks are included in journal lookups and sorted last, rather than hidden.

See [Cheque banks](../financial-operations/cheque-banks.md) for the supported setup and lookup behavior.

In a payment method, you can assign a general ledger account or a bank account. When the method is used on a document, the related account can be used for automatic settlement of the invoice. For journal batches, a balancing account can be predefined for cash-receipt and payment journals.

## Dimensions on number-series documents

The implementation notes describe a setup action from number-series configuration that lets you associate dimensions and default values. When such a number series is selected on a document, the document header should receive the associated dimensions.

Use number-series dimensions only where your administrator has confirmed the supported document types and configuration. This section does not provide a release procedure for other transaction types.
