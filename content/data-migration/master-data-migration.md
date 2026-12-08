---
title: "Master-Data Migration"
description: "Prepare customers, vendors, locations, bank accounts, and related reference data for migration."
---

# Master-Data Migration

## Customers

Prepare the customer template with approved language, territory, shipping-advice, and delivery-address data. Review whether customer notes and invoice discounts require separate handling.

Customer migration sources also identified the need to review:

- County and territory mapping
- Accounting and copy-email fields
- Shipping advice
- Existing bank-account records
- Customer-specific reference data

The fixed customer template is organized around a Customers sheet and separate lookup sheets for values such as payment terms, customer price groups, languages, countries, territories, salespeople, shipping agents, and defaults. Complete the customer-specific sheet and only the lookup sheets that require customer-approved values. Central setup sheets can keep existing system values.

The reviewed customer-email template asks the customer to complete the Customers sheet and any lookup sheets listed for customer-specific values. Central setup sheets may already contain approved system data. Example customer records are illustrative and must not be treated as live data.

Do not import bank information or personal data that was not supplied and approved.

## Vendors

Prepare the vendor template and verify bank-account, posting-group, and invoice-discount fields. Vendor bank-account data remains pending where the source did not provide approved details.

The reviewed vendor-email template asks the customer to complete the Vendors sheet and vendor-specific lookup sheets. Central setup sheets can retain approved system data.

The fixed vendor template follows the same structure: vendor-specific data is entered on the Vendors sheet, while payment terms, currencies, languages, countries, territories, and salesperson relationships are supplied on separate setup sheets where changes are needed.

## Locations and bins

Compare source locations and bins with the target environment. Only import bins that exist or have been approved. New location records should be reconciled before opening-balance migration.

## Shipping agents

Migrating shipping agents requires the agent code, name, and any approved customer or delivery-address relationship. The source review did not confirm that every additional address field exists in the standard application.

## Financial accounts

Before migrating chart-of-accounts data, reconcile:

- Account categories and subcategories
- Posting type and posting groups
- Closing account settings
- VAT and general posting groups

Some account fields remain source-dependent and must not be invented.
