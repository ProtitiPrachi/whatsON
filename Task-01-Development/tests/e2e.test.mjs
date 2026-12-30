/**
 * Automated end-to-end tests for Task 01 — WhatsOn Business Enquiry Management.
 *
 * Uses puppeteer-core with an installed Chrome/Chromium/Edge browser (no browser download).
 *
 * Setup (outside the project folder, or in this folder — node_modules is git-ignored):
 *   npm install puppeteer-core
 *
 * Run against a local server started from the repository root:
 *   python -m http.server 4173
 *   node tests/e2e.test.mjs
 *
 * Or run against the live GitHub Pages deployment:
 *   BASE_URL="https://protitiprachi.github.io/whatsON/Task-01-Development/index.html" node tests/e2e.test.mjs
 *   CHROME_PATH="C:/path/to/chrome.exe"  (optional override for the browser executable)
 */

import puppeteer from "puppeteer-core";

const TARGET_URL =
  process.env.BASE_URL || "http://127.0.0.1:4173/Task-01-Development/index.html";
const STORAGE_KEY = "whatson_mock_enquiries_v1";

const DEFAULT_CHROME_PATHS = [
  process.env.CHROME_PATH,
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
].filter(Boolean);

import fs from "node:fs";
const executablePath = DEFAULT_CHROME_PATHS.find((p) => fs.existsSync(p));
if (!executablePath) {
  console.error("No Chrome/Edge executable found. Set CHROME_PATH environment variable.");
  process.exit(1);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const clickSel = (page, sel) => page.$eval(sel, (el) => el.click());
const setVal = (page, id, value) =>
  page.evaluate(
    ({ id, value }) => {
      const el = document.getElementById(id);
      el.value = value;
      el.dispatchEvent(new Event("input", { bubbles: true }));
    },
    { id, value }
  );

const results = [];
function record(id, title, pass, details) {
  results.push({ id, title, pass: !!pass, details });
  console.log(`${pass ? "PASS" : "FAIL"}  ${id} — ${title}`);
  if (!pass) console.log("     Details:", JSON.stringify(details));
}

const browser = await puppeteer.launch({
  executablePath,
  headless: "new",
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});

try {
  const page = await browser.newPage();
  await page.setViewport({ width: 1440, height: 960 });
  const pageErrors = [];
  page.on("pageerror", (err) => pageErrors.push(String(err)));

  await page.goto(TARGET_URL, { waitUntil: "networkidle2" });
  await page.evaluate((key) => localStorage.removeItem(key), STORAGE_KEY);
  await page.reload({ waitUntil: "networkidle2" });

  // TC-01: Initial dashboard & KPIs
  {
    const r = await page.evaluate(() => ({
      listCount: document.querySelectorAll("#enquiry-list [role='listitem']").length,
      total: document.getElementById("kpi-total").textContent,
      pending: document.getElementById("kpi-pending").textContent,
      progress: document.getElementById("kpi-progress").textContent,
      completed: document.getElementById("kpi-completed").textContent,
      studioRef: document.getElementById("studio-ref").textContent,
    }));
    record(
      "TC-01",
      "Initial dashboard load, KPI counts and detail pane",
      r.listCount === 12 && r.total === "12" && r.pending === "4" &&
        r.progress === "3" && r.completed === "5" && r.studioRef === "ENQ-2026-101",
      r
    );
  }

  // TC-02: Form validation
  {
    await clickSel(page, '[data-tab="submit"]');
    await clickSel(page, '#intake-form button[type="submit"]');
    await sleep(150);
    const empty = await page.evaluate(() => ({
      invalid: document.querySelectorAll('#intake-form [aria-invalid="true"]').length,
      visibleErrors: Array.from(document.querySelectorAll("#intake-form .error-msg")).filter(
        (el) => getComputedStyle(el).display !== "none"
      ).length,
      successHidden: document.getElementById("intake-success").classList.contains("hidden"),
    }));
    await setVal(page, "f-name", "A");
    await setVal(page, "f-email", "not-an-email");
    await setVal(page, "f-company", "   ");
    await setVal(page, "f-message", "Short");
    await page.select("#f-service", "AI Chatbot & Assistant");
    await clickSel(page, '#intake-form button[type="submit"]');
    await sleep(150);
    const bad = await page.evaluate(
      (key) => ({
        perField: ["f-name", "f-email", "f-company", "f-service", "f-message"].map((id) =>
          document.getElementById(id).getAttribute("aria-invalid")
        ),
        stored: JSON.parse(localStorage.getItem(key) || "null"),
      }),
      STORAGE_KEY
    );
    const pass =
      empty.invalid === 5 && empty.visibleErrors === 5 && empty.successHidden &&
      bad.perField.join(",") === "true,true,true,false,true" && bad.stored === null;
    record("TC-02", "Validation blocks empty, malformed email, whitespace-only and short inputs", pass, { empty, bad });
  }

  // TC-03: Valid submission, banner persistence (regression), reload persistence & Clear Form
  {
    await page.reload({ waitUntil: "networkidle2" });
    await clickSel(page, '[data-tab="submit"]');
    await setVal(page, "f-name", "Taylor Morgan");
    await setVal(page, "f-email", "taylor.morgan@example.co.uk");
    await setVal(page, "f-company", "Assessment Verify Ltd");
    await page.select("#f-service", "Workflow Automation");
    await setVal(page, "f-message", "We need automated client onboarding and document chasing between our CRM and shared drive.");
    await clickSel(page, '#intake-form button[type="submit"]');
    await sleep(250);
    const submitted = await page.evaluate((key) => ({
      bannerVisible: !document.getElementById("intake-success").classList.contains("hidden"),
      storedCount: JSON.parse(localStorage.getItem(key)).length,
      topCompany: JSON.parse(localStorage.getItem(key))[0].company,
      formCleared: document.getElementById("f-name").value === "",
    }), STORAGE_KEY);
    await clickSel(page, "#jump-admin-btn");
    await page.reload({ waitUntil: "networkidle2" });
    const persisted = await page.evaluate(() =>
      Array.from(document.querySelectorAll("#enquiry-list [role='listitem']")).some((el) =>
        el.textContent.includes("Assessment Verify Ltd")
      )
    );
    await clickSel(page, '[data-tab="submit"]');
    await clickSel(page, '#intake-form button[type="reset"]');
    await sleep(150);
    const clearReset = await page.evaluate(() =>
      document.getElementById("intake-success").classList.contains("hidden")
    );
    const pass =
      submitted.bannerVisible && submitted.storedCount === 13 &&
      submitted.topCompany === "Assessment Verify Ltd" && submitted.formCleared &&
      persisted && clearReset;
    record("TC-03", "Valid submission saves, banner stays visible, persists on reload; Clear Form resets", pass, { submitted, persisted, clearReset });
  }

  await page.evaluate((key) => localStorage.removeItem(key), STORAGE_KEY);
  await page.reload({ waitUntil: "networkidle2" });

  // TC-04: Search and filters
  {
    await page.focus("#q");
    await page.keyboard.type("Northstar");
    await sleep(100);
    const searchCount = await page.evaluate(() => document.querySelectorAll("#enquiry-list [role='listitem']").length);
    await setVal(page, "q", "");
    await page.select("#status-filter", "Pending");
    await sleep(100);
    const pendingCount = await page.evaluate(() => document.querySelectorAll("#enquiry-list [role='listitem']").length);
    await page.select("#status-filter", "All");
    await setVal(page, "q", "zzz-no-such-company-999");
    await sleep(100);
    const emptyShown = await page.evaluate(() => !document.getElementById("empty-msg").classList.contains("hidden"));
    await setVal(page, "q", "");
    record("TC-04", "Search, status filter and empty-state message", searchCount === 1 && pendingCount === 4 && emptyShown, {
      searchCount, pendingCount, emptyShown,
    });
  }

  // TC-05 & TC-06: Status update + AI reply workflow + approve
  {
    await page.select("#studio-status", "In Progress");
    await sleep(100);
    const midKpi = await page.evaluate(() => ({
      pending: Number(document.getElementById("kpi-pending").textContent),
      progress: Number(document.getElementById("kpi-progress").textContent),
    }));

    await clickSel(page, "#approve-btn"); // generate a draft after setting status In Progress
    await page.select("#tone-select", "concise");
    await page.type("#guidance-input", "Mention 2-week discovery sprint");
    await clickSel(page, "#generate-btn");
    await sleep(100);
    const draft = await page.evaluate(() => document.getElementById("draft-textarea").value);
    await clickSel(page, "#approve-btn");
    await sleep(150);
    const done = await page.evaluate((key) => {
      const stored = JSON.parse(localStorage.getItem(key));
      return {
        status: document.getElementById("studio-status").value,
        storedStatus: stored[0].status,
        completedKpi: document.getElementById("kpi-completed").textContent,
      };
    }, STORAGE_KEY);
    record("TC-05/06", "Status update, AI reply generation/editing and Approve & Complete", midKpi.pending === 3 && midKpi.progress === 4 && draft.includes("John") && draft.includes("Mention 2-week discovery sprint") && done.status === "Completed" && done.storedStatus === "Completed" && done.completedKpi === "6", {
      midKpi, done,
    });
  }

  // TC-07: Blocked localStorage handling (fresh context with patched Storage.prototype)
  {
    const ctx = await browser.createBrowserContext();
    const p2 = await ctx.newPage();
    await p2.evaluateOnNewDocument(() => {
      Storage.prototype.setItem = function () {
        throw new DOMException("Blocked", "QuotaExceededError");
      };
    });
    await p2.goto(TARGET_URL, { waitUntil: "networkidle2" });
    await p2.$eval('[data-tab="submit"]', (el) => el.click());
    await p2.$eval("#fill-sample-btn", (el) => el.click());
    await p2.$eval('#intake-form button[type="submit"]', (el) => el.click());
    await sleep(200);
    const st = await p2.evaluate(() => ({
      kpiTotal: document.getElementById("kpi-total").textContent,
      toast: document.getElementById("toast").textContent,
      bannerHidden: document.getElementById("intake-success").classList.contains("hidden"),
    }));
    await ctx.close();
    record("TC-07", "Blocked localStorage rolls back unsaved row and warns user", st.kpiTotal === "12" && st.bannerHidden && st.toast.includes("Mock database unavailable"), st);
  }

  // TC-08: Mobile responsiveness
  {
    const m = await browser.newPage();
    await m.setViewport({ width: 390, height: 844, isMobile: true, hasTouch: true });
    await m.goto(TARGET_URL, { waitUntil: "networkidle2" });
    const layout = await m.evaluate(() => ({
      fits: document.documentElement.scrollWidth <= window.innerWidth + 1,
      kpiCols: getComputedStyle(document.querySelector('section[aria-label="Enquiry summary"]')).gridTemplateColumns.split(" ").length,
    }));
    await m.close();
    record("TC-08", "Mobile viewport (390x844) has no horizontal overflow and 2-col KPIs", layout.fits && layout.kpiCols === 2, layout);
  }

  record("GEN", "Zero uncaught JavaScript errors", pageErrors.length === 0, pageErrors);
} finally {
  await browser.close();
}

const failed = results.filter((r) => !r.pass);
console.log(`\n${results.length - failed.length}/${results.length} tests passed.`);
process.exit(failed.length ? 1 : 0);
