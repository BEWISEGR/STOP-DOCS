---
title: "Check bins, put-away, and returns"
description: "Understand the confirmed variant put-away preference and the separation between bin exclusions, returns inspection, and pre-picking."
---
# Check bins, put-away, and returns

## Variant put-away

When an inventory put-away is created, the custom proposal prefers an existing bin with nonzero inventory for the same item and variant, using the highest bin ranking. If no such bin is found, the standard proposal remains.

Review the proposed bin before handling the goods. This rule does not establish the same behavior for every inventory movement.

## Exclude stock from pre-picking

**Exclude from Availability** on a bin propagates to its bin content. Excluded bins are also excluded from pre-picking, even if **Include in Pre-Picking** is enabled.

Have the warehouse owner confirm the applicable exclusion setup and availability calculations before using it as a stock-control policy.

## Returned goods

Create the **Sales Return Order** before the related warehouse receipt. Keep returned goods separate for inspection until the authorized decision is made about resale, repair, or disposal.

Do not treat an unexpected physical return as an ordinary receipt without first establishing the source document and approved handling.

## Cross-docking

Cross-docking depends on location, zone, bin, and due-calculation setup. Do not copy another location's values without review.

The documented warehouse approach uses custom pre-picking; it does not establish an expiration-date or FEFO picking policy. Confirm any shelf-life requirement with the warehouse owner.
