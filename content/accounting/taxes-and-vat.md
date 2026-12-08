---
title: "Taxes, VAT and credit corrections"
description: "Review posting groups, supplier withholding setup, VAT-only credits and myDATA correlations without changing approved tax policy."
---
# Taxes, VAT and credit corrections

Tax results depend on approved posting groups and localization setup. Do not copy rates, account numbers or document codes from another company or environment.

## Change the VAT treatment of one document

The headers of sales and purchase orders, invoices, return orders and credit memos expose **Gen. Bus. Posting Group** and **VAT Business Posting Group**. They initially come from the customer or supplier.

Where a document has an approved exception, use the appropriate groups on its header and review the resulting line groups, VAT and totals before posting. Changing a customer or supplier's general setup is not a substitute for an exception on a single document.

Country-specific VAT can use separate customer/supplier business posting groups in combination with the product posting groups. The finance administrator must approve those combinations.

## Supplier withholding and expense taxes

For suppliers subject to special taxes or withholding, the supplier's **Tax Posting Group** identifies the configured tax treatment. Have the administrator check **Tax Posting Groups**, **Tax Business Posting Groups** and **Tax Posting Setup** if the expected calculation is missing.

Use the approved service item and tax setup for the expense scenario. Obtain the detailed account mappings and tax percentages from your finance administrator; this guide does not prescribe universal values.

For the documented sales-invoice retention scenario, the retention and withholding are entered as separate **G/L Account** lines using the approved accounts. Enter each approved amount in **Unit Price Excluding VAT**, with **Quantity** set to `-1`, so the deduction line is negative. Review the complete invoice and accounting result before posting; this is not a rule for every type of tax.

## VAT-only sales credit

A VAT-only credit requires the dedicated approved posting document code and a G/L account whose posting groups calculate **Full VAT**.

1. Create a **Sales Credit Memo** and enter the customer, **Posting Date** and approved **Posting Document Code**.
2. Set **Applies-to Doc. Type** to **Invoice** and select the related invoice in **Applies-to Doc. No.**.
3. Add the configured VAT G/L account, **Quantity** `1` and the VAT amount in **Unit Price Excl. VAT**.
4. Confirm that **Total VAT** contains the credit amount and **Total Excl. VAT** is zero.
5. After posting, verify the accounting and VAT entries using **Find Entries**.

Do not use a normal revenue line or an arbitrary VAT account to imitate a VAT-only credit.

## myDATA checks

- The **Correlated Mark** links a sales credit to its related invoice's myDATA identifier. Check the related invoice and correlation before transmission.
- The documented correction covers credit memos created through **Copy Document GR** and **Issue Credit Memo** as well as manual invoice application.
- Statement classification descriptions, including **VAT Classification Description**, are populated during automatic statement calculation on posting.
- If **Posting Document Code** choices are unexpectedly restricted, have the administrator check the document's location and the configured code mappings.

If a transmitted document is wrong, use the approved localization correction process. Do not repeatedly transmit a document just because an identifier is missing.

## Cancel or credit a posted invoice

Use the Greek-localization **Cancellation / Issue Credit Memo** process approved for the document. The solution hides the standard **Correct** actions on the affected posted sales and purchase invoice pages to help prevent the wrong correction route.

For VAT-declaration filing and vessel-related Intrastat or VIES treatment, obtain the separately approved instructions from the finance administrator.
