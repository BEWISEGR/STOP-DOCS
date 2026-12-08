---
title: "Maintain sales document details"
description: "Search parties by VAT number and review location, branch, posting code, payment method, and dispatch information."
---
# Maintain sales document details

## Find a customer by VAT number

On sales orders, invoices, and credit memos, enter **VAT Registration No.** and use its lookup or ellipsis. Select the matching customer to populate and validate the document.

The VAT number is also available on customer and vendor lists. Confirm the selected party; do not treat a partial search match as sufficient identification.

## Location, branch, and posting document code

Changing the sales-order header **Location Code** updates the lines through validation. Review the resulting lines and any related purchasing or warehouse work before continuing.

Locations are not restricted to the selected branch. A location's branch can populate header **Branch Code**. The **Posting Document Code** lookup then includes codes for that branch and codes without a branch.

For a service or expense document without a location, enter **Branch Code** manually. With a blank branch, the lookup shows only codes without a branch. Do not confuse this branch relationship with **Is Branch**, which concerns printing.

## Dispatch location and transport

**Dispatch Location**, before **Shipment Date**, records collection-location information. It is editable on an **Open** sales order and flows to the relevant posted sales headers and archives.

Dispatch Location is informational: it does not change stock location or carry out a shipment.

Select vehicle-plate information through **Transportation Code** on the document header. Maintain carrier contact and identification details in **Shipping Agents**.

## Payment and tax checks

On **Sales Invoice**, **Payment Method Code** is in **Invoice Details**, above **Payment Terms**.

Use the approved **General Business Posting Group** on the customer or sales header. Do not assume changing a location automatically chooses the correct VAT treatment. Accounting must approve tax-related changes.
