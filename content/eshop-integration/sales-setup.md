---
title: "Configure E-shop Sales Settings"
description: "Set the default sales values used by the E-shop integration."
---

# Configure E-shop Sales Settings

Use the E-shop section of Sales & Receivables Setup to define default values for online sales.

## Prerequisites

- You have permission to maintain sales setup.
- Your organization has defined the number series for standard, quote, and fast-checkout E-shop sales documents.
- Any required customer posting groups and default location are approved.

## Procedure

1. Open Sales & Receivables Setup.
2. Open the Electronic Shop section.
3. Select the default E-shop price list.
4. Select the E-shop special-price list for time-limited offers.
5. Choose the numbering series used for E-shop quotes and orders.
6. Choose the numbering series used for fast-checkout orders.
7. Select the default customer, general-business, and VAT posting groups for customers created through the E-shop.
8. Select the default location and salesperson when required.

The payment method on an order is determined by the customer selection. The setup value is a default and should not be assumed to override the order information.

## Outcome

New E-shop sales documents receive the configured numbering and default information.

## Troubleshooting

If a document receives an unexpected number or customer defaults, review the setup values for that environment and confirm that the document belongs to a registered-customer or fast-checkout flow.
