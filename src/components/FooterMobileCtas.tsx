"use client";

import { MessageCircle, Phone, Send } from "lucide-react";
import type { SiteSettings } from "@/lib/types";
import { useEnquiryModal } from "./EnquiryModal";
import styles from "./Footer.module.css";

interface Props {
  settings: SiteSettings;
}

export function FooterMobileCtas({ settings }: Props) {
  const { openEnquiry } = useEnquiryModal();
  const telHref = `tel:${settings.phone.replace(/[^+\d]/g, "")}`;
  const whatsappDigits = settings.whatsappNumber?.replace(/[^\d]/g, "") ?? "";
  const whatsappUrl = whatsappDigits
    ? `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
        "Hello POWERPLAY, I would like to discuss property & facility management requirements."
      )}`
    : null;

  return (
    <div className={styles.mobileFooterCtas} role="group" aria-label="Contact options">
      <a href={telHref} className={`${styles.mobileFooterBtn} ${styles.mobileFooterCall}`}>
        <Phone size={18} aria-hidden="true" />
        <span>Call</span>
      </a>
      {whatsappUrl ? (
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`${styles.mobileFooterBtn} ${styles.mobileFooterWhatsapp}`}
        >
          <MessageCircle size={18} aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
      ) : (
        <a href={telHref} className={`${styles.mobileFooterBtn} ${styles.mobileFooterWhatsapp}`}>
          <MessageCircle size={18} aria-hidden="true" />
          <span>Chat</span>
        </a>
      )}
      <button
        type="button"
        className={`${styles.mobileFooterBtn} ${styles.mobileFooterEnquiry}`}
        onClick={() => openEnquiry()}
      >
        <Send size={17} aria-hidden="true" />
        <span>Enquiry</span>
      </button>
    </div>
  );
}