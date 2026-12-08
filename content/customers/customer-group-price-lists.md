---
title: "Customer-group price lists"
description: "Assign customers to groups and upload group price-list changes that synchronize to member customers."
---
# Customer-group price lists

Customer-group pricing uses the **CUSTOMER GROUP** dimension and a matching group price list. Each customer also has a personal price list. Group price changes are uploaded to the group list and propagated to customers assigned to that group.

## Prerequisites

- The **CUSTOMER GROUP** dimension and its values must be maintained.
- A customer-group price list must exist for the group.
- **Price List Nos.** must be configured in **Sales & Receivables Setup** for automatic creation of personal price lists.
- For an existing customer, the correct CUSTOMER GROUP value must be assigned as a default dimension.

Ask an administrator to confirm setup if a group list or dimension value is missing.

## Assign or change a customer's group

1. Open the **Customer Card**.
2. Assign or change the customer's **CUSTOMER GROUP** dimension value.
3. Save the customer record.

The system copies the group's currently active lines to the customer's personal price list and retains the source lines' dates. When the customer changes groups, the previous group-sourced lines are closed and active lines from the new group are copied. Removing the group value closes group-sourced lines; the personal price list remains.

## Upload group price changes

1. Open **Sales Price List** and select the customer-group price list.
2. Choose **Upload from Excel**.
3. Select an `.xlsx` workbook containing these columns in order:

   | Column | Value |
   | --- | --- |
   | A | Item No. |
   | B | Unit Price |
   | C | Starting Date |
   | D | Ending Date |

   Row 1 is the header; enter data from row 2. Use an existing item number, a positive unit price, and a valid starting date. Ending Date may be blank when the line has no end date.

4. Complete the upload and review the confirmation message.

Group price lists are read-only for manual line editing. The upload validates the file before processing it; a missing or invalid item number or a non-positive unit price prevents the upload.

## Outcomes

Uploaded group lines update the group master list and propagate to the personal price lists of customers assigned to that group. The list details identify whether a price list is a group or personal list.

## Troubleshooting

- If **Upload from Excel** is unavailable, confirm that you opened a customer-group list rather than a personal list.
- If the upload reports a row error, check the item number and ensure the unit price is greater than zero.
- If a customer does not receive group lines, ask an administrator to verify the customer's group assignment and the matching group price list.
