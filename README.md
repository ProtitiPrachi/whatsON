# WhatsOn

Two static pages from the WhatsOn HTML artifacts. The visual design is unchanged. Behaviour that was only in memory now validates input and saves to a **mock database in this browser** (`localStorage`). No API keys, no server, and no live AI model.

## Live demo (GitHub Pages)

- Repository: https://github.com/ProtitiPrachi/whatsON
- Landing page: https://protitiprachi.github.io/whatsON/
- Enquiry dashboard: https://protitiprachi.github.io/whatsON/enquiry/

The two pages link to each other (`enquiry/` from the landing page's demo panel and footer, and **← Landing page** from the dashboard header).

## Deployment

GitHub Pages deploys automatically from the `main` branch using GitHub Actions (`.github/workflows/pages.yml`). Pages source is set to **GitHub Actions** (`build_type: workflow`). Every push to `main` publishes the static files (`index.html`, `enquiry/index.html`, `.nojekyll`).

The original unedited HTML artifact drafts (`whatson-ai-automation-landing-page3.html` and `whatson-enquiry-studio1.html`) are excluded via `.gitignore` so only the finished pages are tracked and published.

| Page | File | What it does |
| --- | --- | --- |
| Landing page | `index.html` | UK AI automation marketing page. Contact form checks name, email, company, and message, then stores the lead locally and lists it in the mock Sheets/CRM table. |
| Enquiry dashboard | `enquiry/index.html` | Search, status filter, service filter, new enquiry form, status changes, mock reply generate / edit / save / approve. |

## Run locally

Open the files directly, or from this folder:

```bash
python -m http.server 4173
```

- Landing: http://127.0.0.1:4173/
- Enquiry dashboard: http://127.0.0.1:4173/enquiry/

## Mock data

Both pages label the demo in the interface.

- Landing leads use `localStorage` key `whatson_mock_leads_v1`. New rows are marked **Mock stored**. Sample rows are marked **Sample record**. Export CSV and the webhook panel are simulated. Nothing is posted anywhere.
- Dashboard enquiries use `localStorage` key `whatson_mock_enquiries_v1`. The twelve opening records are synthetic. Generate AI Reply fills a **template**, not a model response. Approve & Complete does not send email.

Clear the demo from the landing page with **Reset demo data**. Clear the dashboard by removing `whatson_mock_enquiries_v1` in the browser's site data.

## Known limitations

- Storage is per browser and per origin. A lead saved on the landing page does not appear in the enquiry dashboard, and nothing syncs between devices.
- If the browser blocks `localStorage`, the page says so and does not pretend the record was saved.
- Reply text is a fixed template (executive, concise, or technical) plus the optional note. There is no model and no API key.
- Approving a reply only marks that row Completed in the mock store.
- The enquiry page loads Tailwind from Google's public CDN. Offline, that page loses utility styling. The landing page CSS is in the file.
- GitHub Pages serves the files as-is. There is no backend to add later without replacing the mock store.

## SEO

The landing page keeps its original title, description, Open Graph tags, JSON-LD, and headings:

`WhatsOn | AI Automation Services for UK Businesses`
