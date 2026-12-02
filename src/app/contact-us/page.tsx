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
            <div className={styles.stack} style={{ gap: "24px" }}>
              <div className={styles.contactCard}>
                <div className="eyebrow eyebrow-light">OFFICE &amp; LEADERSHIP</div>
                <h2 className="h3-sub">{settings.companyName}</h2>

                <div className={styles.contactRows}>
                  <div className={styles.contactRow}>
                    <UserCheck size={20} aria-hidden="true" />
                    <div>
                      <div className={styles.contactValue}>{settings.contactPerson}</div>
                      <div className={styles.contactSub}>{settings.contactDesignation}</div>
                    </div>
                  </div>

                  <div className={styles.contactRow}>
                    <Phone size={20} aria-hidden="true" />
                    <div>
                      <div className={styles.contactLabel}>Phone</div>
                      <a href={telHref} className={styles.contactValue}>
                        {settings.phone}
                      </a>
                    </div>
                  </div>

                  <div className={styles.contactRow}>
                    <Mail size={20} aria-hidden="true" />
                    <div>
                      <div className={styles.contactLabel}>Email</div>
                      <a href={`mailto:${settings.email}`} className={styles.contactValue}>
                        {settings.email}
                      </a>
                    </div>
                  </div>

                  <div className={styles.contactRow}>
                    <Globe size={20} aria-hidden="true" />
                    <div>
                      <div className={styles.contactLabel}>Website</div>
                      <a href={settings.domain} className={styles.contactValue}>
                        www.powerplaypfs.in
                      </a>
                    </div>
                  </div>

                  <div className={styles.contactRow}>
                    <MapPin size={20} aria-hidden="true" />
                    <div>
                      <div className={styles.contactLabel}>Office Address</div>
                      <address className={styles.contactAddress}>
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
                <div className={styles.mapFrame}>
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
                <div className="panel">
                  <div className="eyebrow" style={{ marginBottom: "6px" }}>
                    BENGALURU OFFICE LOCATION
                  </div>
                  <p className="card-p" style={{ marginBottom: "10px" }}>
                    {settings.addressLine1} {settings.addressLine2} {settings.addressLine3}
                  </p>
                  <p className={styles.mapNote}>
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
