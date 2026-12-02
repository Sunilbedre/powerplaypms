import React from "react";
import type { Metadata } from "next";
import { getPageSeo, getSiteSettings, getTermsContent } from "@/lib/db";
import { PageBanner } from "@/components/PageBanner";
import { JsonLd } from "@/components/JsonLd";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPageSeo("/terms-and-conditions");
  return {
    title: seo?.title || "Terms & Conditions | POWERPLAY Property and Facility Solutions",
    description: seo?.description,
    alternates: { canonical: "/terms-and-conditions" },
  };
}

export default async function TermsConditionsPage() {
  const [settings, terms] = await Promise.all([getSiteSettings(), getTermsContent()]);

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${settings.domain}/` },
      { "@type": "ListItem", position: 2, name: "Terms & Conditions", item: `${settings.domain}/terms-and-conditions` },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <PageBanner
        eyebrow="LEGAL & GOVERNANCE"
        title={terms.pageTitle}
        subtitle={`Last Updated: ${terms.lastUpdated}`}
        imageUrl="/images/banner-architecture.webp"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Terms & Conditions" }]}
      />

      <section className="section section-white">
        <div className="container" style={{ maxWidth: "880px" }}>
          <p className="lead-p" style={{ color: "var(--color-dark-text)", marginBottom: "32px" }}>
            {terms.intro}
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
            {terms.sections.map((sec) => (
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
