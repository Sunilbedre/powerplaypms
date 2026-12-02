import React from "react";
import { BuildingOutlineGraphic } from "./BuildingOutlineGraphic";

interface Props {
  name: string;
  designation: string;
  experienceHighlight: string;
  photoUrl?: string;
}

/**
 * Displays the actual supplied Managing Partner photograph when configured in CMS.
 * When no actual photograph has been supplied yet, displays an architectural corporate
 * identity monogram card instead of any artificial or stock portrait.
 */
export function PartnerPortraitCard({ name, designation, experienceHighlight, photoUrl }: Props) {
  if (photoUrl && photoUrl.trim() !== "") {
    return (
      <div
        style={{
          position: "relative",
          borderRadius: "var(--radius-lg)",
          overflow: "hidden",
          border: "1px solid var(--color-border)",
          boxShadow: "var(--shadow-md)",
          backgroundColor: "var(--color-deep-navy)",
          aspectRatio: "4 / 4.4",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photoUrl}
          alt={`${name} — ${designation}, POWERPLAY Property and Facility Solutions`}
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "top center" }}
        />
      </div>
    );
  }

  return (
    <div
      style={{
        position: "relative",
        borderRadius: "var(--radius-lg)",
        overflow: "hidden",
        background: "linear-gradient(145deg, #032039 0%, #052747 62%, #006A9E 100%)",
        color: "#FFFFFF",
        padding: "40px 32px",
        minHeight: "340px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        boxShadow: "var(--shadow-md)",
        border: "1px solid rgba(255,255,255,0.12)",
      }}
    >
      <BuildingOutlineGraphic opacity={0.12} variant="light" position="right" />

      <div style={{ position: "relative", zIndex: 2 }}>
        <div
          style={{
            width: "76px",
            height: "76px",
            borderRadius: "12px",
            border: "2px solid #FF9618",
            backgroundColor: "rgba(255, 150, 24, 0.12)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "var(--font-heading)",
            fontWeight: 800,
            fontSize: "24px",
            color: "#FF9618",
            letterSpacing: "0.04em",
            marginBottom: "24px",
          }}
        >
          PE
        </div>

        <div
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "12px",
            fontWeight: 700,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "#008B98",
            backgroundColor: "#EAF5F6",
            display: "inline-block",
            padding: "4px 10px",
            borderRadius: "4px",
            marginBottom: "14px",
          }}
        >
          {experienceHighlight}
        </div>

        <h3 className="h3-sub" style={{ color: "#FFFFFF", marginBottom: "6px" }}>
          {name}
        </h3>
        <div style={{ color: "#DCE8EF", fontSize: "15px", fontWeight: 500 }}>
          {designation}
        </div>
      </div>

      <div
        style={{
          position: "relative",
          zIndex: 2,
          marginTop: "28px",
          paddingTop: "16px",
          borderTop: "1px solid rgba(255,255,255,0.15)",
          fontSize: "13px",
          color: "#C4D3DF",
        }}
      >
        POWERPLAY Property and Facility Solutions • Bengaluru
      </div>
    </div>
  );
}
