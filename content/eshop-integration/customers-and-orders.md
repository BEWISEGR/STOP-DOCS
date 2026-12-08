---
title: "Work with E-shop Customers and Orders"
description: "Understand customer validation and manual order updates."
---

# Work with E-shop Customers and Orders

E-shop customer and sales-document creation is usually automatic. Users mainly review exceptions and perform explicit refresh actions when needed.

## Customer registration

The E-shop may create a registered customer or use a fast-checkout customer. When an invoice is requested, the customer must provide the required tax information and may be blocked until that information is verified.

## Procedure

1. Open the Customer card if it was created from the E-shop.
2. Verify the tax and contact information.
3. If invoicing was requested and the customer is blocked, complete the organization’s tax verification process.
4. Remove the block only after approval.
5. Use the customer update action to refresh the E-shop information.

Do not remove a block solely to complete a test; follow your organization’s approval process.

## Sales orders

Each E-shop order carries a shop identifier. The identifier also needs to remain traceable on posted documents. Billing and delivery details can differ for fast-checkout and registered-customer orders.

Use the update-order action when the shop must refresh the status or document information. A completely cancelled order can be marked as cancelled and retained for shop synchronization.

For a full cancellation, the supported workaround is to mark the order as completely cancelled from the E-shop, archive it, and then remove it according to the organization's process. For changes to only one quantity or a line, add comments explaining the change, archive the order, and then use the update action after the quantities or lines are adjusted.

## Troubleshooting

If a customer is blocked, verify that the tax information has been approved. If an order or quote is missing updated shop information, open the sales document and use its update action. Partial quantity changes and cancellations require review against posted shipments and invoices.
