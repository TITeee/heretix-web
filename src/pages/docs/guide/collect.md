---
layout: ../../../layouts/GuidePage.astro
slug: collect
title: Collect from a server
description: Make a list of everything installed on a server. It takes a few seconds and changes nothing.
---

This guide takes one server from its first scan to a fixed vulnerability. The example is **web&#8209;01**, a small Debian 12 web server that has not been updated for a while. heretix-api and heretix-management should already be [set up](/heretix-web/docs).

heretix starts from a list of the software on each server. The tool that makes the list is **heretix-cli**, one file that you copy to the server. The list is saved as an **SBOM** (software bill of materials), a standard format for such lists.

## 1. Install heretix-cli

On the server you want to check:

```
curl -fsSLO https://github.com/TITeee/heretix-cli/releases/latest/download/heretix-cli_linux_amd64.tar.gz
tar xzf heretix-cli_linux_amd64.tar.gz heretix-cli
sudo install -m 0755 heretix-cli /usr/local/bin/
```

On an ARM server, write `arm64` instead of `amd64`. For Windows, macOS, and how to verify the download, see [Installation](https://github.com/TITeee/heretix-cli/blob/main/docs/installation.md).

## 2. Collect

```
sudo /usr/local/bin/heretix-cli collect --output sbom.json
```

Each kind of package gets a line. On web&#8209;01 only `dpkg`, Debian's own packages, finds something:

```
Scanning packages (scan-path: /)...
  [2/16] dpkg...
  [2/16] dpkg: 132 packages in 0s
  ...
Collected 132 packages -> sbom.json
```

**If the last line names a number of packages, it worked.** The list is in `sbom.json`.

## 3. Copy the file to your computer

You will import it in the browser in the next step. From your own computer:

```
scp web-01:sbom.json .
```

## Good to know

- **Why `sudo`?** heretix-cli also notes which packages the running programs use. Only root can see that for every program.
- **Is anything sent?** No. `collect` only writes the file.
- **Can I skip copying the file?** Yes. `heretix-cli upload sbom.json` sends it straight to heretix-management, which then scans it. You need an access token first: see [upload](https://github.com/TITeee/heretix-cli/blob/main/docs/commands.md#upload-to-heretix-management-upload).
- **A container image instead of a server?** Use `heretix-cli collect --image nginx:1.25.3 --output sbom.json`.
