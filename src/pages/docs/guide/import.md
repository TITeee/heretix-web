---
layout: ../../../layouts/GuidePage.astro
slug: import
title: Import and scan
description: Give the list to heretix-management. It looks up every package and shows the known vulnerabilities.
---

## 1. Open the import page

Sign in to heretix-management, open **Assets**, and press **Import SBOM**.

![The Assets page, with the Import SBOM button at the top right](../../../assets/guide/import-button.webp)

## 2. Choose the file

Press **Browse** and choose `sbom.json`. The hostname is filled in from the file. Press **Import**.

![The import form with sbom.json chosen and the hostname web-01](../../../assets/guide/import-form.webp)

## 3. Wait for the scan

The server now has a page of its own, and its scan starts by itself. The button says **Scanning...** meanwhile.

![The page of web-01 while its scan is running](../../../assets/guide/scanning.webp)

A small server takes a few seconds. The page updates when the scan is done:

![The page of web-01 after the scan, with 1,143 open alerts](../../../assets/guide/scanned.webp)

**If you see a number of open alerts, it worked.** An **alert** is one known vulnerability in one installed package.

## 1,143 alerts?

That is normal for a server that has not been updated for a while, and it is not 1,143 things to do. On web-01, 33 updates fix 518 of them, and the other 625 have no fix yet. A few also matter much more than the rest, and the colored labels are a first hint:

- **CRITICAL** to **LOW** is how severe the vulnerability is in general.
- **KEV** counts the ones that attackers are known to use. web-01 has three, and that is where to start.

## Good to know

- **Still "0 Open Alerts" after the scan?** heretix-api may not have the data for this system yet. See [Import vulnerability data](/heretix-web/docs#import-data).
- **Importing again** updates the same server, as long as the hostname is the same.
