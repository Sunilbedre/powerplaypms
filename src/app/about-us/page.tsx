import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check, CheckCircle2, Compass, Shield, Target } from "lucide-react";
import { getAboutContent, getHomepageContent, getPageSeo, getSiteSettings } from "@/lib/db";
import { PageBanner } from "@/components/PageBanner";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import styles from "./../inner.module.css";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPageSeo("/about-us");
  return {
    title: seo?.title || "About Us | POWERPLAY Property and Facility Solutions Bengaluru",
    description: seo?.description,
    keywords: seo?.keywords,
    alternates: { canonical: "/about-us" },
    openGraph: {
      title: seo?.title,
      description: seo?.description,
      url: "https://www.powerplaypfs.in/about-us",
      images: [{ url: seo?.ogImage || "/images/og-powerplay.jpg", width: 1200, height: 630 }],
    },
  };
}

export default async function AboutUsPage() {
  const [settings, about, home] = await Promise.all([
    getSiteSettings(),
    getAboutContent(),
    getHomepageContent(),
  ]);

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${settings.domain}/` },
      { "@type": "ListItem", position: 2, name: "About Us", item: `${settings.domain}/about-us` },
    ],
  };

  const pillars = [
    { label: "Our Objective", text: about.objective, icon: Target },
    { label: "Our Mission", text: about.mission, icon: Compass },
    { label: "Our Policy", text: about.policy, icon: Shield },
    { label: "Our Strategy", text: about.strategy, icon: CheckCircle2 },
  ];

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      <PageBanner
        eyebrow="ABOUT POWERPLAY"
        title={about.pageTitle}
        subtitle={about.subtitle}
        imageUrl={about.bannerImage}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      {/* Company Overview */}
      <section className="section section-white">
        <div className="container">
          <div className={styles.splitLayout}>
            <div className={styles.photoBox} style={{ aspectRatio: "800 / 650" }}>
              <Image
                src={settings.aboutImage || "/images/about-company.webp"}
                alt="POWERPLAY Bengaluru corporate property and facility architecture"
                fill
                sizes="(max-width: 960px) 100vw, 48vw"
                style={{ objectFit: "cover" }}
              />
            </div>

            <div>
              <div className="eyebrow">COMPANY OVERVIEW</div>
              <h2 className="h2-section" style={{ marginBottom: "20px" }}>
                One Coordinated Management Team for Complete Property Care.
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                {about.overviewParagraphs.map((p, idx) => (
                  <p key={idx} className="body-p">
                    {p}
                  </p>
                ))}
              </div>
              <div style={{ marginTop: "26px", display: "flex", flexWrap: "wrap", gap: "12px" }}>
                <Link href="/leadership" className="btn btn-navy">
                  <span>Meet Our Managing Partner</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link href="/why-powerplay" className="btn btn-outline-navy">
                  Why Choose POWERPLAY
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Objective, Mission, Policy, Strategy */}
      <section className="section section-offwhite">
        <div className="container">
          <div style={{ maxWidth: "680px", marginBottom: "40px" }}>
            <div className="eyebrow">PURPOSE &amp; DIRECTION</div>
            <h2 className="h2-section">Guiding Principles of Our Operations</h2>
          </div>

          <div className="grid-2">
            {pillars.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="card"
                  style={{ padding: "var(--card-p)", borderTop: "3px solid var(--color-teal)" }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "14px" }}>
                    <div
                      style={{
                        width: "42px",
                        height: "42px",
                        borderRadius: "var(--radius-md)",
                        backgroundColor: "var(--color-light-teal)",
                        color: "var(--color-navy)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Icon size={20} />
                    </div>
                    <h3 className="h3-sub">{item.label}</h3>
                  </div>
                  <p className="body-p">{item.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Core Values */}
      <section className="section section-white">
        <div className="container">
          <div style={{ maxWidth: "680px", marginBottom: "36px" }}>
            <div className="eyebrow">OUR CORE VALUES</div>
            <h2 className="h2-section">Built on Accountability &amp; Workmanship</h2>
          </div>

          <div className="grid-3">
            {about.coreValues.map((val, index) => (
              <div
                key={val}
                style={{
                  padding: "24px 26px",
                  backgroundColor: "var(--color-light-teal)",
                  border: "1px solid rgba(0,139,152,0.22)",
                  borderRadius: "var(--radius-md)",
                  display: "flex",
                  alignItems: "center",
                  gap: "14px",
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontWeight: 800,
                    fontSize: "15px",
                    color: "var(--color-orange)",
                    backgroundColor: "var(--color-navy)",
                    width: "34px",
                    height: "34px",
                    borderRadius: "6px",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  0{index + 1}
                </span>
                <span className="h4-card" style={{ color: "var(--color-navy)" }}>
                  {val}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Two Business Divisions */}
      <section className="section section-offwhite">
        <div className="container">
          <div style={{ maxWidth: "700px", marginBottom: "36px" }}>
            <div className="eyebrow">OUR BUSINESS DIVISIONS</div>
            <h2 className="h2-section">Two Specialised Divisions Under One Roof</h2>
          </div>

          <div className="grid-2">
            {home.divisions.map((div) => (
              <div key={div.id} className="card" style={{ padding: "var(--card-p)", display: "flex", flexDirection: "column" }}>
                <div className="eyebrow" style={{ marginBottom: "6px" }}>{div.number}</div>
                <h3 className="h3-sub" style={{ marginBottom: "10px" }}>{div.title}</h3>
                <p className="card-p" style={{ marginBottom: "18px" }}>{div.description}</p>
                <ul style={{ listStyle: "none", padding: 0, margin: "0 0 24px", display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "8px 14px" }}>
                  {div.services.map((s) => (
                    <li key={s} style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "14px" }}>
                      <Check size={15} color="#008B98" aria-hidden="true" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
                <div style={{ marginTop: "auto" }}>
                  <Link href={div.href} className="btn btn-secondary-teal">
                    <span>{div.ctaLabel}</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        heading="Partner with POWERPLAY for Your Property."
        description="Connect with our team in Bengaluru to discuss integrated facility management or painting & protective coating solutions."
        phone={settings.phone}
      />
    </>
  );
}
