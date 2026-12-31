---
layout: ../../../layouts/GuidePage.astro
slug: fix
title: Fix and confirm
description: Update the server, import it again, and see the alerts close.
---

## 1. See what to update

Open the page of web&#8209;01. The **Remediation** tab groups the alerts by the update that fixes them, with KEV at the top:

![33 changes that fix 518 alerts, starting with brotli and nginx](../../../assets/guide/changes.webp)

## 2. Update the server

heretix does not change your server from the browser. Update it as you always do. On Debian and Ubuntu:

```
sudo apt-get update
sudo apt-get upgrade
```

On Red Hat, AlmaLinux and Rocky Linux, it is `sudo dnf upgrade`. For an important server, try it on a test server first.

A program keeps running its old code until it restarts, so restart what was updated. After a kernel update, reboot instead.

```
sudo systemctl restart nginx
```

## 3. Collect and import again

As in the first two steps, make a new list and copy it to your computer:

```
sudo /usr/local/bin/heretix-cli collect --output sbom.json
```

Then press **Update from SBOM** on the page of web&#8209;01, choose the file, and press **Update**.

![The Update from SBOM button on the page of web-01](../../../assets/guide/update-button.webp)

heretix shows what changed. On web&#8209;01, 70 packages have a new version. Press **Update Asset**.

![The confirmation: 70 packages added, 70 removed](../../../assets/guide/update-confirm.webp)

## 4. Check the result

When the scan is done, the fixed alerts are closed:

![web-01 after the update: 625 open alerts, KEV 0](../../../assets/guide/after-update.webp)

- Open alerts went from 1,143 to **625**.
- KEV went from 3 to **0**.
- The 625 that are left have no fix yet.

**If KEV is 0 and "fixable" is 0, there is nothing more to update today.** New vulnerabilities appear all the time, so repeat this regularly.

## Good to know

- **Is an alert still open after the update?** Look at **Fixed in**. Your repositories may not have that version yet.
- **Did I forget a restart?** **Host status** on the same page says whether something still runs old code.
- **Can this be one command?** Yes. [heretix-cli remediate](https://github.com/TITeee/heretix-cli/blob/main/docs/commands.md#apply-os-updates-remediate) shows the updates, applies them when you add `--apply`, and sends the new list.
- **Can the list be sent every night?** Yes, with [heretix-cli schedule](https://github.com/TITeee/heretix-cli/blob/main/docs/commands.md#report-every-night-schedule).
