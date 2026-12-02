import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { BuildingOutlineGraphic } from "./BuildingOutlineGraphic";
import styles from "./PageBanner.module.css";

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
    <section className={styles.banner}>
      <Image
        src={imageUrl}
        alt={title}
        fill
        priority
        sizes="100vw"
        style={{ objectFit: "cover", objectPosition: "center" }}
      />
      <div aria-hidden="true" className={styles.overlay} />
      <BuildingOutlineGraphic opacity={0.075} variant="light" position="right" />

      <div className={`container ${styles.content}`}>
        <nav aria-label="Breadcrumb">
          <ol className={styles.crumbs}>
            {breadcrumbs.map((bc, idx) => (
              <li key={bc.label} className={styles.crumbItem}>
                {idx > 0 && <ChevronRight size={14} className={styles.crumbSep} aria-hidden="true" />}
                {bc.href ? (
                  <Link href={bc.href} className={styles.crumbLink}>
                    {bc.label}
                  </Link>
                ) : (
                  <span className={styles.crumbCurrent} aria-current="page">
                    {bc.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        {eyebrow && <div className="eyebrow eyebrow-light">{eyebrow}</div>}

        <h1 className={`h1-inner ${styles.title}`}>{title}</h1>

        {subtitle && <p className={`lead-p ${styles.subtitle}`}>{subtitle}</p>}
      </div>
    </section>
  );
}
