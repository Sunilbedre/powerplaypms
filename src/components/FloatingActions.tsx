"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageCircle, Phone, Send } from "lucide-react";
import type { SiteSettings } from "@/lib/types";
import styles from "./FloatingActions.module.css";

interface Props {
  settings: SiteSettings;
}

export function FloatingActions({ settings }: Props) {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  const telHref = `tel:${settings.phone.replace(/[^+\d]/g, "")}`;
  const whatsappUrl = `https://wa.me/${settings.whatsappNumber.replace(/[^\d]/g, "")}?text=${encodeURIComponent(
    "Hello POWERPLAY, I would like to discuss property & facility management requirements."
  )}`;

  return (
    <>
      {/* Optional WhatsApp button — strictly controlled by CMS setting (off until confirmed WhatsApp-enabled) */}
      {settings.whatsappEnabled && settings.whatsappNumber && (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className={styles.whatsapp}
        >
          <MessageCircle size={24} />
        </a>
      )}

      {/* Mobile Enquiry CTA Bar (visible <= 767px) */}
      <div className={styles.bar}>
        <a href={telHref} className={styles.call}>
          <Phone size={16} aria-hidden="true" />
          <span>Call Now</span>
        </a>
        <Link href="/contact-us#enquiry-form" className={styles.enquire}>
          <Send size={15} aria-hidden="true" />
          <span>Request Consultation</span>
        </Link>
      </div>

    </>
  );
}
