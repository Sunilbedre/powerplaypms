import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Info, Phone } from "lucide-react";
import { getServiceBySlug, getServices, getSiteSettings } from "@/lib/db";
import { PageBanner } from "@/components/PageBanner";
import { FacilityEcosystemDiagram } from "@/components/FacilityEcosystemDiagram";
import { EnquiryForm } from "@/components/EnquiryForm";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import styles from "./../../inner.module.css";

export const revalidate = 60;

export async function generateStaticParams() {
  const services = await getServices();
  return services.map((svc) => ({ slug: svc.slug }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const svc = await getServiceBySlug(slug);
  if (!svc) {
    return { title: "Service Not Found | POWERPLAY" };
  }
  return {
    title: svc.seoTitle,
    description: svc.seoDescription,
    alternates: { canonical: `/services/${svc.slug}` },
    openGraph: {
      title: svc.seoTitle,
      description: svc.seoDescription,
      url: `https://www.powerplaypfs.in/services/${svc.slug}`,
      images: [{ url: "/images/og-powerplay.jpg", width: 1200, height: 630 }],
    },
  };
}

const SERVICE_FORM_MAP: Record<string, string> = {
  "integrated-facility-management": "Integrated Facility Management",
  "engineering-mep-utilities": "Engineering, MEP & Utilities",
  "facility-soft-services": "Housekeeping & Soft Services",
  "safety-security-compliance": "Safety & Security",
  "civil-space-grounds-management": "Civil & Infrastructure Maintenance",
  "painting-coatings-decor": "Painting & Décor",
  "interior-exterior-painting": "Painting & Décor",
  "protective-specialty-coatings": "Protective Coatings",
  "surface-preparation-waterproofing": "Waterproofing Support",
  "decorative-finishes": "Painting & Décor",
};

export default async function ServiceDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const [settings, svc, allServices] = await Promise.all([
    getSiteSettings(),
    getServiceBySlug(slug),
    getServices(),
  ]);

  if (!svc) {
    notFound();
  }

  const divisionLabel =
    svc.division === "ifm"
      ? "Division 01 — Integrated Facility Solutions"
      : "Division 02 — Painting, Coatings & Décor";

  const divisionHubHref =
    svc.division === "ifm"
      ? "/services/integrated-facility-management"
      : "/services/painting-coatings-decor";

  const siblingServices = allServices.filter(
    (item) => item.division === svc.division && item.slug !== svc.slug
  );

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    ...(svc.slug !== "integrated-facility-management" && svc.slug !== "painting-coatings-decor"
      ? [
          {
            label: svc.division === "ifm" ? "Integrated Facility Management" : "Painting, Coatings & Décor",
            href: divisionHubHref,
          },
        ]
      : []),
    { label: svc.title },
  ];

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: svc.title,
    description: svc.heroDesc,
    provider: {
      "@type": "Organization",
      name: settings.companyName,
      url: settings.domain,
    },
    areaServed: "Bengaluru",
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbItems.map((b, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: b.label,
      item: b.href ? `${settings.domain}${b.href}` : `${settings.domain}/services/${svc.slug}`,
    })),
  };

  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={breadcrumbSchema} />

      <PageBanner
        eyebrow={divisionLabel}
        title={svc.heroHeading}
        subtitle={svc.heroDesc}
        imageUrl={svc.bannerUrl}
        breadcrumbs={breadcrumbItems}
      />

      {/* Main Content + Sticky Enquiry Sidebar */}
      <section className="section section-white">
        <div className="container">
          <div className={styles.serviceLayout}>
            {/* Left Column: Detailed Service Content */}
            <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
              {/* Lead Photo */}
              <div className={styles.photoBox}>
                <Image
                  src={svc.imageUrl}
                  alt={svc.title}
                  fill
                  sizes="(max-width: 960px) 100vw, 56vw"
                  style={{ objectFit: "cover" }}
                />
              </div>

              {/* Extra photography combination specifically requested for Civil, Space & Grounds Management */}
              {svc.slug === "civil-space-grounds-management" && (
                <div className="grid-2" style={{ gap: "18px" }}>
                  <div className={styles.photoBox}>
                    <Image
                      src="/images/corporate-offices.webp"
                      alt="Commercial interior spaces and civil infrastructure"
                      fill
                      sizes="(max-width: 640px) 100vw, 28vw"
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                  <div className={styles.photoBox}>
                    <Image
                      src="/images/residential-communities.webp"
                      alt="Residential property grounds and swimming pool amenities"
                      fill
                      sizes="(max-width: 640px) 100vw, 28vw"
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                </div>
              )}

              {/* Intro Paragraphs */}
              {svc.content.introParagraphs && svc.content.introParagraphs.length > 0 && (
                <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                  {svc.content.introParagraphs.map((para, i) => (
                    <p key={i} className="lead-p" style={{ color: "var(--color-dark-text)" }}>
                      {para}
                    </p>
                  ))}
                </div>
              )}

              {/* Service Sections */}
              <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                {svc.content.sections.map((sec) => (
                  <div
                    key={sec.heading}
                    style={{
                      backgroundColor: "var(--color-off-white)",
                      border: "1px solid var(--color-border)",
                      borderRadius: "var(--radius-lg)",
                      padding: "28px",
                    }}
                  >
                    <h2 className="h3-sub" style={{ marginBottom: "10px" }}>
                      {sec.heading}
                    </h2>
                    {sec.description && (
                      <p className="body-p" style={{ marginBottom: sec.items ? "16px" : 0 }}>
                        {sec.description}
                      </p>
                    )}
                    {sec.items && sec.items.length > 0 && (
                      <ul
                        style={{
                          listStyle: "none",
                          padding: 0,
                          margin: 0,
                          display: "grid",
                          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                          gap: "10px 20px",
                        }}
                      >
                        {sec.items.map((item) => (
                          <li
                            key={item}
                            style={{ display: "flex", alignItems: "flex-start", gap: "9px", fontSize: "15px" }}
                          >
                            <CheckCircle2
                              size={16}
                              color="#008B98"
                              style={{ marginTop: "4px", flexShrink: 0 }}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>

              {/* Compliance Disclaimer on Safety, Security & Compliance */}
              {svc.content.complianceNote && (
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "12px",
                    backgroundColor: "var(--color-light-teal)",
                    border: "1px solid rgba(0,139,152,0.3)",
                    borderRadius: "var(--radius-md)",
                    padding: "16px 20px",
                    fontSize: "14px",
                    color: "var(--color-navy)",
                  }}
                >
                  <Info size={18} color="#008B98" style={{ marginTop: "2px", flexShrink: 0 }} />
                  <span>{svc.content.complianceNote}</span>
                </div>
              )}

              {/* Key Benefits (IFM Page) */}
              {svc.content.benefits && svc.content.benefits.length > 0 && (
                <div>
                  <div className="eyebrow">KEY BENEFITS</div>
                  <h2 className="h2-section" style={{ marginBottom: "20px" }}>
                    Why Single-Point Facility Management Matters
                  </h2>
                  <div className="grid-3" style={{ gap: "18px" }}>
                    {svc.content.benefits.map((b) => (
                      <div
                        key={b.title}
                        className="card"
                        style={{ padding: "22px", borderTop: "3px solid var(--color-orange)" }}
                      >
                        <h3 className="h4-card" style={{ marginBottom: "8px" }}>
                          {b.title}
                        </h3>
                        <p className="card-p">{b.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Surface Treatment Process (Painting, Coatings & Décor Page) */}
              {svc.content.processSteps && svc.content.processSteps.length > 0 && (
                <div>
                  <div className="eyebrow">SURFACE TREATMENT PROCESS</div>
                  <h2 className="h2-section" style={{ marginBottom: "10px" }}>
                    Disciplined Execution from Substrate to Finish
                  </h2>
                  {svc.content.processNote && (
                    <p className="card-p" style={{ marginBottom: "22px" }}>
                      {svc.content.processNote}
                    </p>
                  )}
                  <div className="grid-3" style={{ gap: "16px" }}>
                    {svc.content.processSteps.map((step) => (
                      <div
                        key={step.step}
                        style={{
                          backgroundColor: "var(--color-white)",
                          border: "1px solid var(--color-border)",
                          borderTop: "3px solid var(--color-teal)",
                          borderRadius: "var(--radius-md)",
                          padding: "20px",
                        }}
                      >
                        <div
                          style={{
                            fontFamily: "var(--font-heading)",
                            fontSize: "12px",
                            fontWeight: 800,
                            color: "var(--color-orange)",
                            marginBottom: "6px",
                          }}
                        >
                          STEP {step.step}
                        </div>
                        <h3 className="h4-card" style={{ marginBottom: "6px" }}>
                          {step.title}
                        </h3>
                        <p className="card-p" style={{ fontSize: "14px" }}>
                          {step.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Navigation + Direct Consultation Form */}
            <aside style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              <div
                style={{
                  backgroundColor: "var(--color-navy)",
                  color: "#FFFFFF",
                  borderRadius: "var(--radius-lg)",
                  padding: "26px",
                }}
              >
                <div className="eyebrow eyebrow-light">EXPLORE THIS DIVISION</div>
                <h3 className="h4-card" style={{ color: "#FFFFFF", marginBottom: "16px" }}>
                  Related Services
                </h3>
                <ul
                  style={{
                    listStyle: "none",
                    padding: 0,
                    margin: 0,
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                  }}
                >
                  {siblingServices.map((rel) => (
                    <li key={rel.slug}>
                      <Link
                        href={`/services/${rel.slug}`}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          padding: "11px 14px",
                          borderRadius: "var(--radius-sm)",
                          backgroundColor: "rgba(255,255,255,0.07)",
                          color: "#EAF5F6",
                          fontSize: "14px",
                          fontWeight: 600,
                        }}
                      >
                        <span>{rel.title}</span>
                        <ArrowRight size={15} color="#FF9618" />
                      </Link>
                    </li>
                  ))}
                </ul>

                <div
                  style={{
                    marginTop: "20px",
                    paddingTop: "18px",
                    borderTop: "1px solid rgba(255,255,255,0.14)",
                  }}
                >
                  <div style={{ fontSize: "13px", color: "#C5D4E0", marginBottom: "6px" }}>
                    Speak directly with our team
                  </div>
                  <a
                    href={`tel:${settings.phone.replace(/[^+\d]/g, "")}`}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px",
                      color: "#FF9618",
                      fontWeight: 700,
                      fontSize: "16px",
                    }}
                  >
                    <Phone size={16} />
                    <span>{settings.phone}</span>
                  </a>
                </div>
              </div>

              <EnquiryForm
                compact
                heading={`Enquire About ${svc.title}`}
                defaultService={SERVICE_FORM_MAP[svc.slug] || "Other"}
              />
            </aside>
          </div>
        </div>
      </section>

      {/* Interactive Service Ecosystem Diagram on Integrated Facility Management page */}
      {svc.slug === "integrated-facility-management" && (
        <section className="section section-offwhite">
          <div className="container">
            <FacilityEcosystemDiagram />
          </div>
        </section>
      )}

      <CtaBand
        heading={svc.content.closingHeading}
        description="Connect with POWERPLAY Property and Facility Solutions in Bengaluru to schedule an assessment or request a tailored proposal."
        primaryLabel={svc.content.closingCtaLabel}
        phone={settings.phone}
      />
    </>
  );
}
