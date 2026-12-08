---
title: "Review retail prices"
description: "Check how a retail sales price list is assigned to customers and how VAT-inclusive prices are configured."
---

# Review retail prices

Retail prices can be maintained on a sales price list assigned to the customer price group used for retail sales. A list can contain item prices and special prices with a validity period.

## Prerequisites

- An administrator has identified the customer price group used for retail sales.
- The relevant items and prices have been entered on the sales price list.
- The VAT business posting group used on the list is configured for the retail customers.

## Review a retail price list

1. Open **Sales Price Lists** and select the list used for retail customers.
2. Confirm that **Assign-to Type** is set to the customer price group and that **Assign-to No.** identifies the configured retail group.
3. Review the item lines and their unit prices. Check the list's starting and ending dates when a special price is intended to apply only for a defined period.
4. For prices that include VAT, confirm that **Price Includes VAT** is enabled and that **VAT Bus. Posting Gr. (Price)** matches the VAT business posting group configured for the retail customers.
5. On a retail order, verify the displayed price and total before posting.

## Troubleshooting

- **The listed price is not applied:** confirm the customer price-group assignment, item line, and validity dates with an administrator.
- **VAT is added to a price that should include it:** ask an administrator to check **Price Includes VAT** and that the price list's VAT business posting group matches the retail customer's setup.

Do not change tax or posting groups to correct a price without approval from your administrator.
