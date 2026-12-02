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
import styles from "./../inner.module.css";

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
          <div className="section-head">
            <div className="eyebrow">OUR DIFFERENTIATORS</div>
            <h2 className="h2-section">Accountability Across Every Service Line</h2>
          </div>

          <div className="grid-2">
            {why.differentiators.map((diff, idx) => (
              <div key={diff.title} className={`card ${styles.diffCard}`}>
                <div className={styles.diffIcon}>
                  <CheckCircle2 size={22} aria-hidden="true" />
                </div>
                <div>
                  <div className={styles.diffNum}>{String(idx + 1).padStart(2, "0")}</div>
                  <h3 className="h-feature">{diff.title}</h3>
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
          <div className={styles.whyIntro}>
            <div className="eyebrow eyebrow-light">ACCOUNTABLE PARTNERSHIP</div>
            <h2 className="h2-section" style={{ marginBottom: "16px" }}>
              {why.commitmentHeading}
            </h2>
            <p className="lead-p">{why.commitmentCopy}</p>
            <blockquote className={styles.quote}>{why.closingStatement}</blockquote>
          </div>
        </div>
      </section>

      {/* 6-Step Operating Methodology */}
      <section className="section section-offwhite">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">{home.methodologyEyebrow}</div>
            <h2 className="h2-section">{home.methodologyHeading}</h2>
            <p className="lead-p">{home.methodologyNote}</p>
          </div>

          <div className={homeStyles.methodGrid}>
            {home.methodologySteps.map((st) => (
              <div key={st.step} className={homeStyles.methodStep}>
                <div className={homeStyles.methodStepNum}>{st.step}</div>
                <h3 className={homeStyles.methodStepTitle}>{st.title}</h3>
                <p className={homeStyles.methodStepText}>{st.description}</p>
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
