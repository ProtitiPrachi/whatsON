# WhatsOn — Assessment Submissions

Self-contained submission projects organised into two separate folders.

| Folder | Project | Live preview (works now, served from GitHub) | Documentation |
| --- | --- | --- | --- |
| [`Task-01-Development/`](./Task-01-Development) | AI-Powered Business Enquiry Management System (customer enquiry form, mock database, admin dashboard, search/filters, status updates, editable AI reply drafting) | [Open live preview](https://raw.githack.com/ProtitiPrachi/whatsON/main/Task-01-Development/index.html) | [README](./Task-01-Development/README.md) |
| [`Task-02-Technology-Business/`](./Task-02-Technology-Business) | AI Automation Service Landing Page — UK AI automation marketing page with validated lead capture and mock Sheets/CRM storage | [Open live preview](https://raw.githack.com/ProtitiPrachi/whatsON/main/Task-02-Technology-Business/index.html) | [README](./Task-02-Technology-Business/README.md) |

- **Root hub page (live preview):** https://raw.githack.com/ProtitiPrachi/whatsON/main/index.html — links to both projects.
- **How to open the live preview:** RawGitHack serves the exact files from this GitHub repository. On your **first visit per browser** it displays a security notice — click **"Open the page"** once. After that the pages load with full styling and scripts, and links between the two projects work directly.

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

## Deployment status (GitHub Pages)

- GitHub Pages is enabled on this repository (source: GitHub Actions, `build_type: workflow`), and the official deployment workflow is included at `.github/workflows/pages.yml`. Once active, it publishes the exact structure above to:
  - Hub: https://protitiprachi.github.io/whatsON/
  - Task 01: https://protitiprachi.github.io/whatsON/Task-01-Development/
  - Task 02: https://protitiprachi.github.io/whatsON/Task-02-Technology-Business/
- **Current limitation:** GitHub has placed an account-level restriction on `ProtitiPrachi` that prevents GitHub Actions jobs triggered by `push`/`workflow_dispatch` (including GitHub Pages builds and self-hosted runner jobs) from being assigned to runners — they stay in `queued` status. This is an account restriction on GitHub's side, not a repository configuration issue.
- **How to finish GitHub Pages activation:** Once GitHub Support lifts the Actions restriction on the account (via https://support.github.com → Actions), open **Actions → Deploy GitHub Pages → Run workflow** (or push any commit). The Pages URLs above will then go live automatically. The RawGitHack links above are provided so the deployed code from GitHub can be reviewed immediately without waiting on that restriction.
