---
title: "Prepare sales order confirmations"
description: "Check language, translated number-series text, references, and delivery-expense lines before issuing an order confirmation."
---
# Prepare sales order confirmations

Before issuing an order confirmation, check the customer language, document references, line classification, and totals.

- The customer's **Language Code** controls the language selection.
- Maintain the number series' **Printing Description** and its language translations. In the documented English/Greek setup, English uses the main description and Greek uses the **EL** translation.
- **Reference Number** on the confirmation comes from **External Document No.**
- **Related Documents** comes from **Quote No.**
- Delivery-expense classification depends on the corresponding item-category flag.

Preview the output and check the title, address text, VAT, totals, weight, and volume. Service and non-inventory lines do not have an inventory-availability indicator.

If delivery expenses are entered as a service-item line, that line must be shipped before it can be included through the shipment-based invoicing route.

Preparing or printing a confirmation is not proof that it was emailed. Use your approved sending process and verify delivery separately; do not assume automatic sending or retained email history.
