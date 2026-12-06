# Barış Salih Babacan

**Systems Engineer — Rust · Swift · TypeScript**

Istanbul, Turkey (open to remote, EU/US overlap) | +90 543 897 5759 | barissalih@babacan.me
linkedin.com/in/barissalihbabacan | github.com/barissalihbabacan | babacan.me

---

### SUMMARY

Systems engineer building local-first infrastructure in Rust, with production experience spanning embedded systems, network protocol reverse engineering, and native applications. Has shipped several products, including Sortify, an iOS/iPadOS game-based learning platform now at version 2.3 on the App Store; reverse-engineered Philips' undocumented JointSpace API for +TV, a shipped Android TV remote with 10K+ downloads; and delivered a hardware access-control system that served 120–150 users a day for three academic years.

### SKILLS

- **Systems & Protocols:** Rust, content-addressable storage (BLAKE3), Unix domain sockets, JSON-RPC, IPC & sidecar processes, HTTP Digest auth, mDNS/DIAL discovery, serial & embedded (Arduino), Git internals
- **Languages:** Rust, Swift, TypeScript, JavaScript, Kotlin, C++, Python, SQL
- **Apple & Desktop:** SwiftUI, MVVM, Swift Package Manager, Tauri, App Store release
- **Backend & Web:** Node.js, Express, React, Next.js, Firebase (Firestore, Functions, Auth), MongoDB, SQLite, D3.js, HTML5 Canvas
- **Practice & Tooling:** Git, GitHub Actions CI, code review workflows, unit testing & benchmarking, Wireshark, Linux

### EXPERIENCE

**CTO & Lead Developer** | _garage.ist_ | Oct 2024 – Present
_Product studio building consumer iOS and Android apps and websites._

- Lead development of **Sortify**, a game-based learning app for ages 3–13 with parent and teacher supervision tools (SwiftUI + MVVM + Firebase), now at **v2.3 on the App Store**; I wrote **450+ of its 550+ commits**.
- Split the codebase into six in-house Swift packages for core, auth, education, games, subscription and chessboard; added server-side StoreKit 2 purchase verification in Cloud Functions, local-network (mDNS) pairing between parent and child devices, push notifications and analytics.
- Led development with a two-developer team and enforced review discipline through CI that blocks direct pushes to main and self-merged pull requests.
- Co-built **+TV**, an Android TV remote, cast and screen-mirroring app with **10K+ downloads** on Google Play, with a fellow developer, integrating Samsung through the Tizen SDK and LG through ConnectSDK.
- Wrote the Philips integration myself where no SDK existed, reverse-engineering the undocumented JointSpace API from Philips' own remote app (logs via CatLog, traffic via Wireshark): HTTP Digest authentication over a 401 challenge–response flow with nonce expiry, PIN-based device pairing as an explicit state machine, and TLS handling for the TV's self-signed certificate. Working in 2–5 days, fully mapped in about three weeks.
- Developed three shipped iOS games in Swift and SwiftUI: **Guess the City** (daily geography puzzle integrating the WorldClock 1,000+ city dataset with offline Haversine distance/direction math), **Block Nest** (8×8 block puzzle with a 45° diamond board and gravity wheel, Game Center, localized into 13 languages), and **Rule Sort** (foundation, Firebase, AdMob and rewarded ads, Game Center daily challenge).

- Set up and maintain the Next.js and Firebase foundations of the studio's web products: **Gayrimenkul Dünyası** (real estate news gathered by a Playwright-based ingestion pipeline), **Spor Sayfası** (sports news with a live scores API) and **Sortify Web** (Sortify's Swift game logic ported to React 19 and HTML5 Canvas). Co-led the first version of **World Clock** (D3.js globe-to-map morphing, real-time solar terminator, Vite prerendering for SEO).

**IT & Systems Integration Intern** | _ENLOG, Istanbul_ | Sep 2023 – Jun 2024

- Supported network operations, technical support and internal IT infrastructure while completing high school.

### PROJECTS

- **Osmos — local-first version control engine** | _Rust, Tauri, React_ | github.com/Osmos-App/osmos-core
  Designed a three-crate Rust workspace: content-addressable object store keyed by BLAKE3 with streaming file hashing, a SQLite-backed tree index, and a Unix-socket daemon exposing ten typed commands, among them init, status, branch, switch, merge and commit, over a UUID-correlated request/response protocol. **Zero `unsafe` blocks.** Early-stage Tauri 2 + React 19 client; peer-to-peer sync over mDNS and QUIC is designed, with the transport crate scaffolded and not yet implemented.

- **Mythos — local-first IDE for novelists** | _Rust, Tauri, TypeScript_ | github.com/mythoside/mythoside-core
  Built a standalone Rust engine across six crates that models multi-book manuscripts (Series → Book → Chapter → Scene) as Markdown + YAML on disk and exposes 13 JSON-RPC methods over stdio, run by a Tauri/React client as a managed sidecar. Types are generated from Rust into TypeScript so the IPC boundary stays type-safe. **82 tests.**

- **Q-PASS — RFID access control** | _C++, Arduino, Python, PHP, MySQL_
  Delivered an end-to-end hardware and software system for my vocational high school: C++ microcontroller firmware and Python daemons bridged to a PHP/MySQL web dashboard over a custom serial protocol, in custom 3D-printed reader enclosures. **Served 120–150 people daily for three academic years**, handling entrance logging, cafeteria access and meal quota enforcement.

- **IT-RMS — IT resource management** | _PHP, MySQL, Node.js, Express, MongoDB_
  Built the IT asset system for my vocational high school's IT department across 249 commits, starting in 2023 during the third year of high school: multi-branch inventory with 2D lab layout mapping, QR code generation, low-stock alerts, PDF reporting, audit logging and a five-role user model. Returned to it in 2026 and am **migrating the production codebase from PHP/MySQL to Express 5 + MongoDB (Mongoose)**, keeping the legacy version on a branch and restructuring it into an MVC layout with linting, input validation and security headers.

### EDUCATION

**Istanbul University** (Open & Distance Education Faculty) | _Associate Degree, Computer Programming_ | 2024 – Present

**Haydarpaşa Vocational & Technical High School** | _Network Management & Cyber Security_ | 2020 – 2024
