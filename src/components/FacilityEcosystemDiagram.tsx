"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Building2,
  ClipboardCheck,
  Droplets,
  Leaf,
  Lock,
  Settings,
  ShieldCheck,
  Sparkles,
  Wrench,
  Cpu,
} from "lucide-react";

const NODES = [
  {
    id: "mep",
    label: "Engineering & MEP",
    desc: "Electrical, mechanical, plumbing & preventive asset upkeep.",
    href: "/services/engineering-mep-utilities",
    icon: Settings,
  },
  {
    id: "housekeeping",
    label: "Housekeeping & Soft Services",
    desc: "Environmental hygiene, specialised cleaning & pantry operations.",
    href: "/services/facility-soft-services",
    icon: Sparkles,
  },
  {
    id: "bms",
    label: "Building Automation",
    desc: "BMS, access control, biometric & AV support.",
    href: "/services/engineering-mep-utilities",
    icon: Cpu,
  },
  {
    id: "utilities",
    label: "Utilities Management",
    desc: "STP, WTP, water supply, tank cleaning & energy optimisation.",
    href: "/services/engineering-mep-utilities",
    icon: Droplets,
  },
  {
    id: "safety",
    label: "Safety & Security",
    desc: "Physical & electronic security, fire alarms, sprinklers & hydrants.",
    href: "/services/safety-security-compliance",
    icon: ShieldCheck,
  },
  {
    id: "compliance",
    label: "Regulatory Compliance Support",
    desc: "Statutory approvals assistance and authority liaison.",
    href: "/services/safety-security-compliance",
    icon: Lock,
  },
  {
    id: "civil",
    label: "Civil & Infrastructure",
    desc: "Civil repairs, interior works, space planning & renovations.",
    href: "/services/civil-space-grounds-management",
    icon: Wrench,
  },
  {
    id: "grounds",
    label: "Landscaping & Grounds",
    desc: "Landscaping, swimming pools & parking management.",
    href: "/services/civil-space-grounds-management",
    icon: Leaf,
  },
  {
    id: "property",
    label: "Property Management",
    desc: "Coordinated daily building operations & occupant support.",
    href: "/services/integrated-facility-management",
    icon: Building2,
  },
  {
    id: "procurement",
    label: "Procurement & Contracts",
    desc: "AMC coordination, consumables & vendor management.",
    href: "/services/facility-soft-services",
    icon: ClipboardCheck,
  },
];

export function FacilityEcosystemDiagram() {
  const [activeId, setActiveId] = useState<string>("mep");
  const active = NODES.find((n) => n.id === activeId) || NODES[0];

  return (
    <div
      style={{
        background: "linear-gradient(135deg, #061d30 0%, #09263e 65%, #00525a 100%)",
        borderRadius: "var(--radius-lg)",
        padding: "40px 28px",
        color: "#FFFFFF",
        border: "1px solid rgba(255,255,255,0.12)",
      }}
    >
      <div style={{ textAlign: "center", maxWidth: "660px", margin: "0 auto 32px" }}>
        <div className="eyebrow eyebrow-light">SINGLE POINT OF ACCOUNTABILITY</div>
        <h2 className="h2-section" style={{ color: "#FFFFFF", marginBottom: "16px" }}>
          POWERPLAY Facility Ecosystem
        </h2>
        <p className="lead-p" style={{ color: "var(--color-on-dark)" }}>
          Select any capability around the core to inspect how our coordinated management approach connects every property function.
        </p>
      </div>

      {/* Interactive Hub & Spoke Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "14px",
          alignItems: "stretch",
        }}
      >
        {NODES.slice(0, 5).map((node) => {
          const Icon = node.icon;
          const isActive = node.id === activeId;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setActiveId(node.id)}
              style={{
                textAlign: "left",
                padding: "16px",
                borderRadius: "var(--radius-md)",
                border: isActive ? "1px solid var(--color-orange)" : "1px solid rgba(255,255,255,0.14)",
                background: isActive ? "rgba(255, 157, 24, 0.16)" : "rgba(255,255,255,0.05)",
                color: "#FFFFFF",
                cursor: "pointer",
                transition: "all 0.2s ease",
                display: "flex",
                alignItems: "center",
                gap: "12px",
              }}
            >
              <Icon size={20} color={isActive ? "var(--color-orange)" : "#3FB8BE"} style={{ flexShrink: 0 }} />
              <span style={{ fontFamily: "var(--font-heading)", fontWeight: 650, fontSize: "15px" }}>
                {node.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Central POWERPLAY Hub */}
      <div
        style={{
          margin: "24px auto",
          maxWidth: "740px",
          background: "#FFFFFF",
          color: "var(--color-text)",
          borderRadius: "var(--radius-lg)",
          padding: "26px 28px",
          borderTop: "4px solid var(--color-orange)",
          boxShadow: "0 16px 36px rgba(0,0,0,0.28)",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "20px",
        }}
      >
        <div style={{ flex: "1 1 360px" }}>
          <div
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "1.4px",
              textTransform: "uppercase",
              color: "var(--color-teal-hover)",
              marginBottom: "4px",
            }}
          >
            POWERPLAY CENTRAL MANAGEMENT HUB
          </div>
          <h3 className="h3-sub" style={{ color: "var(--color-heading)", marginBottom: "6px" }}>
            {active.label}
          </h3>
          <p className="card-p" style={{ margin: 0 }}>
            {active.desc}
          </p>
        </div>

        <Link href={active.href} className="btn btn-navy">
          Explore Service
        </Link>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "14px",
          alignItems: "stretch",
        }}
      >
        {NODES.slice(5).map((node) => {
          const Icon = node.icon;
          const isActive = node.id === activeId;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setActiveId(node.id)}
              style={{
                textAlign: "left",
                padding: "16px",
                borderRadius: "var(--radius-md)",
                border: isActive ? "1px solid var(--color-orange)" : "1px solid rgba(255,255,255,0.14)",
                background: isActive ? "rgba(255, 157, 24, 0.16)" : "rgba(255,255,255,0.05)",
                color: "#FFFFFF",
                cursor: "pointer",
                transition: "all 0.2s ease",
                display: "flex",
                alignItems: "center",
                gap: "12px",
              }}
            >
              <Icon size={20} color={isActive ? "var(--color-orange)" : "#3FB8BE"} style={{ flexShrink: 0 }} />
              <span style={{ fontFamily: "var(--font-heading)", fontWeight: 650, fontSize: "15px" }}>
                {node.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
