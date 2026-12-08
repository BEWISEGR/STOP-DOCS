---
title: "Prepare B2G sales data"
description: "Maintain contracting authority, contract references, CPV mapping, and Peppol units for the configured Greek localization."
---
# Prepare B2G sales data

This guide covers document-data preparation for the configured Greek localization. Your accounting and e-invoicing provider must confirm the required fields and transmission setup.

1. On **Customer Card**, maintain **Contracting Authority Code** and **Contracting Authority Name**.
2. Select the customer on the **Sales Order** and inspect the populated authority fields in **Invoice Details**.
3. Enter **Contract Type Code (ADA)** and **Contract Reference Code (ADAM)** as required for the transaction.
4. In **mydata Peppol Unit of Measures**, maintain the required **Measurement Unit Code EN** mapping in **EU Code**.
5. In **CPV Customer Items**, associate the customer and item with the applicable **CPV Code**.
6. Enter the item on the order and inspect **CPV Code** and **Peppol UoM Code** before posting.

Posting the invoice transfers the B2G information to **Posted Sales Invoice**. Review that information through the approved accounting process.

Completing these fields does not establish that an invoice has been transmitted or accepted. Do not infer provider validation, legal compliance, or a successful Peppol delivery from a posted Business Central document alone.
