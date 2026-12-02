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
    <section
      style={{
        position: "relative",
        minHeight: "340px",
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        backgroundColor: "var(--color-deep-navy)",
        paddingTop: "56px",
        paddingBottom: "56px",
      }}
    >
      <Image
        src={imageUrl}
        alt={title}
        fill
        priority
        sizes="100vw"
        style={{ objectFit: "cover", objectPosition: "center" }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(105deg, rgba(3, 32, 57, 0.94) 0%, rgba(5, 39, 71, 0.86) 58%, rgba(0, 139, 152, 0.52) 100%)",
        }}
      />
      <BuildingOutlineGraphic opacity={0.075} variant="light" position="right" />

      <div className="container" style={{ position: "relative", zIndex: 2 }}>
        <nav aria-label="Breadcrumb" style={{ marginBottom: "18px" }}>
          <ol
            style={{
              display: "flex",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "8px",
              listStyle: "none",
              margin: 0,
              padding: 0,
              fontSize: "13px",
              color: "#D0DBE4",
            }}
          >
            {breadcrumbs.map((bc, idx) => (
              <li key={bc.label} style={{ display: "inline-flex", alignItems: "center", gap: "8px" }}>
                {idx > 0 && <ChevronRight size={14} color="#008B98" aria-hidden="true" />}
                {bc.href ? (
                  <Link href={bc.href} style={{ color: "#EAF5F6", fontWeight: 500 }}>
                    {bc.label}
                  </Link>
                ) : (
                  <span style={{ color: "#FF9618", fontWeight: 600 }} aria-current="page">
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
              color: "#E2ECF2",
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
