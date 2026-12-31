---
layout: ../../../layouts/GuidePage.astro
slug: triage
title: Decide what to do
description: Give each alert one of three answers. This is called triage, and most alerts need only a moment.
---

The three answers are: **fix it**, **it does not affect us**, and **there is no fix yet**.

## 1. There is a fix: mark it In Progress

Both KEV rows of web&#8209;01 have a fixed version. In the Alerts list, tick their checkboxes, choose **In Progress** under **Change status**, and press **Apply**.

![Both rows ticked, In Progress chosen, and the Apply button marked](../../../assets/guide/bulk-status.webp)

Now others can see that someone is working on it. You do not have to do this for every alert: those that an update fixes close by themselves later.

## 2. It does not affect us: ignore it, with the reason

Sometimes the vulnerable part is not in use. The nginx alert is about HTTP/2, and you can check whether nginx uses it:

```
sudo nginx -T | grep http2
```

On web&#8209;01 this finds nothing, so HTTP/2 is off and this attack does not work there. To record that, open the alert, set **Status** to **Ignored**, and give the reason:

![Status Ignored, reason Not affected, and a comment saying that HTTP/2 is not enabled](../../../assets/guide/ignore-form.webp)

Use this when you cannot update soon. web&#8209;01 can be updated, so its alert stays **In Progress**: an update also protects you if someone turns HTTP/2 on later.

## 3. There is no fix yet: wait, or accept

On the page of web&#8209;01, the **Remediation** tab lists these at the bottom, under **No fix available**:

![Alerts without a fix, in four groups, each with an Accept button](../../../assets/guide/no-fix.webp)

You can leave them open. If you have looked at a group and can live with it, **Accept** takes it off the list of open alerts. When a fix appears, a scan opens them again.

**If the KEV alerts have an answer, you have done the important part.** The rest can wait for the next step, where one update fixes hundreds of them.

## Good to know

- **Not sure?** Leave it open. An alert that was ignored by mistake is easy to forget.
- **Who decided what?** The **Timeline** tab of an alert keeps every change and comment.
- **One row, several packages:** an answer for the row goes to all of its packages.
