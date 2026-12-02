import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import {
  getAboutContent,
  getAllPageSeo,
  getHomepageContent,
  getIndustries,
  getLeadershipContent,
  getPrivacyContent,
  getServices,
  getSiteSettings,
  getTermsContent,
  getWhyContent,
  updateCmsSection,
  updateIndustry,
  updatePageSeo,
  updateService,
  updateSiteSettings,
} from "@/lib/db";

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [settings, homepage, about, leadership, why, privacy, terms, services, industries, seo] = await Promise.all([
    getSiteSettings(),
    getHomepageContent(),
    getAboutContent(),
    getLeadershipContent(),
    getWhyContent(),
    getPrivacyContent(),
    getTermsContent(),
    getServices(),
    getIndustries(),
    getAllPageSeo(),
  ]);

  return NextResponse.json({
    settings,
    homepage,
    about,
    leadership,
    why,
    privacy,
    terms,
    services,
    industries,
    seo,
  });
}

export async function PUT(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const { section, payload } = body as { section: string; payload: unknown };

  if (!section || !payload) {
    return NextResponse.json({ error: "Missing section or payload" }, { status: 400 });
  }

  switch (section) {
    case "settings":
      await updateSiteSettings(payload as Parameters<typeof updateSiteSettings>[0]);
      break;
    case "homepage":
    case "about":
    case "leadership":
    case "why":
    case "privacy":
    case "terms":
      await updateCmsSection(section, payload);
      break;
    case "service":
      await updateService(payload as Parameters<typeof updateService>[0]);
      break;
    case "industry":
      await updateIndustry(payload as Parameters<typeof updateIndustry>[0]);
      break;
    case "seo":
      await updatePageSeo(payload as Parameters<typeof updatePageSeo>[0]);
      break;
    default:
      return NextResponse.json({ error: "Unknown CMS section" }, { status: 400 });
  }

  return NextResponse.json({ success: true });
}
