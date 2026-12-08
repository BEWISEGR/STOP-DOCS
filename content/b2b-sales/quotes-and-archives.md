---
title: "Quotes, blanket orders, and archives"
description: "Create a blanket sales order from a quote and understand linked-document deletion and custom-field restoration."
---
# Quotes, blanket orders, and archives

## Create a blanket sales order

1. Open the **Sales Quote**.
2. Choose **Create Contract**.
3. Review the created **Blanket Sales Order** before using it.

The quote records **Created Contract No.** and **Contract Created Date**. The blanket order records **Created from Quote**.

Deleting either linked document prompts for confirmation. If you proceed, the related fields on the remaining document are cleared. Review the relationship before confirming deletion.

## Archive and restore

Custom document data is retained through the supported **Archive Document** process. When standard Business Central rules permit **Restore**, the custom data is restored with the document.

The extension does not remove standard restore restrictions. If Restore is unavailable, check the document's eligibility rather than assuming an archive can always replace a live document.

For purchase-order release archives, see [Purchase document controls](../purchasing/document-controls.md).
