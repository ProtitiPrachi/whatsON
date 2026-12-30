# Task 02 â€” AI Automation Service Landing Page (Technology / Part A)

A responsive marketing landing page for **WhatsOn**, offering AI automation services to UK businesses, with a validated lead-capture form and a clearly labelled mock lead storage integration.

- **Repository folder:** [`Task-02-Technology-Business/`](https://github.com/ProtitiPrachi/whatsON/tree/main/Task-02-Technology-Business)
- **Live browser preview (works now):** https://raw.githack.com/ProtitiPrachi/whatsON/main/Task-02-Technology-Business/index.html
  - Served directly from this GitHub repository with all inline CSS/JS. On your **first visit per browser**, click **"Open the page"** once on RawGitHack's notice.
- **GitHub Pages URL (deployed automatically once GitHub Actions is unrestricted on the account):** https://protitiprachi.github.io/whatsON/Task-02-Technology-Business/
- **Main source file:** `index.html` (single-file HTML with embedded CSS and vanilla JavaScript; works offline without a CDN)

---

## 1. Setup steps

### Option A â€” Open directly
1. Open `index.html` in any modern browser (Chrome, Edge, Firefox, Safari).
2. All styling is inline in the file, so the visual design works even with no internet connection.

### Option B â€” Local HTTP server (from repository root)

```bash
python -m http.server 4173
```

Then open:

- Landing page: `http://127.0.0.1:4173/Task-02-Technology-Business/`
- Root hub page: `http://127.0.0.1:4173/` links to both Task 01 and Task 02.

### Live demo
- Live preview (works now): https://raw.githack.com/ProtitiPrachi/whatsON/main/Task-02-Technology-Business/index.html
- GitHub Pages URL (see Deployment note in root README): https://protitiprachi.github.io/whatsON/Task-02-Technology-Business/

---

## 2. Part A feature checklist

| Requirement | Where it is implemented |
| --- | --- |
| Hero with clear value proposition and CTA | Hero section: *"Automate routine enquiries. Focus on growth."* with primary **Book a consultation** and secondary **Explore four services** CTAs plus key metrics |
| AI Chatbots, AI Voice Agents, Social Media Automation, Workflow Automation | Four service cards in `#services`, each linking down to the contact form and pre-selecting the matching service in the dropdown |
| Benefits and How it works | `#benefits` and `#workflow` sections explaining the enquiry-to-CRM pipeline and measurable outcomes |
| Use cases | `#use-cases` with practical UK business scenarios |
| FAQs (answer-focused content) | `#faq` accordion with concise, direct answers to common buyer questions |
| Contact form with validation and calls to action | `#contact` `#lead-form`: name, business email, company, optional primary service, message, hidden honeypot spam field, inline errors and `role="status"` confirmation |
| Title, meta description, keywords | `<title>WhatsOn \| AI Automation Services for UK Businesses</title>`, `meta[name="description"]`, `meta[name="keywords"]`, `og:title`, `og:description`, `og:url`, canonical link |
| Semantic headings and structure | `<header>`, `<nav>`, `<main>`, `<section aria-labelledby="...">`, `<h1>` â†’ `<h2>` â†’ `<h3>` hierarchy, `<footer>`, skip link, accessible labels and ARIA attributes |
| Answer-focused content / structured data | Direct-answer FAQ copy plus JSON-LD structured data (`ProfessionalService` and `FAQPage` schema in `<script type="application/ld+json">`) |
| Lead storage demonstration (mock allowed) | Saves validated leads to `localStorage` (`whatson_mock_leads_v1`), renders them in the simulated Google Sheets / CRM table, exports a real CSV file, and previews a simulated webhook JSON payload |

---

## 3. Lead capture, mock storage and exporting

- **Storage key:** `localStorage["whatson_mock_leads_v1"]`.
- **Sample records:** Two clearly tagged sample leads (`Sample record`) appear on first load; newly submitted leads are tagged **`Mock stored`**.
- **Export CSV (Sheets format):** Clicking **Export CSV (Sheets format)** in the demo panel downloads a real `.csv` file of the current mock lead table (suitable for opening in Excel or Google Sheets).
- **Webhook JSON:** Clicking **Webhook JSON** expands a preview of the simulated `POST /mock/sheets-webhook` JSON payload. Nothing is posted to any external server.
- **Reset demo data:** Clicking **Reset demo data** in the demo panel restores the two sample records and resets the simulated store. (You can also run `localStorage.removeItem('whatson_mock_leads_v1')` in DevTools Console and reload.)

---

## 4. Screenshots

### 4.1 Landing page hero and value proposition (desktop)
![Landing hero](screenshots/01-landing-hero.png)

### 4.2 Services section (four AI automation services)
![Services section](screenshots/02-services-section.png)

### 4.3 Validated lead saved into the mock Sheets / CRM store
![Lead storage mock CRM](screenshots/03-lead-storage-mock-crm.png)

### 4.4 Mobile layout (`390Ã—844`)
![Landing mobile](screenshots/04-landing-mobile.png)

---

## 5. Verified test results

Tested in Chrome on 30 December 2026 (desktop `1440Ã—960` and mobile `390Ã—844`):

1. **Form validation & mock lead storage (Pass):**
   - Clicking **Submit enquiry** on an empty form flags 4 required fields as invalid (`aria-invalid="true"`) with inline errors.
   - Submitting valid details (`Jordan Ellis`, `jordan.ellis@example.co.uk`, `Harbourview Logistics Ltd`, `Workflow Automation`, message > 10 chars) saves the lead to `localStorage` (`status: "Mock stored"`), updates the mock CRM table from 2 to 3 rows, and displays a confirmation message containing `"Mock Demo"`.
2. **Mobile responsiveness (Pass):**
   - At `390Ã—844` the document `scrollWidth` fits within `innerWidth` with no horizontal overflow.
3. **Console health (Pass):**
   - Zero uncaught JavaScript errors and no missing favicon/resource 404s on fresh loads.

---

## 6. AI tools and important prompts

- **Tools used:** Google Antigravity (initial landing page artifact generation from the brief) and OpenCode AI coding agent (mock `localStorage` storage, validation and error-handling verification, favicon/canonical metadata, cross-links, browser testing and GitHub Pages deployment).
- **Key prompts:**
  1. *"Create a conversion-focused UK AI automation services landing page for 'WhatsOn' with a hero, value proposition, four services (AI chatbots, voice agents, social media automation, workflow automation), benefits, use cases, FAQs, and a contact form with name, business email, company, service and message. Use clean semantic HTML, inline CSS, accessible labels/ARIA, meta description, keywords and JSON-LD structured data. Target UK businesses with answer-focused copy."*
  2. *"Add client-side validation to the contact form (required fields, name/company min length 2, email format, message min length 10, honeypot spam check) with accessible inline error messages, and store valid leads in localStorage under whatson_mock_leads_v1. Display them in the mock Sheets/CRM table marked 'Mock stored', keep sample rows labelled 'Sample record', provide a working CSV export and simulated webhook JSON view, and show clear messaging that no data is posted externally."*
  3. *"Verify the page in a real browser: confirm zero console errors, test empty and valid submissions, confirm localStorage persistence and CSV/webhook demo behaviour, and capture desktop and mobile screenshots."*

---

## 7. Known limitations

- **Mock storage only:** Leads are stored in `localStorage` in the visitor's own browser. There is no server database, real Google Sheets connection or CRM API call; simulated sync statuses and webhook payloads are clearly labelled mock.
- **Per-browser data:** Saved leads do not sync across browsers or devices and can be cleared via **Reset demo data** or browser site-data controls.
- **Lead store separation:** Leads submitted on this landing page are stored under `whatson_mock_leads_v1` and do not automatically appear in the Task 01 dashboard (`whatson_mock_enquiries_v1`).
- **Live demo notice:** Because this is a demonstration deployment, the page labels stored entries as mock/sample and contains no real customer data.

