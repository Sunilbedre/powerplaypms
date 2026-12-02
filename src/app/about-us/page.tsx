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
              <div className={styles.stackTight}>
                {about.overviewParagraphs.map((p, idx) => (
                  <p key={idx} className="body-p">
                    {p}
                  </p>
                ))}
              </div>
              <div style={{ marginTop: "28px", display: "flex", flexWrap: "wrap", gap: "12px" }}>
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
          <div className="section-head">
            <div className="eyebrow">PURPOSE &amp; DIRECTION</div>
            <h2 className="h2-section">Guiding Principles of Our Operations</h2>
          </div>

          <div className="grid-2">
            {pillars.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="panel panel--accent">
                  <div className={styles.pillarHead}>
                    <div className={styles.pillarIcon}>
                      <Icon size={22} aria-hidden="true" />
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
          <div className="section-head">
            <div className="eyebrow">OUR CORE VALUES</div>
            <h2 className="h2-section">Built on Accountability &amp; Workmanship</h2>
          </div>

          <div className="grid-3">
            {about.coreValues.map((val, index) => (
              <div key={val} className={styles.valueTile}>
                <span className={styles.valueNum}>0{index + 1}</span>
                <span className="h-service" style={{ fontSize: "var(--fs-card-feature)" }}>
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
          <div className="section-head">
            <div className="eyebrow">OUR BUSINESS DIVISIONS</div>
            <h2 className="h2-section">Two Specialised Divisions Under One Roof</h2>
          </div>

          <div className="grid-2" style={{ alignItems: "stretch" }}>
            {home.divisions.map((div) => (
              <div key={div.id} className={`card ${styles.aboutDivision}`}>
                <div className="eyebrow" style={{ marginBottom: "8px" }}>{div.number}</div>
                <h3 className="h-division">{div.title}</h3>
                <p className={styles.divisionDesc}>{div.description}</p>
                <ul className="check-list">
                  {div.services.map((s) => (
                    <li key={s}>
                      <Check size={16} strokeWidth={2.5} aria-hidden="true" />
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
