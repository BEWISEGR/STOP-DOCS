---
title: "Request and Track Shipping Vouchers"
description: "Use the shipping-agent actions for voucher creation, status, cancellation, and PDF requests."
---

# Request and Track Shipping Vouchers

The shipping-agent workflow provides actions for requesting vouchers, tracking them, closing a period, cancelling vouchers, and retrieving a PDF.

## Prerequisites

- The shipping-agent integration is installed and configured.
- The Sales Order has quantities ready to ship.
- The organization has authorized use of the shipping agent.

## Request vouchers

1. Open the Sales Order.
2. On the Actions area, select Request Vouchers.
3. Confirm the request when prompted.
4. Review the main tracking number on the Sales Order.
5. Check that each package or child shipment displays the applicable voucher information.

Vouchers are requested only for lines with quantity ready to ship.

## Track and manage vouchers

Open the shipping-agent voucher list. Available actions include:

- Close Day for a selected date.
- Cancel selected vouchers.
- Track and trace active vouchers.
- Request the PDF for a selected voucher.

Review confirmation prompts before cancelling or closing vouchers.

## Troubleshooting

If no voucher is created, verify quantities ready to ship and the shipping-agent configuration for the order location. If tracking data is missing, use Track and Trace. If a PDF cannot be requested, confirm that the voucher is valid and not cancelled.
