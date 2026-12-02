import React from "react";
import Link from "next/link";
import { Phone } from "lucide-react";
import { BuildingOutlineGraphic } from "./BuildingOutlineGraphic";

interface Props {
  heading: string;
  description: string;
  primaryLabel?: string;
  primaryHref?: string;
  phone: string;
}

export function CtaBand({
  heading,
  description,
  primaryLabel = "Request a Consultation",
  primaryHref = "/contact-us#enquiry-form",
  phone,
}: Props) {
  const telHref = `tel:${phone.replace(/[^+\d]/g, "")}`;

  return (
    <section className="section section-gradient section-compact" style={{ overflow: "hidden" }}>
      <BuildingOutlineGraphic opacity={0.08} variant="light" position="right" />
      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "32px",
          }}
        >
          <div style={{ maxWidth: "700px" }}>
            <h2 className="cta-band-heading" style={{ whiteSpace: "pre-line" }}>
              {heading}
            </h2>
            <p className="lead-p text-on-dark-muted">{description}</p>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "14px" }}>
            <Link href={primaryHref} className="btn btn-primary">
              {primaryLabel}
            </Link>
            <a href={telHref} className="btn btn-outline-light">
              <Phone size={16} aria-hidden="true" />
              <span>Call {phone}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}