# Task 01 â€” AI-Powered Business Enquiry Management System

A self-contained web application to receive customer enquiries, store them in a browser-based mock database, and manage them from an admin dashboard with search, filters, status updates and editable AI-drafted replies.

- **Repository folder:** [`Task-01-Development/`](https://github.com/ProtitiPrachi/whatsON/tree/main/Task-01-Development)
- **Live browser preview (works now):** https://raw.githack.com/ProtitiPrachi/whatsON/main/Task-01-Development/index.html
  - Served directly from this GitHub repository with full CSS/JS. On your **first visit per browser**, RawGitHack shows a standard notice — click **"Open the page"** once and the app loads (and all relative cross-links then work directly).
- **GitHub Pages URL (deployed automatically once GitHub Actions is unrestricted on the account):** https://protitiprachi.github.io/whatsON/Task-01-Development/
- **Main source file:** `index.html` (single-page application: HTML + CSS + vanilla JavaScript)
- **Automated test suite:** `tests/e2e.test.mjs`

---

## 1. How requirements are met

| Assessment requirement | Implementation |
| --- | --- |
| Form with name, email, company, required service and message | **New Enquiry Form** tab (`#intake-form`) with all five required fields plus hint text and per-field inline error containers |
| Store enquiries in a database | Clearly labelled **mock database in `localStorage`** under key `whatson_mock_enquiries_v1`. Seeded with 12 synthetic records on first visit. Explicitly permitted by assessment rules ("clearly labelled mock integrations are acceptable") |
| Admin dashboard: list, search, filter | **Dashboard** tab with customer list, KPI cards, free-text search (`#q`), status filter (`#status-filter`) and service filter (`#service-filter`), plus a friendly empty state |
| Details and status updates (Pending, In Progress, Completed) | Selecting any row loads its full detail card (`#ai-studio-card`); the **Status** dropdown (`#studio-status`) supports `Pending`, `In Progress` and `Completed` and immediately updates KPIs, list badges, `localStorage` and the audit log |
| Generate an AI reply, review and edit | **Generate AI Reply** (`#generate-btn`) drafts a clearly labelled **mock template reply** in three tones (Executive & Warm, Concise & Direct, Technical Discovery) and includes the optional guidance note. The draft appears in an editable `<textarea>` with **Save Draft**, **Copy Text** and **Approve & Complete** actions |
| Input validation | Required checks, minimum length (`2` name/company, `15` message), maximum lengths, email regex validation, whitespace-only rejection, and native Constraint Validation API (`setCustomValidity`) |
| Error handling | Inline field errors shown only after interaction or submit (`:user-invalid` + `.user-invalid-fallback` fallback), `localStorage` write-failure rollback with toast warning, minimum-length guard before approving a reply, and `HTML` escaping of user input |
| Responsive design | Tailwind responsive utility classes: 12-column desktop workspace collapses to stacked single-column cards on mobile; KPI strip adapts from 4 columns (desktop) to 2 columns (mobile) |
| Protect sensitive configuration | No API keys, passwords, tokens or backend secrets exist anywhere in the code. Nothing is sent to any external server. All customer data is synthetic |
| Clear mock labelling | Interface explicitly labels mock behaviour ("Mock demo â€” saved in this browser only", "Mock template reply", toast on approval: *"Mock only â€” no email was sent"*) |

---

## 2. Setup steps

### Prerequisites
- A modern browser (Chrome, Edge, Firefox or Safari â€” latest stable recommended).
- No build step, package installation, API key or internet backend is required for the logic.
- An internet connection is used only to load the Tailwind utility CSS script from its public CDN (see Known limitations for offline behaviour).

### Option A â€” Run directly in the browser (zero install)
1. Open this folder (`Task-01-Development`).
2. Double-click `index.html` to open it in your browser.
3. Use **Dashboard** for the admin workspace and **New Enquiry Form** to submit a customer enquiry.

### Option B â€” Run with a local HTTP server (recommended for consistent origin/storage behaviour)
From the **repository root** (the parent of `Task-01-Development`):

```bash
# Python 3
python -m http.server 4173
```

Or with Node.js:

```bash
npx serve . -l 4173
```

Then open:

- Task 01 app: `http://127.0.0.1:4173/Task-01-Development/` (or `http://127.0.0.1:4173/Task-01-Development/index.html`)

### Running the automated tests (optional)
The test suite uses `puppeteer-core` with your installed Chrome or Edge browser:

```bash
# From this folder (node_modules is git-ignored)
npm install puppeteer-core

# In another terminal, start the server from the repo root (python -m http.server 4173)
node tests/e2e.test.mjs

# Or run against the live deployed version:
BASE_URL="https://protitiprachi.github.io/whatsON/Task-01-Development/index.html" node tests/e2e.test.mjs
```

On Windows PowerShell, set environment variables like `$env:BASE_URL = "..."` and optionally `$env:CHROME_PATH = "C:\path\to\chrome.exe"`.

---

## 3. Mock database and resetting demo data

- **Storage mechanism:** `localStorage`, key `whatson_mock_enquiries_v1`.
- **Scope:** Saved per browser and per origin. Reloading or closing the tab keeps saved data; another browser/device will not see it.
- **Record shape:**
  ```json
  {
    "id": 13,
    "ref": "ENQ-2026-113",
    "name": "Maya Lin",
    "email": "maya.lin@auroratech.example",
    "company": "Aurora Tech Solutions",
    "service": "AI Chatbot & Assistant",
    "priority": "High",
    "date": "Dec 30, 23:45",
    "status": "Pending",
    "message": "â€¦customer enquiry textâ€¦",
    "draft": "â€¦reply draft textâ€¦",
    "tone": "executive",
    "logs": ["Enquiry Received â€” Dec 30, 23:45"]
  }
  ```
- **How to reset to the 12 original sample records:**
  1. Open DevTools (`F12`) â†’ **Console**.
  2. Run `localStorage.removeItem('whatson_mock_enquiries_v1')` and refresh the page (`F5`).
  - (Clearing the browser's site data for the site origin also resets it.)

---

## 4. Screenshots

All screenshots below were captured from the real application running in Chrome at desktop (`1440Ã—960`) and mobile (`390Ã—844`) viewports using clean seed data.

### 4.1 Admin dashboard â€” list, KPIs, customer details and AI reply studio
![Admin dashboard overview](screenshots/01-dashboard-overview.png)

### 4.2 New enquiry form (pre-filled with sample data for testing)
![New enquiry form with sample data](screenshots/02-intake-form-sample.png)

### 4.3 Input validation and inline error messages on empty submission
![Form validation errors](screenshots/03-form-validation-errors.png)

### 4.4 Generated AI reply draft (with optional guidance note) and automatic status transition to In Progress
![AI reply draft](screenshots/04-ai-reply-draft.png)

### 4.5 Status filter (`Pending`) applied to the customer list
![Status filter Pending](screenshots/05-status-filter-pending.png)

### 4.6 Mobile responsive layout (`390Ã—844`)
![Mobile dashboard](screenshots/06-mobile-responsive.png)

---

## 5. Implementation overview (for live review)

- **Architecture:** One HTML file with scoped CSS, Tailwind utility classes, and a plain `<script>` block (no framework build step). State lives in a single `enquiries` array loaded on startup by `loadEnquiries()`; every mutation calls `persist()` to write back to `localStorage`.
- **Rendering flow:** `renderKpis()` recomputes counts from `enquiries`; `renderList()` applies `statusFilter`, `serviceFilter` and `searchQuery` and re-renders rows; `renderStudio()` populates the selected enquiry into the right-hand studio. When switching selected rows, `flushDraft()` saves any unsaved edits to the previously selected enquiry first.
- **AI reply simulation:** `generate-btn` builds a reply from one of three tone templates (`executive`, `concise`, `technical`) interpolated with first name, reference, service, company and optional note. If the enquiry is `Pending`, generating a draft moves it to `In Progress`. All output is escaped through `escapeHtml()` before insertion into list HTML.
- **Validation flow:** `validateIntakeControl()` sets/clears custom validity messages (whitespace-only, email pattern, minimum trimmed length), while native `required`/`minlength`/`type="email"` rules supply `validity.valid`. `markIntakeControl()` updates `aria-invalid`, `.user-invalid-fallback`, `aria-describedby` and the inline error text. On submit, focus moves to the first invalid field.
- **Storage failure handling:** `persist()` catches `localStorage` write exceptions and returns `false`. The submit handler checks `if (!persist()) { enquiries.shift(); return; }`, rolling back the in-memory record so the UI never claims an enquiry was saved when it wasn't.
- **Toast & modal UX:** Non-blocking `role="status"` toast notifications confirm saves, status updates, draft saves and approvals. Enquiry **History** opens a native `<dialog>` audit log of timestamped events.

### Bug found and fixed during verification
During automated testing we discovered that after a **successful** form submission, the green "Enquiry Submitted" confirmation banner appeared and then disappeared milliseconds later, hiding the **Open in Dashboard** button. Root cause: the submit handler called `form.reset()`, which fired the form's `reset` event listener; that listener scheduled a `setTimeout` that hid `#intake-success`, running *after* the submit handler had made it visible. We fixed it with a `resettingAfterSubmit` guard flag around the programmatic `form.reset()` call while keeping the manual **Clear Form** button behaviour unchanged (verified by regression test TC-03).

---

## 6. AI tools and important prompts

### AI tools used
1. **Google Antigravity** (agentic AI IDE) â€” used to generate the initial enquiry studio HTML artifact from the assessment brief and layout concept (initial layout, component structure and base JavaScript).
2. **OpenCode AI coding agent** â€” used in subsequent sessions to add and review `localStorage` persistence, robust validation and error handling, fix the success-banner bug found during testing, run automated browser tests and capture screenshots, and prepare GitHub Pages deployment and documentation.

All generated code was reviewed and tested in a real browser against both valid and invalid inputs (per the assessment rule *"Understand, review and test all generated code"*).

### Important prompts used during AI-assisted development
Below are the key prompts (and prompt constraints) used to generate, refine and verify the system. Keeping the constraints explicit was important to avoid over-engineering or introducing fake live integrations.

1. **Initial application generation (from the assessment brief):**
   > "Build a clean, responsive single-page 'WhatsOn Business Enquiry Management' web app based on this brief: a customer form (name, email, company, required service, message) and an admin dashboard with a searchable/filterable enquiry list, detail view, status updates (Pending, In Progress, Completed), and an AI suggested response panel where staff can generate, review, edit and approve a draft. Use the provided dashboard layout concept as visual guidance. Include a compact KPI bar, status and priority badges, an enquiry history dialog, and mobile-friendly stacking. Use synthetic UK customer records only."

2. **Mock persistence without changing visual design:**
   > "Keep the existing visual design unchanged. Move all in-memory behaviour to a clearly labelled mock database in `localStorage` (key `whatson_mock_enquiries_v1`). Load the 12 synthetic seed records on first visit, persist new submissions, status changes and draft edits, and keep data across page reloads. Do not call any external API and do not require API keys. Clearly label in the UI that this is a mock demo saved in the browser."

3. **Input validation and progressive error disclosure:**
   > "Add robust validation on the enquiry form: required fields, minimum lengths (2 chars for name/company, 15 for message), valid email format, rejection of whitespace-only input, and safe handling of `<select>` required value. Show inline error messages only after a field has been interacted with or on submit (support `:user-invalid` with a JS fallback class), link errors via `aria-describedby`, set `aria-invalid`, and focus the first invalid field on failed submit."

4. **Mock AI reply drafting with review-before-approve workflow:**
   > "Implement 'Generate AI Reply' as an explicitly labelled mock generator (no live LLM or API key) with three tones â€” executive, concise, technical â€” that personalise the draft with the customer's name, company, service and reference and incorporate the optional guidance note. Let users edit the draft in a textarea, save edits to the mock DB, copy text, and 'Approve & Complete' which marks the row Completed. Block approval with a clear toast if the reply is empty or under 10 characters, and record each action in the item's audit log."

5. **Error handling and XSS safety check:**
   > "Make sure every customer-supplied string rendered into HTML (`name`, `company`, `email`, `message`, `ref`, `service`, `status`, `priority`) is escaped with an `escapeHtml` helper so HTML/script injection cannot execute. Handle blocked or full `localStorage` gracefully: catch write errors, roll back unsaved in-memory records, show a warning toast, and never display the success banner if persistence failed."

6. **Automated browser testing and screenshot capture:**
   > "Using puppeteer-core with the locally installed Chrome, write an automated test script that clears localStorage first and verifies: KPI seed counts, empty and malformed form rejection, valid submission persistence after reload, search and status/service filters, status dropdown updates and KPI sync, AI reply generation across tones, draft edit/save and Approve & Complete, audit modal, blocked localStorage rollback, and mobile layout at 390x844 with no horizontal overflow. Assert every expected result and report pass/fail counts."

7. **Bug diagnosis prompt used when test TC-03 failed:**
   > "Test failed after valid form submit: 'Open in Dashboard' button is not clickable 250ms after submission even though the record was saved to localStorage and successText was set. Inspect the submit handler and form reset event listeners, explain why #intake-success becomes hidden, and propose the smallest fix that still lets the Clear Form button reset errors and hide the banner."

---

## 7. Documented test cases

**Environment:** Chrome (headless "new" mode, Chromium engine on Windows 11), desktop viewport `1440Ã—960` and mobile viewport `390Ã—844`.
**Execution date:** 30 December 2026.
**Result summary:** All 10 test cases below were executed programmatically and **passed (10/10)**, with **zero uncaught JavaScript errors**. The committed 	ests/e2e.test.mjs suite also passed **8/8 groups** against the live preview URL and against the local HTTP server.

### Summary table

| ID | Area | Test case | Expected result | Actual result | Status |
| --- | --- | --- | --- | --- | --- |
| TC-01 | Initial load / KPIs | Open app with empty `localStorage` | 12 seed rows; KPIs show Total 12, Pending 4, In Progress 3, Completed 5, 6 drafted; first enquiry `ENQ-2026-101` selected | Exactly as expected | âœ… Pass |
| TC-02 | Validation | Submit empty form, then submit 1-char name (`A`), email `not-an-email`, spaces-only company, 4-char message | 5 invalid controls flagged on empty submit; on malformed input name, email, company and message flagged, service valid; nothing saved to `localStorage`; custom error says field cannot contain only spaces | 5 invalid on empty; `[true,true,true,false,true]` on malformed; `localStorage` unchanged (`null`) | âœ… Pass |
| TC-03 | Persistence & submit UX | Fill valid enquiry (`Assessment Verify Ltd`), submit, click **Open in Dashboard**, reload page, then click **Clear Form** | Saved as `ENQ-2026-113` Pending; KPIs Total 13, Pending 5; success banner **stays visible** after `form.reset()`; appears selected in dashboard; still present after reload; Clear Form hides banner and clears errors | All assertions matched | âœ… Pass |
| TC-04 | Search & filters | Type `Northstar` in search; clear and filter status `Pending`; filter service `Workflow Automation`; search `zzz-no-such-company-999` | Search returns 1 row (`Northstar Retail Ltd`); Pending filter returns 4 rows all tagged Pending; service filter returns 2 Workflow Automation rows; unmatched query shows empty-state message | Counts `1`, `4`, `2`, empty message visible | âœ… Pass |
| TC-05 | Status workflow | Change selected enquiry status from `Pending` to `In Progress` via `#studio-status` | Pending KPI decreases by 1, In Progress KPI increases by 1, stored record status updated, list badge updated, audit log entry `Status updated: Pending â†’ In Progress` added | Pending `4â†’3`, In Progress `3â†’4`, stored status and log updated | âœ… Pass |
| TC-06 | AI reply workflow | Click Approve with empty draft; generate `concise` tone with guidance note, then `technical` tone; edit and Save Draft; click Approve & Complete on `ENQ-2026-103` | Empty draft blocked with warning toast and status stays `Pending`; concise draft addresses `David`, includes guidance note and moves row to `In Progress`; technical draft mentions engineering approach; edited draft persisted; Approve sets `Completed`, Completed KPI `5â†’6`, toast clarifies no email sent | All assertions matched | âœ… Pass |
| TC-07 | Modal & XSS safety | Open History dialog; submit company name `<img src=x onerror="window.__xssFired=1">` | Dialog opens with log entries and closes cleanly; payload rendered as literal text, no `<img>` element created, script never executes | `dialog.open === true`, `window.__xssFired` undefined, 0 injected `<img>` nodes | âœ… Pass |
| TC-08 | Storage error handling | Override `Storage.prototype.setItem` to throw `QuotaExceededError`, then submit valid sample enquiry | Unsaved row rolled back (KPI Total stays 12), success banner stays hidden, warning toast shown (`Mock database unavailable...`) | KPI Total `12`, banner hidden, warning toast displayed | âœ… Pass |
| TC-09 | Responsive design | Render dashboard at `390Ã—844` mobile viewport | `scrollWidth <= innerWidth` (no horizontal overflow), KPI grid is 2 columns, main workspace stacks to 1 column | `scrollWidth` fits viewport, KPI columns = 2, main columns = 1 | âœ… Pass |
| TC-10 | Cross-page link | Click "â† Landing page (Task 02)" link in header | Navigates to `../Task-02-Technology-Business/index.html` | Path resolved to `/Task-02-Technology-Business/index.html` | âœ… Pass |

### Full step-by-step scripts for two representative test cases

#### Test Case A â€” TC-03: Valid enquiry submission, persistence and success-banner regression
- **Preconditions:** Browser on `Task-01-Development/index.html` with `whatson_mock_enquiries_v1` cleared; page reloaded.
- **Steps:**
  1. Click **New Enquiry Form** tab.
  2. Enter Name `Taylor Morgan`, Email `taylor.morgan@example.co.uk`, Company `Assessment Verify Ltd`, Service `Workflow Automation`, Message `We need automated client onboarding and document chasing between our CRM and shared drive.`
  3. Click **Submit Enquiry**. Wait 300 ms.
  4. Click **Open in Dashboard** inside the green confirmation banner.
  5. Reload the browser page (`F5`).
- **Expected result:**
  - Confirmation banner stays visible after 300 ms stating the `ENQ-2026-â€¦` reference; form inputs are cleared.
  - New record is stored in `localStorage` at index 0 with status `Pending`; KPIs update to Total 13 / Pending 5.
  - Clicking **Open in Dashboard** switches back to the dashboard with `Assessment Verify Ltd` loaded in the detail panel.
  - After page reload, `Assessment Verify Ltd` is still present in the list.
- **Actual result:** All expected outcomes observed (`bannerVisible: true`, `storedCount: 13`, `totalKpi: "13"`, `pendingKpi: "5"`, `listHasCompany: true` after reload).
- **Status:** âœ… **Pass**

#### Test Case B â€” TC-02: Input validation and error handling
- **Preconditions:** Fresh load of Task 01; `whatson_mock_enquiries_v1` not set in `localStorage`.
- **Steps:**
  1. Click **New Enquiry Form** and immediately click **Submit Enquiry** with all fields empty. Inspect invalid fields, visible error text, success banner and `localStorage`.
  2. Type `A` in Name, `not-an-email` in Business Email, three spaces in Company, select `AI Chatbot & Assistant`, and type `Short` in Enquiry Details. Click **Submit Enquiry** again. Check each field's `aria-invalid` attribute, company error text and `localStorage`.
- **Expected result:**
  - First submit: all 5 required controls flagged invalid, 5 error messages visible, no success banner, nothing written to `localStorage`.
  - Second submit: Name, Email, Company and Message flagged `aria-invalid="true"`, Service `aria-invalid="false"` (valid selection), company error message explains whitespace-only input is not allowed, no success banner, `localStorage` still unset.
- **Actual result:** First submit `invalidCount: 5`, `visibleErrors: 5`; second submit `aria-invalid` sequence `true, true, true, false, true`, company error `"This field cannot contain only spaces."`, `localStorage` remained `null`.
- **Status:** âœ… **Pass**

---

## 8. Known limitations and incomplete features

1. **Browser-local mock database, not a server DB:** Storage uses `localStorage` (`whatson_mock_enquiries_v1`), which is scoped to a single browser profile and origin. Data is not shared across devices or team members and cannot handle concurrent multi-user edits. (Mock storage is explicitly permitted by the assessment rules; swapping `loadEnquiries()` / `persist()` for REST API calls is the production path.)
2. **Mock AI replies are template-based, not a live LLM:** "Generate AI Reply" selects one of three fixed templates and interpolates enquiry fields and the optional guidance note (the guidance note is appended as a labelled note rather than semantically rewritten by a model). There is no OpenAI/Anthropic API call, token usage or streaming â€” intentionally so no paid API key is required or exposed.
3. **Approval does not send real email:** **Approve & Complete** only updates the record's status to `Completed` and logs the action locally. There is no SMTP/transactional email integration.
4. **Separate storage from Task 02 landing page:** Leads captured on the Task 02 landing page (`whatson_mock_leads_v1`) are stored under a different key and schema and do not automatically flow into this dashboard's `whatson_mock_enquiries_v1` store.
5. **Tailwind CDN dependency:** Utility styling loads from `https://www.gstatic.com/antigravity/web/dev/tailwindcss.min.js`. With no internet connection (or if that CDN is blocked), Tailwind utility classes will not be generated, though custom CSS, semantic structure and all JavaScript functionality still work. A production build would compile Tailwind locally at build time.
6. **Display timestamps and reference year:** `date` values are pre-formatted strings (e.g. `Dec 30, 17:40`) and reference numbers use a `ENQ-2026-â€¦` prefix; sorting of the list relies on insertion order rather than parsing timestamps.
7. **Fixed service list:** Service filter options and the intake dropdown share six fixed categories (`Website Design & Build`, `AI Chatbot & Assistant`, `CRM & Pipeline Setup`, `Workflow Automation`, `Custom Web Application`, `Cloud & Security Audit`). All dropdowns and filters are consistent within this app.

