# WhatsOn â€” Assessment Submissions

Self-contained submission projects organised into two separate folders.

| Folder | Project | Live GitHub Pages demo | Documentation |
| --- | --- | --- | --- |
| [`Task-01-Development/`](./Task-01-Development) | AI-Powered Business Enquiry Management System (customer enquiry form, mock database, admin dashboard, search/filters, status updates, editable AI reply drafting) | https://protitiprachi.github.io/whatsON/Task-01-Development/ | [README](./Task-01-Development/README.md) |
| [`Task-02-Technology-Business/`](./Task-02-Technology-Business) | AI Automation Service Landing Page â€” UK AI automation marketing page with validated lead capture and mock Sheets/CRM storage | https://protitiprachi.github.io/whatsON/Task-02-Technology-Business/ | [README](./Task-02-Technology-Business/README.md) |

The root [`index.html`](./index.html) is a small landing hub linking to both projects, so https://protitiprachi.github.io/whatsON/ works as an entry point.

## Run locally

From this repository root:

```bash
python -m http.server 4173
```

Then open:

- Hub page: http://127.0.0.1:4173/
- Task 01 app: http://127.0.0.1:4173/Task-01-Development/ (or open `Task-01-Development/index.html` directly)
- Task 02 landing page: http://127.0.0.1:4173/Task-02-Technology-Business/ (or open `Task-02-Technology-Business/index.html` directly)

## Data, privacy and configuration

- No backend, API keys or paid services are required.
- All behaviour uses **clearly labelled mock storage in browser `localStorage`** and synthetic `.example` customer records.
- Nothing is sent to an external server; **Approve & Complete** does not send real email.
- Setup steps, screenshots, AI tools and prompts, test cases and known limitations are documented inside each folder's README.

## Deployment (GitHub Pages)

GitHub Pages is configured to publish directly from the **`main`** branch (root `/`) with **`.nojekyll`** so files are served as plain static assets without any build step or GitHub Actions runner. Every push to `main` is published automatically by GitHub Pages, and each folder is served intact, so relative links between the two apps and their screenshot images work on both GitHub Pages and local servers.
