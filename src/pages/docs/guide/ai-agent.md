---
layout: ../../../layouts/GuidePage.astro
slug: ai-agent
title: Ask an AI agent
description: Let an AI agent check whether an alert really matters on your server, and read its reasons.
---

heretix knows which versions are installed. It does not know how you configured them, so it cannot say whether an attack would work on your server. An AI agent can check that: it reads the alert from heretix, then looks at the server.

heretix offers its data to agents over **MCP**, a common way to connect AI agents to other tools. This part of heretix is in Beta. You need:

- an AI agent that supports MCP. This page uses Claude Code.
- an account on the server that can read its settings but not change them.

## 1. Create a token

A token is a password for a program. As an administrator, open **Settings → Access Tokens** and enter a name. Tick **read**, untick the others, and press **Create Token**.

![The token form with the name ai-agent and only the read scope ticked](../../../assets/guide/read-token.webp)

With **read** alone, the agent can look at everything in heretix but change nothing. Copy the token now, because it is shown only once.

## 2. Connect the agent

On the computer where you use Claude Code, with your own address and token:

```
export HERETIX_TOKEN=<your token>
claude mcp add --transport http heretix https://heretix.example.com/api/mcp \
  --header "Authorization: Bearer $HERETIX_TOKEN"
```

## 3. Ask

This is what we asked about web&#8209;01, before its update:

> Use heretix to look at the known exploited (KEV) alerts of web-01.
>
> For each one, find out what an attacker needs. Then check on the server (ssh web-01) whether that is true there. Only read, do not change anything.
>
> Answer in a short table: does it apply to web-01, and what did you check? Then say what to update first, and what you could not check.

The last sentence matters. It makes the agent show where its answer is weak.

## 4. Read the answer

After about a minute, the agent answered. Shortened:

| Alert | An attacker needs | Applies to web&#8209;01? | Checked |
|---|---|---|---|
| **CVE-2026-111497** (brotli) | A program that decompresses Brotli data the attacker supplies | Not through any running service it found | Only `curl` uses the library. nginx does not. |
| **CVE-2023-44487** (nginx) | An nginx that speaks HTTP/2 | No, with the current config | The enabled site has no `http2`, and only port 80 is open. |

It also said:

- **Update first:** `libbrotli1`, then nginx. Both vulnerable versions are installed, so both should still be updated.
- **Could not check:** what other users' programs have loaded, and whether a proxy in front of web&#8209;01 speaks HTTP/2.

**If the answer names what was checked, you can judge it.** Here, it found no way in for either attack as web&#8209;01 is set up today. That helps you choose between updating right now and in the next planned work.

The agent changed nothing, so both alerts are still open. Update the server, or [set their status](/heretix-web/docs/guide/triage) yourself.

## Good to know

- **Can it be wrong?** Yes. Check its reasons before you ignore an alert because of them.
- **Where does the data go?** Hostnames, installed software and alerts go to the AI service your agent uses. Make sure that is allowed where you work.
- **Can it also do the update?** Keep that step for a person. Alert texts are written by others and could try to mislead an agent.
- **More:** the tools and limits are in [AI agents over MCP](https://github.com/TITeee/heretix-management/blob/main/docs/mcp.md).
