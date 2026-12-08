---
title: "Configure automatic store replenishment"
description: "Prepare the To-Store bin relationship and understand the transfer and posting triggered by positive reclassification into that bin."
---
# Configure automatic store replenishment

This automation moves stock from a warehouse to a linked non-WMS retail store. Have an authorized administrator review the configuration and test the complete posting flow before operational use.

## Required setup

1. In **Sales & Receivables Setup**, configure **To-Store Transfer Nos.**
2. On the warehouse location, enable **Bin Mandatory**.
3. Mark the intended bin as **To-Store Bin**.
4. Set **Linked Retail Store** to the receiving non-WMS store.
5. Ensure only one bin per source location is marked To-Store Bin.

## Posting effect

Posting positive **Item Reclassification Journal** lines into that bin triggers creation or addition to a transfer order by source and destination. The configured process then releases the order, creates and posts the warehouse shipment, and posts the transfer receipt.

::: warning
A manually posted journal can trigger the same automation. This is not just a planning suggestion: it can post transfer and warehouse documents. Review the location, bin, item, variant, and quantity before posting.
:::

Check the resulting transfer and posted documents against the physical movement. Do not assume a scanner screen alone proves every downstream posting succeeded.

If setup validation fails, check Bin Mandatory, duplicate To-Store bins, the linked store, and the number series. Use the approved scanner instructions; this guide does not prescribe scanner-specific screens.
