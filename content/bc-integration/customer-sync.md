---
title: "Synchronize a Customer"
description: "Use the customer card action to send or update a customer record in the relationship system."
---

# Synchronize a Customer

The Customer card provides an explicit synchronization action for creating or updating the matching account in the customer relationship system.

## Prerequisites

- Open the Customer card.
- The customer record contains the required name and account number.
- The integration setup contains the authorized synchronization configuration.
- You have permission to use the synchronization action.

## Procedure

1. Open the Customer card.
2. Open the Synchronization area.
3. Select Update Customer in CRM.
4. Review the confirmation or result message.
5. If the operation reports success, verify the resulting account in the customer relationship system.

The operation creates the account when no matching record exists and updates it when a matching account is found. A successful response should identify whether the account was created or updated.

The scheduled relationship-system synchronization can continue separately. Use the immediate customer action when the account must be refreshed before the scheduled run.

## Troubleshooting

If synchronization fails, do not retry with copied credentials or technical addresses. Confirm that the integration setup is available and that the customer has the required account information. If the failure concerns authorization or the integration service, contact the integration support team.
