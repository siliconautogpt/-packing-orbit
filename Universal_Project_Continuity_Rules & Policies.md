# Universal Project Continuity Rules & Policies
**Project Name:** Packing Orbit  
**Project Path:** `/storage/emulated/0/Download/Project/Packing Orbit`  
**Timezone Standard:** Indian Standard Time (IST / UTC+05:30)  
**Business Domain / Industry:** Malegaon Textile & Powerloom Industry (100% Grey Cloth Baling & Packing Firm)

---

## 1. Mandatory Rule for All AI Assistants & Agents
> **CRITICAL DIRECTIVE:**  
> This file is the single source of truth for project continuity. Any AI assistant (including Antigravity, Claude CLI, OpenAI Codex / ChatGPT, Open Code, Gemini, or any CLI/web agent), across any new chat, resumed session, or fresh context window, **MUST read this file first before taking any action or writing any code.**

1. **First Action on Every Session / New Chat:**
   - Always read and inspect `Universal_Project_Continuity_Rules & Policies.md`.
   - Check the **Current Project State**, **Active Version**, and the **Last Action Taken**.
   - Resume execution precisely from the exact point where the project was previously paused or left off. Never overwrite existing progress without checking this history.

2. **Project Environment & Constraints:**
   - **Environment:** Android device via Termux / Linux app environment.
   - **Root Policy:** Never execute `su` or root actions unless explicitly requested by the user.
   - **Package Management:** Use `pnpm` by default for Node.js modules.
   - **Package Installations:** Never auto-install system packages (`pkg`, `apt`) without user approval.
   - **Target Deployment:** Mobile-friendly Web Application initially tested on PC/Mobile browser via Termux, later wrapped into an Android app.

---

## 2. Mandatory Authentication Gate on App Launch
> **MANDATORY SECURITY & ACCESS RULE DEFINED BY USER:**

1. **Direct Launch into Login Screen:**
   - Whenever the application is opened, launched, or reloaded, **it must strictly display the Login Screen first**.
   - No user (whether Admin, Labour Employee, or Customer Party) can view the Dashboard, Labour Management, or firm records without authenticating.
   - Auto-persistence across window launches is disabled. Every fresh session requires credentials.
2. **Post-Authentication Reveal:**
   - Only upon successful credential validation does the system unlock and render the protected role-based Dashboard.
   - Clicking **Logout** immediately wipes the active session and locks the app back to the primary Login Screen.

---

## 3. Multi-Role Capacity, Malegaon Industry & Testing Customer Protocol
> **MANDATORY BUSINESS RULES DEFINED BY USER:**

1. **6 Admins Logins (Firm Owners, Partners, Munim Ji):**
   - Accounts: `admin` (Firm Owner / Main), `admin1` to `admin5`.
   - Password: `admin123`.

2. **3 Employees (Strictly Packing & Baling Labours):**
   - **Capacity: Exactly 3 Active Labours**.
   - Current active roster includes Shahzad Raja (`9309384084`), Babu Lal (`9800000001`), and Irfan Bhai (`9800000002`).
   - Admins can deactivate / mark any labour as `Left / Inactive` (revokes access instantly) and hire replacement labours up to the 3-active limit.

3. **Customer Logins: 100% Malegaon Grey Cloth Weaving Parties:**
   - Weavers send only **grey cloth** for **bale (Ganth) packing**.
   - User creates customer accounts on demand during testing (`POST /api/customers/register`).
   - **Post-Project Database Cleaning Policy:** Admin has a dedicated action (`POST /api/admin/clear-test-customers`) to wipe out all testing customer logins and their temporary records with a single click once testing is complete, leaving master admin and labour accounts intact.

4. **Login Audit Logs & IST Timestamp Display:**
   - Every single login (Admin, Labour, Customer) is recorded into `login_logs` with the exact **IST timestamp** (`YYYY-MM-DD HH:MM:SS IST`).
   - Every user's active session banner displays their username, role, and exact IST login time.
   - **Admins have full access** to view real-time audit logs of all user logins across the firm.

---

## 4. Typography, Layout & Mobile Modal Standards
> **MANDATORY DESIGN & TYPOGRAPHY SYSTEM:**

1. **No Hero/Marketing Clutter Policy:** Real business web app UI with zero decorative filler text.
2. **Mobile Dialog Box Guidelines:** All modal dialog boxes fit mobile screens (`max-width: 350px`, centered, `box-sizing: border-box`) with **Cancel / Back** buttons.
3. **Database SQLite Prepared Statement Parameterization Rule:** Parameterized placeholders (`?`) only.

---

## 5. Full-Stack Co-Development & Unified Testing Command Policy
> **MANDATORY ARCHITECTURE & DEVELOPMENT RULE:**

1. **Simultaneous Co-Development:** Frontend, Backend, and Database developed together in sync.
2. **Single Unified Test Command:**
   ```bash
   cd "/storage/emulated/0/Download/Project/Packing Orbit" && pnpm dev
   ```
   *(Or `node server/index.js`)* on port 3000.

---

## 6. Project Directory Tree Structure
```text
Packing Orbit/
├── Universal_Project_Continuity_Rules & Policies.md   # Master continuity & rules file
├── package.json                                       # Root package config & unified dev script
├── .npmrc                                             # Android storage link configuration
├── assets/                                            # Static media, logos, design files
├── client/                                            # Frontend Web Application (Mobile-friendly UI)
│   ├── index.html                                     # Mandatory Login Gate & Protected Dashboard
│   ├── style.css                                      # Standardized type scale, login gate & modal mobile styling
│   └── app.js                                         # Dynamic auth gate, session isolation & admin controller
├── server/                                            # Backend API & Business logic
│   └── index.js                                       # Unified HTTP server & API endpoints
├── database/                                          # DB schemas, migrations & local DB storage
│   ├── db.js                                          # SQLite database connection & schema
│   └── packing_orbit.db                               # Local SQLite database file (WAL mode)
└── docs/                                              # Specifications, flowcharts & guides
```

---

## 7. Date & Time Stamping Protocol (IST)
- Every single modification, feature addition, milestone completion, session pause, or session resume **must be logged** in this document under the **Changelog & Activity Log** section below.
- Timestamp format must strictly follow Indian Standard Time (IST):  
  `YYYY-MM-DD HH:MM:SS [IST]` (e.g., `2026-11-24 15:23:00 IST`).
- All versions must use Semantic Versioning (`vMAJOR.MINOR.PATCH`, e.g., `v0.1.0`).

---

## 8. Current Project State & Resume Point

- **Current Version:** `v1.28.2` (Bootstrap API + firms fix)
- **Canonical UI spec:** **SECTION 15** — READ BEFORE ANY UI / FORMATTING CHANGE. **DB model: SECTION 15.34 (Default Group = Tally-style Head — sab records Head ke under). Table scope: SECTION 15.33 (har card ke neeche fields ki table; group-wise tables sirf Ledger → Create). Final state: SECTION 15.22 (Login + Subscription developed, baaki placeholder). Dropdown rule: SECTION 15.30 (inline field-dropdown list — native picker/full-screen nahi; 15.29 override).**
- **Status:** Paused / Awaiting Next User Instructions
- **Active Phase:** Phase 5 - Core Grey Cloth Production & Packing Workflow
- **Last Action Taken:** 
  1. Converted application entry into a **Mandatory Login Gate**: opening the web app now always presents the Login form first.
  2. Dashboard, Labour roster, and audit logs are completely hidden/locked until authenticated.
  3. **Fix (v0.11.0):** Refresh no longer logs out — silent session restore via `/api/auth/me` with firm info; only manual Logout logs out.
  4. **Login Page Cleanup:** Credentials (6 Admins + 3 Labours) moved from open hint cards into a `<select>` dropdown with auto-fill; auth-card max-width fixed to `350px` per mobile modal standard.
  5. **Fix (v0.5.2):** Project header kept visible on login screen; only sidebar & backdrop are hidden until authentication.
  6. **Fix (v0.5.3):** Login page field order changed — `Select Account (Quick Login)` dropdown now appears **first**, followed by Mobile Number/Username and Password fields.
  7. **Fix (v0.5.4):** Current Login Status indicator added in header — blinking filled circle shows role (Admin / Packing Labour / Grey Cloth Party) when logged in, or "No Active Session" (grey dot) when not logged in.
  8. **Fix (v0.5.5):** Quick Account Select dropdown redesigned — proper padding, 0.85rem font size, left user icon, right dropdown arrow, focus states, optgroup styling for Admins & Labours sections.
  9. **Fix (v0.5.6):** Dropdown width constrained to `max-width: 100%` with `box-sizing: border-box`, `min-height: 44px`, font size reduced to `0.85rem`, options text with `text-overflow: ellipsis`.
  10. **Fix (v0.5.7):** Replaced native `<select>` with custom dropdown component — opens within form bounds only (max-height 260px scrollable list), never full screen. Click outside or Escape to close. Auto-fill on selection intact.
  11. **Fix (v0.5.8):** Admin dashboard compacted — admin card title 0.85rem, user banner h4 0.82rem, data table 0.75rem, table padding reduced, `white-space: nowrap` + `text-overflow: ellipsis` on all dashboard text to prevent wrapping, modal titles 0.9rem, sidebar nav 0.8rem, stats values 0.78rem.
  12. **Fix (v0.5.9):** Labour Staff Management and User Login Audit Logs cards made **collapsible/expandable** — click header to toggle, rotate arrow indicator, `white-space: nowrap` + `text-overflow: ellipsis` on titles to prevent overflow, header-actions grouped with toggle arrow.
  13. **Fix (v0.6.0):** Fixed button toggle conflict — `event.stopPropagation()` on Add Labour & Refresh buttons so clicking them doesn't trigger card collapse. Header restructured.
  14. **Fix (v0.6.1):** Header overlap fixed — `header-left` changed to `flex: 1` + `min-width: 0` + `overflow: hidden`.
  15. **Fix (v0.6.2):** Header brand name text cutting fixed — removed `min-width: 0` from `brand-name`/`brand-tagline`, replaced with `max-width: 100%`.
  16. **Fix (v0.6.3):** Header layout fixed — `header-left` set to `flex-shrink: 0`, brand-group max-width 180px, `justify-content: space-between` separates left/right sections.
  17. **Fix (v0.6.4):** Cache busting added — CSS link changed to `style.css?v=2` so browser loads fresh CSS instead of cached old version.
  18. **Fix (v0.6.5):** Header CSS completely rewritten — `header-container` has `padding: 0 0.5rem`, `header-left` and `header-right` both `flex-shrink: 0` with `gap: 0.5rem`/`0.3rem`, `brand-group` max-width `130px`, brand-name `1rem` font size, `justify-content: space-between` ensures left brand and right badges never overlap. CSS version bumped to `?v=3`.
  19. **Fix (v0.6.6) — ROOT CAUSE FOUND:** The admin card stylesheet re-declared the generic `.header-left` selector (line ~681) with `flex-direction: column; flex: 1;`, which silently overrode the header's own `.header-left` rule (row layout). This forced the menu button and brand into a column and caused the overlap the whole time. Selector scoped to `.admin-card-header .header-left`, so header `.header-left` now stays a horizontal row. Added `@media (max-width: 480px)` safety rules (brand shrinks, tagline hidden, right badge capped at 55%). CSS link bumped to `?v=4`.
  20. **Fix (v0.6.7):** The blinking **Live** status dot had disappeared from the main/landing/login-page header because the logged-out branch of `renderAppUI()` replaced the whole `#authHeaderContainer` innerHTML with only the "Protected" lock badge. Restored the `header-status` (pulsing green dot + "Live") alongside the "Protected" badge in the logged-out state. Added `#authHeaderContainer { display:flex; align-items:center; gap:0.3rem; }` so both badges sit neatly side by side. Cache-busted `style.css?v=5` and `app.js?v=5`.
  21. **Feature (v0.6.8):** Added a **Pricing** option in the header (visible to everyone, logged in or out) that opens a standalone Pricing page. Business model: **Lifetime one-time license + mandatory annual AMC (Annual Maintenance Charges)**. Two plan cards (Lifetime Subscription, Annual AMC), feature lists, renewal note, and a contact/WhatsApp CTA. Rates are **configurable** via `PRICING_CONFIG` at the top of `client/app.js` (currently placeholders `₹XX,XXX` / `₹X,XXX`). Added a Pricing item in the sidebar, a Back button to return to the previous view (login gate or dashboard), and responsive single-column layout on mobile. Cache-busted `style.css?v=6` / `app.js?v=6`; DB `system_info.version` updated to `v0.6.8`.
  22. **Feature (v0.6.9):** Added a **header tabs menu directly below the header** with 5 tabs: **Home, Download, Pricing, Help, Contacts**. Home returns to login gate (logged out) or dashboard (logged in); Pricing opens the existing Pricing page; Download, Help and Contacts are styled placeholder pages ("Coming Soon") with a Back to Home button. Contacts page shows configurable phone/email (`PRICING_CONFIG`). Active tab is highlighted, tabs scroll horizontally on mobile, and sidebar `top` offset updated to `96px` to sit below the taller header. Cache-busted `style.css?v=7` / `app.js?v=7`; DB `system_info.version` updated to `v0.6.9`.
  23. **Feature (v0.7.0) — Multi-Firm Licensing & Permanent Brand Lock:**
     - New `firms` table stores each licensed firm: firm name, owner, mobile, address, GSTIN, license type, license key, brand, fees, AMC due date, status.
     - License types: **Owner (Free ₹0)**, **Testing (Free ₹0)**, **Lifetime Purchased (paid + annual AMC)**. Owner and Testing fees are forced to 0 on the server.
     - Admin-only **Firm & License Management** card with **+ Create Firm** form: highly validated (firm/owner min 2 chars, 10-digit mobile, email format, license type whitelist, AMC date format, duplicate-mobile check), server-generated license key `PO-XXXX-XXXX-XXXX`, required brand-permanence confirmation checkbox.
     - **Original brand is permanently locked**: server ignores any client-supplied brand and always stores `system_info.app_name` with `brand_locked = 1`.
     - **License Copy / Certificate** modal for each firm, printable/save-as-PDF, always showing the original **Packing Orbit** brand, licensed firm name, license key, fees/AMC, issue date and non-transfer terms.
     - Permanent non-removable **"Powered by Packing Orbit · Original Brand — License Protected"** footer added to the application.
     - Admin-only endpoints: `GET /api/admin/firms`, `POST /api/admin/firms`, `POST /api/admin/firms/toggle-status` (activate/suspend).
     - Cache-busted `style.css?v=8` / `app.js?v=8`; DB `system_info.version` updated to `v0.7.0`.
  24. **Fix (v0.7.1):** The long **Create Firm & License** modal was cutting off its top fields because `.modal-dialog-box` had no height limit while the backdrop used flex centering. Fixed by giving `.modal-dialog-box` `max-height: calc(100dvh - 24px)` (with `100vh` fallback), `overflow-y: auto`, `overscroll-behavior: contain` and touch scrolling, and making `.modal-backdrop` scrollable. All form fields are now reachable by scrolling and nothing is hidden above the viewport. Cache-busted `style.css?v=9` / `app.js?v=9`; DB version `v0.7.1`.
  25. **Feature (v0.7.2):** Because the app is now in **paid testing** and an admin has created a firm, the login form now requires **firm selection**:
      - New **Select Firm (Paid License)** custom dropdown is the first field on the login form.
      - Public endpoint `GET /api/firms/active` returns only **active** firms (id, firm name, license type) — no license keys exposed.
      - Login now sends `firmId`; the server **requires** a valid active firm whenever any active firm exists, otherwise rejects with "Kripya pehle firm select karein."
      - Suspended/expired firms cannot be selected/used for login.
      - Selected firm is stored in `login_logs.firm_id` / `login_logs.firm_name` (DB migration added columns) and returned in the login response; the dashboard banner shows `| Firm: <name>`.
      - Cache-busted `style.css?v=10` / `app.js?v=10`; DB `system_info.version` updated to `v0.7.2`.
  26. **Feature (v0.7.3):** Admin dashboard ab sirf **ek Admin Control Panel entry card** show karta hai. Jab us card par click karte hain to alag **Admin Control Panel page** khulti hai jahan teeno developed admin cards rehte hain: **Labour Staff Management**, **User Login Audit Logs**, aur **Firm & License Management**. Panel mein **← Back to Dashboard** button hai; `openAdminControlPanel()` / `closeAdminControlPanel()` dashboard ko hide/show karte hain aur data refresh karte hain. Home tab/sidebar Dashboard click panel ko band karke dashboard par le aata hai. Cache-busted `style.css?v=11` / `app.js?v=11`; DB version `v0.7.3`.
  27. **Fix (v0.7.4):** Panel dashboard ke andar nested tha, isliye poora dashboard hide karne par panel bhi hide ho jata. Fix: `#protectedDashboard.panel-open` class approach — panel open hone par sirf dashboard chrome (banner, entry card, stats) hide hota hai aur control panel full-page view mein dikhta hai. Back/Home par class remove hokar dashboard wapas. Cache-busted `style.css?v=12` / `app.js?v=12`; DB version `v0.7.4`.
  28. **Feature (v0.7.5):** Dashboard par admin aur employee/labour cards ke **exactly upar** ek **Running Firm indicator** add kiya — **green filled blinking circle** ke saath selected firm ka naam aur license type badge (Owner/Testing/Lifetime). Login ke waqt selected firm (`user.firmName` / `licenseType`) se populate hota hai; logout ya bina firm ke hide rehta hai. Cache-busted `style.css?v=13` / `app.js?v=13`; DB version `v0.7.5`.
  29. **Refine (v0.7.6):** Running Firm indicator ko **card se heading** mein badla — koi background/border/padding box nahi. Ab yeh `<h2>` heading hai jo **Admin card ke exactly upar** dikhti hai: green blinking circle + "Running Firm:" + firm name + license type badge. Cache-busted `style.css?v=14` / `app.js?v=14`; DB version `v0.7.6`.
  30. **Fix (v0.7.7):** Running Firm heading user banner ("Firm Owner (Main Admin)" card) ke **neeche** dikh rahi thi. Heading ko dashboard ka **pehla child** bana diya — ab yeh user banner / Firm Owner (Main Admin) card ke **upar** hai, aur uske neeche Admin Control Panel card aata hai. Cache-busted `style.css?v=15` / `app.js?v=15`; DB version `v0.7.7`.
  31. **Fix (v0.7.8):** Browser purana HTML cache kar raha tha, isliye heading move hone ke baad bhi purana layout dikh raha tha. Static file server ab `Cache-Control: no-store, no-cache, must-revalidate` (HTML) aur `no-cache` (CSS/JS) headers bhejta hai, taake har reload par fresh UI mile. DB version `v0.7.8`.
  32. **Fix (v0.7.9):** Header mein "Packing Orbit" heading aur Admin status ke beech ek duplicate **Pricing** button dikh raha tha, jabki Pricing already header tabs (neeche) aur left sidebar menu mein maujood hai. Header ka Pricing button HTML se hata diya aur uski CSS (`.header-pricing-btn`, mobile overrides) bhi remove kar di — header ab sirf brand + auth status dikhata hai. Cache-busted `style.css?v=16` / `app.js?v=16`; DB version `v0.7.9`.
   33. **Feature (v0.8.0):** Admin Control Panel ko **Left sidebar menu** mein move kiya. New `syncAdminNavItem()` dynamically adds/removes the item based on `currentUser.role === "admin"`. Dashboard ke andar jo purana entry card tha woh remove kar diya gaya. APIs (`/api/admin/*`) pehle se hi server-side admin-only 401/403 guard rakhte hain. Cache-busted `style.css?v=17` / `app.js?v=17`; DB version `v0.8.0`.
   34. **Fix (v0.9.0):** Running Firm label removed; licensing font size reduced; admin cards panel-only. Cache-busted `style.css?v=18` / `app.js?v=18`; DB version `v0.9.0`.
   35. **Fix (v0.10.0):** Firm Owner (Main Admin) banner card removed from dashboard; Logout moved into header pill; logout delegation on `#authHeaderContainer`. Cache-busted `style.css?v=19` / `app.js?v=19`; DB version `v0.10.0`.
   36. **Fix (v0.11.0):** Refresh par logout na ho — silent session restore via `/api/auth/me` (with firm info) added in `initMandatoryAuthGate`; server `/api/auth/me` updated to return firmName/licenseType. Cache-busted `style.css?v=20` / `app.js?v=20`; DB version `v0.11.0`.
   37. **Feature (v0.12.0):** Customer Registration — admin-only `/api/customers/register` (with firm binding), new `/api/admin/customers` list, Admin UI **+ Register Customer** modal + customer list inside Firm & License Management card. Cache-busted `style.css?v=21` / `app.js?v=21`; DB version `v0.12.0`.
   38. **Feature/Polish (v0.13.0 - v0.29.0):** Ledger Create/Edit/Delete + child-record checks; Inward module (searchable dropdowns, bale boxes, DD-MM-YYYY date, auto serial Inward No., Total Takha, WhatsApp direct-share via APK native bridge); Inward/Outward placeholders; Transportation Details (Add Transport); Firm Customer Edit/Alter; Inward Badge final design (638x1011 300 DPI, dark-green header + full-width footer, black QR, hollow bale boxes, cyan Bales + green Total Takha, real JPG signature, 7-point Terms & Conditions). Cache-busted style.css?v=77 / app.js?v=77; DB version v0.29.0.
   39. **Feature/Polish (v0.30.0 - v0.51.0):** Login redesign (role tabs, FY/Week real fields, Subscriptions, compact cards), sidebar rebuild (Support & Help), Ledger/Inward badge-style compact cards, Roto spelling, rectangle ink stamp with tilt and dots, APK native direct WhatsApp share + GitHub build, local-mode API routing. Cache-busted style.css?v=109 / app.js?v=109; DB version v0.51.0.
   40. **Canonical UI Spec (v0.30.0 - v0.58.0):** Login redesign, sidebar order/toggles, Ledger/Inward cards, badge final design, stamp, signature, T&C, share rules, permissions — all documented in **Section 15**. Cache-busted style.css?v=121 / app.js?v=121; DB version v0.62.1.
- **Exact Resume Point:** Phase 5 - Malegaon Grey Cloth Taka Entry & Bale Packing Workflow.

---

## 9. Versioning & Milestone Roadmap

| Version | Status | Milestone Description | Target Date |
| :--- | :--- | :--- | :--- |
| `v0.0.1` | **Completed** | Continuity rules file created and initialized | 2026-11-23 |
| `v0.0.2` | **Completed** | Malegaon Powerloom business terminology & domain policies added | 2026-11-23 |
| `v0.0.3` | **Completed** | Clean base directory structure created | 2026-11-23 |
| `v0.0.4` | **Completed** | Full-Stack co-development policy & single unified test command rule added | 2026-11-23 |
| `v0.1.0` | **Completed** | Landing page header, logo placeholder space, SQLite DB & API | 2026-11-24 |
| `v0.2.0` | **Completed** | Left side menu bar with dynamic 'Dashboard' placeholder | 2026-11-24 |
| `v0.2.1` | **Completed** | Slogan lowercase/thin font + A4 portrait print/report typography scale system | 2026-11-24 |
| `v0.2.2` | **Completed** | Fixed header text break & sidebar drawer alignment | 2026-11-24 |
| `v0.3.0` | **Completed** | Option A Unified Authentication Foundation | 2026-11-24 |
| `v0.4.0` | **Completed** | Header overlap fixed, Labour management & IST Audit logs | 2026-11-24 |
| `v0.4.1` | **Completed** | 6 Admins enabled (admin + admin1-admin5), 3 Labours, Customer test & clear protocol | 2026-11-24 |
| `v0.4.2` | **Completed** | Cleaned hero clutter & fixed mobile modal sizing with Back buttons | 2026-11-24 |
| `v0.4.3` | **Completed** | SQLite syntax bug fixed & live labour replacement verified (Shahzad Raja) | 2026-11-24 |
| `v0.5.0` | **Completed** | Mandatory Login Gate on application launch (All roles must login first) | 2026-11-24 |
| `v0.5.1` | **Completed** | Login page cleanup: credentials moved to dropdown, auth-card max-width 350px | 2026-11-24 |
| `v0.5.2` | **Completed** | Login page header restored (visible on login screen); only sidebar & backdrop hidden until auth | 2026-11-24 |
| `v0.5.3` | **Completed** | Login page field order: Quick Login dropdown first, then identifier & password | 2026-11-24 |
| `v0.5.4` | **Completed** | Login status indicator: blinking filled circle shows role (Admin / Labour / Customer) when logged in | 2026-11-24 |
| `v0.5.5` | **Completed** | Quick Account Select dropdown redesigned: 0.9rem font, user icon, dropdown arrow, focus states | 2026-11-24 |
| `v0.5.6` | **Completed** | Dropdown width fixed: max-width 100%, min-height 44px, text-overflow ellipsis — no more mobile screen overflow | 2026-11-24 |
| `v0.5.7` | **Completed** | Custom dropdown replaces native select — opens within form bounds only, never full screen | 2026-11-24 |
| `v0.5.8` | **Completed** | Admin dashboard compact typography — no text wrapping, smaller fonts throughout | 2026-11-24 |
| `v0.5.9` | **Completed** | Collapsible admin cards — Labour & Audit Logs toggle with arrow indicator | 2026-11-24 |
| `v0.6.0` | **Completed** | Collapsible cards fixed — button conflict resolved, header text overflow fixed | 2026-11-24 |
| `v0.6.1` | **Completed** | Header overlap fix — "Packing Orbit" brand name no longer overlaps with Protected badge | 2026-11-24 |
| `v0.6.2` | **Completed** | Header brand name text cutting fixed — full "Packing Orbit" displays correctly | 2026-11-24 |
| `v0.6.3` | **Completed** | Header layout fixed — Brand name above menu toggle, Protected badge on far right, no overlap | 2026-11-24 |
| `v0.6.4` | **Completed** | Cache busting — CSS link `style.css?v=2` forces browser to load fresh CSS | 2026-11-24 |
| `v0.6.5` | **Completed** | Header CSS rewritten — brand max-width 130px, header padding added, CSS v3 | 2026-11-24 |
| `v0.6.6` | **Completed** | Header root cause fixed — `.header-left` admin-card selector collision resolved, mobile safety media query, CSS v4 | 2026-11-24 |
| `v0.6.7` | **Completed** | Live blinking status restored on login/landing header alongside Protected badge, CSS/JS v5 | 2026-11-24 |
| `v0.6.8` | **Completed** | Header Pricing option + standalone Pricing page: Lifetime license + annual AMC, configurable rates, CSS/JS v6 | 2026-11-24 |
| `v0.6.9` | **Completed** | Header tabs menu below header: Home / Download / Pricing / Help / Contacts (3 placeholders), CSS/JS v7 | 2026-11-24 |
| `v0.7.0` | **Completed** | Multi-firm licensing: Owner/Testing free, Lifetime paid + AMC, permanent brand lock, license certificate, CSS/JS v8 | 2026-11-24 |
| `v0.7.1` | **Completed** | Modal scroll fix — long Firm License form max-height + scroll, top fields no longer hidden, CSS/JS v9 | 2026-11-24 |
| `v0.7.2` | **Completed** | Login firm selection — active paid license required, firm logged with login, CSS/JS v10 | 2026-11-24 |
| `v0.7.3` | **Completed** | Admin Control Panel — single entry card on dashboard, three admin cards inside panel, CSS/JS v11 | 2026-11-24 |
| `v0.7.4` | **Completed** | Control Panel nesting fix — panel-open class, clean full-page panel view, CSS/JS v12 | 2026-11-24 |
| `v0.7.5` | **Completed** | Running firm indicator — green blinking circle + firm name/type above admin & labour cards, CSS/JS v13 | 2026-11-24 |
| `v0.7.6` | **Completed** | Running firm as heading (no card) above Admin card, CSS/JS v14 | 2026-11-24 |
| `v0.7.7` | **Completed** | Running firm heading moved to top, above Firm Owner (Main Admin) banner/card, CSS/JS v15 | 2026-11-24 |
| `v0.7.8` | **Completed** | No-cache static headers — fresh UI on every reload, no stale browser cache | 2026-11-24 |
| `v0.7.9` | **Completed** | Header cleanup — duplicate Pricing button removed from header (kept in tabs + sidebar), CSS/JS v16 | 2026-11-24 |
| `v0.8.0` | **Completed** | Admin Control Panel moved to left sidebar menu (admin-only nav item), entry card removed, server APIs already admin-guarded, CSS/JS v17 | 2026-11-24 |
| `v0.9.0` | **Completed** | Running Firm label removed + licensing font size reduced, admin cards panel-only, CSS/JS v18 | 2026-11-24 |
| `v0.10.0` | **Completed** | Firm Owner (Main Admin) banner card removed from dashboard; Logout moved into header pill, CSS/JS v19 | 2026-11-24 |
| `v0.11.0` | **Completed** | Session restore on refresh via /api/auth/me (silent), no auto-logout, CSS/JS v20 | 2026-11-24 |
| `v0.12.0` | **Completed** | Customer Registration — admin-only /api/customers/register (+ firm link), /api/admin/customers list, "+ Register Customer" modal + list in Firm card, CSS/JS v21 | 2026-11-25 |
| `v0.13.0` | **Completed** | Firm Customer Registration tab added inside Login form + JS wiring, CSS/JS v22, DB version `v0.13.0` | 2026-11-25 |
| `v0.14.0` | **Completed** | Customer registration admin-only check removed — license holder/app user can register customers from their device | 2026-11-25 |
| `v0.14.1` | **Completed** | Login fix — customer registration panel moved outside login form, JS validation, admin/employee login restored, CSS/JS v23 | 2026-11-25 |
| `v0.15.0` | **Completed** | Firm Customer Registration completely removed from backend/database/frontend (pending redesign after discussion), CSS/JS v24 | 2026-11-25 |
| `v0.15.1` | **Completed** | Architecture discussion documented — firm-scoped customer model, cloud/VPS + direct APK decision, cloud-ready development order | 2026-11-25 |
| `v0.15.2` | **Completed** | Decision logged — banking-style admin-only customer registration, mobile number as login ID, no documents | 2026-11-25 |
| `v0.15.3` | **Completed** | PIN policy logged — auto-generated PIN stored in DB, admin-visible, no reset/forgot-password system | 2026-11-25 |
| `v0.16.0` | **Completed** | Step 1 implemented — admin-only firm customer registration, auto PIN stored & visible, firm-bound customer login, CSS/JS v25 | 2026-11-25 |
| `v0.16.1` | **Completed** | Customer registration + customer login testing guide documented in Section 12 | 2026-11-25 |
| `v0.16.2` | **Completed** | Ledger placeholder — sidebar menu between Dashboard and Pricing + Coming Soon page, CSS/JS v26 | 2026-11-26 |
| `v0.16.3` | **Completed** | Ledger + all future sub-menus admin-only (dynamic role sync, switchTab guard), CSS/JS v27 | 2026-11-26 |
| `v0.16.4` | **Completed** | Ledger sub-menu placeholders — Create, Edit/Alter, Delete + Coming Soon pages, CSS/JS v28 | 2026-11-26 |
| `v0.17.0` | **Completed** | Ledger Create implemented — ledger_entries table, admin-only API, searchable customer dropdown + required fields, CSS/JS v29 | 2026-11-26 |
| `v0.18.0` | **Completed** | Ledger Edit/Alter + Delete activated — firm-scoped list/update/delete APIs + UI tables/forms, CSS/JS v30 | 2026-11-26 |
| `v0.19.0` | **Completed** | Ledger child-record checks — ledger_records table, edit keeps records linked, delete blocked if records exist, CSS/JS v31 | 2026-11-26 |
| `v0.20.0` | **Completed** | Inward + Outward admin-only placeholder menus between Ledger and Pricing, CSS/JS v32 | 2026-11-26 |
| `v0.20.1` | **Completed** | Inward/Outward access extended to Admin + Employee (Labour), CSS/JS v33 | 2026-11-26 |
| `v0.21.0` | **Completed** | Transportation Detail card + Add Transport (Outward), transports table + admin APIs, CSS/JS v34 | 2026-11-26 |
| `v0.22.0` | **Completed** | Inward module — 5 searchable dropdowns from Ledger data + Bale Numbers 1-30, inward_entries table + APIs, CSS/JS v35 | 2026-11-26 |
| `v0.22.1` | **Completed** | Inward dropdown overlap/selection fix — active z-index 1000, compact list, click isolation, CSS/JS v36 | 2026-11-26 |
| `v0.23.0` | **Completed** | Inward bales multi-entry (1-30) + inward_bales table + auto Inward No./Date-Time + saved list, CSS/JS v37 | 2026-11-26 |
| `v0.23.1` | **Completed** | Inward bale fast mode — Enter adds next row, comma-separated auto-split, CSS/JS v38 | 2026-11-26 |
| `v0.23.2` | **Completed** | Bale inputs get `inputmode="numeric"` for mobile keypad (alphanumeric still allowed), CSS/JS v39 | 2026-11-26 |
| `v0.23.3` | **Completed** | Bale inputs in compact grid — 5 per row desktop / 3 tablet / 2 mobile, shorter form, CSS/JS v40 | 2026-11-26 |
| `v0.23.4` | **Completed** | Bale inputs fixed 68px compact boxes, maxlength 12, flex-wrap for 8-10 per line, CSS/JS v41 | 2026-11-26 |
| `v0.24.0` | **Completed** | Inward total takha from ledger (bales × takha) + Token/Takha/Total columns in list, CSS/JS v42 | 2026-11-26 |
| `v0.24.1` | **Completed** | Total Takha as readonly incremental text box; Takha-per-bale display removed, CSS/JS v43 | 2026-11-26 |
| `v0.24.2` | **Completed** | Inward No. `IN-DDMMYYYY-XXXX` + date/time `DDMMYYYY hh:mm:ss AM/PM`, CSS/JS v44 | 2026-11-26 |
| `v0.24.3` | **Completed** | Inward No. trailing part now daily serial 0001, 0002... (no random), CSS/JS v45 | 2026-11-26 |
| `v0.25.0` | **Completed** | Firm registered customer Edit/Alter — admin-only update API + Edit modal, CSS/JS v46 | 2026-11-26 |
| `v0.25.1` | **Completed** | Inward WhatsApp share — per-row Share button + share-after-save, wa.me deep link, CSS/JS v47 | 2026-11-26 |
| `v0.25.2` | **Completed** | WhatsApp share message me packing firm name added (brand retained), CSS/JS v48 | 2026-11-26 |
| `v0.25.3` | **Completed** | Inward share as non-editable PNG image badge (canvas) via navigator.share + download fallback, CSS/JS v49 | 2026-11-26 |
| `v0.25.4` | **Completed** | Per-record QR embedded in inward badge image (offline qrcode.js), CSS/JS v50 | 2026-11-26 |
| `v0.25.5` | **Completed** | QR moved to badge header top-right; share opens customer WhatsApp chat directly (image clipboard + wa.me), CSS/JS v51 | 2026-11-26 |
| `v0.25.6` | **Completed** | Badge image share fixed — native Web Share with PNG file is primary, wa.me text only fallback, CSS/JS v52 | 2026-11-26 |
| `v0.25.7` | **Completed** | Search-free share — direct customer wa.me chat + badge image clipboard/download; native jid auto-attach planned for APK, CSS/JS v53 | 2026-11-26 |
| `v0.25.8` | **Completed** | Capacitor Android project + native WhatsApp jid/image bridge + GitHub Actions APK build/release, CSS/JS v54 | 2026-11-26 |
| `v0.25.9` | **Completed** | No download, image-only share — native APK bridge first, Web Share image fallback, text-only wa.me removed, CSS/JS v55 | 2026-11-26 |
| `v0.26.0` | **Completed** | APK local assets mode + API base to phone server + cleartext traffic — no hosting needed for direct customer image share, CSS/JS v56 | 2026-11-26 |
| `v0.26.1` | **Completed** | Clarified local APK stage vs cloud/VPS buyer stage in Section 11.9 | 2026-11-26 |
| `v0.26.2` | **Completed** | GitHub Actions fix — use preinstalled Android SDK, remove setup-android action | 2026-11-26 |
| `v0.27.0` | **Completed** | Badge 638x1011 px 300 DPI white theme, colored header with white brand text, CSS/JS v57 | 2026-11-26 |
| `v0.27.1` | **Completed** | Badge rounded corners (radius 28), CSS/JS v58 | 2026-11-26 |
| `v0.27.2` | **Completed** | Badge header gap minimal, QR 140px standard black at top-right, CSS/JS v59 | 2026-11-26 |
| `v0.27.3` | **Completed** | Header gap 22px, QR 200px stretched left/down, CSS/JS v60 | 2026-11-26 |
| `v0.27.4` | **Completed** | Share caption removed, centered headings/footer, licensed-firm watermark, CSS/JS v61 | 2026-11-26 |
| `v0.27.5` | **Completed** | Inward date `DD-MM-YYYY`, reduced badge line spacing, wider value column, CSS/JS v62 | 2026-11-26 |
| `v0.27.6` | **Completed** | Badge minimal field spacing, bale numbers in two clear lines at bold 26px, CSS/JS v63 | 2026-11-27 |
| `v0.27.7` | **Completed** | Reduced Bales→Bale Numbers gap, bale values aligned at x=240, CSS/JS v64 | 2026-11-27 |
| `v0.27.8` | **Completed** | Bales highlight row (cyan) above Total Takha with right-aligned output, CSS/JS v65 | 2026-11-27 |
| `v0.27.9` | **Completed** | Bale numbers in hollow boxes + Authorised Signatory with cursive digital sign, CSS/JS v66 | 2026-11-27 |
| `v0.28.0` | **Completed** | Human-style handwritten signature with cursive font, loop and underline flourish, CSS/JS v67 | 2026-11-27 |
| `v0.28.1` | **Completed** | Tiny low-contrast scribble signature, Authorised Signatory at box bottom-right, CSS/JS v68 | 2026-11-27 |
| `v0.28.2` | **Completed** | Scribble removed; firm [Admin1] placeholder + optional client/signature.jpg image + Authorised Signatory, CSS/JS v69 | 2026-11-27 |
| `v0.28.3` | **Completed** | Real handwritten JPG signature integrated in badge with aspect ratio, CSS/JS v70 | 2026-11-27 |
| `v0.28.4` | **Completed** | Badge Quality field shows Type + Quality combined (e.g. PC 62 x 42), CSS/JS v71 | 2026-11-27 |
| `v0.28.5` | **Completed** | Signatory stamping shifted to outer box bottom-right corner, CSS/JS v72 | 2026-11-27 |
| `v0.28.6` | **Completed** | Professional Terms & Conditions placeholder beside signatory block, CSS/JS v73 | 2026-11-27 |
| `v0.28.7` | **Completed** | Terms wording (must be) + 3 new dispatch/risk/damage conditions, CSS/JS v74 | 2026-11-27 |
| `v0.28.8` | **Completed** | Condition 7: godown charge applicable for >10 days late dispatch, CSS/JS v75 | 2026-11-27 |
| `v0.28.9` | **Completed** | Badge footer dark green compact patch with white text, CSS/JS v76 | 2026-11-27 |
| `v0.29.0` | **Completed** | Footer full-width borderless dark green bar with white text, CSS/JS v77 | 2026-11-27 |
| `v0.29.1` | **Completed** | Login page header + tab menu hidden; shown again after login, CSS/JS v78 | 2026-11-27 |
| `v0.29.2` | **Completed** | Packing Orbit brand text moved above login card, card title only "Sign In", CSS/JS v79 | 2026-11-27 |
| `v0.29.3` | **Completed** | Login lock icon + subtitle removed, thin Sign In font, CSS/JS v80 | 2026-11-27 |
| `v0.29.4` | **Completed** | Fixed-width login header bar with single separator line and right-corner Subscriptions button, CSS/JS v81 | 2026-11-27 |
| `v0.29.5` | **Completed** | Login header half width, full-page-width separator line, firm hint text removed, CSS/JS v82 | 2026-11-27 |
| `v0.29.6` | **Completed** | Login header height 52px -> 28px (width 175px unchanged), CSS/JS v83 | 2026-11-27 |
| `v0.29.7` | **Completed** | Login header height 22px, brand/button balanced sizing, left/right corners, CSS/JS v84 | 2026-11-27 |
| `v0.29.8` | **Completed** | Brand left corner + Subscriptions right corner with max-fit font sizes, CSS/JS v85 | 2026-11-27 |
| `v0.29.9` | **Completed** | Header full-width (420px max), overlap fixed, brand left + Subscriptions right, CSS/JS v86 | 2026-11-27 |
| `v0.30.0` | **Completed** | Header height 44px, vertical center, brand 1.1rem + 18px icon, CSS/JS v87 | 2026-11-27 |
| `v0.31.0` | **Completed** | Pricing menu removed from tabs + sidebar, available only via Subscriptions button, CSS/JS v88 | 2026-11-27 |
| `v0.32.0` | **Completed** | Login page role tabs (Admin/Employees/Customer/Subscribers) below header line, CSS/JS v89 | 2026-11-27 |
| `v0.33.0` | **Completed** | Role-specific login flows under each tab, CSS/JS v90 | 2026-11-27 |
| `v0.34.0` | **Completed** | Inward badge stamp seal (circular VERIFIED seal), CSS/JS v91 | 2026-11-27 |
| `v0.35.0` | **Completed** | Ink-pad red seal with corrected text, placed between Terms and Authorised Signatory, CSS/JS v92 | 2026-11-27 |
| `v0.36.0` | **Completed** | Rectangle ink stamp replacing circular seal (no text overlap), CSS/JS v93 | 2026-11-27 |
| `v0.36.1` | **Completed** | Stamp tilted 16 degrees around its center, CSS/JS v94 | 2026-11-27 |
| `v0.37.0` | **Completed** | Right-edge pivot, ink-spread speckles, raised lower border, CSS/JS v95 | 2026-11-27 |
| `v0.38.0` | **Completed** | Login FY + Monday-Saturday week info with configurable extended end dates, CSS/JS v96 | 2026-11-27 |
| `v0.39.0` | **Completed** | FY/Week as real data fields in login card, stored in login_logs + inward_entries, CSS/JS v97 | 2026-11-28 |
| `v0.40.0` | **Completed** | Week Start/End disabled, admin-only pencil edit for festival-extended Week End, CSS/JS v98 | 2026-11-28 |
| `v0.41.0` | **Completed** | Login card title per role (Admin/Employees/Customer/Subscribers), CSS/JS v99 | 2026-11-28 |
| `v0.42.0` | **Completed** | FY/Week fields hidden on Subscriber login card only, CSS/JS v100 | 2026-11-28 |
| `v0.43.0` | **Completed** | FY custom dropdown like Firm select, short format 2024-25, CSS/JS v101 | 2026-11-28 |
| `v0.44.0` | **Completed** | Compact login cards — reduced padding/gaps/input heights to fit screen without scrolling, CSS/JS v102 | 2026-11-28 |
| `v0.45.0` | **Completed** | Header tab menu removed; Download + Contacts moved to left sidebar, CSS/JS v103 | 2026-11-29 |
| `v0.46.0` | **Completed** | Download + Contacts merged into Support & Help above Admin Control Panel, CSS/JS v104 | 2026-11-29 |
| `v0.47.0` | **Completed** | Compact Ledger Create card — reduced padding/gaps/heights to fit screen, CSS/JS v105 | 2026-11-29 |
| `v0.48.0` | **Completed** | Ledger Create top-left badge, small plus icon, inline Type chips, CSS/JS v106 | 2026-11-29 |
| `v0.49.0` | **Completed** | Type spelling Roti -> Roto (UI), server normalization for DB compatibility, CSS/JS v107 | 2026-11-29 |
| `v0.50.0` | **Completed** | Compact Inward card — reduced padding/gaps/heights to fit screen, CSS/JS v108 | 2026-11-29 |
| `v0.51.0` | **Completed** | Inward top-left badge + small icon like Ledger Create, reduced top space, CSS/JS v109 | 2026-11-29 |
| `v0.52.0` | **Completed** | Sidebar closes on tap anywhere outside (right-side empty area), CSS/JS v110 | 2026-11-29 |
| `v0.53.0` | **Completed** | Transactions parent menu with Inward/Outward sub-menus, CSS/JS v111 | 2026-11-29 |
| `v0.54.0` | **Completed** | Transactions above Support & Help; Ledger toggle no longer closes sidebar, CSS/JS v112 | 2026-11-29 |
| `v0.55.0` | **Completed** | Left blue accent bar on active sub-menu items (Ledger + Transactions), CSS/JS v113 | 2026-11-29 |
| `v0.56.0` | **Completed** | All Soon/Coming Soon placeholder texts and nav-soon CSS removed, CSS/JS v114 | 2026-11-29 |
| `v0.57.0` | **Completed** | Transactions parent active state (left blue bar) on tap, CSS/JS v115 | 2026-11-29 |
| `v0.58.0` | **Completed** | Sub-menus default collapsed; Admin panel hides all other pages to avoid overlap, CSS/JS v116 | 2026-11-29 |

---

## 10. Changelog & Activity Log (IST)

### [2026-12-08 12:41:33 IST] - v1.28.2
- **Session:** Slow tunnel ke liye single bootstrap API + firms bug fix.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: doosre phone par login IDs/firm nahi aa rahe (slow tunnel, 6-7 alag API calls).
  - Naya public `GET /api/bootstrap` — ek hi call me info, firms, admins, employees, customers, license, financial, menus.
  - Client boot ke baad bootstrap preload; `loadFirmOptions`, `loadQuickLoginOptions`, `loadFinancialContext`, `initSystemInfo`, `loadLicenseStatus`, `initNavigation` ab bootstrap cache use karte hain (fallback purani API).
  - Bug fix: bootstrap firms query `is_active=1` galat tha (firms table me wo column nahi) — `status='active'` kiya; ab Hans Packing Firm + 6 admins + 1 employee + 5 customers ek hi response me.
  - Verify: local + tunnel dono par bootstrap sahi, DB v1.28.2.
  - Rule **Section 15.75** update.
  - Cache-busted `style.css?v=314` / `app.js?v=314`.
  - Bumped version to `v1.28.2`.
### [2026-12-08 12:16:21 IST] - v1.28.1
- **Session:** Boot screen me Cloud Server URL connect option.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Doosre phone par APK local mode me `127.0.0.1` dhundti hai aur boot screen login page ko block kar deta tha — Cloud URL daalne ka mauka nahi milta tha.
  - Boot overlay me ab **Cloud Server URL** input + **Connect** button (sirf local fail par dikhta hai) — yahan se URL save karke app reload.
  - Retry/Termux buttons bhi rahe.
  - Verify: served HTML me boot cloud box, local 200, tunnel 200, DB v1.28.1.
  - Rule **Section 15.75** update.
  - Cache-busted `style.css?v=313` / `app.js?v=313`.
  - Bumped version to `v1.28.1`.
### [2026-12-08 10:29:26 IST] - v1.28.0
- **Session:** Cloud-ready APK — configurable server URL.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - MainActivity: SharedPreferences `server_url`, native bridge `setServerUrl/getServerUrl`; saved URL par app hosted web assets load karta hai (UI updates bina APK rebuild ke). Empty = local Termux server.
  - Login page me **Cloud Server URL** input + "Set & Reload" — URL save karke app reload.
  - Fetch wrapper: saved cloud URL > local 127.0.0.1 > same-origin (hosted browser).
  - Is se ek APK admins/employees/customers/subscribers sab ke liye cloud server par chal sakti hai; final Play Store build me DEFAULT_SERVER_URL set karna hai.
  - Verify: served HTML me cloud field, JS base logic, `/api/info` 200, DB v1.28.0.
  - Rule **Section 15.75** me record.
  - Cache-busted `style.css?v=312` / `app.js?v=312`.
  - Bumped version to `v1.28.0`.
### [2026-12-08 09:25:13 IST] - v1.27.5
- **Session:** Customer header details font + address wrap.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Customer Name / Address / Mobile lines ka font 8 → 7.
  - Address ab `splitTextToSize(..., 90mm)` se multiple lines me wrap; line count ke hisaab se headerBottom shift — next lines/table se overlap nahi.
  - Verify: Node test me long address 3 lines me wrap, valid PDF; `/api/info` 200, DB v1.27.5.
  - Rule **Section 15.73** update.
  - Cache-busted `style.css?v=310` / `app.js?v=310`.
  - Bumped version to `v1.27.5`.
### [2026-12-08 09:12:52 IST] - v1.27.4
- **Session:** Customer E-Statement header me customer details.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Customer ke E-Statement header me Packing Firm details ke baad left side par: `Customer Name:`, `Address:`, `Mobile:` (registered customer ke data se).
  - Header line aur report start uske neeche shift kiye taaki overlap na ho (admin header waise hi).
  - Verify: served JS me customer block, `/api/info` 200, DB v1.27.4.
  - Rule **Section 15.73** update.
  - Cache-busted `style.css?v=309` / `app.js?v=309`.
  - Bumped version to `v1.27.4`.
### [2026-12-08 08:59:52 IST] - v1.27.3
- **Session:** Customer Edit/Alter me Address field.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: existing customers ke liye Address Edit modal me bhi hona chahiye.
  - Edit Customer modal me Address textarea (Under ke baad), open par current address populate, save par update API ko bheja jata hai (server pehle se handle karta hai).
  - Verify: served JS me editCustomerAddress (populate + submit), `/api/info` 200, DB v1.27.3.
  - Rule **Section 15.74** update.
  - Cache-busted `style.css?v=308` / `app.js?v=308`.
  - Bumped version to `v1.27.3`.
### [2026-12-08 08:35:21 IST] - v1.27.2
- **Session:** Customer Registration me Address field.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Admin Control Panel → Customer Registration me **Address** textarea (complete address) **Under** ke turant baad add.
  - DB `customers.address TEXT` (fresh schema + migration).
  - Server POST/PUT customer me address save; GET me address return.
  - Verify: served HTML/JS me field, DB column `TEXT`, `/api/info` 200, v1.27.2.
  - Rule **Section 15.74** me record.
  - Cache-busted `style.css?v=307` / `app.js?v=307`.
  - Bumped version to `v1.27.2`.
### [2026-12-08 08:09:38 IST] - v1.27.1
- **Session:** Customer E-Statement me Bale Numbers fix.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: customer report ke Inwarded Data me Bale Numbers "-" dikhte the.
  - Root cause: `/api/customer/statement` inward query me `bale_numbers` field nahi tha.
  - Fix: query me `GROUP_CONCAT(inward_bales.bale_number)` add.
  - Verify: Rajkamal ke 4 inward records me ab bales (1-5, 101-105, 501-510, 700-709) print; `/api/info` 200, DB v1.27.1.
  - Rule **Section 15.73** update.
  - Cache-busted `style.css?v=306` / `app.js?v=306`.
  - Bumped version to `v1.27.1`.
### [2026-12-08 07:56:39 IST] - v1.27.0
- **Session:** Customer ke liye apna E-Statement (bank-style).
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Registered Customer apne login se Reports → E-Statement khol sakta hai; sirf uska apna data.
  - Naya API `GET /api/customer/statement` — customer-only; mobile number se customer record, uske inward/outward/trips + firm name/address. Admin call par 403.
  - `getAuthUser()` ab `firm_id` bhi deta hai.
  - Client: customer ke liye alag data branch; Reports menu customer ko dikhta hai (sirf E-Statement submenu), switchTab access customer ke liye.
  - Verify: Rajkamal login se API: 4 inward, 5 outward, 5 trips, firm Hans Packing Firm; admin 403; `/api/info` 200, DB v1.27.0.
  - Rule **Section 15.71** me customer scope add.
  - Cache-busted `style.css?v=305` / `app.js?v=305`.
  - Bumped version to `v1.27.0`.
### [2026-12-08 07:41:22 IST] - v1.26.5
- **Session:** E-Statement tables hamesha ascending date wise.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: report tables always ascending date me rahein, rule mandatory mark karo.
  - `byDateAsc()` se inward aur outward dono arrays ko date (dd-mm-yyyy → yyyy-mm-dd) ke hisaab se sort; tie par id ascending.
  - Rule **Section 15.71** me MANDATORY mark kiya gaya.
  - Verify: served JS me sort helper, `/api/info` 200, DB v1.26.5.
  - Cache-busted `style.css?v=304` / `app.js?v=304`.
  - Bumped version to `v1.26.5`.
### [2026-12-07 23:25:11 IST] - v1.26.4
- **Session:** Closing/Balance line underline ke neeche.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Underline ko text ke turant neeche (y+3) kiya aur uske baad 7mm gap — Closing/Balance Bales ab line ke neeche, value ke saath overlap nahi.
  - Verify: served JS me `lineAfter ? 7`, `/api/info` 200, DB v1.26.4.
  - Rule **Section 15.71** update.
  - Cache-busted `style.css?v=303` / `app.js?v=303`.
  - Bumped version to `v1.26.4`.
### [2026-12-07 23:15:47 IST] - v1.26.3
- **Session:** BALANCE section line overlap fix.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: balance lines overlap ho rahi hain — proper line spacing chahiye.
  - 9pt font ke liye 2.5mm gap kam tha; ab har line ke baad 4.5mm, title ke baad 5mm, underline line ke andar shift.
  - Verify: served JS me `y += 4.5`, `/api/info` 200, DB v1.26.3.
  - Rule **Section 15.71** update.
  - Cache-busted `style.css?v=302` / `app.js?v=302`.
  - Bumped version to `v1.26.3`.
### [2026-12-07 23:06:49 IST] - v1.26.2
- **Session:** BALANCE block formatting + opening balance logic.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - BALANCE ab proper rows me: Opening Balance Bales, Total Inwarded Bales, Total Outwarded Bales, underline, Closing/Balance Bales — values right aligned, 0.75 line spacing.
  - Opening Balance = selected period se pehle ki saari inward bales − outward bales (previous date ka closing).
  - Closing = Opening + Total Inward − Total Outward.
  - Verify: served JS me naya block, `/api/info` 200, DB v1.26.2.
  - Rule **Section 15.71** update.
  - Cache-busted `style.css?v=301` / `app.js?v=301`.
  - Bumped version to `v1.26.2`.
### [2026-12-07 22:27:08 IST] - v1.26.1
- **Session:** Coloured header patches in E-Statement tables.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - `pdfBankTable` me optional `headColor` param; patch fill + white bold text + matching border.
  - Inwarded Data table header = dark green `[6,95,70]`, Outwarded Data table header = dark red `[153,27,27]`.
  - Data rows/grid lines waise hi.
  - Verify: Node me valid `%PDF-1.3`, dono colored heads test kiye, `/api/info` 200, DB v1.26.1.
  - Rule **Section 15.71** update.
  - Cache-busted `style.css?v=300` / `app.js?v=300`.
  - Bumped version to `v1.26.1`.
### [2026-12-07 22:13:05 IST] - v1.26.0
- **Session:** Inward/Outward numbering financial-year based.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: nayi date par number 0001 se restart ho jata hai — FY start me 0001, 31 March tak continue, next FY se naya 0001.
  - Naya format: `IN-2026-27-0001`, `OUT-2026-27-0001`. `financialYearLabel()` April-March ke hisaab se.
  - `nextFySerial()` poore FY ke records se max serial nikalta hai — date badalne par reset nahi.
  - One-time migration `renumberRecordsToFinancialYear()` startup par chal kar purane date-based numbers ko FY sequence me badalta hai (unique index safe two-phase).
  - Verify: saare 9 inward + 9 outward records ab `IN/OUT-2026-27-0001..0009`; server 200, data safe.
  - Rule **Section 15.72** me record.
  - Cache-busted `style.css?v=299` / `app.js?v=299`.
  - Bumped version to `v1.26.0`.
### [2026-12-07 21:39:25 IST] - v1.25.9
- **Session:** Table headings vertically centered.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Dono tables ke header cell (top y, bottom y+7) me heading text baseline y+5 se y+4.75 kiya — 7pt font ke liye text center ab exactly cell center (3.5mm) par.
  - Verify: Node me valid `%PDF-1.3`, `/api/info` 200, DB v1.25.9.
  - Rule **Section 15.71** update.
  - Cache-busted `style.css?v=298` / `app.js?v=298`.
  - Bumped version to `v1.25.9`.
### [2026-12-07 21:23:07 IST] - v1.25.8
- **Session:** PO icon branding + header spacing.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - "PO" icon box me font 5 → 7, bold, horizontally/vertically center.
  - "PACKING ORBIT" text icon ke qareeb (M+11 → M+9).
  - Header line aur "Inwarded Data" ke beech spacing 2.5mm → 5mm (double).
  - Verify: Node me valid `%PDF-1.3`, `/api/info` 200, DB v1.25.8.
  - Rule **Section 15.71** update.
  - Cache-busted `style.css?v=297` / `app.js?v=297`.
  - Bumped version to `v1.25.8`.
### [2026-12-07 21:09:55 IST] - v1.25.7
- **Session:** Report me dark red Packing Orbit brand icon.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - "PACKING ORBIT" text ke left me dark red (#7f1d1d) rounded icon with white "PO" initials.
  - Text ab icon ke baad (M+11) — overlap nahi.
  - Verify: Node me valid `%PDF-1.3`, `/api/info` 200, DB v1.25.7.
  - Rule **Section 15.71** update.
  - Cache-busted `style.css?v=296` / `app.js?v=296`.
  - Bumped version to `v1.25.7`.
### [2026-12-07 21:01:58 IST] - v1.25.6
- **Session:** E-Statement header text overlap fix.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne bataya: naya APK install ke baad bhi text overlap ho raha hai.
  - Root cause: mm baselines bahut tight thi (font height se kam gap). Ab line-height ke hisaab se clear baselines: brand 0, Firm/E-Statement +8 (1.0 line), Address/Period +13, Mobile/GSTIN/Subtitle +17 (0.5 line each).
  - Header line +23, table start uske baad.
  - Verify: served JS me naye offsets, `/api/info` 200, DB v1.25.6.
  - Rule **Section 15.71** update.
  - Cache-busted `style.css?v=295` / `app.js?v=295`.
  - Bumped version to `v1.25.6`.
### [2026-12-07 20:51:04 IST] - v1.25.5
- **Session:** E-Statement header exact baseline instructions.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - PACKING ORBIT top margin level par; E-Statement Firm Name ke top level par (dono same baseline).
  - Firm Name + E-Statement dono 1.0 line spacing neeche.
  - Mobile/GSTIN 0.50 line spacing upar.
  - "Inwarded Data | Outwarded Data | Balance" period line ke neeche 0.50 spacing par.
  - Verify: served JS me naye baselines, `/api/info` 200, DB v1.25.5.
  - Rule **Section 15.71** update.
  - Cache-busted `style.css?v=294` / `app.js?v=294`.
  - Bumped version to `v1.25.5`.
### [2026-12-07 17:54:55 IST] - v1.25.4
- **Session:** A4 top margin, address overlap, table header line.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Top margin ab 0.35 inch (~9mm) — horizontal margins 15mm waise hi (table width 180mm).
  - Firm name aur Address line ke baselines alag kiye — overlap khatam.
  - Dono tables ke header ke **upar aur neeche** horizontal lines (0.4mm, dark grey) — heading clearly alag.
  - Verify: Node me valid `%PDF-1.3`, `/api/info` 200, DB v1.25.4.
  - Rule **Section 15.71** update.
  - Cache-busted `style.css?v=293` / `app.js?v=293`.
  - Bumped version to `v1.25.4`.
### [2026-12-07 17:41:14 IST] - v1.25.3
- **Session:** E-Statement me table ke bahar saari double spacing aadhi.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: table chhod kar har jagah double line spacing hai — 0.5 spacing chahiye.
  - Header text lines (firm, address, E-Statement, period, subtitle), header ke baad line gap, dono section titles ke baad table gap, aur Balance block ki saari lines — sabke y-increment aadhe kiye.
  - Table rows/cells ki apni spacing waise hi rakhi.
  - Verify: served JS me `y += 1.5` etc., `/api/info` 200, DB v1.25.3.
  - Rule **Section 15.71** update.
  - Cache-busted `style.css?v=292` / `app.js?v=292`.
  - Bumped version to `v1.25.3`.
### [2026-12-07 17:18:28 IST] - v1.25.2
- **Session:** Section titles 8pt + table se tight spacing.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - "Inwarded Data" / "Outwarded Data" ab font 8pt bold (pehle 12pt).
  - Title ke baad gap 7mm se 3mm kiya — table ab heading ke turant neeche.
  - Verify: served JS me naya font/gap, `/api/info` 200, DB v1.25.2.
  - Rule **Section 15.71** update.
  - Cache-busted `style.css?v=291` / `app.js?v=291`.
  - Bumped version to `v1.25.2`.
### [2026-12-07 16:36:14 IST] - v1.25.1
- **Session:** PDF header line + section titles + centered column headings.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Header horizontal line thickness 0.6 → 0.25.
  - Table section titles: "PART 1 - INWARDED DATA" → **"Inwarded Data"**, "PART 2 - OUTWARDED DATA" → **"Outwarded Data"** — dark grey (#4b5563), font 12.
  - Column headings ab apne cell me **center aligned** (data rows ki alignment waise hi).
  - Verify: served JS me naya title, `/api/info` 200, DB v1.25.1.
  - Rule **Section 15.71** update.
  - Cache-busted `style.css?v=290` / `app.js?v=290`.
  - Bumped version to `v1.25.1`.
### [2026-12-07 16:17:12 IST] - v1.25.0
- **Session:** E-Statement header formatting.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Left: light grey **PACKING ORBIT** above firm name + address/mobile/GSTIN.
  - Right: **E-Statement** (renamed from Complete Statement), below it **Statement Period** (user selected from/to, dd-mm-yyyy), below it **Inwarded Data | Outwarded Data | Balance**.
  - Purana centre title aur "PART 1 - ..." line remove; header chhota kiya (~23mm) taaki neeche report tables ko zyada jagah mile.
  - Verify: served JS me E-Statement + subtitle, `/api/info` 200, DB v1.25.0.
  - Rule **Section 15.71** update.
  - Cache-busted `style.css?v=289` / `app.js?v=289`.
  - Bumped version to `v1.25.0`.
### [2026-12-07 11:13:57 IST] - v1.24.9
- **Session:** Inward report me Customer Token column.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: Inward sub-columns me Customer Code ke baad Customer Token add karna hai.
  - Part 1 table me `Customer Token` column add; widths adjust (sum 180mm) — Quality/Bale Numbers column bhi fit.
  - Verify: served JS me column, width sum 180, `/api/info` 200, DB v1.24.9.
  - Rule **Section 15.71** update.
  - Cache-busted `style.css?v=288` / `app.js?v=288`.
  - Bumped version to `v1.24.9`.
### [2026-12-07 11:05 IST] - v1.24.8
- Session: v1.24.7 GitHub Actions build failure ke baad fresh rebuild.
- Code same (statement do parts + balance); version/cache bump for new tag.
### [2026-12-07 10:49:28 IST] - v1.24.7
- **Session:** Complete Statement do parts + balance + clear headings.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ki detail spec ke mutabiq: Part 1 Inward table (Date dd-mm-yyyy, Inward No, Customer Name, Code, Quality, Bale Numbers); Part 2 Outward table (Date dd-mm-yyyy, Outward No, Customer Name, Transport, Trips — kaunsi trip mein kaunse bales).
  - `/api/outward/packed-orders` se trip detail map kiya gaya (trip no, date, bale numbers).
  - Balance section: Total Inwarded Bales - Total Outward Bales (tripwise count) = Balance Bales.
  - Header se **dark patch remove** — ab sirf bold dark text + underline line; headings clearly visible (text colour dark, patch nahi).
  - Dono tables ki widths 180mm me fit (A4 usable).
  - Verify: Node me valid `%PDF-1.3`, width sum 180, `/api/info` 200, DB v1.24.7.
  - Rule **Section 15.71** update.
  - Cache-busted `style.css?v=286` / `app.js?v=286`.
  - Bumped version to `v1.24.7`.
### [2026-12-07 08:31:09 IST] - v1.24.6
- **Session:** PDF header visibility, Bale Numbers column, page overflow fix.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: column headings print nahi hue, Bale Numbers column nahi, kuch columns page se bahar.
  - Header ab light gray fill + dark text + border, 10mm height — hamesha visible.
  - **Bale Numbers** column add (inward/outward `bale_numbers` se).
  - Column widths ab **180mm** (A4 usable width = 210 - 15 - 15) — koi column page se bahar nahi; numeric columns right aligned.
  - Verify: Node test me width sum 180, valid `%PDF-1.3` 10730 bytes, `/api/info` 200, DB v1.24.6.
  - Rule **Section 15.71** update.
  - Cache-busted `style.css?v=285` / `app.js?v=285`.
  - Bumped version to `v1.24.6`.
### [2026-12-07 08:20:45 IST] - v1.24.5
- **Session:** Complete Statement ko proper bank-statement table banaya.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: sirf A4 par data tha — koi column headings/table formatting nahi; bank statement jaisa chahiye.
  - Naya `pdfBankTable()`: dark header, saare column headings, har cell ke around grid lines, alternating row shading, right-aligned numeric columns, wrapped text, page breaks par header repeat.
  - Single unified statement table: Date, Particulars, Ref No, Customer, Quality, Bales, Takha, Inward (Dr), Outward (Cr), Balance.
  - Opening Balance + sorted transactions + Closing Balance, running balance calculate.
  - Verify: Node me naya table renderer se valid `%PDF-1.3` 9702 bytes ban gaya, `/api/info` 200, DB v1.24.5.
  - Rule **Section 15.71** update.
  - Cache-busted `style.css?v=284` / `app.js?v=284`.
  - Bumped version to `v1.24.5`.
### [2026-12-07 08:08:33 IST] - v1.24.4
- **Session:** ON/OFF toggle ab poore card ko collapse/expand karta hai.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: toggle sirf records hide karta hai, card khali jagah ke saath waise hi rehta hai — heading ke saath ON/OFF chahiye.
  - Toggle handler ab card par `collapsed` class toggle karta hai. OFF par card sirf header (heading + toggle) tak collapse, action/table/subtitle hide, fixed height hata diya. ON par wapas expand.
  - Cards default `collapsed` ban rahe hain.
  - Verify: served CSS me collapse rules, `/api/info` 200, DB v1.24.4.
  - Rule **Section 15.69** update.
  - Cache-busted `style.css?v=283` / `app.js?v=283`.
  - Bumped version to `v1.24.4`.
### [2026-12-07 07:53:48 IST] - v1.24.3
- **Session:** Confirm / Pack Now / Share Badge text wapas.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne poocha: button se Confirm, Pack Now kyun hata diye? Size chhota karne ke liye text hata diya tha — galat tha.
  - Labels wapas: `Confirm (N)`, `Pack Now (N)`, `Share Badge (N)`; jab pending 0 ho to `Waiting...`.
  - Size/logout jaisa hi (padding/radius/font) aur blink waise hi.
  - Verify: served JS me label, `/api/info` 200, DB v1.24.3.
  - Rule **Section 15.69** update.
  - Cache-busted `style.css?v=282` / `app.js?v=282`.
  - Bumped version to `v1.24.3`.
### [2026-12-06 23:51:09 IST] - v1.24.2
- **Session:** Blink button = exact Logout button size.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: top-right wale Logout button jaisa size chahiye, samajh nahi aa raha.
  - `.qa-blink-chip` ko exact logout metrics diye: padding 0.35rem 0.75rem, radius 6px, font 0.75rem/600, border 1px — dot hata diya, sirf count text.
  - Blink ab poore chip ki soft opacity pulse (qaLogoutBlink, 1.2s).
  - Verify: served CSS me animation, `/api/info` 200, DB v1.24.2.
  - Rule **Section 15.69** update.
  - Cache-busted `style.css?v=281` / `app.js?v=281`.
  - Bumped version to `v1.24.2`.
### [2026-12-06 23:44:27 IST] - v1.24.1
- **Session:** Blink chip lambai chhoti + left aligned.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: height compact thi par button lambaa rahta hai — compact button left side chahiye.
  - Action chip ka text ab sirf **count** (jaise `2`) — poora text title me (hover): "2 Confirm pending" / "Pack Now (2 pending)" / "Share Badge (1 pending)".
  - `.qa-action` ab `align-self:flex-start; margin-right:auto` — chip left me, poori line nahi.
  - Verify: served JS me actionTitle, `/api/info` 200, DB v1.24.1.
  - Rule **Section 15.69** update.
  - Cache-busted `style.css?v=280` / `app.js?v=280`.
  - Bumped version to `v1.24.1`.
### [2026-12-06 23:37:43 IST] - v1.24.0
- **Session:** Blink buttons ko chhote professional chips me badla (structure change).
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: CSS tweaks se kuch nahi badla — purity structure chahiye.
  - Purana `btn-action-reinstate blink` button hata kar naya `qa-blink-chip` banaya: 6px white dot + text, 999px pill, padding 0.12rem 0.42rem, font 0.6rem/600, header color background.
  - Blink ab **sirf dot** karta hai (`qaChipDotBlink`), poora button nahi — clean/professional.
  - Header action aur row action dono ab isi chip ko use karte hain.
  - Verify: served JS/me chip, CSS me animation, `/api/info` 200, DB v1.24.0.
  - Rule **Section 15.69** update.
  - Cache-busted `style.css?v=279` / `app.js?v=279`.
  - Bumped version to `v1.24.0`.
### [2026-12-06 23:17:18 IST] - v1.23.6
- **Session:** Blink buttons ko aur strong chhota override.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: professional nahi hua, waisa hi lag raha hai (shayad purana cache/APK).
  - `!important` ke saath final compact style: padding 0.14rem 0.4rem, font 0.6rem/600, radius 5px, shadow none, soft 1.8s blink.
  - Verify: served CSS me `!important` rule, `/api/info` 200, DB v1.23.6.
  - Cache-busted `style.css?v=278` / `app.js?v=278`.
  - Bumped version to `v1.23.6`.
### [2026-12-06 21:02:27 IST] - v1.23.5
- **Session:** Quick Access blinking buttons professional size.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: blinking buttons bahut bade/awkward lag rahe hain, professional nahi.
  - CSS override: padding 0.22rem 0.5rem, font 0.68rem/700, radius 6px, halka shadow; blink ab sirf soft opacity pulse (`qaSoftBlink`, 1.6s) — moti ring/glow hata diya.
  - Rang header ke according hi rahe.
  - Verify: served CSS me naya animation, `/api/info` 200, DB v1.23.5.
  - Rule **Section 15.69** update.
  - Cache-busted `style.css?v=277` / `app.js?v=277`.
  - Bumped version to `v1.23.5`.
### [2026-12-06 20:52:20 IST] - v1.23.4
- **Session:** Browser alert wala "Statement download Completed" — custom modal remove.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: msg browser wala hi rahe, alag custom modal nahi chahiye.
  - `#statementDoneModal` HTML + Ok button wiring remove; `showStatementDone()` ab `alert('Statement download Completed')` karta hai (browser ka Ok button).
  - Verify: served HTML me modal 0, JS me alert, `/api/info` 200, DB v1.23.4.
  - Rule **Section 15.71** update.
  - Cache-busted `style.css?v=276` / `app.js?v=276`.
  - Bumped version to `v1.23.4`.
### [2026-12-06 20:43:44 IST] - v1.23.3
- **Session:** Statement file name + download location.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - File name ab `e-statment-<firmslug>-<mmyyyy>.pdf` — jaise `e-statment-hanspackingfirm-122026.pdf`.
  - Download location ab user ke mobile ke **Downloads** folder (root) — project directory / `Downloads/Packing Orbit` subfolder nahi.
  - MainActivity MediaStore RELATIVE_PATH aur legacy fallback dono root Downloads par; success messages update.
  - Verify: served JS me filename pattern + message, `/api/info` 200, DB v1.23.3.
  - Rule **Section 15.71** update.
  - Cache-busted `style.css?v=275` / `app.js?v=275`.
  - Bumped version to `v1.23.3`.
### [2026-12-06 20:33:02 IST] - v1.23.2
- **Session:** Generate & Download — alag PDF page nahi, direct download + Ok message.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Button label "Generate Statement" → **"Generate & Download"**.
  - Generate dabate hi PDF ban kar **seedha native download** (Downloads/Packing Orbit) — alag PDF viewer page nahi khul raha.
  - Naya modal `#statementDoneModal`: **"Statement download Completed"** + **Ok** button; file name aur saved location bhi dikhti hai.
  - Helpers: `downloadReportPdf(blob,name)` (native bridge, fallback anchor), `showStatementDone(text)`.
  - Verify: served HTML me button + modal, JS me message, `/api/info` 200, DB v1.23.2.
  - Rule **Section 15.71** update.
  - Cache-busted `style.css?v=273` / `app.js?v=273`.
  - Bumped version to `v1.23.2`.
### [2026-12-06 19:07:30 IST] - v1.23.1
- **Session:** Statement banking-style flow + native PDF download.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: Download PDF kaam nahi kar raha; banking app ki tarah pehle options fill karke statement ready/download hona chahiye.
  - Complete Statement page me **From Date / To Date** + **Generate Statement** button add; data us range ke hisaab se filter.
  - Native bridge `savePdfToDownloads(base64, name)` (MainActivity) — PDF ko Downloads/Packing Orbit me save karta hai (MediaStore Q+ / legacy fallback); manifest me WRITE_EXTERNAL_STORAGE (maxSdk 28).
  - Download button ab pehle native bridge try karta hai, fallback anchor.
  - PDF modal me "Statement ready: N inward, N outward" message.
  - Verify: served HTML/JS me button + bridge, `/api/info` 200, DB v1.23.1.
  - Rule **Section 15.71** update.
  - Cache-busted `style.css?v=272` / `app.js?v=272`.
  - Bumped version to `v1.23.1`.
### [2026-12-06 18:55:57 IST] - v1.23.0
- **Session:** Complete Statement report — A4 PDF with fixed margins.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - jsPDF (UMD, 410KB) client me vendor kiya; `jspdf.umd.min.js` script tag add.
  - `openCompleteStatement()`: admin-only; `/api/inward/list`, `/api/outward/list`, `/api/admin/firms` se data; A4 portrait, 15mm fixed margins all sides.
  - Page 1 header: license paid firm name + address/city/mobile/GSTIN; title "COMPLETE STATEMENT".
  - Part 1 = Inwarded Data (inward DB/table), Part 2 = Outwarded Data (outward DB/table) — dono merge, page breaks + page numbers.
  - PDF app ke andar `#reportPdfFrame` iframe me open; **Download PDF** button se file download; Close button.
  - Verify: served jspdf 200/420KB, app.js me loader, HTML me viewer, Node me jsPDF se test PDF `%PDF-1.3` 3284 bytes, `/api/info` 200, DB v1.23.0.
  - Rule **Section 15.71** me record.
  - Cache-busted `style.css?v=271` / `app.js?v=271`.
  - Bumped version to `v1.23.0`.
### [2026-12-06 18:35:45 IST] - v1.22.1
- **Session:** Reports menu login ke baad dikhne ka fix.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: v1.22.0 me koi development nahi hua — Reports menu nahi dikh raha.
  - Root cause: `renderNavMenus()` (boot, currentUser null) me Reports ban gaya tha, par login ke baad `renderAppUI()` me sirf syncAdmin/syncLedger/syncOps chalte the — `syncReportsNavItem()` call nahi tha.
  - Fix: `renderAppUI()` ke end me `syncReportsNavItem()` + `syncSupportNavItem()` add — ab login/session-restore ke baad Reports menu sidebar me ban jata hai.
  - Verify: served JS me 2 calls, `/api/info` 200, DB v1.22.1.
  - Rule **Section 15.70** update.
  - Cache-busted `style.css?v=270` / `app.js?v=270`.
  - Bumped version to `v1.22.1`.
### [2026-12-06 18:29:14 IST] - v1.22.0
- **Session:** Sidebar me Reports menu (Transactions aur Admin Control Panel ke beech).
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Naya sidebar parent menu **Reports** with sub-options: **Complete Statement** aur **Customer's Statement**.
  - `syncReportsNavItem()` — admin+employee ke liye, Transactions ke baad / Admin Control Panel se pehle insert.
  - Do page sections add: `completeStatementPage`, `customerStatementPage` (title + table structure; abhi record nahi — aage develop hoga).
  - `switchTab` pageMap, role guard aur hide lists update.
  - Verify: served HTML me dono pages, JS me menu, `/api/info` 200, DB v1.22.0.
  - Rule **Section 15.70** me record.
  - Cache-busted `style.css?v=269` / `app.js?v=269`.
  - Bumped version to `v1.22.0`.
### [2026-12-06 17:55:08 IST] - v1.21.9
- **Session:** Quick Access cards fixed order + fixed position.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: cards phir shift/move ho rahe hain — apne order me fix rahein.
  - Root cause 1: teeno async loaders alag-alag time par card append karte the — order badal jata tha.
  - Fix 1: `initQuickAccessCards()` pehle hi teeno cards ko **fixed order** me banata hai (Inward → Packing → Outward); loaders sirf maujooda card ko update karte hain.
  - Root cause 2: rows badalne se card height badalti thi.
  - Fix 2: har card ko fixed slot `height/min-height/max-height: 235px`; table apne andar scroll karti hai — position fix.
  - Verify: served JS me init function, CSS me fixed height, `/api/info` 200, DB v1.21.9.
  - Rule **Section 15.69** update.
  - Cache-busted `style.css?v=268` / `app.js?v=268`.
  - Bumped version to `v1.21.9`.
### [2026-12-06 17:47:49 IST] - v1.21.8
- **Session:** Quick Access buttons header color ke according.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: teeno Quick Access ke buttons unke header color ke according hon.
  - Builder ab card par `qa-color-green/purple/orange` class lagata hai (headerColor se).
  - CSS: action + row action buttons ka background/border header color se match; blink animation `qaHeaderBlink` neutral glow ke saath (sirf opacity pulse) — blink rahega par rang header jaisa.
  - Toggle ON state bhi pehle se header color ka hai.
  - Verify: served CSS me animation + color rules, `/api/info` 200, DB v1.21.8.
  - Rule **Section 15.69** update.
  - Cache-busted `style.css?v=267` / `app.js?v=267`.
  - Bumped version to `v1.21.8`.
### [2026-12-06 17:39:40 IST] - v1.21.7
- **Session:** Outward Quick Access share button error fix.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: Outward me trips complete hone ke baad bhi Quick Access par Share dabane par "abhi koi outward trip nahi hua" message aa raha hai.
  - Root cause: Quick card row action global `outwardPackedOrdersCache[idx]` par depend tha — index/cache mismatch se galat (trip-less) record mil jata tha.
  - Fix: `shareOutwardRecord(rec)` banaya jo **seedha record object** leta hai; purana `shareOutwardMergedBadge(idx)` usi ka wrapper. Quick row action ab local `rows` se record dhoondh kar seedha bhejta hai.
  - Builder me `rowAction.visible` support — jin records ki abhi trip nahi hui unka Share button chhupa (sirf record dikhta hai).
  - Verify: served JS me naya function, API 5 records with trips, `/api/info` 200, DB v1.21.7.
  - Rule **Section 15.69** update.
  - Cache-busted `style.css?v=265` / `app.js?v=265`.
  - Bumped version to `v1.21.7`.
### [2026-12-06 17:24:40 IST] - v1.21.6
- **Session:** Outward Quick Access me saare records + card position fix.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: Outward Quick Access me koi record nahi dikhta — records sirf show hone chahiye. Aur Confirm/Pack dabane par card up/down shift hota hai.
  - Fix 1: `loadQuickOutward()` ab saare outward records dikhata hai; sirf pending share (`share_count=0` + trips) par "Share Badge (N pending)" blink. Table me Share Count column add.
  - Fix 2: `buildQuickAccessCard()` ab card ko **remove/recreate nahi karta** — maujooda card ko same jagah update karta hai (title, action, thead, rows). Toggle state bhi preserved. Isliye Confirm/Pack ke baad card apni position par fix rahta hai.
  - Verify: API 4 records, served JS me saare-records logic, `/api/info` 200, DB v1.21.6.
  - Rule **Section 15.69** update.
  - Cache-busted `style.css?v=264` / `app.js?v=264`.
  - Bumped version to `v1.21.6`.
### [2026-12-06 17:05:49 IST] - v1.21.5
- **Session:** Outward — Quick Access card (dark orange).
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: isi tarah Outward Quick Access — dark orange colour.
  - `loadQuickOutward()`: `/api/outward/packed-orders` se sirf woh batches jin ka badge share pending hai (`share_count=0` + trips); common shell se card (headerColor orange), title "OUTWARD - Quick Access", "Share Badge (N pending)" red blinking, per-row Share → merged badge share.
  - Order: Inward → Packing Orders → Outward; admin login par; share ke baad refresh.
  - CSS `.qa-head-orange` + compact font (Packing card jaisa).
  - Verify: served JS title, CSS orange, `/api/info` 200, DB v1.21.5.
  - Rule **Section 15.69** update.
  - Cache-busted `style.css?v=263` / `app.js?v=263`.
  - Bumped version to `v1.21.5`.
### [2026-12-06 16:36:40 IST] - v1.21.4
- **Session:** Packing Orders Quick Access font chota.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: Packing Orders - Quick Access ka font chota karo, header Inward Quick Access jaisa compact rahe.
  - CSS: `#quickPackingCard` ke liye header 0.82rem, subtitle 0.72rem, table 0.72rem (th 0.62rem, td 0.7rem), action button 0.72rem.
  - Verify: served CSS me rule, `/api/info` 200, DB v1.21.4.
  - Rule **Section 15.69** update.
  - Cache-busted `style.css?v=262` / `app.js?v=262`.
  - Bumped version to `v1.21.4`.
### [2026-12-06 16:26:18 IST] - v1.21.3
- **Session:** Packing Orders — Quick Access card (Inward ke neeche).
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: Inward jaisa hi Packing Orders Quick Access — Quick button ke under, Inward card ke neeche, dark purple header, "PACKING ORDERS - Quick Access", "Pack Now (N pending)" fully red rich blinking.
  - `loadQuickPacking()`: `/api/packing-orders` se sirf pending_count>0 records; common shell se card (headerColor purple); action blink; per-row **Pack** button (blink) Packing Orders page par le jata hai.
  - init order: Inward ke baad Packing; login par admin+employee dono ke liye; pack/confirm ke baad refresh.
  - CSS `.qa-head-purple`.
  - Verify: served JS/me title, CSS purple, `/api/info` 200, DB v1.21.3.
  - Rule **Section 15.69** update.
  - Cache-busted `style.css?v=261` / `app.js?v=261`.
  - Bumped version to `v1.21.3`.
### [2026-12-06 12:30:36 IST] - v1.21.2
- **Session:** Inward save/edit/delete ke baad Quick Access fauran update.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: nayi inward save ke baad Quick Access card update nahi hota — logout/login karna padta hai.
  - `loadQuickInward()` ab Inward **add / update / delete** ke success par bhi chalao (confirm aur outward-delete ke saath already tha). Ab kull 6 jagah se refresh.
  - Verify: served JS me 6 calls, `/api/info` 200, DB v1.21.2.
  - Rule **Section 15.69** update.
  - Cache-busted `style.css?v=260` / `app.js?v=260`.
  - Bumped version to `v1.21.2`.
### [2026-12-06 12:17:26 IST] - v1.21.1
- **Session:** Quick Access shell sirf Dashboard par — doosre pages par hide.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: Transactions → Inward par tap karne par bhi Quick Access shell chal raha hai — har page par aa raha hai.
  - Root cause: `#headerBelowStrip` `.app-layout` ke bahar, common header ke neeche hai — isliye har page par visible tha.
  - Fix: `switchTab()` me strip ko tab === 'home' aur currentUser hone par hi dikhaya; baqi pages par hidden + `#quickAccessCards` band. `showAdminPanel()` me bhi strip hide.
  - Verify: served JS me guard, `/api/info` 200, DB v1.21.1.
  - Rule **Section 15.69** update.
  - Cache-busted `style.css?v=259` / `app.js?v=259`.
  - Bumped version to `v1.21.1`.
### [2026-12-06 12:07:24 IST] - v1.21.0
- **Session:** Confirm buttons fully red rich UI + blink.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: header ke neeche "1 Confirm pending" button aur table ke Action column ka Confirm button — dono fully red rich UI ke saath blink honi chahiye.
  - CSS: `@keyframes qaConfirmBlink` + `.qa-shell .btn-action-reinstate.blink` — solid red #dc2626, white bold text, red border, glow shadow, 1s pulse blink.
  - Builder me `cfg.rowAction.blink` support; Inward card ke Action button par bhi blink class jab pending rows ho.
  - Verify: served CSS me animation, JS me blink flag, `/api/info` 200, DB v1.21.0.
  - Rule **Section 15.69** update.
  - Cache-busted `style.css?v=258` / `app.js?v=258`.
  - Bumped version to `v1.21.0`.
### [2026-12-06 11:57:31 IST] - v1.20.9
- **Session:** Inward card header ko card ke top border tak full-width karna.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: green header + ON/OFF toggle bahut achha hai par andar ki "band" ki tarah hai — card ke top, left aur right border tak hona chahiye. Baqi kuch touch nahi karna.
  - Sirf CSS: `.quick-card.qa-shell .qa-card-head` ko negative margin (-0.7rem -0.9rem) de kar card ke edges tak full-width kiya; border-radius `13px 13px 0 0` se card ke top corners ke saath flush.
  - Verify: served CSS me naya rule, `/api/info` 200, DB v1.20.9.
  - Rule **Section 15.69** update.
  - Cache-busted `style.css?v=257` / `app.js?v=257`.
  - Bumped version to `v1.20.9`.
### [2026-12-06 11:47:59 IST] - v1.20.8
- **Session:** Quick button se cards show + Inward card green header/On-Off toggle.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: Inward card default open nahi hona chahiye — Quick Access tap par cards dikhein.
  - `#quickAccessCards` default `display:none`; blue Quick Access button ab is container ko toggle karta hai.
  - Common shell ka header ab `.qa-card-head` — left me title, right me **OFF/ON toggle button** (checkbox remove). `headerColor` config se green/blue/red.
  - Inward card: green header, heading **"INWARD - Quick Access"** left aligned, right me On/Off toggle; header ke turant neeche red blinking **"1 Confirm pending"** button; uske baad table (as-is).
  - Verify: served HTML me hidden container, JS me new header/toggle + title, `/api/info` 200, DB v1.20.8.
  - Rule **Section 15.69** update.
  - Cache-busted `style.css?v=256` / `app.js?v=256`.
  - Bumped version to `v1.20.8`.
### [2026-12-06 11:32:37 IST] - v1.20.7
- **Session:** Inward Quick Access card login par dikhne ka fix.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: kuch bhi develop nahi hua — card screen par aa hi nahi raha.
  - Root cause: `loadQuickInward()` sirf `initAppUI()` (boot) se chalata tha — us waqt `currentUser` null hota hai, isliye function early return karta hai. Login ke baad `renderAppUI()` me call nahi tha.
  - Fix: `renderAppUI()` ke admin branch me `loadQuickInward()` add — ab login/session-restore ke turant baad card ban jata hai.
  - Verify: served JS me 2 calls (confirm + login), `/api/info` 200, DB v1.20.7.
  - Rule **Section 15.69** update.
  - Cache-busted `style.css?v=255` / `app.js?v=255`.
  - Bumped version to `v1.20.7`.
### [2026-12-06 11:19:42 IST] - v1.20.6
- **Session:** Common shell par pehla card — Inward Quick Access (sirf pending).
- **Agent:** OpenCode AI Assistant
- **Action:**
  - `buildQuickAccessCard()` me generic `rowAction` support add (header/label/onClick).
  - `loadQuickInward()`: `/api/inward/list` se **sirf `!godown_confirmed`** records; common shell se Inward card; summary "N confirm pending" / "All clear"; action "Confirm Inward (N pending)" blink ya "Waiting..."; har row ka **Confirm** button `confirmGodown(id)` chalata hai.
  - Confirm ke baad card + inward list dono refresh.
  - Verify: abhi 1 pending, served JS me loader, `/api/info` 200, DB v1.20.6.
  - Rule **Section 15.69** update.
  - Cache-busted `style.css?v=254` / `app.js?v=254`.
  - Bumped version to `v1.20.6`.
### [2026-12-06 11:09:51 IST] - v1.20.5
- **Session:** Quick Access ke liye common reusable shell.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne pehle common shell banane ka faisla diya (cards ek-ek karke baad me).
  - `#headerBelowStrip` ke andar button ke neeche `#quickAccessCards` container add.
  - `buildQuickAccessCard(cfg)` generic builder: badge+summary+toggle+Show+title+subtitle+optional blink action button+common `.table-responsive/.data-table` table+rows+empty state+row click. `setQuickCardSummary(id,text)` helper.
  - `renderQuickAccessShell()` ek shell card banata hai (Quick Access — Common Shell / Ready) — future Inward/Packing/Outward cards isi builder se banenge.
  - CSS: `.quick-access-cards`, `.qa-shell`, badge colors; quick-card back-button se exclude.
  - Verify: served HTML me container, JS me builder, `/api/info` 200, DB v1.20.5.
  - Rule **Section 15.68** update.
  - Cache-busted `style.css?v=253` / `app.js?v=253`.
  - Bumped version to `v1.20.5`.
### [2026-12-06 11:00:14 IST] - v1.20.4
- **Session:** Blinking license + Quick button literally top header ke neeche.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: dono cheezein ab bhi footer me dikhti hain — top header ke exact doosri line me honi chahiyein.
  - Root cause: ye dono element dashboard wrapper ke andar the, jahan CSS unhe niche le ja sakta tha.
  - Fix: `#headerBelowStrip` banaya aur **`</header>` ke turant baad, `.app-layout` se pehle** rakha — ab DOM order line 63 `</header>`, 66 license strip, 75 Quick button, 81 app-layout.
  - JS: `renderAppUI` me login par strip dikhti hai, logout par chhupi.
  - Verify: served HTML order confirmed, `/api/info` 200, DB v1.20.4.
  - Rule **Section 15.68** update.
  - Cache-busted `style.css?v=252` / `app.js?v=252`.
  - Bumped version to `v1.20.4`.
### [2026-12-06 10:48:46 IST] - v1.20.3
- **Session:** Top header ke turant neeche license status, uske neeche left me Quick Access button.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne clear kiya: common top header sab jagah rahega; uske **exact neeche** blinking "Hans Packing Firm / Lifetime License" hona chahiye (footer me nahi); uske **exact neeche left** me blue Quick Access button.
  - Dashboard se alag "Dashboard" page-title heading remove kiya — common top header hi header hai.
  - License strip ko dashboard wrapper ke sabse upar (top header ke neeche) rakha; quick row uske turant baad, left aligned.
  - Verify: served HTML order = license-strip (line 2), quick-row (line 9), `/api/info` 200, DB v1.20.3.
  - Rule **Section 15.68** update.
  - Cache-busted `style.css?v=251` / `app.js?v=251`.
  - Bumped version to `v1.20.3`.
### [2026-12-06 10:34:39 IST] - v1.20.2
- **Session:** Dashboard footer placeholders + left Quick Access button.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne bataya: placeholders footer me honi chahiye thi aur Quick Access button left me — maine ulta kiya tha.
  - Dashboard layout reorder: upar title, turant baad **left aligned blue Quick Access button**; blinking firm/license placeholder ab `.dashboard-footer` me (margin-top:auto se page ke niche).
  - `.dashboard-wrapper` ki center/max-width hata diya taaki button actual left par rahe.
  - Verify: served HTML me dashboard-footer, CSS me margin-top:auto, `/api/info` 200, DB v1.20.2.
  - Rule **Section 15.68** update.
  - Cache-busted `style.css?v=250` / `app.js?v=250`.
  - Bumped version to `v1.20.2`.
### [2026-12-06 10:23:57 IST] - v1.20.1
- **Session:** Dashboard header + license strip + blue Quick Access button.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: blinking "Hans Packing Firm Lifetime License" status Dashboard header ke neeche aaye; uske baad left me solid blue "Quick Access" button.
  - Dashboard me `<h2 class="dashboard-page-title">Dashboard</h2>` add; uske neeche `.dashboard-license-strip` card me firm-run-status (blink dot + firm name + license type).
  - Left aligned solid blue `.quick-access-blue-btn` "Quick Access" + hint line (tap par toggle).
  - Verify: served HTML/JS/CSS me header, strip, button; `/api/info` 200, DB v1.20.1.
  - Rule **Section 15.68** me record.
  - Cache-busted `style.css?v=249` / `app.js?v=249`.
  - Bumped version to `v1.20.1`.
### [2026-12-06 10:12:36 IST] - v1.20.0
- **Session:** Quick Access poora development remove — Dashboard clean.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: quick access ka poora development hata do aur Dashboard bina kisi placeholder ke show karo; phir ek-ek karke cards banayenge.
  - HTML se teeno quick cards (Inward, Packing Orders, Outward) + Dashboard placeholder remove.
  - JS se `loadDashboardInward()`, `loadQuickOutward()`, quick toggle/blink wiring, poll, quick summary/blink updates remove. `loadPackingOrders()` Packing Orders page ke liye safe rakha gaya.
  - CSS se 26 quick-card/dash-toggle/blink CSS blocks remove.
  - Verify: served HTML me quick cards 0, quick JS 0, `/api/info` 200, DB v1.20.0.
  - Rule **Section 15.67** superseded (quick cards ab nahi hain).
  - Cache-busted `style.css?v=248` / `app.js?v=248`.
  - Bumped version to `v1.20.0`.
### [2026-12-06 10:03:42 IST] - v1.19.7
- **Session:** Quick tables — full transaction tables jaisa exact UI.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: quick access tables ki UI buri/beqar hai; transaction cards ki tables ki tarah common UI chahiye.
  - Quick-card specific table overrides hata diye (min-width:660px, max-height:210px, chhota th/td font, overflow-y). Ab teeno quick tables bilkul wahi base `.table-responsive` + `.data-table` use karti hain jo Inward/Outward/Packing Orders full tables use karte hain — same scroll, same font, same spacing.
  - Card compact (padding/title) aur badges/summary/toggle waise hi rahe.
  - Verify: served CSS me koi quick table override nahi, `/api/info` 200, DB v1.19.7.
  - Rule **Section 15.67** update.
  - Cache-busted `style.css?v=247` / `app.js?v=247`.
  - Bumped version to `v1.19.7`.
### [2026-12-06 10:05 IST] - v1.19.6
- Session: v1.19.5 GitHub Actions build failure ke baad fresh rebuild.
- Code same (quick tables horizontal scroll); version/cache bump for new tag.
### [2026-12-06 09:49:06 IST] - v1.19.5
- **Session:** Quick access tables common left/right scroll.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: Transaction cards ke tables ki tarah teeno Quick Access tables bhi left-right scroll hon — Inward aur Packing quick me aakhiri column tak scroll nahi ho raha.
  - CSS: `.quick-card .table-responsive` me `overflow-x:auto`, `-webkit-overflow-scrolling:touch`; `.quick-card .data-table` ko `min-width:660px` — ab columns compress nahi hote, table horizontally scroll hoti hai. Common UI teeno cards par ek jaisa.
  - Verify: served CSS me min-width + touch scroll, `/api/info` 200, DB v1.19.5.
  - Rule **Section 15.67** update.
  - Cache-busted `style.css?v=245` / `app.js?v=245`.
  - Bumped version to `v1.19.5`.
### [2026-12-06 09:27:00 IST] - v1.19.4
- **Session:** Quick cards overlap/scroll fix — wapas compact aur clean.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: teeno quick cards par Cancel/Back overlap hai aur kisi par nahi; Confirm Inward / Pack Now tap par screen bahar chala jata hai; bale panel itna bada ho jata hai ki screen se bahar.
  - `installCardBackButtons()` ab `.quick-card` ko skip karta hai — Dashboard quick cards par koi injected back button nahi, overlap/missing dono khatam.
  - Dashboard blink buttons ka `scrollIntoView` `block:'center'` se `block:'nearest'` — card screen se bahar nahi jata.
  - Dashboard bale panel compact: table max-height 210px (scroll), chhote bale boxes (42x34), panel padding chhota, Quick card me sirf pehle 10 bales + "+N aur bale".
  - Verify: served JS me quick-card skip + nearest scroll, CSS me compact rules, `/api/info` 200, DB v1.19.4.
  - Rule **Section 15.67** update.
  - Cache-busted `style.css?v=244` / `app.js?v=244`.
  - Bumped version to `v1.19.4`.
### [2026-12-06 08:57:10 IST] - v1.19.3
- **Session:** Dashboard quick cards user-friendlyUX.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: teen quick cards user friendly nahi hain.
  - Cards me ab color-coded badges (Inward green, Packing blue, Outward red), live summary pill (e.g. "2 confirm pending", "3 to pack", "All clear"), aur toggle ke saath **Show** label.
  - Blink buttons ab bade/bold; sab red + blink.
  - Verify: served HTML me 3 summary pills, JS me updates, `/api/info` 200, DB v1.19.3.
  - Rule **Section 15.67** update.
  - Cache-busted `style.css?v=243` / `app.js?v=243`.
  - Bumped version to `v1.19.3`.
### [2026-12-05 22:07:22 IST] - v1.19.2
- **Session:** Quick card name, red blink, vertical center.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: doosra card "Packing Orbit" nahi "Packing Orders" hona chahiye; "Pack Now (1 pending)" green hai aur blink nahi karta; teeno cards vertically center nahi hain.
  - Card badge/title "Packing Orders — Quick Access" kiya.
  - Generic `.blink` CSS sab `.btn-action-reinstate` buttons par (red #dc2626 + animation) — ab Pack Now / Share Badge / Confirm Inward sab blink karte hain.
  - Dashboard wrapper ko flex column + `justify-content:center` + `max-width:760px` + min-height diya; JS me dashboard display 'flex'.
  - Verify: served HTML me title, CSS me blink + center, `/api/info` 200, DB v1.19.2.
  - Rule **Section 15.67** update.
  - Cache-busted `style.css?v=242` / `app.js?v=242`.
  - Bumped version to `v1.19.2`.
### [2026-12-05 21:44:51 IST] - v1.19.1
- **Session:** Dashboard ka 4th "Dashboard" placeholder remove.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: Dashboard naam ka chautha placeholder card hata do.
  - HTML se wo placeholder block remove kiya gaya; ab Dashboard par sirf 3 quick cards hain.
  - Verify: served HTML me Dashboard placeholder 0, quick cards 3, `/api/info` 200, DB v1.19.1.
  - Rule **Section 15.67** update.
  - Cache-busted `style.css?v=241` / `app.js?v=241`.
  - Bumped version to `v1.19.1`.
### [2026-12-05 21:35:19 IST] - v1.19.0
- **Session:** Dashboard par 3 compact Quick Access cards.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: Dashboard par teen quick cards — 1) Inward Quick Access (already), 2) Packing Orbit - Quick Access, 3) Outward Quick Access — sab compact.
  - Inward card compact class; labour/Packing Orders card ko "Packing Orbit — Quick Access" banaya with toggle + "Pack Now (N pending)" blink button.
  - Naya **Outward — Quick Access** card: toggle + "Share Badge (N pending)" blink button (admin) + compact table (inward no, customer, trips, bales, share count).
  - JS: `loadQuickOutward()`, packing blink update, toggles/blink-scroll wiring; renderAppUI me admin+employee dono ko packing/outward cards.
  - CSS: `.quick-card.compact` — chhota padding/font/table cells.
  - Verify: served HTML me 3 compact cards, JS loaders, `/api/info` 200, DB v1.19.0.
  - Rule **Section 15.67** me record.
  - Cache-busted `style.css?v=240` / `app.js?v=240`.
  - Bumped version to `v1.19.0`.
### [2026-12-05 21:04:13 IST] - v1.18.5
- **Session:** Packing panel Cancel/Back sahi tarah se minimize.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: Dashboard Packing Order me row tap se bale panel khula; top-right Cancel/Back page navigate kar deta hai, panel band nahi hota; single record par bhi kaam nahi kar raha.
  - Root cause: top-right Cancel/Back `goBack()` se page change karta hai — panel close ka koi logic nahi tha.
  - Fix: `goBack()` me sabse pehle check — agar `selectedPackingOrderIndex >= 0` to `clearPackingSelection()` karke panel minimize karo, page navigate mat karo. Panel ka apna Cancel/Back bhi ab grid se **upar** hai (visible).
  - Ab pehla Cancel/Back = panel band, doosra = previous page — single record par bhi kaam karta hai.
  - Verify: served JS/HTML me check + button, `/api/info` 200, DB v1.18.5.
  - Rule **Section 15.56 / 15.66** update.
  - Cache-busted `style.css?v=239` / `app.js?v=239`.
  - Bumped version to `v1.18.5`.
### [2026-12-05 20:49:01 IST] - v1.18.4
- **Session:** Packing Order panel minimize + navigation reset.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: Dashboard Packing Order me row tap karke bale panel khul gaya; Cancel/Back dabane par record refresh ho kar open hi rehta hai; doosra record dekhna mushkil; app me kahin ja kar wapas aane par bhi purana record open rehta hai.
  - Panel me ab apna **Cancel / Back** (`packing-panel-close`, `data-no-central-back`) button — tap karte hi `clearPackingSelection()` se panel minimize, table wapas.
  - `switchTab()` par page change hote hi selection clear — kahin ja kar wapas aane par purana record open nahi.
  - Doosra record tap karne par turant naya panel bharti hai.
  - Verify: served JS/HTML me close button + clear function, `/api/info` 200, DB v1.18.4.
  - Rule **Section 15.56 / 15.66** update.
  - Cache-busted `style.css?v=238` / `app.js?v=238`.
  - Bumped version to `v1.18.4`.
### [2026-12-05 20:37:20 IST] - v1.18.3
- **Session:** Top-right Cancel/Back buttons kaam na karne ka fix.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: har card ke top-right Cancel/Back buttons kaam nahi kar rahe.
  - Root cause: `switchTab()` har navigation par `installCardBackButtons()` chalate hai — purane buttons hata kar naye banate hai; par `wireBackButtons()` sirf boot par ek dafa chalta tha. Naye buttons unwired reh jate the.
  - Fix: `installCardBackButtons()` ke end me hi `wireBackButtons()` call — har recreation ke turant baad wiring.
  - Verify: served app.js me naya call, `/api/info` 200, DB v1.18.3.
  - Rule **Section 15.66** update.
  - Cache-busted `style.css?v=237` / `app.js?v=237`.
  - Bumped version to `v1.18.3`.
### [2026-12-05 20:30:26 IST] - v1.18.2
- **Session:** Quick Access table me per-record Confirm button.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: Quick Access me record aa gaya par Confirm button nahi — quick access ka fayda nahi.
  - Dashboard Inward table me naya **Action** column + har pending row ke liye **Confirm** button; tap karte hi `confirmGodown(id)` chal kar record confirm hota hai (poora Inward card khulne ki zarurat nahi).
  - Confirm hone par list/dashboard refresh — row table se clear, button "Waiting..." ho jata hai.
  - Verify: served app.js me button, HTML me Action column, `/api/info` 200, DB v1.18.2.
  - Rule **Section 15.65** update.
  - Cache-busted `style.css?v=236` / `app.js?v=236`.
  - Bumped version to `v1.18.2`.
### [2026-12-05 20:20:37 IST] - v1.18.1
- **Session:** Dashboard Confirm button table-only + top-right back replaced.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: Dashboard "Confirm Inward (N pending)" tap par poora Inward card (saari fields) nahi — sirf saved records ki table dikhe.
  - Dashboard confirm button ab toggle on karta hai aur `dashboardInwardTableWrap` par scroll karta hai (sirf table).
  - Card ke top-right injected back button ko centrally wired **Cancel / Back** se replace kiya (`btn-secondary card-back-top`), `wireBackButtons()` usse pakadta hai.
  - Purane `.card-back-btn` aur `.card-back-top` dono duplicate remove hote hain.
  - Verify: served app.js me naya button class + table-only handler, `/api/info` 200, DB v1.18.1.
  - Rule **Section 15.65 / 15.66** update.
  - Cache-busted `style.css?v=235` / `app.js?v=235`.
  - Bumped version to `v1.18.1`.
### [2026-12-05 20:07:05 IST] - v1.18.0
- **Session:** Sab Card Back buttons arrange aur fix.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: bahut saare back button previously kaam nahi kar rahe, overlap ho rahe hain aur placeholders hain.
  - `installCardBackButtons()` ab har innermost card par **sirf ek** `← Back` button banata hai (bottom wala hata diya), wrapper aur pricing page skip.
  - Naya `wireBackButtons()` — saare `.card-back-btn`, "Cancel / Back" aur pricing back ko ek hi jagah `goBack()` se wire karta hai; `data-back-wired` se double-listener nahi.
  - 8 purane alag-alag cancel listeners remove; pricing back ka inline onclick hata kar central wiring kiya.
  - `goBack()` ab stale/self entries skip karke home par fallback karta hai.
  - Verify: served app.js me wiring, bottom button 0, `/api/info` 200, DB v1.18.0.
  - Rule **Section 15.66** me record.
  - Cache-busted `style.css?v=234` / `app.js?v=234`.
  - Bumped version to `v1.18.0`.
### [2026-12-05 19:19:57 IST] - v1.17.2
- **Session:** Dashboard Inward card — pending-only filter + Waiting state.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: button "Confirm Godown (N pending)" → "Confirm Inward (N pending)"; sirf pending records dikhein; confirm hone par table clear + button "Waiting..."; nayi inward aate hi wapas "Confirm Inward (N pending)".
  - `loadDashboardInward()` ab sirf `!godown_confirmed` records table me bharti hai.
  - Pending > 0 → button text + blink; pending 0 → button "Waiting...", blink off, table clear ("Sab confirmed — nayi inward ka intezaar hai.").
  - 10s poll (dashboard visible par) taaki nayi inward aate hi button turant badle; toggle state poll me preserve, sirf login par reset.
  - Verify: served app.js me dono strings, pending 2, `/api/info` 200, DB v1.17.2.
  - Rule **Section 15.65** update.
  - Cache-busted `style.css?v=233` / `app.js?v=233`.
  - Bumped version to `v1.17.2`.
### [2026-12-05 19:05 IST] - v1.17.1
- Session: v1.17.0 GitHub Actions build failure ke baad fresh rebuild.
- Code same (Dashboard Inward quick card); version/cache bump for new tag.
### [2026-12-05 18:59:19 IST] - v1.17.0
- **Session:** Dashboard me Inward quick-access toggle card.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: Dashboard placeholder me sabse pehle Inward table toggle card — toggle default off, tap par table dikhe. Confirm button blink kare jab toggle off aur pending records ho; na ho to blink nahi.
  - HTML: `#dashboardInwardCard` with switch `#dashboardInwardToggle`, `#dashboardInwardTableWrap`, `#dashboardInwardBody`, `#dashboardConfirmBlinkBtn`.
  - JS: `loadDashboardInward()` (admin-only) — `/api/inward/list` se table bharti hai; pending (`!godown_confirmed`) count ke saath blink button; toggle default off; button click → Inward page.
  - CSS: custom toggle switch + `@keyframes confirmBlink`.
  - Verify: served HTML/JS me card + loader, pending confirm 2, `/api/info` 200, DB v1.17.0.
  - Rule **Section 15.65** me record.
  - Cache-busted `style.css?v=231` / `app.js?v=231`.
  - Bumped version to `v1.17.0`.
### [2026-12-05 18:45:43 IST] - v1.16.4
- **Session:** Outward badge T&C — 2, 3, 7 remove.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: Outward badge ki Terms & Conditions me se 2, 3 aur 7 hata diye jayein.
  - Normal outward badge aur trip-mode badge dono ki T&C lists update; baqi terms sequential renumber (1-4).
  - Inward badge ki T&C unchanged.
  - Verify: served app.js me updated list, `/api/info` 200, DB v1.16.4.
  - Rule **Section 15.60** update.
  - Cache-busted `style.css?v=230` / `app.js?v=230`.
  - Bumped version to `v1.16.4`.
### [2026-12-05 18:36:01 IST] - v1.16.3
- **Session:** Outward trip badge footer restore.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne bataya: Outward share badge ka footer gayab ho gaya tha.
  - Root cause: trip mode branch me signature ke baad `ctx.restore(); return canvas;` tha — footer drawing skip ho jati thi.
  - Fix: trip mode me bhi red brand footer (`#7f1d1d`, "Original Brand - License Protected") wapas draw karta hai, return se pehle.
  - Verify: served app.js me footer code (3 occurrences), `/api/info` 200, DB v1.16.3.
  - Rule **Section 15.60** update.
  - Cache-busted `style.css?v=229` / `app.js?v=229`.
  - Bumped version to `v1.16.3`.
### [2026-12-05 11:13:46 IST] - v1.16.2
- **Session:** Employee Packing Orders — zero pending bales rows clear (DB safe).
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: Packing Orders me jin records ke Total Bales 0 (sab packed) hain woh table se clear hon — DB se delete nahi.
  - Root cause: `/api/packing-orders` filter `r.bales.length > 0` tha — bales array me packed bales bhi rehte the, isliye zero-pending records bhi aa rahe the.
  - Fix: server filter `r.pending_count > 0`; client `loadPackingOrders()` me bhi defensive filter.
  - Verify: pehle 8 records (7 me pending 0) → ab sirf 1 record (IN-05122026-0006, pending 5); DB me 9 inward / 58 bales safe.
  - Rule **Section 15.56** update.
  - Cache-busted `style.css?v=232` / `app.js?v=232`; DB version `v1.17.1`.
  - Bumped version to `v1.16.2`.
### [2026-12-05 11:01:55 IST] - v1.16.1
- **Session:** Packed record select par bale selection tak auto-scroll.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: Packed Bales table me koi record select karne par Outward page auto-scroll hokar bale numbers selection par rukna chahiye — manually scroll nahi karna.
  - `selectOutwardPackedOrder()` ke end me `#outwardBaleGrid` par `scrollIntoView({behavior:'smooth', block:'center'})` add kiya (fallback ke saath).
  - Verify: served app.js me auto-scroll code, `/api/info` 200, DB v1.16.1.
  - Rule **Section 15.64** me record.
  - Cache-busted `style.css?v=227` / `app.js?v=227`.
  - Bumped version to `v1.16.1`.
### [2026-12-05 10:51:58 IST] - v1.16.0
- **Session:** Outward delete = reversible (bales wapas), permanent nahi.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne bataya: Outward table se records delete karne par Packed Bales table me wapas nahi aa rahe the (UI refresh ki kami) aur poocha kya ye permanent delete hai.
  - Verify: DB me inward records aur packed bales safe the; API ab bhi 6 records 43+ bales ke saath return karta hai. Bug sirf UI refresh ka tha.
  - Fix: `deleteOutward()` ab `loadOutwardList()` + `loadOutwardPackedOrders()` + `loadInwardList()` sab refresh karta hai; confirm/message me clear kiya gaya ki inward record aur bales safe hain.
  - Rule: Outward delete **permanent nahi** — bales unlock ho kar Packing Orders me wapas aati hain; Inward delete permanent hota hai (user approved).
  - Verify: temp outward se 2 bales bheji → available 3/locked 2; delete → available 5/locked 0, status In Stock, trips 0.
  - Rule **Section 15.62** me record.
  - Cache-busted `style.css?v=228` / `app.js?v=228`; DB version `v1.16.2`.
  - Bumped version to `v1.16.0`.
### [2026-12-05 10:24:21 IST] - v1.15.0
- **Session:** Badge trip bugs — duplicate bales aur galat customer.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne bataya: Rajkamal ke badge me 3 trips dikhti thin aur 802,803,804 do baar (5 bales ke liye 8 bales ka delivery); ek trip ka customer Mahalaxmi Transport tha; dono badges ka outward no same dikh raha tha.
  - Root cause: trips query sirf `source_inward_id` se match karti thi — doosre customer ki outward entry bhi aa jati thi; duplicate bales dedupe nahi hote the; badge title pehli trip ka outward_no dikhata tha.
  - Fix: `GET /api/outward/packed-orders` trips me `o.customer_id = inward.customer_id` condition + cross-trip bale dedupe (Set).
  - Outward add me baleNumbers dedupe.
  - Badge trip mode me top row ab **Inward No** (pehle trip ka outward_no nahi) — har trip ki apni line me outward_no/date/time rehta hai.
  - Verify: record 16 (Rajkamal) ab 2 trips, bales 801,805 + 802,803,804 = **5 unique** (pehle 8); galat customer wali trip excluded; record 18 (Rashid) 1 trip, 5 bales. Share counts/customer as-is.
  - Rule **Section 15.61** me record.
  - Cache-busted `style.css?v=226` / `app.js?v=226`; DB version `v1.16.0`.
  - Bumped version to `v1.15.0`.
### [2026-12-05 09:55:58 IST] - v1.14.2
- **Session:** Trip boxes bade rakhe, dono Total ek line me.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: Trip 1/2/3 ke bale boxes compact mat karo — visible bade rahein; Total Bales aur Total Takha ko compact karke ek line me rakho.
  - Trip boxes wapas bade: 40x26, gap 6, 7 per line, font 15, header 10px; ab sirf pehle 3 trips dikhte hain.
  - Total Bales + Total Takha ab **ek hi line** me: left amber (#fef08a) "Total Bales", right red (#fee2e2) "Total Takha", values 24px — 2 patches ki jagah 44px ki ek line.
  - `totalsY = min(max(ty+8, 690), 770)`, `sepY = min(totalsY+54, 832)` — 3 trips (10 bales each) me bhi overlap nahi.
  - Verify: served app.js me naya code, `/api/info` 200, DB v1.14.2.
  - Rule **Section 15.60** update.
  - Cache-busted `style.css?v=224` / `app.js?v=224`.
  - Bumped version to `v1.14.2`.
### [2026-12-05 09:45:23 IST] - v1.14.1
- **Session:** Trip badge overlap fix (3+ trips).
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne bataya: 2 se zyada trips me Trip 3 ke bale boxes aur Total Bales patch overlap ho rahe the.
  - Trip mode layout compact kiya: box 30x22, gap 4, 10 columns, line height 26, header font 9; trip zone 542 se shuru.
  - Total patches ab **dynamic** — `balesPatchY = min(max(ty+6, 688), 712)`, `totalPatchY = balesPatchY+66`, `sepY = min(totalPatchY+18, 832)`.
  - 4 se zyada trips par sirf pehle 4 dikhaye jate hain + "+ N aur trip(s)" line (QR me sab trips rehte hain).
  - Verify: served app.js me compact layout, `/api/info` 200, DB v1.14.1.
  - Rule **Section 15.60** update.
  - Cache-busted `style.css?v=223` / `app.js?v=223`.
  - Bumped version to `v1.14.1`.
### [2026-12-05 09:22:04 IST] - v1.14.0
- **Session:** Pending badge share — red blinking circle.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: Completed Trips table me jin badges ka share count 0 (pending) hai unme red filled circle blink karna chahiye.
  - Completed rows me `share_count === 0` par `<span class="share-pending-dot">` (red #dc2626, 12px filled circle) + CSS `@keyframes sharePendingBlink`.
  - Share hone ke baad count > 0 ho jata hai aur dot apne aap hat jata hai (table refresh).
  - Verify: served app.js/style.css me class + animation, `/api/info` 200, DB v1.14.0.
  - Rule **Section 15.60** update.
  - Cache-busted `style.css?v=222` / `app.js?v=222`.
  - Bumped version to `v1.14.0`.
### [2026-12-05 09:10:03 IST] - v1.13.0
- **Session:** Share button sirf Completed Trips + badge share count.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: Packed Bales (Packing Orders) active table se Share Badge hatao; sirf Completed Trips table me rakho. Aur admin jis badge ko kitni baar share kare uska count chahiye.
  - Active Packed Records table se Share Badge button remove; Action column bhi hata diya.
  - DB: `inward_entries.badge_share_count`, `badge_last_shared_at`, `badge_last_shared_by`.
  - API `POST /api/outward/badge-share` {sourceInwardId} — sirf admin; har share par count +1, last shared info save.
  - Completed Trips table me **Share Count** ("x baar") aur Last Shared columns; button sirf admin ko.
  - `shareOutwardMergedBadge()` share se pehle count API call karti hai aur table refresh karti hai.
  - Verify: record 17 do baar share → count 2, last by "Firm Owner (Main Admin)"; employee share attempt → 403; cleanup kiya.
  - Rule **Section 15.60** update.
  - Cache-busted `style.css?v=225` / `app.js?v=225`; DB version `v1.15.0`.
  - Bumped version to `v1.13.0`.
### [2026-12-05 08:57:23 IST] - v1.12.0
- **Session:** Zero bales wale records table se clear (DB se nahi).
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: Packed Bales (Packing Orders) table me jinki bales 0 ho gayi hain woh table se clear ho jayein — sirf UI se, DB se remove/delete nahi.
  - `loadOutwardPackedOrders()` ab active (`packed_count > 0`) aur completed (`packed_count = 0` + trips) rows alag karta hai.
  - Active table me sirf bachi hui bales dikhti hain; completed rows **Completed Trips — Badge** table me shift (sirf Share Badge).
  - DB/API me sab records/trips waise hi rehte hain — koi delete nahi.
  - Verify: served app.js me clear message, HTML me completed table, `/api/info` 200, DB v1.12.0.
  - Rule **Section 15.60** update.
  - Cache-busted `style.css?v=220` / `app.js?v=220`.
  - Bumped version to `v1.12.0`.
### [2026-12-05 08:40:27 IST] - v1.11.0
- **Session:** Outward merged trip badge (ek hi badge, alag alag trip date/time).
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: 2-3 trips me bales gayi ho to alag alag badge nahi — ek hi badge me sab bales, har trip ki apni date/time ke saath merge honi chahiye.
  - `GET /api/outward/packed-orders` ab har record ke liye `trips` array (outward_no, outward_at, bale_numbers, transport...) bhi deta hai; fully delivered records bhi badge ke liye include.
  - `buildOutwardBadgeCanvas()` me trip mode: 7 compact rows + "Trip-wise Bales (same badge)" section — har trip ki line (date/time + outward no) aur uski bales bold boxes; Total Bales/Total Takha patches; QR me har trip ka detail.
  - Outward page ki **Packed Records** table me **Share Badge** button — selected packed record ka merged badge banata hai (per-trip row wala Share Badge hata diya gaya).
  - Verify: live data me IN-05122026-0003 ke 2 trips (08:25:53 AM → 3 bales, 08:26:12 AM → 5 bales) API se mile; served JS me merge function + trip badge code, server 200.
  - Rule **Section 15.60** me mandatory record.
  - Cache-busted `style.css?v=221` / `app.js?v=221`; DB version `v1.13.0`.
  - Bumped version to `v1.11.0`.
### [2026-12-05 08:20:58 IST] - v1.10.0
- **Session:** Outward trip-wise bale selection (employee packing jaisa).
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: transport 2-3 trips me bales le jata hai, random bale numbers ke saath — admin ko bhi wahi bold bale boxes + red lock logic chahiye.
  - `GET /api/outward/packed-orders` ab har bale ke saath `locked` flag bhi deta hai (already outward/delivered bales ke liye).
  - Packed record select karne par ab **sab bales auto-select nahi** — sab bold boxes dikhte hain; admin jis trip ke liye jitni bales chaahe tap karke select karta hai (random bales bhi).
  - `POST /api/outward/add` validation: sirf packed **aur abhi-tak-na-bheji-gayi** bales allow; already delivered bale dobara bhejne par 400.
  - UI: bold bale boxes, selected = blue, saved = full red + 🔒 lock; Total Bales/Total Takha tap ke saath auto update.
  - Verify: 5 packed bales → trip 1 me 006,007 (2) → baqi 3 available, 006/007 locked; locked bale 006 dobara bhejne par error; trip 2 me 008,009,010 → inward status Delivered to Transport. Test records cleanup.
  - Rule **Section 15.59** me mandatory record.
  - Cache-busted `style.css?v=219` / `app.js?v=219`; DB version `v1.11.0`.
  - Bumped version to `v1.10.0`.
### [2026-12-05 08:05:27 IST] - v1.9.0
- **Session:** Outward ko Inward se hata kar Packing Orders (packed records) se integrate karna.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: purana Inward integration remove karo; ab Outward packed records se bana hai.
  - Purana integration hata diya: Outward card me Customer/Code/Token/Quality/Bale dropdowns ab inward ledgers/entries se nahi bhare jate.
  - Naya flow: Outward page par **Packed Records (Packing Orders)** table — admin row select karta hai; Customer Name, Code, Token, Quality, Total Takha, Total Bales, Bale Numbers us packed record se **auto fill**.
  - Sirf Transport / Tempo Numbers / Transport Hammal inline dropdowns manually select karte hain (Outward-master ledgers).
  - APIs: `GET /api/outward/packed-orders` (godown-confirmed + packed bales), `POST /api/outward/add` ab `sourceInwardId` leta hai aur top fields DB se derive karta hai (sirf packed bales allow).
  - `outward_entries.source_inward_id` column; outward list me `source_inward_no` bhi dikhta hai.
  - Verify: record 19 confirm + 5/5 bales pack → outward packed-orders me mila → outward add (sirf sourceInwardId + transport details) → customer RS-SSG/NOORI SUPER, 5 bales, source_inward_id=19, inward status = Delivered to Transport. Test cleanup kiya.
  - Rule **Section 15.58** me mandatory record.
  - Cache-busted `style.css?v=218` / `app.js?v=218`; DB version `v1.10.0`.
  - Bumped version to `v1.9.0`.
### [2026-12-05 07:39:31 IST] - v1.8.0
- **Session:** Packing Order — bale select, pack aur red lock.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: Employee ek record select kare, uski bales table ke upar bold/bade boxes me dikhein; bale pack karte hi us number ka box full red ho kar lock ho jaye, agle bales bhi waise hi.
  - DB: `inward_bales` me `packed`, `packed_at`, `packed_by` columns (migration + fresh schema).
  - `GET /api/packing-orders` ab har record ke liye `bales: [{id, number, packed, packed_by}]`, `pending_count`, `all_packed` deta hai.
  - `POST /api/packing-orders/pack` {id} — admin/employee; bale ko packed=1 karta hai, already packed ho to ignore.
  - UI: Employee dashboard aur Packing Orders page dono par **Selected Record** panel + bade bold bale boxes; row click se record select; tap par bale full red + 🔒 lock; progress `Packed x / y`.
  - Verify: IN-05122026-0005 ke 5 bales; bale 006 pack → packed=true, packed_by save, pending 5→4; cleanup kiya.
  - Rule **Section 15.57** me mandatory record.
  - Cache-busted `style.css?v=217` / `app.js?v=217`; DB version `v1.9.0`.
  - Bumped version to `v1.8.0`.
### [2026-12-05 07:26:31 IST] - v1.7.1
- **Session:** Employee login me Packing Orders visibility fix.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne bataya: confirmed inward records Admin Packing Orders me dikhte hain, Employee login me nahi.
  - Check: API `/api/packing-orders` employee token ke saath bhi 7 records return kar raha hai — problem UI visibility thi.
  - Fix: Employee Dashboard me **Packing Orders** card (`labourControlSection` + `labourPackingOrdersBody`) add kiya; login hote hi `loadPackingOrders()` call.
  - `loadPackingOrders()` ab dono tables (page + employee dashboard) ko bharti hai; empty state bhi dono me dikhata hai.
  - Verify: served HTML/JS me dono IDs, `/api/info` 200, DB v1.7.1.
  - Rule **Section 15.56** update.
  - Cache-busted `style.css?v=215` / `app.js?v=215`.
  - Bumped version to `v1.7.1`.
### [2026-12-05 07:07:02 IST] - v1.7.0
- **Session:** Inward → Outward gap fill: Admin Godown confirm → Employee Packing Order.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne bataya: Inward record (naya ya purana) pehle Admin manually godown arrival confirm karega; confirm ke baad Employees ko Packing Order dikhna chahiye.
  - DB: `inward_entries` me `godown_confirmed`, `godown_confirmed_at`, `godown_confirmed_by` columns (migration + fresh schema).
  - Admin API `POST /api/inward/confirm-godown` {id} — sirf admin; confirm ke baad Inward table me "Confirm Godown" button hat jata hai aur detail me Godown: Confirmed (by/at) dikhta hai.
  - API `GET /api/packing-orders` — admin + employee; sirf confirmed records, `status <> 'Delivered to Transport'`, aur bale-level filter se jo bales abhi delivered nahi hain.
  - New page **Packing Orders** (Transactions submenu) — table: Date, Inward No, Customer, Code, Token, Quality, Bales to Pack, Total, Confirmed By, Status.
  - Verify: pehle orders 0 → admin confirm id 19 → orders 1 (IN-05122026-0005, bales 006-010, by Firm Owner); employee login se GET 200; employee confirm attempt 403; test cleanup (godown flag wapas 0).
  - Rule **Section 15.56** me mandatory record.
  - Cache-busted `style.css?v=216` / `app.js?v=216`; DB version `v1.8.0`.
  - Bumped version to `v1.7.0`.
### [2026-12-05 06:41:17 IST] - v1.6.2
- **Session:** Inward Edit Save bug fix.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne bataya: IN-05122026-0005 (ya koi bhi inward record) Edit to hota hai par Save dabane par bahar kar deta hai.
  - Root cause: `closeEditInwardModal()` reference to thi par **definition nahi** — save success ke baad aur close/cancel par ReferenceError aa raha tha (try/catch me "Server error" dikhta tha).
  - Fix: `closeEditInwardModal()` add kiya (modal `.open` class remove karta hai).
  - Audit: baaki sab `close*Modal` helpers defined hain (local arrow wale bhi theek).
  - Verify: served app.js me function, `/api/inward/update` API direct test success (id 19, same values, DB unchanged), server 200.
  - Rule **Section 15.54** me note.
  - Cache-busted `style.css?v=214` / `app.js?v=214`; DB version `v1.7.0`.
  - Bumped version to `v1.6.2`.
### [2026-12-05 05:28:55 IST] - v1.6.1
- **Session:** Outward Bale Numbers — sirf undelivered (In Stock) bales.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: Delivered to Transport bales Outward dropdown me nahi dikhte; sirf us customer ke In Stock bales dikhein — saare customers ki list nahi.
  - `GET /api/outward/options` bale query me `NOT EXISTS` filter: bale number kisi bhi outward record me usi customer ke liye maujood ho to exclude.
  - Customer filter pehle se hai; code/token/quality cascade bhi bales par lagta hai. `allBales` bhi ab filtered (sirf selected customer ke undelivered bales).
  - Verify: customer 4 (Rajkamal) → [501,502,503,504,505] (300-304 delivered hat gaye); customer 2 → [2000..2009]; bina code/token par bhi customer 4 ke sirf undelivered bales.
  - Rule **Section 15.55** me mandatory record.
  - Cache-busted `style.css?v=213` / `app.js?v=213`; DB version `v1.6.2`.
  - Bumped version to `v1.6.1`.
### [2026-12-05 05:17:06 IST] - v1.6.0
- **Session:** Inward table me Delivery Status column.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne bataya: 300-304 bales pack ho kar transport ko deliver ho chuke hain — Inward table/DB me Status column chahiye.
  - DB: `inward_entries.status TEXT DEFAULT 'In Stock'` (fresh schema + migration).
  - Server: `syncInwardDeliveryStatus()` — outward_bales se customer+bale match karke status:
    - sab bales outward me → **Delivered to Transport**
    - kuch bales → **Partially Delivered**
    - koi nahi → **In Stock**
  - Sync calls: outward add/update/delete ke baad aur `/api/inward/list` par (hamesha accurate), startup par backfill.
  - UI: Inward table me new **Status** column (Bale Numbers ke baad, Action se pehle), coloured badge (green/amber/indigo), expand detail me bhi Status; colspan 12.
  - Verify: IN-02122026-0002 (300-304) = Delivered to Transport; 0003 = In Stock; temp outward se partial test → Partially Delivered, delete ke baad wapas In Stock; cleanup kiya (1 outward record safe).
  - Rule **Section 15.54** me mandatory record.
  - Cache-busted `style.css?v=212` / `app.js?v=212`; DB version `v1.6.1`.
  - Bumped version to `v1.6.0`.
### [2026-12-04 21:20:44 IST] - v1.5.10
- **Session:** APK download issue — GitHub build failure ke baad safer rebuild.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne bataya APK download nahi ho raha. Check: tag v1.5.9 GitHub par hai par release nahi — Actions run 47346562581 **failure** (step "Build debug APK"), latest available release **v1.5.8**.
  - Native risk hataya: `MainActivity.onResume()` override + `evaluateJavascript` hata diya; auto-retry ab pure JS se (`focus` + `visibilitychange`) chalata hai.
  - `openTermux()` ab bhi Termux Settings activity kholta hai (v1.5.9 se).
  - Verify: served JS me `resumeBootCheck`, `/api/info` 200, DB v1.5.10, cache v210.
  - Rule **Section 15.53** update.
  - Bumped version to `v1.5.10`.
### [2026-12-04 19:12:12 IST] - v1.5.9
- **Session:** Open Termux → Settings + wapas aate hi auto retry.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne bataya: "Open Termux" dabane par sirf terminal khulta tha, app wapas failure screen par hi rahata tha.
  - Native `openTermux()` ab seedha **Termux Settings activity** (`com.termux.app.activities.SettingsActivity`) kholta hai; fallback launcher.
  - `MainActivity.onResume()` se JS hook `window.onPackingOrbitResume()` call — jab boot overlay dikhe to turant dobara `bootPackingOrbit()` (native start + poll).
  - Button label: **Open Termux Settings**.
  - Verify: served HTML me label, app.js me hook, `/api/info` 200, DB v1.5.9.
  - Rule **Section 15.53** update.
  - Cache-busted `style.css?v=209` / `app.js?v=209`.
  - Bumped version to `v1.5.9`.
### [2026-12-04 19:02:43 IST] - v1.5.8
- **Session:** Boot screen — Retry ab server start bhi karta hai.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne bataya: pehli screen "Server start ho raha hai...", doosri "Local server start nahi hua..." aur Retry dabane par app start nahi hota tha.
  - Root cause: Retry sirf `/api/info` ko dobara poll karta tha; server start karne ki koshish nahi karta tha (Termux run-command permission/setting band hone par koi retry nahi).
  - Native bridge me `startServer()` aur `openTermux()` add kiye.
  - `bootPackingOrbit()` ab har boot/Retry par pehle native `startServer()` call karta hai, phir poll karta hai.
  - Failure screen me ab **Retry** + **Open Termux** dono buttons; message me clear instruction.
  - Verify: served HTML me Open Termux button, app.js me native startServer call, `/api/info` 200, DB v1.5.8.
  - Rule **Section 15.53** update.
  - Cache-busted `style.css?v=208` / `app.js?v=208`.
  - Bumped version to `v1.5.8`.
### [2026-12-04 18:55:02 IST] - v1.5.7
- **Session:** App server ke bina kyun nahi chalta — root cause + auto-start fallback.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne poocha: app server start kiye bina kyun nahi launch hota hai.
  - Root cause: APK ke web assets local hain, lekin `app.js` har `/api/` call ko `http://127.0.0.1:3000` par bhejta hai — Node server band hone par login/API sab fail. Auto-start sirf Termux:Tasker par tha, jo phone par **install hi nahi** (sirf com.termux).
  - Fix: `MainActivity.onCreate()` me pehle **direct Termux RUN_COMMAND** (`com.termux.RUN_COMMAND` → `com.termux.app.RunCommandService`) — Tasker fallback ke saath.
  - App me **server boot overlay** add: `/api/info` ko 30×400ms poll, ready hone par UI init; timeout par clear message + Retry button.
  - One-time user setup: Termux → Settings → **Allow External Apps** ON.
  - Verify: served HTML/JS me overlay + boot function, `/api/info` 200, DB v1.5.7.
  - Rule **Section 15.53** me record.
  - Cache-busted `style.css?v=207` / `app.js?v=207`.
  - Bumped version to `v1.5.7`.
### [2026-12-04 17:40:29 IST] - v1.5.6
- **Session:** Outward saved record check + Red-header Outward Badge.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Saved outward record verify kiya: OUT-04122026-0001, Rajkamal (9172583355), Code NM, Token Rajkamal Plus, Quality Cot - 66 x 52 -:9 takha, 45 takha, 5 bales (300-304), transport details.
  - Inward badge (green header) ke blueprint par **Outward Badge** banaya — **red header** (`#7f1d1d`), red footer, OUTWARD ENTRY title, rose/amber total patches, outward T&C, QR me outward + transport details, signature + stamp.
  - Outward list API me `mobile_number` add (direct WhatsApp chat ke liye).
  - Outward table me **Share Badge** button; `window.shareOutwardOnWhatsApp(id)` — native bridge se image direct customer chat, web par navigator.share. PNG 638x1011 @300 DPI.
  - Verify: served app.js me dono functions, outward list API mobile ke saath, server 200.
  - Rule **Section 15.52** me mandatory record (15.42 ka "Share Badge sirf Inward" superseded).
  - Cache-busted `style.css?v=211` / `app.js?v=211`; DB version `v1.6.0`.
  - Bumped version to `v1.5.6`.
### [2026-12-04 17:21:47 IST] - v1.5.5
- **Session:** Outward — Customer Name se Quality tak sirf Inward-master ledgers.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne confirm kiya: Outward card ke **Customer Name → Customer Code → Customer Token → Quality** dropdowns sirf **Inward Master ke Default Groups ki ledgers** se values lein; inward saved records in fields ke liye nahi.
  - `GET /api/outward/meta`: customers ab Inward-master ledgers se (dedupe by customer), Outward-master customer list rule 15.49 superseded.
  - `GET /api/outward/options`: codes/tokens/qualities ab `ledgers` (Inward master, customer ke liye) se; qualityTakha ledger ke `per_bales_takha` se.
  - **Bale Numbers** apni jagah Inward saved records (`inward_entries` + `inward_bales`) se — user ki doosri shaart.
  - Verify: outward customers = Rajkamal, Faizan Seth (Mahalaxmi nahi); Rajkamal → Code NM, Token Rajkamal Plus, Quality Cot - 66 x 52 -:9 takha, Takha 9, bales 300-304/501-505; Faizan → FF, FAMOUS, PC Quality.
  - Bug fix: meta me customer duplicate (har ledger ke group se DISTINCT fail) → GROUP BY c.id.
  - Rule **Section 15.51** me mandatory record.
  - Cache-busted `style.css?v=206` / `app.js?v=206`; DB version `v1.5.6`.
  - Bumped version to `v1.5.5`.
### [2026-12-04 16:10:36 IST] - v1.5.4
- **Session:** Outward — Inward saved records ke mutabiq cascading inline dropdowns.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: audit ki gayi tamam Inward-dependent fields ki inline dropdowns unki apni specific field ke Inward saved records se chalni chahiye.
  - Implemented cascade: **Customer Name → Customer Code → Customer Token → Quality → Bale Numbers**.
  - `GET /api/outward/options` me optional `code`, `token`, `quality` params; `inward_entries` aur `inward_bales` dono par cascading WHERE lagta hai.
  - Client `loadOutwardOptions(customerId, stage, code, token, quality)` — har stage sirf agla dropdown bharata hai, pichhle selection badalne par aage wale clear + reload.
  - Per-bale Takha selected quality ke Inward record se; Total Takha/Total Bales auto.
  - Edit modal bhi saved code/token/quality ke saath bale options laata hai.
  - Verify: customer=4 → codes [NM]; +code → tokens [Rajkamal Plus]; +token → qualities [Cot - 66 x 52 -:9 takha]; +quality → bales [300-304, 501-505]; outward customer=8 → sab khali.
  - Rule **Section 15.50** me mandatory record.
  - Cache-busted `style.css?v=205` / `app.js?v=205`; DB version `v1.5.5`.
  - Bumped version to `v1.5.4`.
### [2026-12-04 15:58:17 IST] - v1.5.3
- **Session:** Outward Card — Inward values nikalna (Inward card jaisa symmetry).
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: jaise Inward Customer Name se Mahalaxmi Transport (Outward) hataya tha, waise hi Outward me Inward ke ledgers nahi aane chahiye.
  - `GET /api/outward/meta` — customers ab sirf `default_master = 'Outward Group'` (ab sirf Mahalaxmi Transport).
  - `GET /api/outward/ledger-options` — ab sirf Outward-master ledgers.
  - `/api/outward/options` — Transport/Tempo/Hammal sirf Outward-master groups; bina customer select kiye Code/Token/Quality/Bale khali (purane Inward ledger values ab default me list nahi hote).
  - Outward Edit modal ka Customer dropdown bhi sirf Outward-master; bale options selected outward customer se load.
  - Verify: outward customers = Mahalaxmi Transport; options without/with customer me inward codes/tokens/qualities/bales nahi; transports = Mahalaxmi Transport. Inward card unchanged.
  - Rule **Section 15.49** me mandatory record.
  - Cache-busted `style.css?v=203` / `app.js?v=203`; DB version `v1.5.4`.
  - Bumped version to `v1.5.3`.
### [2026-12-04 15:40:03 IST] - v1.5.2
- **Session:** Bug fix — Inward Customer Name me Mahalaxmi Transport.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne bataya: Mahalaxmi Transport (Outward Group ledger) Inward Customer Name dropdown me aa raha hai.
  - Root cause: `loadInwardMeta()` Customer Name ko `/api/inward/meta` se nahi, `/api/admin/ledgers` se banata hai — pehle koi master filter nahi tha.
  - Fix: `GET /api/admin/ledgers` response me `under_master` (`g.default_master`) add; `loadInwardMeta()` me sirf `under_master === 'Inward Group'` ki ledgers se customer list.
  - Verify: customer dropdown ab Rajkamal + Faizan Seth (Mahalaxmi Transport excluded — Outward), server 200.
  - Rule **Section 15.48** clarify: Customer Name source = Inward-master ledgers.
  - Cache-busted `style.css?v=202` / `app.js?v=202`; DB version `v1.5.3`.
  - Bumped version to `v1.5.2`.
### [2026-12-04 15:25:21 IST] - v1.5.1
- **Session:** Inward Edit modal — sirf Inward Database customers.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Inward entry Edit modal bhi ab sirf **Inward Group master** ke customers dikhata hai (pehle `/api/admin/customers` ki poori list aati thi).
  - `GET /api/admin/customers` response me `under_master` (`g.default_master`) add kiya; client `openEditInward()` me `under_master === 'Inward Group'` filter.
  - Verify: admin customers list me Mahalaxmi Transport = Outward Group, baaki 3 = Inward Group.
  - Rule **Section 15.48** update (edit modal bhi cover).
  - Cache-busted `style.css?v=200` / `app.js?v=200`; DB version `v1.5.2`.
  - Bumped version to `v1.5.1`.
### [2026-12-04 15:20:03 IST] - v1.5.0
- **Session:** Inward Card — sirf Inward Database (Inward Group master) values.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne clarify kiya: Default Masters system se groups assign hue, Ledger → Create se ledgers un Default Groups ke under bane. Ab Inward card me Date & Time aur Inward No. ke baad **har field ki inline dropdown sirf Inward Group master** ke andar se values dikhaye.
  - `GET /api/inward/meta` — customers list ab sirf un customers ki jinki group ka `default_master = 'Inward Group'`.
  - `GET /api/inward/ledger-options?customerId=` — Code / Token / Quality ab sirf Inward-master groups ki ledgers se.
  - Verify: inward meta me sirf Rajkamal, Rashid Seth, Faizan Seth (Mahalaxmi Transport — Outward master — excluded); ledger-options sirf Inward ledgers.
  - Rule **Section 15.48** me mandatory record.
  - Cache-busted `style.css?v=199` / `app.js?v=199`; DB version `v1.5.1`.
  - Bumped version to `v1.5.0`.
### [2026-12-04 15:09:12 IST] - v1.4.4
- **Session:** Inward Card Operation Review — Customer Name Fix.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha Inward card operate karke dekhein — step-by-step review kiya.
  - Observed: Date/Inward No auto, Customer Name dropdown, Code/Token/Quality dropdowns selected customer ke ledgers se, Bale Numbers numeric boxes, Total Takha auto.
  - Bug: `/api/inward/meta` customer list me `customer_name` nahi tha — dropdown me naam blank aa raha tha. Fix: SELECT me customer_name add.
  - Verify: ab names dikhte hain (Rajkamal, Rashid Seth, Faizan Seth, Mahalaxmi Transport).
  - Cache-busted `style.css?v=198` / `app.js?v=198`; DB version `v1.5.0`.
  - Bumped version to `v1.4.4`.

### [2026-12-04 15:00:31 IST] - v1.4.3
- **Session:** Two Logical Databases — Inward & Outward.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne confirm kiya: project me **do main Database** — **Inward** aur **Outward** — **logical grouping** ke taur par (ek hi DB file, alag physical files nahi).
  - Rule: `default_master = 'Inward Group'` wale saare groups = **Inward Database**; `default_master = 'Outward Group'` wale = **Outward Database**.
  - Current: Inward 10 groups, Outward 4 groups (koi unassigned nahi).
  - Default Masters card me ab summary line dikh jati hai: "Inward Database: 10 groups | Outward Database: 4 groups".
  - Rule **Section 15.47** me mandatory record.
  - Cache-busted `style.css?v=197` / `app.js?v=197`; DB version `v1.4.4`.
  - Bumped version to `v1.4.3`.

### [2026-12-04 14:39:16 IST] - v1.4.2
- **Session:** Ledger Create — Edit / Alter.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: Create kiye hue Ledgers ko edit/alter karna hai.
  - `buildGroupTables()` me optional Action column + Edit button support add kiya.
  - Ledger → Create ki group-wise tables me har row par **Edit** button; modal: Register Customer, Ledger Name, Under, conditional **Per Bales Takha** (Quality group).
  - Server: `POST /api/admin/ledgers/update` — admin-only, customer/group/takha validation, created_at preserve.
  - Verify: temp ledger create → update (name + under group) → list verify → cleanup (7 ledgers safe), served hooks, server 200.
  - Rule **Section 15.46** me record.
  - Cache-busted `style.css?v=196` / `app.js?v=196`; DB version `v1.4.3`.
  - Bumped version to `v1.4.2`.

### [2026-12-04 14:23:29 IST] - v1.4.1
- **Session:** Create Group — Edit / Alter.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: Create Group card me created group ko edit/alter karne ki zarurat hai.
  - Create Group table me **Action → Edit** button; Edit modal (Group Name + Default Master inline dropdown).
  - Server: `POST /api/admin/groups/update` — admin-only, duplicate name check (self exclude), valid master check, created_at preserve.
  - Verify: temp group create → update (name + master dono badle) → list me verify → cleanup (14 groups safe), served hooks, server 200.
  - Rule **Section 15.45** me record.
  - Cache-busted `style.css?v=195` / `app.js?v=195`; DB version `v1.4.2`.
  - Bumped version to `v1.4.1`.

### [2026-12-04 14:13:24 IST] - v1.4.0
- **Session:** App Tap = Auto Server Start (Termux:Tasker).
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: bar baar "server start kijiye" bolna nahi — app tap karte hi server start ho.
  - MainActivity.onCreate me `startServerViaTermux()` — Termux:Tasker `FIRE_SETTING` broadcast with exact extras (EXECUTABLE, ARGUMENTS, VERSION_CODE, WORKDIR, TERMINAL=false, WAIT_FOR_RESULT=false).
  - AndroidManifest me `com.termux.permission.RUN_COMMAND` + queries for `com.termux.tasker` / `com.termux`.
  - Start script `/sdcard/Download/packing_orbit_start_server.sh` — already-running check (`pgrep`) + `nohup node server/index.js`.
  - One-time user setup: Termux:Tasker install + RUN_COMMAND permission + script copy to `~/.termux/tasker/` + Termux storage permission.
  - Rule **Section 15.44** me record.
  - Cache-busted `style.css?v=194` / `app.js?v=194`; DB version `v1.4.1`.
  - Bumped version to `v1.4.0`.

### [2026-12-04 13:10:01 IST] - v1.3.1
- **Session:** Create Group — Default Master Field.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: Admin Control Panel → Create Group card me Group Name ke baad **Default Master \*** field add karein (inline dropdown of Default Masters).
  - Field: `groupMaster` dropdown with **Inward Group / Outward Group**.
  - DB: `groups.default_master` (nullable) + migration. Server: required validation, store + list include.
  - Create Group aur Delete Group tables me **Default Master** column add (Section 15.33).
  - Verify: create with `Inward Group` SUCCESS, invalid master 400, list me master dikha, cleanup, server 200.
  - Rule **Section 15.43** me update.
  - Cache-busted `style.css?v=193` / `app.js?v=193`; DB version `v1.4.0`.
  - Bumped version to `v1.3.1`.

### [2026-12-04 12:51:33 IST] - v1.3.0
- **Session:** Two Default Masters — Inward Group & Outward Group.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne Admin Control Panel me do Default Masters create karne kaha: **Inward Group** aur **Outward Group**.
  - DB seed (`db.js`) me dono groups auto-create (`INSERT` agar pehle se na ho) — fresh install par bhi rahenge.
  - Admin Control Panel me naya sub-menu + card **Default Masters** — table (Master Name, Created IST) sirf inhi dono ko dikhata hai.
  - Verify: dono groups DB me (created 12:51:46 IST), groups API me 14 groups including dono, served hooks, server 200.
  - Rule **Section 15.43** me record.
  - Cache-busted `style.css?v=192` / `app.js?v=192`; DB version `v1.3.1`.
  - Bumped version to `v1.3.0`.

### [2026-12-03 21:56:16 IST] - v1.2.4
- **Session:** Outward Bale Numbers — Customer-only Inward Records.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne clarify kiya: **sirf Outward me selected Customer Name ke Inward records** Bale Numbers dropdown me dikhein — saare customers ke nahi (v1.2.3 wala `allBales` revert).
  - Client ab filtered `d.bales` use karta hai (API `?customerId=` se filtered), entry + edit dono me.
  - Multi-select overwrite fix (v1.2.3) waise hi rahega.
  - Verify: served `setOutwardBaleOptions(d.bales)` present, CSS/JS v190, server 200.
  - Rule **Section 15.42** me update.
  - Cache-busted `style.css?v=191` / `app.js?v=191`; DB version `v1.3.0`.
  - Bumped version to `v1.2.4`.

### [2026-12-03 21:43:06 IST] - v1.2.3
- **Session:** Outward Bale Numbers Dropdown Fix.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Issue: Bale Numbers inline dropdown khulne par "Koi option nahi" dikh jata tha ya list overwrite ho jati thi.
  - Root cause: generic `initFieldDropdowns()` har dropdown open par `renderFieldDropdownList(key)` call karta hai — multi-select (`data-multi="1"`) ke liye state nahi hoti, isliye wo list ko "Koi option nahi" se replace kar deta tha.
  - Fix: multi-select dropdowns ke liye generic render skip (`if (wrap.dataset.multi !== '1')`).
  - User ne kaha "Inward DB me jo bhi records hain har customer ke woh dikhne chahiye" — API ab `allBales` bhi deta hai (saare customers ke Inward bale numbers). Bale dropdown hamesha `allBales` dikhata hai; Code/Token/Quality customer-scoped rahte hain.
  - Verify: customer 4 → filtered bales 10, allBales 20; no customer → 20 bales; served hook present, server 200.
  - Rule **Section 15.42** me update.
  - Cache-busted `style.css?v=190` / `app.js?v=190`; DB version `v1.2.4`.
  - Bumped version to `v1.2.3`.

### [2026-12-03 21:17:35 IST] - v1.2.2
- **Session:** Outward Edit Modal — Bale Numbers Inline Dropdown.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Entry card me Bale Numbers pehle se inline multi-select dropdown tha, lekin **Edit modal** me abhi bhi numeric text boxes the — user ne wahi notice kiya.
  - Edit modal ka Bale Numbers block bhi **inline multi-select dropdown** me convert kiya (`editOutwardBalesInput` / `editOutwardBalesList`).
  - `editOutwardSelectedBales` state + `initEditOutwardBaleMulti()` + `setEditOutwardBaleOptions()` — options `outwardOptionsCache.bales` (ussi customer ke Inward bales) se.
  - Edit submit ab selected array bhejta hai; customer change parClear.
  - Verify: served HTML/JS hooks, syntax OK, server 200.
  - Rule **Section 15.42** me update.
  - Cache-busted `style.css?v=189` / `app.js?v=189`; DB version `v1.2.3`.
  - Bumped version to `v1.2.2`.

### [2026-12-03 21:07:00 IST] - v1.2.1
- **Session:** Outward — Customer-wise Inward Filtering.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: Customer Name select karne par Code/Token/Quality/Bale Numbers ki inline dropdowns me **sirf usi Customer ke Inward records** dikhein, doosre customer ke nahi.
  - `GET /api/outward/options?customerId=` ab inward_entries + inward_bales ko customer_id se filter karta hai.
  - Client: customer select karte hi baaki 4 dropdowns clear + `loadOutwardOptions(chosen.value)`.
  - Verify: Rajkamal (id 4) → Code `NM`, Token `Rajkamal Plus`, Quality `Cot...`, Bales `300..505`; Faizan (id 2) → Code `FF`, Token `FAMOUS`, Quality `PC...`, Bales `2000..2009` — alag-alag ✅.
  - Cache-busted `style.css?v=188` / `app.js?v=188`; DB version `v1.2.2`.
  - Bumped version to `v1.2.1`.

### [2026-12-03 20:42:51 IST] - v1.2.0
- **Session:** Outward Card Amendments — Inwarded-only Lists + Transport Fields.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Fields Order: Date/Time, Outward No, Customer Name (as-is), phir:
    - **Customer Code** — inline dropdown of **Inwarded-only Codes** (inward_entries).
    - **Customer Token** — inline dropdown of **Inwarded-only Tokens**.
    - **Quality** — inline dropdown of **Inwarded-only Qualities**.
    - **Bale Numbers** — inline **multi-select dropdown** of **Inwarded-only Bale Numbers** (tap toggle, selected comma-joined).
    - **Total Takha** — auto formula (quality ke inward per-bales takha × selected bales).
    - **Total Bales** — selected bales count.
    - **Transport / Tempo Numbers / Transport Hammal** — inline dropdowns of **Ledger-created** records under respective groups.
  - Naya API `GET /api/outward/options` (inward values + ledger transport groups). DB migration: `outward_entries.transport`, `tempo_number`, `transport_hammal`.
  - Add/update/list aur table (14 cols) me naye fields. Edit par naye fields preserve.
  - Verify: options API codes `[NM, FF]`, tokens `[Rajkamal Plus, FAMOUS]`, qualities 2, bales 20; save with transport/tempo/hammal SUCCESS; cleanup; served hooks; server 200.
  - Rule **Section 15.42** me update.
  - Cache-busted `style.css?v=187` / `app.js?v=187`; DB version `v1.2.1`.
  - Bumped version to `v1.2.0`.

### [2026-12-03 18:34:05 IST] - v1.1.0
- **Session:** Outward Card — Same Design As Inward.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Outward placeholder ko Inward jaisa poora card banaya: auto Date/Time (`DD-MM-YYYY hh:mm:ss AM/PM`), auto `OUT-DDMMYYYY-NNNN`, Customer Name / Code / Token / Quality (inline dropdowns from selected customer ke ledgers), Total Takha auto formula, Bale Numbers (5-digit numeric boxes, 3 per line, Enter fast entry), Total Bales.
  - Table: "Outward" heading, row expand/collapse (▶), **Edit / Delete** actions, colour strip separator (amber).
  - Edit modal + APIs: `GET /api/outward/meta`, `GET /api/outward/ledger-options`, `POST /api/outward/add`, `/update`, `/delete`, `GET /api/outward/list`.
  - DB: `outward_entries` + `outward_bales` tables.
  - Verify: meta `OUT-03122026-0001`, save SUCCESS with 2 bales, list OK, cleanup, served hooks, server 200.
  - Rule **Section 15.42** me record.
  - Cache-busted `style.css?v=186` / `app.js?v=186`; DB version `v1.2.0`.
  - Bumped version to `v1.1.0`.

### [2026-12-03 15:51:37 IST] - v1.0.7
- **Session:** Customer Login Set Like Employees.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha Customer login ko Employees jaisa set karna hai.
  - Customer registration par ab `users` me `role='customer'` account banta hai — **mobile + generated strong PIN** se login.
  - Login endpoint ab **password ya PIN** dono accept karta hai.
  - Public API `/api/public/customers` (naam + mobile + under group, PIN nahi) — Customer tab ke quick-login list me customers dikhte hain.
  - Purane 2 customers (Rajkamal 9172583355, Rashid Seth 9172800584) ko strong PIN se backfill kiya; teesra mobile 9371783705 employee ke liye already use ho raha tha — skip.
  - Verify: customer login SUCCESS (role=customer, firm Hans Packing Firm); wrong firm block; cleanup, server 200.
  - Rule **Section 15.41** me record.
  - Cache-busted `style.css?v=185` / `app.js?v=185`; DB version `v1.1.0`.
  - Bumped version to `v1.0.7`.

### [2026-12-03 15:12:27 IST] - v1.0.6
- **Session:** Strong PIN Generation.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha strong PIN ki zarurat hai (6-digit numeric kamzor tha).
  - Naya `generateStrongPin()` — **12 characters**, upper + lower + digit + special (`!@#$%&*`), `crypto.randomInt` se cryptographic random, Fisher-Yates shuffle.
  - Saare auto-generated PINs (Customer, Employee, Admin) ab is function se ban rahe hain (4 jagah replace).
  - Verify: temp employee ka PIN `5YSw&@5*&rBB` (12 chars, mixed) — usse login SUCCESS; cleanup ke baad 1 employee, 6 users.
  - Ye purely server-side hai — client UI change nahi.
  - Rule **Section 15.40** me record.
  - Cache-busted `style.css?v=184` / `app.js?v=184`; DB version `v1.0.7`.
  - Bumped version to `v1.0.6`.

### [2026-12-03 10:36:36 IST] - v1.0.5
- **Session:** Employee Register Button Fix.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Issue: Employees Registration card me mobile + Under select karke "Register & Generate PIN" dabane par kuch nahi hota tha.
  - Root cause: `initEmployeeRegistration()` ke submit handler me stray **`if (!customerName)`** tha — `customerName` undefined variable tha, jis se submit par **ReferenceError** aata tha aur record save nahi hota tha.
  - Fix: wo check hata diya — ab sirf mobile (10-digit) aur Under validate hote hain, phir `/api/admin/employees` par POST.
  - Verify: served JS me stray ref = 0, syntax OK, server 200.
  - Rule **Section 15.39** me note.
  - Cache-busted `style.css?v=183` / `app.js?v=183`; DB version `v1.0.6`.
  - Bumped version to `v1.0.5`.

### [2026-12-03 10:22:15 IST] - v1.0.4
- **Session:** Employees Registration Card Active + Employee Login.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha Employees Registration Card ko active karna hai — card/submenu/API pehle se the, lekin register karne par `users` me employee account nahi banta tha (login possible nahi tha).
  - Fix: employee register karne par ab `users` me `role='employee'` account bhi banta hai, `password_hash = generated PIN` — employee **mobile + PIN** se login kar sakta hai.
  - Login Employees tab ke liye naya public API `/api/public/employees` (naam + mobile + under group, **PIN nahi**) — quick-account list me employees bhi dikhte hain.
  - Verify: register → PIN 459244 → login SUCCESS `role=employee`; galat PIN → 400; cleanup ke baad 0 employees, 6 admins, server 200.
  - Rule **Section 15.39** me record.
  - Cache-busted `style.css?v=182` / `app.js?v=182`; DB version `v1.0.5`.
  - Bumped version to `v1.0.4`.

### [2026-12-03 10:15:00 IST] - v1.0.3
- **Session:** APK Release Retry (v1.0.2 build failed).
- **Agent:** OpenCode AI Assistant
- **Action:**
  - GitHub release check: latest published APK **v1.0.1**; `v1.0.2` workflow (`run 47035945632`) **failed** at "Build debug APK" (exit 1) — code diff se koi build-breaking change nahi tha, transient Gradle failure likely.
  - Local `client/signature.jpg` galti se delete hua tha — git se restore kiya (remote tag me file thi, phir bhi safety ke liye).
  - `package.json` version `0.58.0` tha (purana) — `1.0.3` kiya.
  - Naya commit + tag `v1.0.3` banaya taake fresh APK build trigger ho.
  - User ko Termux se push karna hoga (yahan GitHub credentials nahi).
  - Cache/DB version unchanged for app code (`v1.0.2` wala hi UI chal raha hai).
  - Bumped release version to `v1.0.3`.

### [2026-12-03 10:00:23 IST] - v1.0.2
- **Session:** Admin Control Panel — Admin-Only Access Hardened.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne confirm kiya: Admin Control Panel ka access **sirf aur sirf Admins** ka rahega.
  - Client: `showAdminPanel()` me guard add — non-admin directly call kare to `switchTab('home')`. `switchTab()` me bhi `adminControlPanel` ke liye admin check.
  - Pehle se maujood: `syncAdminNavItem()` non-admin ke liye nav item remove karta hai; `openAdminControlPanel()` aur sab sub-menu openers me role check; 21 server admin APIs me `role !== 'admin'` guard.
  - Verify: temp employee se admin groups/admins/ledgers APIs → sab 403/success:false; cleanup ke baad 6 admins, 12 groups safe; served JS guard present.
  - Rule **Section 15.38** me record.
  - Cache-busted `style.css?v=181` / `app.js?v=181`; DB version `v1.0.4`.
  - Bumped version to `v1.0.2`.

### [2026-12-03 09:15:06 IST] - v1.0.1
- **Session:** Quick Login List — Naye Admins Shamil.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha naye create hue admin records ko Login card ke "Select Account (Quick Login)" inline dropdown me shamil karna hai.
  - Naya public API `GET /api/public/admins` (sirf identifier + full_name — **password/PIN expose nahi**).
  - `QUICK_ACCOUNT_OPTIONS` ab dynamic: `loadQuickLoginOptions()` server se admins load karke list banata hai, `refreshLoginRole()` se active tab ki list refresh.
  - Main admin (`admin`) ke liye `admin123` auto-fill, baaki admins ke liye sirf identifier bharti hai — password manually type karna hoga (security).
  - Verify: 6 admins API se aa rahe hain (Waseem Bari, Ateequrrahman, Ziyaurrahman, Rashid Bhikku, Asjadurrahman + Main Admin), served hooks 7, server 200.
  - Rule **Section 15.37** me update.
  - Cache-busted `style.css?v=180` / `app.js?v=180`; DB version `v1.0.2`.
  - Bumped version to `v1.0.1`.

### [2026-12-03 08:56:52 IST] - v1.0.0
- **Session:** Login Card — Sirf Firm Owner (Main Admin).
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: Login card me **sirf "Firm Owner (Main Admin)"** rahe; baaki admins wo khud naye create karega.
  - `QUICK_ACCOUNT_OPTIONS` ab sirf ek entry: `admin — Firm Owner (Main Admin)`.
  - Demo quick-login entries hata diye: admin1–admin5 aur 3 employees (9309384084, 9800000001, 9800000002).
  - Identifier placeholder se bhi purana mobile example hata diya.
  - Verify: source/served me koi demo account nahi, sirf Main Admin option, server 200.
  - Rule **Section 15.37** me record.
  - Cache-busted `style.css?v=179` / `app.js?v=179`; DB version `v1.0.1`.
  - Bumped version to `v1.0.0`.

### [2026-12-03 08:48:34 IST] - v0.99.1
- **Session:** Admin Registration — Generate PIN Button.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha button **"Register & Generate PIN"** hona chahiye (Register Admin nahi).
  - Button label update. Admin register par ab 6-digit PIN system generate karta hai (`crypto.randomInt`), DB me `users.pin` me store, admin list me "PIN (Admin View)" column me dikhta hai.
  - DB migration `users.pin` (nullable). API GET/POST admins me pin.
  - Verify: temp admin register → PIN 829890, list me PIN dikh gaya, cleanup → 1 admin, served hooks 6, server 200.
  - Rule **Section 15.36** me update.
  - Cache-busted `style.css?v=178` / `app.js?v=178`; DB version `v1.0.0`.
  - Bumped version to `v0.99.1`.

### [2026-12-03 08:40:22 IST] - v0.99.0
- **Session:** Admin Registration Option in Admin Control Panel.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha Admin Control Panel me Admin Registration ka option nahi hai — add kiya.
  - Naya sub-menu **Admin Registration** + card (Admin Name, Mobile Number username, Password, Cancel/Back + Register Admin) + registered admins table (Section 15.33).
  - Server: `GET/POST /api/admin/admins` — admin-only, `users` table me `role='admin'` create, unique mobile check.
  - Client: `openAdminRegistrationCard()`, `loadRegisteredAdmins()`, `initAdminRegistration()`, card toggle in `showAdminPanel()`.
  - Verify: list me pehle sirf 1 admin, temp admin register → list me 2, cleanup → wapas 1 admin; served hooks present, server 200.
  - Rule **Section 15.36** me record.
  - Cache-busted `style.css?v=177` / `app.js?v=177`; DB version `v0.99.1`.
  - Bumped version to `v0.99.0`.

### [2026-12-03 08:20:00 IST] - v0.98.2
- **Session:** Remove Admins & Labour Groups (Keep One Admin).
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ki instruction: **Admins aur Labour groups remove**, lekin **ek existing admin chahiye**.
  - Delete kiye: group `Admins` (id 17) aur `Labour` (id 12) + Labour ke under wala 1 employee record.
  - **Admin user `admin` (id 1, role admin) safe** — login SUCCESS verify. `users` me total 1 user.
  - Ab **12 Default Groups**: Bale Numbers, Cotton Quality, Customer Code, Customer Registration, Customer Token, PC Quality, Per Bales Takha, Quality, Roto Quality, Tempo Numbers, Transport, Transport Hammal.
  - API `GET /api/admin/groups` bhi 12 groups dikhata hai.
  - Data + doc-only change — koi CSS/JS nahi. DB version `v0.98.2`.
  - Bumped version to `v0.98.2`.

### [2026-12-03 07:56:41 IST] - v0.98.1
- **Session:** Inward Rows — Colour Strip Separator.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Inward table ki har row ke neeche colour strip separator add kiya:
    - main row: blue bottom border (rgba 59,130,246,.28) + alternate halka blue background.
    - detail (expand) row: green bottom border.
    - pehla expand column: 3px blue left accent strip.
  - CSS-only change. Verify: served CSS me rule present, server 200.
  - Cache-busted `style.css?v=176` / `app.js?v=176`; DB version `v0.99.0`.
  - Bumped version to `v0.98.1`.

### [2026-12-03 07:48:09 IST] - v0.98.0
- **Session:** Inward Action Buttons — Proper Line Spacing.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Inward table Action column me teeno buttons (Edit / Delete / Share Badge) ek hi line me aa jate the.
  - Fix: action cell ko `inward-action-cell` class, CSS `flex-direction: column; gap: 0.25rem` — **ek button per line**, width 100%, chhota font, proper spacing.
  - Verify: served JS 1 hook, CSS 2 hooks, syntax OK, server 200.
  - Cache-busted `style.css?v=175` / `app.js?v=175`; DB version `v0.98.1`.
  - Bumped version to `v0.98.0`.

### [2026-12-02 22:46:05 IST] - v0.97.1
- **Session:** Badge — Total Bales Label + No Duplicate Bale Numbers.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Issue: badge me cyan patch ki heading **"Bales"** print ho rahi thi (Total Bales chahiye) aur usme bale numbers dobara (Bale Numbers ke baad) print ho ja rahe the.
  - Fix: cyan patch label **"Total Bales"**, value = `e.total_bales` (ya bale count fallback). Duplicate `e.bale_numbers` print hata diya — bale numbers sirf ek dafa hollow boxes me dikhte hain.
  - Verify: served JS me `Total Bales` label + `totalBalesCount` hooks present, syntax OK, server 200.
  - Rule **Section 15.35** me update.
  - Cache-busted `style.css?v=174` / `app.js?v=174`; DB version `v0.98.0`.
  - Bumped version to `v0.97.1`.

### [2026-12-02 21:56:44 IST] - v0.97.0
- **Session:** Inward Badge Image + Direct WhatsApp Share Restore.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Git history (purane badge commits + `0fdadb6` native share setup) se purana logic search kiya — `buildInwardBadgeCanvas()`, `shareInwardOnWhatsApp()`, `pngWithDpi()` aur MainActivity me `PackingOrbitNative.shareImageToWhatsApp` bridge sab maujood the, bas UI se wire nahi the.
  - Restore kiya:
    - Inward table Action me **Share Badge** button.
    - `inwardEntryCache` ab list load par set hota hai.
    - Phone `e.mobile_number` se resolve (search kiye begair), APK bridge **jid = phone@s.whatsapp.net** + `EXTRA_STREAM` se image directly customer chat me.
    - Browser fallback `navigator.share` (image, caption nahi, download nahi).
  - Badge ko current data shape ke liye adapt kiya (`badgeBales()` helper, customer_name/mobile_number/customer_token mappings).
  - Badge spec intact: 638×1011 px, 300 DPI, QR, T&C, real signature JPG, rectangle ink stamp, dark-green header/footer.
  - Verify: signature.jpg 200, qrcode.js loaded, served hooks 5, server 200.
  - Rule **Section 15.32** me share section record.
  - Cache-busted `style.css?v=173` / `app.js?v=173`; DB version `v0.97.1`.
  - Bumped version to `v0.97.0`.

### [2026-12-02 21:39:15 IST] - v0.96.0
- **Session:** Inward Table — Sirf Row Expand Button.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: column toggle wale "fields ke tiles" ki zarurat nahi — sirf table ke pehle column se pehle wala **▶ row button** kaafi hai.
  - HTML se `.table-controls` toolbar (Columns label, toggles, Show All) hata diya.
  - JS se `inwardHiddenColumns`, `applyInwardColumnVisibility()`, `initInwardTableControls()` aur unke calls hata diye.
  - Row expand/collapse (▶/▼ + detail row) waise hi kaam karta hai.
  - Verify: served HTML me controls 0, JS me row-expand-btn present, server 200.
  - Cache-busted `style.css?v=172` / `app.js?v=172`; DB version `v0.97.0`.
  - Bumped version to `v0.96.0`.

### [2026-12-02 21:28:02 IST] - v0.95.2
- **Session:** Inward Table Column Shift Fix.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Issue: table disturb — `fieldValues` array me Bale Numbers value nahi tha (sirf 8 elements), jis se main row me 10 cells ban rahe the jabke header 11 tha → columns shift.
  - Fix: `fieldValues` me 9th element `e.bale_numbers` add kiya — ab expand + 9 fields + action = 11 cells, header se exact match. Bale cell phir se `<br>` se ek number per line dikha raha hai.
  - Verify: served JS me 9-element array present, syntax OK, server 200.
  - Cache-busted `style.css?v=171` / `app.js?v=171`; DB version `v0.96.0`.
  - Bumped version to `v0.95.2`.

### [2026-12-02 21:17:22 IST] - v0.95.1
- **Session:** Login Page Init Safety.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Issue: login page me sirf Select Firm list aa rahi thi, FY/Quick Account dropdowns khali the — koi baaki card ka init error aage wale login inits ko rok raha tha.
  - Fix: DOMContentLoaded me **login inits pehle** (initFieldDropdowns → initFirmSelection → initLoginRoleTabs → loadFinancialContext), baaki sab init `safe()` wrapper me (try/catch) taake ek card ka error doosre ko na roke.
  - Duplicate `initLoginRoleTabs()` / `loadFinancialContext()` calls end se hata diye.
  - Verify: served JS me safe init order present, syntax OK, server 200.
  - Cache-busted `style.css?v=170` / `app.js?v=170`; DB version `v0.95.2`.
  - Bumped version to `v0.95.1`.

### [2026-12-02 21:00:41 IST] - v0.95.0
- **Session:** Inward Date Hyphen + Excel-like Expand/Collapse Table.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Date format me **"-" separator**: `02-12-2026 04:21:19 PM` (pehle `02122026 ...`). Server helper update + DB migration (existing records backfill) — verify dono records hyphen format me.
  - Inward table me Excel-jaisa controls:
    - **Row expand/collapse** — har row me ▶ button, click par detail row (all fields key-value) expand, ▼ par collapse.
    - **Column show/hide** — upar "Columns:" toggles (har header ka button), click par column hide/show; **Show All** reset button.
  - HTML: `inwardDataTable`, `inwardColumnToggles`, `inwardTableReset`, expand column + detail row support.
  - JS: `inwardHiddenColumns`, `applyInwardColumnVisibility()`, `initInwardTableControls()`, re-render with expand buttons.
  - CSS: `.table-controls`, `.column-toggle`, `.row-expand-btn`, `.row-detail-grid`.
  - Verify: dates hyphen, served hooks (3 HTML + 11 JS + 6 CSS), server 200.
  - Rule **Section 15.32** me amendment record.
  - Cache-busted `style.css?v=169` / `app.js?v=169`; DB version `v0.95.1`.
  - Bumped version to `v0.95.0`.

### [2026-12-02 16:30:15 IST] - v0.94.0
- **Session:** Inward Table — Bale Number Per Line.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Inward table ke Bale Numbers cell me pehle sab numbers ek line me (comma se) dikhte the.
  - Fix: renderer ab API string ko split karke har bale number ke baad `<br>` lagata hai — **ek number per line**.
  - Edit modal populate bhi newline/comma dono handle karta hai.
  - CSS `.bale-list-cell` — line-height 1.35, chhota font.
  - Verify: served JS hook present, JS syntax OK, server 200.
  - Rule **Section 15.32** me amendment record.
  - Cache-busted `style.css?v=168` / `app.js?v=168`; DB version `v0.95.0`.
  - Bumped version to `v0.94.0`.

### [2026-12-02 16:16:22 IST] - v0.93.1
- **Session:** Bale Boxes — Force 3 Per Line.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne bataya ki abhi bhi har line me ek hi box aa raha hai — purane CSS rules override kar rahe the.
  - Fix: high-specificity `!important` rules direct `#inwardBaleRows` aur `#editInwardBaleRows` par — `display:grid`, `repeat(3, 1fr)`, input width 100%, height 30px, remove 20px.
  - Ab koi bhi purana rule 3-per-line ko override nahi kar sakta.
  - Verify: served CSS me 5 force hooks, server 200.
  - Cache-busted `style.css?v=167` / `app.js?v=167`; DB version `v0.94.0`.
  - Bumped version to `v0.93.1`.

### [2026-12-02 16:08:02 IST] - v0.93.0
- **Session:** Bale Numbers — Fast Entry Mode (Enter → Next Box).
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Har bale input me **Enter** dabate hi naya box turant add hota hai aur usme focus chala jata hai — bina mouse tap kiye tez entry.
  - Enter par form submit hone se roka (`preventDefault`); 30 box limit waise hi.
  - `addBaleBox()` ab naya input element return karta hai (focus ke liye) — entry aur edit modal dono me same.
  - Verify: served JS me Enter handler present, JS syntax OK, server 200.
  - Rule **Section 15.32** me amendment record.
  - Cache-busted `style.css?v=166` / `app.js?v=166`; DB version `v0.93.1`.
  - Bumped version to `v0.93.0`.

### [2026-12-02 15:50:48 IST] - v0.92.2
- **Session:** Bale Boxes — 3 Per Line, Compact Size.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Bale input grid ab default **3 boxes per line** (pehle 4 / mobile 3 tha).
  - Input boxes chhote kiye: padding `0.35rem 0.25rem`, font `0.74rem`, remove button 22px — 5-digit value ab bhi clear dikhti hai.
  - Verify: served CSS me `repeat(3, ...)`, server 200.
  - CSS-only change. Cache-busted `style.css?v=165` / `app.js?v=165`; DB version `v0.93.0`.
  - Bumped version to `v0.92.2`.

### [2026-12-02 11:11:58 IST] - v0.92.1
- **Session:** Bale Boxes — 5-Digit Limit + Row Layout.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Har bale input box par **max 5 digits** limit (`maxLength = 5` + input par non-digit hata kar 5 tak truncate).
  - Bale boxes ab **ek line me multiple** (grid 4-column; chhoti screen par 3-column) — ek line ek box nahi.
  - Entry aur Edit dono me same rule; parse karne par bhi 5-digit sanitization.
  - Verify: served JS me 5 hooks, CSS grid present, server 200.
  - Rule **Section 15.32** me amendment record.
  - Cache-busted `style.css?v=164` / `app.js?v=164`; DB version `v0.92.2`.
  - Bumped version to `v0.92.1`.

### [2026-12-02 08:53:43 IST] - v0.92.0
- **Session:** Inward Bale Numbers — Multiple Numeric Input Boxes.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Bale Numbers single textarea ko **multiple input boxes** me badala (entry card + edit modal dono).
  - Har box `type="text" inputmode="numeric" pattern="[0-9]*"` — mobile par **numerical keyboard** khulaga.
  - Shuru me 1 box; **+ Add Bale** se naye boxes (max 30); har box par `×` remove (min 1 box).
  - Generic helpers: `addBaleBox()`, `setBaleBoxes()`, `updateAddBaleButton()`; `parseBaleNumbers()` ab boxes se values read karta hai.
  - Enter/detail: total bales auto counter + auto Total Takha formula ke saath sync (har input par refresh).
  - Verify: served HTML 4 hooks, JS numeric inputMode + 30 limit present, server 200.
  - Rule **Section 15.32** me amendment record.
  - Cache-busted `style.css?v=163` / `app.js?v=163`; DB version `v0.92.1`.
  - Bumped version to `v0.92.0`.

### [2026-12-02 08:44:47 IST] - v0.91.0
- **Session:** Inward Table — Edit / Alter + Delete Actions.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Inward card ke neeche wali "Inward" table me har row par **Edit** aur **Delete** buttons add kiye — alag sub-menu nahi.
  - Edit → modal (Date/Time + Inward No readonly; Customer Name inline dropdown; Code/Token/Quality/Takha/Bales editable; Total Bales auto).
  - Server: `POST /api/inward/update` (bale numbers replace, Inward No/Date same), `POST /api/inward/delete` (bales + entry delete).
  - Verify: temp inward create → update (code/token/quality/takha/bales badle) → list verify → delete → cleanup; server 200.
  - Rule **Section 15.32** me amendment record.
  - Cache-busted `style.css?v=162` / `app.js?v=162`; DB version `v0.92.0`.
  - Bumped version to `v0.91.0`.

### [2026-12-02 08:45:00 IST] - v0.90.2
- **Session:** Foundational Rule — Default Group = Tally-style Head.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne confirm kiya: **Default Group ek Head ki tarah hai** (Tally me har Ledger ek Header ke under create hota hai). Poora project DB schema isi ke according banega.
  - Ye principle **Section 15.34 (FOUNDATIONAL & MANDATORY)** me record kiya gaya.
  - Rule: koi bhi ledger/customer/employee **bina Head (Under group) ke create nahi** — DB me `under_group_id` NOT NULL hai (verify kiya).
  - Koi naya master/data table banayein to usme Head reference (`under_group_id` ya ledger ke through) zaroori hai.
  - Koi code/CSS/JS change nahi — doc-only. DB version `v0.90.2`.
  - Bumped version to `v0.90.2`.

### [2026-12-02 08:12:00 IST] - v0.90.1
- **Session:** Ledger Delete — Inward Record Protection.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Issue: Ledger delete karne se pehle Inward entries ka check nahi tha — ledger jo inward me customer_code/customer_token/quality ke taur par use ho raha tha wo delete ho jata tha.
  - Fix: `POST /api/admin/ledgers/delete` ab `inward_entries` me usi customer ke liye ledger_name se match check karta hai (customer_code / customer_token / quality).
  - `ledger_records` check bhi waise hi; dono combine `blockedBy` array me.
  - Verify: `NOORI` ledger (inward me token ke taur par use) delete attempt → 400 `Cannot delete "NOORI" because it's assign severals records.` + `blockedBy:["Inward Record"]`; ledger count 3 hi rahega.
  - Rule **Section 15.31** me amendment record.
  - Cache-busted `style.css?v=161` / `app.js?v=161`; DB version `v0.91.0`.
  - Bumped version to `v0.90.1`.

### [2026-12-02 07:48:22 IST] - v0.90.0
- **Session:** Table Scope — Inward Single Table + Group Tables Sirf Ledger Create.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ki requirement: Inward card ke neeche **sirf ek table**, naam **"Inward"** (Customer Registration nahi), columns = Inward fields.
  - **Complete Default Group ke saare group-wise tables sirf Ledger → Create** card ke neeche rahenge — Ledger Delete aur baaki cards me nahi.
  - HTML: inward container ko single "Inward" table se replace; `ledgerDeleteGroupTables` container hata diya.
  - JS: `loadCreatedLedgers()` ab sirf `ledgerGroupTables` ko populate karti hai; `switchTab('ledgerDelete')` se uska call hata diya. `loadInwardList()` simple flat renderer (group logic hata diya).
  - Verify: served HTML me "Inward" heading 1, purane containers 0, JS target 1, server 200.
  - Ye Section 15.33 ka scope update hai — record kiya.
  - Cache-busted `style.css?v=160` / `app.js?v=160`; DB version `v0.90.1`.
  - Bumped version to `v0.90.0`.

### [2026-12-01 23:04:45 IST] - v0.89.0
- **Session:** Inward — Auto Total Takha Formula.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - PC Quality ledger `PC - 62 x 42 - 13 takha` me Per Bales Takha = 13 stored hai.
  - Inward card me Quality dropdown se yah ledger select karte hi `inwardPerBalesTakha` set hota hai aur **Total Takha = Per Bales Takha × Total Bales** automatically calculate ho kar readonly field me likha jata hai.
  - Bale Numbers badalne par bhi formula turant recalc; hint me `13 × 2 = 26` dikhta hai.
  - Customer badalne / save ke baad takha reset.
  - API `GET /api/inward/ledger-options` ab `per_bales_takha` bhi deta hai.
  - Verify: quality options me per_bales_takha=13 ✅; 2 bales ke saath save → total_takha 26 ✅; cleanup.
  - Rule **Section 15.32** me amendment record.
  - Cache-busted `style.css?v=159` / `app.js?v=159`; DB version `v0.90.0`.
  - Bumped version to `v0.89.0`.

### [2026-12-01 22:01:52 IST] - v0.88.1
- **Session:** Per Bales Takha Column Sirf Quality Group Table Me.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Issue: group-wise tables me **Per Bales Takha** column har table me aa raha tha.
  - Fix: `buildGroupTables()` ab optional `headersForGroup`/`cellsForGroup` support karta hai; group name me `quality` ho to hi extra column, warna base columns.
  - Ledger Create/Delete tables: non-Quality → Customer, Ledger Name, Under Group, Created; Quality (incl. PC/Cotton/Roto Quality) → + Per Bales Takha.
  - Verify: served JS me conditional check present, JS syntax OK, server 200.
  - Cache-busted `style.css?v=158` / `app.js?v=158`; DB version `v0.89.0`.
  - Bumped version to `v0.88.1`.

### [2026-12-01 21:44:58 IST] - v0.88.0
- **Session:** Group-Wise Tables (Ledger + Inward).
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ki requirement: har record apne **Default Group (Under)** ke hisaab se apni table me dikhe — ek combined table nahi.
  - Poore 14 default groups check kiye (Admins, Bale Numbers, Cotton Quality, Customer Code, Customer Registration, Customer Token, Labour, PC Quality, Per Bales Takha, Quality, Roto Quality, Tempo Numbers, Transport, Transport Hammal).
  - Generic renderer `buildGroupTables()` banaya — har group ke liye alag table with heading = group name, columns = card fields (Section 15.33).
  - Ledger → Create + Ledger → Delete: rows group by `under_group`. Abhi ledgers 0 hain (user ne delete kiye) — sab group tables empty state dikhenge.
  - Inward card: rows group by customer ke `under_group` (customer → group map from `/api/admin/customers`). Abhi 3 customers bhi group `Customer Registration` me hain → 4 inward records usi table me.
  - HTML containers: `ledgerGroupTables`, `ledgerDeleteGroupTables`, `inwardGroupTables`; purane combined table bodies hataye.
  - Verify: 3 containers served, renderer hooks present, 14 groups, customer group map OK, server 200.
  - Rule **Section 15.33** me update (group-wise mandatory).
  - Cache-busted `style.css?v=157` / `app.js?v=157`; DB version `v0.88.1`.
  - Bumped version to `v0.88.0`.

### [2026-12-01 19:12:11 IST] - v0.87.2
- **Session:** Per Bales Takha — All Quality Groups.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne bataya field abhi bhi open nahi ho rahi — possible wajah: exact "Quality" check tha jabki user ne **PC Quality / Cotton Quality / Roto Quality** select kiya ho.
  - Fix: condition ab `group name.toLowerCase().includes('quality')` — **Quality, PC Quality, Cotton Quality, Roto Quality** sab me field khulegi; server validation bhi same.
  - Verify: 4 quality groups (id 9,18,19,20); PC Quality ledger with takha SUCCESS, bina takha 400; served JS + Android bundle me `includes('quality')` present.
  - Cache-busted `style.css?v=156` / `app.js?v=156`; DB version `v0.88.0`.
  - Bumped version to `v0.87.2`.

### [2026-12-01 19:03:02 IST] - v0.87.1
- **Session:** Quality → Per Bales Takha Field — Reliable Toggle.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Field dynamically open nahi ho raha tha — handler registration par depend tha.
  - Fix: field dropdown ke option-click handler me **unconditional** `syncPerBalesTakhaVisibility(chosen.label)` call add kiya (key `newLedger` ke liye).
  - Extra safety: global document click par bhi conditional field sync — ab kisi bhi click ke baad state ke according field dikhega/chhupega.
  - Verify: served JS + Android bundle me dono guarantees present, group label exact `Quality` confirmed, server 200.
  - Cache-busted `style.css?v=155` / `app.js?v=155`; DB version `v0.87.2`.
  - Bumped version to `v0.87.1`.

### [2026-12-01 18:54:10 IST] - v0.87.0
- **Session:** Quality Group → Per Bales Takha Field.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - New Ledger card me conditional field add kiya: jab **Under** me **"Quality"** (exact) select hota hai, turant **"Per Bales Takha \*"** number input dikhta hai. Doosre group me hidden + value clear.
  - `syncPerBalesTakhaVisibility()` select handler se call hota hai; submit par required validation (client + server dono taraf).
  - DB: `ledgers.per_bales_takha` (nullable) + ensureColumn migration.
  - Server POST: Quality group ke liye takha required (400 warna); GET me value.
  - Table columns (Section 15.33): New Ledger aur Ledger Delete dono tables me **Per Bales Takha** column add.
  - Verify: Quality ledger with takha 9 → SUCCESS; bina takha → 400; cleanup, served hooks + 2 table headers, server 200.
  - Rule **Section 15.27** me amendment record.
  - Cache-busted `style.css?v=154` / `app.js?v=154`; DB version `v0.87.1`.
  - Bumped version to `v0.87.0`.

### [2026-12-01 12:45:00 IST] - v0.86.1
- **Session:** Inward Table — Duplicate Stale Renderer Fix + Customer Name Stored.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Root cause: **do `loadInwardList()` functions** theen — purani stale version (firmId param, `mobile`, `token`, `bales` keys, Share Badge column) chal rahi thi, jis se columns shift ho rahe the (Customer Name/Token blank, Bale Numbers Quality column me dikhe).
  - Stale duplicate hata diya — ab sirf ek renderer hai jo header order ke saath 9 values deta hai.
  - **Customer Name ko `inward_entries` me explicitly store** kiya (naya `customer_name` column + ensureColumn migration); dono purani records backfill (`Rajkamal`).
  - API GET list se duplicate customer_name select hata diya.
  - Verify (exact header order): `Date/Time | Inward No | Rajkamal | NM | Rajkamal Plus | 66 x 52 | 9 | 1 | 202` ✅ — ab koi shift nahi.
  - Cache-busted `style.css?v=153` / `app.js?v=153`; DB version `v0.87.0`.
  - Bumped version to `v0.86.1`.

### [2026-12-01 12:22:08 IST] - v0.86.0
- **Session:** Mandatory — Har Card Ke Neeche Fields Ki Table.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne rule diya: **har card ki jitni bhi fields hain (aur rahengi), unke according card ke neeche table honi chahiye** — poore project ke liye mandatory.
  - Missing tables add kiye:
    - Delete Group card → Groups table (Group Name, Created IST)
    - Ledger → Delete card → Ledgers table (Customer Name, Ledger Name, Under Group, Created)
    - Inward card → Inward entries table (Date/Time, Inward No, Customer Name, Code, Token, Quality, Total Takha, Total Bales, Bale Numbers)
  - Existing tables: Create Group, Customer Registration (ab Password column bhi), Employees Registration, New Ledger — sab fields ke according.
  - `GET /api/inward/list` me `customer_name` + `bale_numbers` (group_concat) add kiye.
  - `loadGroupsList()` dono group tables, `loadCreatedLedgers()` dono ledger tables populate karti hain.
  - Verify: 7 table bodies served, inward API keys complete, server 200.
  - Rule **Section 15.33 (MANDATORY)** me record — future cards ke liye bhi.
  - Cache-busted `style.css?v=152` / `app.js?v=152`; DB version `v0.86.1`.
  - Bumped version to `v0.86.0`.

### [2026-12-01 11:10:15 IST] - v0.85.0
- **Session:** Inward Dropdowns — Filter by Ledger's Under Group.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Root cause: purane ledgers me `customer_code/customer_token/quality` columns khali the → teeno dropdowns me "Koi option nahi" aa jata tha.
  - User ki asli requirement: **dropdown list ledger ke "Under" (Group) se filter hoti hai** — alag columns se nahi.
  - Fix: `GET /api/inward/ledger-options` ab `ledger_name + group_name` deta hai; client teeno lists ko group name se filter karta hai:
    - Customer Code → group `Customer Code`
    - Customer Token → group `Customer Token`
    - Quality → group name me `Quality` (PC Quality, Cotton Quality)
  - New Ledger se unused Code/Token/Quality text fields hata diye (source ab Group hai).
  - Verify (customer Rajkamal): Code `[NM]`, Token `[Rajkamal Plus]`, Quality `[66 x 52, 60 x 50]`; Customer Name list `[Rajkamal, Rashid Seth]` ✅.
  - Rule **Section 15.32** me amendment record.
  - Cache-busted `style.css?v=151` / `app.js?v=151`; DB version `v0.86.0`.
  - Bumped version to `v0.85.0`.

### [2026-12-01 10:45:37 IST] - v0.84.0
- **Session:** Inward Code/Token/Quality — Alag-Alag Ledger Column Lists.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Issue: teeno dropdowns me `ledger_name` fallback ki wajah se **ek hi combined list** dikhti thi.
  - Fix: fallback hata diya — ab **Customer Code** dropdown sirf `ledgers.customer_code`, **Customer Token** sirf `customer_token`, **Quality** sirf `quality` values dikhata hai.
  - Values create karne ke liye **New Ledger** card me 3 naye fields add kiye: **Customer Code**, **Customer Token**, **Quality** (text, optional) — server unhe `ledgers` me save karta hai.
  - Verify: ek ledger with CODE-ZZ / TOKEN-ZZ / QUALITY-ZZ create kiya → codes `['CODE-ZZ']`, tokens `['TOKEN-ZZ']`, qualities `['QUALITY-ZZ']` (ab cross-mix nahi) ✅; test cleanup, 13 real ledgers safe.
  - Rule **Section 15.32 + 15.27** me amendment record.
  - Cache-busted `style.css?v=150` / `app.js?v=150`; DB version `v0.85.0`.
  - Bumped version to `v0.84.0`.

### [2026-12-01 10:28:18 IST] - v0.83.1
- **Session:** Inward — Customer Name bhi Created Ledgers se.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne clarification diya: **Customer Name** bhi **create kiye hue Ledgers** se dropdown me aana chahiye — registered customers se nahi.
  - `loadInwardMeta()` ab `GET /api/admin/ledgers` se distinct `customer_id/customer_name` nikalta hai (ek hi customer ke multiple ledgers ho to ek hi entry).
  - **4on fields ki list ab Created Ledgers se:** Customer Name (distinct customer from ledgers), Customer Code, Customer Token, Quality (selected customer ke ledgers se; blank hone par ledger_name fallback).
  - Verify: served hook present, customer 5 dropdown me `Rashid Seth`, uske 8 ledgers Code/Token/Quality options me, server 200.
  - Cache-busted `style.css?v=149` / `app.js?v=149`; DB version `v0.84.0`.
  - Bumped version to `v0.83.1`.

### [2026-12-01 09:28:45 IST] - v0.83.0
- **Session:** Inward Amendments — Date Format + Customer Dropdown Fields.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Date & Time (IST) readonly field ab **`DDMMYYYY hh:mm:ss AM/PM`** (12-hour) format me (pehle `YYYY-MM-DD ... IST` tha). Inward No. `IN-DDMMYYYY-NNNN` waise hi.
  - **Customer \*** label → **Customer Name \*** (dropdown registered customers se — waise hi).
  - **Customer Code / Customer Token / Quality** ab text boxes se **inline dropdown lists** banaye — options sirf **usi Customer Name se assigned Created Ledgers** se aate hain.
  - Server: `getISTInwardDateTime()` (duplicate purana helper hata diya), nayi API `GET /api/inward/ledger-options?customerId=`, GET ledgers me code/token/quality columns.
  - DB: `ledgers.customer_code`, `customer_token`, `quality` columns (nullable) + ensureColumn migrations. Agar ye blank hain to dropdown me ledger_name fallback dikhta hai.
  - Client: customer select karte hi 3 dropdowns clear+reload; submit par `fieldDropdownValue()` se values; success par sab clear.
  - Stale duplicate `initInwardForm()` (purani dead implementation) hata diya.
  - Verify: meta `01122026 09:29:22 AM` ✅, Inward No `IN-01122026-0001` ✅, customer 5 ke 8 ledgers options me ✅, customer 2/4 ke liye empty (sahi — unke paas ledger nahi), save with new format ✅, cleanup.
  - Rule **Section 15.32** me amendment record.
  - Cache-busted `style.css?v=148` / `app.js?v=148`; DB version `v0.83.1`.
  - Bumped version to `v0.83.0`.

### [2026-12-01 08:53:13 IST] - v0.82.1
- **Session:** Ledger Table — Registered Customer Name.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Ledger → Create ki table me Customer column ab **Registered Customer ka naam** dikhata hai (mobile number chhote gray text me saath).
  - API GET `/api/admin/ledgers` me `c.customer_name` bhi select kiya.
  - Table header **Customer** → **Customer Name**.
  - Verify: live ledger `NOORI` → customer `Rashid Seth` (9172800584) dikh gaya; served header OK, server 200.
  - Cache-busted `style.css?v=147` / `app.js?v=147`; DB version `v0.83.0`.
  - Bumped version to `v0.82.1`.

### [2026-12-01 08:41:17 IST] - v0.82.0
- **Session:** Customer Edit / Alter.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Customer Registration list me har row par **Edit** button (Action column) + **Edit / Alter Customer** modal.
  - Edit fields: **Customer Name**, **Mobile Number (username)**, **Under** (inline field-dropdown), **Password (blank = unchanged)**. PIN same rehta hai.
  - Server route `/api/admin/customers/update` purane users-based version se replace kiya — ab `customers` table par kaam karta hai. Duplicate mobile check, valid group check, optional password.
  - Client: `openEditCustomer()`, `loadEditCustomerGroups()`, `initCustomerEdit()`.
  - Verify: update without password → password unchanged (`oldpass`) ✅; with password → updated ✅; duplicate mobile → friendly 400 ✅; test cleanup, 3 real customers safe.
  - Rule **Section 15.25** me amendment record.
  - Cache-busted `style.css?v=146` / `app.js?v=146`; DB version `v0.82.1`.
  - Bumped version to `v0.82.0`.

### [2026-12-01 08:19:39 IST] - v0.81.0
- **Session:** Customer Registration — Customer Name First Field.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Customer Registration card me **Customer Name \*** ko sabse pehli field ke taur par add kiya.
  - Field order ab: **Customer Name → Mobile Number (Customer username) → Under → Password**.
  - DB migration: `customers.customer_name` (CREATE TABLE + ensureColumn for older DB).
  - Server GET customers me name; POST me `customerName` required with validation; INSERT/response/include name.
  - Customers table me nayi pehli column **Customer Name**; New Ledger aur Inward customer dropdowns me bhi `Name — mobile (Group)` dikhaya.
  - Verify: name ke bina → 400 "Customer Name zaroori hai."; name ke saath → SUCCESS with PIN; test cleanup, 3 real customers safe.
  - Rule **Section 15.25** me amendment record.
  - Cache-busted `style.css?v=145` / `app.js?v=145`; DB version `v0.82.0`.
  - Bumped version to `v0.81.0`.

### [2026-12-01 00:16:10 IST] - v0.80.1
- **Session:** New Ledger — Register Customer First Field.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - New Ledger card me **"Register Customer"** ko sabse pehli field ke taur par add kiya — registered customers ki inline field-dropdown list (Section 15.30 pattern).
  - Form order ab: **Register Customer → Ledger Name → Under → Cancel/Back + Save**.
  - DB migration: `ledgers.customer_id` (nullable, FK → customers) + ensureColumn for older DB.
  - Server GET ledgers me customer mobile bhi; POST me customerId required (valid customer check).
  - Created Ledgers table me nayi **Customer** column (pehli column).
  - Verify: customer ke bina → 400 "Kripya Register Customer select karein."; customer ke saath → SUCCESS, list me mobile number ✅; test cleanup.
  - Rule **Section 15.27** me amendment record.
  - Cache-busted `style.css?v=144` / `app.js?v=144`; DB version `v0.81.0`.
  - Bumped version to `v0.80.1`.

### [2026-11-30 22:47:22 IST] - v0.80.0
- **Session:** Inward Card (Transactions → Inward).
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Inward placeholder ki jagah full card banaya. Fields: **Date & Time (IST, auto)**, **Inward No. (auto)**, **Customer** (inline field-dropdown list from created customers), **Customer Code**, **Customer Token**, **Quality**, **Bale Numbers** (textarea, multi-entry newline/comma, 1–30 with live count), **Total Takha**, **Total Bales** (auto from bale count).
  - Nayi tables: `inward_entries` (inward_no UNIQUE, inward_at, customer_id, code, token, quality, total_takha, total_bales) + `inward_bales` (bale numbers).
  - Server: `GET /api/inward/meta` (IST now + next inward no + customers), `POST /api/inward/add`, `GET /api/inward/list` — sab admin-only. Purane dropped-table-based inward routes hata diye.
  - Inward No format: `IN-DDMMYYYY-NNNN` (server generated, daily serial).
  - Verify: meta OK, save SUCCESS (`IN-30112026-0001`, 3 bales), list OK, 0 bales → 400, test data cleanup (customer safe), server 200.
  - Rule **Section 15.32** me mandatory record.
  - Cache-busted `style.css?v=143` / `app.js?v=143`; DB version `v0.80.1`.
  - Bumped version to `v0.80.0`.

### [2026-11-30 11:59:22 IST] - v0.79.0
- **Session:** Ledger → Delete Card With Record Check.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Ledger → Delete placeholder ki jagah **Ledger — Delete** card banaya.
  - Field: **Select Ledger** — reusable inline field-dropdown (`data-field-dropdown="deleteLedger"`) jiski list **Created Ledgers** se aati hai (Section 15.30 pattern). Buttons **Cancel / Back** + **Delete**.
  - **Safety check (group delete jaisa hi):** delete se pehle server `ledger_records` table me ledger_id search karta hai. Record mila → delete nahi, exact message: `Cannot delete "Selected Ledger" because it's assign severals records.`
  - Nayi `ledger_records` table (delete protection ke liye); purane dead ledger-record routes hata diye.
  - API: `POST /api/admin/ledgers/delete` `{ ledgerId }`, admin-only.
  - Verify: record hone par BLOCKED exact message ✅; record hata kar delete SUCCESS ✅; temp data cleanup, 11 real ledgers safe.
  - Rule **Section 15.31** me mandatory record.
  - Cache-busted `style.css?v=142` / `app.js?v=142`; DB version `v0.80.0`.
  - Bumped version to `v0.79.0`.

### [2026-11-30 11:46:46 IST] - v0.78.0
- **Session:** Inline Field-Dropdown List Component (native picker/full-screen hata diya).
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne clear kiya: native picker bhi full-screen khulta hai — chahiye **field ke turant neeche card ke andar list**, bilkul field-list ki tarah.
  - Reusable component banaya: `.field-dropdown` + `.field-dropdown-input` (readonly) + `.field-dropdown-list` (absolute, field ke neeche, max-height 190px, scrollable).
  - Generic JS: `initFieldDropdowns()`, `setFieldDropdown(key, options, value, onChange)`, `fieldDropdownValue(key)`, `clearFieldDropdown(key)` — ek hi pattern saare 8 dropdowns ke liye.
  - Sab dropdowns migrate: firm, financialYear, quickAccount (grouped), customerUnder, employeeUnder, deleteGroup, newLedger, licenseType.
  - Form submit ab `fieldDropdownValue(key)` se value leta hai; success par `clearFieldDropdown()` se reset.
  - Role tabs quick-account list ko naye component se rebuild karte hain (`QUICK_ACCOUNT_OPTIONS`), grouped labels ke saath.
  - Verify: served `data-field-dropdown` = 8, `<select>` = 0, component hooks = 20, login OK, server 200.
  - **Section 15.29 (native select) KO OVERRIDE** kiya — nayi final rule Section 15.30 me record.
  - Cache-busted `style.css?v=141` / `app.js?v=141`; DB version `v0.79.0`.
  - Bumped version to `v0.78.0`.

### [2026-11-30 11:28:15 IST] - v0.77.0
- **Session:** ALL Dropdowns → Native Selects Inside Cards.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ki repeated instruction finally fully implemented: **poore project me koi bhi custom/full-screen dropdown nahi** — sab `<select>` native, card ke andar.
  - Convert kiye gaye: Login **Firm select**, **Financial Year select**, **Quick Account select** (optgroups ke saath), Customer Registration **Under select**.
  - JS refactor: `initFirmSelection`/`loadFirmOptions`, `initFinancialYearDropdown`/`loadFinancialContext`, quick-account change handler, `loadUnderGroupOptions` — sab native options populate karte hain.
  - `initLoginRoleTabs` ab option/optgroup ko `hidden`/`disabled` se role filter karta hai.
  - Custom dropdown ke saare dead functions/refs hataye (`customSelectOptions`, `firmSelectTrigger`, `customerUnderSearch`, `openDropdown`, `closeDropdown`, `selectedUnderGroupId`, etc.).
  - CSS: `select.form-input-plain { appearance:auto; cursor:pointer; width:100% }` — native picker card ke andar.
  - Ek latent bug bhi fix: undefined `firmHint` reference hata diya.
  - Verify: served custom-select markup = **0**, native selects = **8**, JS custom refs = **0**, login SUCCESS, server 200.
  - Rule **Section 15.29** me mandatory record (poore sections me custom dropdown wale notes override).
  - Cache-busted `style.css?v=140` / `app.js?v=140`; DB version `v0.78.0`.
  - Bumped version to `v0.77.0`.

### [2026-11-30 11:08:16 IST] - v0.76.0
- **Session:** Delete (Only By Admin) Card — Group Delete With Record Check.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Admin Control Panel me naya sub-menu **"Delete (Only By Admin)"** (red accent `#f87171`) aur uska card.
  - Field: **Default Group List** (native dropdown, A→Z sorted). Buttons: **Cancel / Back**, **Delete**.
  - **Safety check:** Delete tap par server poori DB me search karta hai — `ledgers`, `customers`, `employees` (sab tables jo `under_group_id` se linked hain).
  - Agar koi record milta hai → exact message: `Cannot delete "Selected Group Name" because it's assign severals records.` (HTTP 400) + `blockedBy` list. Group **delete nahi** hota.
  - Agar koi record nahi → group delete ho jata hai.
  - API: `POST /api/admin/groups/delete` `{ groupId }`, admin-only.
  - Verify: temp group + ledger → delete BLOCKED with exact message ✅; ledger hata kar delete → SUCCESS ✅; temp data cleanup, 18 real groups safe.
  - Rule **Section 15.28** me mandatory record.
  - Cache-busted `style.css?v=139` / `app.js?v=139`; DB version `v0.77.0`.
  - Bumped version to `v0.76.0`.

### [2026-11-30 09:53:04 IST] - v0.75.0
- **Session:** Ledger → Create — "New Ledger" Card.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Ledger → **Create** sub-menu ka placeholder ab **New Ledger** card hai (badge "New Ledger" + plus icon).
  - Fields: **Ledger Name** (text), **Under \*** (native dropdown of default groups, A→Z sorted), **Cancel / Back** + **Save** buttons.
  - Neeche **Created Ledger's table list** (Ledger Name / Under Group / Created IST).
  - Nayi `ledgers` table: `ledger_name`, `under_group_id → groups`, `created_at`. users table untouched.
  - Server: `GET/POST /api/admin/ledgers` (admin-only); purane users-based `/api/admin/ledger*` routes hata diye.
  - Client: `loadNewLedgerUnderOptions()`, `loadCreatedLedgers()`, `initNewLedgerForm()`; `switchTab('create')` par dono load.
  - Verify: save SUCCESS, list OK, invalid group 400, test cleanup, served card hooks, server 200.
  - Rule **Section 15.27** me mandatory record.
  - Cache-busted `style.css?v=138` / `app.js?v=138`; DB version `v0.76.0`.
  - Bumped version to `v0.75.0`.

### [2026-11-30 09:07:23 IST] - v0.74.0
- **Session:** Ledger → Ledger Entry Placeholder Poori Tarah Delete.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - HTML se `<section id="ledgerCreatePage">` (placeholder card) hata diya.
  - Sidebar se **Ledger → Ledger Entry** sub-menu (`data-sub-menu="ledgerCreate"`) hata diya.
  - JS se `pageMap.ledgerCreate`, saare `'ledgerCreatePage'` array refs, `openCreateTarget` ka `ledgerCreate` target aur `initLedgerCreateForm()` function hata diya.
  - `pageTargets` ab empty array (future placeholder pages ke liye safe).
  - Verify: served HTML/JS me `ledgerCreatePage` = 0, `ledgerCreate` = 0; Ledger ke paas ab sirf **Edit / Alter** aur **Delete** sub-menu hain.
  - Cache-busted `style.css?v=137` / `app.js?v=137`; DB version `v0.75.0`.
  - Bumped version to `v0.74.0`.

### [2026-11-30 08:45:07 IST] - v0.73.0
- **Session:** Employees Registration Card.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Admin Control Panel me naya sub-menu **"Employees Registration"** (amber accent `#fbbf24`) aur uska card.
  - Fields exactly: **Mobile Number (username)**, **Under — native dropdown** (A→Z sorted default groups, jaise user ne bataya), **Cancel / Back** + **Register & Generate PIN**. Password field nahi.
  - PIN system auto-generate, DB me save, admin list me "PIN (Admin View)".
  - Nayi `employees` table: `mobile_number UNIQUE`, `under_group_id → groups`, `pin`, `is_active`, `created_at`. `users` table ke locked fields untouched (Section 15.17).
  - Server: naya `GET/POST /api/admin/employees`; purana users-based employee route block hata diya.
  - Client: `loadEmployeeUnderOptions()` (native select, client-side A→Z sort), `loadRegisteredEmployees()`, `initEmployeeRegistration()`, `openEmployeeRegistrationCard()`.
  - Card toggle: ek waqt me sirf ek card (Create Group / Customer Registration / Employees Registration).
  - Verify: register SUCCESS (PIN 996355), list OK, invalid group 400, test cleanup, server 200.
  - Rule **Section 15.26** me mandatory record.
  - Cache-busted `style.css?v=136` / `app.js?v=136`; DB version `v0.74.0`.
  - Bumped version to `v0.73.0`.

### [2026-11-30 08:34:13 IST] - v0.72.0
- **Session:** Under Dropdown — A→Z Sort + Searchable.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Under dropdown ki list ab **A→Z sorted** (case-insensitive `localeCompare`) — API insertion order (`ORDER BY id`) se alag, client par sort hota hai.
  - Dropdown ke andar **search input** add kiya (`#customerUnderSearch`) — type karte hi list filter hoti hai (case-insensitive substring).
  - Structure: search input sticky (scroll karne par bhi dikhta hai) + alag `#customerUnderList` container taaki re-render par search input na wipe ho.
  - Dropdown khulte waqt search auto-focus + empty; band karne par reset. Selection ke baad bhi state `selectedUnderGroupId` safe.
  - Verify: actual 14 groups par A-Z sort simulation OK, served hooks present, server 200.
  - Rule **Section 15.25** me update.
  - Cache-busted `style.css?v=135` / `app.js?v=135`; DB version `v0.73.0`.
  - Bumped version to `v0.72.0`.

### [2026-11-30 08:05:48 IST] - v0.71.1
- **Session:** Under Field — In-Card Custom Dropdown.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Wajah: Under field native `<select>` tha jo mobile par **full-screen picker** kholta tha.
  - Fix: native select hata kar **custom dropdown** banaya — card ke andar hi options list dikhti hai (poori screen par nahi).
  - Structure: `#customerUnderSelect` (custom-select) → trigger `#customerUnderTrigger` + placeholder `#customerUnderPlaceholder` + options `#customerUnderOptions`.
  - JS: `initCustomerUnderDropdown()` (tap toggle, select, outside-click, Escape close), `selectedUnderGroupId` state, `resetUnderGroupDropdown()` success par.
  - CSS: options max-height 180px, compact trigger/options, hover/selected states — sab card ke andar.
  - Verify: native select served me 0, custom hooks present, register SUCCESS (PIN 784505), server 200.
  - Aapka apna customer `9371783705` safe rakha gaya (test data nahi).
  - Cache-busted `style.css?v=134` / `app.js?v=134`; DB version `v0.72.0`.
  - Bumped version to `v0.71.1`.

### [2026-11-30 07:57:43 IST] - v0.71.0
- **Session:** Customer Registration Card (Under = Default Group).
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Admin Control Panel me naya sub-menu **"Customer Registration"** (green accent `#34d399`) aur uska card banaya.
  - Fields **exactly** jaise batayein: **Customer Mobile Number (username)**, **Under** (dropdown of all default groups), **Password**, **Cancel / Back** + **Register & Generate PIN** buttons.
  - PIN system auto-generate karta hai (6-digit), DB me save, admin list me "PIN (Admin View)" ke taur par dikhta hai.
  - Nayi `customers` table: `mobile_number (UNIQUE), under_group_id → groups, password_hash, pin, is_active, created_at`. `users` table ke locked fields (Section 15.17) **untouched**.
  - Server: `GET/POST /api/admin/customers` (admin-only); invalid group par 400, duplicate mobile par friendly error. Purana unreachable `/api/admin/customers` GET route hata diya.
  - Client: `loadUnderGroupOptions()` (groups se dropdown), `loadRegisteredCustomers()`, `initCustomerRegistration()`, `openCustomerRegistrationCard()`.
  - Card toggle: ek hi waqt me sirf ek card (Create Group / Customer Registration) — overlap nahi.
  - Verify: 14 available groups, register SUCCESS (PIN 930055), list OK, invalid group 400; test customer + logs cleanup.
  - Rule **Section 15.25** me mandatory record; Section 15.22 me exception update.
  - Cache-busted `style.css?v=133` / `app.js?v=133`; DB version `v0.71.1`.
  - Bumped version to `v0.71.0`.

### [2026-11-30 07:39:40 IST] - v0.70.1
- **Session:** Back Button Duplicate Fix — Create Group Card.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Wajah: `installCardBackButtons()` targets me `.info-page-card` aur `#adminControlPanelPage` dono the — isliye Create Group card par **4 back buttons** (2 wrapper + 2 card) aa gaye.
  - Fix: targets ko filter kiya — jo element khud me `.info-page-card` rakhta hai uspar buttons nahi lagaye (wrapper skip). Ab sirf **2 buttons**: top-right + bottom-left.
  - Removal loop ab saare purane `.card-back-btn` bhi hata deta hai taaki stale duplicate na rahein (idempotent).
  - Verify: JS syntax OK, served JS v131 OK.
  - Cache-busted `style.css?v=132` / `app.js?v=132`; DB version `v0.71.0`.
  - Bumped version to `v0.70.1`.

### [2026-11-29 23:52:57 IST] - v0.70.0
- **Session:** Admin Panel Overlap Fix + "Create Group" Sub-menu.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Wajah: `openAdminControlPanel()` dashboard ko `display:block` karta tha aur uske andar admin panel bhi — isliye **Dashboard placeholder + Admin card dono dikhte the**.
  - Fix: nayi `setDashboardChromeVisible()` — panel khulte waqt dashboard ke placeholder children chhupe jate hain (panel khud chhod kar); `switchTab('home')` par wapas dikh jate hain.
  - Admin Control Panel sidebar item ab **parent menu** hai jisme **"Create Group"** sub-menu hai (Ledger/Transactions ki tarah toggle pattern).
  - `openCreateGroupCard()` → `showAdminPanel('Create Group')` — sirf Group Name card dikhta hai, overlap nahi.
  - Naye sub-menu ka accent colour rose `#fb7185` (Section 15.9 table me add).
  - Verify: served JS/CSS v130 OK, hooks present, server 200.
  - Rule **Section 15.24** me mandatory record.
  - Cache-busted `style.css?v=131` / `app.js?v=131`; DB version `v0.70.1`.
  - Bumped version to `v0.70.0`.

### [2026-11-29 23:43:47 IST] - v0.69.0
- **Session:** Default Groups Create — Admin Control Panel.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ki instruction: app ke **default Groups** create karne ka access **Admin Control Panel** me hoga; field **sirf "Group Name"**.
  - Nayi `groups` table: `id, group_name (UNIQUE), created_at (IST)` — koi aur field nahi.
  - Server: `GET /api/admin/groups` (list) + `POST /api/admin/groups` (create), admin-only; duplicate name par friendly 400.
  - Admin panel placeholder card ki jagah **Default Groups card** — Group Name input + Create button + created groups list.
  - Client: `initGroupCreate()` + `loadGroupsList()`, origin-aware back buttons waise hi (Section 15.14).
  - Verify: create ✅, duplicate error ✅, list ✅, IST timestamp ✅; test group + logs cleanup.
  - Ye feature **Section 15.23** me mandatory record; Section 15.22 me exception mention.
  - Cache-busted `style.css?v=130` / `app.js?v=130`; DB version `v0.70.0`.
  - Bumped version to `v0.69.0`.

### [2026-11-29 23:30:16 IST] - v0.68.0
- **Session:** Login + Subscription Only — Baaki Sab Placeholder.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne clear kiya: poori development me **sirf Login page + Subscription page** ke fields/database/cards developed hain; **login ke baad ka saara area sirf placeholder**.
  - HTML: 10 `info-page` sections + protected dashboard + admin panel page ab **placeholder cards** (12 placeholder cards). Saare working forms/fields/cards hataye.
  - JS: `switchTab()` se ledger/inward data loads hataye; DOMContentLoaded se `initLedgerCreateForm`, `initLedgerEditDelete`, `initInwardForm` calls hataye.
  - DB: `ledger_entries`, `ledger_records`, `inward_entries`, `inward_bales`, `firm_settings`, `nav_menus` tables **drop**; `db.js` ko sirf 5 tables (system_info, users, auth_sessions, login_logs, firms) tak simplify kiya — restart par purani tables wapas nahi aati.
  - **Login + Subscription bilkul intact**: role tabs, firm dropdown, FY/Week, PIN login, Pricing cards, Firm/License payment-protected section, license copy.
  - Verify: server 200, version v0.68.0, login SUCCESS (Hans Packing Firm), served placeholders 12, DB tables = 5, JS syntax OK.
  - Ye rule **Section 15.22** me mandatory record; purane sections conflict par isi ko maan liya jayega.
  - Cache-busted `style.css?v=129` / `app.js?v=129`; DB version `v0.69.0`.
  - Bumped version to `v0.68.0`.

### [2026-11-29 23:16:18 IST] - v0.67.0
- **Session:** S Groups (Customer, Labour, Transport) Poori Tarah Remove.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Create hub se **teeno tiles** hataye — ab hub empty (naye Groups user batayega to add honge).
  - Teeno ke **modals + form fields** HTML se delete: `addLabourModal`, `registerCustomerModal`, `addTransportModal`, `editCustomerModal`.
  - Admin Control Panel se **Labour card**, **Firm Customers section**, **Transport card** hataye; unke JS handlers/list loaders/delete helpers bhi delete.
  - DB: customer/employee rows delete; **`transports` table drop** + `db.js` se CREATE TABLE statement bhi hata diya (server restart par wapas na ban jaye).
  - Server se transport endpoints bhi hata diye (dropped table reference nahi).
  - `users` table aur **admin seed intact** — login SUCCESS verify (Hans Packing Firm).
  - Section 15.20 ab Groups list **empty** dikhata hai; removal rule Section 15.21 me record.
  - Cache-busted `style.css?v=128` / `app.js?v=128`; DB version `v0.68.0`.
  - Bumped version to `v0.67.0`.

### [2026-11-29 23:04:56 IST] - v0.66.0
- **Session:** Create Hub Tiles = Accounting-Style Groups.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne concept define kiya: jis tarah accounting me **Group** hota hai (Sundry Creditors, Sundry Debtors, Bank, Cash In Hand, Direct/Indirect Expenses, Incomes, Loans, Assets...), waise hi **Create hub ke tiles hamare custom app ke Groups hain**.
  - Current Groups: **Customer, Labour, Transport** (tiles: New Customer, New Labour, New Transport).
  - Create hub subtitle me **"Groups"** label dikhaya gaya; tile labels/permissions waise hi (Labour/Transport admin-only).
  - Rule: naye Groups **sirf user ki explicit instruction par** add karne hain — khud se naye group NA banayein.
  - Ye model **Section 15.20** me mandatory record kiya.
  - Cache-busted `style.css?v=127` / `app.js?v=127`; DB version `v0.67.0`.
  - Bumped version to `v0.66.0`.

### [2026-11-29 22:47:10 IST] - v0.65.1
- **Session:** Data/Values Clear — UI Placeholders Retained.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne confirm kiya: **sirf data/values clear**, saare working cards/UI aur empty-state placeholders waise hi rahein.
  - DB se `login_logs` (1) aur `auth_sessions` (1) clear kiye — baaki sab transactional tables pehle se 0 thin.
  - **Seed intact** rakha: `admin` (id 1) + `Hans Packing Firm` (id 1) — login kaam karta rahe.
  - Form fields me koi persistent value nahi thi (modals `form.reset()` karte hain) — browser me sirf `sessionStorage` auth token hai, jo ab invalid ho gaya (dobara login karna hoga).
  - Verify: saare UI pages/cards served HTML me maujood (pricing, ledger, inward, outward, admin, create hub, modals).
  - Koi CSS/JS change nahi — cache `v125` same; APK rebuild zaroori nahi.
  - DB version `v0.65.1`.
  - Bumped version to `v0.65.1`.

### [2026-11-29 22:37:32 IST] - v0.65.0
- **Session:** Admin Panel Delete + Re-create Flow.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne confirm kiya: **delete Admin Control Panel se, naya creation Create hub se** (v0.61.0 ka single-creation rule qayam).
  - Naye server endpoints: `POST /api/admin/employees/delete` aur `POST /api/admin/customers/delete` (customer firm-scoped) — delete ke saath auth_sessions bhi hatate hain.
  - Admin panel ki Labour/Customer tables me **Delete** button add (confirm dialog ke saath). Suspend/Activate aur Edit waise hi.
  - Message me re-create ka rasta bataya jata hai: "Create hub → New Labour / New Customer".
  - Verify: test employee add→delete ✅, test customer register→delete ✅, DB phir se clean (users 1, firms 1).
  - Rule **Section 15.18** me mandatory record.
  - Cache-busted `style.css?v=126` / `app.js?v=126`; DB version `v0.66.0`.
  - Bumped version to `v0.65.0`.

### [2026-11-29 22:28:10 IST] - v0.64.3
- **Session:** Role Fields Locked — Same As It Is.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne confirm kiya ki **Admin / Employee / Customer / Subscriber** ke DB fields **same as it is** rahenge (DB requirements ke liye zaroori hain).
  - Backup (`packing_orbit_before_full_wipe_20261129_222141.db`) se current DB ka **poora schema compare** kiya — saare 12 tables ke columns identical, **koi field change nahi**.
  - `users` table ke role fields: `id, identifier, full_name, role, password_hash, party_name, is_active, created_at, firm_id` — waise hi.
  - Ye policy **Section 15.17** me mandatory record kiya.
  - Koi code/CSS/JS change nahi — cache `v124` same; APK rebuild zaroori nahi.
  - Bumped version to `v0.64.3`.

### [2026-11-29 22:22:39 IST] - v0.64.2
- **Session:** Poora Database Wipe + Fresh Seed.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ki confirmation ke baad **poora DB wipe** kiya (server band karke): saare 12 tables ke entries delete, sqlite_sequence reset.
  - Backup pehle le liya: `database/backups/packing_orbit_before_full_wipe_20261129_222141.db`.
  - **Fresh seed** kiya: sirf `admin` / `admin123` (Owner Admin, id 1) + Owner firm `Hans Packing Firm` (lifetime, free, active, brand locked, license key preserved) + `system_info` (Packing Orbit, v0.64.2) + `nav_menus` (dashboard).
  - Unique indexes (`idx_inward_entries_inward_no`, `idx_inward_bales_inward_bale`) intact rahe.
  - Server restart + verify: login **SUCCESS**, active firms = Hans Packing Firm, `/api/info` = v0.64.2.
  - Verification se bani login_logs/auth_sessions bhi hata dii — DB ab bilkul clean hai.
  - Koi CSS/JS change nahi — cache `v124` same; APK rebuild zaroori nahi.
  - Bumped version to `v0.64.2`.

### [2026-11-29 21:42:01 IST] - v0.64.1
- **Session:** Fix — New Customer Register "Active License Firm Nahi Mila".
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Wajah: `+ Register Customer` button Admin panel se hata diya gaya tha (v0.61.0), aur Create hub `openCreateTarget('customer')` modal to kholta tha par **`registerCustomerFirmId` set nahi karta tha** — isliye API ko `firmId: null` jata tha.
  - Fix: nayi `prepareCustomerRegistrationFirm()` helper — logged-in firm (`currentUser.firmId/firmName`) ko resolve karke "Licensed Firm" field me dikhata hai aur `registerCustomerFirmId` set karta hai; fallback `/api/firms/active`.
  - `openCreateTarget('customer')` ab is helper ko await karke modal kholta hai; submit par bhi last-resort guard.
  - Verify: active firm API → Hans Packing Firm (id 1); test customer register successful (test user cleanup kar diya).
  - Cache-busted `style.css?v=125` / `app.js?v=125`; DB version `v0.65.0`.
  - Bumped version to `v0.64.1`.

### [2026-11-29 21:26:36 IST] - v0.64.0
- **Session:** Universal Origin-Aware Card Back Buttons.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Har working card par ab **do Back buttons**: top-right (`← Back`) aur bottom-left (`← Back`).
  - Purane hardcoded "← Back to Home" / "← Back to Ledger" / "← Back to Dashboard" buttons remove kiye — ab sirf origin-aware `goBack()`.
  - `viewHistory` stack: button jis page se card khula tha usi par wapas jata hai (sirf "Home" nahi).
  - `openAdminControlPanel()` bhi history track karta hai; `closePricingPage()` / `closeAdminControlPanel()` ab `goBack()` call karte hain.
  - `installCardBackButtons()` har `switchTab()` par + DOMContentLoaded par chalta hai — naye cards par bhi automatically back buttons milenge.
  - CSS: `.card-back-btn`, `.card-back-top` (absolute top-right), `.card-back-bottom` (bottom-left).
  - Naya card add karne par koi extra back button code likhne ki zarurat nahi.
  - Cache-busted `style.css?v=124` / `app.js?v=124`; DB version `v0.64.1`.
  - Bumped version to `v0.64.0`.

### [2026-11-29 21:12:58 IST] - v0.63.1
- **Session:** DB Unique Indexes — Inward No + Per-Inward Bale Numbers.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Full DB verification: no duplicate column names, all required fields present, no duplicate users.identifier / firms.license_key / auth_sessions.token / inward_entries.inward_no.
  - Added unique indexes:
    - `idx_inward_entries_inward_no` → `inward_entries(inward_no)` (globally unique).
    - `idx_inward_bales_inward_bale` → `inward_bales(inward_id, bale_number)` — bale numbers may repeat across different inward entries/dates, but not inside one inward.
  - Server `POST /api/inward/add` ab UNIQUE violation par friendly 400 message deta hai.
  - Verified: indexes created, 0 existing duplicates, version `v0.63.1`.
  - Cache/code unchanged (CSS/JS v122); DB version bumped.
  - Bumped version to `v0.63.1`.

### [2026-11-29 20:58:58 IST] - v0.63.0
- **Session:** Create Hub — Only New Creation Tiles.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Create hub se **Ledger Entry, Inward, Outward** tiles remove kiye (ye apne apne sidebar sub-menus se accessible hain).
  - Ab sirf 3 tiles: **New Customer, New Labour, New Transport** — clear "New" prefix taake pata chale ye sirf naye creation ke liye hain.
  - Section 15.10 documentation update.
  - Cache-busted `style.css?v=123` / `app.js?v=123`; DB version `v0.64.0`.

### [2026-11-29 20:47:52 IST] - v0.62.1
- **Session:** Firm/License Removed From Create Hub.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Create hub se **Firm / License** tile remove kiya — ab ye creation sirf **Subscriptions → Firm / License** (payment-protected) se hoti hai.
  - `openCreateTarget()` se bhi unused `firm` mapping hata diya.
  - Section 15.10 aur 15.11 documentation bhi update kiya gaya.
  - Cache-busted `style.css?v=122` / `app.js?v=122`; DB version `v0.63.0`.

### [2026-11-29 20:38:17 IST] - v0.62.0
- **Session:** Firm/License On Subscription Page — Payment Protection.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Pricing page me Lifetime/AMC cards ke baad **Firm / License** section add kiya (Subscriptions button se khulta hai).
  - Non-owner ke liye section locked — Lifetime License Amount paid hone tak create nahi kar sakte. **Owner (admin) exempt**.
  - DB migration: `firms.payment_status` (default `unpaid`).
  - Naya `GET /api/license/status` endpoint; `POST /api/admin/firms` par server-side 403 guard (owner ya paid hi create kar sakta hai).
  - Verified: guest locked, owner allowed, non-owner create attempt 403.
  - Ye rule Section 15.12 me mandatory record.
  - Cache-busted `style.css?v=121` / `app.js?v=121`; package.json `0.62.1`.
  - Updated DB `system_info.version` to `v0.62.0`.
  - Bumped version to `v0.62.0`.

### [2026-11-29 19:37:21 IST] - v0.61.0
- **Session:** Single Creation Entry Point — Admin Panel Add Buttons Removed.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Admin Control Panel se `+ Add Labour`, `+ Add Transport`, `+ Register Customer`, `+ Create Firm` buttons remove kiye.
  - Ab saari creation sirf **Create hub** se — unhi modals ko hub tiles kholte hain.
  - Admin panel ab sirf view/manage (edit, suspend, license copy, audit) karta hai.
  - Ye rule **Section 15.11** me mandatory ke taur par record kiya.
  - Cache-busted `style.css?v=119` / `app.js?v=119`; package.json `0.61.0`.
  - Updated DB `system_info.version` to `v0.61.0`.
  - Bumped version to `v0.61.0`.

### [2026-11-29 18:27:04 IST] - v0.60.0
- **Session:** Universal Create Hub.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Ledger → **Create** ko universal creation hub banaya — poori application ki saari creations yahan se.
  - Hub tiles: Ledger Entry, Customer, Inward, Outward, Labour, Transport, Firm/License.
  - Ledger ke under alag **Ledger Entry** sub-item add (purana ledger form ab bhi accessible).
  - `openCreateTarget()` helper: page targets → `switchTab()`, modal targets → modal open + reset.
  - Nayi creation feature add karne par hub me tile add karna mandatory — Section 15.10 me record.
  - Cache-busted `style.css?v=118` / `app.js?v=118`; package.json `0.60.0`.
  - Updated DB `system_info.version` to `v0.60.0`.
  - Bumped version to `v0.60.0`.

### [2026-11-29 17:49:50 IST] - v0.59.0
- **Session:** Per-Menu Sidebar Accent Bar Colours.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Saare active sidebar menus ke left bars ab **alag-alag colours** mein (Ledger purple, Transactions amber, Support cyan, Admin red, Dashboard blue; sub-menus ke apne shade).
  - Non-active items par transparent border taake layout na khiske.
  - Ye colour coding **Section 15.9** me mandatory formatting ke taur par record kiya.
  - Cache-busted `style.css?v=117` / `app.js?v=117`; package.json `0.59.0`.
  - Updated DB `system_info.version` to `v0.59.0`.
  - Bumped version to `v0.59.0`.

### [2026-11-29 17:41:54 IST] - v0.58.1
- **Session:** Canonical UI / Formatting Spec Documented.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Added **Section 15 — Canonical UI / Formatting Specification** with final login page layout, sidebar order/permissions, Ledger/Inward cards, inward badge image spec, share rules, and a Do-Not-Redo checklist.
  - Added pointer near Current Version: **READ SECTION 15 BEFORE ANY UI / FORMATTING CHANGE**.
  - Added consolidated Last Action Taken item 40.
  - Updated DB `system_info.version` to `v0.58.1`.
  - Bumped version to `v0.58.1`.

### [2026-11-29 17:34:55 IST] - v0.58.0
- **Session:** Sidebar Toggle Defaults + Page Overlap Fix.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Ledger aur Transactions parent menus ab **default collapsed** hain — hamburger tap karne par sab toggle ON nahi hote. Parent menu par tap karne par hi expand/collapse hota hai.
  - **Overlap fix:** `openAdminControlPanel()` ab pehle saare doosre pages (Support & Help/contacts, pricing, ledger, inward, outward, etc.) chhupata hai, phir Admin Control Panel dikhata hai — ek hi screen par do cards nahi dikhte.
  - Cache-busted `style.css?v=116` / `app.js?v=116`; package.json `0.58.0`.
  - Updated DB `system_info.version` to `v0.58.0`.
  - Bumped version to `v0.58.0`.

### [2026-11-29 16:37:20 IST] - v0.57.0
- **Session:** Transactions Parent Active Bar.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Transactions parent par click karne par bhi `active` class add kiya jata hai (Ledger parent ki tarah) — ab left blue vertical bar turant dikhti hai.
  - Expand/collapse aur sub-item navigation waise hi.
  - Cache-busted `style.css?v=115` / `app.js?v=115`; package.json `0.57.0`.
  - Updated DB `system_info.version` to `v0.57.0`.
  - Bumped version to `v0.57.0`.

### [2026-11-29 16:24:25 IST] - v0.56.0
- **Session:** Remove All "Soon" Placeholders.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Saare **"Soon" / "Coming Soon"** placeholder texts remove kiye: 4 info-page badges, Ledger parent + uske 3 sub-menu "Soon" badges, aur Subscriber dropdown ka "coming soon" text.
  - Ab `.nav-soon` CSS class bhi remove (unused).
  - Koi functionality change nahi — sirf visual cleanup.
  - Cache-busted `style.css?v=114` / `app.js?v=114`; package.json `0.56.0`.
  - Updated DB `system_info.version` to `v0.56.0`.
  - Bumped version to `v0.56.0`.

### [2026-11-29 15:25:03 IST] - v0.55.0
- **Session:** Active Sub-menu Left Accent Bar.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Active sub-menu item par bhi **left blue vertical bar** (3px accent strip) add kiya — ab **Ledger** aur **Transactions** dono ke sub-menus par same active indicator dikhta hai.
  - Non-active sub-items par transparent border rakha gaya taake active hone par layout shift na ho.
  - Cache-busted `style.css?v=113` / `app.js?v=113`; package.json `0.55.0`.
  - Updated DB `system_info.version` to `v0.55.0`.
  - Bumped version to `v0.55.0`.

### [2026-11-29 15:11:04 IST] - v0.54.0
- **Session:** Transactions Placement + Ledger Toggle Fix.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - **Transactions** menu (Inward/Outward sub-menus) ko ab explicitly **Support & Help ke upar** insert kiya jata hai.
  - **Bug fix:** Ledger parent toggle par click `switchTab('ledger')` call karta tha — aur `switchTab()` `closeSidebar()` chala deti thi, isliye sidebar band ho jati thi. Ab parent sirf expand/collapse karta hai (`switchTab` hata diya), `stopPropagation` bhi lagaya.
  - Cache-busted `style.css?v=112` / `app.js?v=112`; package.json `0.54.0`.
  - Updated DB `system_info.version` to `v0.54.0`.
  - Bumped version to `v0.54.0`.

### [2026-11-29 15:02:12 IST] - v0.53.0
- **Session:** Transactions Parent Menu (Inward / Outward).
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Ledger ki tarah hi ek parent menu **"Transactions"** banaya jiske niche **Inward** aur **Outward** sub-menus hain.
  - Standalone Inward/Outward sidebar items remove kiye; ab dono Transactions ke under nested dikhte hain (expand/collapse chevron ke saath).
  - Parent toggle karta hai, sub-item click par apni page khulti hai; active state dono par set hota hai.
  - Access sirf **Admin + Employee** (customer nahi) — role guard waise hi.
  - Sidebar order: Dashboard → Ledger → **Transactions (Inward/Outward)** → Support & Help → Admin Control Panel.
  - Cache-busted `style.css?v=111` / `app.js?v=111`; package.json `0.53.0`.
  - Updated DB `system_info.version` to `v0.53.0`.
  - Bumped version to `v0.53.0`.

### [2026-11-29 14:48:28 IST] - v0.52.0
- **Session:** Sidebar Close On Outside Tap.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Sidebar open hone par ab **right side kahin bhi empty area me click/touch** karne se sidebar band ho jata hai.
  - Document-level capture `pointerdown` handler — target sidebar ke andar ya menu toggle button na ho to `closeSidebar()` chal jati hai (header area par bhi kaam karta hai).
  - Purana backdrop click handler bhi waise hi hai.
  - Cache-busted `style.css?v=110` / `app.js?v=110`; package.json `0.52.0`.
  - Updated DB `system_info.version` to `v0.52.0`.
  - Bumped version to `v0.52.0`.

### [2026-11-29 12:31:29 IST] - v0.51.0
- **Session:** Inward Header Like Ledger Create.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Inward card ka bada centered icon + heading hata kar **top-left green badge "Inward"** + chhota icon lagaya — bilkul Ledger-Create jaisa.
  - Card ke upar ki empty space kam ki (`padding-top: 0.25rem`, sub-margin 0.3rem).
  - Cache-busted `style.css?v=109` / `app.js?v=109`; package.json `0.51.0`.
  - Updated DB `system_info.version` to `v0.51.0`.
  - Bumped version to `v0.51.0`.

### [2026-11-29 12:17:44 IST] - v0.50.0
- **Session:** Compact Inward Card.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Inward form card ko compact kiya — padding, icon, title, gaps, labels, inputs, dropdowns, bale boxes aur buttons chhote.
  - Ab poora inward form screen ke center me aa jata hai, scroll karne ki zarurat nahi.
  - Saari functionality (searchable dropdowns, bale boxes, save) waise hi.
  - Cache-busted `style.css?v=108` / `app.js?v=108`; package.json `0.50.0`.
  - Updated DB `system_info.version` to `v0.50.0`.
  - Bumped version to `v0.50.0`.

### [2026-11-29 12:05:21 IST] - v0.49.0
- **Session:** Type Spelling — Roto.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Type field me **"Roti"** ki jagah **"Roto"** spelling (Ledger Create chip, Edit dropdown, error messages).
  - DB check constraint `('Cotton','Roti','PC')` ke karan stored value `Roti` hi rakha gaya; server par `Roto` ko `Roti` me normalize kiya jata hai (create/update/inward teeno endpoints).
  - Inward badge me Quality line me type `Roto` dikhta hai (`Roto 62 x 42`).
  - Cache-busted `style.css?v=107` / `app.js?v=107`; package.json `0.49.0`.
  - Updated DB `system_info.version` to `v0.49.0`.
  - Bumped version to `v0.49.0`.

### [2026-11-29 11:43:45 IST] - v0.48.0
- **Session:** Ledger Create — Badge Title, Small Plus, Inline Type.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Bade plus icon ko chhota (12px SVG) kiya aur card ke top-left me rakha.
  - "Ledger — Create" title ko centered heading se badal kar **top-left green patch/badge** banaya.
  - Type field ka dropdown hata kar **inline chips** (Cotton / Roti / PC) card ke andar hi dikhayi jaati hain — click par select, active highlight.
  - `selectedLedgerType` state se payload banta hai; save ke baad reset hota hai.
  - Cache-busted `style.css?v=106` / `app.js?v=106`; package.json `0.48.0`.
  - Updated DB `system_info.version` to `v0.48.0`.
  - Bumped version to `v0.48.0`.

### [2026-11-29 11:24:39 IST] - v0.47.0
- **Session:** Ledger Create — Compact Card.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Ledger → Create card ko compact kiya — ab screen ke center me aa jata hai, scroll karne ki zarurat nahi.
  - Card padding 2rem -> 0.75rem, max-width 420px; icon/title/subtitle chhote.
  - Form gaps, labels, inputs, custom-select triggers, bale boxes aur buttons ki heights/fonts ghata diye.
  - Baaki functionality (searchable dropdowns, bale boxes, save) waise hi.
  - Cache-busted `style.css?v=105` / `app.js?v=105`; package.json `0.47.0`.
  - Updated DB `system_info.version` to `v0.47.0`.
  - Bumped version to `v0.47.0`.

### [2026-11-29 10:54:18 IST] - v0.46.0
- **Session:** Support & Help — Merged Menu.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Alag **Download** aur **Contacts** sidebar menus hata kar ek hi **"Support & Help"** menu banaya.
  - Ye menu **Admin Control Panel ke exact upar** insert hota hai (`insertBefore` adminLi).
  - Click par Contacts/Support page (phone, email, location details) khulti hai.
  - Sidebar order (admin): Dashboard → Ledger → Inward → Outward → **Support & Help** → Admin Control Panel.
  - Cache-busted `style.css?v=104` / `app.js?v=104`; package.json `0.46.0`.
  - Updated DB `system_info.version` to `v0.46.0`.
  - Bumped version to `v0.46.0`.

### [2026-11-29 10:40:57 IST] - v0.45.0
- **Session:** Header Tabs Removed — Download/Contacts Moved To Sidebar.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Header ke neeche wala tab menu (**Home, Download, Help, Contacts**) poora remove kiya.
  - Ab sirf **Download** aur **Contacts** left sidebar me dikhte hain (baaki logged-in users ke liye bhi).
  - Sidebar order: Dashboard → Download → Contacts → Ledger → Inward → Outward → Admin Control Panel.
  - Dono nav items apne placeholder pages (downloadPage / contactsPage) kholte hain.
  - Cache-busted `style.css?v=103` / `app.js?v=103`; package.json `0.45.0`.
  - Updated DB `system_info.version` to `v0.45.0`.
  - Bumped version to `v0.45.0`.

### [2026-11-28 23:52:37 IST] - v0.44.0
- **Session:** Compact Login Cards.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Admin / Employees / Customer (aur Subscribers) login cards ko compact kiya taake poora card screen ke center me aa jaye aur scroll na karna pade.
  - Card padding 1.35rem -> 0.9rem, max-width 350 -> 340px, header margin 1.25rem -> 0.55rem.
  - Form gaps 0.75rem -> 0.45rem, field gaps 0.28rem -> 0.14rem.
  - Input/custom-select height ~32px, font 0.78rem, labels 0.7rem, buttons/hints bhi chhote.
  - Role tabs aur header bar ke margins bhi kam kiye.
  - Cache-busted `style.css?v=102` / `app.js?v=102`; package.json `0.44.0`.
  - Updated DB `system_info.version` to `v0.44.0`.
  - Bumped version to `v0.44.0`.

### [2026-11-28 21:23:20 IST] - v0.43.0
- **Session:** Financial Year — Custom Dropdown + Short Format.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Native `<select>` ko **custom dropdown** se replace kiya — ab Select Firm (Paid License) wale jaisa dikhata hai, form bounds ke andar hi khulta hai.
  - FY format chhota kiya: `2024-25`, `2025-26`, `2026-27`, `2027-28`, `2028-29` (pehle lamba `2024-2025 (01-04-2024 to 31-03-2025)` tha).
  - `selectedFinancialYear` global variable se value login payload aur sessionStorage me save hoti hai.
  - `shortFinancialYear()` helper + `initFinancialYearDropdown()` add kiya (click/outside/Escape handling).
  - Subscriber tab par FY fields hidden waise hi.
  - Cache-busted `style.css?v=101` / `app.js?v=101`; package.json `0.43.0`.
  - Updated DB `system_info.version` to `v0.43.0`.
  - Bumped version to `v0.43.0`.

### [2026-11-28 18:26:48 IST] - v0.42.0
- **Session:** Subscriber Card — FY/Week Fields Hidden.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User clarification: Subscriber tab rahega (sirf license purchase karta hai), lekin uske login card me **Financial Year / Week Starts / Week Ends** fields nahi chahiye.
  - FY/week fields ko `#loginFinancialFields` wrapper me daala aur Subscriber tab par hide kiya (`display:none`), saath hi FY select ka `required` bhi hata diya taake form validation block na ho.
  - Admin / Employees / Customer tabs par ye fields waise hi dikhte hain.
  - Cache-busted `style.css?v=100` / `app.js?v=100`; package.json `0.42.0`.
  - Updated DB `system_info.version` to `v0.42.0`.
  - Bumped version to `v0.42.0`.

### [2026-11-28 17:52:13 IST] - v0.41.0
- **Session:** Login Card Titles Per Role.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Firm / Financial Year / Week Starts / Week Ends fields ek hi shared form me hain — isliye wo **Admin, Employees aur Customer** teeno tabs par dikhte hain (aur Subscribers par bhi).
  - Ab card ka title role ke saath badalta hai: **Admin Login**, **Employees Login**, **Customer Login**, **Subscribers Login** — taake teen alag login cards jaisa dikhe.
  - Week Ends ka edit pencil sirf Admin role par (festival extension ke liye).
  - Cache-busted `style.css?v=99` / `app.js?v=99`; package.json `0.41.0`.
  - Updated DB `system_info.version` to `v0.41.0`.
  - Bumped version to `v0.41.0`.

### [2026-11-28 17:44:46 IST] - v0.40.0
- **Session:** Week Fields — Disabled + Admin Edit for Week Ends.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - **Week Starts** field ab set hone ke baad `disabled` (change nahi ho sakta).
  - **Week Ends** field bhi normally `disabled`.
  - Admin ke liye Week Ends ke paas chhota **pencil (✎) edit button** — tab Admin par ya admin account select karne par dikhata hai. Click karne par field temporarily unlock hoti hai; festival season me 3-5 din badhakar week 10-12 din ki kar sakte hain.
  - Employee/customer select karte hi edit button chhup jata hai aur field dobara disable.
  - Edited Week End value login ke saath `login_logs` me aur har inward entry ke saath save hoti hai.
  - Cache-busted `style.css?v=98` / `app.js?v=98`; package.json `0.40.0`.
  - Updated DB `system_info.version` to `v0.40.0`.
  - Bumped version to `v0.40.0`.

### [2026-11-28 11:00:29 IST] - v0.39.0
- **Session:** FY & Week — Real Data Fields in Login Card.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User clarification: FY aur Week dates **placeholder nahi**, poore project ke data record/retrieve karne wale **real fields** hain.
  - Login page ka info panel remove kiya; ab login card me **Select Firm → Select Financial Year → Week Starts / Week Ends** fields hain.
  - Naya server endpoint `GET /api/financial/context` — Indian FY options (past 2 + current + next 2), Monday-Saturday week dates, extension provision.
  - FY/week ab **login_logs** me record hote hain (login ke saath) aur **inward_entries** me bhi store hote hain (sessionStorage se payload me bhej kar).
  - DB migration: `login_logs.financial_year/week_start/week_end` aur `inward_entries.financial_year/week_start/week_end`.
  - Verified API: FY `2026-2027`, week `23-11-2026 → 28-11-2026`.
  - Cache-busted `style.css?v=97` / `app.js?v=97`; package.json `0.39.0`.
  - Updated DB `system_info.version` to `v0.39.0`.
  - Bumped version to `v0.39.0`.

### [2026-11-27 21:56:50 IST] - v0.38.0
- **Session:** Login Page — Financial Year & Week Dates.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Login page par role tabs ke neeche **Financial Year / Week Start / Week Ends** info panel add kiya.
  - Financial Year Indian rule (April → March) se auto compute: `2026-2027 (01-04-2026 to 31-03-2027)`.
  - Week **Monday → Saturday** automatically compute hoti hai (DD-MM-YYYY).
  - Saal me 3-4 baar week-end 3-5 din badhne ka provision: `FINANCIAL_CONFIG.weekEndExtensions` array — wahan `{ date: 'DD-MM-YYYY', extraDays: 3 }` entries daal kar extended end date auto dikh jayegi. Default array khali hai (user specific dates abhi diye nahi).
  - Cache-busted `style.css?v=96` / `app.js?v=96`; package.json `0.38.0`.
  - Updated DB `system_info.version` to `v0.38.0`.
  - Bumped version to `v0.38.0`.

### [2026-11-27 21:45:09 IST] - v0.37.0
- **Session:** Stamp — Right Pivot, Ink Spread, Raised Lower Line.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Stamp rotation ab **right edge** ko pivot karke hoti hai (center ke bajaye) — natural hand-stamp tilt.
  - **Ink-spread speckles** add kiye (46 chhote red dots, deterministic pattern) — manually stamp karne par ink failne jaisa look.
  - Stamp ki **lower border line thoda upar** ki (height 62 -> 56) aur text positions usi hisaab se adjust.
  - Cache-busted `style.css?v=95` / `app.js?v=95`; package.json `0.37.0`.
  - Updated DB `system_info.version` to `v0.37.0`.
  - Bumped version to `v0.37.0`.

### [2026-11-27 21:36:54 IST] - v0.36.1
- **Session:** Stamp Seal — Tilt.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Rectangle ink stamp ko **16 degree** rotate kiya (real ink-pad impression jaisa tilt).
  - Rotation stamp ke apne center ke around hoti hai, position aur text waise hi.
  - Cache-busted `style.css?v=94` / `app.js?v=94`; package.json `0.36.1`.
  - Updated DB `system_info.version` to `v0.36.1`.
  - Bumped version to `v0.36.1`.

### [2026-11-27 21:29:37 IST] - v0.36.0
- **Session:** Stamp Seal — Rectangle Shape.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Circular stamp seal ko **rectangle ink-pad stamp** se replace kiya (double red border).
  - Andar 4 clean lines: "PACKING ORBIT", firm name, "OFFICIAL SEAL", "VERIFIED" — ab koi overlap nahi.
  - Seal ab bhi Terms & Conditions aur Authorised Signatory ke beech white area me hai.
  - Cache-busted `style.css?v=93` / `app.js?v=93`; package.json `0.36.0`.
  - Updated DB `system_info.version` to `v0.36.0`.
  - Bumped version to `v0.36.0`.

### [2026-11-27 16:38:54 IST] - v0.35.0
- **Session:** Stamp Seal — Ink Colour, Correct Wording, Right Position.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Header se purana seal remove kiya.
  - Naya **ink-pad colour** (red ink `rgba(185,28,28,0.82)`) ka circular stamp seal banaya: text **"PACKING ORBIT"** + **"OFFICIAL SEAL"**, center **"VERIFIED"** (spelling/galat wording theek).
  - Seal ab **Terms & Conditions aur Authorised Signatory ke beech** (white background area) me place hai.
  - Terms text width 440 -> 350 kiya taake seal ke liye jagah mile.
  - Cache-busted `style.css?v=92` / `app.js?v=92`; package.json `0.35.0`.
  - Updated DB `system_info.version` to `v0.35.0`.
  - Bumped version to `v0.35.0`.

### [2026-11-27 16:28:22 IST] - v0.34.0
- **Session:** Inward Badge — Stamp Seal.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Badge header me QR ke left ek **professional circular stamp seal** add kiya: double ring, circular text "PACKING ORBIT" aur "LICENSED FIRM", center me "VERIFIED".
  - `drawCircularText()` helper add kiya — characters ko arc par rotate karke likhta hai.
  - Cache-busted `style.css?v=91` / `app.js?v=91`; package.json `0.34.0`.
  - Updated DB `system_info.version` to `v0.34.0`.
  - Bumped version to `v0.34.0`.

### [2026-11-27 16:09:09 IST] - v0.33.0
- **Session:** Login Role Tabs — Dedicated Login Per Tab.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Har login tab ke saath apna login flow integrate kiya:
    - **Admin**: quick-login list me sirf Admins (admin..admin5).
    - **Employees**: quick-login list me sirf Packing Labours.
    - **Customer**: quick-login hidden; labels/placeholders "Customer Mobile Number" / "Login PIN"; hint diya gaya ki admin se mila mobile+PIN use karein.
    - **Subscribers**: login abhi available nahi — note + submit button disabled.
  - Tab switch par credentials clear hote hain taake galat role ki credentials na bharin; logout par tab wapas Admin par reset.
  - Cache-busted `style.css?v=90` / `app.js?v=90`; package.json `0.33.0`.
  - Updated DB `system_info.version` to `v0.33.0`.
  - Bumped version to `v0.33.0`.

### [2026-11-27 15:55:30 IST] - v0.32.0
- **Session:** Login Page — Role Tabs.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Login header separator line ke **neeche** 4 tabs add kiye: **Admin**, **Employees**, **Customer**, **Subscribers**.
  - Tabs full-width (max 420px), equal flex width, active tab blue highlight; click par active state switch (`initLoginRoleTabs()`).
  - Ye tabs abhi visual selection ke liye hain — login form ka behavior waise hi hai.
  - Cache-busted `style.css?v=89` / `app.js?v=89`; package.json `0.32.0`.
  - Updated DB `system_info.version` to `v0.32.0`.
  - Bumped version to `v0.32.0`.

### [2026-11-27 15:41:31 IST] - v0.31.0
- **Session:** Pricing Menu Integrated Into Subscriptions Button.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Header tab menu se **Pricing** button remove kiya.
  - Left sidebar se bhi **Pricing** nav item remove kiya (`renderNavMenus()` me pricing block hata diya).
  - Pricing page ab **sirf login header ke "Subscriptions" button** se khulti hai (`openPricingPage()` pehle se wired tha).
  - Sidebar order fix: Dashboard → Ledger → Inward → Outward → Admin Control Panel (pricing ke bina bhi insertion sahi rahe).
  - Cache-busted `style.css?v=88` / `app.js?v=88`; package.json `0.31.0`.
  - Updated DB `system_info.version` to `v0.31.0`.
  - Bumped version to `v0.31.0`.

### [2026-11-27 15:29:18 IST] - v0.30.0
- **Session:** Login Header — Vertical Center + Bigger Brand.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Header height 24px -> **44px** — brand aur button ab separator line ke paas chipke nahi, balki poori height me **vertically center** (`align-items:center`).
  - Brand name font 0.95rem -> **1.1rem**, icon 14px -> **18px** — saath me bada aur readable.
  - Subscriptions button font 0.75rem -> 0.8rem, padding thoda bada.
  - Width 100% (max 420px) aur full-width separator line waise hi.
  - Cache-busted `style.css?v=87` / `app.js?v=87`; package.json `0.30.0`.
  - Updated DB `system_info.version` to `v0.30.0`.
  - Bumped version to `v0.30.0`.

### [2026-11-27 15:21:07 IST] - v0.29.9
- **Session:** Login Header — Proper Full-Width Design (Overlap Fix).
- **Agent:** OpenCode AI Assistant
- **Action:**
  - **Issue:** 175px width me brand (icon + "Packing Orbit") aur "Subscriptions" button fit nahi karte the — dono center me aa kar overlap kar rahe the.
  - Fix: header ko **standard app header ki tarah full-width** banaya (`width:100%`, `max-width:420px`, height 24px).
  - `justify-content: space-between` — brand **left corner**, Subscriptions **right corner**, ab koi overlap nahi.
  - Font sizes readability ke liye thode bade: brand 0.95rem, button 0.75rem.
  - Full-page-width separator line (`::after`, 100vw) waise hi.
  - Cache-busted `style.css?v=86` / `app.js?v=86`; package.json `0.29.9`.
  - Updated DB `system_info.version` to `v0.29.9`.
  - Bumped version to `v0.29.9`.

### [2026-11-27 15:13:29 IST] - v0.29.8
- **Session:** Login Header — Corners + Max Fit Sizing.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Header me ab `justify-content: flex-start` + brand par `margin-right:auto` aur button par `margin-left:auto` — brand **left corner**, Subscriptions **right corner** (center alignment khatam).
  - Brand font 0.85rem -> **0.9rem**, button font 0.65rem -> **0.7rem**, padding compact — 22px height me maximum possible size.
  - Width 175px aur height 22px wahi rahe.
  - Cache-busted `style.css?v=85` / `app.js?v=85`; package.json `0.29.8`.
  - Updated DB `system_info.version` to `v0.29.8`.
  - Bumped version to `v0.29.8`.

### [2026-11-27 15:03:09 IST] - v0.29.7
- **Session:** Login Header — 22px Height + Balanced Sizing.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Header height **28px -> 22px** (width 175px unchanged).
  - Brand font thoda bada (0.8rem -> 0.85rem), icon 16px -> 14px — 22px height me fit.
  - Subscriptions button font 0.6rem -> 0.65rem, padding compact (0.15rem 0.3rem) — thoda bada aur readable, right corner me.
  - Brand icon ke saath left corner, button right corner, dono vertically center (`align-items:center`, `justify-content:space-between`).
  - Cache-busted `style.css?v=84` / `app.js?v=84`; package.json `0.29.7`.
  - Updated DB `system_info.version` to `v0.29.7`.
  - Bumped version to `v0.29.7`.

### [2026-11-27 14:52:36 IST] - v0.29.6
- **Session:** Login Header Height Reduced.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Login header bar ki **height 52px -> 28px** ki gayi; width **175px wahi** rakhi gayi.
  - Brand text (0.8rem), icon (16px) aur Subscriptions button (0.6rem) 28px height me clean fit hote hain, vertically centered.
  - Cache-busted `style.css?v=83` / `app.js?v=83`; package.json `0.29.6`.
  - Updated DB `system_info.version` to `v0.29.6`.
  - Bumped version to `v0.29.6`.

### [2026-11-27 14:39:20 IST] - v0.29.5
- **Session:** Login Header Size, Full-Width Line, Firm Hint Removal.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Login header bar width **350px -> 175px** (half), height 52px; brand text 0.8rem, icon 16px, Subscriptions button compact (0.6rem) so everything still fits and stays vertically centered.
  - Separator line ab header bar ke `::after` se **poori page width (100vw)** me — left se right tak, bar ki width par dependent nahi.
  - Firm select ke neeche wala hint text **"N active firm license available. Login usi firm ke context mein hoga."** aur uska initial hint `<p>` element dono remove kiye (success aur error dono paths).
  - Cache-busted `style.css?v=82` / `app.js?v=82`; package.json `0.29.5`.
  - Updated DB `system_info.version` to `v0.29.5`.
  - Bumped version to `v0.29.5`.

### [2026-11-27 14:27:45 IST] - v0.29.4
- **Session:** Login Header Bar + Subscriptions Button.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Login page ka brand header ab **fixed-width (350px) bar** hai — auth card ke width ke barabar.
  - Bar me **embedded single line** (`border-bottom`) hai — brand ko card se separate karta hai.
  - Bar ki height 56px, `align-items:center` — button vertically bilkul center me, na upar na neeche chipka.
  - **Right corner** me **"Subscriptions"** button — professional blue (`#2563eb`), white text, hover/active states; click par Pricing page khulti hai (`openPricingPage()`).
  - Cache-busted `style.css?v=81` / `app.js?v=81`; package.json `0.29.4`.
  - Updated DB `system_info.version` to `v0.29.4`.
  - Bumped version to `v0.29.4`.

### [2026-11-27 14:11:34 IST] - v0.29.3
- **Session:** Login Card — Clean Professional Look.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Lock/shield icon ke andar ka symbol login card se **remove** kiya (card header ab sirf title).
  - "Sign In" font ko **thin (300 weight)** kiya — Inter base font, 1.05rem, letter-spacing 0.06em, soft gray color (pehle bold display font tha).
  - Subtitle **"Admins, Packing Labours aur Weavers ka Unified Portal"** remove kiya.
  - Cache-busted `style.css?v=80` / `app.js?v=80`; package.json `0.29.3`.
  - Updated DB `system_info.version` to `v0.29.3`.
  - Bumped version to `v0.29.3`.

### [2026-11-27 14:01:12 IST] - v0.29.2
- **Session:** Login Brand Text Above Card.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - "Packing Orbit" brand text ko login card ke andar se nikal kar **card ke upar** place kiya (shield icon + brand name, `#loginBrandName`).
  - Card ka title ab sirf **"Sign In"** hai (pehle "Sign In to Packing Orbit").
  - `.auth-gate-container` ko `flex-direction: column` diya taake brand upar aur card neeche aaye.
  - Brand name `system_info.app_name` se dynamic set hota hai.
  - Cache-busted `style.css?v=79` / `app.js?v=79`; package.json `0.29.2`.
  - Updated DB `system_info.version` to `v0.29.2`.
  - Bumped version to `v0.29.2`.

### [2026-11-27 12:24:12 IST] - v0.29.1
- **Session:** Login Page — Header & Tabs Hidden.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Login (unauthenticated) screen me ab **poora header** (`#mainHeader`) aur uske neeche ka **tab menu** (`#headerTabs`) nahi dikhte — dono default `display:none`.
  - `renderAppUI(user)` me: login hone par dono wapas dikhayi jaati hain (`style.display = ''`), logout/initial state par `none`.
  - Login ke baad ka UI bilkul waise hi hai jaise pehle tha (header + tabs + sidebar).
  - Cache-busted `style.css?v=78` / `app.js?v=78`; package.json `0.29.1`.
  - Updated DB `system_info.version` to `v0.29.1`.
  - Bumped version to `v0.29.1`.

### [2026-11-27 09:45:36 IST] - v0.29.0
- **Session:** Badge — Full-Width Borderless Footer.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Footer patch ab **poori width (638px)** me, left/right/bottom flush — header ki tarah borderless (rounded corners clip apply hoti hai).
  - Height 34px, text white centered — "Original Brand - License Protected".
  - Cache-busted `style.css?v=77` / `app.js?v=77`; package.json `0.29.0`.
  - Updated DB `system_info.version` to `v0.29.0`.
  - Bumped version to `v0.29.0`.

### [2026-11-27 09:35:44 IST] - v0.28.9
- **Session:** Badge — Dark Green Footer Patch.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Footer me header jaisa dark green patch add kiya (compact width 360px, height 30px, centered).
  - Footer text ab **white** — "Original Brand - License Protected" 13px centered on the patch.
  - Cache-busted `style.css?v=76` / `app.js?v=76`; package.json `0.28.9`.
  - Updated DB `system_info.version` to `v0.28.9`.
  - Bumped version to `v0.28.9`.

### [2026-11-27 09:23:55 IST] - v0.28.8
- **Session:** Terms Condition 7 Wording Fix.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Condition 7 corrected: "damage applicable" -> **"godown charge applicable"** if dispatch is more than 10 days late.
  - Cache-busted `style.css?v=75` / `app.js?v=75`; package.json `0.28.8`.
  - Updated DB `system_info.version` to `v0.28.8`.
  - Bumped version to `v0.28.8`.

### [2026-11-27 09:21:58 IST] - v0.28.7
- **Session:** Badge Terms — Wording + 3 New Conditions.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Condition 1 me "must be received" wording lagaya.
  - Teen nayi conditions add: (5) dispatch to transport within 24 hrs of inward, (6) goods risk ceases at our godown only, (7) >10 days late dispatch - damage applicable.
  - Terms compact kiye (9px font, 12px line height) taake 7 conditions + heading box me fit rahein.
  - Cache-busted `style.css?v=74` / `app.js?v=74`; package.json `0.28.7`.
  - Updated DB `system_info.version` to `v0.28.7`.
  - Bumped version to `v0.28.7`.

### [2026-11-27 09:16:41 IST] - v0.28.6
- **Session:** Badge — Terms & Conditions Placeholder.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Blank space left of the bottom-right signatory block filled with a professional **Terms & Conditions** placeholder (5 compact lines): material received in good condition, report shortage within 24 hours, quality/rate as per ledger entry, computer-generated inward record.
  - Cache-busted `style.css?v=73` / `app.js?v=73`; package.json `0.28.6`.
  - Updated DB `system_info.version` to `v0.28.6`.
  - Bumped version to `v0.28.6`.

### [2026-11-27 09:03:33 IST] - v0.28.5
- **Session:** Badge — Signatory to Bottom-Right Corner.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Signatory stamping block (firm placeholder + real JPG signature + Authorised Signatory) shifted to the extreme bottom-right of the outer box: right edge x=606 (8px inside), heading baseline y=918 (12px above box bottom 930).
  - Signature image and placeholder line follow the same right-aligned corner position.
  - Cache-busted `style.css?v=72` / `app.js?v=72`; package.json `0.28.5`.
  - Updated DB `system_info.version` to `v0.28.5`.
  - Bumped version to `v0.28.5`.

### [2026-11-27 09:00:13 IST] - v0.28.4
- **Session:** Badge — Quality + Type Concatenation.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Badge me Quality field ki value ab Type ke saath concatenate ho kar dikhti hai: `PC 62 x 42` / `PC 62 x 58` (pehle sirf `62 x 42` tha).
  - Cache-busted `style.css?v=71` / `app.js?v=71`; package.json `0.28.4`.
  - Updated DB `system_info.version` to `v0.28.4`.
  - Bumped version to `v0.28.4`.

### [2026-11-27 08:50:54 IST] - v0.28.3
- **Session:** Real JPG Signature Integrated.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Admin ne apni handwritten signature `client/signature.jpg` (65 KB, verified) provide ki.
  - Badge me signature ab **real image** se draw hoti hai — aspect ratio preserve (100x52) taake signature distort na ho. Firm placeholder `[Admin1]` upar, signature middle, `Authorised Signatory` niche — right aligned.
  - Total Takha patch position cap kiya (max y=780) taake signatory block card ke andar rahe.
  - `cap sync android` chal kar signature.jpg Android assets me include kiya.
  - Cache-busted `style.css?v=70` / `app.js?v=70`; package.json `0.28.3`.
  - Updated DB `system_info.version` to `v0.28.3`.
  - Bumped version to `v0.28.3`.

### [2026-11-27 08:40:09 IST] - v0.28.2
- **Session:** Badge — Signature Image Support + Firm Placeholder.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Purana scribble signature **remove** kiya.
  - Bottom-right signatory block ab 3 layers: (1) `\${firmName} [Admin1]` placeholder, (2) **signature image** — `client/signature.jpg` se loaded, (3) `Authorised Signatory`.
  - Image preload: global `signatureImage` with `new Image()`; file na hone par lightweight placeholder line draw hoti hai.
  - Admin ko apni real signature JPG `client/signature.jpg` me rakhni hoti hai — instructions `docs/SIGNATURE.md` me.
  - Cache-busted `style.css?v=69` / `app.js?v=69`; package.json `0.28.2`.
  - Updated DB `system_info.version` to `v0.28.2`.
  - Bumped version to `v0.28.2`.

### [2026-11-27 08:28:39 IST] - v0.28.1
- **Session:** Badge — Tiny Scribble Signature + Corner Heading.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Signature "Admin1 Digital sign" ab **15px**, low-contrast, rotate ke saath aur **overlapping pen scribble strokes** ke saath — intentionally hard to read, real signature jaisa.
  - "Authorised Signatory" ab **outer grey box ke extreme bottom-right corner** (x=600, y=920) par, 13px gray.
  - Bale box lines 3 par cap kiye taake lower-right signature area free rahe.
  - Cache-busted `style.css?v=68` / `app.js?v=68`; package.json `0.28.1`.
  - Updated DB `system_info.version` to `v0.28.1`.
  - Bumped version to `v0.28.1`.

### [2026-11-27 08:15:14 IST] - v0.28.0
- **Session:** Badge — Human-Style Digital Signature.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - "Admin1 Digital sign" ko simple italic text se badal kar **handwritten signature style** me banaya: cursive font stack (Brush Script MT / Segoe Script / Snell Roundhand / cursive), 32px, dark blue, thoda rotate (-0.045 rad) natural tilt ke liye.
  - Signature ke saath **freehand starting loop** aur **wavy underline flourish** (bezier curves) add kiye — human pen stroke jaisa look.
  - "Authorised Signatory" heading waise hi niche right me.
  - Cache-busted `style.css?v=67` / `app.js?v=67`; package.json `0.28.0`.
  - Updated DB `system_info.version` to `v0.28.0`.
  - Bumped version to `v0.28.0`.

### [2026-11-27 08:07:05 IST] - v0.27.9
- **Session:** Badge — Bale Boxes + Digital Signatory.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Bale Numbers ab comma-separated text nahi — har bale number apne **hollow rectangle box** (gray outline) me, centered text; up to 10 bales ke liye 56px boxes, zyada ke liye 46px, dynamic multi-line layout.
  - Cyan "Bales" aur green "Total Takha" highlight rows ab dynamically position hote hain taake box lines ke saath overlap na ho; card height 600.
  - Bottom-right me "Authorised Signatory" placeholder + uske upar cursive signature text **"Admin1 Digital sign"** (italic bold Georgia, cyan).
  - Cache-busted `style.css?v=66` / `app.js?v=66`; package.json `0.27.9`.
  - Updated DB `system_info.version` to `v0.27.9`.
  - Bumped version to `v0.27.9`.

### [2026-11-27 07:53:18 IST] - v0.27.8
- **Session:** Badge — Bales Highlight Row Above Total Takha.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - "Bales" removed from the compact 8-field list and placed just above Total Takha as its own highlight row.
  - Bales row uses a **light cyan patch** (`#cffafe`) with cyan value text (`#0e7490`), output right-aligned like Total Takha.
  - Total Takha patch shifted down to y=780..840; separator/footer moved to 875/915 so nothing overlaps in 638x1011.
  - Cache-busted `style.css?v=65` / `app.js?v=65`; package.json `0.27.8`.
  - Updated DB `system_info.version` to `v0.27.8`.
  - Bumped version to `v0.27.8`.

### [2026-11-27 07:39:00 IST] - v0.27.7
- **Session:** Badge — Bales Gap + Bale Numbers Alignment.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Gap between "Bales" row and "Bale Numbers" label reduced (656 -> 640; ~34px from Bales baseline).
  - Bale Numbers values moved from x=44 to **x=240** — aligned with all other field values instead of sitting under the label. Two lines kept at y=640 / 678, bold 26px, maxWidth 350.
  - Total Takha block moved up (750..810), separator/footer shifted accordingly to use space cleanly.
  - Cache-busted `style.css?v=64` / `app.js?v=64`; package.json `0.27.7`.
  - Updated DB `system_info.version` to `v0.27.7`.
  - Bumped version to `v0.27.7`.

### [2026-11-27 01:54:08 IST] - v0.27.6
- **Session:** Badge — Minimal Field Spacing + Two-Line Bale Numbers.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Top 8 fields (Inward No ... Bales) render with compact 34px line spacing at 19px/22px fonts — no shrinking.
  - **Bale Numbers** moved out of the compact list into its own block using the previously empty lower space: label + bale values split into **two balanced lines** at bold 26px, full-width (550px) so 5-digit values stay clear and visible.
  - Total Takha placed in its own green highlight row below the bale lines.
  - Cache-busted `style.css?v=63` / `app.js?v=63`; package.json `0.27.6`.
  - Updated DB `system_info.version` to `v0.27.6`.
  - Bumped version to `v0.27.6`.

### [2026-11-26 23:23:13 IST] - v0.27.5
- **Session:** Inward Date Format + Badge Line Spacing.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - `getISTInwardDateTime()` ab date ko `DD-MM-YYYY` me return karta hai (hyphen ke saath), time 12-hour AM/PM waise hi. Verified: `26-11-2026 11:24:18 PM`.
  - Badge rows ki line spacing kam ki: normal step 52 -> 44, total row 76 -> 66; total-highlight box bhi chhota (70 -> 60).
  - Value column ko x=240, maxWidth=360 kiya taake lambi Bale Numbers list horizontally shrink na ho.
  - Card height 520, separator/footer upar shift (895 / 935) taake 638x1011 me clean fit.
  - Cache-busted `style.css?v=62` / `app.js?v=62`; package.json `0.27.5`.
  - Updated DB `system_info.version` to `v0.27.5`.
  - Bumped version to `v0.27.5`.

### [2026-11-26 21:36:33 IST] - v0.27.4
- **Session:** Badge — No Caption, Centered Headings, Firm Watermark.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - WhatsApp share caption removed (`waText = ''`) — badge image already carries all details; native bridge and Web Share send no extra text.
  - Firm name heading, "INWARD ENTRY" heading and footer tagline are now **center-aligned**; firm name font bumped to bold 32px.
  - Added faint diagonal **watermark** of the licensed firm name (`Hans Packing Firm`) across the badge.
  - Cache-busted `style.css?v=61` / `app.js?v=61`; package.json `0.27.4`.
  - Updated DB `system_info.version` to `v0.27.4`.
  - Bumped version to `v0.27.4`.

### [2026-11-26 21:23:22 IST] - v0.27.3
- **Session:** Badge — Tighter Header Gap + Much Larger QR.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Header gap reduced further: brand baseline y=58, subhead baseline y=80 (22px gap).
  - QR enlarged from 140px to **200px**, anchored top-right (x=414, y=20) — stretches left and down into the empty header area. Header height 180 -> 240.
  - QR colour remains standard black (#000000).
  - Headings/card/rows shifted to fit 638x1011: firm y=270, INWARD ENTRY y=312, card y=330 h=590, rows start 374.
  - Cache-busted `style.css?v=60` / `app.js?v=60`; package.json `0.27.3`.
  - Updated DB `system_info.version` to `v0.27.3`.
  - Bumped version to `v0.27.3`.

### [2026-11-26 21:06:58 IST] - v0.27.2
- **Session:** Badge Header + QR Refinement.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Header gap reduced: brand "PACKING ORBIT" at y=60, subhead "Original Brand - License Protected" at y=88 (was 104), font 15px.
  - Header band height increased to 180px to accommodate a larger QR.
  - QR enlarged from 110px to **140px** at top-right (x=480, y=20); module colour changed to **standard black (#000000)** as requested.
  - Headings/card/rows shifted down slightly (firm y=228, INWARD ENTRY y=276, card y=300 h=624, rows start 348) so nothing overlaps within 638x1011.
  - Cache-busted `style.css?v=59` / `app.js?v=59`; package.json `0.27.2`.
  - Updated DB `system_info.version` to `v0.27.2`.
  - Bumped version to `v0.27.2`.

### [2026-11-26 20:46:16 IST] - v0.27.1
- **Session:** Badge Round Corners + Format Confirmation.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne bataya ki purane APK me dark theme dikha — likely v0.26.2 APK chal raha tha (v0.27.0 release available tha).
  - Badge me **rounded corners** add kiye (radius 28) — canvas ko rounded path se clip karke saara content (header, rows, footer) usi shape me draw hota hai.
  - 638x1011 px portrait, 300 DPI pHYs metadata, white background, dark-green header with white brand text — sab v0.27.0 se hai, is version me corners bhi.
  - Cache-busted `style.css?v=58` / `app.js?v=58`; package.json `0.27.1`.
  - Updated DB `system_info.version` to `v0.27.1`.
  - Bumped version to `v0.27.1`.

### [2026-11-26 19:55:32 IST] - v0.27.0
- **Session:** Badge Standard Format — 638x1011 px / 300 DPI / White Theme.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Badge canvas resized to standard portrait **638 x 1011 px** (300 DPI print size ~2.12 x 3.37 inch).
  - White background with light gray card border; colored header band (`#065f46`) with **white brand text** "PACKING ORBIT" + tagline; firm name and "INWARD ENTRY" headings follow below the header in dark text.
  - QR retained at header top-right (white box), adapted to 110px.
  - Added `pngWithDpi(blob, 300)` — injects PNG `pHYs` chunk (11811 px/m) with CRC32 so the exported PNG carries **300 DPI metadata**.
  - Same DPI-aware blob is used for native APK share (base64) and Web Share file.
  - Cache-busted `style.css?v=57` / `app.js?v=57`; package.json `0.27.0`.
  - Updated DB `system_info.version` to `v0.27.0`.
  - Bumped version to `v0.27.0`.

### [2026-11-26 17:21:57 IST] - v0.26.2
- **Session:** GitHub Actions APK Build — CI Fix.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - First APK workflow run (#1) failed at step **"Setup Android SDK"** (`android-actions/setup-android@v3`).
  - Fix: removed that action — GitHub `ubuntu-latest` runners already include Android SDK. Added job env `ANDROID_HOME=/usr/local/lib/android/sdk` + a debug step listing installed platforms.
  - Updated `package.json` version to `0.26.2`; DB `system_info.version` to `v0.26.2`.
  - Next: push updated workflow from Termux, re-run Actions (or push tag `v0.26.2`) to build APK.
  - Bumped version to `v0.26.2`.

### [2026-11-26 14:02:30 IST] - v0.26.1
- **Session:** Clarification — Local APK Mode vs Cloud/VPS Buyer Mode.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne yaad dilaya ki markdown me pehle se likha hai: APK + cloud/VPS chalana hai.
  - Clarification Section **11.9** me record kiya: Stage 1 = local APK mode (owner/testing, no hosting, direct WhatsApp image share); Stage 2 = cloud/VPS hosted mode (buyer firms, remote customers). Dono roadmap ke valid hisson hain, contradictory nahi.
  - Cache/code change nahi — sirf documentation aur DB version.
  - Updated DB `system_info.version` to `v0.26.1`.
  - Bumped version to `v0.26.1`.

### [2026-11-26 12:09:29 IST] - v0.26.0
- **Session:** APK — Local Assets Mode (No Hosting Needed).
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: web par WhatsApp me customer search karna pad raha hai — application direct registered customer ko image share nahi kar raha.
  - **Spose clear:** ye web browser ki limitation hai; exact behavior (direct chat + image attach) sirf APK ke native bridge se hoga.
  - APK ko ab **local assets mode** mein chalaya jayega — `capacitor.config.json` se `server.url` hata diya (hosting ab zaroori nahi).
  - AndroidManifest me `android:usesCleartextTraffic="true"` (local HTTP API ke liye).
  - `client/app.js` me native fetch wrapper: jab `window.PackingOrbitNative` available ho to saare `/api/...` calls `http://127.0.0.1:3000` par bheji jate hain — aapke phone par chal rahe Node server se directly connect.
  - `docs/APK_BUILD.md` update: ab local-mode steps + server running requirement + GitHub Actions build.
  - Cache-busted `style.css?v=56` / `app.js?v=56`.
  - Updated DB `system_info.version` to `v0.26.0`.
  - Bumped version to `v0.26.0`.

### [2026-11-26 12:01:09 IST] - v0.25.9
- **Session:** Share — Download Removed, Image-Only Flow.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: badge image download nahi chahiye aur WhatsApp me sirf text nahi jana chahiye.
  - **Download aur clipboard/wa.me-text fallback hata diya** — ab koi file download nahi hoti.
  - Flow ab: native APK bridge (direct customer chat + image) → agar unavailable to Web Share API with image file (sirf image, text caption ke saath) → agar wo bhi na ho to clear alert ki APK chahiye.
  - Text-only `wa.me` share ab kabhi nahi hota.
  - Cache-busted `style.css?v=55` / `app.js?v=55`.
  - Updated DB `system_info.version` to `v0.25.9`.
  - Bumped version to `v0.25.9`.

### [2026-11-26 11:56:21 IST] - v0.25.8
- **Session:** APK Native WhatsApp Share — Project Setup.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne confirm kiya: direct customer chat me image attach karne ke liye **APK native share** banayein.
  - Capacitor 6 added (`@capacitor/core`, `@capacitor/cli`, `@capacitor/android`); `capacitor.config.json` (appId `com.packingorbit.app`, webDir `client`, server URL placeholder `https://app.packingorbit.in` — provider ready par badalna hai).
  - Native Android project generate (`android/`).
  - Custom `MainActivity.java` bridge `PackingOrbitNative.shareImageToWhatsApp(base64, phone, text)`: badge PNG cache me save, FileProvider URI, WhatsApp `ACTION_SEND` with `jid=<phone>@s.whatsapp.net` + `EXTRA_STREAM` + `EXTRA_TEXT`, `setPackage("com.whatsapp")` — **image seedhi usi customer chat me attach hoti hai, bina search**.
  - AndroidManifest me WhatsApp/WhatsApp Business package visibility (`<queries>`) add; FileProvider already tha.
  - Web JS: jab native bridge available ho to image base64 karke bridge ko bheji jati hai; warna web fallback (direct wa.me + clipboard/download) chal jata hai.
  - GitHub Actions `.github/workflows/build-apk.yml`: npm install → cap sync → JDK 17 + Android SDK → `./gradlew assembleDebug` → APK artifact + **tag par GitHub Release se direct download link**.
  - `npm run apk:sync` / `npm run apk:build` scripts added; `cap sync android` chal kar web assets android me copy kiye (bridge + qrcode.js verified).
  - **Local limitation:** is device par Java/Android SDK nahi — `.apk` yahan build nahi hota; GitHub Actions cloud me banega.
  - Cache-busted `style.css?v=54` / `app.js?v=54`.
  - Updated DB `system_info.version` to `v0.25.8`.
  - Bumped version to `v0.25.8`.

### [2026-11-26 11:45:40 IST] - v0.25.7
- **Session:** WhatsApp Share — No Search / Wrong-Recipient Risk Removed.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: share sheet me WhatsApp "send to" me search karna padta hai — galat customer ko inward share hone ka risk hai. Badge image bhi usi registered customer ke chat me attached honi chahiye.
  - **Web limitation recorded:** browser se kisi specific WhatsApp chat me image auto-attach karna possible nahi hai (`wa.me` sirf text deep link deta hai); Web Share API image attach karti hai par contact choose karna padta hai (search wala risk).
  - **Ab ka flow (search-free):** badge PNG generate → clipboard me copy + download backup → `https://wa.me/<registered customer mobile>?text=...` par **direct customer chat** khul jata hai. Admin ko bas long-press → paste (ya gallery se attach) karna hota hai — kisi aur ko bhejne ka risk nahi.
  - **Future (APK phase):** native Android intent me `jid` extra + `EXTRA_STREAM` se image directly specific chat me attach karna hoga — jab APK build karenge (Section 11 roadmap).
  - Cache-busted `style.css?v=53` / `app.js?v=53`.
  - Updated DB `system_info.version` to `v0.25.7`.
  - Bumped version to `v0.25.7`.

### [2026-11-26 11:41:27 IST] - v0.25.6
- **Session:** Badge Image Share Fix.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - **Issue:** User ko WhatsApp me sirf text gaya, badge image nahi dikhi — kyunki pehle direct `wa.me` text path ko priority di gayi thi aur native image share fallback ban gaya tha.
  - **Fix:** Native Web Share API (`navigator.share({ files: [file] })`) ko **primary** banaya — badge PNG WhatsApp me image ke saath attach ho kar jati hai. Share text me Inward No, Firm aur Customer ka naam hota hai.
  - Fallback (sirf tab jab browser image share support na kare): image clipboard + download + direct `wa.me` text, with clear alert.
  - Cache-busted `style.css?v=52` / `app.js?v=52`.
  - Updated DB `system_info.version` to `v0.25.6`.
  - Bumped version to `v0.25.6`.

### [2026-11-26 11:37:50 IST] - v0.25.5
- **Session:** Badge QR Position + Direct WhatsApp Chat Share.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne do changes maange: (1) QR badge ke **header top-right** mein ho, (2) image sharing bhi waise hi ho jaise text — **direct customer ke WhatsApp chat** me, search na karna pade.
  - QR drawing ko bottom se hata kar header (x=522, y=56, 150px) me shift kiya; caption "SCAN ME"; badge canvas chhota karke 720x1010 kiya.
  - Share flow ab `navigator.share` (system sheet) use nahi karta — iske bajaye:
    - Badge PNG ko clipboard me copy karta hai (`ClipboardItem`, jahan support ho),
    - Backup ke liye image download karta hai,
    - `https://wa.me/<customer mobile>?text=...` par direct kholta hai — customer ka chat seedha open, search nahi.
  - Alert: "Badge image copy ho gayi — WhatsApp me long-press karke paste karein."
  - Cache-busted `style.css?v=51` / `app.js?v=51`.
  - Updated DB `system_info.version` to `v0.25.5`.
  - Bumped version to `v0.25.5`.

### [2026-11-26 11:27:15 IST] - v0.25.4
- **Session:** Inward Badge — Per-Record QR Code.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: har inward record ka usi record ke according QR generate ho aur woh QR badge mein bhi aaye jo share kar rahe hain.
  - Vendored offline QR library `client/qrcode.js` (qrcode-generator v2.0.4) — CDN par depend nahi; `<script src="qrcode.js?v=1">` app.js se pehle load.
  - Badge canvas ab 720x1240; QR block white box me draw hota hai with quiet zone, caption "Scan QR for inward details".
  - QR data (per record): brand, firm name, Inward No, Date & Time, Customer + mobile, Code, Token, Bales + Bale Numbers, Total Takha.
  - QR generate fail hone par badge bina QR ke ban jata hai (try/catch), share block nahi hota.
  - Cache-busted `style.css?v=50` / `app.js?v=50`; navi library `qrcode.js?v=1`.
  - Updated DB `system_info.version` to `v0.25.4`.
  - Bumped version to `v0.25.4`.

### [2026-11-26 11:19:25 IST] - v0.25.3
- **Session:** Inward Share — Image Badge (Non-Editable).
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: WhatsApp par text nahi, **non-editable image format** (badge) chahiye.
  - Canvas-based `buildInwardBadgeCanvas(e)` banaya — 720x980 PNG badge: Packing Orbit brand + firm name + Inward No, Date & Time, Customer, Mobile, Code, Token, Quality, Bales, Bale Numbers, Total Takha highlight + "Original Brand - License Protected" footer.
  - Share handler ab PNG blob banata hai aur `navigator.share({ files: [file] })` se WhatsApp share sheet me image bhejta hai (mobile Chrome par supported).
  - Fallback: image download + WhatsApp khol kar short text (purana behavior backup ke liye).
  - Buttons: "Share Badge" (list) aur "Share Image Badge" (new inward result).
  - Cache-busted `style.css?v=49` / `app.js?v=49`.
  - Updated DB `system_info.version` to `v0.25.3`.
  - Bumped version to `v0.25.3`.

### [2026-11-26 11:16:17 IST] - v0.25.2
- **Session:** WhatsApp Share — Firm Name Added.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: WhatsApp message me sirf brand "Packing Orbit" dikhta hai, packing firm ka naam nahi aata.
  - Share message me ab `Firm: <currentUser.firmName>` line add ki gayi (session se restore bhi hoti hai). Brand name "Packing Orbit" permanently bana rahe.
  - Cache-busted `style.css?v=48` / `app.js?v=48`.
  - Updated DB `system_info.version` to `v0.25.2`.
  - Bumped version to `v0.25.2`.

### [2026-11-26 11:11:18 IST] - v0.25.1
- **Session:** Inward — WhatsApp Share (Old + New Records).
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: inward record (purana bhi aur naya bhi) admin apne mobile se customer ko WhatsApp par share karega.
  - **Frontend:** Saved Inward Entries table me **Share** button (har purane record ke liye) + naye inward save hone par result box me **Share on WhatsApp** button.
  - Share handler `shareInwardOnWhatsApp(id)` — entry se message banata hai (Inward No, Date & Time, Customer, Code, Token, Quality, Bales, Bale Numbers, Total Takha) aur `https://wa.me/<customer mobile>?text=...` kholta hai — message admin ke WhatsApp se bheja jata hai.
  - Customer mobile se country code handle: 10-digit → `91` prepend; already `91...` → as-is.
  - Naye record ke liye temporary cache entry bhi banayi taake share turant kaam kare (list refresh se pehle bhi).
  - Cache-busted `style.css?v=47` / `app.js?v=47`.
  - Updated DB `system_info.version` to `v0.25.1`.
  - Bumped version to `v0.25.1`.

### [2026-11-26 11:04:04 IST] - v0.25.0
- **Session:** Firm Registered Customer — Edit / Alter (Admin).
- **Agent:** OpenCode AI Assistant
- **Action:**
  - **Check:** pehle verify kiya — customer add (`/api/admin/customers/register`) aur list tha, par **edit/alter nahi tha**.
  - **Backend:** nayi admin-only API `POST /api/admin/customers/update` — customer firm-scoped; mobile (10-digit), party name, optional PIN (4-6 digit, blank = unchanged); duplicate mobile check; updates `users.identifier/full_name/party_name/password_hash`.
  - **Frontend:** Firm Customers table me **Edit** button + naya `#editCustomerModal` (Mobile / Party Name / PIN with blank=unchanged); save par list refresh; PIN admin view me dikhta rahe.
  - **Verified:** party name update → 200; same PIN se customer login → 200 (PIN unchanged); duplicate/role guards; test change wapas original restore kiya.
  - Cache-busted `style.css?v=46` / `app.js?v=46`.
  - Updated DB `system_info.version` to `v0.25.0`.
  - Bumped version to `v0.25.0`.

### [2026-11-26 10:52:29 IST] - v0.24.3
- **Session:** Inward No. — Serial Instead Of Random.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: `IN-DATE-XXXX` me jo trailing random numbers hain woh **serial** mein hone chahiye.
  - `generateInwardNo()` ab `IN-DDMMYYYY-0001`, `0002`, ... generate karta hai — **per-date serial**, 4-digit zero-padded. Har naye din serial `0001` se shuru.
  - Purane random-suffix inward numbers (jaise `...24EB`) ignore kiye jate hain (sirf pure numeric suffix count hote hain).
  - **Verified:** do lagataar inward → `IN-26112026-0001`, `IN-26112026-0002` ✅; test entries cleanup.
  - Cache-busted `style.css?v=45` / `app.js?v=45`.
  - Updated DB `system_info.version` to `v0.24.3`.
  - Bumped version to `v0.24.3`.

### [2026-11-26 10:47:45 IST] - v0.24.2
- **Session:** Inward No. & Date-Time Format.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: Inward number me date **DDMMYYYY** aur date/time me date **DDMMYYYY** + time **12-hour AM/PM** format chahiye.
  - `generateInwardNo()` ab `IN-DDMMYYYY-XXXX` generate karta hai (pehle `IN-YYYYMMDD-XXXX` tha).
  - Naya `getISTInwardDateTime()` — `DDMMYYYY hh:mm:ss AM/PM` (IST), sirf inward entries ke liye; dusre timestamps (login logs) unchanged.
  - Form label update: "Date &amp; Time (DDMMYYYY, AM/PM)"; saved list me bhi yahi format dikhta hai.
  - **Verified:** `IN-26112026-EBE2`, `26112026 10:48:35 AM` ✅; test entry cleanup.
  - Cache-busted `style.css?v=44` / `app.js?v=44`.
  - Updated DB `system_info.version` to `v0.24.2`.
  - Bumped version to `v0.24.2`.

### [2026-11-26 10:42:56 IST] - v0.24.1
- **Session:** Total Takha — Read-Only Incremental Text Box.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: "Takha per bale" dikhane ki zarurat nahi; **Total Takha** inward form me **non-editable text box** me ho, aur bale number enter karte hi increasing mode me badhe (1st bale = 13/10, 2nd = 26/20...).
  - Form se "Takha per bale" line hata di; ab sirf **Total Takha** readonly text box (`#inwardTotalTakhaInput`) dikhta hai.
  - Har bale row add/remove aur quality select par `total = takha_per_bale × bale count` turant update hota hai (cumulative).
  - Saved Inward Entries table se bhi **Takha/Bale** column hata diya; **Total Takha** column bana rahe.
  - Cache-busted `style.css?v=43` / `app.js?v=43`.
  - Updated DB `system_info.version` to `v0.24.1`.
  - Bumped version to `v0.24.1`.

### [2026-11-26 10:35:18 IST] - v0.24.0
- **Session:** Inward — Total Takha From Ledger + Token Column.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: Ledger Create me quality-wise har bale ke takha record hain — bales × takha = **Total Takha** aana chahiye; table me **Token** column nahi hai; har inward no ka total takha bhi dikhe.
  - **Database:** `inward_entries` me `takha_per_bale` aur `total_takha` columns (migration).
  - **Backend:** `/api/inward/options` ab `takha_bales` bhi return karta hai; `POST /api/inward/add` ledger entry (firm/customer/code/token/type/quality) se `takha_bales` dhund kar `total_takha = takha_per_bale × bale count` compute aur save karta hai.
  - **Frontend:** Form me live summary box — *Takha per bale: 13 | Total Takha: 4 × 13 = 52* (bale count badalne par update). Saved Inward Entries table me **Token**, **Takha/Bale**, **Total Takha** columns add (ab 9 columns).
  - **Verified:** RS-SSG / Noori / PC / 62 x 42 → takha_per_bale 13, 4 bales → total 52 ✅; list me dono values dikhi; test entry cleanup (purani user entry safe).
  - Cache-busted `style.css?v=42` / `app.js?v=42`.
  - Updated DB `system_info.version` to `v0.24.0`.
  - Bumped version to `v0.24.0`.

### [2026-11-26 10:26:13 IST] - v0.23.4
- **Session:** Bale Inputs — Smaller Fixed Size.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: bale number 1 se 5 digit ka hota hai, isliye input box abhi bhi bada hai — chhota karein.
  - `#inwardBaleRows` ko flex-wrap banaya; har bale input ab fixed **68px** chauda, center-aligned, compact padding/font.
  - Isse ek line mein bahut saare (8-10) bale boxes aa jate hain — 30 bales bhi 3-4 lines mein.
  - Remove button bhi chhota; input `maxlength` 30 se **12** kiya (client + server dono jagah).
  - Cache-busted `style.css?v=41` / `app.js?v=41`.
  - Updated DB `system_info.version` to `v0.23.4`.
  - Bumped version to `v0.23.4`.

### [2026-11-26 10:23:00 IST] - v0.23.3
- **Session:** Bale Input Grid — Compact Form.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: ek bale number ke liye input box bada hai — ise 4-5 part me divide karein taake form lamba na ho.
  - `#inwardBaleRows` ko CSS grid banaya: desktop par **5 bale inputs per row**, tablet par 3, mobile par 2.
  - Bale inputs compact kiye (padding/font chhota), remove button bhi chhota; placeholder chhota karke `Bale 1`, `Bale 2`... rakha.
  - Enter / comma fast-mode aur max 30 cap waise hi kaam karte hain.
  - Cache-busted `style.css?v=40` / `app.js?v=40`.
  - Updated DB `system_info.version` to `v0.23.3`.
  - Bumped version to `v0.23.3`.

### [2026-11-26 10:19:23 IST] - v0.23.2
- **Session:** Bale Input — Mobile Numeric Keyboard.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: mobile par bale number ka keyboard number format me aana chahiye.
  - Bale inputs (initial row, dynamically added rows, post-save reset row) me `inputmode="numeric"` lagaya — mobile par numeric keypad khulega.
  - `type="text"` rakha gaya aur `pattern` nahi lagaya, taake alphanumeric bale numbers (jaise `RS-SSG-1`) bhi enter kiye ja saken.
  - Cache-busted `style.css?v=39` / `app.js?v=39`.
  - Updated DB `system_info.version` to `v0.23.2`.
  - Bumped version to `v0.23.2`.

### [2026-11-26 10:16:17 IST] - v0.23.1
- **Session:** Inward Bale Entry — Fast Mode.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - **Issue:** Har bale number ke baad "+ Add Bale" button dabana pad raha tha — slow entry.
  - **Fix (Fast Mode):**
    - Bale input me **Enter** dabate hi nayi bale row add ho jati hai aur focus usi par chala jata hai.
    - Ek input me **comma-separated** bale numbers likhne (`1,2,3,4`) par turant alag-alag rows ban jati hain.
    - Submit par bhi comma-separated values split karke alag bales me save hote hain.
  - Extracted reusable `addBaleRow(value)` helper; max 30 cap aur count badge untouched.
  - Cache-busted `style.css?v=38` / `app.js?v=38`.
  - Updated DB `system_info.version` to `v0.23.1`.
  - Bumped version to `v0.23.1`.

### [2026-11-26 10:11:45 IST] - v0.23.0
- **Session:** Inward Bale Numbers — Multi-Entry, Inward No. & Date/Time.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - **Issue:** Single text box multiple bale numbers (e.g. Rashid Seth / RS-SSG ne 1,2,3,4 bale bheje) ke liye mushkil tha aur DB me store/retrieve karna kathin tha.
  - **Resolution:** Dynamic **bale rows** UI — har bale alag input (number ya alphanumeric, jaise `1` ya `RS-SSG-1`), **+ Add Bale** button, remove button, min 1 / max 30, count badge `N / 30`.
  - **Database:** new `inward_bales` table (inward_id FK, firm_id, bale_number) — har bale alag row; easy retrieve. `inward_entries` me `inward_no` + `inward_at` columns added (migration).
  - **Inward No.:** server-generated unique `IN-YYYYMMDD-XXXX`; **Date & Time (IST)** auto-save. Form par read-only result box me dikhayi jaati hain.
  - **Backend:** `POST /api/inward/add` ab `baleNumbers` array leta hai (1..30, unique, max 30 chars) + inward_no/inward_at generate karta hai; `GET /api/inward/list` entries ke saath bale array return karta hai.
  - **Frontend:** Inward page par **Saved Inward Entries** table (Inward No., Date & Time, Customer, Code, Bales count, Bale Numbers).
  - **Verified:** 4 bales (1,2,3,4) → 200 with `IN-20261126-D266`; list me saare 4 bales ✅; 31 bales → 400; duplicate → 400; test data cleanup.
  - Cache-busted `style.css?v=37` / `app.js?v=37`.
  - Updated DB `system_info.version` to `v0.23.0`.
  - Bumped version to `v0.23.0`.

### [2026-11-26 09:51:26 IST] - v0.22.1
- **Session:** Inward Dropdowns — Overlap / Selection Fix.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - **Issue:** Inward form ke searchable dropdowns aapas mein overlap kar rahe the aur options select nahi ho rahe the.
  - **Root cause:** `.custom-select` sabka `z-index: 100` tha — khula hua dropdown apne agle sibling fields ke neeche paint hota tha, isliye click us option par nahi ja raha tha.
  - Fix: jis dropdown ka trigger open ho, uske wrapper ka `z-index = 1000` (close par reset); open options panel ko bhi `z-index: 1000`.
  - Option click par `e.stopPropagation()` taake dropdownTurbo close/other handlers select ko interrupt na karein.
  - `.ledger-form .custom-select-options` max-height 180px (compact, kam overlap); disabled option par `pointer-events: none`.
  - Cache-busted `style.css?v=36` / `app.js?v=36`.
  - Updated DB `system_info.version` to `v0.22.1`.
  - Bumped version to `v0.22.1`.

### [2026-11-26 09:44:43 IST] - v0.22.0
- **Session:** Inward Entry Module — Searchable Dropdowns + Bale Numbers.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - **Fields (all required):** 1) Register Customer Name — searchable dropdown from firm's registered customers; 2) Customer Code — searchable dropdown from Ledger Create data; 3) Token; 4) Type; 5) Quality — all searchable dropdowns, dependent on previous selection; 6) **Bale Numbers** (new) — 1 bale = 1 inward, max **30** at a time.
  - **Database:** new `inward_entries` table (firm_id, customer_id, customer_code, token, type, quality, bale_numbers CHECK 1..30, created_by, created_at).
  - **Backend (Admin + Employee):**
    - `GET /api/inward/customers?firmId=` — registered customers (mobile + party name only, **no PIN**).
    - `GET /api/inward/options?firmId=&customerId=` — codes/tokens/types/qualities derived from `ledger_entries` (Ledger Create database) + raw rows for dependent filtering.
    - `POST /api/inward/add` — validates all fields + bale range 1..30 + firm/customer binding.
  - **Frontend:** Inward placeholder replaced by real form; generic `makeInwardDropdown()` searchable dropdown controller; dependent filtering code → token → type → quality.
  - **Verified:** admin options from ledger data ✅; add 5 bales → 200; 31 bales → 400; employee login can add inward ✅; no auth → 403; test entries cleaned.
  - **Fix:** repaired `db.js` SQL (transports table was left unterminated when inward_entries was inserted).
  - Cache-busted `style.css?v=35` / `app.js?v=35`.
  - Updated DB `system_info.version` to `v0.22.0`.
  - Bumped version to `v0.22.0`.

### [2026-11-26 09:06:26 IST] - v0.21.0
- **Session:** Transportation Detail — Add Transport (Outward).
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User requested: Admin Control Panel mein Outward requirements ke liye **Transportation Detail** aur **Transport Add** option.
  - **Database:** new `transports` table (firm_id, name, mobile, vehicle_no, gstin, address, is_active, created_by, created_at) with firm-scoped FK.
  - **Backend (admin-only):**
    - `GET /api/admin/transports?firmId=` — firm ke transports list.
    - `POST /api/admin/transports/add` — add transport; validates transport name + 10-digit mobile, firm active; firm-scoped.
  - **Frontend:** Admin Control Panel mein naya collapsible card **Transportation Details (Outward)** with **+ Add Transport** button, add modal (name, mobile, vehicle no, GSTIN, address), aur list table (Transport Name, Mobile, Vehicle No., GSTIN, Address). Panel khulte hi list refresh.
  - **Verified:** add → 200 with saved transport; list → 200; no auth → 403; test transport cleaned.
  - Cache-busted `style.css?v=34` / `app.js?v=34`.
  - Updated DB `system_info.version` to `v0.21.0`.
  - Bumped version to `v0.21.0`.

### [2026-11-26 08:58:39 IST] - v0.20.1
- **Session:** Inward / Outward Access — Admin + Employee.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: Inward aur Outward ka access **Admins aur Employees (Labour)** dono ko hona chahiye.
  - `syncOpsNavItems()` ab dono roles (`admin`, `employee`) ke liye nav items dikhata hai; customer/logout par hide.
  - `switchTab()` guard update: Inward/Outward sirf admin/employee ke liye; Ledger apne aap admin-only rahega.
  - Cache-busted `style.css?v=33` / `app.js?v=33`.
  - Updated DB `system_info.version` to `v0.20.1`.
  - Bumped version to `v0.20.1`.

### [2026-11-26 08:55:43 IST] - v0.20.0
- **Session:** Inward / Outward Placeholder Menus Added.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User requested: Dashboard sidebar mein **Ledger ke baad aur Pricing se pehle** do placeholder menus — **Inward** aur **Outward**.
  - Added `#inwardPage` aur `#outwardPage` Coming Soon placeholder pages (Back to Home), with inward/outward icons.
  - Added `syncOpsNavItems()` — admin-only dynamic nav entries, inserted after Ledger and before Pricing; removed on logout/non-admin login.
  - Sidebar order (admin): Dashboard → Ledger (sub-menus) → Inward → Outward → Pricing → Admin Control Panel.
  - `switchTab()` pageMap/hide lists + admin guard extended to Inward/Outward; renderAppUI reset list updated.
  - Cache-busted `style.css?v=32` / `app.js?v=32`.
  - Updated DB `system_info.version` to `v0.20.0`.
  - Bumped version to `v0.20.0`.

### [2026-11-26 08:33:35 IST] - v0.19.0
- **Session:** Ledger Edit/Delete — Child Record Checks.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - **Issue:** User ne kaha: Edit/Alter ke baad us ledger ke under maujood records usi updated ledger ke under rahein; aur Delete karne se pehle database search ho — agar ledger ke andar records hain to delete block ho.
  - **Database:** new `ledger_records` table (firm_id, ledger_id FK → ledger_entries, note, created_at).
  - **Backend (admin-only):**
    - `GET /api/admin/ledger` ab har entry ke saath `record_count` return karta hai.
    - `POST /api/admin/ledger/update`: pehle ledger ke records count karta hai; edit ke baad sab records usi updated ledger (firm) se linked rehte hain; response message mein record count batata hai.
    - `POST /api/admin/ledger/delete`: pehle `ledger_records` search — agar records hain to **409** with message *"Yeh ledger delete nahi ho sakta — iske andar X record(s) maujood hain."*; nahi hone par hi delete.
    - `POST /api/admin/ledger/records` (add), `GET /api/admin/ledger/records` (list), `POST /api/admin/ledger/records/delete` (remove) — records manage karne ke liye.
  - **Frontend:** Edit/Delete tables mein **Records** count column; Edit page par **+ Record** aur **Records (N)** buttons (add/list/delete); Delete button tabhi dikhta hai jab records = 0; client-side pre-check bhi.
  - **Verified:** record add → edit message "1 records... isi updated ledger ke under" → delete with records **409 blocked** → record delete → ledger delete **200**.
  - Cache-busted `style.css?v=31` / `app.js?v=31`.
  - Updated DB `system_info.version` to `v0.19.0`.
  - Bumped version to `v0.19.0`.

### [2026-11-26 08:22:13 IST] - v0.18.0
- **Session:** Ledger Edit / Alter + Delete Activated.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - **Backend (all admin-only, firm-scoped):**
    - `GET /api/admin/ledger?firmId=` — list ledger entries of that firm.
    - `POST /api/admin/ledger/update` — edit/alter a ledger entry (customer + code + token + type + quality + takha/bales), validates type whitelist, firm and customer binding.
    - `POST /api/admin/ledger/delete` — delete a ledger entry (firm check).
  - **Frontend:**
    - **Ledger > Edit / Alter** page now lists all Create entries with an **Edit** button per row; clicking opens a pre-filled form (searchable customer dropdown + all fields) → Save Changes updates DB.
    - **Ledger > Delete** page lists all entries with a **Delete** button + confirm dialog.
    - Lists auto-load when the respective page opens; edit form resets on page switch.
  - CSS: `.ledger-list-card` (max-width 900px), `.ledger-list`.
  - **Verified:** create → list → update (200) → delete (200) → list confirms removal; other firm entries untouched.
  - Cache-busted `style.css?v=30` / `app.js?v=30`.
  - Updated DB `system_info.version` to `v0.18.0`.
  - Bumped version to `v0.18.0`.

### [2026-11-26 08:08:47 IST] - v0.17.0
- **Session:** Ledger > Create — Real Form With Required Fields.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - **Database:** new `ledger_entries` table (firm_id, customer_id, mobile, party_name, customer_code, token, type [Cotton/Roti/PC], quality, takha_bales, created_by, created_at) with firm/customer FKs.
  - **Backend:** `POST /api/admin/ledger` — admin-only, validates all required fields, type whitelist, firm active, customer belongs to that firm and is active; stores mobile/party_name from the customer record (not trusted from client). Invalid type → 400, no auth → 403.
  - **Frontend:** `#ledgerCreatePage` placeholder replaced by a real form:
    1. **Customer** — searchable drop-down combining **Mobile Number — Party/Weaver Name**, loaded from that firm's registered customers, searchable by mobile or party name, sized to fit the card.
    2. **Customer Code** (required)
    3. **Token** (required)
    4. **Type** (required drop-down: Cotton / Roti / PC)
    5. **Quality** (required)
    6. **No. of Takha / Bales** (required number, min 1)
  - JS: `initLedgerCreateForm()`, `loadLedgerCustomers()`, `renderLedgerCustomerOptions()`; dropdown click-outside / Escape handling; form submit → `/api/admin/ledger`; customer list refreshed when the Create page opens.
  - CSS: `.ledger-create-card` (max-width 520px), `.ledger-form`, `.ledger-customer-options`, `.ledger-customer-search`, `.select-option.disabled`.
  - **Verified:** valid create → 200 with stored entry (mobile/party auto from customer); invalid type → 400; no auth → 403; test entry cleaned.
  - Cache-busted `style.css?v=29` / `app.js?v=29`.
  - Updated DB `system_info.version` to `v0.17.0`.
  - Bumped version to `v0.17.0`.

### [2026-11-26 07:53:17 IST] - v0.16.4
- **Session:** Ledger Sub-Menu Placeholders Added.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne Ledger menu ke 3 sub-menu placeholders maange: **Create**, **Edit / Alter**, **Delete**.
  - Ledger nav item ab expandable hai (default expanded) — nested `.nav-sublist` mein teeno sub-items **Soon** badge ke saath.
  - Teeno alag placeholder pages: `#ledgerCreatePage`, `#ledgerEditPage`, `#ledgerDeletePage` — har ek par "Coming Soon" + **← Back to Ledger** button.
  - `switchTab()` pageMap/hide lists update; admin guard ab `tab.startsWith('ledger')` par apply hota hai (sab Ledger pages + sub-menus sirf admins ke liye).
  - CSS: `.nav-sublist`, `.nav-subitem`, `.ledger-chevron` (rotate on expand).
  - Cache-busted `style.css?v=28` / `app.js?v=28`.
  - Updated DB `system_info.version` to `v0.16.4`.
  - Bumped version to `v0.16.4`.

### [2026-11-26 07:48:00 IST] - v0.16.3
- **Session:** Ledger — Admin-Only Access.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne kaha: Ledger aur uske **sub-menus** ka access sirf aur sirf admins ke paas rahega.
  - Ledger nav item ko `renderNavMenus()` se hata kar **dynamic `syncLedgerNavItem()`** banaya — sirf admin role par hi item add hota hai, warna remove.
  - Order maintain: **Dashboard → Ledger → Pricing → Admin Control Panel** (`insertBefore(pricingLi)`).
  - `switchTab('ledger')` par bhi guard: non-admin direct call/hash se bhi Ledger page nahi khul sakta (home par redirect).
  - RenderAppUI (login/logout/auth change) par bhi sync call kiya gaya.
  - Future Ledger sub-menus bhi isi admin-only policy ke under rahenge.
  - Cache-busted `style.css?v=27` / `app.js?v=27`.
  - Updated DB `system_info.version` to `v0.16.3`.
  - Bumped version to `v0.16.3`.

### [2026-11-26 07:44:56 IST] - v0.16.2
- **Session:** Ledger Placeholder Menu Added.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User requested: Admin sidebar mein **Dashboard** aur **Pricing** ke beech ek placeholder **Ledger** menu banayein.
  - Added `ledger` nav item in `renderNavMenus()` — inserted after Dashboard, before Pricing — with a small **Soon** badge.
  - Added `#ledgerPage` placeholder section ("Ledger — Coming Soon") with Back to Home button, same pattern as Download/Help pages.
  - Added `ledger` to `switchTab()` pageMap, hide lists, and `renderAppUI` reset list.
  - Added `.nav-soon` badge CSS.
  - Cache-busted `style.css?v=26` / `app.js?v=26`.
  - Updated DB `system_info.version` to `v0.16.2`.
  - Bumped version to `v0.16.2`.

### [2026-11-25 22:07:36 IST] - v0.16.1
- **Session:** Customer Login Testing Guide Documentation.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne customer login test karne ka tarika pucha; poora step-by-step process samjhaya gaya.
  - Testing guide ko **Section 12** mein record kiya: admin se customer register, PIN note karna, logout (session restore ki wajah se zaroori), customer login (firm select + mobile + PIN), expected result, negative tests.
  - Koi code change nahi kiya gaya — sirf documentation.
  - Updated DB `system_info.version` to `v0.16.1`.
  - Bumped version to `v0.16.1`.

### [2026-11-25 21:55:48 IST] - v0.16.0
- **Session:** Step 1 — Firm Customer Registration Redesign (Implemented).
- **Agent:** OpenCode AI Assistant
- **Action:**
  - **Database:** `users.firm_id` column re-added via lightweight migration (customer bound to licensed firm).
  - **Backend:**
    - `POST /api/admin/customers/register` — **admin-only**; takes mobile + optional party name + firmId, generates a **6-digit PIN via `crypto.randomInt`**, stores it in `users.password_hash`, returns PIN to admin. Duplicate mobile → 400.
    - `GET /api/admin/customers?firmId=` — **admin-only**; customer list with firm name and **PIN visible to admin**.
    - Login hardening: a `customer` user can log in **only with its own firm** (cross-firm login → 403).
  - **Frontend (Admin Control Panel):**
    - **+ Register Customer** button in Firm & License Management card.
    - Modal with mobile, optional party name, licensed firm (read-only); PIN auto-generated by server.
    - Customer list table with Login ID, Party, Firm, **PIN (Admin View)**, Status; loads when panel opens or after registration.
  - **Verified:** admin login 200; register customer 200 with generated PIN; admin list shows PIN; customer login with generated PIN 200; cross-firm customer login 403; duplicate mobile → 400; test data cleaned.
  - Cache-busted `style.css?v=25` / `app.js?v=25`.
  - Updated DB `system_info.version` to `v0.16.0`.
  - Bumped version to `v0.16.0`.

### [2026-11-25 21:37:47 IST] - v0.15.3
- **Session:** Customer PIN Policy — Auto-Generated & Admin-Visible.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne final PIN policy decide kiya: PIN system auto-generate karega, DB mein save rahega, admin usko dekh kar customer ko de sakta hai.
  - Koi forgot-password / reset-password logic ya customer-facing reset portal **nahi** banayenge.
  - Decision Section **11.8** mein record kiya.
  - Updated DB `system_info.version` to `v0.15.3`.
  - Bumped version to `v0.15.3`.

### [2026-11-25 21:23:41 IST] - v0.15.2
- **Session:** Customer Registration Authority — Banking-Style Decision.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne suggestion diya: customer khud kabhi login create nahi karta — banking system ki tarah **sirf license holder firm ka Admin** customer ko register karega.
  - Koi document request/collect nahi hoga; **sirf mobile number** kaafi hai.
  - **Mobile number = customer login ID**; PIN/password admin set karega ya system generate karega.
  - Self-registration / public customer signup **kabhi nahi** hoga.
  - Decision Section **11.7** mein record kiya; pending decisions list update.
  - Updated DB `system_info.version` to `v0.15.2`.
  - Bumped version to `v0.15.2`.

### [2026-11-25 21:17:03 IST] - v0.15.1
- **Session:** Architecture Discussion Logged — Multi-Firm Tenancy / Cloud / APK.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - User ne poore discussion ko continuity markdown mein record karne ka instruction diya.
  - Record kiye gaye core decisions:
    1. **Customer = licensed packing firm ka customer** — Packing Orbit license holder firm se juda hota hai, kisi doosri firm ka nahi.
    2. Har licensed firm ek **tenant** hai; uska customer data doosri firm ko nahi dikta (firm-scoped data isolation).
    3. Firm ka customer apne mobile par app tab chalayega jab server cloud/VPS par hosted ho (abhi server user ke phone par hai — customer se reachable nahi).
    4. User ne **Option 3 (Android APK — direct link)** pasand kiya.
    5. APK ke liye cloud/VPS paid provider baad mein lenge; tabhi APK hosted URL ka wrapper banega.
    6. Poori baki development abhi se **cloud + APK ready** soch kar karni hai.
  - Development order (agreed): Customer Registration redesign → Customer screen → cloud-deploy readiness → WebView/PWA tweaks → APK wrapper + GitHub Actions → Phase 5 workflow.
  - Added new **Section 11** with the full architecture discussion and decision log.
  - Updated DB `system_info.version` to `v0.15.1`.
  - Bumped version to `v0.15.1`.

### [2026-11-25 20:59:22 IST] - v0.15.0
- **Session:** Firm Customer Registration — Full Removal (Pending Redesign).
- **Agent:** OpenCode AI Assistant
- **Action:**
  - **User decision:** Firm Customer Registration ko backend, database aur frontend se poora remove karna hai; baad mein discuss karke dobara develop karenge.
  - **Database:** `users.firm_id` column DROP kiya; db.js se migration line remove ki.
  - **Backend:** `/api/customers/register` aur `/api/admin/customers` endpoints remove kiye; `getAuthUser()` se `u.firm_id` wapas hataya. (Pre-existing `/api/admin/clear-test-customers` aur customer role yun hi rakhe gaye.)
  - **Frontend:** Login form se tabs + customer registration panel, Firm card se **+ Register Customer** button aur customer list, `registerCustomerModal`, unke JS handlers (`initLoginTabs`, customer registration) aur CSS (`.login-tabs`, `.login-tab`) sab remove kiye.
  - Cache-busted `style.css?v=24` / `app.js?v=24`.
  - Updated DB `system_info.version` to `v0.15.0`.
  - Bumped version to `v0.15.0`.

### [2026-11-25 16:54:42 IST] - v0.14.1
- **Session:** Login Form Fix — Customer Panel Outside Form.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - **Issue:** Admins/employees login blocked after the customer registration tab was added.
  - **Root cause:** Hidden `required` inputs of `#customerRegistrationPanel` lived **inside** `#mainLoginForm` and could block native form validation/submission.
  - Moved `#customerRegistrationPanel` **outside** the `<form>` (sibling) with `type="button"` register action; removed `required` attrs.
  - Added explicit JS validation (10-digit mobile, party name, PIN) in `doRegisterCustomerFromLogin()`.
  - Verified backend login API for admin + employee (HTTP 200) with firm context.
  - Cache-busted `style.css?v=23` / `app.js?v=23`.
  - Updated DB `system_info.version` to `v0.14.1`.
  - Bumped version to `v0.14.1`.

### [2026-11-25 16:42:27 IST] - v0.14.0
- **Session:** Customer Registration — Remove Admin-Only Gate.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - **Issue:** "Only Admins can register customers" error aata tha jabki license firm / complete app customer ke apne mobile device par chalne par registration allowed hona chahiye.
  - `/api/customers/register` se admin-only (401/403) check **remove** kar diya — ab app ka user/license holder customer register kar sakta hai.
  - Firm binding (`firmId`) optional rakha gaya; customer us firm se link hota hai.
  - Duplicate mobile handling (UNIQUE) restore kiya.
  - Verified: POST bina auth ke register success (HTTP 200), test customer DB se hata diya gaya.
  - Updated DB `system_info.version` to `v0.14.0`.
  - Bumped version to `v0.14.0`.

### [2026-11-25 16:19:52 IST] - v0.13.0
- **Session:** Firm Customer Registration Tab — Login Form.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - **User Suggestion:** Customer Registration ko application ka **login form mein ek Tab** — **"Firm Customer Registration"** — mein develop karna hai.
  - Added **Login / Firm Customer Registration** tabs inside `#mainLoginForm` (`#loginTabs`, `#loginTabContent`, `#customerRegistrationPanel`).
  - Tab switch: Login tab → login content; Firm Customer Registration tab → customer registration panel (Licensed Firm text + Mobile + Party + PIN + Register button).
  - Register button (`#cRegisterCustomerBtn`) calls existing admin-only `/api/customers/register` with firm binding.
  - Cache-busted `style.css?v=22` / `app.js?v=22`.
  - Updated DB `system_info.version` to `v0.13.0`.
  - Bumped version to `v0.13.0`.

### [2026-11-25 15:32:31 IST] - v0.12.0
- **Session:** Customer Registration — Admin / License Holder.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - **Issue:** User asked to develop Customer Registration when admin holds a lifetime paid license — admin (license holder) should register customers for their firm (own customers or another app's license holder's customers).
  - **Fix:** Added `firm_id` column to `users` table via lightweight migration (customers linked to licensed firms).
  - `/api/customers/register` now **admin-only** and accepts optional `firmId` (customer bound to licensed firm).
  - Added new admin-only endpoint `GET /api/admin/customers` (customer list with firm info).
  - Admin UI: **+ Register Customer** button in Firm & License Management card + `registerCustomerModal` (Mobile, Party Name, PIN) + registered customers list in Firm card.
  - Cache-busted `style.css?v=21` / `app.js?v=21`.
  - Updated DB `system_info.version` to `v0.12.0`.
  - Bumped version to `v0.12.0`.

### [2026-11-24 23:16:40 IST] - v0.11.0
- **Session:** Session Restore On Refresh — No Auto Logout.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - **Issue:** User login ke baad refresh ya scroll karne par application logout ho jati thi.
  - **Root cause:** App start par (`initMandatoryAuthGate`) seedha `sessionStorage.removeItem` + login gate dikha deta tha — refresh par bhi session clear ho jati.
  - Added silent session restore: on startup, `sessionStorage` se saved token uthao, `/api/auth/me` se validate karo, aur agar authenticated ho to `renderAppUI(user)` se restore karo (firm info bhi include).
  - Server `/api/auth/me` ab firmName/licenseType bhi return karta hai.
  - Cache-busted `style.css?v=20` / `app.js?v=20`.
  - Updated DB `system_info.version` to `v0.11.0`.
  - Bumped version to `v0.11.0`.

### [2026-11-24 23:10:15 IST] - v0.10.0
- **Session:** Firm Owner (Main Admin) Banner Removal + Logout Relocation.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - **Issue:** User asked to remove the "Firm Owner (Main Admin)" card from the page.
  - Removed the entire `#userActiveBanner` block (user banner with role, name, party, IST timestamp) from the protected dashboard.
  - Moved Logout into the logged-in header profile pill (`#userProfileHeaderPill` now contains the Logout button).
  - Switched logout handling to event delegation on `#authHeaderContainer` so the re-rendered button keeps working.
  - Removed now-unused banner references in `renderAppUI` (userBannerName/UserBannerSub/loginTimestampText/roleBadge).
  - Cache-busted `style.css?v=19` / `app.js?v=19`.
  - Updated DB `system_info.version` to `v0.10.0`.
  - Bumped version to `v0.10.0`.

### [2026-11-24 23:03:35 IST] - v0.9.0
- **Session:** Running Firm Text Trim + Licensing Font Size + Admin Panel Cleanup.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - **Issue:** Admin cards visible in header/dashboard area; "Running Firm" label text before firm name; licensing text size not smaller than firm name.
  - **Fix:** Removed the "Running Firm:" label from the `#firmRunStatus` heading — now the green blinking dot + exact firm name + license-type badge.
  - Added `.license-summary` (0.7rem) and reduced `.firm-key-code` (0.66rem) for licensing/firm-key text, making licensing slightly smaller than the firm name.
  - Admin cards now render **only** inside the Admin Control Panel (opened via sidebar); dashboard entry card removed earlier.
  - Cache-busted `style.css?v=18` / `app.js?v=18`.
  - Updated DB `system_info.version` to `v0.9.0`.
  - Bumped version to `v0.9.0`.

### [2026-11-24 22:56:34 IST] - v0.8.0
- **Session:** Admin Control Panel — Moved To Left Sidebar.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Admin Control Panel ko dashboard ka card se **left sidebar menu** mein move kar diya.
  - Added dynamic `syncAdminNavItem()` — `currentUser.role === 'admin'` hone par hi sidebar nav mein **"Admin Control Panel"** item add hota hai.
  - Employees / customers / guests par item kabhi na dikhata (logout/login/auth state par auto add/remove).
  - `openAdminControlPanel()` mein role re-check (`admin` only) rakha gaya — employees/customers unhe panel nahi de sakte.
  - Dashboard par purana entry card (`#adminControlSection`) markup se remove kar diya gaya; panel page khulta hai via sidebar.
  - Existing admin APIs (`/api/admin/*`) pehle se hi server-side admin-only guard (401/403) rakhte hain.
  - Cache-busted `style.css?v=17` / `app.js?v=17`.
  - Updated DB `system_info.version` to `v0.8.0`.
  - Bumped version to `v0.8.0`.

### [2026-11-24 22:49:53 IST] - v0.7.9
- **Session:** Header Cleanup — Duplicate Pricing Button Removed.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - **Issue:** Page header mein "Packing Orbit" heading aur Admin/login status ke beech ek extra **Pricing** button show ho raha tha.
  - Pricing already header tabs (Home/Download/Pricing/Help/Contacts) aur left sidebar menu mein available hai.
  - Removed the header Pricing button markup (`#headerPricingBtn`) from `client/index.html`.
  - Removed now-unused CSS: `.header-pricing-btn`, `.header-pricing-btn:hover`, and mobile overrides `.header-pricing-btn` / `.pricing-btn-label`.
  - `openPricingPage()` function retained (still used by sidebar/tabs navigation).
  - Cache-busted `style.css?v=16` / `app.js?v=16`.
  - Updated DB `system_info.version` to `v0.7.9`.
  - Bumped version to `v0.7.9`.

### [2026-11-24 22:43:34 IST] - v0.7.8
- **Session:** No-Cache Static Headers — Fresh UI On Every Reload.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - **Issue:** Heading move ke baad bhi purana layout dikh raha tha kyunki browser HTML ko cache kar raha tha.
  - Static file server ab HTML ke liye `Cache-Control: no-store, no-cache, must-revalidate, max-age=0` bhejta hai.
  - CSS/JS ke liye `Cache-Control: no-cache, must-revalidate, max-age=0` bhejta hai (query-busting ke saath).
  - `Pragma: no-cache` aur `Expires: 0` headers bhi added.
  - Verified: `#firmRunStatus` (line 346) → `#userActiveBanner` (354) → `#adminControlSection` (373).
  - Updated DB `system_info.version` to `v0.7.8`.
  - Bumped version to `v0.7.8`.

### [2026-11-24 22:42:21 IST] - v0.7.7
- **Session:** Running Firm Heading — Moved Above User Banner / Admin Card.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - **Issue:** Running Firm heading "Firm Owner (Main Admin)" user banner ke neeche dikh rahi thi.
  - Moved `#firmRunStatus` heading to be the **first child** of `#protectedDashboard`, before the user-active-banner.
  - Order now: Running Firm heading → Firm Owner (Main Admin) banner → Admin Control Panel card.
  - No card/box styling; still a green blinking circle heading with firm name and license type.
  - Cache-busted `style.css?v=15` / `app.js?v=15`.
  - Updated DB `system_info.version` to `v0.7.7`.
  - Bumped version to `v0.7.7`.

### [2026-11-24 22:39:58 IST] - v0.7.6
- **Session:** Running Firm as Heading — No Card.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Removed the card/box styling from the Running Firm indicator (`background`, `border`, `padding`, `border-radius` all removed).
  - Changed the element from `<div>` to semantic `<h2>` heading.
  - Heading now sits **exactly above the Admin Control Panel card** (and above the labour/employee card for employees): green blinking circle + "Running Firm:" + firm name + license type badge.
  - Cache-busted `style.css?v=14` / `app.js?v=14`.
  - Updated DB `system_info.version` to `v0.7.6`.
  - Bumped version to `v0.7.6`.

### [2026-11-24 22:37:57 IST] - v0.7.5
- **Session:** Running Firm Indicator — Green Blinking Circle.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Added `#firmRunStatus` bar inside the dashboard, placed **exactly above** the Admin Control Panel entry card and the Labour/Employee card section.
  - Shows a **green filled blinking circle** (`firm-run-dot`, `firmBlink` animation), "Running Firm:" label, selected firm name, and license-type badge (Owner/Testing/Lifetime).
  - Populated in `renderAppUI(user)` from `user.firmName` and `user.licenseType` returned by login.
  - Hidden automatically on logout / when no firm context exists.
  - Cache-busted `style.css?v=13` / `app.js?v=13`.
  - Updated DB `system_info.version` to `v0.7.5`.
  - Bumped version to `v0.7.5`.

### [2026-11-24 22:32:32 IST] - v0.7.4
- **Session:** Admin Control Panel — Panel Nesting Fix.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - **Issue:** `#adminControlPanelPage` dashboard ke andar nested tha, isliye `protectedDashboard` hide karne par panel bhi hide ho jata.
  - Fix: dashboard par `panel-open` class add/remove karke sirf dashboard chrome (user banner, entry card, stats) hide kiya jata hai; control panel full-page view mein dikhta hai.
  - Added CSS `#protectedDashboard.panel-open > .user-active-banner, > .admin-panel-section, > .labour-panel-section, > .stats-card { display:none !important; }`.
  - Back to Dashboard / Home tab / logout sab par `panel-open` class remove hoti hai.
  - Cache-busted `style.css?v=12` / `app.js?v=12`.
  - Updated DB `system_info.version` to `v0.7.4`.
  - Bumped version to `v0.7.4`.

### [2026-11-24 22:31:45 IST] - v0.7.3
- **Session:** Admin Control Panel — Single Entry Card, Three Admin Cards Inside.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Admin dashboard now shows only one **Admin Control Panel** entry card.
  - Entry card lists the three modules as badges: Labour Staff, Login Audit Logs, Firm & License.
  - Created a separate `#adminControlPanelPage` section containing the three existing developed cards (Labour Staff Management, User Login Audit Logs, Firm & License Management).
  - Added **Open Admin Control Panel →** button and **← Back to Dashboard** button.
  - `openAdminControlPanel()` hides dashboard, shows panel and refreshes all three datasets; `closeAdminControlPanel()` returns to dashboard.
  - Home tab / sidebar Dashboard click closes the panel via `switchTab('home')`.
  - Non-admin users never see the entry card or the panel.
  - Cache-busted `style.css?v=11` / `app.js?v=11`.
  - Updated DB `system_info.version` to `v0.7.3`.
  - Bumped version to `v0.7.3`.

### [2026-11-24 22:14:59 IST] - v0.7.2
- **Session:** Login Firm Selection — Active Paid License Required.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Added a **Select Firm (Paid License)** custom dropdown as the first field on the login form.
  - Added public `GET /api/firms/active` returning only active firms (id, firm_name, license_type); license keys are never exposed.
  - Login request now includes `firmId`; server requires a valid active firm whenever active firms exist.
  - Suspended/expired firms are rejected at login.
  - Added `firm_id` and `firm_name` columns to `login_logs` via automatic lightweight migration; selected firm is saved with each login.
  - Login response returns `firmId`, `firmName`, `licenseType`; dashboard banner shows `| Firm: <name>`.
  - Firm dropdown refreshes after logout.
  - Cache-busted `style.css?v=10` / `app.js?v=10`.
  - Updated DB `system_info.version` to `v0.7.2`.
  - Bumped version to `v0.7.2`.

### [2026-11-24 22:02:57 IST] - v0.7.1
- **Session:** Modal Scroll Fix — Long Firm License Form.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - **Issue:** Create Firm & License form ka top portion screen se bahar cut ho raha tha; top fields visible/accessible nahi thin.
  - **Root cause:** `.modal-dialog-box` ki koi max-height nahi thi aur `.modal-backdrop` flex center kar raha tha, isliye lamba modal viewport se upar chala jata tha bina scroll ke.
  - Added `max-height: calc(100vh - 24px)` + `calc(100dvh - 24px)` fallback to `.modal-dialog-box`.
  - Added `overflow-y: auto`, `overscroll-behavior: contain` and `-webkit-overflow-scrolling: touch` for smooth internal scrolling.
  - Made `.modal-backdrop` scrollable as a safety net.
  - All firm form fields (Firm Name, Owner, Mobile, etc.) are now reachable; top never hidden.
  - Cache-busted `style.css?v=9` / `app.js?v=9`.
  - Updated DB `system_info.version` to `v0.7.1`.
  - Bumped version to `v0.7.1`.

### [2026-11-24 21:01:06 IST] - v0.7.0
- **Session:** Multi-Firm Licensing — Owner/Testing Free, Lifetime Paid, Permanent Brand Lock.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Added `firms` table to `database/db.js` with firm profile, license type, license key, locked brand, fees, AMC due date and status.
  - Added admin-only APIs in `server/index.js`: `GET /api/admin/firms`, `POST /api/admin/firms`, `POST /api/admin/firms/toggle-status`.
  - License keys generated server-side only (`PO-XXXX-XXXX-XXXX`) with duplicate protection.
  - Owner and Testing license types are always **₹0 / free of charge** (fees forced to 0 server-side).
  - Brand permanence enforced: server ignores client brand and always stores `system_info.app_name` with `brand_locked = 1`.
  - Added **Firm & License Management** admin card with create form (validated: names, 10-digit mobile, email, license type, AMC date, duplicate mobile), brand-locked read-only field, and confirmation checkbox.
  - Added printable **License Copy / Certificate** modal showing licensed firm name, original Packing Orbit brand, license key, fees/AMC, issue date and non-transfer terms.
  - Added permanent non-removable footer: "Powered by Packing Orbit · Original Brand — License Protected".
  - Added suspend/activate action for firm licenses.
  - Cache-busted `style.css?v=8` / `app.js?v=8`.
  - Updated DB `system_info.version` to `v0.7.0`.
  - Bumped version to `v0.7.0`.
  - State marked as paused, ready for Phase 5.

### [2026-11-24 20:33:37 IST] - v0.6.9
- **Session:** Header Tabs Menu — Home / Download / Pricing / Help / Contacts.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Added a tabs menu directly below the header (`<nav class="header-tabs" id="headerTabs">`) with 5 tabs: **Home, Download, Pricing, Help, Contacts**.
  - `switchTab(tab)` centralizes navigation: hides all pages, shows the requested one, updates the active tab, closes the sidebar, scrolls to top.
  - **Home** → login gate (logged out) or dashboard (logged in).
  - **Pricing** → existing Pricing page (reuses `openPricingPage()`).
  - **Download / Help** → styled placeholder pages with "Coming Soon" badge and Back to Home button.
  - **Contacts** → contact card showing phone and email pulled from `PRICING_CONFIG` (editable), plus Malegaon location.
  - Sidebar nav items now call `switchTab('home')`; auth state changes reset to the Home tab.
  - Tabs are horizontally scrollable on mobile; sidebar `top` offset changed from `53px` to `96px` for the taller sticky header.
  - Cache-busted `style.css?v=7` and `app.js?v=7`.
  - Updated DB `system_info.version` to `v0.6.9`.
  - Bumped version to `v0.6.9`.
  - State marked as paused, ready for Phase 5.

### [2026-11-24 20:24:13 IST] - v0.6.8
- **Session:** Pricing Page — Lifetime License + Annual AMC (Sellable to Malegaon Cluster Firms).
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Added a **Pricing** button in the header (`#headerPricingBtn`), visible to all users (logged out and logged in).
  - Created a standalone `#pricingPage` section inside the main viewport with:
    - Lifetime Subscription card (one-time license, feature list).
    - Annual AMC card (per-year maintenance/support, feature list).
    - Renewal note clarifying lifetime = one-time and AMC = yearly.
    - Contact / WhatsApp CTA for quotation.
  - Prices are configurable via `PRICING_CONFIG` at the top of `client/app.js` (lifetimePrice, amcPrice, contactPhone, contactTel, contactWhatsApp) — currently placeholders until final rates are decided.
  - `openPricingPage()` / `closePricingPage()` hide/show login gate or dashboard and restore the correct view via Back button.
  - Added a Pricing item to the sidebar navigation (appended dynamically in `renderNavMenus`).
  - Responsive: pricing grid switches to single column below 700px; header Pricing label hides below 480px (icon only).
  - Cache-busted `style.css?v=6` and `app.js?v=6`.
  - Updated DB `system_info.version` to `v0.6.8`.
  - Bumped version to `v0.6.8`.
  - State marked as paused, ready for Phase 5.

### [2026-11-24 20:05:58 IST] - v0.6.7
- **Session:** Header — Live Blinking Status Restored on Login/Landing Page.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - **Issue:** The blinking **Live** indicator disappeared from the main/landing/login-page header.
  - **Root cause:** `renderAppUI(null)` in `app.js` overwrote `#authHeaderContainer` innerHTML with only the "Protected" lock badge, removing the initial `.header-status` (Live dot + label).
  - Restored `.header-status` (pulsing green dot + "Live") inside the logged-out header markup, next to the "Protected" badge.
  - Added `#authHeaderContainer { display:flex; align-items:center; gap:0.3rem; }` to keep both badges aligned.
  - Cache-busted `style.css?v=5` and `app.js?v=5`.
  - Bumped version to `v0.6.7`.
  - State marked as paused, ready for Phase 5.

### [2026-11-24 19:56:01 IST] - v0.6.6
- **Session:** Header Root-Cause Fix — `.header-left` Selector Collision.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - **Root cause identified:** `.header-left` was defined twice in `style.css`. The later admin-card rule (`line ~681`) set `flex-direction: column; flex: 1;` and overrode the header's horizontal row layout, forcing the menu button/brand to stack and overlap the right-side badge.
  - Renamed the admin-card rule to `.admin-card-header .header-left` so it only applies inside admin cards.
  - Header `.header-left` now correctly remains a horizontal flex row: menu toggle + brand side-by-side on the left, badges on the far right.
  - Added `@media (max-width: 480px)` safety block: `header-left` shrinkable, brand font 0.9rem, tagline hidden, right badge max-width 55%, user name capped at 60px.
  - CSS link bumped to `style.css?v=4` for a guaranteed fresh load.
  - Bumped version to `v0.6.6`.
  - State marked as paused, ready for Phase 5.

### [2026-11-24 11:50:00 IST] - v0.6.5
- **Session:** Header Final Fix — Clean CSS, Cache Busting v3.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Rewrote header CSS completely — `header-container` has `padding: 0 0.5rem` + `box-sizing: border-box`, `header-left` and `header-right` both `flex-shrink: 0` with `gap: 0.5rem`/`0.3rem`.
  - `brand-group` max-width `130px`, brand-name `1rem` font size with `text-overflow: ellipsis`.
  - `justify-content: space-between` ensures left brand and right badges never overlap on any screen size.
  - CSS link bumped to `style.css?v=3` for fresh browser load.
  - Bumped version to `v0.6.5`.
  - State marked as paused, ready for Phase 5.

### [2026-11-24 11:45:00 IST] - v0.6.4
- **Session:** Header Final Fix — Cache Busting Added.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Added `?v=2` version parameter to CSS link in index.html — forces browser to discard cached old CSS and load fresh styles.
  - Header CSS is now clean: `header-container` with `justify-content: space-between`, `header-left` with `flex-shrink: 0`, `brand-group` with `max-width: 180px` so "Packing Orbit" never expands into right-side badges.
  - "Packing Orbit" brand name stays on left (above menu toggle), "Protected" badge + "Live" + "No Active Session" stay on far right — zero overlap.
  - Bumped version to `v0.6.4`.
  - State marked as paused, ready for Phase 5.

### [2026-11-24 11:40:00 IST] - v0.6.3
- **Session:** Header Layout Fixed — Brand Name & Protected Badge Separated.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Fixed header layout: "Packing Orbit" brand name now stays exactly above menu toggle (three horizontal lines) on the left side.
  - "Protected" badge stays on the far right side of header — no overlap with brand name.
  - Changed `header-left` from `flex: 1` to `flex-shrink: 0` so it only takes needed space.
  - Added `margin-left: auto` to `header-right` to push "Protected", "Live", "No Active Session" to far right edge.
  - `justify-content: space-between` on header-container properly separates left and right sections.
  - Bumped version to `v0.6.3`.
  - State marked as paused, ready for Phase 5.

### [2026-11-24 11:35:00 IST] - v0.6.2
- **Session:** Header Brand Name Fixed — No Text Cutting.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Fixed header brand name "Packing Orbit" being cut from left side (showing only partial text like "ackin").
  - Removed `min-width: 0` from `brand-name` and `brand-tagline` — replaced with `max-width: 100%` so ellipsis works from the right side, not cutting from left.
  - Removed `min-width: 0` from `brand-info` container.
  - Changed `header-left` overflow from `hidden` to `visible`.
  - `header-container` keeps `min-width: 0` for proper flex shrink behavior.
  - "Packing Orbit" now displays fully without overlap or cutting.
  - Bumped version to `v0.6.2`.
  - State marked as paused, ready for Phase 5.

### [2026-11-24 11:30:00 IST] - v0.6.1
- **Session:** Header Overlap Fix — Brand Name Protected.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Fixed header overlap issue: "Packing Orbit" brand name was overlapping with "Protected" badge on page refresh/mobile screen.
  - Changed `header-left` from `flex-shrink: 0` to `flex: 1` + `min-width: 0` + `overflow: hidden`.
  - Added `min-width: 0` to `header-container`, `brand-group`, `brand-info`, `brand-name`, `brand-tagline`.
  - Added `text-overflow: ellipsis` + `overflow: hidden` to `brand-name` and `brand-tagline`.
  - `header-right` gap reduced to 0.4rem for tighter mobile fit.
  - Bumped version to `v0.6.1`.
  - State marked as paused, ready for Phase 5.

### [2026-11-24 11:25:00 IST] - v0.6.0
- **Session:** Collapsible Cards Fixed — Button Conflict & Text Overflow Resolved.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Fixed button toggle conflict: `event.stopPropagation()` on Add Labour and Refresh buttons — clicking them no longer triggers card collapse.
  - Header restructured: `header-left` div with `flex: 1` + `min-width: 0` so titles/subtitles don't get cut off by buttons.
  - Added `gap: 0.75rem` between text content and action buttons.
  - Both cards (Labour Staff Management + User Login Audit Logs) now show full header text.
  - `header-actions` buttons and toggle arrow have `flex-shrink: 0` to prevent layout shift.
  - Bumped version to `v0.6.0`.
  - State marked as paused, ready for Phase 5.

### [2026-11-24 11:20:00 IST] - v0.5.9
- **Session:** Collapsible Admin Cards — Labour & Audit Logs Toggle.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Made **Labour Staff Management** and **User Login Audit Logs** cards collapsible/expandable.
  - Click card header to toggle content visibility; arrow rotates to indicate state.
  - Cards start expanded by default.
  - Added `header-actions` wrapper grouping buttons + toggle arrow.
  - Fixed title overflow: `white-space: nowrap` + `text-overflow: ellipsis` on admin-card-title and admin-card-sub.
  - Added `min-width: 0` + `flex: 1` to header left div for proper ellipsis behavior.
  - `overflow: hidden` on admin-card to prevent child overflow.
  - Bumped version to `v0.5.9`.
  - State marked as paused, ready for Phase 5.

### [2026-11-24 11:15:00 IST] - v0.5.8
- **Session:** Admin Dashboard — Compact Typography, No Wrapping.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Compacted admin dashboard typography to prevent text wrapping and oversized fonts.
  - Admin card title: 0.85rem (was 1rem); user banner h4: 0.82rem (was 0.95rem).
  - Data table: font 0.75rem, reduced cell padding, `white-space: nowrap` + `text-overflow: ellipsis`.
  - Added `white-space: nowrap` + `text-overflow: ellipsis` to all dashboard text (sidebar nav, stats, badges, modal titles, buttons).
  - Modal titles: 0.9rem; sidebar nav labels: 0.8rem; stat values: 0.78rem.
  - Dashboard wrapper: full width with padding instead of fixed 820px max-width.
  - Bumped version to `v0.5.8`.
  - State marked as paused, ready for Phase 5.

### [2026-11-24 11:10:00 IST] - v0.5.7
- **Session:** Custom Account Select Dropdown — No Full Screen.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Replaced native `<select>` with custom dropdown component (`custom-select`, `custom-select-trigger`, `custom-select-options`).
  - Dropdown opens **within form bounds only** — max-height 260px with scrollable list, never takes over full mobile screen.
  - Click outside dropdown or press Escape to close.
  - Auto-fill on selection intact (identifier + password fields populated).
  - Visual selected state on chosen option.
  - Bumped version to `v0.5.7`.
  - State marked as paused, ready for Phase 5.

### [2026-11-24 11:05:00 IST] - v0.5.6
- **Session:** Quick Account Select Dropdown — Mobile Width Fixed.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Fixed dropdown overflowing mobile screen: added `max-width: 100%`, `box-sizing: border-box`, `min-height: 44px`.
  - Font size reduced from 0.9rem to 0.85rem for better mobile fit.
  - Added `text-overflow: ellipsis` and `white-space: nowrap` on options to prevent long text overflow.
  - Added `max-width: 100%` and `box-sizing: border-box` to `.form-group` container.
  - Bumped version to `v0.5.6`.
  - State marked as paused, ready for Phase 5.

### [2026-11-24 11:00:00 IST] - v0.5.5
- **Session:** Quick Account Select Dropdown — Professional Design.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Redesigned Quick Account Select dropdown with professional mobile UI.
  - Added left user icon and right dropdown arrow for better visual affordance.
  - Font size increased to 0.9rem with 500 font weight for readability.
  - Padding improved (0.7rem vertical, 2.6rem horizontal for icons).
  - Focus state with blue border and glow shadow.
  - Optgroup styling: Admins and Packing Labours visually separated with cyan uppercase labels.
  - Option styling: dark background, proper padding.
  - Bumped version to `v0.5.5`.
  - State marked as paused, ready for Phase 5.

### [2026-11-24 10:55:00 IST] - v0.5.4
- **Session:** Login Status Indicator — Blinking Filled Circle.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Added **Current Login Status** indicator in header with blinking filled circle.
  - When logged in: shows role (Admin / Packing Labour / Grey Cloth Party) with green blinking dot.
  - When not logged in: shows "No Active Session" with grey dot.
  - Bumped version to `v0.5.4`.
  - State marked as paused, ready for Phase 5.

### [2026-11-24 10:50:00 IST] - v0.5.3
- **Session:** Login Page Field Order — Dropdown First.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Changed login page field order: **Select Account (Quick Login)** dropdown now appears **first**, followed by Mobile Number/Username and Password fields.
  - Header stays visible on login screen; only sidebar & backdrop hidden until auth.
  - Auto-fill from dropdown to identifier & password fields remains intact.
  - Bumped version to `v0.5.3`.
  - State marked as paused, ready for Phase 5.

### [2026-11-24 10:45:00 IST] - v0.5.2
- **Session:** Login Page Header Restored.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Fixed: project header was incorrectly hidden on login screen; now header stays visible.
  - Only sidebar & sidebar backdrop are hidden until the user authenticates.
  - Login page dropdown credentials (6 Admins + 3 Labours with auto-fill) remain intact.
  - Bumped version to `v0.5.2`.
  - State marked as paused, ready for Phase 5.

### [2026-11-24 10:34:00 IST] - v0.5.1
- **Session:** Login Page Cleanup & Dropdown Credentials.
- **Agent:** OpenCode AI Assistant
- **Action:**
  - Login page now displays **only the Sign In form**; sidebar & backdrop are hidden until the user authenticates. Header stays visible.
  - All credentials (6 Admins + 3 active Packing Labours) moved from openly visible hint cards into a `<select>` dropdown with auto-fill (identifier + password auto-populated on selection).
  - Fixed `auth-card` max-width to `350px` per mobile modal standard (Section 4).
  - Bumped version to `v0.5.1`.
  - State marked as paused, ready for Phase 5.

### [2026-11-24 15:23:00 IST] - v0.5.0
- **Session:** Mandatory Login Screen on App Launch.
- **Agent:** Antigravity AI
- **Action:**
  - Removed auto-load session persistence across app restarts.
  - Implemented an **Auth Gate**: whenever anyone opens `http://localhost:3000`, the app launches directly into the **Sign In Screen**.
  - All dashboard data, labour management, and firm operations remain locked until credentials are submitted.
  - Added Section 2: "Mandatory Authentication Gate on App Launch" to continuity guidelines.
  - Bumped version to `v0.5.0`.
  - State marked as paused, ready for Phase 5.

---

## 11. Architecture Discussion & Decision Log — Customer / Cloud / APK

**Recorded:** 2026-11-25 21:17:03 IST  
**Status:** Agreed direction; implementation pending (Customer Registration redesign)

### 11.1 Core Customer Model
- **Customer = ek particular packing firm ka customer** hota hai.
- Woh packing firm hi **Packing Orbit brand ki license holder** hoti hai.
- Customer seedha Packing Orbit ka nahi hai, aur kisi doosri firm ka bhi nahi.
- Isliye customer record usi licensed firm se linked hoga (firm id / tenant scope).
- Har licensed firm apne customers ki malik hai — **cross-firm data visibility nahi**.

### 11.2 Multi-Tenant / Isolation Rules
- Ek firm = ek tenant.
- Admin jis firm mein login ho, usi firm ke customers register/dekh sake.
- Customer login bhi **usi firm ke context mein** hoga — doosri firm se login nahi kar sakta.
- Original **Packing Orbit** brand hamesha dikhega (app + license copy), lekin andar ka data sirf uski firm ka.

### 11.3 Customer Mobile Access — Three Options Discussed
1. **Hosted Web App / PWA (recommended):** Cloud/VPS par deploy, customer URL khole + "Add to Home Screen". Central data, firm-isolated.
2. **Same Wi-Fi / LAN:** `http://<server-ip>:3000` — sirf tab chalega jab server device on aur usi network par ho.
3. **Android APK (direct link) — USER CHOICE:** WebView/Capacitor wrapper jo hosted URL khole; APK direct download link se distribute.

### 11.4 Build / Hosting Reality
- Is device par **Java JDK, Android SDK, Gradle, apksigner** available nahi hain — yahan `.apk` build nahi ho sakta.
- Node/npm/pnpm available hain; isliye **build-ready Capacitor wrapper + GitHub Actions** banayenge jo cloud me signed APK banakar GitHub Release se direct link dega.
- APK ko chalane ke liye app ka Node server **kahin hosted** hona chahiye (`https://...`).
- User ne kaha: cloud/VPS paid provider baad mein lenge — "kab" ka jawab: code abhi cloud-ready banayenge, provider milte hi URL/config set hoga.

### 11.5 Agreed Cloud + APK Ready Development Order
1. **Customer Registration redesign** — ✅ **COMPLETED in v0.16.0** (banking-style admin-only, auto PIN, firm-linked).
2. **Customer-facing screen** — customer apni firm ka apna data dekhe.
3. **Cloud-deploy readiness** — env config, secure sessions, DB path, CORS; localhost par depend nahi.
4. **WebView / PWA tweaks** — mobile layout, safe areas, offline-safe basics.
5. **APK wrapper + GitHub Actions** — provider ready hote hi direct link.
6. **Phase 5** — Grey Cloth Taka entry & Bale Packing workflow (pending).

### 11.6 Pending Decisions (Aapke direction ke liye)
- ~~Customer khud self-register karein ya firm ka admin register kare?~~ **Resolved — 11.7 dekhein: sirf Admin.**
- Customer login flow purana firm-select + mobile/PIN rahe ya alag customer portal?

### 11.7 Decision — Customer Registration Authority (Banking-Style Model)
**Decided:** 2026-11-25 21:23:41 IST

- **Customer khud se account/login nahi banayega.** Jaise banking system mein hota hai — customer document deta hai, bank usay account number + credentials provide karta hai — waise hi yahan **sirf license holder firm ka Admin** customer register karega.
- Isliye **self-registration / public customer signup kabhi nahi** hoga.
- **Koi document upload/verification nahi** chahiye — bas customer ka **mobile number** kaafi hai.
- **Mobile number = Customer Login ID** hoga.
- Admin customer ke liye **PIN / password set karega** (ya system auto-generate kare) aur customer ko batayega — bilkul bank ki tarah.
- Registration sirf **usi firm ke context mein** hoga jis firm ka admin login hai; customer doosri firm se login nahi kar sakta.
- Customer login flow: **Firm select → Mobile Number (ID) → PIN**.

**Resolved:** PIN system auto-generate karega — 11.8 dekhein.

### 11.8 Decision — Customer PIN: Auto-Generated, Stored, Admin-Visible
**Decided:** 2026-11-25 21:37:47 IST

- Customer ka PIN **system khud auto-generate** karega — admin ko manually PIN likhne ki zarurat nahi.
- Generated PIN **database mein save** rahega.
- **Admin PIN dekh sakta hai** (customer list / registration ke baad) aur customer ko bata sakta hai.
- Agar customer PIN bhool jata hai, to **admin usi saved PIN ko dobara de dega** — koi "forgot password" / reset-password logic ya system **nahi** banayenge.
- Isliye customer-facing self-service reset portal/page **kabhi nahi** hoga; sirf admin-controlled credential sharing.

### 11.9 Clarification — APK (Local Mode) vs Cloud/VPS (Buyer Mode)
**Recorded:** 2026-11-26 14:02:30 IST

- Section 11 me previously likha gaya **"APK + cloud/VPS"** faisla sahi hai — isme koi badlaav nahi.
- Ye **do alag stages** hain, ek doosre se contradictory nahi:
  1. **Stage 1 — Owner / Testing (local APK mode):** APK bundled web assets + API calls `http://127.0.0.1:3000` (phone par chal rahe Node server). Isme **hosting nahi chahiye**; direct customer WhatsApp image share (native `jid` bridge) yahin chalega. Abhi yahi build-ready hai.
  2. **Stage 2 — Buyer firms (cloud/VPS mode):** Jab doosri packing firms ko app bechenge, unke customers remote honge — unke liye **cloud/VPS par hosted app + direct APK link** zaroori hoga (jaise Section 11.3/11.4 me likha hai). Brand `Packing Orbit` permanently locked rahega.
- Isliye "APK banana hai" aur "cloud/VPS se chalana hai" dono roadmap ke valid hisson hain — sirf alag-alag users/stages ke liye.
- Jab bhi naya feature aaye: `npm run apk:sync` → GitHub Actions se naya APK/release link.

---

## 12. Testing Guide — Firm Customer Registration & Customer Login

**Recorded:** 2026-11-25 22:07:36 IST  
**Applies to:** v0.16.0+ (banking-style admin-only customer registration)

### 12.1 Admin — Customer Register Karna
1. Browser **hard refresh** (Shift + Reload).
2. Login: Firm = **Hans Packing Firm**, quick login se `admin`, password `admin123`.
3. Left sidebar → **Admin Control Panel** → **Firm & License Management** card.
4. **+ Register Customer** button par click.
5. Customer ka **10-digit mobile number** daalein (example `9812345678`); Party name optional.
6. **Register & Generate PIN** dabayein.
7. System message aata hai: `Customer 9812345678 registered for Hans Packing Firm. PIN: <6-digit>`
   - PIN copy kar lein. Agar miss ho jata hai to neeche **Firm Customers** table ke **PIN (Admin View)** column se dekh sakte hain.

### 12.2 Logout — Zaroori Step
- Header pill me **Logout** button dabayein.
- Ye isliye zaroori hai kyunki refresh par **silent session restore** hota hai — logout kiye bina admin session wapas aa jayega.

### 12.3 Customer Login
1. Login screen par **Select Firm** → Hans Packing Firm.
2. Quick Login dropdown me customer **nahi** dikhta — ye sirf admins/labours ke liye hai (expected behavior); customer ko **manually** credentials type karne hote hain.
3. **Mobile Number or Username** → customer ka mobile (e.g. `9812345678`).
4. **Password / PIN** → admin se mila 6-digit PIN.
5. **Login to Account** dabayein.

### 12.4 Expected Result / Verification
- ✅ Login success.
- Header status / role: **CUSTOMER** → *Grey Cloth Party*.
- Upar green blinking dot ke saath **Running Firm heading** (Hans Packing Firm) dikhti hai.

### 12.5 Negative / Extra Tests
- Galat PIN → *"Galat Password ya PIN! Kripya check karein."*
- PIN bhool gaye → customer reset nahi karta; **admin login karke customer list se PIN dekh kar customer ko de**.
- Doosri firm select karke login → *"Yeh customer doosri firm se linked hai. Apni firm select karein."* (sirf tab test jab doosri active firm maujood ho).
- Duplicate mobile registration → *"Yeh mobile number already registered hai."*

### 12.6 Note
- Test customer cleanup: admin DB se delete kar sakta hai; purane/test customers ko affect kiye bina.
- Is guide ka UI flow v0.16.0 me implement hua; version v0.16.1 me documentation add ki gayi.

---

## 13. Inward Badge — Final Design Specification (v0.29.0)

**Status:** Implemented & documented. Applies to APK build `v0.29.0` and later.

### 13.1 Canvas & Print Format
- Standard portrait **638 x 1011 px**, exported PNG carries **300 DPI** metadata (`pHYs` chunk injected with CRC32).
- **Rounded corners** (radius 28) — entire badge clipped to this shape.
- **White background** with a light gray outer card border.

### 13.2 Header
- Full-width **dark green** band (`#065f46`) at top.
- Brand **"PACKING ORBIT"** in **white**, with subhead **"Original Brand - License Protected"** just below it (minimal 22px gap).
- **QR code 200px** anchored top-right (x=414, y=20), **standard black** modules on white box, unique per inward record (contains firm, Inward No, date/time, customer, mobile, code, token, bales, bale numbers, total takha).

### 13.3 Headings & Rows
- Firm name and **"INWARD ENTRY"** heading are **center-aligned**; firm name bold 32px.
- Compact field rows with minimal line spacing (34px):
  Inward No, Date & Time (`DD-MM-YYYY hh:mm:ss AM/PM`), Customer, Mobile, Customer Code, Token, **Quality shown as Type + Quality** (e.g. `PC 62 x 42`).

### 13.4 Bale Numbers
- No comma separator — each bale number rendered inside a **hollow rectangle box** (gray outline, centered text), adaptive width (56px / 46px), up to 3 lines.

### 13.5 Highlight Rows
- **Bales** — light **cyan** patch (`#cffafe`) with cyan value, right-aligned, just above Total Takha.
- **Total Takha** — light **green** patch (`#d1fae5`), right-aligned. Computed as `bale count × ledger takha_bales`.

### 13.6 Signatory & Terms (bottom area)
- Bottom-right corner of the outer box:
  1. `<firm name> [Admin1]` placeholder (e.g. `Hans Packing Firm [Admin1]`)
  2. **Real signature image** — admin-provided JPG at `client/signature.jpg`, drawn with preserved aspect ratio; fallback placeholder line if file missing.
  3. **"Authorised Signatory"** heading at the extreme bottom-right.
- Bottom-left blank area filled with professional **Terms & Conditions** (7 conditions):
  1. Material **must be** received in good condition.
  2. Report shortage within 24 hours.
  3. Quality / rate as per ledger entry.
  4. Computer-generated inward record.
  5. Dispatch to transport within 24 hrs of inward.
  6. Goods risk ceases at our godown only.
  7. >10 days late dispatch — **godown charge applicable**.

### 13.7 Footer
- Full-width **dark green** bar (`#065f46`), flush left/right/bottom (borderless), white text: **"Original Brand - License Protected"**.

### 13.8 Sharing
- **No caption text** is sent to WhatsApp — the badge image carries all details.
- **No file download** in the share flow.
- APK native bridge (`PackingOrbitNative.shareImageToWhatsApp`) sends the PNG with `jid=<registered customer number>@s.whatsapp.net` + `EXTRA_STREAM` → **image goes directly to that customer's WhatsApp chat; no contact search, no wrong-recipient risk**.
- Web browser fallback: Web Share API with image file (contact picker may appear) — browser limitation documented in Section 11.

### 13.9 Inward Number & Date
- Inward No: `IN-DDMMYYYY-NNNN` (per-day sequential serial, server-generated, unique).
- Date/Time: `DD-MM-YYYY hh:mm:ss AM/PM` (IST), server-generated.

---

## 14. Development Summary — v0.30.0 to v0.51.0

**Recorded:** 2026-11-29 12:35 IST  
**Status:** All items implemented, DB version `v0.51.0`, cache `style.css?v=109` / `app.js?v=109`.

### 14.1 Login Page
- Header + tab menu removed from login page; only the login card shows.
- Login header bar: brand `Packing Orbit` left, **Subscriptions** button right (opens Pricing page); Pricing menu removed from tabs/sidebar.
- Four role tabs: **Admin / Employees / Customer / Subscribers** — each with its own card title and filtered quick-login list.
- Fields inside card: Select Firm → Select Financial Year (custom dropdown, short format `2024-25`) → Week Starts / Week Ends (disabled; admin-only pencil edit for festival-extended weeks).
- Subscriber card: FY/Week fields hidden (subscriber only buys a license).
- Financial Year + Week are **real data fields** — stored in `login_logs` and `inward_entries`.
- Login cards compacted to fit screen without scrolling.
- Week: Monday → Saturday, Indian FY April–March.

### 14.2 Sidebar / Navigation
- Header tabs removed. Sidebar: Dashboard → Ledger → Inward → Outward → **Support & Help** → Admin Control Panel.
- Download + Contacts merged into one **Support & Help** menu directly above Admin Control Panel.
- Ledger + sub-menus (Create / Edit-Alter / Delete) admin-only. Inward + Outward admin + employee.

### 14.3 Ledger & Inward Cards
- Ledger Create: compact card, top-left green badge title with small plus icon, **Type** as inline chips (Cotton / **Roto** / PC).
- Type spelling corrected to **Roto** in UI; server normalizes to stored `Roti` for DB CHECK compatibility.
- Inward: compact card, same badge-style header as Ledger Create, top spacing reduced.
- All searchable dropdowns, bale boxes and save flows unchanged.

### 14.4 Inward Badge Final Additions
- Stamp seal: rectangle, red ink-pad colour, right-edge pivot 16° rotation, fine ink-spread speckles, lower border raised.
- Terms & Conditions in bottom-left (7 conditions incl. godown charge for >10 days late dispatch).
- Real handwritten JPG signature (`client/signature.jpg`) between firm placeholder and Authorised Signatory.
- Quality line shows Type + Quality (e.g. `Roto 62 x 42`).
- Full-width borderless dark-green footer with white text.

### 14.5 APK / Cloud
- Capacitor Android project + native `PackingOrbitNative.shareImageToWhatsApp` bridge → badge PNG goes directly to the registered customer's WhatsApp chat (`jid`), no contact search.
- GitHub Actions `.github/workflows/build-apk.yml` builds signed debug APK and publishes direct release link on `v*` tags.
- APK runs in local-assets mode; API calls routed to phone server `http://127.0.0.1:3000` via native fetch wrapper.
- Latest release: `https://github.com/siliconautogpt/-packing-orbit/releases/download/v0.51.0/app-debug.apk`

---

## 15. CANONICAL UI / FORMATTING SPECIFICATION (as of v1.17.0)

> **MANDATORY: Koi bhi UI ya formatting change karne se pehle ye section poora padhein.**  
> Ye section final reference hai — isme likhi cheezein dobara develop/think NA karein. Purane sections 13/14 historical hain; conflict ki surat mein **ye section (15)** maani jaayegi.

### 15.1 Global Rules
- Cache busting: `style.css?v=116`, `app.js?v=116` (har CSS/JS change par bump karein).
- DB `system_info.version` = `v0.58.0` (har change par bump + changelog IST timestamp).
- Server: `node server/index.js` (port 3000). Server change par restart zaroori; client change par static serve.
- No root/sudo. APK build GitHub Actions se; local me Java SDK nahi.
- Har change ke saath: Current Version line, roadmap row, changelog entry, aur agar UI ho to ye section update.

### 15.2 Login Page (Final)
```
[ header bar: 🛡 Packing Orbit ......... Subscriptions ]   width 100%, max 420px, height 44px
──────────────────────────────────────────────  full-page-width 1px separator
[ Admin | Employees | Customer | Subscribers ]            equal-width role tabs
┌──────────────────────────────────────────┐
│  <role> Login                            │  compact card, max-width 340px
│  Select Firm (Paid License) *            │  custom searchable dropdown
│  Select Financial Year *                 │  custom dropdown: 2024-25, 2025-26…
│  Week Starts   |   Week Ends             │  both disabled; pencil ✎ only for Admin
│  Select Account (Quick Login)            │  hidden for Customer/Subscriber tabs
│  Mobile/Username + Password/PIN          │
│  [ Login to Account ]                    │
└──────────────────────────────────────────┘
```
- **Header/tabs after login nahi dikhte** — sirf login gate par.
- **Subscriptions** button Pricing page kholta hai; Pricing menu kahin nahi.
- **Role tabs**: Admin → admins list, Employees → labours list, Customer → manual mobile+PIN, Subscribers → license purchase only (FY/Week fields hidden, submit disabled).
- FY format **sirf** `YYYY-YY` (e.g. `2026-27`). Indian FY April→March. `/api/financial/context` se data.
- Week: Monday → Saturday. FY + week **real data fields** hain — `login_logs` aur `inward_entries` me store.
- Week End admin edit (pencil) festival extension ke liye (3-5 din, week 10-12 din).
- Card compact: screen center, NO scroll. Inputs ~32px, font 0.78rem, gaps 0.45rem.
- **"Soon"/"Coming Soon" text kahin nahi** — sab remove.

### 15.3 Sidebar (Final)
```
Dashboard
Ledger ▸                     (admin only, DEFAULT COLLAPSED)
   Create | Edit/Alter | Delete
Transactions ▸               (admin + employee, DEFAULT COLLAPSED)
   Inward | Outward
Support & Help               (contacts page: phone/email/location)
Admin Control Panel          (admin only)
```
- Parent toggle **sirf tab par click se** expand/collapse. Hamburger open par sab collapsed.
- Active item par **left 3px blue vertical bar** (parent + sub-item dono).
- Sidebar bahar kahin bhi tap → close. Toggle par tap → sidebar open rahegi.
- Kisi bhi page se doosre menu par click → purana page pehle hide, naya page dikhe (overlap nahi).

### 15.4 Ledger → Create Card
- Compact, top-left **green badge "Ledger — Create"** + 12px small plus icon.
- Fields: searchable Customer → Customer Code → Token → **Type inline chips (Cotton / Roto / PC)** → Quality → Takha/Bales.
- Type spelling **"Roto"** (DB me stored `Roti` CHECK constraint ke liye, server normalize karta hai).
- Bale numbers hollow rectangle boxes me, grid, compact.

### 15.5 Inward Card
- Compact, top-left **green badge "Inward"** + chhota inward icon (Ledger Create jaisa).
- Fields: Firm, FY, Week (from login session) → Customer → Code → Token → Type → Quality → Bale Numbers.
- Bale numbers hollow boxes, max 30, fast mode: Enter ya comma se nayi box.

### 15.6 Inward Badge Image (Print / Share) — FINAL
- **638 × 1011 px portrait**, PNG with **300 DPI** (`pHYs` metadata).
- Rounded corners (r=28), white background, outer gray border.
- Header: full-width dark green band; white "PACKING ORBIT" + subhead; **200px black QR** top-right.
- Centered bold firm name + "INWARD ENTRY" heading.
- Compact rows; **Quality = Type + Quality** (`Roto 62 x 42`).
- Bale Numbers: hollow boxes (up to 3 lines).
- **Bales** = light cyan patch; **Total Takha** = light green patch (bales × takha).
- Bottom-left: 7-point **Terms & Conditions** (must be received, 24h shortage, ledger quality/rate, computer-generated, dispatch within 24h, risk ceases at godown, >10 days = godown charge).
- Bottom-right: firm `[Admin1]` → **real JPG signature** (`client/signature.jpg`) → "Authorised Signatory".
- Between T&C and signatory: **rectangle red ink stamp** — "PACKING ORBIT / firm / OFFICIAL SEAL / VERIFIED", 16° right-pivot, ink-spread dots, raised lower line.
- Footer: full-width borderless dark green bar, white "Original Brand - License Protected".
- Sharing: **no caption, no download**. APK native bridge image directly to registered customer's WhatsApp (`jid`), no search.

### 15.7 Permissions
- Admin: Ledger, Admin Control Panel, FY/Week edit, all admin APIs.
- Employee: Transactions (Inward/Outward), Support & Help.
- Customer: customer login only, own data.
- Subscriber: license purchase only; no app data login.

### 15.8 Do-Not-Redo Checklist
- ❌ Do not re-add header tabs / Pricing menu / Settled "Soon" badges.
- ❌ Do not make FY native select or long format.
- ❌ Do not auto-expand sidebar toggles.
- ❌ Do not call `switchTab()` from sidebar parent toggle.
- ❌ Do not let admin panel open over another page.
- ❌ Do not change badge size/DPI/format without updating this section.

### 15.9 MANDATORY — Sidebar Active Accent Bar Colours (v0.59.0)
Har active menu/sub-menu ki **left 3px vertical bar** ka colour alag hoga — pehchaan aasan ho:

| Menu / Sub-menu | Accent colour | CSS value |
|---|---|---|
| Dashboard | Blue | `#3b82f6` |
| Ledger (parent) | Purple | `#8b5cf6` |
| Ledger → Create / Edit-Alter / Delete | Light purple | `#a78bfa` |
| Transactions (parent) | Amber | `#f59e0b` |
| Transactions → Inward / Outward | Yellow | `#fbbf24` |
| Support & Help | Cyan | `#06b6d4` |
| Admin Control Panel | Red | `#ef4444` |
| Admin → Create Group | Rose | `#fb7185` |
| Admin → Customer Registration | Green | `#34d399` |
| Admin → Employees Registration | Amber | `#fbbf24` |
| Admin → Delete (Only By Admin) | Red | `#f87171` |

- Non-active items par `border-left: 3px solid transparent` — active hone par layout shift nahi.
- Ye colour coding **mandatory** hai; koi nayi menu add kare to uska apna alag colour choose karke is table me record karein.
- Sirf colour badla gaya hai — toggle behaviour, permissions aur navigation waise hi (Section 15.3).

### 15.10 Universal Create Hub (v0.60.0)
- **Ledger → Create** ab global creation hub hai — poori application mein koi bhi creation isi se hoti hai.
- Hub tiles (final): **New Customer, New Labour, New Transport** — sirf naye creation. Ledger Entry, Inward, Outward yahan se HATA DIYE gaye (apne sidebar sub-menus se accessible). Firm/License bhi yahan nahi — only Subscriptions page (Section 15.12).
- Ledger ke under alag **"Ledger Entry"** sub-item se bhi ledger form khulta hai (backward compatibility).
- `openCreateTarget(target)` page targets ke liye `switchTab()`, modal targets ke liye modal open karta hai.
- Labour / Transport tiles admin-only (purple tint); baaki roles ke liye available. Firm/License tile yahan se hata diya gaya hai.
- Nayi creation features add karein to hub me naya tile add karna mandatory hai.

### 15.11 MANDATORY — Single Creation Entry Point (v0.61.0)
- **Sirf Create hub** (Ledger → Create) se hi nayi cheezein banayi jaati hain.
- Admin Control Panel me **koi bhi Add/Create button nahi** — wahan sirf view/manage/edit/suspend/license-copy actions hote hain.
- Hata diye gaye buttons: `+ Add Labour`, `+ Add Transport`, `+ Register Customer`, `+ Create Firm`.
- Unke modals (`#addLabourModal`, `#addTransportModal`, `#registerCustomerModal`, `#createFirmModal`) ab **Create hub tiles** se khulte hain (`openCreateTarget()`).
- Nayi creation feature aaye to uska tile Create hub me add karein — Admin Control Panel me button add NA karein.

### 15.12 MANDATORY — Firm/License On Subscription Page (v0.62.0)
- Login page ka **Subscriptions** button Pricing page kholta hai; **Pricing cards ke baad** ek **Firm / License** section dikhta hai.
- Ye section **protected** hai: non-owner ke liye tab tak locked hai jab tak **Lifetime License Amount paid** karke application nahi kharidi jati.
- **Owner (`admin`) ko ye band nahi** — wo free me firm/license create kar sakta hai.
- DB: `firms.payment_status` (default `unpaid`). Payment hone par `paid` set karna hota hai; tab non-owner bhi allow.
- Server endpoints/rules:
  - `GET /api/license/status` → `{ isOwner, paid, allowed, message }`.
  - `POST /api/admin/firms` → non-owner aur unpaid hone par **403**.
- Client: `loadLicenseStatus()` message/button state set karta hai; `openPricingCreateFirm()` allowed hone par hi `#createFirmModal` kholta hai.
- Ye rule **server-side** enforce hai — client hide karne se nahi chalta.


### 15.13 MANDATORY — Inward Uniqueness Rules (v0.63.1)
- `inward_entries.inward_no` → **globally unique** (index `idx_inward_entries_inward_no`).
- `inward_bales.bale_number` → **repeat allowed across different inward entries / dates**, but **must be unique within one inward entry** (index `idx_inward_bales_inward_bale`).
- Server rejects duplicate inward number / duplicate bale inside same inward with a friendly 400 message.


### 15.14 MANDATORY — Universal Origin-Aware Back Buttons (v0.64.0)
- **Har working card** par do Back buttons: **top-right** (`.card-back-top`) aur **bottom-left** (`.card-back-bottom`), dono ka text `← Back`.
- **Direct "← Back to Home" nahi** — button jis page/menu se card khula hai usi par wapas jata hai (origin-aware).
- Implementation: `viewHistory` stack + `goBack()`; `switchTab()` aur `openAdminControlPanel()` history me origin push karte hain.
- `installCardBackButtons()` har `switchTab()` par + DOMContentLoaded par chalta hai aur purane hardcoded back buttons hata deta hai.
- **Naya card** add karne par ye system automatically lagoo hota hai — alag se back button code NA likhein.
- Ye rule mandatory hai; koi bhi naya page/card is format ka follow karega.
- **Back button dedupe (v0.70.1):** `installCardBackButtons()` sirf innermost `.info-page-card` par buttons lagata hai; wrapper (`#adminControlPanelPage`) skip hota hai. Har call par saare purane `.card-back-btn` hataye jate hain — ek card par hamesha **sirf 2** buttons (top-right + bottom-left).


### 15.15 MANDATORY — Customer Registration Firm Binding (v0.64.1)
- Customer hamesha **logged-in admin ki active licensed firm** se linked hota hai — read-only "Licensed Firm" field me wo firm dikhti hai.
- `prepareCustomerRegistrationFirm()` se firm resolve hoti hai: `currentUser.firmId/firmName` → `/api/firms/active` fallback.
- Create hub se `openCreateTarget('customer')` modal opening se **pehle** ye helper await karta hai; submit par bhi guard hai ki `firmId` kabhi null na jaye.
- Koi bhi naya customer-creation entry point add kare to ye helper zaroor call karein, warna "Active license firm nahi mila" error aayega.

### 15.16 MANDATORY — Database Full Wipe / Fresh Seed Procedure (v0.64.2)
- Kabhi bhi poora DB clear karne se **pehle backup** lein: `database/backups/packing_orbit_before_full_wipe_<timestamp>.db`.
- Server **band** karke wipe karein, phir fresh seed karein, phir server restart karein.
- Wipe order (children first): `inward_bales, inward_entries, ledger_records, ledger_entries, login_logs, auth_sessions, transports, firm_settings, users, firms, nav_menus, system_info` + `sqlite_sequence` reset.
- **Fresh seed required** (auto-seed nahi hai — agar seed na kiya to koi login nahi kar payega):
  1. `users` → `admin` / `admin123`, role `admin`, `is_active=1`, `firm_id=NULL`.
  2. `firms` → Owner ki `Hans Packing Firm`, `license_type='lifetime'`, `license_fee=0`, `amc_fee=0`, `status='active'`, `brand_locked=1`, `brand_name='Packing Orbit'`, `created_by=1`.
  3. `system_info` → app name `Packing Orbit`, current version, industry `Malegaon Powerloom Textile Industry`.
  4. `nav_menus` → `dashboard`.
  5. Unique indexes dobara check karein (CREATE UNIQUE INDEX IF NOT EXISTS db.js me already hai).
- Seed ke baad verify: `POST /api/auth/login` (`admin`/`admin123`, `firmId=1`) SUCCESS hona chahiye.

### 15.17 MANDATORY — Role Fields Locked (v0.64.3)
- **Admin / Employee / Customer / Subscriber** ke DB fields **same as it is** rakhe jaate hain — inka DB me requirement hai, isliye koi column rename/remove/add NA karein.
- `users` table sab roles ke liye common hai, fields (exact order):
  `id, identifier, full_name, role, password_hash, party_name, is_active, created_at, firm_id`.
- Role values: `admin`, `employee`, `customer`. **Subscriber** ka apna alag data table nahi — wo login tab/license purchase flow hai (Sirf license kharidna, app data login nahi).
- Firm-scoped data ke liye `users.firm_id` oracle hai; customer hamesha apni firm se bind.
- Kabhi DB wipe/clean karein to schema untouched chhodna hai — sirf rows clear karein, phir fresh seed (Section 15.16).

### 15.18 MANDATORY — Delete From Admin Panel, Create From Hub (v0.65.0)
- **Delete** sirf **Admin Control Panel** se: Labour table me `Delete`, Customer table me `Delete` (dono confirm dialog ke saath).
- **Re-create** sirf **Create hub** se: `New Labour`, `New Customer` (v0.61.0 single-creation rule).
- Suspend/Activate (`toggle-status`) aur Customer `Edit` bhi Admin panel me hi rahte hain — ye permanent delete se alag hain.
- Server rules:
  - `POST /api/admin/employees/delete` → `{ employeeId }`, admin-only, `role='employee'` hi delete.
  - `POST /api/admin/customers/delete` → `{ customerId, firmId }`, admin-only, **firm-scoped** (doosri firm ka customer delete nahi ho sakta).
  - Dono delete ke saath `auth_sessions` bhi hatate hain (session turant invalid).
- Delete message me hamesha batayein ki naya account Create hub se banana hai.
- Admin (owner) account ka apna delete nahi hai — wipe/seed ke liye Section 15.16 follow karein.

### 15.19 MANDATORY — Data Clear Keeps UI Shell (v0.65.1)
- Jab bhi "sab data clear karo" kaha jaye: **sirf rows/values clear** karein, **UI cards, pages, fields aur empty-state placeholders hatayein nahi**.
- Hamesha **seed intact** rakhein: `admin` user + owner firm — warna login band ho jata hai (Section 15.16).
- Clear hone wale tables: `login_logs`, `auth_sessions`, `inward_bales`, `inward_entries`, `ledger_records`, `ledger_entries`, `transports`, `firm_settings` (plus users/firms sirf tab jab full wipe + reseed chahiye).
- Form fields persistent nahi hote — modals `form.reset()` karte hain; browser me sirf `sessionStorage` auth token hota hai (clear karne par dobara login hoga).
- Verify karte waqt dhyan dein ki verification se naya login_log/session ban jata hai — usse bhi hata dena taaki DB clean rahe.

### 15.20 MANDATORY — Create Hub Tiles = Application Groups (v0.66.0)
- Accounting software ki tarah is app me bhi **Group** ka concept hai — lekin ye **hamare custom application ke according** hain (standard accounting groups jaise Sundry Creditors/Debtors, Bank, Cash, Expenses, Incomes, Loans, Assets se **milte-julte**, par unki jagah hamare apne groups).
- **Create hub (Ledger → Create) ke tiles hi Groups hain.**
- **Current Groups (REMOVED in v0.67.0 — see Section 15.21; pehle ye the):**
  1. **Customer** — tile `New Customer` → customer register (PIN auto-generate, firm-bound).
  2. **Labour** — tile `New Labour` (admin-only) → packing labour/employee.
  3. **Transport** — tile `New Transport` (admin-only) → transporter for Outward.
- Group ka matlab: ye **master category** hain jinke andar entries/ledgers banate hain. Future me Ledger/Voucher development in groups ko reference karegi.
- **Naya Group sirf tab add karein jab user khud batayein** — khud se standard accounting groups (Bank, Cash, Suspense, etc.) add NA karein.
- Naya Group add karne ka tarika: Create hub me naya tile + `openCreateTarget()` mapping (agar modal ho) + is section ki list update + DB fields (Section 15.17) touch NA karein.
- Platform-wide naming: UI me word **"Groups"** Create hub par dikhta hai; tile labels `New <Group>` format me rehte hain.

### 15.21 MANDATORY — Current Groups Removed (v0.67.0)
- User ki instruction par **Customer, Labour, Transport** teeno Groups poori tarah remove kiye gaye:
  - Create hub tiles ❌ · modals/form fields ❌ · Admin panel cards ❌ · JS handlers ❌ · DB rows ❌ · `transports` table ❌ (db.js se bhi).
- **Current Groups list: EMPTY** — ab Create hub khaali hai.
- **Naya Group sirf user ki explicit instruction par add karein** (Section 15.20) — khud se koi group NA banayein.
- `users` table schema **`admin` ke liye zaroori hai**, isliye intact hai; isme customer/employee role ke koi rows nahi hain. Kabhi bhi `users` table drop NA karein.
- Login role tabs (Employees/Customer) ab bhi UI me placeholders ke taur par hain — unke liye koi data/group nahi hai jab tak user naya group na batayein.

### 15.22 MANDATORY — FINAL STATE: Login + Subscription Only (v0.68.0)
> **Ye section sabse aakhri aur sabse up-to-date hai.** Agar purane sections (14, 15.3–15.21) se conflict ho to **isi ko maan liya jayega**.
- **Sirf 2 cheezein fully developed hain:**
  1. **Login page** — role tabs (Admin/Employees/Customer/Subscribers), searchable firm dropdown, FY `YYYY-YY`, Week Start/End (admin pencil), quick-login list, mobile/username + password/PIN, Subscriptions button.
  2. **Subscription / Pricing page** — Lifetime + AMC pricing cards, **Firm / License** section (payment-protected; owner `admin` exempt), contact/quotation link, `createFirmModal`, license certificate modal.
- **Login ke baad ka poora area SIRF PLACEHOLDER hai** — ab 11 placeholder cards: Ledger, Create (Groups), Ledger Edit/Delete, Inward, Outward, Download, Help, Support & Help, Dashboard, Admin Control Panel. **Ledger Entry placeholder v0.74.0 me poori tarah hata diya gaya** (section + sub-menu + JS refs + init function).
- **DB sirf 5 tables:** `system_info`, `users`, `auth_sessions`, `login_logs`, `firms`. Baaki sab tables drop aur `db.js` se unke CREATE statements hata diye gaye.
- **Koi naya feature/card/group tab tak add NA karein jab tak user khud na batayein.** Placeholder ko tab badlein jab user explicit instruction de. **Exceptions: (v0.69.0) Default Group creation — Section 15.23; (v0.71.0) Customer Registration — Section 15.25; (v0.73.0) Employees Registration — Section 15.26; (v0.75.0) New Ledger — Section 15.27; (v0.76.0) Delete Group — Section 15.28; (v0.79.0) Ledger Delete — Section 15.31; (v0.80.0) Inward — Section 15.32.**
- Back-button rule (15.14), accent colours (15.9), badge spec (15.6) ab **sirf tab lagoo honge jab naya card develop hoga** — abhi unka koi working card nahi.

### 15.23 MANDATORY — Default Group Creation in Admin Control Panel (v0.69.0)
- **Access:** sirf **Admin Control Panel → Create Group** sub-menu (admin-only). Koi aur menu/tile se group create nahi (Section 15.24).
- **Field:** **sirf "Group Name"** — koi doosra input/field nahi rakhein.
- DB: `groups` table = `id`, `group_name` (UNIQUE), `created_at` (IST). Koi extra column add NA karein.
- API: `GET /api/admin/groups` (list), `POST /api/admin/groups` `{ groupName }` (create). Duplicate name → friendly error.
- UI: Default Groups card me Group Name input + `Create Group` button + list of created groups.
- Groups khud se seed NA karein — user batayega to admin panel se create honge.
- Ye **Section 15.22 ka single exception** hai: login ke baad yahi ek working card hai, baaki sab placeholder.

### 15.24 MANDATORY — Admin Panel → Create Group Sub-menu (v0.70.0)
- **Sidebar:** `Admin Control Panel` ab **parent menu** hai (chevron ke saath) aur usme **ek hi sub-menu: "Create Group"**.
- Parent par tap = expand/collapse (switchTab nahi — sidebar open rehta hai). Sub-menu par tap = `openCreateGroupCard()`.
- **Overlap rule (mandatory):** Admin panel khulte waqt `protectedDashboard` ke placeholder children **hidden** hone chahiye (`setDashboardChromeVisible(false)`). Sirf `#adminControlPanelPage` dikhega. Home par wapas jane par children wapas visible.
- `showAdminPanel(viewName)` single entry point hai — dono `openAdminControlPanel()` aur `openCreateGroupCard()` isi ko call karte hain.
- Create Group card ka **sirf ek field: "Group Name"** + Create button + groups list (Section 15.23).
- Accent colour: Admin parent `#ef4444`, Create Group sub-menu `#fb7185`.

### 15.25 MANDATORY — Customer Registration Card (v0.71.0)
- **Location:** Admin Control Panel → **Customer Registration** sub-menu (admin-only). Back button origin-aware (Section 15.14).
- **Fields (exact, koi extra field nahi):**
  1. **Customer Name \*** — text box, required — **sabse pehli field** (v0.81.0 amendment).
  2. **Mobile Number (Customer username)** — 10-digit, unique.
  3. **Under** — inline field-dropdown (Section 15.30), A→Z sorted groups list.
  5. **Per Bales Takha \*** — conditional: jab bhi **Under group name me "Quality"** ho (Quality, PC Quality, Cotton Quality, Roto Quality — case-insensitive `includes`); client + server validation required. Toggle **unconditional** option-click + global click par bhi hota hai (handler-independent).
  6. **Password** — required.
  5. Buttons: **Cancel / Back** aur **Register & Generate PIN**.
- PIN **system khud generate** karta hai (6-digit), DB me save hota hai aur admin list me dikh jata hai. PIN manually input nahi hota.
- **Edit / Alter (v0.82.0):** list me har row par **Edit** button → modal (Customer Name, Mobile, Under inline dropdown, Password blank = unchanged). PIN same rehta hai. API: `POST /api/admin/customers/update` `{ customerId, customerName, mobileNumber, underGroupId, password? }` — duplicate mobile / invalid group par friendly 400.
- DB: nayi `customers` table — `customer_name`, `mobile_number` UNIQUE, `under_group_id → groups(id)`, `password_hash`, `pin`, `is_active`, `created_at`. **users table (role fields) ko touch NA karein** (Section 15.17).
- API: `GET /api/admin/customers` (list), `POST /api/admin/customers` `{ customerName, mobileNumber, underGroupId, password }` (register). Missing name / invalid group / duplicate mobile par friendly 400.
- UI rule: Admin panel me ek waqt me **sirf ek card** visible — Create Group ya Customer Registration. Dono ek saath nahi.
- Accent: Customer Registration sub-menu = green `#34d399`.

### 15.26 MANDATORY — Employees Registration Card (v0.73.0)
- **Location:** Admin Control Panel → **Employees Registration** sub-menu (admin-only). Accent amber `#fbbf24`.
- **Fields (exact):**
  1. **Mobile Number (username)** — 10-digit, unique.
  2. **Under** — **native dropdown** (`<select>`) populated from all default groups, **A→Z sorted** client-side (case-insensitive). User ne explicitly native dropdown bataya hai — custom dropdown NA.
  3. **Cancel / Back** aur **Register & Generate PIN** buttons. **Password field NA** (customer registration se alag).
- PIN system auto-generate karta hai (6-digit), DB me save, admin list me "PIN (Admin View)".
- DB: nayi `employees` table — `mobile_number UNIQUE`, `under_group_id → groups(id)`, `pin`, `is_active`, `created_at`. **users table (role fields) untouched** (Section 15.17).
- API: `GET /api/admin/employees` (list), `POST /api/admin/employees` `{ mobileNumber, underGroupId }`. Invalid group / duplicate mobile → friendly 400.
- UI rule: Admin panel me ek waqt me **sirf ek card** visible.

### 15.27 MANDATORY — New Ledger Card (Ledger → Create) (v0.75.0)
- **Location:** Ledger → **Create** sub-menu. Card badge: **"New Ledger"** + small plus icon.
- **Fields (exact):**
  1. **Register Customer \*** — inline field-dropdown (Section 15.30) of **registered customers** — **sabse pehli field** (v0.80.1 amendment).
  2. **Ledger Name** — text box, required.
  3. **Under \*** — inline field-dropdown of all default groups, **A→Z sorted**.
  4. Buttons: **Cancel / Back** aur **Save**.
- Neeche **Created Ledger's table list**: **Customer Name** (mobile chhote gray text me saath) · Ledger Name · Under Group · **Per Bales Takha** · Created (IST).
- DB: nayi `ledgers` table — `ledger_name`, `under_group_id → groups(id)`, `customer_id → customers(id)` (v0.80.1), `created_at`. **users table untouched** (Section 15.17).
- API: `GET /api/admin/ledgers` (list, customer **name** + mobile ke saath), `POST /api/admin/ledgers` `{ customerId, ledgerName, underGroupId }`. Invalid customer/group par friendly 400.
- Back button origin-aware (Section 15.14). Koi naya field khud se add NA karein.

### 15.28 MANDATORY — Delete (Only By Admin) Card (v0.76.0)
- **Location:** Admin Control Panel → **Delete (Only By Admin)** sub-menu (admin-only). Accent red `#f87171`. Prefix/suffix the language given by user.
- **Field (exact):** **Default Group List** — native dropdown of all groups, A→Z sorted. Buttons: **Cancel / Back** aur **Delete**. Koi aur field nahi.
- **MANDATORY verification step:** Delete button par turant server-side check hona chahiye —
  - Tables check: `ledgers`, `customers`, `employees` (sab jo `under_group_id` se linked hain).
  - Koi bhi record mile to group **delete NA karein** aur exact message dikhaayein:
    `Cannot delete "Selected Group Name" because it's assign severals records.`
  - Koi record na mile to hi `DELETE FROM groups` karein.
- Ye check **server-side** hai — client hide/alert se nahi chalta.
- API: `POST /api/admin/groups/delete` `{ groupId }`, admin-only.
- Nayi table jo group ko reference kare to is check list me zaroor add karein.

### 15.29 (SUPERSEDED by 15.30) — Native Selects (v0.77.0)
> **Sabse aakhri aur final dropdown rule.** Purane sections me "custom searchable dropdown", "custom-select", "in-card custom dropdown" jaisi baatein historical hain — **ab invalid**.
- **Poore project me sirf native `<select>`** use hoga — koi bhi custom trigger/options list/full-screen picker nahi.
- Har dropdown us card ke **andar** rahega, width 100%, `class="form-input-plain"`.
- Current native dropdowns:
  1. Login → **Select Firm (Paid License)** (`#firmSelect`)
  2. Login → **Select Financial Year** (`#financialYearSelect`)
  3. Login → **Select Account (Quick Login)** (`#customAccountSelect`, optgroups ke saath)
  4. Customer Registration → **Under** (`#customerUnderSelect`)
  5. Employees Registration → **Under** (`#employeeUnderSelect`)
  6. Delete (Only By Admin) → **Default Group List** (`#deleteGroupSelect`)
  7. New Ledger → **Under** (`#newLedgerUnder`)
  8. Firm/License modal → **License Type** (`#firmLicenseType`)
- **Naya dropdown banate waqt bhi native `<select>` hi banana hai** — custom dropdown code dobara NA likhna.
- Role-based filtering (Quick Account) native options par `hidden`/`disabled` se hoti hai.

### 15.30 MANDATORY & FINAL — Inline Field-Dropdown List (v0.78.0)
> **Ye dropdown ka sabse aakhri aur final rule hai.** Section 15.29 (native `<select>`) aur usse purane saare dropdown notes **invalid** hain.
- **Koi bhi native `<select>` nahi** (OS picker full-screen kholta hai) aur **koi bhi custom full-screen overlay nahi**.
- Har dropdown ka format: field ke **turant neeche**, usi card ke **andar**, usi width me ek **list** dikhti hai — bilkul field-list ki tarah.
- **Reusable component (har card / future card me yahi use karein):**
  - HTML:
    ```
    <div class="field-dropdown" data-field-dropdown="KEY">
      <input type="text" class="form-input-plain field-dropdown-input" id="ID" placeholder="..." readonly autocomplete="off">
      <div class="field-dropdown-list" id="IDList"></div>
    </div>
    ```
  - JS: `initFieldDropdowns()` (DOMContentLoaded par ek baar), `setFieldDropdown(key, options, value, onChange)`, `fieldDropdownValue(key)`, `clearFieldDropdown(key, placeholder)`.
  - Options: `{ value, label, group?, meta? }` — `group` se grouped header (`Admins`, `Packing Labours`) banta hai.
  - CSS: `.field-dropdown-list` absolute, `top: calc(100% + 2px)`, `max-height:190px`, `overflow-y:auto`, card se bahar nahi.
- Current keys: `firm`, `financialYear`, `quickAccount`, `customerUnder`, `employeeUnder`, `deleteGroup`, `newLedger`, `licenseType`.
- **Future me jo bhi naya card/dropdown aaye, usme yehi component use karna hai** — alag se select ya overlay banana mana hai.
- Value submit par `fieldDropdownValue(key)` se leni hai; form reset par `clearFieldDropdown(key)` call karna hai.

### 15.31 MANDATORY — Ledger → Delete Card (v0.79.0)
- **Location:** Ledger → **Delete** sub-menu. Card badge: **Ledger — Delete**.
- **Field (exact):** **Select Ledger** — reusable inline field-dropdown (Section 15.30), list **Created Ledgers** (`ledgers` table) se. Buttons: **Cancel / Back** + **Delete**.
- **MANDATORY check:** delete se pehle server ko `ledger_records` me `ledger_id` dhundna hai. Record mila to ledger **delete NA** karein aur exact message:
  `Cannot delete "Selected Ledger Name" because it's assign severals records.`
- Record na mile to hi `DELETE FROM ledgers` karein.
- Ye check **server-side** hai. **Inward protection (v0.90.1):** `inward_entries` me usi customer ke `customer_code`/`customer_token`/`quality` me ledger name milne par bhi delete blocked. Koi nayi table jo ledger ko reference kare to usse bhi is check me add karein.
- API: `POST /api/admin/ledgers/delete` `{ ledgerId }`, admin-only.

### 15.32 MANDATORY — Inward Card (Transactions → Inward) (v0.80.0)
- **DB requirements (exact):** `inward_at` (IST date+timestamp), `inward_no` (auto, `IN-DDMMYYYY-NNNN`, UNIQUE), `customer_id`, `customer_code`, `customer_token`, `quality`, `bale_numbers` (1–30 multi entry), `total_takha`, `total_bales`.
- **UI fields (v0.83.0 amendment):** Date & Time (readonly, **`DD-MM-YYYY hh:mm:ss AM/PM`** 12-hour, "-" separator) · Inward No. (readonly, `IN-DDMMYYYY-NNNN`) · **Customer Name** (inline dropdown, **created ledgers** se — registered customers se NA) · **Customer Code / Customer Token / Quality** (teeno **inline dropdown lists**, options sirf usi Customer Name ke **assigned Created Ledgers** se, **Ledger ke Under/Group** ke hisaab se filter: Code → group `Customer Code`, Token → group `Customer Token`, Quality → group name me `Quality`. Ledger name hi option hota hai. **Columns se nahi, Group se** — v0.85.0 final rule.) · Bale Numbers (**multiple input boxes**, har box `inputmode="numeric"` — numerical keyboard; 1 se 30 boxes, **har box max 5 digits** (numeric only), **grid me ek line me 3 boxes** (compact inputs, `#inwardBaleRows` par high-specificity CSS — override nahi hota), `+ Add` / `×` remove; **Enter dabate hi agla box khul kar focus hota hai (fast entry)**; live counter `n / 30`) · **Total Takha (readonly, auto = selected Quality ledger ka Per Bales Takha × Total Bales — `recalcInwardTakha()`)** · Total Bales (auto, readonly) · Cancel/Back + Save Inward.
- **Inward table (v0.91.0):** ek hi "Inward" table, har row me **Edit** + **Delete** buttons (alag sub-menu nahi). Edit modal me Inward No/Date readonly, baaki fields editable. API: `POST /api/inward/update`, `POST /api/inward/delete`.
- DB: `inward_entries` (`inward_no`, `inward_at`, `customer_id`, **`customer_name`**, `customer_code`, `customer_token`, `quality`, `total_takha`, `total_bales`) + `inward_bales` (bale numbers alag rows me). `ledgers` me `customer_code`, `customer_token`, `quality` (nullable) — dropdown source. `users` table untouched.
- API: `GET /api/inward/meta` (IST display format + next inward no + customers), `GET /api/inward/ledger-options?customerId=` (code/token/quality options), `POST /api/inward/add`, `GET /api/inward/list` — admin-only. 0 ya 30 se zyada bales par 400.
- Customers abhi `customers` table se aate hain (mobile_number = username).
- Ye card bhi origin-aware back (15.14) aur universal card format follow karta hai.

### 15.33 MANDATORY — Field Table Below Every Card (v0.86.0)
> **Poore project ke liye hamesha ke liye rule.** Koi bhi naya card banana ho to ye rule ignore nahi karna.
- **Har card ki jitni bhi fields hain (aur aage jo bhi fields aayengi), usi card ke neeche ek table honi chahiye** — column order card ke fields ke according.
- Table header me card ki fields + `Created (IST)` (jahan timestamp relevant ho).
- Table body card load/database se populate hota hai; empty state me placeholder row dikhein.
- **Table scope (v0.90.0):** **Complete Default Group ke saare group-wise tables sirf Ledger → Create** card ke neeche. Inward card ke neeche **sirf ek flat table**, heading **"Inward"**. Ledger Delete aur doosre cards me group tables nahi.
- **Group-wise (sirf Ledger Create ke liye, v0.88.0):** jis card ka record kisi **Default Group (Under)** se linked ho, uski table **ek combined table nahi** — har group ke liye alag table, heading = group name, columns = card fields. Generic renderer `buildGroupTables(container, groups, rows, groupOf, headers, cellValues, headersForGroup, cellsForGroup)` use karein. **Per Bales Takha column sirf un group tables me jinka group name `quality` se match ho (Quality, PC Quality, Cotton Quality, Roto Quality) — doosri tables me ye column nahi.** Ledger Create/Delete → `under_group`; Inward → customer ka `under_group`.
- Password/PIN jaisi sensitive fields dikhaane ho to **mask** karke dikhaayein (e.g. `••••••`) — raw password kabhi na dikhaayein. PIN admin-visible hai, password mask.
- Kisi bhi card me naya field add karein to uski column table me bhi add karein — aur API se value bhi bhejein.
- Current coverage:
  1. Create Group → Group Name, Created
  2. Customer Registration → Name, Mobile, Under, Password(mask), PIN, Action
  3. Employees Registration → Mobile, Under, PIN
  4. Delete Group → Group Name, Created
  5. New Ledger → Customer, Ledger Name, Under, Created
  6. Ledger Delete → Customer, Ledger Name, Under, Created
  7. Inward → Date/Time, Inward No, Customer Name, Code, Token, Quality, Total Takha, Total Bales, Bale Numbers

### 15.34 FOUNDATIONAL & MANDATORY — Default Group = Head (Tally Model) (v0.90.2)
> **Ye poore Packing Orbit DB design ka的基本原理 hai.** Koi bhi naya table/field/card isse violate nahi karna.
- **Default Group = Head / Header** (Tally-style). Jaise Tally me har Ledger kisi **Head/Group** ke under create hota hai, waise hi Packing Orbit me har **Ledger, Customer aur Employee** kisi Default Group (Under) ke under create hota hai.
- **Poora DB schema isi model ke around bana hai aur aage bani hoga:**
  - `groups` = master Head table.
  - `customers.under_group_id` — NOT NULL
  - `employees.under_group_id` — NOT NULL
  - `ledgers.under_group_id` — NOT NULL
  - `inward_entries` → customer/ledger ke through Head se linked (blueprint: customer_code, customer_token, quality = ledger names, jo Head ke under hain).
  - `ledger_records.ledger_id` → ledger → Head.
- **Koi bhi record bina Head ke exist nahi karega** — naya master/data table banate waqt Head reference (direct `under_group_id` ya ledger ke through) zaroori hai.
- Head hi decide karta hai:
  1. card ki **group-wise table** (har Head ki apni table),
  2. **conditional fields** (Quality Head → Per Bales Takha),
  3. **dropdown filters** (Code/Token/Quality lists usi Head ke ledgers se),
  4. **delete protection** (Head ya uske under ka record ho to delete blocked).
- Kabhi bhi kisi entity ko "free-floating" (Head ke bina) na banayein.

### 15.35 MANDATORY — Inward Badge Image + Direct WhatsApp Share (v0.97.0)
- Har inward row me **Share Badge** button — customer contact search kiye begair image directly uske WhatsApp chat me jaati hai.
- Badge image: **638×1011 px portrait PNG, 300 DPI** (`pngWithDpi()`), white background, dark-green header + full-width footer, 200px black QR, T&C, real `signature.jpg`, rectangle red ink stamp.
- APK native bridge: `window.PackingOrbitNative.shareImageToWhatsApp(base64, phone, '')` → `jid = <digits>@s.whatsapp.net` + `EXTRA_STREAM`, package `com.whatsapp`.
- Phone source: inward entry ka `mobile_number` (10-digit ya 91-prefixed). Web fallback `navigator.share` with image file; **koi caption nahi, download nahi**.
- Badge cyan patch label **"Total Bales"** (count), bale numbers sirf hollow boxes me ek dafa — duplicate print nahi (v0.97.1).
- Entry/cache: `inwardEntryCache` list se set hona chahiye, warna share nahi chalega.
- Naye data fields aaye to badge function ko `badgeBales()` jaise helpers se adapt karein — purane field names (`party_name`, `mobile`, `token`) map karlein.

### 15.36 MANDATORY — Admin Registration Card (v0.99.0)
- **Location:** Admin Control Panel → **Admin Registration** sub-menu (admin-only).
- **Fields:** Admin Name, Mobile Number (username, 10-digit), Password — buttons Cancel/Back + **Register & Generate PIN** (PIN auto 6-digit, `users.pin` me store, admin table me "PIN (Admin View)").
- **Table (Section 15.33):** Admin Name · Mobile (Username) · PIN (Admin View) · Status.
- API: `GET /api/admin/admins` (list), `POST /api/admin/admins` `{ adminName, mobileNumber, password }` — admin-only, unique mobile.
- DB: `users` table me `role='admin'`, `full_name`, `password_hash` — koi nayi table nahi.
- **Existing admin hamesha rahega** — naya admin add karne se purana admin nahi hat jata.

### 15.37 MANDATORY — Login Quick Accounts (v1.0.0)
- Login card ke quick-account list me **saare active admins** dikhte hain — `GET /api/public/admins` se dynamic load (`loadQuickLoginOptions()`). Ye sirf `identifier` + `full_name` deta hai; **password/PIN kabhi expose nahi**.
- Purane demo accounts (`admin1`–`admin5`, employee mobiles) **hata diye gaye** — dobara add NA karein.
- Naye admins user **Admin Control Panel → Admin Registration** se khud create karega — wo apne aap quick-login list me aa jayenge.
- Main admin (`admin`) ka password `admin123` auto-fill; baaki admins ka password manually type hota hai.
- Login page par mobile/username field se koi bhi registered identifier manually type karke login kiya ja sakta hai.

### 15.38 MANDATORY — Admin Control Panel Access (v1.0.2)
- **Admin Control Panel aur uske saare sub-menus/cards/functions sirf `role === 'admin'` ke liye.** Employee/Customer/Subscriber ko ye panel dikhega bhi nahi.
- Client guards: `syncAdminNavItem()` (nav item remove), `openAdminControlPanel()`, `showAdminPanel()`, `switchTab('adminControlPanel')`, aur har sub-menu opener.
- Server guards: har `/api/admin/*` endpoint par `if (!authUser || authUser.role !== 'admin')` → 403. Sirf `/api/public/admins` public hai (login quick-list ke liye, usme password/PIN nahi).
- Ye rule kabhi relax NA karein — koi bhi naya admin card/API banaye to pehle role check lagayein.

### 15.39 MANDATORY — Employees Registration + Login Active (v1.0.4)
- **Admin Control Panel → Employees Registration** card active hai: Mobile Number (username) + Under (inline dropdown) + **Register & Generate PIN**.
- Register karne par:
  1. `employees` table me entry (mobile, under_group, pin),
  2. `users` table me **`role='employee'`** login account — `password_hash = generated PIN`.
- Employee login: **Mobile Number + generated PIN**, tab **Employees**.
- Public API `/api/public/employees` quick-login list ke liye — **PIN/Password kabhi expose nahi**; user PIN manually type karta hai.
- PIN admin ko table me "PIN (Admin View)" me dikhta hai.
- **Submit handler (v1.0.5):** sirf mobile + Under validate karein — koi bhi doosre card ka variable (jaise `customerName`) yahan reference NA karein, warna ReferenceError se button kaam band ho jata hai.

### 15.40 MANDATORY — Strong PIN Generation (v1.0.6)
- Saare auto-generated PINs **strong** honi chahiye: **12 characters**, kam se kam 1 uppercase, 1 lowercase, 1 digit, 1 special character.
- Generator: `generateStrongPin()` — `crypto.randomInt` se random pick + Fisher-Yates shuffle. Kabhi bhi simple 6-digit numeric PIN NA banayein.
- Customer / Employee / Admin registration sab isi function ka use karte hain.
- PIN DB me store, admin table me "PIN (Admin View)" me dikh jati hai; user login me mobile + PIN type karta hai.
- Old 6-digit PINs (pehle banaye gaye) apne aap strong nahi hote — zarurat ho to admin unhe re-register/edit kare.

### 15.41 MANDATORY — Customer Login (v1.0.7)
- Customer Registration par `customers` table ke saath `users` me **`role='customer'`** account banta hai (`firm_id=1`), **mobile + generated strong PIN** se login.
- Login endpoint **password ya PIN** dono accept karta hai.
- Customer tab ke quick-login list ke liye `/api/public/employees` ki tarah `/api/public/customers` — **PIN/Password kabhi expose nahi**.
- Customer **firm-bound** hai — doosri firm select karne par login block.
- Ek mobile number `users` me unique hai — agar koi mobile employee/admin ke liye already use ho to customer registration us mobile se block hoti hai.

### 15.42 MANDATORY — Outward Card (v1.1.0)
- **Transactions → Outward** card Inward ka exactly same blueprint follow karta hai.
- Fields (v1.2.0): Date & Time + Outward No + Customer Name (as-is); phir **Customer Code / Token / Quality / Bale Numbers** — sab **ussi selected Customer Name ke Inwarded-only** values ke inline dropdowns (doosre customer ke records nahi) (Bale Numbers multi-select); **Total Takha** auto formula; **Total Bales** selected bales count; **Transport / Tempo Numbers / Transport Hammal** — Ledger-created records ke inline dropdowns.
- Table: heading **"Outward"**, row ▶ expand/collapse, **Edit / Delete** actions, amber colour strip separator.
- DB: `outward_entries` (`transport`, `tempo_number`, `transport_hammal` ke saath) + `outward_bales`. APIs: `/api/outward/meta`, `/ledger-options`, `/add`, `/update`, `/delete`, `/list` — admin + employee.
- Share Badge feature abhi **sirf Inward** ke liye hai; Outward me nahi.

### 15.43 MANDATORY — Default Masters (v1.3.0)
- System ke do fixed Default Masters hain: **Inward Group** aur **Outward Group**.
- Ye `groups` table me DB seed se auto-create hote hain — kabhi remove/delete NA karein.
- Admin Control Panel → **Default Masters** card in dono ko table me dikhata hai (Master Name · Created IST).
- **Create Group** card me Group Name ke baad **Default Master \*** inline dropdown (sirf Inward Group / Outward Group) — har naya group kisi master ke under create hota hai (`groups.default_master`). Purane groups me value `—` dikhti hai.
- Ye Masters accounting-style Heads ki tarah hain — future me Inward/Outward ke group-level reports inhi se link honge.

### 15.44 MANDATORY — App Auto-Starts Server (v1.4.0)
- User ko baar baar server manually start nahi karna — **app tap karte hi** Termux:Tasker ke through server start ho jata hai.
- `MainActivity.onCreate()` → `startServerViaTermux()` → `FIRE_SETTING` broadcast to `com.termux.tasker.FireReceiver`.
- Script `packing_orbit_start_server.sh` (`~/.termux/tasker/` me) — idempotent (`pgrep` check), `nohup node server/index.js`.
- One-time device setup zaroori: Termux + Termux:Tasker installed, RUN_COMMAND permission granted to app, script copied, Termux storage permission ON, battery optimization OFF for Termux.
- Ye native code hai — APK rebuild required.

### 15.45 MANDATORY — Group Edit / Alter (v1.4.1)
- Admin Control Panel → Create Group card ki table me har row par **Edit** button.
- Edit modal: **Group Name** + **Default Master** (inline dropdown: Inward Group / Outward Group).
- API: `POST /api/admin/groups/update` `{ id, groupName, defaultMaster }` — admin-only, duplicate check, valid master, created_at unchanged.
- Delete Group card ki table me Edit nahi — sirf Create Group card me (v1.4.1 rule).

### 15.46 MANDATORY — Ledger Edit / Alter (v1.4.2)
- Ledger → Create ki group-wise table me har ledger row par **Edit** button.
- Edit modal: Register Customer, Ledger Name, Under (inline dropdown), **Per Bales Takha** (sirf Quality group ke liye dikhta hai).
- API: `POST /api/admin/ledgers/update` `{ id, customerId, ledgerName, underGroupId, perBalesTakha? }` — admin-only; created_at same rehta hai.
- Ledger → Delete card me Edit nahi — sirf Create card me.

### 15.47 FOUNDATIONAL — Two Logical Databases: Inward & Outward (v1.4.3)
- Project ke **do main Database** hain — **Inward** aur **Outward** — ye **logical grouping** hai (ek hi `packing_orbit.db` file).
- **Inward Database** = `groups.default_master = 'Inward Group'` wale saare groups.
- **Outward Database** = `groups.default_master = 'Outward Group'` wale saare groups.
- Koi group bina master ke nahi — naya group Create Group card se hi banta hai aur usme Default Master chunna zaroori hai (Section 15.43).
- Har future feature/card/table ko in dono databases me se kisi ek se link karna hota hai — dono ko mix NA karein.
- Default Masters card me dono databases ka group-count summary dikhta hai.

### 15.48 MANDATORY — Inward Card: sirf Inward Database values (v1.5.0)
- Inward card me **Date & Time** aur **Inward No.** auto fields hain — in par koi master filter nahi.
- Baaki **har field ki inline dropdown** sirf **Inward Database** (`groups.default_master = 'Inward Group'`) se values degi:
  - Customer Name → sirf **Inward-master ledgers** (`/api/admin/ledgers` me `under_master = 'Inward Group'`) se banta hai — Outward master ki ledger (jaise Mahalaxmi Transport / Transport) kabhi nahi.
  - Customer Code / Customer Token / Quality (aur future fields) → sirf Inward-master groups ki ledgers.
- Outward Database ki koi value Inward card me kabhi nahi aayegi.
- APIs: `GET /api/inward/meta`, `GET /api/inward/ledger-options?customerId=` — dono `default_master = 'Inward Group'` filter lagate hain.
- Inward entry **Edit modal** ka Customer dropdown bhi sirf Inward Database customers dikhata hai (`/api/admin/customers` ka `under_master` field).

### 15.49 MANDATORY — Outward Card: sirf Outward Database values (v1.5.3)
- **Outward Customer Name** dropdown sirf **Outward Database** (`groups.default_master = 'Outward Group'`) ke customers/ledgers dikhati hai — Inward-master ledgers (jaise Rajkamal, Faizan Seth) yahan kabhi nahi.
- **Transport / Tempo Numbers / Transport Hammal** sirf Outward-master groups ki ledgers se.
- **Code / Token / Quality / Bale Numbers** sirf us selected Outward customer ke Inwarded records se; customer select karne se pehle ye khali rahte hain — kisi bhi doosre customer ki inward ledger value default me list nahi hoti.
- Outward Edit modal ka Customer dropdown bhi isi rule ko follow karta hai.
- APIs: `/api/outward/meta`, `/api/outward/options`, `/api/outward/ledger-options` — sab Outward-master filter lagate hain.

### 15.50 MANDATORY — Outward cascading inline dropdowns (v1.5.4)
- Outward card me Inward saved records par depend karne wali **har field** apni inline dropdown list sirf **pichhle selected field ke records** se dikhayegi:
  1. Customer Name (Outward master) →
  2. Customer Code = us customer ke `inward_entries.customer_code` →
  3. Customer Token = us customer + selected code ke `inward_entries.customer_token` →
  4. Quality = us customer + code + token ke `inward_entries.quality` →
  5. Bale Numbers = us customer + code + token + quality ke `inward_bales` (multi-select).
- Koi pichhla field badle to uske baad wale sab dropdowns clear ho kar dobara load hote hain.
- Per Bales Takha selected quality ke Inward record se aata hai; Total Takha aur Total Bales auto.
- Transport / Tempo Numbers / Transport Hammal Outward-master ledgers se (Inward se independent).
- API: `GET /api/outward/options?customerId=&code=&token=&quality=` — cascading filters.

### 15.51 MANDATORY — Outward Customer→Quality: Inward-master ledgers (v1.5.5)
- Outward card me shuru se **Customer Name, Customer Code, Customer Token, Quality** — ye chaar inline dropdowns **sirf Inward Master (`groups.default_master = 'Inward Group'`) ke Default Groups ki Ledgers** se bharte hain:
  - Customer Name → Inward-master ledgers ke customers (ek customer ek hi baar).
  - Customer Code → `Customer Code` group ki ledgers.
  - Customer Token → `Customer Token` group ki ledgers.
  - Quality → Quality wale Inward groups ki ledgers; Per Bales Takha ledger ke `per_bales_takha` se.
- **Bale Numbers** apni jagah **Inward saved records** (`inward_entries` + `inward_bales`) se aate hain — selected customer/code/token/quality ke mutabiq.
- Transport / Tempo Numbers / Transport Hammal Outward-master ledgers se (15.49).
- Note: Section 15.49 ka "Outward Customer Name sirf Outward master" wala hissa **superseded** — ab Customer Name Inward-master ledgers se.

### 15.52 MANDATORY — Outward Badge (Red Header) (v1.5.6)
- Inward badge ka exact blueprint, lekin **red theme** (`#7f1d1d` header/footer) — title **OUTWARD ENTRY**.
- Badge me: Outward No, Date & Time, Customer, Mobile, Customer Code, Token, Quality, Transport, Tempo, Hammal, Bale Numbers (boxes), Total Bales, Total Takha, QR (outward + transport data), signature, official seal, outward T&C.
- Image: PNG **638×1011**, **300 DPI** metadata.
- Outward table me **Share Badge** button — image direct customer WhatsApp chat me attach (native bridge `shareImageToWhatsApp`), web par `navigator.share`.
- Mobile number `/api/outward/list` se aata hai.
- Note: Section 15.42 ka "Share Badge abhi sirf Inward ke liye hai" **superseded**.

### 15.53 MANDATORY — App launch aur local server dependency (v1.5.7)
- APK ke web assets local hain, par **saare `/api/` calls phone par chal rahe Node server (`127.0.0.1:3000`)** par jaate hain — server band = app ka data load nahi hota.
- Auto-start priority: **direct Termux RUN_COMMAND** → **Termux:Tasker FIRE_SETTING** fallback.
- One-time setup (user): Termux → Settings → **Allow External Apps** ON. Tasker install ho to wo bhi chalega.
- Startup script: `/sdcard/Download/packing_orbit_start_server.sh` → `~/.termux/tasker/` (Tasker fallback ke liye).
- UI: server ready hone tak **Server Boot overlay**; timeout par message + **Retry** (dobara native server-start + poll) aur **Open Termux** buttons. Native bridge: `startServer()`, `openTermux()` (Termux Settings kholta hai). JS `focus`/`visibilitychange` se auto retry (native onResume hata diya gaya — GitHub build failure se bachne ke liye).
- Server manually bhi start ho sakta hai: `cd "/sdcard/Download/Project/Packing Orbit" && node server/index.js`.

### 15.54 MANDATORY — Inward Delivery Status (v1.6.0)
- `inward_entries.status` column hota hai (default `In Stock`).
- Status Outward saved records se automatic calculate hota hai — customer_id + bale_number match:
  - **Delivered to Transport** — inward entry ki saari bales kisi outward record me hain.
  - **Partially Delivered** — kuch bales outward me hain.
  - **In Stock** — koi bale outward me nahi (abhi firm premises me maujood).
- Sync: outward add/update/delete ke turant baad, `/api/inward/list` par, aur server startup par.
- Inward table me Status **last data column** (Bale Numbers ke baad, Action se pehle) coloured badge ke saath; expand detail me bhi dikhta hai.
- Outward delete karne par status wapas `In Stock`/`Partially Delivered` ho jata hai.
- Inward Edit modal ke **Close / Cancel / Save** sab `closeEditInwardModal()` use karte hain — ye helper zaroori hai (v1.6.2 me add).

### 15.55 MANDATORY — Outward dropdown: sirf undelivered bales (v1.6.1)
- Outward **Bale Numbers** inline multi-select me sirf woh bales dikhte hain jo abhi tak kisi outward record me **delivered nahi** hue.
- Filter **bale level** par hai (`NOT EXISTS` se outward_bales + outward_entries), isliye partially-delivered inward entry ki baqi bales bhi dikhti hain.
- Filter hamesha **selected Customer Name** ke andar hota hai — doosre customer ke In Stock bales kabhi list nahi hote.
- Code → Token → Quality cascade bhi isi filtered list par lagta hai.
- API: `GET /api/outward/options?customerId=&code=&token=&quality=` me `bales` aur `allBales` dono filtered.

### 15.56 MANDATORY — Godown Confirm → Packing Order (v1.7.0)
- Har Inward record (naya ya purana) ko **Admin** manually godown arrival confirm karta hai — Inward table ke Action me **Confirm Godown** button.
- Confirm ke baad `inward_entries.godown_confirmed = 1`, `godown_confirmed_at`, `godown_confirmed_by` save hote hain; button hat jata hai aur detail me Confirmed dikhta hai.
- **Employees** ko **Transactions → Packing Orders** page par confirmed inward records ki bales "Bales to Pack" ke taur par dikhti hain.
- Packing Order me sirf woh bales hain jo abhi tak kisi outward me delivered nahi hain; fully delivered (`Delivered to Transport`) records list me nahi aate.
- APIs: `POST /api/inward/confirm-godown` (admin-only), `GET /api/packing-orders` (admin + employee).
- Employee ko Packing Orders **Dashboard par bhi** dikhte hain (login ke turant baad) — Transactions menu ke alawa.
- Ye Inward aur Outward ke beech ka workflow gap hai — goods godown me aane ki admin confirmation ke bina koi Packing Order nahi banta.

### 15.57 MANDATORY — Packing Order bale pack / red lock (v1.8.0)
- Employee Packing Orders me kisi bhi record ki row tap karke us record ko select karta hai.
- Selected record ki **saari bales table ke upar** bade, bold boxes me dikhti hain.
- Jab employee ek bale pack kare: us bale ka box tap karta hai → box **full red** ho jata hai aur **🔒 lock** ho jata hai (dobara tap se unlock nahi hota).
- Ye state DB me `inward_bales.packed / packed_at / packed_by` me save hoti hai — app reload ke baad bhi locked rehti hai.
- Progress `Packed x / y` dikhta hai; sab pack hone par `Sab bales pack ho gayin ✅`.
- APIs: `GET /api/packing-orders` (bales + packed state), `POST /api/packing-orders/pack` {id} (admin + employee).
- Sirf godown-confirmed records dikhte hain; delivered bales list me nahi.

### 15.58 MANDATORY — Outward built from Packed Records (v1.9.0)
- Outward aur purana Inward integration **hataya gaya** — abOutward card ke top fields inward dropdowns se nahi aate.
- Outward page par **Packed Records (Packing Orders)** table dikti hai: admin transport aane par yahan dekhta hai kaunsi bales packed hain.
- Kisi packed record ki row select karte hi ye sab **automatically fill** hote hain: Customer Name, Customer Code, Customer Token, Quality, Total Takha, Total Bales, Bale Numbers.
- Admin sirf neeche ke **Transport / Tempo Numbers / Transport Hammal** inline dropdowns se chunata hai; phir Outward save hota hai.
- API: `GET /api/outward/packed-orders`; `POST /api/outward/add` me `sourceInwardId` + `baleNumbers` (sirf packed bales) + transport details bheje jate hain. Server top fields khud derive karta hai.
- `outward_entries.source_inward_id` se outward ↔ inward link save hota hai; outward list me source Inward No dikhta hai.
- Outward save ke baad inward status auto `Delivered to Transport` ho jata hai.

### 15.59 MANDATORY — Outward trip-wise bale selection (v1.10.0)
- Transport 2 ya 3 trips me bales le sakta hai — admin ko bhi employee packing wala **bold bale box** UI dikhta hai.
- Packed record select karne par sab bales boxes me dikhti hain; admin **apni pasand ki / random bales** tap karke current trip ke liye select karta hai.
- Total Bales aur Total Takha selected bales ke hisaab se auto update.
- Save ke baad jo bales outward me gayi, un boxes ko **full red + 🔒 lock** dikhaya jata hai (agale trip me select nahi ho sakti).
- Server sirf packed **aur pehle se na-bheji-gayi** bales allow karta hai — dobara bhejne par error.
- `GET /api/outward/packed-orders` me `locked` flag isi kaam ke liye hai.

### 15.60 MANDATORY — Outward merged trip badge (v1.11.0)
- Har trip ka alag badge **nahi** — ek packed record ka **ek hi Outward badge** banta hai.
- Badge me "Trip-wise Bales (same badge)" section hota hai: har trip ki apni **date & time** + Outward No line, aur us trip ki bales bold boxes me.
- QR me bhi saare trips ka detail (trip no, date/time, bales) hota hai. Trip 1/2/3 ke bale boxes **bade/visible** rakhe jate hain (compact nahi). Har badge (trip mode bhi) ka red brand footer "Original Brand - License Protected" hota hai. Outward T&C me se purane 2, 3, 7 hata diye gaye hain — baqi 1-4 sequential hain; Inward T&C unchanged. Space **Total Bales + Total Takha** ko ek hi line me compact karke banaya jata hai (left amber, right red) — 3 trips ke baad bhi overlap nahi.
- Share Badge button ab **sirf Completed Trips** table me hota hai (active Packed Records table se hata diya gaya).
- Har badge share ka count DB me `inward_entries.badge_share_count` me save hota hai — Completed Trips table me "x baar" aur last shared (by/at) dikhta hai. Sirf Admin share kar sakta hai (`POST /api/outward/badge-share`). Jin badges ka `share_count = 0` hai unke saath **red filled circle blink** karta hai; share hote hi dot hat jata hai.
- Fully delivered records ke liye bhi merged badge available rehta hai (`/api/outward/packed-orders` me `trips` ke saath).
- Jin records ki `packed_count = 0` ho gayi ho (sab bales trip me chali gayi), woh **Packed Records table se clear** ho jati hain — DB se kabhi delete nahi; unhe **Completed Trips — Badge** table me badge ke liye rakha jata hai.

### 15.61 MANDATORY — Trip badge correctness (v1.15.0)
- Badge ki trips sirf usi **customer** ki outward entries hoti hain jo source inward record ka customer hai (`o.customer_id = inward.customer_id`).
- Ek bale number badge me **ek hi dafa** dikhta hai — cross-trip dedupe (do baar delivered dikhna bug hai).
- Badge header me trip mode par **Inward No** dikhta hai; har trip line me us trip ka Outward No + date/time + bales.
- Outward add me duplicate bale numbers dedupe hote hain; already-delivered bale dobara allow nahi.

### 15.62 MANDATORY — Outward delete reversible (v1.16.0)
- Outward record delete karna **permanent data loss nahi** hai — inward record, packed bales aur godown confirmation DB me safe rehte hain.
- Delete ke turant baad bales **unlock** ho jati hain aur **Packed Records (Packing Orders)** table me wapas dikhti hain; inward status wapas `In Stock` hota hai.
- Delete confirmation aur success message me ye clarity dikh jati hai.
- UI refresh: outward list + packed orders + inward list teeno reload hote hain.
- Inward record ka delete **permanent** hota hai (apni bales ke saath) — ye alag case hai.

### 15.64 MANDATORY — Record select par auto-scroll (v1.16.1)
- Outward page ki Packed Records table me koi bhi record select karte hi page **smooth auto-scroll** karke bale numbers selection grid par ruk jata hai.
- User ko manually niche scroll karne ki zarurat nahi — turant bale boxes tap kar sakta hai.

### 15.65 MANDATORY — Dashboard Inward quick card (v1.17.2)
- Dashboard par sabse pehle **Inward** quick-access card hota hai (admin-only).
- Card ka toggle **default OFF** hota hai; user tap kare to hi inward table dikhti hai.
- Card par **Confirm Inward (N pending)** button tab **blink** karta hai jab koi inward record godown-confirmed na ho; table me bhi **sirf pending records** dikhte hain.
- Sab confirm hone par table **clear** ho jati hai (DB se delete nahi) aur button **"Waiting..."** ho jata hai (blink band). Nayi inward aate hi 10s poll se wapas "Confirm Inward (N pending)" + blink.
- Button tap karne par **sirf saved records ki table** dikhti hai (poora Inward card nahi) — toggle on + table par scroll. Table me har pending row ka apna **Confirm** button hota hai — seedha wahi record confirm hota hai.
- Confirm/list refresh ke baad card khud update hota hai.

### 15.66 MANDATORY — Card Back buttons (v1.18.0)
- Har card par **sirf ek** centrally wired **Cancel / Back** button hota hai (top-right) — bottom/duplicate buttons nahi, overlap/placeholder nahi.
- Saare **Cancel / Back** buttons aur card back buttons `wireBackButtons()` se centrally `goBack()` par wired hote hain — kisi bhi doosri jagah listener nahi. `switchTab()` har baar buttons recreate karta hai, isliye `installCardBackButtons()` ke andar hi `wireBackButtons()` chalao — naye buttons kabhi unwired na rahein.
- `goBack()` origin-aware history use karta hai; stale ya khud wali entry skip karke Home par fallback.
- Wrapper cards (jinme doosra card ho) aur Pricing page par additional injected back button nahi.

### 15.67 REMOVED — Dashboard Quick Access cards (v1.20.0)
- Dashboard par **sirf teen** quick cards hote hain — 4th "Dashboard" placeholder card hataya gaya hai. Order me: **Inward — Quick Access**, **Packing Orbit — Quick Access**, **Outward — Quick Access** — sab compact.
- Dashboard quick cards par koi injected Cancel/Back button nahi (overlap nahi). Har card ka toggle default OFF; tap par hi table dikhti hai (toggle ke paas "Show" label). Blink button par scrollIntoView "nearest" — screen bahar nahi. Bale panel/table compact, quick card me 10 bales tak + "+N aur bale". Teeno quick tables bilkul wahi base .table-responsive + .data-table use karti hain jo full transaction tables use karte hain — koi alag override nahi. Same scroll, same font, same spacing. Card header me color-coded badge + live summary pill (pending count / All clear) hoti hai. Sab blink buttons bade, bold aur red hote hain. Dashboard ke teeno cards vertically center me hote hain.
- Inward: pending confirmation par **Confirm Inward (N pending)** blink + per-row Confirm.
- Packing Orbit: pending packing orders par **Pack Now (N pending)** blink; bale selection panel Cancel/Back se minimize.
- Outward: badge share pending (share_count=0) par **Share Badge (N pending)** blink (admin).

### 15.68 MANDATORY — Dashboard header + blue Quick Access button (v1.20.1)
- Common top header hi page ka header hai — Dashboard page me alag heading nahi. Blinking firm/license strip aur Quick Access button `#headerBelowStrip` me hote hain jo common header ke turant baad aata hai (footer me nahi).
- Us common header ke **turant neeche** blinking firm/license strip hoti hai.
- Blinking strip ke **turant neeche left aligned blue Quick Access button** hota hai.

- Uske baad **left aligned solid blue "Quick Access" button** hota hai — aage is button se quick cards ek-ek karke develop honge.

### 15.69 MANDATORY — Common Quick Access shell (v1.20.5)
- Blue Quick Access button ke neeche `#quickAccessCards` container hota hai.
- Saare Quick Access cards ek hi reusable `buildQuickAccessCard(cfg)` builder se bante hain: badge, summary pill, toggle (default OFF) + Show label, title, subtitle, optional blinking action button, aur common `.table-responsive/.data-table` table (full transaction tables jaisi UI).
- `setQuickCardSummary(cardId, text)` se summary live update hoti hai. Card refresh par **remove/recreate nahi** hota — same jagah update hota hai. Teeno cards pehle hi `initQuickAccessCards()` se **fixed order** me bante hain aur har card ka fixed slot (235px) hota hai — isliye position/order kabhi shift nahi hote. Outward card saare records dikhata hai; sirf pending share par blink. Row Share ab record object seedha bhejta hai (`shareOutwardRecord`) — cache index mismatch nahi; jiska abhi trip nahi hua uska Share button chhupa hota hai.
- Cards is order me: **Inward Quick Access** (green header), **Packing Orders Quick Access** (dark purple header), **Outward Quick Access** (dark orange header). Har card ke pending + row action buttons ab chhote `qa-blink-chip` pills hain — top-right **Logout button ke exact size** (padding 0.35rem 0.75rem, radius 6px, font 0.75rem/600) — text `Confirm (N)` / `Pack Now (N)` / `Share Badge (N)`, header color background, soft opacity blink. Chip **left aligned**. ON/OFF toggle heading ke saath rehta hai aur **poora card** collapse/expand karta hai — OFF par sirf heading + toggle dikhte hain, khali jagah nahi. — sirf confirmation-pending records; per-row Confirm button; summary/action blink. Future cards (Packing Orders / Outward) isi shell par ek-ek karke develop honge — alag styling nahi.

### 15.70 MANDATORY — Reports menu (v1.22.0)
- Left sidebar me **Transactions** aur **Admin Control Panel** ke beech **Reports** parent menu hota hai.
- Reports ke do sub-menu hain: **Complete Statement** aur **Customer's Statement**.
- Dono menu admin + employee ko dikhte hain; har sub-menu apna page kholta hai. `renderAppUI()` ke end me `syncReportsNavItem()` chalta hai — login ke turant baad menu dikhta hai.
- Pages abhi structure/table ke saath taiyar hain — unka data aage develop hoga.

### 15.71 MANDATORY — Report PDF format (v1.26.5)
- **MANDATORY:** E-Statement ki dono tables (Inwarded / Outwarded) hamesha **Ascending Date** wise sorted hoti hain — purani date upar, nayi date neeche; same date par record id ascending.
- Saare reports **A4 size** par bante hain with **15mm fixed margins** chaaron taraf.
- Report ke **pahele page** ke header me **license paid firm ka naam + address** (city/mobile/GSTIN) hota hai.
- Har report do parts ko merge karta hai: **Part 1 — Inwarded Data** (inward DB/table) aur **Part 2 — Outwarded Data** (outward DB/table). Statement ke **do parts** hote hain: **Part 1 Inward** (Date dd-mm-yyyy, Inward No, Customer Name, Customer Code, **Customer Token**, Quality, Bale Numbers) aur **Part 2 Outward** (Date dd-mm-yyyy, Outward No, Customer Name, Transport, Trips detail — kaunsi trip mein kaunse bales). Aakhri me **Balance**: Total Inwarded Bales - Total Outward Bales (tripwise count). Header line patli (0.25mm); section titles **Inwarded Data** / **Outwarded Data** dark grey, font 8 bold; table heading ke turant neeche (1.5mm gap); table ke bahar saari line spacing aadhi (0.5); top margin 0.35 inch; PACKING ORBIT aur E-Statement top level, Firm Name + E-Statement 1.0 line neeche, Mobile/GSTIN aur subtitle 0.50 line spacing par — font height ke hisaab se clear baselines taaki text overlap na ho; table header ke upar/neeche horizontal line; column headings apne cell me **center aligned** (horizontal + vertical); **Inwarded Data header = dark green patch + white text, Outwarded Data header = dark red patch + white text**; widths A4 usable 180mm me fit.
- Header: left dark red brand icon (PO bold, box me centre) + light-grey **PACKING ORBIT** icon ke qareeb, firm name/address neeche; header line ke baad double spacing; right **E-Statement**, uske neeche **Statement Period** (user selection) aur **Inwarded Data | Outwarded Data | Balance**. User pehle **From Date / To Date** fill karta hai phir **Generate & Download** dabata hai (banking-style) — seedha PDF download hoti hai aur **"Statement download Completed"** browser alert (Ok button) dikta hai — alag custom modal ya PDF page nahi khulta. Quick Access ke blinking buttons chhote aur professional hote hain (soft opacity pulse). PDF app ke iframe me open hoti hai aur **Generate & Download** native bridge se seedha mobile ke **Downloads** folder me save hoti hai. File name: `e-statment-<firmslug>-<mmyyyy>.pdf` (jaise `e-statment-hanspackingfirm-122026.pdf`).
- Pehla report: **Complete Statement**. Baaki reports user ki instruction ke hisaab se ek-ek karke.

### 15.72 MANDATORY — Financial-year numbering (v1.26.0)
- Inward/Outward numbers **financial year** ke hisaab se hote hain: `IN-<YYYY-YY>-0001`, `OUT-<YYYY-YY>-0001`.
- Indian FY April–March: 1 April ko naya series 0001 se shuru, 31 March tak continuous; agle FY me wapas 0001.
- Date badalne par serial **reset nahi** hota — poore FY ka max serial dekha jata hai.
- Purane date-based records ko startup migration FY sequence me renumber karta hai (DB data delete nahi).

### 15.73 MANDATORY — Customer E-Statement (v1.27.0)
- Har **Registered Customer** apne login se **Reports → E-Statement** haasil kar sakta hai — bilkul bank ki tarah.
- Customer ko **sirf uska apna** Inward/Outward data aur trips dikhte hain; doosre customer ka data kabhi nahi. Header me Packing Firm details ke baad `Customer Name:`, `Address:`, `Mobile:` (registered customer) bhi left side par dikhte hain — font 7, address multi-line wrap.
- API `GET /api/customer/statement` customer-only hai (admin par 403) — isme inward records ke saath `bale_numbers` bhi include hote hain (table me - nahi dikhte).
- PDF format/heading/balance rules wahi hain jo overall E-Statement ke liye hain (Section 15.71).

### 15.74 MANDATORY — Customer Address (v1.27.2)
- Admin Control Panel → **Customer Registration** me **Address** field hota hai — complete address type karne ke liye textarea, **Under** group ke turant baad.
- Address `customers.address` me save aur list/detail me available hota hai. **Edit/Alter modal** me bhi address field hoti hai — existing customers ka address badla ja sakta hai.
- Customer E-Statement ke header me bhi yahi address firm/customer ke saath use ho sakta hai.

### 15.75 MANDATORY — Cloud-ready APK (v1.28.0)
- APK kisi bhi cloud server URL par chal sakti hai: Login page par **Cloud Server URL** daal kar "Set & Reload" dabayein — agar local server na mile to boot screen par bhi URL + Connect button dikta hai.
- URL SharedPreferences me save hoti hai; agle launch par app usi hosted app ko load karti hai — **UI/JS changes server se turant aate hain, APK rebuild ki zarurat nahi**.
- Native bridge `setServerUrl()` / `getServerUrl()` MainActivity me hai; WhatsApp badge share aur native PDF download hosted app me bhi kaam karte hain.
- URL khali = purana local Termux server mode.
- Slow tunnel par login data ek hi `GET /api/bootstrap` call me aata hai (firms, admins, employees, customers, info, license, financial, menus) — 6-7 round trips nahi. Final Play Store build me `DEFAULT_SERVER_URL` me production cloud URL set karna hota hai.
