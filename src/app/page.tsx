import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Award,
  CalendarCheck,
  Check,
  CheckCircle2,
  HardHat,
  Layers,
  Settings2,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import {
  getHomepageContent,
  getIndustries,
  getLeadershipContent,
  getPageSeo,
  getServices,
  getSiteSettings,
} from "@/lib/db";
import { BuildingOutlineGraphic } from "@/components/BuildingOutlineGraphic";
import { PartnerPortraitCard } from "@/components/PartnerPortraitCard";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import styles from "./home.module.css";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const seo = await getPageSeo("/");
  return {
    title: seo?.title || "POWERPLAY | Property & Facility Management Services in Bengaluru",
    description:
      seo?.description ||
      "POWERPLAY provides integrated facility management, engineering, housekeeping, property maintenance, painting and protective coating solutions in Bengaluru.",
    keywords: seo?.keywords,
    alternates: { canonical: "/" },
    openGraph: {
      title: "POWERPLAY Property and Facility Solutions",
      description: "Integrated Facility Management. Reliable Operations. Lasting Property Value.",
      url: "https://www.powerplaypfs.in/",
      images: [{ url: seo?.ogImage || "/images/og-powerplay.jpg", width: 1200, height: 630 }],
    },
  };
}

function getIcon(name: string, size = 22) {
  const props = { size, strokeWidth: 1.9 };
  switch (name) {
    case "Settings2":
      return <Settings2 {...props} />;
    case "ShieldCheck":
      return <ShieldCheck {...props} />;
    case "HardHat":
      return <HardHat {...props} />;
    case "Sparkles":
      return <Sparkles {...props} />;
    case "Award":
      return <Award {...props} />;
    case "Layers":
      return <Layers {...props} />;
    case "CalendarCheck":
      return <CalendarCheck {...props} />;
    case "CheckCircle2":
      return <CheckCircle2 {...props} />;
    case "ShieldAlert":
      return <ShieldAlert {...props} />;
    case "TrendingUp":
      return <TrendingUp {...props} />;
    default:
      return <ShieldCheck {...props} />;
  }
}

export default async function HomePage() {
  const [settings, home, services, industries, leadership] = await Promise.all([
    getSiteSettings(),
    getHomepageContent(),
    getServices(),
    getIndustries(),
    getLeadershipContent(),
  ]);

  const featuredServices = services.filter((s) => s.isFeaturedHome).slice(0, 6);

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: settings.companyName,
    url: settings.domain,
    image: `${settings.domain}/images/og-powerplay.jpg`,
    telephone: settings.phone,
    email: settings.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${settings.addressLine1} ${settings.addressLine2}`.trim(),
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      postalCode: "560109",
      addressCountry: "IN",
    },
    areaServed: "Bengaluru",
  };

  return (
    <>
      <JsonLd data={localBusinessSchema} />

      {/* Section 01 — Hero Banner */}
      <section className={styles.hero}>
        <Image
          src={settings.heroDesktopImage || "/images/hero-desktop.webp"}
          alt="Modern commercial office park in Bengaluru representing POWERPLAY property and facility management"
          fill
          priority
          sizes="100vw"
          className={styles.heroDesktopImg}
        />
        <Image
          src={settings.heroMobileImage || "/images/hero-mobile.webp"}
          alt="Modern commercial glass tower in Bengaluru"
          fill
          priority
          sizes="100vw"
          className={styles.heroMobileImg}
        />
        <div className={styles.heroOverlay} aria-hidden="true" />
        <BuildingOutlineGraphic opacity={0.08} variant="light" position="left" />

        <div className="container">
          <div className={`${styles.heroContent} reveal-up`}>
            <div className={`eyebrow eyebrow-light ${styles.heroEyebrow}`}>{home.heroEyebrow}</div>
            <h1 className="h1-hero" style={{ whiteSpace: "pre-line" }}>
              {home.heroHeadingPrefix}
              {"\n"}
              <span className={styles.heroHighlight}>{home.heroHeadingHighlight}</span>
            </h1>
            <p className={`lead-p ${styles.heroDesc}`}>{home.heroDescription}</p>
            <div className={styles.heroActions}>
              <Link href="/services/integrated-facility-management" className="btn btn-primary btn-lg">
                <span>{home.heroPrimaryCta}</span>
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link href="/contact-us#enquiry-form" className="btn btn-outline-light btn-lg">
                {home.heroSecondaryCta}
              </Link>
            </div>
            <div className={styles.heroSupportLine}>{home.heroSupportingLine}</div>
          </div>
        </div>
      </section>

      {/* Section 02 — Brand Commitment Strip */}
      <section className={styles.commitmentStrip} aria-label="Our Brand Commitments">
        <div className="container">
          <div className="grid-4">
            {home.commitments.map((item) => (
              <div key={item.title} className={styles.commitmentItem}>
                <div className={styles.commitmentIconBox} aria-hidden="true">
                  {getIcon(item.icon, 30)}
                </div>
                <div>
                  <h2 className={styles.commitmentTitle}>{item.title}</h2>
                  <p className={styles.commitmentText}>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 03 — About POWERPLAY */}
      <section className="section section-white">
        <div className="container">
          <div className={styles.aboutGrid}>
            <div className={styles.aboutImageWrap}>
              <Image
                src={settings.aboutImage || "/images/about-company.webp"}
                alt="Contemporary commercial architecture in Bengaluru"
                fill
                sizes="(max-width: 960px) 100vw, 48vw"
                style={{ objectFit: "cover" }}
              />
            </div>

            <div>
              <div className="eyebrow">{home.aboutEyebrow}</div>
              <h2 className="h2-section" style={{ whiteSpace: "pre-line", marginBottom: "20px" }}>
                {home.aboutHeading}
              </h2>
              <div className={styles.aboutCopy}>
                {home.aboutParagraphs.map((para, idx) => (
                  <p key={idx} className="body-p">
                    {para}
                  </p>
                ))}
              </div>

              <div className={styles.expBox}>
                <div className={styles.expNum}>{home.aboutExperienceNumber}</div>
                <div className={styles.expLabel}>{home.aboutExperienceLabel}</div>
              </div>

              <div>
                <Link href="/about-us" className="btn btn-navy">
                  <span>{home.aboutCta}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 04 — Our Business Divisions */}
      <section className="section section-offwhite">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">{home.divisionsEyebrow}</div>
            <h2 className="h2-section" style={{ whiteSpace: "pre-line" }}>
              {home.divisionsHeading}
            </h2>
            <p className="lead-p">{home.divisionsDescription}</p>
          </div>

          <div className={styles.divisionGrid}>
            {home.divisions.map((div) => (
              <article key={div.id} className={`card ${styles.divisionCard}`}>
                <div className={`card-image-wrap ${styles.divisionImage}`}>
                  <Image
                    src={div.imageUrl}
                    alt={div.title}
                    fill
                    sizes="(max-width: 960px) 100vw, 50vw"
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <div className={styles.divisionBody}>
                  <div className={styles.divisionTag}>{div.number}</div>
                  <h3 className="h-division">{div.title}</h3>
                  <p className={styles.divisionDesc}>{div.description}</p>
                  <ul className={styles.divisionList}>
                    {div.services.map((svc) => (
                      <li key={svc} className={styles.divisionListItem}>
                        <Check size={16} strokeWidth={2.5} aria-hidden="true" />
                        <span>{svc}</span>
                      </li>
                    ))}
                  </ul>
                  <div className={styles.equalCardFooter}>
                    <Link href={div.href} className="btn btn-secondary-teal">
                      <span>{div.ctaLabel}</span>
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 05 — Our Services */}
      <section className="section section-white">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">{home.servicesEyebrow}</div>
            <h2 className="h2-section" style={{ whiteSpace: "pre-line" }}>
              {home.servicesHeading}
            </h2>
            <p className="lead-p">{home.servicesDescription}</p>
          </div>

          <div className="grid-3">
            {featuredServices.map((svc) => (
              <article key={svc.slug} className={`card ${styles.equalCard}`}>
                <div className={`card-image-wrap ${styles.cardImg}`}>
                  <Image
                    src={svc.imageUrl}
                    alt={svc.title}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <div className={styles.equalCardBody}>
                  <h3 className="h-service">{svc.title}</h3>
                  <p className="card-p">{svc.shortDesc}</p>
                  <div className={styles.equalCardFooter}>
                    <Link href={`/services/${svc.slug}`} className={styles.exploreLink}>
                      <span>Explore Service</span>
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 06 — Industries We Serve */}
      <section className="section section-light-teal">
        <div className="container">
          <div className="section-head section-head--split">
            <div style={{ maxWidth: "720px" }}>
              <div className="eyebrow">{home.industriesEyebrow}</div>
              <h2 className="h2-section" style={{ whiteSpace: "pre-line" }}>
                {home.industriesHeading}
              </h2>
              <p className="lead-p">{home.industriesDescription}</p>
            </div>
            <Link href="/industries" className="btn btn-navy">
              <span>Explore Industries</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid-3">
            {industries.map((ind) => (
              <article key={ind.slug} className={`card ${styles.equalCard}`}>
                <div className={`card-image-wrap ${styles.cardImg}`}>
                  <Image
                    src={ind.imageUrl}
                    alt={ind.title}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <div className={styles.equalCardBody}>
                  <h3 className="h-industry">{ind.title}</h3>
                  <p className="card-p">{ind.shortDesc}</p>
                  <div className={styles.equalCardFooter}>
                    <Link href={`/industries#${ind.slug}`} className={styles.exploreLink}>
                      <span>View Sector Capabilities</span>
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 07 — Why Choose POWERPLAY */}
      <section className="section section-navy" style={{ overflow: "hidden" }}>
        <BuildingOutlineGraphic opacity={0.065} variant="light" position="right" />

        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <div className="section-head section-head--split">
            <div style={{ maxWidth: "720px" }}>
              <div className="eyebrow eyebrow-light">{home.whyEyebrow}</div>
              <h2 className="h2-section" style={{ whiteSpace: "pre-line" }}>
                {home.whyHeading}
              </h2>
              <p className="lead-p">{home.whyDescription}</p>
            </div>
            <Link href="/why-powerplay" className="btn btn-primary">
              <span>{home.whyCta}</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid-3">
            {home.whyFeatures.map((feat) => (
              <div key={feat.title} className={styles.whyBlock}>
                <div className={styles.whyIconWrap} aria-hidden="true">
                  {getIcon(feat.icon, 30)}
                </div>
                <h3 className="h-feature">{feat.title}</h3>
                <p>{feat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 08 — Operating Methodology */}
      <section className="section section-offwhite">
        <div className="container">
          <div className="section-head">
            <div className="eyebrow">{home.methodologyEyebrow}</div>
            <h2 className="h2-section">{home.methodologyHeading}</h2>
            <p className="lead-p">{home.methodologyNote}</p>
          </div>

          <div className={styles.methodGrid}>
            {home.methodologySteps.map((st) => (
              <div key={st.step} className={styles.methodStep}>
                <div className={styles.methodStepNum}>{st.step}</div>
                <h3 className={styles.methodStepTitle}>{st.title}</h3>
                <p className={styles.methodStepText}>{st.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 09 — Leadership */}
      <section className="section section-white">
        <div className="container">
          <div className={styles.leadershipGrid}>
            <PartnerPortraitCard
              name={leadership.name}
              designation={leadership.designation}
              experienceHighlight={leadership.experienceHighlight}
              photoUrl={settings.partnerPhotoUrl}
            />

            <div>
              <div className="eyebrow">{home.leadershipEyebrow}</div>
              <h2 className="h2-section" style={{ marginBottom: "16px" }}>
                {home.leadershipHeading}
              </h2>
              <div style={{ marginBottom: "16px" }}>
                <div className={styles.leaderName}>{leadership.name}</div>
                <div className={styles.leaderRole}>
                  {leadership.designation} • {leadership.experienceHighlight}
                </div>
              </div>
              <p className="body-p" style={{ marginBottom: "28px" }}>
                {home.leadershipCopy}
              </p>
              <Link href="/leadership" className="btn btn-navy">
                <span>{home.leadershipCta}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 10 — Call to Action */}
      <CtaBand
        heading={home.ctaHeading}
        description={home.ctaDescription}
        primaryLabel={home.ctaPrimary}
        phone={settings.phone}
      />
    </>
  );
}
