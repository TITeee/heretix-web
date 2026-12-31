---
layout: ../../../layouts/GuidePage.astro
slug: alerts
title: Read the alerts
description: Find the few alerts that matter most, and learn what each one tells you.
---

## 1. Start with KEV

On the page of web&#8209;01, find **Open Alert Summary** and click **KEV**.

![The Open Alert Summary of web-01 with the KEV label marked](../../../assets/guide/kev-badge.webp)

**KEV** (Known Exploited Vulnerabilities) is a list kept by CISA, a US government agency. It names the vulnerabilities that attackers are known to have used, so these come first.

The Alerts list opens with only those:

![The Alerts list showing two known exploited vulnerabilities, in nginx and libbrotli1](../../../assets/guide/kev-list.webp)

The three alerts are in two rows. **nginx (2)** is one vulnerability in two packages that belong together, so it takes one row.

## 2. Open one

Click the nginx row. A panel shows the details:

![The details of CVE-2023-44487 in nginx](../../../assets/guide/alert-detail.webp)

Five lines tell you most of it:

- **CVSS** is how severe the vulnerability is in general, from 0 to 10. It does not know your server.
- **EPSS** is how likely an attack is in the next 30 days, from 0 to 1. Here it is 1.000, the top of the scale.
- **KEV** says that attackers are known to have used it.
- **Summary** says what can happen. Here, an attacker can overload the server through HTTP/2.
- **Fixed in** is the version that solves it. When there is one, an update solves it.

**If you can say what could happen and whether there is a fix, you are ready to decide.**

## Good to know

- **After KEV, what next?** Remove the KEV filter and choose **Critical** under **Severity**. Adding **Fix available** leaves the ones you can solve today.
- **Why can a 7.5 come before a 9.8?** When the 7.5 is in KEV and the 9.8 is not, attackers are known to use the 7.5. CVSS alone does not show that.
- **What is Due Date?** The deadline from your own rules, under **Settings → SLA**.
