---
title: "Use self-delivery reason codes"
description: "Apply approved reason codes and bill-to behavior for localized self-delivery transactions."
---
# Use self-delivery reason codes

Use this workflow only after accounting has approved the relevant reason codes, customer posting groups, and localization **Self Delivery** setup.

1. Create the appropriate **Sales Invoice** or **Sales Order**.
2. Select the approved **Reason Code** on the header.
3. Review the resulting **Bill-To Customer**. The reason code's **Bill To Customer** setup determines the custom bill-to behavior.
4. Select the approved **Posting Document Code**.
5. Check prices, tax treatment, and totals before posting through the approved process.

The supported cost-based setup uses standard **Unit Cost**, not the older **Unit Cost GR** approach. Do not change tax or posting-group mappings solely to imitate another transaction.

Destruction, lending, and self-delivery can have different accounting consequences. The presence of a reason code is not approval to use the same treatment for all three.
