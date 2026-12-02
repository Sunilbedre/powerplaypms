import React from "react";

interface Props {
  logoUrl?: string;
  companyName: string;
  compact?: boolean;
  className?: string;
}

const DEFAULT_LOGO_PATH = "/images/brand/powerplay-logo.png";

/**
 * Renders the official POWERPLAY logo with a razor-sharp vector wordmark
 * paired with the official high-DPI architectural "P" symbol so small subtext
 * and taglines never blur under browser downscaling.
 * Falls back to rendering an uploaded custom image if changed via /admin CMS.
 */
export function BrandLogo({ logoUrl, companyName, compact = false, className = "" }: Props) {
  const isCustomUpload = Boolean(
    logoUrl &&
      logoUrl !== DEFAULT_LOGO_PATH &&
      logoUrl !== "/images/brand/powerplay-logo.svg"
  );

  if (isCustomUpload) {
    return (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img
        src={logoUrl}
        alt={companyName}
        className={className}
        style={{ height: compact ? "46px" : "54px", width: "auto", display: "block" }}
      />
    );
  }

  return (
    <span
      className={className}
      aria-label={companyName}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: compact ? "9px" : "11px",
        lineHeight: 1,
        userSelect: "none",
      }}
    >
      {/* Official Architectural "P" Symbol (Multi-DPI crisp PNG) */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/brand/powerplay-symbol-2x.png"
        srcSet="/images/brand/powerplay-symbol-1x.png 1x, /images/brand/powerplay-symbol-2x.png 2x, /images/brand/powerplay-symbol.png 3x"
        alt=""
        aria-hidden="true"
        width={compact ? 58 : 68}
        height={compact ? 46 : 54}
        style={{
          height: compact ? "46px" : "54px",
          width: "auto",
          display: "block",
          flexShrink: 0,
        }}
      />

      {/* Crisp Vector Divider */}
      <span
        aria-hidden="true"
        style={{
          width: "1.5px",
          height: compact ? "40px" : "46px",
          backgroundColor: "#A5AFB8",
          flexShrink: 0,
        }}
      />

      {/* Razor-Sharp Vector Wordmark & Tagline */}
      <span
        style={{
          display: "inline-flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: compact ? "2px" : "3px",
        }}
      >
        {/* POWERPLAY with custom orange triangle inside A */}
        <span
          style={{
            display: "inline-flex",
            alignItems: "baseline",
            fontFamily: "var(--font-heading)",
            fontWeight: 800,
            fontSize: compact ? "20px" : "23px",
            letterSpacing: "0.04em",
            lineHeight: 0.95,
            color: "#032039",
          }}
        >
          <span>POWERPL</span>
          <svg
            viewBox="0 0 26 22"
            width={compact ? 21 : 24}
            height={compact ? 17 : 19}
            aria-hidden="true"
            style={{ display: "inline-block", verticalAlign: "baseline", marginLeft: "0.5px", marginRight: "-0.5px" }}
          >
            {/* Outer A legs */}
            <path d="M11 0H15L25 22H19.5L13 6.5L6.5 22H1L11 0Z" fill="#032039" />
            {/* Signature Orange Triangle inside A */}
            <polygon points="13,10.2 17.6,21.5 8.4,21.5" fill="#FF9618" />
          </svg>
          <span>Y</span>
        </span>

        {/* PROPERTY AND FACILITY SOLUTIONS */}
        <span
          style={{
            fontFamily: "var(--font-heading)",
            fontWeight: 700,
            fontSize: compact ? "8.3px" : "9.4px",
            letterSpacing: "0.065em",
            lineHeight: 1.1,
            color: "#052747",
            whiteSpace: "nowrap",
          }}
        >
          PROPERTY AND FACILITY SOLUTIONS
        </span>

        {/* In Charge. Enhancing Value. flanked by crisp teal lines */}
        <span
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            marginTop: "1px",
          }}
        >
          <span
            aria-hidden="true"
            style={{
              flex: 1,
              height: "1.5px",
              backgroundColor: "#008B98",
              borderRadius: "1px",
            }}
          />
          <span
            style={{
              fontFamily: "var(--font-body)",
              fontStyle: "italic",
              fontWeight: 600,
              fontSize: compact ? "9.5px" : "10.8px",
              lineHeight: 1.1,
              color: "#008B98",
              whiteSpace: "nowrap",
            }}
          >
            In Charge. Enhancing Value.
          </span>
          <span
            aria-hidden="true"
            style={{
              flex: 1,
              height: "1.5px",
              backgroundColor: "#008B98",
              borderRadius: "1px",
            }}
          />
        </span>
      </span>
    </span>
  );
}
