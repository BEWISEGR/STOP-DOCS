---
title: "Review sales-order availability"
description: "Interpret inventory, expected supply, demand, substitutes, and remaining shipment quantities in the sales availability view."
---
# Review sales-order availability

Open **Sales Order Availability View** from a sales order to review inventory-item demand, variants, locations, and assembly components.

| Figure | Meaning |
| --- | --- |
| Requested Quantity | Demand on the sales line. |
| Available Inventory | On-hand inventory for the line's location and variant. |
| Scheduled Receipt | Expected purchasing or assembly supply. |
| Gross Requirement with Variant | Demand for the variant. |
| Projected Available Inventory | Available Inventory plus Scheduled Receipt, less Gross Requirement with Variant. |
| Remaining to Ship | Ordered quantity less shipped quantity. |
| Main Loc. Inventory | Inventory in locations marked **Main Location**. |
| Substitute Count | The number of identified alternatives. |

Select **Scheduled Receipt** to investigate its supporting supply. Red formatting draws attention to zero or negative availability figures.

Check the source documents when expected supply differs from your operational knowledge. An expected receipt is not physically available stock, and an alternative item is not automatically substituted onto the order.

To turn eligible demand into a linked purchasing request, use [Purchase requests](../purchasing/purchase-requests.md).
