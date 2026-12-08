---
title: "Separate accounting books and IFRS adjustments"
description: "Set default dimensions on journal batches and use the journal-batch filter to distinguish IFRS adjustments from other accounting entries."
---
# Separate accounting books and IFRS adjustments

Accounting books are distinguished using dedicated general journal batches and dimensions. IFRS adjustments are posted from the batch designated for that purpose; the batch name is retained on the general ledger entries.

## Set up the batch dimensions

1. Open **General Journal Batches** and select the appropriate batch.
2. Choose **Setup Dimensions**.
3. Enter the **Dimension Code** and **Dimension Value Code** approved for the accounting book.
4. Create journal lines in that batch and check the proposed dimensions before posting.

Batch dimensions are proposed onto new journal lines. Do not assume that assigning them later changes already posted entries.

## Filter the accounting results

Use your actual IFRS-adjustment batch name in **Gen. Journal Batch Filter**:

| What you need | Batch filter |
| --- | --- |
| IFRS adjustments only | The designated adjustment batch name |
| Tax or local accounting entries without those adjustments | `<>` followed by that batch name |
| The combined IFRS accounting result | Leave the batch filter empty |

An unfiltered result contains the underlying accounting entries and the adjustments. It is not the same as showing only the adjustment batch.

The documented Greek-localization filter is available in:

- **Chart of Accounts**, under **Filter Totals**, for **Balance at Date GR**, **Debit Amount GR** and **Credit Amount GR**.
- **Trial Balance GR**.
- **G/L Account Ledger**.

Use the accounting-book dimension in **Financial Reports** where the journal-batch filter is not available.

## Check unexpected balances

Check the posting date filter, batch filter and dimension filters together. Confirm that the entries were posted through the intended batch. If the batch lookup does not offer the expected general journal batches, ask the administrator to verify the installed localization version rather than selecting a different book.

Fixed assets can have separate tax/local and IFRS depreciation books. The documented approach posts the differences to the designated IFRS-adjustment journal; it does not imply that both depreciation books post directly to the general ledger. See [Fixed assets](fixed-assets.md).
