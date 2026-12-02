"use client";

import React, { useCallback, useEffect, useState } from "react";
import {
  Download,
  FileText,
  Image as ImageIcon,
  LogOut,
  RefreshCw,
  Save,
  Search,
  Trash2,
  Upload,
} from "lucide-react";
import type {
  AboutPageContent,
  EnquiryRecord,
  EnquiryStatus,
  HomepageContent,
  IndustryRecord,
  LeadershipContent,
  LegalPageContent,
  PageSeoRecord,
  ServiceRecord,
  SiteSettings,
  WhyPowerplayContent,
} from "@/lib/types";

interface CmsBundle {
  settings: SiteSettings;
  homepage: HomepageContent;
  about: AboutPageContent;
  leadership: LeadershipContent;
  why: WhyPowerplayContent;
  privacy: LegalPageContent;
  terms: LegalPageContent;
  services: ServiceRecord[];
  industries: IndustryRecord[];
  seo: PageSeoRecord[];
}

type TabKey = "enquiries" | "settings" | "homepage" | "services" | "industries" | "pages" | "legal_seo";

const STATUS_COLORS: Record<EnquiryStatus, { bg: string; color: string }> = {
  New: { bg: "#FFF4E5", color: "#B85C00" },
  Contacted: { bg: "#EAF5F6", color: "#006A9E" },
  "In Progress": { bg: "#E6F0FA", color: "#052747" },
  Qualified: { bg: "#E6F7EE", color: "#0B6E3B" },
  Closed: { bg: "#F0F2F5", color: "#5C6977" },
};

export function AdminDashboard() {
  const [authChecked, setAuthChecked] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  const [activeTab, setActiveTab] = useState<TabKey>("enquiries");
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [statusFilter, setStatusFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedEnquiry, setSelectedEnquiry] = useState<EnquiryRecord | null>(null);
  const [notesDraft, setNotesDraft] = useState("");

  const [cms, setCms] = useState<CmsBundle | null>(null);
  const [selectedServiceSlug, setSelectedServiceSlug] = useState("integrated-facility-management");
  const [selectedIndustrySlug, setSelectedIndustrySlug] = useState("corporate-offices-it-workspaces");
  const [selectedSeoPath, setSelectedSeoPath] = useState("/");
  const [toast, setToast] = useState("");

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3500);
  };

  const loadEnquiries = useCallback(async () => {
    const params = new URLSearchParams();
    if (statusFilter !== "All") params.set("status", statusFilter);
    if (searchQuery.trim()) params.set("search", searchQuery.trim());
    const res = await fetch(`/api/enquiries?${params.toString()}`);
    if (res.ok) {
      const data = await res.json();
      setEnquiries(data.enquiries || []);
    }
  }, [statusFilter, searchQuery]);

  const loadCms = useCallback(async () => {
    const res = await fetch("/api/cms");
    if (res.ok) {
      const data: CmsBundle = await res.json();
      setCms(data);
    }
  }, []);

  useEffect(() => {
    fetch("/api/auth/status")
      .then((r) => r.json())
      .then((d) => {
        setAuthenticated(Boolean(d.authenticated));
        setAuthChecked(true);
      })
      .catch(() => setAuthChecked(true));
  }, []);

  useEffect(() => {
    if (authenticated) {
      loadEnquiries();
      loadCms();
    }
  }, [authenticated, loadEnquiries, loadCms]);

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoginError("");
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    const data = await res.json();
    if (!res.ok) {
      setLoginError(data.error || "Invalid credentials");
      return;
    }
    setAuthenticated(true);
    setPassword("");
  }

  async function handleLogout() {
    await fetch("/api/auth/status", { method: "POST" });
    setAuthenticated(false);
    setCms(null);
  }

  async function saveCmsSection(section: string, payload: unknown, label: string) {
    const res = await fetch("/api/cms", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ section, payload }),
    });
    if (res.ok) {
      showToast(`${label} saved successfully.`);
      loadCms();
    } else {
      showToast(`Failed to save ${label}.`);
    }
  }

  async function uploadImage(file: File): Promise<string | null> {
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/upload", { method: "POST", body: fd });
    const data = await res.json();
    if (!res.ok) {
      showToast(data.error || "Upload failed");
      return null;
    }
    showToast("Image uploaded.");
    return data.url as string;
  }

  async function handleUpdateEnquiry(id: number, updates: { status?: EnquiryStatus; internal_notes?: string }) {
    const res = await fetch(`/api/enquiries/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updates),
    });
    if (res.ok) {
      const data = await res.json();
      setSelectedEnquiry(data.enquiry);
      loadEnquiries();
      showToast("Enquiry updated.");
    }
  }

  async function handleDeleteEnquiry(id: number) {
    if (!confirm("Delete this enquiry record permanently?")) return;
    const res = await fetch(`/api/enquiries/${id}`, { method: "DELETE" });
    if (res.ok) {
      setSelectedEnquiry(null);
      loadEnquiries();
      showToast("Enquiry deleted.");
    }
  }

  if (!authChecked) {
    return (
      <section className="section section-offwhite">
        <div className="container" style={{ maxWidth: "460px", textAlign: "center" }}>
          <p className="body-p">Checking administrator session...</p>
        </div>
      </section>
    );
  }

  if (!authenticated) {
    return (
      <section className="section section-offwhite" style={{ minHeight: "65vh", display: "flex", alignItems: "center" }}>
        <div className="container" style={{ maxWidth: "460px" }}>
          <div className="card" style={{ padding: "36px" }}>
            <div className="eyebrow">POWERPLAY CMS &amp; ENQUIRY PORTAL</div>
            <h1 className="h3-sub" style={{ marginBottom: "8px" }}>
              Administrator Sign In
            </h1>
            <p className="card-p" style={{ marginBottom: "24px" }}>
              Sign in to manage website enquiries, export CSV reports, and update CMS content, images, and SEO metadata.
            </p>
            {loginError && (
              <div
                style={{
                  background: "#FFF2F0",
                  border: "1px solid #FFCCC7",
                  color: "#A8071A",
                  padding: "10px 12px",
                  borderRadius: "6px",
                  fontSize: "13.5px",
                  marginBottom: "16px",
                }}
              >
                {loginError}
              </div>
            )}
            <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div className="form-field">
                <label htmlFor="admin-password" className="form-label">
                  Administrator Password
                </label>
                <input
                  id="admin-password"
                  type="password"
                  className="form-input"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  required
                />
              </div>
              <button type="submit" className="btn btn-navy">
                Sign In to Portal
              </button>
            </form>
          </div>
        </div>
      </section>
    );
  }

  const activeService = cms?.services.find((s) => s.slug === selectedServiceSlug) || cms?.services[0];
  const activeIndustry = cms?.industries.find((i) => i.slug === selectedIndustrySlug) || cms?.industries[0];
  const activeSeo = cms?.seo.find((p) => p.path === selectedSeoPath) || cms?.seo[0];

  const csvUrl = `/api/enquiries/export?status=${encodeURIComponent(statusFilter)}&search=${encodeURIComponent(searchQuery)}`;

  return (
    <section className="section section-offwhite" style={{ paddingTop: "36px", paddingBottom: "72px" }}>
      <div className="container">
        {/* Admin Header */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "16px",
            marginBottom: "24px",
            padding: "22px 26px",
            backgroundColor: "var(--color-navy)",
            color: "#FFFFFF",
            borderRadius: "var(--radius-lg)",
          }}
        >
          <div>
            <div className="eyebrow eyebrow-light" style={{ marginBottom: "4px" }}>
              POWERPLAY MANAGEMENT CONSOLE
            </div>
            <h1 className="h3-sub" style={{ color: "#FFFFFF" }}>
              Enquiries &amp; Content Management System
            </h1>
          </div>
          <button type="button" className="btn btn-outline-light" onClick={handleLogout}>
            <LogOut size={16} />
            <span>Sign Out</span>
          </button>
        </div>

        {toast && (
          <div
            role="status"
            style={{
              backgroundColor: "var(--color-light-teal)",
              border: "1px solid var(--color-teal)",
              color: "var(--color-navy)",
              padding: "12px 18px",
              borderRadius: "var(--radius-sm)",
              fontWeight: 600,
              marginBottom: "20px",
            }}
          >
            {toast}
          </div>
        )}

        {/* Navigation Tabs */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "24px" }}>
          {(
            [
              ["enquiries", `Enquiries (${enquiries.length})`],
              ["settings", "Contact, Media & Settings"],
              ["homepage", "Homepage Content"],
              ["services", "Services"],
              ["industries", "Industries"],
              ["pages", "About, Leadership & Why"],
              ["legal_seo", "Legal & SEO Metadata"],
            ] as [TabKey, string][]
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setActiveTab(key)}
              className="btn"
              style={{
                minHeight: "42px",
                padding: "0 18px",
                backgroundColor: activeTab === key ? "var(--color-teal)" : "var(--color-white)",
                color: activeTab === key ? "#FFFFFF" : "var(--color-navy)",
                borderColor: activeTab === key ? "var(--color-teal)" : "var(--color-border)",
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {/* TAB 1: ENQUIRIES */}
        {activeTab === "enquiries" && (
          <div className="card" style={{ padding: "28px" }}>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "14px",
                marginBottom: "22px",
              }}
            >
              <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", flex: "1 1 420px" }}>
                <div style={{ position: "relative", flex: "1 1 220px" }}>
                  <Search
                    size={16}
                    style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "#5C6977" }}
                  />
                  <input
                    type="text"
                    className="form-input"
                    style={{ paddingLeft: "36px" }}
                    placeholder="Search reference, name, email, location..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <select
                  className="form-select"
                  style={{ width: "170px" }}
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                >
                  <option value="All">All Statuses</option>
                  <option value="New">New</option>
                  <option value="Contacted">Contacted</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Qualified">Qualified</option>
                  <option value="Closed">Closed</option>
                </select>
                <button type="button" className="btn btn-outline-navy" onClick={loadEnquiries}>
                  <RefreshCw size={15} />
                  <span>Refresh</span>
                </button>
              </div>

              <a href={csvUrl} className="btn btn-primary">
                <Download size={16} />
                <span>Export CSV</span>
              </a>
            </div>

            {enquiries.length === 0 ? (
              <p className="body-p" style={{ color: "var(--color-secondary-text)", padding: "24px 0" }}>
                No enquiries match the current filter.
              </p>
            ) : (
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
                  <thead>
                    <tr style={{ borderBottom: "2px solid var(--color-border)", textAlign: "left", color: "var(--color-navy)" }}>
                      <th style={{ padding: "10px 12px" }}>Ref No</th>
                      <th style={{ padding: "10px 12px" }}>Date</th>
                      <th style={{ padding: "10px 12px" }}>Contact</th>
                      <th style={{ padding: "10px 12px" }}>Property &amp; Service</th>
                      <th style={{ padding: "10px 12px" }}>Source</th>
                      <th style={{ padding: "10px 12px" }}>Status</th>
                      <th style={{ padding: "10px 12px" }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {enquiries.map((item) => {
                      const badge = STATUS_COLORS[item.status] || STATUS_COLORS.New;
                      return (
                        <tr key={item.id} style={{ borderBottom: "1px solid var(--color-border)" }}>
                          <td style={{ padding: "12px", fontWeight: 700, color: "var(--color-navy)", whiteSpace: "nowrap" }}>
                            {item.reference_no}
                          </td>
                          <td style={{ padding: "12px", color: "var(--color-secondary-text)", whiteSpace: "nowrap" }}>
                            {new Date(item.created_at).toLocaleDateString("en-IN", {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            })}
                          </td>
                          <td style={{ padding: "12px" }}>
                            <div style={{ fontWeight: 600 }}>{item.full_name}</div>
                            <div style={{ fontSize: "12.5px", color: "var(--color-secondary-text)" }}>
                              {item.company ? `${item.company} • ` : ""}
                              {item.mobile}
                            </div>
                          </td>
                          <td style={{ padding: "12px" }}>
                            <div style={{ fontWeight: 600, color: "var(--color-teal)" }}>{item.required_service}</div>
                            <div style={{ fontSize: "12.5px", color: "var(--color-secondary-text)" }}>
                              {item.property_type} — {item.property_location}
                            </div>
                          </td>
                          <td style={{ padding: "12px", fontSize: "12.5px", color: "var(--color-secondary-text)" }}>
                            {item.source_page}
                          </td>
                          <td style={{ padding: "12px" }}>
                            <span
                              style={{
                                display: "inline-block",
                                padding: "4px 10px",
                                borderRadius: "999px",
                                fontSize: "12px",
                                fontWeight: 700,
                                backgroundColor: badge.bg,
                                color: badge.color,
                              }}
                            >
                              {item.status}
                            </span>
                          </td>
                          <td style={{ padding: "12px", whiteSpace: "nowrap" }}>
                            <button
                              type="button"
                              className="btn btn-outline-navy"
                              style={{ minHeight: "34px", padding: "0 12px", fontSize: "12.5px", marginRight: "8px" }}
                              onClick={() => {
                                setSelectedEnquiry(item);
                                setNotesDraft(item.internal_notes || "");
                              }}
                            >
                              Inspect
                            </button>
                            <button
                              type="button"
                              aria-label={`Delete enquiry ${item.reference_no}`}
                              onClick={() => handleDeleteEnquiry(item.id)}
                              style={{
                                background: "none",
                                border: "1px solid #FFCCC7",
                                color: "#C41D2D",
                                borderRadius: "6px",
                                width: "34px",
                                height: "34px",
                                cursor: "pointer",
                                display: "inline-flex",
                                alignItems: "center",
                                justifyContent: "center",
                              }}
                            >
                              <Trash2 size={15} />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            {/* Detail Drawer / Panel */}
            {selectedEnquiry && (
              <div
                style={{
                  marginTop: "24px",
                  padding: "24px",
                  backgroundColor: "var(--color-off-white)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "var(--radius-md)",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px" }}>
                  <h3 className="h4-card">
                    Enquiry {selectedEnquiry.reference_no} — {selectedEnquiry.full_name}
                  </h3>
                  <button
                    type="button"
                    className="btn btn-outline-navy"
                    style={{ minHeight: "34px", padding: "0 12px" }}
                    onClick={() => setSelectedEnquiry(null)}
                  >
                    Close
                  </button>
                </div>
                <div className="grid-3" style={{ gap: "12px", marginBottom: "16px", fontSize: "14px" }}>
                  <div><strong>Email:</strong> {selectedEnquiry.email}</div>
                  <div><strong>Mobile:</strong> {selectedEnquiry.mobile}</div>
                  <div><strong>Company:</strong> {selectedEnquiry.company || "N/A"}</div>
                  <div><strong>Location:</strong> {selectedEnquiry.property_location}</div>
                  <div><strong>Property Type:</strong> {selectedEnquiry.property_type}</div>
                  <div><strong>Service:</strong> {selectedEnquiry.required_service}</div>
                </div>
                <div style={{ marginBottom: "16px" }}>
                  <strong style={{ fontSize: "13px" }}>Requirement Message:</strong>
                  <p style={{ margin: "6px 0 0", whiteSpace: "pre-wrap", background: "#fff", padding: "12px", borderRadius: "6px", border: "1px solid var(--color-border)" }}>
                    {selectedEnquiry.message}
                  </p>
                </div>
                <div className="grid-2" style={{ gap: "16px", alignItems: "end" }}>
                  <div className="form-field">
                    <label className="form-label">Update Status</label>
                    <select
                      className="form-select"
                      value={selectedEnquiry.status}
                      onChange={(e) =>
                        handleUpdateEnquiry(selectedEnquiry.id, { status: e.target.value as EnquiryStatus })
                      }
                    >
                      <option value="New">New</option>
                      <option value="Contacted">Contacted</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Qualified">Qualified</option>
                      <option value="Closed">Closed</option>
                    </select>
                  </div>
                  <div className="form-field">
                    <label className="form-label">Internal Notes</label>
                    <div style={{ display: "flex", gap: "8px" }}>
                      <input
                        type="text"
                        className="form-input"
                        value={notesDraft}
                        onChange={(e) => setNotesDraft(e.target.value)}
                        placeholder="Add follow-up notes..."
                      />
                      <button
                        type="button"
                        className="btn btn-secondary-teal"
                        onClick={() => handleUpdateEnquiry(selectedEnquiry.id, { internal_notes: notesDraft })}
                      >
                        <Save size={15} />
                        <span>Save</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: SETTINGS, CONTACT & MEDIA */}
        {activeTab === "settings" && cms && (
          <div className="card" style={{ padding: "28px" }}>
            <h2 className="h3-sub" style={{ marginBottom: "20px" }}>
              Contact Details, Media Assets &amp; Feature Controls
            </h2>

            <div className="grid-2" style={{ gap: "18px" }}>
              {(
                [
                  ["companyName", "Company Name"],
                  ["tagline", "Tagline"],
                  ["contactPerson", "Contact Person"],
                  ["contactDesignation", "Designation"],
                  ["phone", "Phone"],
                  ["email", "Email"],
                  ["addressLine1", "Address Line 1"],
                  ["addressLine2", "Address Line 2"],
                  ["addressLine3", "Address Line 3"],
                  ["domain", "Canonical Domain"],
                ] as [keyof SiteSettings, string][]
              ).map(([field, label]) => (
                <div key={field} className="form-field">
                  <label className="form-label">{label}</label>
                  <input
                    type="text"
                    className="form-input"
                    value={String(cms.settings[field] ?? "")}
                    onChange={(e) =>
                      setCms({
                        ...cms,
                        settings: { ...cms.settings, [field]: e.target.value },
                      })
                    }
                  />
                </div>
              ))}
            </div>

            <hr style={{ border: "none", borderTop: "1px solid var(--color-border)", margin: "26px 0" }} />

            <h3 className="h4-card" style={{ marginBottom: "14px", display: "flex", alignItems: "center", gap: "8px" }}>
              <ImageIcon size={18} color="#008B98" />
              <span>Images, Brand Logo &amp; Managing Partner Photograph</span>
            </h3>
            <div className="grid-2" style={{ gap: "18px" }}>
              {(
                [
                  ["logoUrl", "Brand Logo URL"],
                  ["partnerPhotoUrl", "Managing Partner Photo URL (Leave blank for monogram until supplied)"],
                  ["heroDesktopImage", "Homepage Hero Desktop Image URL"],
                  ["heroMobileImage", "Homepage Hero Mobile Image URL"],
                  ["aboutImage", "About Section Architectural Image URL"],
                  ["ogImage", "Open Graph Sharing Image URL"],
                ] as [keyof SiteSettings, string][]
              ).map(([field, label]) => (
                <div key={field} className="form-field">
                  <label className="form-label">{label}</label>
                  <div style={{ display: "flex", gap: "8px" }}>
                    <input
                      type="text"
                      className="form-input"
                      value={String(cms.settings[field] ?? "")}
                      onChange={(e) =>
                        setCms({
                          ...cms,
                          settings: { ...cms.settings, [field]: e.target.value },
                        })
                      }
                    />
                    <label
                      className="btn btn-outline-navy"
                      style={{ minHeight: "46px", padding: "0 14px", cursor: "pointer" }}
                    >
                      <Upload size={15} />
                      <input
                        type="file"
                        accept="image/*"
                        style={{ display: "none" }}
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          const url = await uploadImage(file);
                          if (url) {
                            setCms({
                              ...cms,
                              settings: { ...cms.settings, [field]: url },
                            });
                          }
                        }}
                      />
                    </label>
                  </div>
                </div>
              ))}
            </div>

            <hr style={{ border: "none", borderTop: "1px solid var(--color-border)", margin: "26px 0" }} />

            <div className="grid-2" style={{ gap: "18px" }}>
              <div className="form-field">
                <label style={{ display: "flex", alignItems: "center", gap: "8px", fontWeight: 600 }}>
                  <input
                    type="checkbox"
                    checked={cms.settings.whatsappEnabled}
                    onChange={(e) =>
                      setCms({
                        ...cms,
                        settings: { ...cms.settings, whatsappEnabled: e.target.checked },
                      })
                    }
                  />
                  <span>Enable Floating WhatsApp Button (confirm number is WhatsApp-enabled first)</span>
                </label>
                <input
                  type="text"
                  className="form-input"
                  value={cms.settings.whatsappNumber}
                  onChange={(e) =>
                    setCms({ ...cms, settings: { ...cms.settings, whatsappNumber: e.target.value } })
                  }
                  placeholder="918861623388"
                />
              </div>

              <div className="form-field">
                <label style={{ display: "flex", alignItems: "center", gap: "8px", fontWeight: 600 }}>
                  <input
                    type="checkbox"
                    checked={cms.settings.mapsEmbedEnabled}
                    onChange={(e) =>
                      setCms({
                        ...cms,
                        settings: { ...cms.settings, mapsEmbedEnabled: e.target.checked },
                      })
                    }
                  />
                  <span>Enable Google Maps Embed on Contact Page (after verifying coordinates)</span>
                </label>
                <input
                  type="text"
                  className="form-input"
                  value={cms.settings.mapsEmbedUrl}
                  onChange={(e) =>
                    setCms({ ...cms, settings: { ...cms.settings, mapsEmbedUrl: e.target.value } })
                  }
                  placeholder="Verified Google Maps embed URL"
                />
              </div>
            </div>

            <div style={{ marginTop: "24px" }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => saveCmsSection("settings", cms.settings, "Site settings")}
              >
                <Save size={16} />
                <span>Save Settings &amp; Media</span>
              </button>
            </div>
          </div>
        )}

        {/* TAB 3: HOMEPAGE */}
        {activeTab === "homepage" && cms && (
          <div className="card" style={{ padding: "28px" }}>
            <h2 className="h3-sub" style={{ marginBottom: "18px" }}>
              Homepage Content Editor
            </h2>
            <div className="grid-2" style={{ gap: "18px" }}>
              <div className="form-field">
                <label className="form-label">Hero Eyebrow</label>
                <input
                  type="text"
                  className="form-input"
                  value={cms.homepage.heroEyebrow}
                  onChange={(e) => setCms({ ...cms, homepage: { ...cms.homepage, heroEyebrow: e.target.value } })}
                />
              </div>
              <div className="form-field">
                <label className="form-label">Hero Highlight Phrase</label>
                <input
                  type="text"
                  className="form-input"
                  value={cms.homepage.heroHeadingHighlight}
                  onChange={(e) =>
                    setCms({ ...cms, homepage: { ...cms.homepage, heroHeadingHighlight: e.target.value } })
                  }
                />
              </div>
              <div className="form-field">
                <label className="form-label">Hero Heading Prefix</label>
                <textarea
                  rows={2}
                  className="form-textarea"
                  value={cms.homepage.heroHeadingPrefix}
                  onChange={(e) =>
                    setCms({ ...cms, homepage: { ...cms.homepage, heroHeadingPrefix: e.target.value } })
                  }
                />
              </div>
              <div className="form-field">
                <label className="form-label">Hero Description</label>
                <textarea
                  rows={2}
                  className="form-textarea"
                  value={cms.homepage.heroDescription}
                  onChange={(e) =>
                    setCms({ ...cms, homepage: { ...cms.homepage, heroDescription: e.target.value } })
                  }
                />
              </div>
              <div className="form-field">
                <label className="form-label">About Section Heading</label>
                <input
                  type="text"
                  className="form-input"
                  value={cms.homepage.aboutHeading}
                  onChange={(e) => setCms({ ...cms, homepage: { ...cms.homepage, aboutHeading: e.target.value } })}
                />
              </div>
              <div className="form-field">
                <label className="form-label">Leadership Summary Copy</label>
                <textarea
                  rows={3}
                  className="form-textarea"
                  value={cms.homepage.leadershipCopy}
                  onChange={(e) =>
                    setCms({ ...cms, homepage: { ...cms.homepage, leadershipCopy: e.target.value } })
                  }
                />
              </div>
              <div className="form-field">
                <label className="form-label">Closing CTA Heading</label>
                <input
                  type="text"
                  className="form-input"
                  value={cms.homepage.ctaHeading}
                  onChange={(e) => setCms({ ...cms, homepage: { ...cms.homepage, ctaHeading: e.target.value } })}
                />
              </div>
              <div className="form-field">
                <label className="form-label">Closing CTA Description</label>
                <textarea
                  rows={2}
                  className="form-textarea"
                  value={cms.homepage.ctaDescription}
                  onChange={(e) =>
                    setCms({ ...cms, homepage: { ...cms.homepage, ctaDescription: e.target.value } })
                  }
                />
              </div>
            </div>

            <div style={{ marginTop: "24px" }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => saveCmsSection("homepage", cms.homepage, "Homepage content")}
              >
                <Save size={16} />
                <span>Save Homepage Content</span>
              </button>
            </div>
          </div>
        )}

        {/* TAB 4: SERVICES */}
        {activeTab === "services" && cms && activeService && (
          <div className="card" style={{ padding: "28px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "16px", marginBottom: "22px" }}>
              <h2 className="h3-sub">Services Editor</h2>
              <select
                className="form-select"
                style={{ maxWidth: "340px" }}
                value={activeService.slug}
                onChange={(e) => setSelectedServiceSlug(e.target.value)}
              >
                {cms.services.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid-2" style={{ gap: "18px" }}>
              <div className="form-field">
                <label className="form-label">Service Title</label>
                <input
                  type="text"
                  className="form-input"
                  value={activeService.title}
                  onChange={(e) =>
                    setCms({
                      ...cms,
                      services: cms.services.map((s) =>
                        s.slug === activeService.slug ? { ...s, title: e.target.value } : s
                      ),
                    })
                  }
                />
              </div>
              <div className="form-field">
                <label className="form-label">Card Image URL</label>
                <input
                  type="text"
                  className="form-input"
                  value={activeService.imageUrl}
                  onChange={(e) =>
                    setCms({
                      ...cms,
                      services: cms.services.map((s) =>
                        s.slug === activeService.slug ? { ...s, imageUrl: e.target.value } : s
                      ),
                    })
                  }
                />
              </div>
              <div className="form-field">
                <label className="form-label">Hero Heading</label>
                <input
                  type="text"
                  className="form-input"
                  value={activeService.heroHeading}
                  onChange={(e) =>
                    setCms({
                      ...cms,
                      services: cms.services.map((s) =>
                        s.slug === activeService.slug ? { ...s, heroHeading: e.target.value } : s
                      ),
                    })
                  }
                />
              </div>
              <div className="form-field">
                <label className="form-label">Hero Description</label>
                <input
                  type="text"
                  className="form-input"
                  value={activeService.heroDesc}
                  onChange={(e) =>
                    setCms({
                      ...cms,
                      services: cms.services.map((s) =>
                        s.slug === activeService.slug ? { ...s, heroDesc: e.target.value } : s
                      ),
                    })
                  }
                />
              </div>
              <div className="form-field">
                <label className="form-label">Card Summary</label>
                <textarea
                  rows={2}
                  className="form-textarea"
                  value={activeService.shortDesc}
                  onChange={(e) =>
                    setCms({
                      ...cms,
                      services: cms.services.map((s) =>
                        s.slug === activeService.slug ? { ...s, shortDesc: e.target.value } : s
                      ),
                    })
                  }
                />
              </div>
              <div className="form-field">
                <label className="form-label">SEO Title</label>
                <input
                  type="text"
                  className="form-input"
                  value={activeService.seoTitle}
                  onChange={(e) =>
                    setCms({
                      ...cms,
                      services: cms.services.map((s) =>
                        s.slug === activeService.slug ? { ...s, seoTitle: e.target.value } : s
                      ),
                    })
                  }
                />
              </div>
            </div>

            <div className="form-field" style={{ marginTop: "18px" }}>
              <label className="form-label">SEO Meta Description</label>
              <textarea
                rows={2}
                className="form-textarea"
                value={activeService.seoDescription}
                onChange={(e) =>
                  setCms({
                    ...cms,
                    services: cms.services.map((s) =>
                      s.slug === activeService.slug ? { ...s, seoDescription: e.target.value } : s
                    ),
                  })
                }
              />
            </div>

            <div style={{ marginTop: "24px" }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => saveCmsSection("service", activeService, activeService.title)}
              >
                <Save size={16} />
                <span>Save Service Changes</span>
              </button>
            </div>
          </div>
        )}

        {/* TAB 5: INDUSTRIES */}
        {activeTab === "industries" && cms && activeIndustry && (
          <div className="card" style={{ padding: "28px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "16px", marginBottom: "22px" }}>
              <h2 className="h3-sub">Industries Editor</h2>
              <select
                className="form-select"
                style={{ maxWidth: "340px" }}
                value={activeIndustry.slug}
                onChange={(e) => setSelectedIndustrySlug(e.target.value)}
              >
                {cms.industries.map((i) => (
                  <option key={i.slug} value={i.slug}>
                    {i.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid-2" style={{ gap: "18px" }}>
              <div className="form-field">
                <label className="form-label">Industry Title</label>
                <input
                  type="text"
                  className="form-input"
                  value={activeIndustry.title}
                  onChange={(e) =>
                    setCms({
                      ...cms,
                      industries: cms.industries.map((i) =>
                        i.slug === activeIndustry.slug ? { ...i, title: e.target.value } : i
                      ),
                    })
                  }
                />
              </div>
              <div className="form-field">
                <label className="form-label">Image URL</label>
                <input
                  type="text"
                  className="form-input"
                  value={activeIndustry.imageUrl}
                  onChange={(e) =>
                    setCms({
                      ...cms,
                      industries: cms.industries.map((i) =>
                        i.slug === activeIndustry.slug ? { ...i, imageUrl: e.target.value } : i
                      ),
                    })
                  }
                />
              </div>
              <div className="form-field">
                <label className="form-label">Short Card Description</label>
                <textarea
                  rows={2}
                  className="form-textarea"
                  value={activeIndustry.shortDesc}
                  onChange={(e) =>
                    setCms({
                      ...cms,
                      industries: cms.industries.map((i) =>
                        i.slug === activeIndustry.slug ? { ...i, shortDesc: e.target.value } : i
                      ),
                    })
                  }
                />
              </div>
              <div className="form-field">
                <label className="form-label">Detailed Page Description</label>
                <textarea
                  rows={2}
                  className="form-textarea"
                  value={activeIndustry.detailedDesc}
                  onChange={(e) =>
                    setCms({
                      ...cms,
                      industries: cms.industries.map((i) =>
                        i.slug === activeIndustry.slug ? { ...i, detailedDesc: e.target.value } : i
                      ),
                    })
                  }
                />
              </div>
            </div>

            <div style={{ marginTop: "24px" }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => saveCmsSection("industry", activeIndustry, activeIndustry.title)}
              >
                <Save size={16} />
                <span>Save Industry Changes</span>
              </button>
            </div>
          </div>
        )}

        {/* TAB 6: ABOUT, LEADERSHIP & WHY */}
        {activeTab === "pages" && cms && (
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <div className="card" style={{ padding: "28px" }}>
              <h2 className="h3-sub" style={{ marginBottom: "18px" }}>
                About Us Content
              </h2>
              <div className="grid-2" style={{ gap: "18px" }}>
                <div className="form-field">
                  <label className="form-label">Page Title</label>
                  <input
                    type="text"
                    className="form-input"
                    value={cms.about.pageTitle}
                    onChange={(e) => setCms({ ...cms, about: { ...cms.about, pageTitle: e.target.value } })}
                  />
                </div>
                <div className="form-field">
                  <label className="form-label">Subtitle</label>
                  <input
                    type="text"
                    className="form-input"
                    value={cms.about.subtitle}
                    onChange={(e) => setCms({ ...cms, about: { ...cms.about, subtitle: e.target.value } })}
                  />
                </div>
                <div className="form-field">
                  <label className="form-label">Our Mission</label>
                  <textarea
                    rows={2}
                    className="form-textarea"
                    value={cms.about.mission}
                    onChange={(e) => setCms({ ...cms, about: { ...cms.about, mission: e.target.value } })}
                  />
                </div>
                <div className="form-field">
                  <label className="form-label">Our Objective</label>
                  <textarea
                    rows={2}
                    className="form-textarea"
                    value={cms.about.objective}
                    onChange={(e) => setCms({ ...cms, about: { ...cms.about, objective: e.target.value } })}
                  />
                </div>
              </div>
              <div style={{ marginTop: "18px" }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => saveCmsSection("about", cms.about, "About Us page")}
                >
                  <Save size={16} />
                  <span>Save About Us</span>
                </button>
              </div>
            </div>

            <div className="card" style={{ padding: "28px" }}>
              <h2 className="h3-sub" style={{ marginBottom: "18px" }}>
                Leadership Information
              </h2>
              <div className="grid-2" style={{ gap: "18px" }}>
                <div className="form-field">
                  <label className="form-label">Leader Name</label>
                  <input
                    type="text"
                    className="form-input"
                    value={cms.leadership.name}
                    onChange={(e) => setCms({ ...cms, leadership: { ...cms.leadership, name: e.target.value } })}
                  />
                </div>
                <div className="form-field">
                  <label className="form-label">Designation</label>
                  <input
                    type="text"
                    className="form-input"
                    value={cms.leadership.designation}
                    onChange={(e) =>
                      setCms({ ...cms, leadership: { ...cms.leadership, designation: e.target.value } })
                    }
                  />
                </div>
                <div className="form-field">
                  <label className="form-label">Experience Highlight</label>
                  <input
                    type="text"
                    className="form-input"
                    value={cms.leadership.experienceHighlight}
                    onChange={(e) =>
                      setCms({ ...cms, leadership: { ...cms.leadership, experienceHighlight: e.target.value } })
                    }
                  />
                </div>
                <div className="form-field">
                  <label className="form-label">Page Title</label>
                  <input
                    type="text"
                    className="form-input"
                    value={cms.leadership.pageTitle}
                    onChange={(e) =>
                      setCms({ ...cms, leadership: { ...cms.leadership, pageTitle: e.target.value } })
                    }
                  />
                </div>
              </div>
              <div style={{ marginTop: "18px" }}>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => saveCmsSection("leadership", cms.leadership, "Leadership profile")}
                >
                  <Save size={16} />
                  <span>Save Leadership</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 7: LEGAL & SEO */}
        {activeTab === "legal_seo" && cms && (
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            {activeSeo && (
              <div className="card" style={{ padding: "28px" }}>
                <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "16px", marginBottom: "18px" }}>
                  <h2 className="h3-sub">Page SEO Metadata</h2>
                  <select
                    className="form-select"
                    style={{ maxWidth: "280px" }}
                    value={activeSeo.path}
                    onChange={(e) => setSelectedSeoPath(e.target.value)}
                  >
                    {cms.seo.map((p) => (
                      <option key={p.path} value={p.path}>
                        {p.path}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid-2" style={{ gap: "18px" }}>
                  <div className="form-field">
                    <label className="form-label">SEO Title</label>
                    <input
                      type="text"
                      className="form-input"
                      value={activeSeo.title}
                      onChange={(e) =>
                        setCms({
                          ...cms,
                          seo: cms.seo.map((p) => (p.path === activeSeo.path ? { ...p, title: e.target.value } : p)),
                        })
                      }
                    />
                  </div>
                  <div className="form-field">
                    <label className="form-label">OG Image URL</label>
                    <input
                      type="text"
                      className="form-input"
                      value={activeSeo.ogImage}
                      onChange={(e) =>
                        setCms({
                          ...cms,
                          seo: cms.seo.map((p) => (p.path === activeSeo.path ? { ...p, ogImage: e.target.value } : p)),
                        })
                      }
                    />
                  </div>
                </div>
                <div className="form-field" style={{ marginTop: "14px" }}>
                  <label className="form-label">Meta Description</label>
                  <textarea
                    rows={2}
                    className="form-textarea"
                    value={activeSeo.description}
                    onChange={(e) =>
                      setCms({
                        ...cms,
                        seo: cms.seo.map((p) =>
                          p.path === activeSeo.path ? { ...p, description: e.target.value } : p
                        ),
                      })
                    }
                  />
                </div>
                <div className="form-field" style={{ marginTop: "14px" }}>
                  <label className="form-label">Keywords</label>
                  <input
                    type="text"
                    className="form-input"
                    value={activeSeo.keywords}
                    onChange={(e) =>
                      setCms({
                        ...cms,
                        seo: cms.seo.map((p) => (p.path === activeSeo.path ? { ...p, keywords: e.target.value } : p)),
                      })
                    }
                  />
                </div>
                <div style={{ marginTop: "18px" }}>
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => saveCmsSection("seo", activeSeo, `SEO metadata (${activeSeo.path})`)}
                  >
                    <Save size={16} />
                    <span>Save SEO Metadata</span>
                  </button>
                </div>
              </div>
            )}

            <div className="grid-2">
              <div className="card" style={{ padding: "28px" }}>
                <h3 className="h4-card" style={{ marginBottom: "14px", display: "flex", alignItems: "center", gap: "8px" }}>
                  <FileText size={18} color="#008B98" />
                  <span>Privacy Policy</span>
                </h3>
                <div className="form-field" style={{ marginBottom: "14px" }}>
                  <label className="form-label">Last Updated</label>
                  <input
                    type="text"
                    className="form-input"
                    value={cms.privacy.lastUpdated}
                    onChange={(e) => setCms({ ...cms, privacy: { ...cms.privacy, lastUpdated: e.target.value } })}
                  />
                </div>
                <div className="form-field" style={{ marginBottom: "18px" }}>
                  <label className="form-label">Intro Statement</label>
                  <textarea
                    rows={3}
                    className="form-textarea"
                    value={cms.privacy.intro}
                    onChange={(e) => setCms({ ...cms, privacy: { ...cms.privacy, intro: e.target.value } })}
                  />
                </div>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => saveCmsSection("privacy", cms.privacy, "Privacy Policy")}
                >
                  <Save size={16} />
                  <span>Save Privacy Policy</span>
                </button>
              </div>

              <div className="card" style={{ padding: "28px" }}>
                <h3 className="h4-card" style={{ marginBottom: "14px", display: "flex", alignItems: "center", gap: "8px" }}>
                  <FileText size={18} color="#008B98" />
                  <span>Terms &amp; Conditions</span>
                </h3>
                <div className="form-field" style={{ marginBottom: "14px" }}>
                  <label className="form-label">Last Updated</label>
                  <input
                    type="text"
                    className="form-input"
                    value={cms.terms.lastUpdated}
                    onChange={(e) => setCms({ ...cms, terms: { ...cms.terms, lastUpdated: e.target.value } })}
                  />
                </div>
                <div className="form-field" style={{ marginBottom: "18px" }}>
                  <label className="form-label">Intro Statement</label>
                  <textarea
                    rows={3}
                    className="form-textarea"
                    value={cms.terms.intro}
                    onChange={(e) => setCms({ ...cms, terms: { ...cms.terms, intro: e.target.value } })}
                  />
                </div>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => saveCmsSection("terms", cms.terms, "Terms & Conditions")}
                >
                  <Save size={16} />
                  <span>Save Terms &amp; Conditions</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
