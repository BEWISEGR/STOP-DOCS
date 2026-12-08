---
title: "Review assembly quantities and costs"
description: "Check proposed component quantities and resource costs and use the documented purchase-cost then assembly-cost calculation sequence."
---
# Review assembly quantities and costs

Before posting an assembly order, inspect the proposed **Quantity per** and unit costs from the BOM and component setup.

Resource and non-inventory-item unit costs and Quantity per can be changed on the assembly order when authorized. **Quantity** and **Quantity to Consume** respond to Quantity per.

Resource and non-inventory costs are captured at posting; later purchase-cost calculation does not recalculate those costs.

## Cost calculation sequence

Where your approved costing process uses these extension actions:

1. Run **Calculate Purchase Cost** for purchased-component consumption.
2. Then run **Calculate Assembly Cost** for assembly output.
3. Reconcile the resulting entries through your accounting controls.

The documented scenario does not maintain a separate standard BOM version for every variant. Review and adapt the assembly-order quantities when the actual work differs.

Do not assume this sequence resolves every historical valuation issue across locations and variants. Refer unexplained valuation differences to the inventory and accounting owners before relying on the result.
