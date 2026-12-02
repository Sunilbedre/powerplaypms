"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CheckCircle2, Send } from "lucide-react";

const PROPERTY_TYPES = [
  "Corporate Office",
  "Commercial Building",
  "Residential Community",
  "Shopping Mall / Retail",
  "Healthcare Facility",
  "Industrial Property",
  "Other",
];

const SERVICE_OPTIONS = [
  "Integrated Facility Management",
  "Engineering, MEP & Utilities",
  "Housekeeping & Soft Services",
  "Safety & Security",
  "Civil & Infrastructure Maintenance",
  "Painting & Décor",
  "Protective Coatings",
  "Waterproofing Support",
  "Other",
];

interface Props {
  defaultService?: string;
  heading?: string;
  compact?: boolean;
  inModal?: boolean;
  formId?: string;
}

export function EnquiryForm({
  defaultService = "",
  heading = "Tell Us About Your Requirements",
  compact = false,
  inModal = false,
  formId = "enquiry-form",
}: Props) {
  const pathname = usePathname();
  const [fullName, setFullName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [propertyLocation, setPropertyLocation] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [requiredService, setRequiredService] = useState(defaultService);
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot

  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [serverError, setServerError] = useState("");
  const [successInfo, setSuccessInfo] = useState<{ referenceNo: string; message: string } | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFieldErrors({});
    setServerError("");

    const errors: Record<string, string> = {};
    if (fullName.trim().length < 2) errors.fullName = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = "Please enter a valid email address.";
    if (!/^[+\d\s()-]{8,18}$/.test(mobile.trim())) errors.mobile = "Please enter a valid mobile number.";
    if (propertyLocation.trim().length < 2) errors.propertyLocation = "Please enter the property location.";
    if (!propertyType) errors.propertyType = "Please select a property type.";
    if (!requiredService) errors.requiredService = "Please select the required service.";
    if (message.trim().length < 10) errors.message = "Please enter at least 10 characters describing your requirements.";
    if (!consent) errors.consent = "Please accept the privacy consent checkbox.";

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          company,
          email,
          mobile,
          propertyLocation,
          propertyType,
          requiredService,
          message,
          consent,
          website,
          sourcePage: pathname || "/contact-us",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data.errors) setFieldErrors(data.errors);
        setServerError(data.error || "Unable to submit your enquiry. Please try again.");
        return;
      }

      setSuccessInfo({
        referenceNo: data.referenceNo,
        message: data.message,
      });
      setFullName("");
      setCompany("");
      setEmail("");
      setMobile("");
      setPropertyLocation("");
      setPropertyType("");
      setMessage("");
      setConsent(false);
    } catch {
      setServerError("Network error while submitting your enquiry. Please try again or call +91 88616 23388.");
    } finally {
      setSubmitting(false);
    }
  }

  if (successInfo) {
    return (
      <div
        role="status"
        aria-live="polite"
        style={{
          backgroundColor: "var(--color-light-teal)",
          border: "1px solid var(--color-teal)",
          borderRadius: "var(--radius-lg)",
          padding: compact ? "28px" : "36px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "14px" }}>
          <CheckCircle2 size={28} color="var(--color-teal)" />
          <h3 className="h3-sub" style={{ color: "var(--color-navy)" }}>
            Enquiry Submitted Successfully
          </h3>
        </div>
        <p className="body-p" style={{ marginBottom: "16px" }}>
          {successInfo.message}
        </p>
        <div
          style={{
            display: "inline-block",
            background: "var(--color-white)",
            border: "1px solid var(--color-border)",
            borderRadius: "var(--radius-sm)",
            padding: "10px 16px",
            marginBottom: "20px",
            fontSize: "14px",
          }}
        >
          Reference Number: <strong style={{ color: "var(--color-navy)" }}>{successInfo.referenceNo}</strong>
        </div>
        <div>
          <button
            type="button"
            className="btn btn-outline-navy"
            onClick={() => setSuccessInfo(null)}
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      id={formId}
      onSubmit={handleSubmit}
      noValidate
      style={{
        backgroundColor: "var(--color-white)",
        border: inModal ? "none" : "1px solid var(--color-border)",
        borderRadius: inModal ? "var(--radius-md)" : "var(--radius-lg)",
        padding: compact ? (inModal ? "20px" : "28px") : "36px",
        boxShadow: inModal ? "none" : "var(--shadow-sm)",
      }}
    >
      <h2 className="h3-sub" style={{ marginBottom: "8px" }}>
        {heading}
      </h2>
      <p className="card-p" style={{ marginBottom: "24px" }}>
        Share your property details and service scope. Our leadership team will review and respond promptly.
      </p>

      {/* Honeypot anti-spam */}
      <div style={{ position: "absolute", left: "-9999px", opacity: 0 }} aria-hidden="true">
        <label htmlFor="pp-website">Website</label>
        <input
          id="pp-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {serverError && (
        <div
          role="alert"
          style={{
            backgroundColor: "#FFF2F0",
            border: "1px solid #FFCCC7",
            color: "#A8071A",
            padding: "12px 14px",
            borderRadius: "var(--radius-sm)",
            fontSize: "14px",
            marginBottom: "18px",
          }}
        >
          {serverError}
        </div>
      )}

      <div className="grid-2" style={{ gap: "18px" }}>
        <div className="form-field">
          <label htmlFor="fullName" className="form-label">
            Full Name *
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            className="form-input"
            placeholder="Your full name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />
          {fieldErrors.fullName && <span style={{ color: "#C41D2D", fontSize: "12.5px" }}>{fieldErrors.fullName}</span>}
        </div>

        <div className="form-field">
          <label htmlFor="company" className="form-label">
            Company / Organisation
          </label>
          <input
            id="company"
            name="company"
            type="text"
            className="form-input"
            placeholder="Organisation or apartment association"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
          />
        </div>

        <div className="form-field">
          <label htmlFor="email" className="form-label">
            Email Address *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            className="form-input"
            placeholder="you@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          {fieldErrors.email && <span style={{ color: "#C41D2D", fontSize: "12.5px" }}>{fieldErrors.email}</span>}
        </div>

        <div className="form-field">
          <label htmlFor="mobile" className="form-label">
            Mobile Number *
          </label>
          <input
            id="mobile"
            name="mobile"
            type="tel"
            className="form-input"
            placeholder="+91 98XXX XXXXX"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            required
          />
          {fieldErrors.mobile && <span style={{ color: "#C41D2D", fontSize: "12.5px" }}>{fieldErrors.mobile}</span>}
        </div>

        <div className="form-field">
          <label htmlFor="propertyLocation" className="form-label">
            Property Location *
          </label>
          <input
            id="propertyLocation"
            name="propertyLocation"
            type="text"
            className="form-input"
            placeholder="Area / City (e.g., Whitefield, Bengaluru)"
            value={propertyLocation}
            onChange={(e) => setPropertyLocation(e.target.value)}
            required
          />
          {fieldErrors.propertyLocation && (
            <span style={{ color: "#C41D2D", fontSize: "12.5px" }}>{fieldErrors.propertyLocation}</span>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="propertyType" className="form-label">
            Property Type *
          </label>
          <select
            id="propertyType"
            name="propertyType"
            className="form-select"
            value={propertyType}
            onChange={(e) => setPropertyType(e.target.value)}
            required
          >
            <option value="">Select property type</option>
            {PROPERTY_TYPES.map((pt) => (
              <option key={pt} value={pt}>
                {pt}
              </option>
            ))}
          </select>
          {fieldErrors.propertyType && (
            <span style={{ color: "#C41D2D", fontSize: "12.5px" }}>{fieldErrors.propertyType}</span>
          )}
        </div>
      </div>

      <div className="form-field" style={{ marginTop: "18px" }}>
        <label htmlFor="requiredService" className="form-label">
          Required Service *
        </label>
        <select
          id="requiredService"
          name="requiredService"
          className="form-select"
          value={requiredService}
          onChange={(e) => setRequiredService(e.target.value)}
          required
        >
          <option value="">Select required service</option>
          {SERVICE_OPTIONS.map((sv) => (
            <option key={sv} value={sv}>
              {sv}
            </option>
          ))}
        </select>
        {fieldErrors.requiredService && (
          <span style={{ color: "#C41D2D", fontSize: "12.5px" }}>{fieldErrors.requiredService}</span>
        )}
      </div>

      <div className="form-field" style={{ marginTop: "18px" }}>
        <label htmlFor="message" className="form-label">
          Message / Requirements *
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          className="form-textarea"
          placeholder="Briefly describe your property size, current maintenance needs, or painting/coating requirements..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />
        {fieldErrors.message && <span style={{ color: "#C41D2D", fontSize: "12.5px" }}>{fieldErrors.message}</span>}
      </div>

      <div style={{ marginTop: "18px" }}>
        <label style={{ display: "flex", alignItems: "flex-start", gap: "10px", cursor: "pointer", fontSize: "14px" }}>
          <input
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            style={{ marginTop: "4px", width: "16px", height: "16px", accentColor: "var(--color-teal)" }}
            required
          />
          <span style={{ color: "var(--color-secondary-text)", lineHeight: 1.55 }}>
            I consent to POWERPLAY Property and Facility Solutions collecting and storing my enquiry details in
            accordance with the{" "}
            <Link href="/privacy-policy" style={{ color: "var(--color-teal)", fontWeight: 600, textDecoration: "underline" }}>
              Privacy Policy
            </Link>{" "}
            so the team can respond to my request.
          </span>
        </label>
        {fieldErrors.consent && (
          <div style={{ color: "#C41D2D", fontSize: "12.5px", marginTop: "4px" }}>{fieldErrors.consent}</div>
        )}
      </div>

      <div style={{ marginTop: "24px" }}>
        <button type="submit" className="btn btn-primary" disabled={submitting} style={{ minWidth: "200px" }}>
          <Send size={16} aria-hidden="true" />
          <span>{submitting ? "Submitting..." : "Submit Enquiry"}</span>
        </button>
      </div>
    </form>
  );
}
