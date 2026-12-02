import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { getIndustries, getPageSeo, getSiteSettings } from "@/lib/db";
import { PageBanner } from "@/components/PageBanner";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import styles from "./../inner.module.css";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPageSeo("/industries");
  return {
    title: seo?.title || "Industries We Serve | POWERPLAY Property and Facility Solutions",
    description: seo?.description,
    keywords: seo?.keywords,
    alternates: { canonical: "/industries" },
    openGraph: {
      title: seo?.title,
      description: seo?.description,
      url: "https://www.powerplaypfs.in/industries",
      images: [{ url: seo?.ogImage || "/images/og-powerplay.jpg", width: 1200, height: 630 }],
    },
  };
}

export default async function IndustriesPage() {
  const [settings, industries] = await Promise.all([getSiteSettings(), getIndustries()]);

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${settings.domain}/` },
      { "@type": "ListItem", position: 2, name: "Industries We Serve", item: `${settings.domain}/industries` },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      <PageBanner
        eyebrow="SECTOR-SPECIFIC SOLUTIONS"
        title="Specialised Solutions Across Diverse Environments."
        subtitle="Property and facility solutions designed around the operational requirements of different sectors."
        imageUrl="/images/banner-architecture.webp"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Industries We Serve" }]}
      />

      {industries.map((ind, idx) => {
        const isOdd = idx % 2 === 1;
        return (
          <section
            key={ind.slug}
            id={ind.slug}
            className={`section ${isOdd ? "section-offwhite" : "section-white"}`}
          >
            <div className="container">
              <div className={`${styles.industryRow} ${isOdd ? styles.industryRowReversed : ""}`}>
                <div className={styles.industryPhotoCol}>
                  <div className={styles.photoBox}>
                    <Image
                      src={ind.imageUrl}
                      alt={ind.title}
                      fill
                      sizes="(max-width: 960px) 100vw, 48vw"
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                </div>

                <div className={styles.industryTextCol}>
                  <div className="eyebrow">SECTOR 0{idx + 1}</div>
                  <h2 className="h2-section" style={{ marginBottom: "14px" }}>
                    {ind.title}
                  </h2>
                  <p className="body-p" style={{ marginBottom: "20px" }}>
                    {ind.detailedDesc}
                  </p>

                  <ul
                    style={{
                      listStyle: "none",
                      padding: 0,
                      margin: "0 0 26px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "10px",
                    }}
                  >
                    {ind.capabilities.map((cap) => (
                      <li key={cap} style={{ display: "flex", alignItems: "flex-start", gap: "10px", fontSize: "15px" }}>
                        <CheckCircle2 size={17} color="#008B98" style={{ marginTop: "4px", flexShrink: 0 }} />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>

                  <Link href="/contact-us#enquiry-form" className="btn btn-primary">
                    <span>Enquire for {ind.title}</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      <CtaBand
        heading="Tailored Support for Your Property Environment."
        description="Tell us about your building or workspace in Bengaluru and our team will prepare a practical service scope."
        phone={settings.phone}
      />
    </>
  );
}
