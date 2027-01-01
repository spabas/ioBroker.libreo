![Logo](admin/libreo.png)
# ioBroker.libreo

[![NPM version](https://img.shields.io/npm/v/iobroker.libreo.svg)](https://www.npmjs.com/package/iobroker.libreo)
[![Downloads](https://img.shields.io/npm/dm/iobroker.libreo.svg)](https://www.npmjs.com/package/iobroker.libreo)
![Number of Installations](https://iobroker.live/badges/libreo-installed.svg)
![Current version in stable repository](https://iobroker.live/badges/libreo-stable.svg)

[![NPM](https://nodei.co/npm/iobroker.libreo.png?downloads=true)](https://nodei.co/npm/iobroker.libreo/)

**Tests:** ![Test and Release](https://github.com/spabas/ioBroker.libreo/workflows/Test%20and%20Release/badge.svg)

## libreo adapter for ioBroker

Get informations for libreo wallboxes

## Changelog
<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**
* (spabas) Dependencies: @iobroker/adapter-core 3.3.2 -> 3.5.0

### 1.6.11 (2027-01-01)
* (spabas) Dev tooling: TypeScript 7, release-script 5, sinon 22, js-yaml 4.3.3; type annotations for the stricter TypeScript 7 check (no functional change)
* (spabas) CI: grouped monthly Dependabot updates, removed unused auto-merge workflow
* (spabas) Security (dev dependencies only): glob, minimatch and uuid advisories resolved via overrides; npm audit reports 0 vulnerabilities

### 1.6.10 (2026-12-27)
* (spabas) Security: remove cheerio and its HTML parser dependencies (parse5, domutils, css-what, css-select, htmlparser2, undici 7). The login form is now read by a small built-in parser. Closes CVE-2026-133245, CVE-2026-145164, CVE-2026-145168, CVE-2026-141399/-141400/-141401 and the undici advisories CVE-2026-87018, -87029, -109383, -109829, -109841, -109869, -109932
* (spabas) Security: bump axios to 1.23 (CVE-2026-139876, CVE-2026-144616; follow-redirects CVE-2026-111755/-111756) and ws to 8.23 (CVE-2026-140009)
* (spabas) Dev: bump @iobroker/testing to 6 and mocha to 12, override cross-spawn (CVE-2026-137197/-137198); CI now tests on Node 22 and 24 (js-controller 8 requires Node >= 22)
* (spabas) Add `common.licenseInformation` to io-package.json

### 1.6.9 (2026-12-27)
* (spabas) Fix metrics WebSocket restart after session status 266: it was restarted with the ioBroker object path instead of the API org path, so the hub closed the connection right away and live metrics (charging, power, energy) froze until the next org refresh (up to 20 min). The restart now reuses the original subscription. This also stops the nested `metrics.cst-….metrics.*` states.

### 1.6.8 (2026-10-03)
* (spabas) Fix CVE-2026-19534 / GHSA-rfgv-xxqx-mfg5: Bump undici to 7.30.0 (closes undici WebSocket denial of service via unrequested subprotocol)
* (spabas) Fix CVE-2026-84961 / GHSA-w293-vg96-wgc3: undici TLS certificate validation bypass via dropped connect options in BalancedPool (fixed by the same undici bump)
* (spabas) Drop unused transitive undici 6.x (optional peer of http-cookie-agent), closing its advisories as well
* (spabas) Resolve remaining dev-dependency advisories (brace-expansion, js-yaml, adm-zip) via npm audit fix - npm audit now reports 0 vulnerabilities

### 1.6.7 (2026-07-18)
* (spabas) Fix CVE-2026-9697 / GHSA-vmh5-mc38-953g: Update undici to 7.28.0 (closes undici TLS certificate validation bypass via SOCKS5 ProxyAgent and further undici advisories)
* (spabas) Update form-data to 4.0.6 (closes GHSA-hmw2-7cc7-3qxx CRLF injection)
* (spabas) Resolve transitive js-yaml (GHSA-h67p-54hq-rp68) and protobufjs (GHSA-wcpc-wj8m-hjx6) advisories via npm audit fix

### 1.6.6 (2026-06-15)
* (spabas) Fix GHSA-gv7w-rqvm-qjhr: Override esbuild to 0.28.1 (closes esbuild Deno binary integrity RCE advisory)
* (spabas) Update ws to 8.21.0 (closes GHSA-58qx-3vcg-4xpx and GHSA-96hv-2xvq-fx4p)
* (spabas) Resolve transitive @grpc/grpc-js and uuid advisories via npm audit fix

### 1.6.5 (2026-05-14)
* (spabas) Fix GHSA-66ff-xgx4-vchm: Update protobufjs to 7.5.8 (also closes 6 further protobufjs advisories)
* (spabas) Update axios to 1.16.1 (closes 13 axios advisories)
* (spabas) Override esbuild to 0.25.x (closes GHSA-67mh-4wv8-2f99)

### 1.6.4 (2026-04-18)
* (spabas) Fix GHSA-xq3m-2v4x-88gg: Update protobufjs to 7.5.5

### 1.6.3 (2026-04-14)
* (spabas) Fix CVE-2026-40175: Update axios to 1.15.0

### 1.6.2 (2026-03-21)
* (spabas) Lib update / audit fix

### 1.6.1 (2026-03-21)
* (spabas) Lib update / audit fix

### 1.6.0 (2026-02-14)
* (spabas) Lib update / audit fix

### 1.5.1 (2025-12-28)
* (spabas) Reconnect to stream if receiving session state 266 (continue charging)

### 1.5.0 (2025-09-14)
* (spabas) Migration to node 20.x

### 1.4.8 (2025-09-14)
* (spabas) Lib update

### 1.4.7 (2025-03-21)
* (spabas) ack flags

### 1.4.6 (2025-03-21)
* (spabas) Explites Löschen der Sesstion-States bei Session Ende

### 1.4.5 (2025-03-16)
* (spabas) Lib update

### 1.4.4 (2025-03-15)
* (spabas) Lib update

### 1.4.3 (2025-03-09)
* (spabas) Session-Ende durch Unplugging => Status "Available"

### 1.4.2 (2025-03-09)
* (spabas) Session-Ende durch Unplugging => Status "Available"

### 1.4.1 (2025-03-09)
* (spabas) Session-Ende auch bei Status 277 (beendet, aber noch angesteckt ?), damit Löschen der aktiven Session

### 1.4.0 (2025-03-09)
* (spabas) new metrics data (current, power and voltage)

### 1.3.3 (2024-11-16)
* (spabas) session end now only by receiving status 267, not anymore if no currentSessionState is received

### 1.3.2 (2024-08-10)
* (spabas) logo update

### 1.3.1 (2024-07-27)
* (spabas) don't clear current session if recieving charging state without currentSessionState

### 1.3.0 (2024-07-07)
* (spabas) get consumed energy in current session

### 1.2.0 (2024-06-22)
* (spabas) load initial loading sessions from begin of current year

### 1.1.2 (2024-06-20)
* (spabas) last-updated property and small improvements

### 1.1.1 (2024-06-20)
* (spabas) get orgs periodicly and open new web socket every 10 minutes

### 1.1.0 (2024-06-20)
* (spabas) load users
* (spabas) set charging (impersenation user)

### 1.0.0 (2024-06-16)
* (spabas) initial release

## License
MIT License

Copyright (c) 2027 spabas <bastian.spaeth@gmx.de>

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.