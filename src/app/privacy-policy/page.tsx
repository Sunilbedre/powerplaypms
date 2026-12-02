import React from "react";
import type { Metadata } from "next";
import { getPageSeo, getPrivacyContent, getSiteSettings } from "@/lib/db";
import { PageBanner } from "@/components/PageBanner";
import { JsonLd } from "@/components/JsonLd";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPageSeo("/privacy-policy");
  return {
    title: seo?.title || "Privacy Policy | POWERPLAY Property and Facility Solutions",
    description: seo?.description,
    alternates: { canonical: "/privacy-policy" },
  };
}

export default async function PrivacyPolicyPage() {
  const [settings, privacy] = await Promise.all([getSiteSettings(), getPrivacyContent()]);

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${settings.domain}/` },
      { "@type": "ListItem", position: 2, name: "Privacy Policy", item: `${settings.domain}/privacy-policy` },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <PageBanner
        eyebrow="LEGAL & GOVERNANCE"
        title={privacy.pageTitle}
        subtitle={`Last Updated: ${privacy.lastUpdated}`}
        imageUrl="/images/banner-architecture.webp"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
      />

      <section className="section section-white">
        <div className="container" style={{ maxWidth: "880px" }}>
          <p className="lead-p" style={{ color: "var(--color-dark-text)", marginBottom: "32px" }}>
            {privacy.intro}
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
            {privacy.sections.map((sec) => (
              <div key={sec.heading}>
                <h2 className="h3-sub" style={{ marginBottom: "10px" }}>
                  {sec.heading}
                </h2>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  {sec.body.map((p, idx) => (
                    <p key={idx} className="body-p">
                      {p}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
