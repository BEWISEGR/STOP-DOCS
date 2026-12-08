---
title: "Customer and item relationships"
description: "Create item-to-customer links, filter related items, and link customer groups to items."
---

# Customer and item relationships

Use the customer-item relationship pages to associate an item with one or more customers or customer groups. The relationship can be used to filter customer-specific assembly components.

## Link one or more records

1. Open **Items by Customer**.
2. Choose **Batch Create by Item**.
3. Select one item.
4. Select one or more customers.
5. Choose **OK**.

The system checks for duplicate relationships before creating records.

## View linked records

To view links from a customer:

1. Open the customer card.
2. Choose **Related Items**.

To view links from an item:

1. Open the item card.
2. Choose **Related Customers**.

## Select customer items in assembly components

1. Open the assembly item components card.
2. In the component lines, choose **View and select Customer's Items**.
3. Select one or more items associated with the customer.
4. Add the selected items to the component lines.

## Link a customer group

1. Open the item card.
2. Assign the **CUSTOMER GROUP** dimension.
3. Select the appropriate dimension value.

The item can then be filtered by the customer group value in supported pages.

## Troubleshooting

- Batch creation requires one item and at least one customer.
- If no matching item appears, verify the item-to-customer or customer-group relationship.
- The customer-group name is maintained in dimension values; do not create a separate category unless the process requires one.
