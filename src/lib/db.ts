import fs from "fs";
import path from "path";
import { cache } from "react";
import { revalidateTag, unstable_cache } from "next/cache";
import initSqlJs, { type Database } from "sql.js";
import {
  DEFAULT_ABOUT_CONTENT,
  DEFAULT_HOMEPAGE_CONTENT,
  DEFAULT_INDUSTRIES,
  DEFAULT_LEADERSHIP_CONTENT,
  DEFAULT_PAGE_SEO,
  DEFAULT_PRIVACY_POLICY,
  DEFAULT_SERVICES,
  DEFAULT_SITE_SETTINGS,
  DEFAULT_TERMS_CONDITIONS,
  DEFAULT_WHY_POWERPLAY,
} from "./seed";
import type {
  AboutPageContent,
  EnquiryRecord,
  EnquiryStatus,
  HomepageContent,
  IndustryRecord,
  LeadershipContent,
  LegalPageContent,
  PageSeoRecord,
  ServiceRecord,
  SiteSettings,
  WhyPowerplayContent,
} from "./types";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_PATH = path.join(DATA_DIR, "powerplay.sqlite");
const WASM_PATH = path.join(process.cwd(), "node_modules/sql.js/dist/sql-wasm.wasm");
const CMS_REVALIDATE_SECONDS = 60;

function bustCmsCache() {
  try {
    revalidateTag("cms");
  } catch {
    // No-op outside a Next.js server request (e.g. one-off scripts).
  }
}

let dbInstance: Database | null = null;
let initPromise: Promise<Database> | null = null;

function persistDb(db: Database) {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const data = db.export();
  fs.writeFileSync(DB_PATH, Buffer.from(data));
}

function runSchemaAndSeed(db: Database) {
  db.run(`
    CREATE TABLE IF NOT EXISTS site_settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS cms_sections (
      id TEXT PRIMARY KEY,
      data_json TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS services (
      slug TEXT PRIMARY KEY,
      division TEXT NOT NULL,
      title TEXT NOT NULL,
      short_desc TEXT NOT NULL,
      hero_heading TEXT NOT NULL,
      hero_desc TEXT NOT NULL,
      image_url TEXT NOT NULL,
      banner_url TEXT NOT NULL,
      sort_order INTEGER NOT NULL,
      is_featured INTEGER NOT NULL,
      content_json TEXT NOT NULL,
      seo_title TEXT NOT NULL,
      seo_description TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS industries (
      slug TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      short_desc TEXT NOT NULL,
      detailed_desc TEXT NOT NULL,
      image_url TEXT NOT NULL,
      capabilities_json TEXT NOT NULL,
      sort_order INTEGER NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS page_seo (
      path TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      keywords TEXT NOT NULL,
      og_image TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS enquiries (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      reference_no TEXT UNIQUE NOT NULL,
      full_name TEXT NOT NULL,
      company TEXT NOT NULL DEFAULT '',
      email TEXT NOT NULL,
      mobile TEXT NOT NULL,
      property_location TEXT NOT NULL,
      property_type TEXT NOT NULL,
      required_service TEXT NOT NULL,
      message TEXT NOT NULL,
      consent INTEGER NOT NULL,
      source_page TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'New',
      internal_notes TEXT NOT NULL DEFAULT '',
      ip_address TEXT NOT NULL DEFAULT '',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS rate_limits (
      ip_address TEXT PRIMARY KEY,
      attempts INTEGER NOT NULL,
      window_start INTEGER NOT NULL
    );
  `);

  const now = new Date().toISOString();

  // Seed settings
  const existingSettings = db.exec("SELECT COUNT(*) FROM site_settings");
  if ((existingSettings[0]?.values[0]?.[0] as number) === 0) {
    const stmt = db.prepare("INSERT OR IGNORE INTO site_settings (key, value, updated_at) VALUES (?, ?, ?)");
    stmt.run(["settings", JSON.stringify(DEFAULT_SITE_SETTINGS), now]);
    stmt.free();
  }

  // Seed CMS sections
  const sections: [string, unknown][] = [
    ["homepage", DEFAULT_HOMEPAGE_CONTENT],
    ["about", DEFAULT_ABOUT_CONTENT],
    ["leadership", DEFAULT_LEADERSHIP_CONTENT],
    ["why", DEFAULT_WHY_POWERPLAY],
    ["privacy", DEFAULT_PRIVACY_POLICY],
    ["terms", DEFAULT_TERMS_CONDITIONS],
  ];
  const secStmt = db.prepare("INSERT OR IGNORE INTO cms_sections (id, data_json, updated_at) VALUES (?, ?, ?)");
  for (const [id, payload] of sections) {
    secStmt.run([id, JSON.stringify(payload), now]);
  }
  secStmt.free();

  // Seed services
  const svcStmt = db.prepare(`
    INSERT OR IGNORE INTO services (
      slug, division, title, short_desc, hero_heading, hero_desc, image_url, banner_url,
      sort_order, is_featured, content_json, seo_title, seo_description, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const s of DEFAULT_SERVICES) {
    svcStmt.run([
      s.slug,
      s.division,
      s.title,
      s.shortDesc,
      s.heroHeading,
      s.heroDesc,
      s.imageUrl,
      s.bannerUrl,
      s.sortOrder,
      s.isFeaturedHome ? 1 : 0,
      JSON.stringify(s.content),
      s.seoTitle,
      s.seoDescription,
      now,
    ]);
  }
  svcStmt.free();

  // Seed industries
  const indStmt = db.prepare(`
    INSERT OR IGNORE INTO industries (
      slug, title, short_desc, detailed_desc, image_url, capabilities_json, sort_order, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const ind of DEFAULT_INDUSTRIES) {
    indStmt.run([
      ind.slug,
      ind.title,
      ind.shortDesc,
      ind.detailedDesc,
      ind.imageUrl,
      JSON.stringify(ind.capabilities),
      ind.sortOrder,
      now,
    ]);
  }
  indStmt.free();

  // Seed page SEO
  const seoStmt = db.prepare(`
    INSERT OR IGNORE INTO page_seo (path, title, description, keywords, og_image, updated_at)
    VALUES (?, ?, ?, ?, ?, ?)
  `);
  for (const seo of DEFAULT_PAGE_SEO) {
    seoStmt.run([seo.path, seo.title, seo.description, seo.keywords, seo.ogImage, now]);
  }
  seoStmt.free();

  persistDb(db);
}

export async function getDb(): Promise<Database> {
  if (dbInstance) return dbInstance;
  if (!initPromise) {
    initPromise = (async () => {
      const SQL = await initSqlJs({
        locateFile: () => WASM_PATH,
      });
      if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      }
      let db: Database;
      if (fs.existsSync(DB_PATH)) {
        const buffer = fs.readFileSync(DB_PATH);
        db = new SQL.Database(buffer);
      } else {
        db = new SQL.Database();
      }
      runSchemaAndSeed(db);
      dbInstance = db;
      return db;
    })();
  }
  return initPromise;
}

function querySingle<T>(db: Database, sql: string, params: (string | number)[] = []): T | null {
  const stmt = db.prepare(sql);
  stmt.bind(params);
  let result: T | null = null;
  if (stmt.step()) {
    result = stmt.getAsObject() as T;
  }
  stmt.free();
  return result;
}

function queryAll<T>(db: Database, sql: string, params: (string | number)[] = []): T[] {
  const stmt = db.prepare(sql);
  stmt.bind(params);
  const rows: T[] = [];
  while (stmt.step()) {
    rows.push(stmt.getAsObject() as T);
  }
  stmt.free();
  return rows;
}

async function loadSiteSettings(): Promise<SiteSettings> {
  const db = await getDb();
  const row = querySingle<{ value: string }>(db, "SELECT value FROM site_settings WHERE key = 'settings'");
  if (!row) return DEFAULT_SITE_SETTINGS;
  try {
    return { ...DEFAULT_SITE_SETTINGS, ...JSON.parse(row.value) };
  } catch {
    return DEFAULT_SITE_SETTINGS;
  }
}

const getSiteSettingsCached = unstable_cache(loadSiteSettings, ["site-settings"], {
  revalidate: CMS_REVALIDATE_SECONDS,
  tags: ["cms"],
});

export const getSiteSettings = cache(getSiteSettingsCached);

export async function updateSiteSettings(settings: SiteSettings): Promise<SiteSettings> {
  const db = await getDb();
  const now = new Date().toISOString();
  db.run(
    "INSERT OR REPLACE INTO site_settings (key, value, updated_at) VALUES ('settings', ?, ?)",
    [JSON.stringify(settings), now]
  );
  persistDb(db);
  bustCmsCache();
  return settings;
}

async function loadCmsSection<T>(id: "homepage" | "about" | "leadership" | "why" | "privacy" | "terms"): Promise<T> {
  const db = await getDb();
  const row = querySingle<{ data_json: string }>(db, "SELECT data_json FROM cms_sections WHERE id = ?", [id]);
  if (row) {
    try {
      return JSON.parse(row.data_json) as T;
    } catch {
      // fall back
    }
  }
  const map: Record<string, unknown> = {
    homepage: DEFAULT_HOMEPAGE_CONTENT,
    about: DEFAULT_ABOUT_CONTENT,
    leadership: DEFAULT_LEADERSHIP_CONTENT,
    why: DEFAULT_WHY_POWERPLAY,
    privacy: DEFAULT_PRIVACY_POLICY,
    terms: DEFAULT_TERMS_CONDITIONS,
  };
  return map[id] as T;
}

export const getCmsSection = cache(async <T,>(id: "homepage" | "about" | "leadership" | "why" | "privacy" | "terms") => {
  const loader = unstable_cache(() => loadCmsSection<T>(id), ["cms-section", id], {
    revalidate: CMS_REVALIDATE_SECONDS,
    tags: ["cms"],
  });
  return loader();
});

export async function getHomepageContent(): Promise<HomepageContent> {
  return getCmsSection<HomepageContent>("homepage");
}
export async function getAboutContent(): Promise<AboutPageContent> {
  return getCmsSection<AboutPageContent>("about");
}
export async function getLeadershipContent(): Promise<LeadershipContent> {
  return getCmsSection<LeadershipContent>("leadership");
}
export async function getWhyContent(): Promise<WhyPowerplayContent> {
  return getCmsSection<WhyPowerplayContent>("why");
}
export async function getPrivacyContent(): Promise<LegalPageContent> {
  return getCmsSection<LegalPageContent>("privacy");
}
export async function getTermsContent(): Promise<LegalPageContent> {
  return getCmsSection<LegalPageContent>("terms");
}

export async function updateCmsSection(id: string, data: unknown): Promise<void> {
  const db = await getDb();
  const now = new Date().toISOString();
  db.run("INSERT OR REPLACE INTO cms_sections (id, data_json, updated_at) VALUES (?, ?, ?)", [
    id,
    JSON.stringify(data),
    now,
  ]);
  persistDb(db);
  bustCmsCache();
}

interface RawServiceRow {
  slug: string;
  division: "ifm" | "painting";
  title: string;
  short_desc: string;
  hero_heading: string;
  hero_desc: string;
  image_url: string;
  banner_url: string;
  sort_order: number;
  is_featured: number;
  content_json: string;
  seo_title: string;
  seo_description: string;
}

function mapServiceRow(row: RawServiceRow): ServiceRecord {
  return {
    slug: row.slug,
    division: row.division,
    title: row.title,
    shortDesc: row.short_desc,
    heroHeading: row.hero_heading,
    heroDesc: row.hero_desc,
    imageUrl: row.image_url,
    bannerUrl: row.banner_url,
    sortOrder: row.sort_order,
    isFeaturedHome: row.is_featured === 1,
    content: JSON.parse(row.content_json),
    seoTitle: row.seo_title,
    seoDescription: row.seo_description,
  };
}

async function loadServices(): Promise<ServiceRecord[]> {
  const db = await getDb();
  const rows = queryAll<RawServiceRow>(db, "SELECT * FROM services ORDER BY sort_order ASC");
  return rows.map(mapServiceRow);
}

const getServicesCached = unstable_cache(loadServices, ["services-all"], {
  revalidate: CMS_REVALIDATE_SECONDS,
  tags: ["cms"],
});

export const getServices = cache(getServicesCached);

async function loadServiceBySlug(slug: string): Promise<ServiceRecord | null> {
  const db = await getDb();
  const row = querySingle<RawServiceRow>(db, "SELECT * FROM services WHERE slug = ?", [slug]);
  return row ? mapServiceRow(row) : null;
}

export const getServiceBySlug = cache(async (slug: string) => {
  const loader = unstable_cache(() => loadServiceBySlug(slug), ["service", slug], {
    revalidate: CMS_REVALIDATE_SECONDS,
    tags: ["cms"],
  });
  return loader();
});

export async function updateService(service: ServiceRecord): Promise<void> {
  const db = await getDb();
  const now = new Date().toISOString();
  db.run(
    `INSERT OR REPLACE INTO services (
      slug, division, title, short_desc, hero_heading, hero_desc, image_url, banner_url,
      sort_order, is_featured, content_json, seo_title, seo_description, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      service.slug,
      service.division,
      service.title,
      service.shortDesc,
      service.heroHeading,
      service.heroDesc,
      service.imageUrl,
      service.bannerUrl,
      service.sortOrder,
      service.isFeaturedHome ? 1 : 0,
      JSON.stringify(service.content),
      service.seoTitle,
      service.seoDescription,
      now,
    ]
  );
  persistDb(db);
  bustCmsCache();
}

interface RawIndustryRow {
  slug: string;
  title: string;
  short_desc: string;
  detailed_desc: string;
  image_url: string;
  capabilities_json: string;
  sort_order: number;
}

async function loadIndustries(): Promise<IndustryRecord[]> {
  const db = await getDb();
  const rows = queryAll<RawIndustryRow>(db, "SELECT * FROM industries ORDER BY sort_order ASC");
  return rows.map((r) => ({
    slug: r.slug,
    title: r.title,
    shortDesc: r.short_desc,
    detailedDesc: r.detailed_desc,
    imageUrl: r.image_url,
    capabilities: JSON.parse(r.capabilities_json),
    sortOrder: r.sort_order,
  }));
}

const getIndustriesCached = unstable_cache(loadIndustries, ["industries-all"], {
  revalidate: CMS_REVALIDATE_SECONDS,
  tags: ["cms"],
});

export const getIndustries = cache(getIndustriesCached);

export async function updateIndustry(ind: IndustryRecord): Promise<void> {
  const db = await getDb();
  const now = new Date().toISOString();
  db.run(
    `INSERT OR REPLACE INTO industries (
      slug, title, short_desc, detailed_desc, image_url, capabilities_json, sort_order, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      ind.slug,
      ind.title,
      ind.shortDesc,
      ind.detailedDesc,
      ind.imageUrl,
      JSON.stringify(ind.capabilities),
      ind.sortOrder,
      now,
    ]
  );
  persistDb(db);
  bustCmsCache();
}

async function loadAllPageSeo(): Promise<PageSeoRecord[]> {
  const db = await getDb();
  const rows = queryAll<{
    path: string;
    title: string;
    description: string;
    keywords: string;
    og_image: string;
  }>(db, "SELECT path, title, description, keywords, og_image FROM page_seo ORDER BY path ASC");
  return rows.map((r) => ({
    path: r.path,
    title: r.title,
    description: r.description,
    keywords: r.keywords,
    ogImage: r.og_image,
  }));
}

const getAllPageSeoCached = unstable_cache(loadAllPageSeo, ["page-seo-all"], {
  revalidate: CMS_REVALIDATE_SECONDS,
  tags: ["cms"],
});

export const getAllPageSeo = cache(getAllPageSeoCached);

async function loadPageSeo(pagePath: string): Promise<PageSeoRecord | null> {
  const db = await getDb();
  const r = querySingle<{
    path: string;
    title: string;
    description: string;
    keywords: string;
    og_image: string;
  }>(db, "SELECT path, title, description, keywords, og_image FROM page_seo WHERE path = ?", [pagePath]);
  return r
    ? {
        path: r.path,
        title: r.title,
        description: r.description,
        keywords: r.keywords,
        ogImage: r.og_image,
      }
    : null;
}

export const getPageSeo = cache(async (pagePath: string) => {
  const loader = unstable_cache(() => loadPageSeo(pagePath), ["page-seo", pagePath], {
    revalidate: CMS_REVALIDATE_SECONDS,
    tags: ["cms"],
  });
  return loader();
});

export async function updatePageSeo(seo: PageSeoRecord): Promise<void> {
  const db = await getDb();
  const now = new Date().toISOString();
  db.run(
    "INSERT OR REPLACE INTO page_seo (path, title, description, keywords, og_image, updated_at) VALUES (?, ?, ?, ?, ?, ?)",
    [seo.path, seo.title, seo.description, seo.keywords, seo.ogImage, now]
  );
  persistDb(db);
  bustCmsCache();
}

export async function checkRateLimit(ipAddress: string, maxRequests = 8, windowMs = 15 * 60 * 1000): Promise<boolean> {
  const db = await getDb();
  const now = Date.now();
  const row = querySingle<{ attempts: number; window_start: number }>(
    db,
    "SELECT attempts, window_start FROM rate_limits WHERE ip_address = ?",
    [ipAddress]
  );

  if (!row || now - row.window_start > windowMs) {
    db.run("INSERT OR REPLACE INTO rate_limits (ip_address, attempts, window_start) VALUES (?, 1, ?)", [
      ipAddress,
      now,
    ]);
    persistDb(db);
    return true;
  }

  if (row.attempts >= maxRequests) {
    return false;
  }

  db.run("UPDATE rate_limits SET attempts = attempts + 1 WHERE ip_address = ?", [ipAddress]);
  persistDb(db);
  return true;
}

export async function createEnquiry(input: {
  fullName: string;
  company: string;
  email: string;
  mobile: string;
  propertyLocation: string;
  propertyType: string;
  requiredService: string;
  message: string;
  consent: boolean;
  sourcePage: string;
  ipAddress: string;
}): Promise<EnquiryRecord> {
  const db = await getDb();
  const nowDate = new Date();
  const now = nowDate.toISOString();
  const datePart = now.slice(0, 10).replace(/-/g, "");
  const randPart = Math.random().toString(36).substring(2, 6).toUpperCase();
  const referenceNo = `PP-${datePart}-${randPart}`;

  db.run(
    `INSERT INTO enquiries (
      reference_no, full_name, company, email, mobile, property_location, property_type,
      required_service, message, consent, source_page, status, internal_notes, ip_address, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'New', '', ?, ?, ?)`,
    [
      referenceNo,
      input.fullName,
      input.company,
      input.email,
      input.mobile,
      input.propertyLocation,
      input.propertyType,
      input.requiredService,
      input.message,
      input.consent ? 1 : 0,
      input.sourcePage,
      input.ipAddress,
      now,
      now,
    ]
  );
  persistDb(db);

  const created = querySingle<EnquiryRecord>(db, "SELECT * FROM enquiries WHERE reference_no = ?", [referenceNo]);
  return created!;
}

export async function listEnquiries(filters?: { status?: string; search?: string }): Promise<EnquiryRecord[]> {
  const db = await getDb();
  const clauses: string[] = [];
  const params: (string | number)[] = [];

  if (filters?.status && filters.status !== "All") {
    clauses.push("status = ?");
    params.push(filters.status);
  }
  if (filters?.search && filters.search.trim()) {
    const q = `%${filters.search.trim()}%`;
    clauses.push(
      "(reference_no LIKE ? OR full_name LIKE ? OR company LIKE ? OR email LIKE ? OR mobile LIKE ? OR property_location LIKE ?)"
    );
    params.push(q, q, q, q, q, q);
  }

  const where = clauses.length > 0 ? `WHERE ${clauses.join(" AND ")}` : "";
  return queryAll<EnquiryRecord>(db, `SELECT * FROM enquiries ${where} ORDER BY id DESC`, params);
}

export async function updateEnquiry(
  id: number,
  updates: { status?: EnquiryStatus; internal_notes?: string }
): Promise<EnquiryRecord | null> {
  const db = await getDb();
  const existing = querySingle<EnquiryRecord>(db, "SELECT * FROM enquiries WHERE id = ?", [id]);
  if (!existing) return null;

  const status = updates.status ?? existing.status;
  const notes = updates.internal_notes ?? existing.internal_notes;
  const now = new Date().toISOString();

  db.run("UPDATE enquiries SET status = ?, internal_notes = ?, updated_at = ? WHERE id = ?", [
    status,
    notes,
    now,
    id,
  ]);
  persistDb(db);
  return querySingle<EnquiryRecord>(db, "SELECT * FROM enquiries WHERE id = ?", [id]);
}

export async function deleteEnquiry(id: number): Promise<boolean> {
  const db = await getDb();
  const existing = querySingle<EnquiryRecord>(db, "SELECT * FROM enquiries WHERE id = ?", [id]);
  if (!existing) return false;
  db.run("DELETE FROM enquiries WHERE id = ?", [id]);
  persistDb(db);
  return true;
}
