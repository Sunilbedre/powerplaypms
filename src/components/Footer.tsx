import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import type { SiteSettings } from "@/lib/types";
import { BuildingOutlineGraphic } from "./BuildingOutlineGraphic";
import { BrandLogo } from "./BrandLogo";
import { FooterMobileCtas } from "./FooterMobileCtas";
import styles from "./Footer.module.css";

interface Props {
  settings: SiteSettings;
}

export function Footer({ settings }: Props) {
  const year = new Date().getFullYear();
  const telHref = `tel:${settings.phone.replace(/[^+\d]/g, "")}`;

  return (
    <footer className={styles.footer}>
      <BuildingOutlineGraphic opacity={0.055} variant="light" position="right" />

      <div className={`container ${styles.footerInner}`}>
        <div className={styles.footerGrid}>
          {/* Column 01 — Brand */}
          <div>
            <Link
              href="/"
              className={styles.logoContainer}
              aria-label="POWERPLAY Home"
              style={{
                backgroundColor: "#FFFFFF",
                padding: "12px 18px",
                borderRadius: "8px",
                boxShadow: "0 4px 14px rgba(0, 0, 0, 0.18)",
                maxWidth: "100%",
              }}
            >
              <BrandLogo
                logoUrl={settings.logoUrl}
                companyName={settings.companyName}
                compact
              />
            </Link>
            <p className={styles.brandDesc}>
              Integrated property management, facility operations and professional property
              enhancement solutions focused on reliability, accountability and long-term value.
            </p>
            <p className={styles.brandTagline}>{settings.tagline}</p>
          </div>

          {/* Column 02 — Quick Links */}
          <div>
            <h3 className={styles.colHeading}>Quick Links</h3>
            <ul className={styles.linkList}>
              <li><Link href="/" className={styles.footerLink}>Home</Link></li>
              <li><Link href="/about-us" className={styles.footerLink}>About Us</Link></li>
              <li><Link href="/leadership" className={styles.footerLink}>Leadership</Link></li>
              <li><Link href="/industries" className={styles.footerLink}>Industries We Serve</Link></li>
              <li><Link href="/why-powerplay" className={styles.footerLink}>Why POWERPLAY</Link></li>
              <li><Link href="/contact-us" className={styles.footerLink}>Contact Us</Link></li>
            </ul>
          </div>

          {/* Column 03 — Our Services */}
          <div>
            <h3 className={styles.colHeading}>Our Services</h3>
            <ul className={styles.linkList}>
              <li>
                <Link href="/services/integrated-facility-management" className={styles.footerLink}>
                  Integrated Facility Management
                </Link>
              </li>
              <li>
                <Link href="/services/engineering-mep-utilities" className={styles.footerLink}>
                  Engineering &amp; MEP
                </Link>
              </li>
              <li>
                <Link href="/services/facility-soft-services" className={styles.footerLink}>
                  Facility &amp; Soft Services
                </Link>
              </li>
              <li>
                <Link href="/services/safety-security-compliance" className={styles.footerLink}>
                  Safety &amp; Security
                </Link>
              </li>
              <li>
                <Link href="/services/civil-space-grounds-management" className={styles.footerLink}>
                  Civil &amp; Grounds Management
                </Link>
              </li>
              <li>
                <Link href="/services/painting-coatings-decor" className={styles.footerLink}>
                  Painting &amp; Coatings
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 04 — Contact */}
          <div>
            <h3 className={styles.colHeading}>Contact</h3>
            <ul className={styles.contactList}>
              <li className={styles.contactItem}>
                <Phone size={15} className={styles.contactIcon} aria-hidden="true" />
                <a href={telHref} className={styles.footerLink}>
                  {settings.phone}
                </a>
              </li>
              <li className={styles.contactItem}>
                <Mail size={15} className={styles.contactIcon} aria-hidden="true" />
                <a href={`mailto:${settings.email}`} className={styles.footerLink}>
                  {settings.email}
                </a>
              </li>
              <li className={styles.contactItem}>
                <MapPin size={15} className={styles.contactIcon} aria-hidden="true" />
                <address style={{ fontStyle: "normal" }}>
                  {settings.addressLine1}
                  <br />
                  {settings.addressLine2}
                  <br />
                  {settings.addressLine3}
                </address>
              </li>
            </ul>
          </div>
        </div>

        <FooterMobileCtas settings={settings} />

        <div className={styles.footerBottom}>
          <div>
            &copy; {year} {settings.companyName}. All Rights Reserved.
          </div>
          <div className={styles.legalLinks}>
            <Link href="/privacy-policy">Privacy Policy</Link>
            <span aria-hidden="true">|</span>
            <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
