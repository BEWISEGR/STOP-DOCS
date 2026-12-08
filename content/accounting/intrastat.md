---
title: "Intrastat and tariff translations"
description: "Prepare Intrastat reports, understand mandatory document data and maintain tariff-number translations."
---
# Intrastat and tariff translations

Intrastat depends on correctly configured countries, customers, suppliers, items and transaction types. Have the finance administrator confirm **Intrastat Report Setup**, reporting obligations and the reporting period before generating a file.

## Prepare the master and document data

- Maintain the required tariff and item data.
- Check the relevant **Countries/Regions** settings, including the EU and Intrastat codes.
- Confirm which customer/supplier record supplies the reporting information. The documented setup uses the invoicing party: **Bill-to Customer** or **Pay-to Vendor**.
- Complete the transaction data required by **Intrastat Report Setup** on the purchase, sales or transfer document.

The mandatory-data checks depend on the shipment/receipt country, not merely on whether the customer or supplier is foreign. They apply to the relevant intra-EU movements outside the company's own country.

If a domestic transaction is incorrectly blocked, ask the administrator to check the shipping/receiving country on the document and **Ship-to Country/Region** in **Company Information**. Do not remove mandatory-reporting settings as a workaround.

## Calculate a report

1. Open the **Intrastat Report List** and create a report.
2. Set **Statistics Period**.
3. Choose **Suggest Lines**.
4. Review the suggested arrivals and dispatches and resolve validation findings.
5. Export the Intrastat file using the report's export operation, then follow the approved submission process.

Creating an export is not confirmation that the authority accepted a submission.

Where dispatch VAT registration numbers must come from the sales document rather than the customer, the documented setup uses **Sales VAT Reg. No. Based On** = **Document** in **Intrastat Report Setup**.

## Maintain tariff descriptions in another language

1. Open **Tariff Numbers**.
2. Select the tariff number and choose **Translations**.
3. Enter the **Language Code** and translated **Description** for that tariff number.

The documented convention keeps the main description in English and the Greek description under language code **EL**. Use the languages approved for your environment. Tariff translations are maintained separately from the main tariff description.

Vessel deliveries can have separate reporting requirements. This guide does not establish a tax exemption or prescribe the vessel-related VIES customization; obtain approved finance instructions before treating a movement as excluded.
