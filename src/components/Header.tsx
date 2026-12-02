"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ChevronRight, Mail, Menu, Phone, X } from "lucide-react";
import type { SiteSettings } from "@/lib/types";
import { BrandLogo } from "./BrandLogo";
import { useEnquiryModal } from "./EnquiryModal";
import styles from "./Header.module.css";

interface Props {
  settings: SiteSettings;
}

const IFM_LINKS = [
  {
    title: "Integrated Facility Management",
    desc: "Complete single-point building operations",
    href: "/services/integrated-facility-management",
  },
  {
    title: "Engineering, MEP & Utilities",
    desc: "Mechanical, electrical, plumbing, BMS & STP/WTP",
    href: "/services/engineering-mep-utilities",
  },
  {
    title: "Facility & Soft Services",
    desc: "Housekeeping, cleaning, pantry & procurement",
    href: "/services/facility-soft-services",
  },
  {
    title: "Safety, Security & Compliance",
    desc: "Security coordination, fire safety & liaison",
    href: "/services/safety-security-compliance",
  },
  {
    title: "Civil, Space & Grounds Management",
    desc: "Civil repairs, interiors, landscaping & parking",
    href: "/services/civil-space-grounds-management",
  },
];

const PAINTING_LINKS = [
  {
    title: "Painting, Coatings & Décor",
    desc: "Overview of our surface enhancement division",
    href: "/services/painting-coatings-decor",
  },
  {
    title: "Interior & Exterior Painting",
    desc: "Commercial, residential, industrial & maintenance",
    href: "/services/interior-exterior-painting",
  },
  {
    title: "Protective & Specialty Coatings",
    desc: "Metal, concrete & industrial protection systems",
    href: "/services/protective-specialty-coatings",
  },
  {
    title: "Surface Preparation & Waterproofing",
    desc: "Crack filling, priming & moisture protection",
    href: "/services/surface-preparation-waterproofing",
  },
  {
    title: "Decorative Finishes",
    desc: "Textures, accent finishes & feature walls",
    href: "/services/decorative-finishes",
  },
];

export function Header({ settings }: Props) {
  const pathname = usePathname();
  const { openEnquiry } = useEnquiryModal();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClickOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClickOutside);
    };
  }, []);

  const telHref = `tel:${settings.phone.replace(/[^+\d]/g, "")}`;
  const isServicesActive = pathname?.startsWith("/services");

  return (
    <>
    <header className={`${styles.headerWrapper} ${scrolled ? styles.headerScrolled : ""}`}>
      {/* Top Information Bar */}
      <div className={styles.topBar}>
        <div className={`container ${styles.topBarInner}`}>
          <div className={styles.topBarLeft}>
            Integrated Property &amp; Facility Solutions | Bengaluru, India
          </div>
          <div className={styles.topBarRight}>
            <a href={telHref} className={styles.topBarLink}>
              <Phone size={13} aria-hidden="true" />
              <span>{settings.phone}</span>
            </a>
            <a href={`mailto:${settings.email}`} className={styles.topBarLink}>
              <Mail size={13} aria-hidden="true" />
              <span>{settings.email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className={styles.navBar}>
        <div className={`container ${styles.navInner}`}>
          <Link href="/" className={styles.logoLink} aria-label="POWERPLAY Home">
            <BrandLogo
              logoUrl={settings.logoUrl}
              companyName={settings.companyName}
              compact={scrolled}
              className={styles.logoScale}
            />
          </Link>

          <nav className={styles.desktopNav} aria-label="Main Navigation">
            <Link
              href="/"
              className={`${styles.navLink} ${pathname === "/" ? styles.navLinkActive : ""}`}
            >
              Home
            </Link>
            <Link
              href="/about-us"
              className={`${styles.navLink} ${pathname === "/about-us" || pathname === "/leadership" ? styles.navLinkActive : ""}`}
            >
              About Us
            </Link>

            <div
              ref={megaRef}
              className={styles.megaWrapper}
              onMouseEnter={() => setMegaOpen(true)}
              onMouseLeave={() => setMegaOpen(false)}
            >
              <button
                type="button"
                className={`${styles.navLink} ${isServicesActive ? styles.navLinkActive : ""}`}
                aria-expanded={megaOpen}
                aria-haspopup="true"
                onClick={() => setMegaOpen((prev) => !prev)}
              >
                <span>Our Services</span>
                <ChevronDown
                  size={15}
                  aria-hidden="true"
                  style={{
                    transform: megaOpen ? "rotate(180deg)" : "rotate(0deg)",
                    transition: "transform 0.2s ease",
                  }}
                />
              </button>

              {megaOpen && (
                <div className={styles.megaMenu} role="region" aria-label="Our Services Menu">
                  <div className={styles.megaGrid}>
                    <div>
                      <div className={styles.megaColHeader}>
                        <div>
                          <span className={styles.megaDivisionTag}>Division 01</span>
                          <div className={styles.megaDivisionTitle}>
                            Integrated Facility Solutions
                          </div>
                        </div>
                      </div>
                      <ul className={styles.megaList}>
                        {IFM_LINKS.map((item) => (
                          <li key={item.href}>
                            <Link href={item.href} className={styles.megaItemLink}>
                              <div>
                                <span className={styles.megaItemTitle}>{item.title}</span>
                                <span className={styles.megaItemDesc}>{item.desc}</span>
                              </div>
                              <ChevronRight size={16} color="var(--color-teal)" aria-hidden="true" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <div className={styles.megaColHeader}>
                        <div>
                          <span className={styles.megaDivisionTag}>Division 02</span>
                          <div className={styles.megaDivisionTitle}>
                            Painting, Coatings &amp; Décor
                          </div>
                        </div>
                      </div>
                      <ul className={styles.megaList}>
                        {PAINTING_LINKS.map((item) => (
                          <li key={item.href}>
                            <Link href={item.href} className={styles.megaItemLink}>
                              <div>
                                <span className={styles.megaItemTitle}>{item.title}</span>
                                <span className={styles.megaItemDesc}>{item.desc}</span>
                              </div>
                              <ChevronRight size={16} color="var(--color-teal)" aria-hidden="true" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/industries"
              className={`${styles.navLink} ${pathname === "/industries" ? styles.navLinkActive : ""}`}
            >
              Industries
            </Link>
            <Link
              href="/why-powerplay"
              className={`${styles.navLink} ${pathname === "/why-powerplay" ? styles.navLinkActive : ""}`}
            >
              Why POWERPLAY
            </Link>
            <Link
              href="/contact-us"
              className={`${styles.navLink} ${pathname === "/contact-us" ? styles.navLinkActive : ""}`}
            >
              Contact Us
            </Link>
          </nav>

          <div className={styles.navActions}>
            <button
              type="button"
              className={`btn btn-primary btn-nav ${styles.ctaBtn}`}
              onClick={() => openEnquiry()}
            >
              Request a Consultation
            </button>
          </div>

          <button
            type="button"
            className={styles.mobileMenuBtn}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div id="mobile-navigation-drawer" className={styles.mobileDrawer}>
          <nav aria-label="Mobile Navigation">
            <ul className={styles.mobileNavList}>
              <li>
                <Link href="/" className={styles.mobileNavLink} prefetch onClick={() => setMobileOpen(false)}>
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about-us" className={styles.mobileNavLink} prefetch onClick={() => setMobileOpen(false)}>
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/leadership" className={styles.mobileNavLink} prefetch onClick={() => setMobileOpen(false)}>
                  Leadership
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  className={styles.mobileNavLink}
                  aria-expanded={mobileServicesOpen}
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                >
                  <span>Our Services</span>
                  <ChevronDown
                    size={18}
                    style={{
                      transform: mobileServicesOpen ? "rotate(180deg)" : "rotate(0deg)",
                      transition: "transform 0.2s ease",
                    }}
                  />
                </button>
                {mobileServicesOpen && (
                  <div className={styles.mobileSubGroup}>
                    <div className={styles.mobileSubHeading}>Division 01 — Facility Solutions</div>
                    {IFM_LINKS.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={styles.mobileSubLink}
                        prefetch
                        onClick={() => setMobileOpen(false)}
                      >
                        {item.title}
                      </Link>
                    ))}
                    <div className={styles.mobileSubHeading}>Division 02 — Painting &amp; Coatings</div>
                    {PAINTING_LINKS.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={styles.mobileSubLink}
                        prefetch
                        onClick={() => setMobileOpen(false)}
                      >
                        {item.title}
                      </Link>
                    ))}
                  </div>
                )}
              </li>
              <li>
                <Link href="/industries" className={styles.mobileNavLink} prefetch onClick={() => setMobileOpen(false)}>
                  Industries We Serve
                </Link>
              </li>
              <li>
                <Link href="/why-powerplay" className={styles.mobileNavLink} prefetch onClick={() => setMobileOpen(false)}>
                  Why POWERPLAY
                </Link>
              </li>
              <li>
                <Link href="/contact-us" className={styles.mobileNavLink} prefetch onClick={() => setMobileOpen(false)}>
                  Contact Us
                </Link>
              </li>
            </ul>
          </nav>

          <div className={styles.mobileContactBox}>
            <button
              type="button"
              className="btn btn-primary"
              style={{ width: "100%" }}
              onClick={() => {
                setMobileOpen(false);
                openEnquiry();
              }}
            >
              Request a Consultation
            </button>
            <a href={telHref} className="btn btn-outline-navy" style={{ width: "100%" }}>
              <Phone size={16} aria-hidden="true" />
              Call {settings.phone}
            </a>
          </div>
        </div>
      )}
    </header>
    <div className={styles.headerSpacer} aria-hidden="true" />
    </>
  );
}
