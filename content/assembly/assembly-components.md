---
title: "Prepare and use assembly components"
description: "Configure the main assembly BOM and customer-specific print components, then inspect an assemble-to-order sales requirement."
---
# Prepare and use assembly components

## Prepare the item relationships

1. Set up the printed finished item as an **Assembly BOM** containing the unprinted inventory item and applicable resources.
2. Maintain matching **Variant Code** values between the finished and unprinted items where color and size must be inherited.
3. In **Assembly Items Components**, define the applicable customer, item, and color relationships for extra print components.

Print components use flat item codes without variants. The **Assembly Item Component Card** displays the standard main BOM in a non-editable part.

For group mass creation, select **Customer Group** and leave **Customer No.** blank. For an individual relationship, select the customer.

Mass creation produces customer relationships; it is not a promise that later group membership changes automatically synchronize those relationships. Review them after customer-group changes.

## Create an assemble-to-order requirement

1. On the sales order, use a finished item with **Assembly Policy = Assemble to Order**.
2. Enter the variant and **Qty. to Assemble to Order**.
3. Open and inspect the linked assembly order.
4. Check the main BOM components, extra print components, inherited variant, and quantities.

After changing quantity, recheck component lines rather than adding duplicate print components manually.

For e-shop demand, the order may arrive against the unprinted item with print instructions in notes. Back-office users must select the correct finished-item code; do not assume the original e-shop line already contains the required assembly structure.
