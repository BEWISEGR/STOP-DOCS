---
title: "Translations and Public-Sector Sales"
description: "Maintain English and Greek descriptions and enter public-sector sales information."
---

# Translations and Public-Sector Sales

## Language conventions

The reviewed requirement defines English as the base language and Greek as a translation. Greek translations use the Greek language code.

For item variants, base item descriptions and attribute values should remain consistent with their translations. When an approved item description or attribute translation changes, the variant description and Greek translation should be rebuilt by the supported maintenance function.

## Variant maintenance report

The implementation notes describe a maintenance report that can update:

- Variant full descriptions
- Variant short descriptions
- Greek variant translations

The report has options for full description, variant description, and Greek translation rebuild. Review the available choices before running it because the options are enabled by default in the described implementation.

Base item Greek translations remain user-managed and are not replaced by the variant rebuild.

## Public-sector sales

For a public-sector customer, maintain the contracting authority code and name on the customer record. On a sales order, the associated authority values can be proposed in the document header. The document process may then require the contract type code and contract reference code.

For each unit of measure, maintain the public electronic-invoicing unit code where applicable. For each public-sector customer and item combination, maintain the classification code used for the item.

The reviewed document states that these values are transferred to the posted sales invoice.

The reviewed email source clarifies that the contracting authority and electronic-invoicing unit codes are supplied in setup templates. The classification code is entered ad hoc on the sales document because it belongs to the individual document scenario.

## Prerequisites

- Approved contracting authority values
- Approved electronic-invoicing unit codes
- Approved classification codes
- Verified customer and item setup

Do not publish or use live authority identifiers or customer data outside an approved tenant.
