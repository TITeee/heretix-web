---
layout: ../../../layouts/GuidePage.astro
slug: firewall
title: Watch a firewall
description: You cannot install heretix-cli on a firewall. Enter its product and version instead, and heretix does the rest.
---

This works for firewalls, VPN gateways and other devices, and for products such as VMware. The example is an office firewall with FortiOS 7.4.3.

## 1. Add the device

Open **Assets** and press **Add Manually**.

![The Assets page with the Add Manually button marked](../../../assets/guide/fw-add.webp)

Enter a name and a hostname, and press **Create Asset**.

![The form with the name Office firewall and the hostname fw-01](../../../assets/guide/fw-form.webp)

## 2. Add its version

On the page of the new device, press **Add Package** and choose **Advisory**. Pick the vendor and the product, and enter the version that the device shows on its own administration page.

![The Add Package dialog with Fortinet, FortiOS and version 7.4.3](../../../assets/guide/fw-package.webp)

## 3. Scan

Press **Run Scan**.

![The firewall after the scan: 81 open alerts, five of them KEV](../../../assets/guide/fw-result.webp)

This firewall has 81 alerts, and 5 of them are in **KEV**: attackers are known to use them. The good news is below: **one update, to 7.4.13, fixes 70 of the 81.**

From now on, heretix checks this device by itself, and new vulnerabilities show up as alerts.

## 4. After the update, change the version

heretix never connects to the device, so tell it when you have updated the firmware. Open the **Packages** tab, scroll the table to the right, and press the pencil. Enter the new version, press **Save**, then **Yes, continue**.

![The Edit Package dialog with version 7.4.13](../../../assets/guide/fw-edit.webp)

The scan starts by itself:

![The firewall with version 7.4.13: 9 open alerts, KEV 0](../../../assets/guide/fw-after.webp)

**From 81 alerts to 9, and no KEV.** The 9 that are left have no fix yet.

## Good to know

- **Your vendor is not in the list?** Under **General**, choose the product from the catalog. The vendors with their own list are in [Importing assets](https://github.com/TITeee/heretix-management/blob/main/docs/importing-assets.md#appliances-and-manual-packages).
- **Many devices?** Put them in one file and use [Import CSV](https://github.com/TITeee/heretix-management/blob/main/docs/importing-assets.md#csv-import).
- **Does every alert apply?** Not always. Some need a feature that you may not use, such as a VPN. The **Summary** of the alert often says so.
- **Which update path?** Some devices must go through versions in between. Follow the vendor's instructions.
