import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { BuildingOutlineGraphic } from "./BuildingOutlineGraphic";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface Props {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  imageUrl?: string;
  breadcrumbs: BreadcrumbItem[];
}

export function PageBanner({
  title,
  subtitle,
  eyebrow,
  imageUrl = "/images/banner-architecture.webp",
  breadcrumbs,
}: Props) {
  return (
    <section className="page-banner">
      <Image
        src={imageUrl}
        alt={title}
        fill
        priority
        sizes="100vw"
        style={{ objectFit: "cover", objectPosition: "center" }}
      />
      <div className="page-banner-overlay" aria-hidden="true" />
      <BuildingOutlineGraphic opacity={0.075} variant="light" position="right" />

      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        <nav aria-label="Breadcrumb">
          <ol className="breadcrumb-list">
            {breadcrumbs.map((bc, idx) => (
              <li key={bc.label} style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
                {idx > 0 && <ChevronRight size={16} color="var(--color-teal)" aria-hidden="true" />}
                {bc.href ? (
                  <Link href={bc.href} className="breadcrumb-link">
                    {bc.label}
                  </Link>
                ) : (
                  <span className="breadcrumb-current" aria-current="page">
                    {bc.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        {eyebrow && <div className="eyebrow eyebrow-light">{eyebrow}</div>}

        <h1 className="h1-inner" style={{ maxWidth: "820px", whiteSpace: "pre-line" }}>
          {title}
        </h1>

        {subtitle && (
          <p
            className="lead-p"
            style={{
              color: "var(--color-on-dark-muted)",
              marginTop: "16px",
              maxWidth: "700px",
            }}
          >
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}