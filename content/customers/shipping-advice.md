---
title: "Customer shipping advice"
description: "Choose whether sales orders for a customer allow partial shipments or require complete shipments."
---
# Customer shipping advice

Use the standard **Shipping Advice** field on the Customer Card to specify whether the customer accepts partial shipments or requires complete shipments.

## Prerequisites

The customer record must exist, and you must have permission to edit it.

## Set the shipping rule

1. Open **Customers** and select the customer.
2. Open the **Customer Card**.
3. Set **Shipping Advice** to **Partial** to allow partial shipments, or **Complete** to require complete shipments.
4. Save the customer record.

## Outcome

**Partial** is the default and permits partial shipments. With **Complete**, the **Qty. to Ship** field is blocked on sales orders for that customer, preventing a partial shipment.

This rule is not a separate notification or fact box.

## Troubleshooting

If **Qty. to Ship** is unavailable, check the Shipping Advice on the customer and the sales order. If you cannot change the customer field, ask an administrator to check your permissions.
