import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { getHomepageContent, getPageSeo, getSiteSettings, getWhyContent } from "@/lib/db";
import { PageBanner } from "@/components/PageBanner";
import { BuildingOutlineGraphic } from "@/components/BuildingOutlineGraphic";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import homeStyles from "./../home.module.css";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPageSeo("/why-powerplay");
  return {
    title: seo?.title || "Why POWERPLAY | Accountable Property & Facility Management",
    description: seo?.description,
    keywords: seo?.keywords,
    alternates: { canonical: "/why-powerplay" },
    openGraph: {
      title: seo?.title,
      description: seo?.description,
      url: "https://www.powerplaypfs.in/why-powerplay",
      images: [{ url: seo?.ogImage || "/images/og-powerplay.jpg", width: 1200, height: 630 }],
    },
  };
}

export default async function WhyPowerplayPage() {
  const [settings, why, home] = await Promise.all([
    getSiteSettings(),
    getWhyContent(),
    getHomepageContent(),
  ]);

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${settings.domain}/` },
      { "@type": "ListItem", position: 2, name: "Why POWERPLAY", item: `${settings.domain}/why-powerplay` },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      <PageBanner
        eyebrow="THE POWERPLAY ADVANTAGE"
        title={why.pageTitle}
        subtitle={why.description}
        imageUrl={why.bannerImage}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Why POWERPLAY" }]}
      />

      {/* 10 Differentiators */}
      <section className="section section-white">
        <div className="container">
          <div style={{ maxWidth: "700px", marginBottom: "40px" }}>
            <div className="eyebrow">OUR DIFFERENTIATORS</div>
            <h2 className="h2-section">Accountability Across Every Service Line</h2>
          </div>

          <div className="grid-2">
            {why.differentiators.map((diff, idx) => (
              <div
                key={diff.title}
                className="card"
                style={{
                  padding: "26px 28px",
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "16px",
                }}
              >
                <div
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "8px",
                    backgroundColor: "var(--color-light-teal)",
                    color: "var(--color-teal)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    marginTop: "2px",
                  }}
                >
                  <CheckCircle2 size={20} />
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontSize: "11.5px",
                      fontWeight: 700,
                      color: "var(--color-orange)",
                      letterSpacing: "0.08em",
                      marginBottom: "4px",
                    }}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </div>
                  <h3 className="h4-card" style={{ marginBottom: "6px", textTransform: "capitalize" }}>
                    {diff.title}
                  </h3>
                  <p className="card-p">{diff.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Commitment & Closing Statement */}
      <section className="section section-navy" style={{ overflow: "hidden" }}>
        <BuildingOutlineGraphic opacity={0.07} variant="light" position="right" />
        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <div style={{ maxWidth: "820px" }}>
            <div className="eyebrow eyebrow-light">ACCOUNTABLE PARTNERSHIP</div>
            <h2 className="h2-section" style={{ marginBottom: "18px" }}>
              {why.commitmentHeading}
            </h2>
            <p className="lead-p" style={{ color: "#DCE8EF", marginBottom: "24px" }}>
              {why.commitmentCopy}
            </p>
            <blockquote
              style={{
                margin: 0,
                padding: "20px 24px",
                borderLeft: "4px solid var(--color-orange)",
                background: "rgba(255,255,255,0.06)",
                borderRadius: "0 var(--radius-md) var(--radius-md) 0",
                fontFamily: "var(--font-heading)",
                fontSize: "20px",
                fontWeight: 700,
                color: "#FFFFFF",
                lineHeight: 1.45,
              }}
            >
              {why.closingStatement}
            </blockquote>
          </div>
        </div>
      </section>

      {/* 6-Step Operating Methodology */}
      <section className="section section-offwhite">
        <div className="container">
          <div style={{ maxWidth: "740px", marginBottom: "40px" }}>
            <div className="eyebrow">{home.methodologyEyebrow}</div>
            <h2 className="h2-section" style={{ marginBottom: "10px" }}>
              {home.methodologyHeading}
            </h2>
            <p className="card-p">{home.methodologyNote}</p>
          </div>

          <div className={homeStyles.methodGrid}>
            {home.methodologySteps.map((st) => (
              <div key={st.step} className={homeStyles.methodStep}>
                <div className={homeStyles.methodStepNum}>{st.step} —</div>
                <h3 className="h4-card" style={{ marginBottom: "8px" }}>
                  {st.title}
                </h3>
                <p className="card-p" style={{ fontSize: "14px", lineHeight: 1.6 }}>
                  {st.description}
                </p>
              </div>
            ))}
          </div>

          <div style={{ marginTop: "36px" }}>
            <Link href="/contact-us#enquiry-form" className="btn btn-primary">
              <span>Request a Consultation</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        heading="Ready for Coordinated, Accountable Property Care?"
        description="Speak with POWERPLAY to structure a facility management or painting & coatings plan tailored to your property."
        phone={settings.phone}
      />
    </>
  );
}
