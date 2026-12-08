---
title: "Use posting groups on recurring purchase lines"
description: "Maintain product posting groups on standard purchase lines and review the groups copied into invoices and credit memos."
---
# Use posting groups on recurring purchase lines

With approved accounting setup, **Standard Purchase Code Card** lines can store **Gen. Prod. Posting Group** and **VAT Prod. Posting Group**.

1. Review the required posting groups on the standard purchase lines.
2. On the purchase invoice, use **Get Recurring Purchase Lines**.
3. For the corresponding credit-memo route, use **Get Std. Vend Purch. Codes**.
4. Review the inserted lines and their posting groups before posting.

The groups stored on the recurring lines can overwrite the item-card groups when the lines are retrieved. Do not assume the item card will determine the final posting treatment.

If the resulting account or tax treatment is unexpected, resolve the standard-code setup with accounting rather than editing only the description.
