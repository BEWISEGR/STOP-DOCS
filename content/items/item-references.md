---
title: "IMPA codes and item references"
description: "Maintain IMPA codes on items and variants and use them to select items in sales orders."
---

# IMPA codes and item references

An IMPA code is an item classification code that can be assigned to an item and to its variants. The code can also be used from a sales order to find and select matching items.

## Assign an IMPA code

1. Open the item card.
2. Enter or select an IMPA code in the item field.
3. When asked whether to update variants, choose **Yes** only if variants that have no IMPA code should inherit the item's code.
4. Open the item variants page if you need to maintain different codes for individual variants.

When an IMPA code is changed on an item, only variants that have no code are eligible to be updated when you confirm the update prompt.

## Select items by IMPA code

1. Open a sales order.
2. On the Prepare tab, choose **Select by IMPA Code**.
3. Select one IMPA code.
4. Review the item and variant inventory shown.
5. Select the entries you want.
6. Choose **Create Document Lines**.

The action creates lines only for the selected item and variant combinations. Repeat the process for another IMPA code if needed.

## Prerequisites

- IMPA codes exist in the IMPA Codes page.
- The item or variant uses the correct IMPA code.
- The sales order is open for editing.

## Troubleshooting

- The selection page accepts one IMPA code per filter.
- If a combination already exists in the document, do not expect a second duplicate line for the same item and variant.
