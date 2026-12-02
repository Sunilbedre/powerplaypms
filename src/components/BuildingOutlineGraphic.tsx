import React from "react";

interface Props {
  className?: string;
  opacity?: number;
  variant?: "light" | "teal";
  position?: "right" | "left" | "center";
}

export function BuildingOutlineGraphic({
  className = "",
  opacity = 0.08,
  variant = "light",
  position = "right",
}: Props) {
  const strokeMain = variant === "teal" ? "#007F85" : "#FFFFFF";
  const strokeAccent = variant === "teal" ? "#FF9D18" : "#EAF5F5";

  const alignStyle: React.CSSProperties =
    position === "left"
      ? { left: "3%", right: "auto" }
      : position === "center"
      ? { left: "50%", transform: "translateX(-50%)" }
      : { right: "4%", left: "auto" };

  return (
    <div
      aria-hidden="true"
      className={className}
      style={{
        position: "absolute",
        bottom: 0,
        pointerEvents: "none",
        userSelect: "none",
        opacity,
        zIndex: 0,
        ...alignStyle,
      }}
    >
      <svg
        width="320"
        height="260"
        viewBox="0 0 320 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ display: "block", maxWidth: "100%", height: "auto" }}
      >
        {/* Tower 1 */}
        <rect x="24" y="130" width="64" height="130" stroke={strokeMain} strokeWidth="2.5" />
        <line x1="36" y1="162" x2="76" y2="162" stroke={strokeMain} strokeWidth="1.75" />
        <line x1="36" y1="194" x2="76" y2="194" stroke={strokeMain} strokeWidth="1.75" />
        <line x1="36" y1="226" x2="76" y2="226" stroke={strokeMain} strokeWidth="1.75" />

        {/* Tower 2 */}
        <rect x="114" y="76" width="68" height="184" stroke={strokeMain} strokeWidth="2.5" />
        <line x1="126" y1="108" x2="170" y2="108" stroke={strokeMain} strokeWidth="1.75" />
        <line x1="126" y1="138" x2="170" y2="138" stroke={strokeMain} strokeWidth="1.75" />
        <line x1="126" y1="168" x2="170" y2="168" stroke={strokeMain} strokeWidth="1.75" />
        <line x1="126" y1="198" x2="170" y2="198" stroke={strokeMain} strokeWidth="1.75" />
        <line x1="126" y1="228" x2="170" y2="228" stroke={strokeMain} strokeWidth="1.75" />

        {/* Tower 3 */}
        <rect x="208" y="20" width="76" height="240" stroke={strokeAccent} strokeWidth="2.5" />
        <line x1="222" y1="50" x2="270" y2="50" stroke={strokeAccent} strokeWidth="1.75" />
        <line x1="222" y1="80" x2="270" y2="80" stroke={strokeAccent} strokeWidth="1.75" />
        <line x1="222" y1="110" x2="270" y2="110" stroke={strokeAccent} strokeWidth="1.75" />
        <line x1="222" y1="140" x2="270" y2="140" stroke={strokeAccent} strokeWidth="1.75" />
        <line x1="222" y1="170" x2="270" y2="170" stroke={strokeAccent} strokeWidth="1.75" />
        <line x1="222" y1="200" x2="270" y2="200" stroke={strokeAccent} strokeWidth="1.75" />
        <line x1="222" y1="230" x2="270" y2="230" stroke={strokeAccent} strokeWidth="1.75" />
      </svg>
    </div>
  );
}
