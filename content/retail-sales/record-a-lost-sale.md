---
title: "Record a lost sale"
description: "Record an item that a customer decided not to buy and review the resulting lost-sale entry."
---

# Record a lost sale

Use **Create Lost Sale** on a Quick Sales Order line to record an item the customer did not purchase.

## Prerequisites

- The lost-sale reason codes are configured.
- You have a Quick Sales Order open.

## Record the item

1. Add the item and quantity to a Quick Sales Order line.
2. Select the line and choose **Create Lost Sale**.
3. In **Counter Sales Lost Sale Entry**, select a reason code. Add a comment if useful, then confirm.
4. Repeat for each line you need to record; the action processes one line at a time.

The item is removed from the order and recorded in **Counter Sales Lost Sales**. The order remains open. If you will not add more items to it, delete the now-empty order so it does not remain in pending orders.

## Troubleshooting

- **The expected reason is not available:** ask an administrator to review the lost-sale reason-code setup.
- **An empty order remains pending:** reopen it and delete it if it is no longer needed.
