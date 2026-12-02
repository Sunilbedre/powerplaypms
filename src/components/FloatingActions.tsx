"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageCircle, Phone, Send } from "lucide-react";
import type { SiteSettings } from "@/lib/types";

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
          style={{
            position: "fixed",
            right: "20px",
            bottom: "82px",
            zIndex: 900,
            width: "52px",
            height: "52px",
            borderRadius: "999px",
            backgroundColor: "#128C7E",
            color: "#FFFFFF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 8px 24px rgba(3, 32, 57, 0.25)",
          }}
        >
          <MessageCircle size={24} />
        </a>
      )}

      {/* Mobile Enquiry CTA Bar (visible <= 640px) */}
      <div className="mobile-sticky-bar">
        <a href={telHref} className="mobile-sticky-call">
          <Phone size={16} aria-hidden="true" />
          <span>Call Now</span>
        </a>
        <Link href="/contact-us#enquiry-form" className="mobile-sticky-enquire">
          <Send size={15} aria-hidden="true" />
          <span>Request Consultation</span>
        </Link>
      </div>

      <style jsx>{`
        .mobile-sticky-bar {
          display: none;
        }
        @media (max-width: 640px) {
          .mobile-sticky-bar {
            display: grid;
            grid-template-columns: 1fr 1.35fr;
            gap: 10px;
            position: fixed;
            left: 0;
            right: 0;
            bottom: 0;
            z-index: 950;
            background: #ffffff;
            border-top: 1px solid #dfe6eb;
            padding: 10px 16px;
            box-shadow: 0 -6px 20px rgba(3, 32, 57, 0.1);
          }
          .mobile-sticky-call,
          .mobile-sticky-enquire {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            height: 44px;
            border-radius: 6px;
            font-family: var(--font-heading);
            font-size: 13.5px;
            font-weight: 700;
          }
          .mobile-sticky-call {
            background: #052747;
            color: #ffffff;
          }
          .mobile-sticky-enquire {
            background: #ff9618;
            color: #032039;
          }
        }
      `}</style>
    </>
  );
}
