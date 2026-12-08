---
title: "Process a retail sale"
description: "Create a Counter Sales order for an anonymous or named retail customer, take payment, and verify the posted transaction."
---

# Process a retail sale

Use Counter Sales to enter an in-store retail order, record its payment, and check the resulting posted transaction.

## Prerequisites

- Your cashier user and cash register are configured for the store.
- The order has the correct default customer, location, and posting document code.
- The items and payment methods you need are available in the system.

If any default is missing or incorrect, see [Prepare Counter Sales for a store](counter-sales-setup.md) or ask your administrator before posting.

## Create the order

1. For a sale to the configured anonymous retail customer, open **Quick Sales Order**. Check the customer and store defaults before continuing.
2. For a named customer, open **Take Order Wizard** and search for an existing contact. Select the matching contact to continue.
3. If the customer or contact is new, choose **New Contact** and select the option that matches the situation: create a contact under the cash customer, create a customer account, or add a person contact to an existing customer. Use the retail customer template provided by your administrator when creating a customer account.
4. Add items to the Counter Sales order lines. Enter them manually or use **Quick Scan** to scan an item's barcode.
5. Review the item and quantity on each line. If a scan needs correction, use **Clear Last Scan Details** or adjust the quantity with **Increase/Decrease** or **Edit**, as appropriate.

## Take payment and post

1. Choose **Post** to open Counter Sales payment processing.
2. Select an available payment method.
3. For a cash payment, enter the amount received in **Amount**, then choose **Calculate Cash Change** to calculate change due.
4. Review the payment and order details, then complete posting.

## Verify the result

Open **Posted Counter Sales Order** and confirm that the order is marked **Invoiced**. Use **Show Posted Sales Lines** and **Show Payments** to review the transaction. The **Invoice Document No.** identifies the posted sales invoice.

## Troubleshooting

- **A barcode does not add the expected item:** stop and verify the item before posting; enter the item manually if needed.
- **The customer or a payment method is missing:** ask an administrator to review the configured customer, register, and payment options.
- **The order does not show as invoiced after posting:** do not post the same order again. Check the posted-order and payment pages, then ask an administrator to investigate the posting result.
