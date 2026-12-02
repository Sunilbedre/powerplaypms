"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ChevronRight, Mail, Menu, Phone, X } from "lucide-react";
import type { SiteSettings } from "@/lib/types";
import { BrandLogo } from "./BrandLogo";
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

const DIVISIONS = [
  { key: "ifm" as const, tag: "Division 01", title: "Integrated Facility Solutions", links: IFM_LINKS },
  { key: "painting" as const, tag: "Division 02", title: "Painting, Coatings & Décor", links: PAINTING_LINKS },
];

export function Header({ settings }: Props) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [openDivision, setOpenDivision] = useState<"ifm" | "painting" | null>(null);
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
    <header className={`${styles.headerWrapper} ${scrolled ? styles.headerScrolled : ""}`}>
      {/* Top Information Bar */}
      <div className={styles.topBar}>
        <div className={`container ${styles.topBarInner}`}>
          <div className={styles.topBarLeft}>
            Integrated Property &amp; Facility Solutions | Bengaluru, India
          </div>
          <div className={styles.topBarRight}>
            <a href={telHref} className={styles.topBarLink}>
              <Phone size={14} aria-hidden="true" />
              <span>{settings.phone}</span>
            </a>
            <a href={`mailto:${settings.email}`} className={styles.topBarLink}>
              <Mail size={14} aria-hidden="true" />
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
                  size={16}
                  aria-hidden="true"
                  className={`${styles.chev} ${megaOpen ? styles.chevOpen : ""}`}
                />
              </button>

              {megaOpen && (
                <div className={styles.megaMenu} role="region" aria-label="Our Services Menu">
                  <div className={styles.megaGrid}>
                    {DIVISIONS.map((division) => (
                      <div key={division.key}>
                        <div className={styles.megaColHeader}>
                          <span className={styles.megaDivisionTag}>{division.tag}</span>
                          <div className={styles.megaDivisionTitle}>{division.title}</div>
                        </div>
                        <ul className={styles.megaList}>
                          {division.links.map((item) => (
                            <li key={item.href}>
                              <Link href={item.href} className={styles.megaItemLink}>
                                <div className={styles.megaItemText}>
                                  <span className={styles.megaItemTitle}>{item.title}</span>
                                  <span className={styles.megaItemDesc}>{item.desc}</span>
                                </div>
                                <ChevronRight size={16} className={styles.megaArrow} aria-hidden="true" />
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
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
            <Link href="/contact-us#enquiry-form" className={`btn btn-primary ${styles.ctaBtn}`}>
              Request a Consultation
            </Link>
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
                <Link href="/" className={styles.mobileNavLink}>
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about-us" className={styles.mobileNavLink}>
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/leadership" className={styles.mobileNavLink}>
                  Leadership
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  className={`${styles.mobileNavLink} ${isServicesActive ? styles.mobileNavLinkActive : ""}`}
                  aria-expanded={mobileServicesOpen}
                  aria-controls="mobile-services-accordion"
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                >
                  <span>Our Services</span>
                  <ChevronDown
                    size={18}
                    aria-hidden="true"
                    className={`${styles.chev} ${mobileServicesOpen ? styles.chevOpen : ""}`}
                  />
                </button>
                {mobileServicesOpen && (
                  <div id="mobile-services-accordion" className={styles.mobileAccordion}>
                    {DIVISIONS.map((division) => {
                      const isOpen = openDivision === division.key;
                      return (
                        <div key={division.key}>
                          <button
                            type="button"
                            className={styles.mobileDivisionBtn}
                            aria-expanded={isOpen}
                            aria-controls={`mobile-division-${division.key}`}
                            onClick={() => setOpenDivision(isOpen ? null : division.key)}
                          >
                            <span>
                              <span className={styles.mobileDivisionTag}>{division.tag}</span>
                              <span className={styles.mobileDivisionTitle}>{division.title}</span>
                            </span>
                            <ChevronDown
                              size={18}
                              aria-hidden="true"
                              className={`${styles.chev} ${isOpen ? styles.chevOpen : ""}`}
                            />
                          </button>
                          {isOpen && (
                            <ul id={`mobile-division-${division.key}`} className={styles.mobileSubList}>
                              {division.links.map((item) => (
                                <li key={item.href}>
                                  <Link href={item.href} className={styles.mobileSubLink}>
                                    {item.title}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </li>
              <li>
                <Link href="/industries" className={styles.mobileNavLink}>
                  Industries We Serve
                </Link>
              </li>
              <li>
                <Link href="/why-powerplay" className={styles.mobileNavLink}>
                  Why POWERPLAY
                </Link>
              </li>
              <li>
                <Link href="/contact-us" className={styles.mobileNavLink}>
                  Contact Us
                </Link>
              </li>
            </ul>
          </nav>

          <div className={styles.mobileContactBox}>
            <Link href="/contact-us#enquiry-form" className="btn btn-primary btn-lg" style={{ width: "100%" }}>
              Request a Consultation
            </Link>
            <a href={telHref} className="btn btn-outline-navy btn-lg" style={{ width: "100%" }}>
              <Phone size={16} aria-hidden="true" />
              Call {settings.phone}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
