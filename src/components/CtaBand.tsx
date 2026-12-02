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
    <section className="section section-gradient cta-band">
      <BuildingOutlineGraphic opacity={0.08} variant="light" position="right" />
      <div className="container">
        <div className="cta-band__inner">
          <div className="cta-band__copy">
            <h2 className="cta-band__heading">{heading}</h2>
            <p className="lead-p">{description}</p>
          </div>

          <div className="cta-band__actions">
            <Link href={primaryHref} className="btn btn-primary btn-lg">
              {primaryLabel}
            </Link>
            <a href={telHref} className="btn btn-outline-light btn-lg">
              <Phone size={16} aria-hidden="true" />
              <span>Call {phone}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
