---
title: "Create and approve purchase requests"
description: "Create vendor-grouped requests from sales demand, approve lines, convert them to purchase orders, and recreate linked requests."
---
# Create and approve purchase requests

The custom purchase-request process uses **Purchase Quotes** to review and approve purchasing demand originating from sales orders.

## Before you start

- Configure the purchase-request number series in **Purchase & Payables Setup**, on **Number Series**.
- Assign the appropriate vendor on each item card.
- Use eligible non-assembly sales lines with nonzero quantity and no existing linked purchase request.

## Create requests from a sales order

1. Open the sales order's **Item Availability** view.
2. Select **Include on Purchase Request** for the required eligible lines.
3. Choose **Create Purchase Request**.
4. Review the created purchase quotes.

Selected lines are grouped into separate requests by vendor. Items without a vendor are skipped with a message; correct the item setup before trying those items again.

## Approve and convert

1. On each request line, set **Purchase Request Status** to **Initial**, **Approved**, or **Rejected**.
2. Open the **Purchase Quotes** list.
3. Select the request or requests for the same vendor.
4. Choose **Convert to Purchase Order**.
5. Review the resulting order and remaining request lines.

At least one line must be Approved. Approved lines become purchase-order lines; Rejected lines are archived; Initial lines remain on the quote. Use the list action rather than relying on conversion from inside the quote. Standard **Make Order** is disabled for these purchase requests.

Conversion creates reservation entries linking purchase supply to the originating sales lines. Those entries record allocation; they do not guarantee supplier availability or delivery dates.

## Follow the relationship

On the sales line, choose **Line > Related Information > Show Related Purchase Request/Order**.

Purchase-line **Source Document No.**, **Source Document Line No.**, and source-customer information preserve traceability. Review these fields when checking whether a request belongs to the intended demand.

Deletion of a sales line with an open linked request or order is restricted. Resolve the linked purchasing work through the approved correction process first.

## Recreate a request

- From selected purchase-order lines, choose **Functions > Re-Create Purchase Request**.
- Alternatively, select lines in the latest **Purchase Quote Archive** and choose **Re-Create Purchase Request**.

The lines return to a request for the same vendor and originating sales line, or a new request is created. Inspect the recreated request and its relationship before approving it again.
