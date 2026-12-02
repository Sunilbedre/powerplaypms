# POWERPLAY Property and Facility Solutions

Corporate website, service landing pages, enquiry management system, and editable CMS built for **POWERPLAY Property and Facility Solutions** (Bengaluru, India).

**Tagline:** *In Charge. Enhancing Value.*

## Features
- **18 Public Pages + Dynamic Service Landing Pages**:
  - Home, About Us, Leadership, Industries We Serve, Why POWERPLAY, Contact Us, Privacy Policy, Terms & Conditions
  - Division 01 (Integrated Facility Solutions): Integrated Facility Management (with interactive ecosystem diagram), Engineering, MEP & Utilities, Facility & Soft Services, Safety, Security & Compliance, Civil, Space & Grounds Management
  - Division 02 (Painting, Coatings & Décor): Painting, Coatings & Décor, Interior & Exterior Painting, Protective & Specialty Coatings, Surface Preparation & Waterproofing, Decorative Finishes
- **Enquiry Management & Admin CMS (`/admin`)**:
  - Server-side validation, honeypot spam protection, per-IP rate limiting, unique reference generation (`PP-YYYYMMDD-XXXX`), source-page tracking, and optional Nodemailer SMTP notifications
  - SQLite persistence (`sql.js`) stored locally in `data/powerplay.sqlite` (auto-initialized on first request)
  - Status tracking, internal notes, CSV export, media upload, and full CMS editing for homepage, services, industries, leadership, contact details, legal pages, and SEO metadata
- **Technical SEO & Accessibility**:
  - Dynamic `/sitemap.xml` and `/robots.txt`
  - Canonical URLs, Open Graph (`1200×630`), Twitter/X cards, favicons, and JSON-LD structured data (`Organization`, `LocalBusiness`, `Service`, `BreadcrumbList`)
  - Responsive layouts, `Manrope` & `Inter` typography, and `prefers-reduced-motion` support

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env.local` and set your admin password, session secret, and SMTP credentials:
   ```bash
   cp .env.example .env.local
   ```

3. **Run development or production server:**
   ```bash
   npm run build
   npm run start
   ```
   Open [http://localhost:3000](http://localhost:3000) for the website and [http://localhost:3000/admin](http://localhost:3000/admin) for the CMS & Enquiry Management portal.
