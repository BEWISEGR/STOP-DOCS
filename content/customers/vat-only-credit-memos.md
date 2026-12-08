---
title: "VAT-only sales credit memos"
description: "Create and post a sales credit memo that credits VAT without posting a net amount."
---
# VAT-only sales credit memos

Use this procedure for a VAT-only sales credit memo when finance has configured the required posting setup. It describes manual entry in Business Central; it does not create or track an automated VAT-exemption task.

## Prerequisites

- You know the customer and original invoice to which the credit applies.
- Finance has configured the VAT-only account, posting groups, and document code for your company.
- You have permission to create and post sales credit memos.

If any posting value is unclear, confirm it with finance before entering or posting the memo.

## Create the credit memo

1. Open **Sales Credit Memos** and create a new credit memo.
2. Select the customer, set the **Posting Date**, and choose the document code configured for VAT-only credit memos.
3. Set **Applies-to Doc. Type** to **Invoice**. In **Applies-to Doc. No.**, select the invoice being credited.
4. Add a line using the VAT-only general ledger account configured by finance.
5. Set **Quantity** to `1` and enter the VAT amount to credit in **Unit Price Excl. VAT**.
6. Before posting, confirm that **Total VAT** shows the amount to credit and **Total Excl. VAT** is zero.
7. Post the credit memo according to your normal approval process.

## Outcomes

The posted memo credits the VAT amount without posting a net amount. The related VAT entry records the VAT amount with a zero base.

## Troubleshooting

- If the original invoice is not available in **Applies-to Doc. No.**, confirm that you selected the correct customer and ask finance to check whether the invoice is eligible for application.
- If **Total Excl. VAT** is not zero, do not post the memo. Ask finance to verify the account and VAT posting setup.
- If the required posting code or account is not available, ask finance or your system administrator to confirm the configuration.
