---
title: "Prepare Counter Sales for a store"
description: "Review the administrator-managed Counter Sales settings that must be in place before retail orders are processed."
---

# Prepare Counter Sales for a store

An administrator configures the Counter Sales defaults used by store users. Confirm the settings for the specific store and cashier before processing live orders; the values are company-specific and are not listed here.

## Prerequisites

- A Business Central user with access to Counter Sales.
- The store's assigned location and responsibility center.
- A configured cash register and the payment methods that the store accepts.
- A retail customer price group and price list, if retail prices are maintained in Business Central.

## Review the setup

1. In **Counter Sales Setup**, review the default cash customer, cash payment terms, order number settings, and payment-posting configuration.
2. In **Counter Sales User Setup**, check that each cashier is assigned the appropriate default location, quick-sales customer, cash register, and default order behavior.
3. Review the user's **User Posting Document Codes**. Posting document codes can be configured for order and return-order document types. Confirm that the default used for the cashier is correct before they post.
4. In **Counter Sales Cash Registers**, confirm the register assigned to each cashier. Review its payment-method setup and register details with the administrator responsible for payments.
5. If the cash-counting lines are used at close, maintain the register's **Cash Register Units** so the denominations available to count are correct.
6. Confirm that the retail price list and tax settings are configured as described in [Review retail prices](retail-prices.md).

## Verify before processing

Sign in as the intended cashier and check the defaults on a new order before posting it. If the customer, location, posting document code, or register is missing or incorrect, stop and ask an administrator to correct the setup rather than overriding an unfamiliar value.

## Troubleshooting

- **A default is missing or changes unexpectedly:** ask an administrator to review the cashier's user setup and posting document-code assignment.
- **The expected register or payment method is unavailable:** ask the administrator responsible for Counter Sales setup to check the register and payment configuration.
- **Retail prices do not appear as expected:** review the price-list assignment and VAT settings in [Review retail prices](retail-prices.md).
