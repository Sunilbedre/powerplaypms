"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { X } from "lucide-react";
import { EnquiryForm } from "./EnquiryForm";
import styles from "./EnquiryModal.module.css";

type EnquiryOpenOptions = {
  defaultService?: string;
};

type EnquiryModalContextValue = {
  openEnquiry: (options?: EnquiryOpenOptions) => void;
  closeEnquiry: () => void;
};

const EnquiryModalContext = createContext<EnquiryModalContextValue | null>(null);

export function useEnquiryModal(): EnquiryModalContextValue {
  const ctx = useContext(EnquiryModalContext);
  if (!ctx) {
    throw new Error("useEnquiryModal must be used within EnquiryModalProvider");
  }
  return ctx;
}

export function EnquiryModalProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const [defaultService, setDefaultService] = useState("");

  const closeEnquiry = useCallback(() => {
    setOpen(false);
    document.body.style.overflow = "";
  }, []);

  const openEnquiry = useCallback((options?: EnquiryOpenOptions) => {
    setDefaultService(options?.defaultService ?? "");
    setOpen(true);
    document.body.style.overflow = "hidden";
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeEnquiry();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, closeEnquiry]);

  return (
    <EnquiryModalContext.Provider value={{ openEnquiry, closeEnquiry }}>
      {children}
      {open && (
        <div
          className={styles.overlay}
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeEnquiry();
          }}
        >
          <div
            className={styles.dialog}
            role="dialog"
            aria-modal="true"
            aria-labelledby="enquiry-modal-title"
          >
            <div className={styles.dialogInner}>
              <div className={styles.dialogHeader}>
                <h2 id="enquiry-modal-title" className={styles.dialogTitle}>
                  Request a Consultation
                </h2>
                <button
                  type="button"
                  className={styles.closeBtn}
                  aria-label="Close enquiry form"
                  onClick={closeEnquiry}
                >
                  <X size={22} aria-hidden="true" />
                </button>
              </div>
              <div className={styles.dialogBody}>
                <EnquiryForm
                  defaultService={defaultService}
                  heading="Tell Us About Your Requirements"
                  compact
                  inModal
                  formId="enquiry-form-modal"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </EnquiryModalContext.Provider>
  );
}
