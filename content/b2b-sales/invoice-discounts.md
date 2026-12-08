---
title: "Control invoice discount percentages"
description: "Edit document invoice discounts and understand when automatic customer discount calculation can replace them."
---
# Control invoice discount percentages

**Invoice Discount %** can be edited on sales documents, including return orders. The final discount also depends on **Sales & Receivables Setup** and the customer's discount configuration.

When **Calc. Inv. Discount** is enabled and a customer invoice discount exists, posting recalculates that discount. It can replace a percentage entered manually on the document.

Before using a document-specific percentage:

1. Check whether a customer invoice discount is configured.
2. Agree the required calculation approach with the person responsible for sales and accounting setup.
3. Review the calculated discount and totals before posting.

The supported setup alternatives are to avoid a customer invoice discount for that case, or disable automatic calculation. With automatic calculation disabled, use **Calculate Invoice Discount** when you want the customer's discount calculated.

::: warning
Changing automatic discount setup affects more than the current order. Do not change it merely to force one document through, and do not assume a warning will prevent an unexpected recalculation.
:::
