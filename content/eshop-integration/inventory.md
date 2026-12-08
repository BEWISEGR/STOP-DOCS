---
title: "Control E-shop Inventory"
description: "Choose which locations contribute to E-shop stock availability."
---

# Control E-shop Inventory

Inventory shown to the E-shop can be restricted to approved locations.

## Prerequisites

- You have permission to maintain locations.
- The organization has identified the locations that can fulfill E-shop orders.

## Procedure

1. Open a location card.
2. Enable the option to include the location in E-shop inventory.
3. Repeat for every location that should contribute stock.
4. Open an item card and verify the inventory model selected for the item.
5. Check the item’s calculated E-shop inventory for the enabled locations.

Service and non-inventory items do not use the same inventory calculation.

## Inventory status

The organization may use several inventory models depending on the item. The selected model determines the availability description shown to the shop. Use the live item information after an inventory change instead of assuming a cached value.

## Troubleshooting

If the shop does not show stock, confirm that the location is included, that the item is enabled, and that the inventory model is populated. If stock appears incorrect, verify sales reservations and warehouse activity before requesting a refresh.
