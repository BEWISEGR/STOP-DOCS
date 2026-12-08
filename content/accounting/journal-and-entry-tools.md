---
title: "Journal and entry-review tools"
description: "Import approved general-journal templates, use reason codes and inspect the extra accounting reference fields."
---
# Journal and entry-review tools

## Import prepared journal entries

The documented configuration-package workflow imports unposted general journal lines from an approved Excel template.

1. Obtain the current general-journal import template and the approved **Configuration Package** from your administrator.
2. Complete the lines with the correct **Journal Batch Name**. Do not reuse a payroll or other example batch without checking the destination.
3. Import and validate the package using your organization's authorized import process.
4. Open the destination journal batch and review the imported lines.
5. Use **Renumber Document Numbers** where the imported entries have no **Document No.**.
6. Resolve validation errors and review the amounts, balancing accounts and dimensions before posting.

An import is not a posting. Check that the destination batch contains the intended entries before running any posting operation.

For recurring accounting work, **Standard Journals** and **Recurring General Journals** are also documented alternatives. Use the method approved for the particular entry.

## Batches and reason codes

Use the batch assigned to your work. Separate batches support users entering the same journal type concurrently.

**Reason Codes** provide reusable posting explanations and remain available on **General Ledger Entries** for identification and filtering.

Cash receipt and payment batches can propose a **Balancing Account**. A configured **Payment Method** can also settle an invoice automatically against its assigned G/L or bank account. Confirm that setup before entering an additional receipt or payment, to avoid recording the settlement twice.

## Extra fields for investigation

The accounting improvements expose additional references and amounts on relevant pages:

| Page or area | Useful information |
| --- | --- |
| Posted sales invoices and shipments | **Your Reference**, **Order No.** |
| Posted purchase invoices and receipts | **Order No.** |
| Purchase-line pages | **Vendor Order No.**, **Vendor Shipment No.** |
| Sales shipment lines | **Order No.**, **Order Line No.** |
| Return receipt lines | **Return Order No.**, **Return Order Line No.** |
| Value Entries | **Purchase Amount (Actual)**, **Purchase Amount (Expected)** |
| General, cash receipt and payment journals | **Total Credit Amount**, **Total Debit Amount** |
| Bank Account Ledger Entries | **Bank Account Name**, balancing account information |
| Purchase invoice lines | Purchase/VAT accounts and expense-classification information from configured posting mappings |

Use the references to trace a transaction; their visibility does not change the underlying posting. If an expected field is absent, check personalization, permissions and the installed version with the administrator.
