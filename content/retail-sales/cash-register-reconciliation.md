---
title: "Reconcile a cash register"
description: "Count a Counter Sales register, balance its reconciliation, and carry the closing float into the next workday."
---

# Reconcile a cash register

Use **Cash Register Reconciliations** to compare the register's system balance with the physical count. The closing balance becomes the starting balance for the next reconciliation.

## Prerequisites

- You are assigned to the cash register being closed.
- The register and its cash-counting units are configured.
- You know the store's approved cash-counting and fixed-float process.

## Count and post the register

1. Open **Cash Register Reconciliations**, choose **New**, and select the register.
2. Review the reconciliation period, **Starting Balance**, and **Cash Payments**. The **Ending Balance** is the system's expected cash total.
3. Count the drawer and enter the physical count for each denomination in **Ending Quantity**.
4. Compare the **Difference** with the count. It must be zero before posting. Recheck the count and entries if it is not.
5. If an authorized adjustment is needed, follow your store's finance procedure. For a transfer between registers, record a negative adjustment on the register that gave the cash and a positive adjustment on the register that received it. Add a matching note to both reconciliations.
6. Post the reconciliation and review it in **Counter Sales Posted Cash Register Reconciliations**.

## Prepare a fixed float for the next day

If your store uses a standard opening mix of coins and notes, follow its approved fixed-float routine:

1. At the end of the shift, enter the physical count in **Ending Quantity** and post the reconciliation.
2. At the next opening, create a reconciliation for the same register. Copy the values shown in the new worksheet's **Starting Quantity** column into **Ending Quantity**.
3. For each denomination, calculate **Deposit Quantity** as the entered quantity minus the approved fixed-float quantity. The system calculates **Closing Quantity** from the quantities entered.
4. Check that the calculated closing float matches the approved opening mix, then post.

Do not use a fixed-float value supplied by someone else; confirm the correct mix with your supervisor.

## Troubleshooting

- **The difference is not zero:** recount the drawer and verify the register and denomination entries. Do not post an unresolved difference.
- **A transfer or shortfall requires an adjustment:** follow the approved finance process; this guide does not specify balancing accounts or authorize adjustments.
- **The next opening float is incorrect:** check the quantities and fixed-float values before posting, then ask your supervisor or administrator if they do not balance.
- **A register is missing:** ask an administrator to review your cashier assignment and register setup.
