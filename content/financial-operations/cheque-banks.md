---
title: "Set up banks used on cheques"
description: "Mark cheque-bank records, select an issuing bank and understand how cheque banks appear in journal lookups."
---
# Set up banks used on cheques

Issuing banks used on cheques are maintained in **Bank Accounts**, alongside the company's financial bank-account records. The **Cheque Bank Account** flag distinguishes the cheque-bank records.

## Maintain a cheque bank

1. Open **Bank Accounts** and create or select the issuing-bank record.
2. Use a unique **No.** and enter the bank's **Name**.
3. Enter **Bank Branch No.** if the issuing branch must be tracked. Use separate records for the required bank/branch combinations.
4. Turn on **Cheque Bank Account** for a record used as a cheque's issuing bank.

For an administrator-managed import, the documented minimum columns are **No.**, **Name** and, where required, **Bank Branch No.**. Use the approved import template rather than publishing or reusing real banking data.

## Select the bank on a cheque

On the cheque, open the lookup in **Bank and Branch Code**. This lookup shows records marked **Cheque Bank Account**.

If the expected issuing bank is missing, check its flag and branch information with the administrator.

## Understand journal lookups

The bank-account list and the bank-account lookups in **General Journals**, **Cash Receipt Journals** and **Payment Journals** display the cheque-bank flag and sort cheque-bank records last.

This is not a rule that cheque banks disappear from journal lookups. Select the company's actual financial account when entering a financial bank transaction; do not mistake an issuing-bank reference for the company's bank balance account.

The current distinction uses **Cheque Bank Account**. Do not clear posting groups to reproduce an older filtering approach.
