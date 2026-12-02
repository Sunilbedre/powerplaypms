"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { MessageCircle, Phone, Send } from "lucide-react";
import type { SiteSettings } from "@/lib/types";
import { useEnquiryModal } from "./EnquiryModal";
import styles from "./FloatingActions.module.css";

interface Props {
  settings: SiteSettings;
}

export function FloatingActions({ settings }: Props) {
  const pathname = usePathname();
  const { openEnquiry } = useEnquiryModal();

  if (pathname?.startsWith("/admin")) return null;

  const telHref = `tel:${settings.phone.replace(/[^+\d]/g, "")}`;
  const whatsappDigits = settings.whatsappNumber?.replace(/[^\d]/g, "") ?? "";
  const whatsappUrl = whatsappDigits
    ? `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
        "Hello POWERPLAY, I would like to discuss property & facility management requirements."
      )}`
  : null;

  const showWhatsapp = Boolean(
    whatsappUrl && (settings.whatsappEnabled || whatsappDigits)
  );

  return (
    <>
      {showWhatsapp && whatsappUrl && (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className={`${styles.whatsappFab} ${styles.whatsappFabDesktopOnly}`}
        >
          <MessageCircle size={24} aria-hidden="true" />
        </a>
      )}

      <div className={styles.mobileStickyBar} role="group" aria-label="Quick contact actions">
        <a href={telHref} className={`${styles.mobileStickyBtn} ${styles.mobileStickyCall}`}>
          <Phone size={18} aria-hidden="true" />
          <span>Call</span>
        </a>
        {showWhatsapp && whatsappUrl ? (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`${styles.mobileStickyBtn} ${styles.mobileStickyWhatsapp}`}
          >
            <MessageCircle size={18} aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        ) : (
          <a
            href={telHref}
            className={`${styles.mobileStickyBtn} ${styles.mobileStickyWhatsapp}`}
            aria-label={`Message via phone ${settings.phone}`}
          >
            <MessageCircle size={18} aria-hidden="true" />
            <span>Chat</span>
          </a>
        )}
        <button
          type="button"
          className={`${styles.mobileStickyBtn} ${styles.mobileStickyEnquire}`}
          onClick={() => openEnquiry()}
        >
          <Send size={17} aria-hidden="true" />
          <span>Enquiry</span>
        </button>
      </div>
    </>
  );
}