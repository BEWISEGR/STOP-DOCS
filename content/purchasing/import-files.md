---
title: "Maintain purchase import files"
description: "Close or reopen import files and check import-file references and configured purchase-document requirements."
---
# Maintain purchase import files

## Close or reopen a file

1. Open **Import File Setup**.
2. Select the relevant file or files.
3. Choose **Edit Import File Status**.
4. Choose **Close** or **Reopen**.
5. Check **Close**: true means closed; false means open.

## Review document references

Use **Import File ID** to associate the applicable purchasing transaction with its import file. The reference is also available on **Value Entries**.

Where **Invoice Type Mapping RCmyData** requires an import file for the selected **Posting Document Code** and **Gen. Business Posting Group**, a purchase order without **Import File ID** can be blocked during posting preview.

If preview is blocked, check the selected document code, posting group, and import-file reference with accounting. Do not remove the requirement simply to proceed.

Import-file references do not establish that receipt discrepancies, customs charges, or every posting path have been reviewed. Follow the approved accounting treatment for the actual transaction.
