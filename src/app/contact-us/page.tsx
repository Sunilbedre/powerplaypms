import React from "react";
import type { Metadata } from "next";
import { Globe, Mail, MapPin, Phone, UserCheck } from "lucide-react";
import { getPageSeo, getSiteSettings } from "@/lib/db";
import { PageBanner } from "@/components/PageBanner";
import { EnquiryForm } from "@/components/EnquiryForm";
import { JsonLd } from "@/components/JsonLd";
import styles from "./../inner.module.css";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPageSeo("/contact-us");
  return {
    title: seo?.title || "Contact Us | POWERPLAY Property and Facility Solutions Bengaluru",
    description: seo?.description,
    keywords: seo?.keywords,
    alternates: { canonical: "/contact-us" },
    openGraph: {
      title: seo?.title,
      description: seo?.description,
      url: "https://www.powerplaypfs.in/contact-us",
      images: [{ url: seo?.ogImage || "/images/og-powerplay.jpg", width: 1200, height: 630 }],
    },
  };
}

export default async function ContactUsPage() {
  const settings = await getSiteSettings();
  const telHref = `tel:${settings.phone.replace(/[^+\d]/g, "")}`;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${settings.domain}/` },
      { "@type": "ListItem", position: 2, name: "Contact Us", item: `${settings.domain}/contact-us` },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} />

      <PageBanner
        eyebrow="CONTACT POWERPLAY"
        title="Let’s Discuss Your Property Requirements."
        subtitle="Connect with POWERPLAY to explore facility management, property maintenance, painting and protective coating solutions tailored to your requirements."
        imageUrl="/images/banner-architecture.webp"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
      />

      <section className="section section-offwhite">
        <div className="container">
          <div className={styles.contactLayout}>
            {/* Left: Contact Information Card */}
            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              <div
                style={{
                  backgroundColor: "var(--color-navy)",
                  color: "#FFFFFF",
                  borderRadius: "var(--radius-lg)",
                  padding: "32px",
                  boxShadow: "var(--shadow-md)",
                }}
              >
                <div className="eyebrow eyebrow-light">OFFICE &amp; LEADERSHIP</div>
                <h2 className="h3-sub" style={{ color: "#FFFFFF", marginBottom: "22px" }}>
                  {settings.companyName}
                </h2>

                <div style={{ display: "flex", flexDirection: "column", gap: "18px", fontSize: "15px" }}>
                  <div style={{ display: "flex", alignItems: "flex-start", gap: "14px" }}>
                    <UserCheck size={20} color="#FF9618" style={{ marginTop: "3px", flexShrink: 0 }} />
                    <div>
                      <div style={{ fontWeight: 700, color: "#FFFFFF" }}>{settings.contactPerson}</div>
                      <div style={{ color: "#C8D6E2", fontSize: "14px" }}>{settings.contactDesignation}</div>
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "flex-start", gap: "14px" }}>
                    <Phone size={20} color="#FF9618" style={{ marginTop: "3px", flexShrink: 0 }} />
                    <div>
                      <div style={{ fontSize: "12px", color: "#9EB2C2", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                        Phone
                      </div>
                      <a href={telHref} style={{ color: "#FFFFFF", fontWeight: 600 }}>
                        {settings.phone}
                      </a>
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "flex-start", gap: "14px" }}>
                    <Mail size={20} color="#FF9618" style={{ marginTop: "3px", flexShrink: 0 }} />
                    <div>
                      <div style={{ fontSize: "12px", color: "#9EB2C2", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                        Email
                      </div>
                      <a href={`mailto:${settings.email}`} style={{ color: "#FFFFFF", fontWeight: 600, wordBreak: "break-word" }}>
                        {settings.email}
                      </a>
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "flex-start", gap: "14px" }}>
                    <Globe size={20} color="#FF9618" style={{ marginTop: "3px", flexShrink: 0 }} />
                    <div>
                      <div style={{ fontSize: "12px", color: "#9EB2C2", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                        Website
                      </div>
                      <a href={settings.domain} style={{ color: "#FFFFFF", fontWeight: 600 }}>
                        www.powerplaypfs.in
                      </a>
                    </div>
                  </div>

                  <div style={{ display: "flex", alignItems: "flex-start", gap: "14px" }}>
                    <MapPin size={20} color="#FF9618" style={{ marginTop: "3px", flexShrink: 0 }} />
                    <div>
                      <div style={{ fontSize: "12px", color: "#9EB2C2", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                        Office Address
                      </div>
                      <address style={{ fontStyle: "normal", color: "#E3ECF3", lineHeight: 1.65 }}>
                        {settings.addressLine1}
                        <br />
                        {settings.addressLine2}
                        <br />
                        {settings.addressLine3}
                      </address>
                    </div>
                  </div>
                </div>
              </div>

              {/* Verified Map Embed — rendered only after verified office coordinates are enabled in CMS */}
              {settings.mapsEmbedEnabled && settings.mapsEmbedUrl ? (
                <div
                  style={{
                    borderRadius: "var(--radius-lg)",
                    overflow: "hidden",
                    border: "1px solid var(--color-border)",
                    backgroundColor: "var(--color-white)",
                  }}
                >
                  <iframe
                    src={settings.mapsEmbedUrl}
                    title="POWERPLAY Office Location Map"
                    width="100%"
                    height="280"
                    style={{ border: 0, display: "block" }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              ) : (
                <div
                  style={{
                    backgroundColor: "var(--color-white)",
                    border: "1px solid var(--color-border)",
                    borderRadius: "var(--radius-lg)",
                    padding: "24px",
                  }}
                >
                  <div className="eyebrow" style={{ marginBottom: "6px" }}>
                    BENGALURU OFFICE LOCATION
                  </div>
                  <p className="card-p" style={{ marginBottom: "10px" }}>
                    {settings.addressLine1} {settings.addressLine2} {settings.addressLine3}
                  </p>
                  <p style={{ fontSize: "13px", color: "var(--color-secondary-text)", margin: 0 }}>
                    Interactive map preview can be enabled in the CMS portal once exact pin verification is confirmed.
                  </p>
                </div>
              )}
            </div>

            {/* Right: Enquiry Form */}
            <EnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
