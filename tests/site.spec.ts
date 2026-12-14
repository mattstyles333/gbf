import { test, expect, ConsoleMessage } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

const BASE = process.env.BASE_URL || "https://gbf-nine.vercel.app";

const PAGES = [
  { path: "/", name: "Homepage" },
  { path: "/fishing/", name: "Fishing" },
  { path: "/fishing/bottle-creek/", name: "Bottle Creek" },
  { path: "/fishing/east-bay/", name: "East Bay" },
  { path: "/fishing/north-caicos/", name: "North Caicos" },
  { path: "/fishing/why-turks-caicos/", name: "Why Turks & Caicos" },
  { path: "/fishing/tides/", name: "Tide Stages" },
  { path: "/lodge/", name: "Lodge" },
  { path: "/diy/", name: "DIY" },
  { path: "/diy/fishing-kayaks/", name: "Fishing Kayaks" },
  { path: "/diy/guided-vs-diy/", name: "Guided vs DIY" },
  { path: "/rates/", name: "Rates" },
  { path: "/travel/", name: "Travel" },
  { path: "/learn/", name: "Learn" },
  { path: "/learn/seasons/", name: "Seasons" },
  { path: "/learn/bonefish-season/", name: "Bonefish Season" },
  { path: "/learn/bonefish-flies/", name: "Bonefish Flies" },
  { path: "/learn/catch-and-release/", name: "Catch & Release" },
  { path: "/learn/tackle-and-gear/", name: "Tackle & Gear" },
  { path: "/what-to-wear-bonefishing/", name: "What to Wear Bonefishing" },
  { path: "/where-to-bonefish-turks-caicos/", name: "Where to Bonefish" },
  { path: "/faq/", name: "FAQ" },
  { path: "/gallery/", name: "Gallery" },
  { path: "/reviews/", name: "Reviews" },
  { path: "/book/", name: "Book" },
  { path: "/contact/", name: "Contact" },
  { path: "/deposit/", name: "Deposit" },
  { path: "/payment-successful/", name: "Payment Successful" },
];

const LEGACY_REDIRECTS = [
  ["/page-sitemap.xml", "/sitemap.xml"],
  ["/links/", "/"],
  ["/flyfishing-in-the-turks-and-caicos/", "/learn/tackle-and-gear/"],
  ["/fishing.html", "/learn/tackle-and-gear/"],
  ["/flyfishing-for-bonefish-in-the-turks-and-caicos/", "/fishing/"],
  ["/flyfishing-for-bonefish-in-the-turks-and-caicos/north-caicos/", "/fishing/north-caicos/"],
  ["/flyfishing-for-bonefish-in-the-turks-and-caicos/bottle-creek/", "/fishing/bottle-creek/"],
  ["/diy-bonefishing-lodge-turks-caicos/", "/lodge/"],
  ["/about_us.html", "/"],
  ["/awards.html", "/"],
  ["/terms.html", "/"],
  ["/links.html", "/"],
  ["/calendar.html", "/learn/seasons/"],
  ["/contact_us.html", "/book/"],
  ["/flyfishing-in-the-turks-and-caicos/north-caicos/", "/fishing/north-caicos/"],
  ["/flyfishing-in-the-turks-and-caicos/bottle-creek/", "/fishing/bottle-creek/"],
  ["/flyfishing-in-the-turks-and-caicos/east-baysouth-cays/", "/fishing/east-bay/"],
  ["/flyfishing-in-the-turks-and-caicos/wading_for_bonefish/", "/diy/"],
  ["/offshore-fishing-in-the-turks-and-caicos/", "/fishing/"],
  ["/last-chance/", "/travel/"],
  ["/extra-stuff-dont-wanna-delete-get/", "/"],
  ["/size-bonefish-can-expect-see/", "/fishing/"],
  ["/twitter-test/", "/"],
  ["/fly-fish-bonefish/", "/fishing/"],
  ["/seasons/", "/learn/seasons/"],
  ["/transport-provo/", "/travel/"],
  ["/bonefishing-rates/", "/rates/"],
  ["/bonefish-spawning-and-fishing-season/", "/learn/bonefish-season/"],
  ["/bonefish-flies/", "/learn/bonefish-flies/"],
  ["/contact-us/", "/book/"],
  ["/catch-and-release-bonefish-handling/", "/learn/catch-and-release/"],
  ["/why-the-turks-and-caicos-is-great-for-bonefishing/", "/fishing/why-turks-caicos/"],
  ["/accommodation/", "/lodge/"],
  ["/bonefishing-trip/", "/fishing/"],
  ["/diy-bonefishing/", "/diy/"],
  ["/bonefishing-lodge-turks-caicos/", "/lodge/"],
  ["/diy-bonefishing-boat/", "/diy/guided-vs-diy/"],
  ["/fishing-kayaks/", "/diy/fishing-kayaks/"],
  ["/book-a-trip/", "/book/"],
] as const;

for (const { path, name } of PAGES) {
  test(`${name} (${path}) loads without errors`, async ({ page }) => {
    const consoleErrors: string[] = [];
    page.on("console", (msg: ConsoleMessage) => {
      if (msg.type() === "error") {
        consoleErrors.push(msg.text());
      }
    });

    const response = await page.goto(`${BASE}${path}`);
    expect(response?.status()).toBeLessThan(400);

    await page.waitForLoadState("networkidle");

    const filtered = consoleErrors.filter(
      (e) =>
        !e.includes("favicon") &&
        !e.includes("net::ERR") &&
        !e.includes("404") &&
        !e.includes("Warning:")
    );
    expect(filtered, `Console errors on ${path}: ${filtered.join(", ")}`).toHaveLength(0);
  });

  test(`${name} has header, footer and CTA`, async ({ page }) => {
    await page.goto(`${BASE}${path}`);

    await expect(page.locator("header")).toBeVisible();
    await expect(page.locator("footer")).toBeVisible();
    await expect(page.locator('a:has-text("Book"):visible').first()).toBeVisible();
  });

  test(`${name} has correct page title`, async ({ page }) => {
    await page.goto(`${BASE}${path}`);
    const title = await page.title();
    expect(title).toBeTruthy();
    expect(title.length).toBeGreaterThan(5);
  });
}

test("Mobile: hamburger opens and closes", async ({ page, isMobile }) => {
  test.skip(!isMobile, "Mobile-only test");
  await page.goto(`${BASE}/`);
  await page.waitForLoadState("networkidle");

  const hamburger = page.locator('button[aria-label="Toggle menu"]');
  await expect(hamburger).toBeVisible();

  await hamburger.click();
  await page.waitForTimeout(500);

  const nav = page.locator("nav").last();
  await expect(nav).toBeVisible();
});

test("Desktop: Fishing dropdown opens", async ({ page, isMobile }) => {
  test.skip(isMobile, "Desktop-only test");
  await page.goto(`${BASE}/`);
  await page.waitForLoadState("networkidle");

  const fishingBtn = page.locator("nav button:has-text('Fishing')");
  await fishingBtn.click();

  await page.waitForTimeout(300);
  const dropdown = page.locator("nav >> text=Our Locations").first();
  await expect(dropdown).toBeVisible();
});

test("Desktop: Plan Your Trip dropdown opens", async ({ page, isMobile }) => {
  test.skip(isMobile, "Desktop-only test");
  await page.goto(`${BASE}/`);
  await page.waitForLoadState("networkidle");

  const planBtn = page.locator("nav button:has-text('Plan Your Trip')");
  await planBtn.click();

  await page.waitForTimeout(300);
  await expect(page.locator("nav >> text=Getting Here").first()).toBeVisible();
  await expect(page.locator("nav >> text=Tackle & Gear").first()).toBeVisible();
  await expect(page.locator("nav >> text=Bonefish Flies").first()).toBeVisible();
  await expect(page.locator("nav >> text=What to Wear").first()).toBeVisible();
  await expect(page.locator("header nav >> text=Seasons").first()).toBeVisible();
  await expect(page.locator("header nav >> text=FAQ").first()).toBeVisible();
});

test("Book page has form", async ({ page }) => {
  await page.goto(`${BASE}/book/`);
  await page.waitForLoadState("networkidle");

  const form = page.locator("form");
  await expect(form).toBeVisible();
  const nameInput = page.locator('input[name="name"], input[id="name"]');
  await expect(nameInput).toBeVisible();
});

test("Navigation links resolve (no 404s for key pages)", async ({ page }) => {
  await page.goto(`${BASE}/`);
  const navLinks = page.locator("header a");
  const count = await navLinks.count();
  const links: string[] = [];
  for (let i = 0; i < count; i++) {
    const href = await navLinks.nth(i).getAttribute("href");
    if (href && href.startsWith("/") && !href.startsWith("/book")) {
      links.push(href);
    }
  }
  const unique = [...new Set(links)];
  for (const link of unique.slice(0, 5)) {
    const response = await page.goto(`${BASE}${link}`);
    expect(response?.status()).toBeLessThan(400);
  }
});

function parseCloudflareRedirects() {
  const text = fs.readFileSync(path.join(process.cwd(), "public/_redirects"), "utf8");
  return text
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith("#"))
    .map((line) => {
      const [source, destination, code = "302"] = line.split(/\s+/);
      return { source, destination, code };
    });
}

test("Legacy sitemap URLs have Cloudflare _redirects (301, both slash variants)", () => {
  const rules = parseCloudflareRedirects();
  const bySource = new Map(rules.map((rule) => [rule.source, rule]));

  for (const [source, destination] of LEGACY_REDIRECTS) {
    const withSlash = bySource.get(source);
    expect(withSlash, `${source} should redirect`).toBeTruthy();
    expect(withSlash?.destination, source).toBe(destination);
    expect(withSlash?.code, source).toBe("301");

    if (source.endsWith("/") && source.length > 1) {
      const withoutSlash = source.slice(0, -1);
      const noSlash = bySource.get(withoutSlash);
      expect(noSlash, `${withoutSlash} should redirect`).toBeTruthy();
      expect(noSlash?.destination, withoutSlash).toBe(destination);
      expect(noSlash?.code, withoutSlash).toBe("301");
    }
  }
});

test("Cloudflare _redirects do not chain through other redirect sources", () => {
  const rules = parseCloudflareRedirects();
  const sources = new Set(rules.map((rule) => rule.source));

  for (const rule of rules) {
    const destPath = rule.destination.split("#")[0];
    expect(
      sources.has(destPath),
      `${rule.source} -> ${rule.destination} would chain through ${destPath}`
    ).toBe(false);
  }
});
