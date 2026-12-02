"use client";

import React from "react";
import type { SiteSettings } from "@/lib/types";
import { BackToTop } from "./BackToTop";
import { FloatingActions } from "./FloatingActions";

interface Props {
  settings: SiteSettings;
}

/** Client-only global UI (mobile bar, back-to-top) — must sit inside EnquiryModalProvider. */
export function SiteChrome({ settings }: Props) {
  return (
    <>
      <FloatingActions settings={settings} />
      <BackToTop />
    </>
  );
}