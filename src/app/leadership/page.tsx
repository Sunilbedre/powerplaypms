import React from "react";
import type { Metadata } from "next";
import { Award, Briefcase, CheckCircle2, GraduationCap, Shield, Users } from "lucide-react";
import { getLeadershipContent, getPageSeo, getSiteSettings } from "@/lib/db";
import { PageBanner } from "@/components/PageBanner";
import { PartnerPortraitCard } from "@/components/PartnerPortraitCard";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import styles from "./../inner.module.css";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPageSeo("/leadership");
  return {
    title: seo?.title || "Leadership — AB Prasanna Erappa | POWERPLAY",
    description: seo?.description,
    keywords: seo?.keywords,
    alternates: { canonical: "/leadership" },
    openGraph: {
      title: seo?.title,
      description: seo?.description,
      url: "https://www.powerplaypfs.in/leadership",
      images: [{ url: seo?.ogImage || "/images/og-powerplay.jpg", width: 1200, height: 630 }],
    },
  };
}

export default async function LeadershipPage() {
  const [settings, leadership] = await Promise.all([getSiteSettings(), getLeadershipContent()]);

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${settings.domain}/` },
      { "@type": "ListItem", position: 2, name: "Leadership", item: `${settings.domain}/leadership` },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      <PageBanner
        eyebrow="LEADERSHIP"
        title={leadership.pageTitle}
        subtitle={leadership.subtitle}
        imageUrl={leadership.bannerImage}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Leadership" }]}
      />

      {/* Managing Partner Bio */}
      <section className="section section-white">
        <div className="container">
          <div className={styles.splitImageLeft}>
            <PartnerPortraitCard
              name={leadership.name}
              designation={leadership.designation}
              experienceHighlight={leadership.experienceHighlight}
              photoUrl={settings.partnerPhotoUrl}
            />

            <div>
              <div className="eyebrow">MANAGING PARTNER</div>
              <h2 className="h2-section" style={{ marginBottom: "8px" }}>
                {leadership.name}
              </h2>
              <p
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "17px",
                  fontWeight: 650,
                  color: "var(--color-teal)",
                  marginBottom: "22px",
                }}
              >
                {leadership.designation} • {leadership.experienceHighlight}
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
                {leadership.bioParagraphs.map((para, idx) => (
                  <p key={idx} className="body-p">
                    {para}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Academic Qualifications, Leadership Training & Community */}
      <section className="section section-offwhite">
        <div className="container">
          <div className="grid-3">
            <div className="card" style={{ padding: "var(--card-p)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "18px" }}>
                <GraduationCap size={22} color="#008B98" />
                <h3 className="h4-card">Academic Qualifications</h3>
              </div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
                {leadership.academicQualifications.map((q) => (
                  <li key={q} style={{ display: "flex", alignItems: "flex-start", gap: "10px", fontSize: "15px" }}>
                    <CheckCircle2 size={16} color="#008B98" style={{ marginTop: "4px", flexShrink: 0 }} />
                    <span>{q}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card" style={{ padding: "var(--card-p)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "18px" }}>
                <Award size={22} color="#008B98" />
                <h3 className="h4-card">Leadership &amp; Professional Training</h3>
              </div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
                {leadership.leadershipTraining.map((t) => (
                  <li key={t} style={{ display: "flex", alignItems: "flex-start", gap: "10px", fontSize: "15px" }}>
                    <CheckCircle2 size={16} color="#008B98" style={{ marginTop: "4px", flexShrink: 0 }} />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card" style={{ padding: "var(--card-p)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "18px" }}>
                <Users size={22} color="#008B98" />
                <h3 className="h4-card">Service &amp; Community Experience</h3>
              </div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
                {leadership.serviceCommunityExperience.map((s) => (
                  <li key={s} style={{ display: "flex", alignItems: "flex-start", gap: "10px", fontSize: "15px" }}>
                    <CheckCircle2 size={16} color="#008B98" style={{ marginTop: "4px", flexShrink: 0 }} />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p
            style={{
              marginTop: "22px",
              fontSize: "13.5px",
              color: "var(--color-secondary-text)",
              backgroundColor: "var(--color-white)",
              border: "1px solid var(--color-border)",
              borderRadius: "var(--radius-sm)",
              padding: "12px 16px",
            }}
          >
            {leadership.credentialsDisclaimer}
          </p>
        </div>
      </section>

      {/* Previous Professional Exposure (Clean Text-Based Layout) */}
      <section className="section section-white">
        <div className="container">
          <div style={{ maxWidth: "740px", marginBottom: "28px" }}>
            <div className="eyebrow">CAREER BACKGROUND</div>
            <h2 className="h2-section" style={{ marginBottom: "10px" }}>
              Previous Professional Exposure
            </h2>
            <p className="card-p">{leadership.previousExposureDisclaimer}</p>
          </div>

          <div className="grid-3" style={{ gap: "18px" }}>
            {leadership.previousProfessionalExposure.map((org) => (
              <div
                key={org}
                style={{
                  padding: "20px 24px",
                  borderRadius: "var(--radius-md)",
                  border: "1px solid var(--color-border)",
                  backgroundColor: "var(--color-off-white)",
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                }}
              >
                <Briefcase size={18} color="#052747" aria-hidden="true" />
                <span
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "17px",
                    fontWeight: 700,
                    color: "var(--color-navy)",
                  }}
                >
                  {org}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What This Means for Clients */}
      <section className="section section-light-teal">
        <div className="container">
          <div style={{ maxWidth: "680px", marginBottom: "36px" }}>
            <div className="eyebrow">CLIENT VALUE</div>
            <h2 className="h2-section">What This Means for Clients</h2>
          </div>

          <div className="grid-4" style={{ gap: "18px" }}>
            {leadership.clientBenefits.map((benefit) => (
              <div
                key={benefit}
                style={{
                  backgroundColor: "var(--color-white)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "var(--radius-md)",
                  padding: "22px 20px",
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "12px",
                  boxShadow: "var(--shadow-xs)",
                }}
              >
                <Shield size={18} color="#008B98" style={{ marginTop: "3px", flexShrink: 0 }} />
                <span
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "15px",
                    fontWeight: 650,
                    color: "var(--color-navy)",
                    lineHeight: 1.4,
                  }}
                >
                  {benefit}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        heading="Connect Directly with POWERPLAY Leadership."
        description="Speak with AB Prasanna Erappa and the POWERPLAY team about your property management or facility requirements in Bengaluru."
        phone={settings.phone}
      />
    </>
  );
}
