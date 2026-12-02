import type {
  AboutPageContent,
  HomepageContent,
  IndustryRecord,
  LeadershipContent,
  LegalPageContent,
  PageSeoRecord,
  ServiceRecord,
  SiteSettings,
  WhyPowerplayContent,
} from "./types";

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  companyName: "POWERPLAY Property and Facility Solutions",
  tagline: "In Charge. Enhancing Value.",
  domain: "https://www.powerplaypfs.in",
  phone: "+91 88616 23388",
  email: "prasanna.erappa@powerplaypfs.in",
  contactPerson: "AB Prasanna Erappa",
  contactDesignation: "Managing Partner",
  addressLine1: "No. 10/3, 1002-T10, Mallasandra,",
  addressLine2: "Off Kanakapura Road,",
  addressLine3: "Talaghattapura Post, Bengaluru – 560109",
  city: "Bengaluru, India",
  logoUrl: "/images/brand/powerplay-logo.png",
  partnerPhotoUrl: "",
  whatsappEnabled: false,
  whatsappNumber: "918861623388",
  mapsEmbedEnabled: false,
  mapsEmbedUrl: "",
  heroDesktopImage: "/images/hero-desktop.webp",
  heroMobileImage: "/images/hero-mobile.webp",
  aboutImage: "/images/about-company.webp",
  ogImage: "/images/og-powerplay.jpg",
  socialFacebook: "",
  socialLinkedin: "",
  socialInstagram: "",
};

export const DEFAULT_HOMEPAGE_CONTENT: HomepageContent = {
  heroEyebrow: "INTEGRATED PROPERTY & FACILITY SOLUTIONS",
  heroHeadingPrefix: "Managing Properties.\nProtecting Assets.",
  heroHeadingHighlight: "Enhancing Value.",
  heroDescription:
    "Comprehensive facility management, engineering, property maintenance, painting and protective coating solutions designed to keep your spaces operational, protected and professionally maintained.",
  heroPrimaryCta: "Explore Our Services",
  heroSecondaryCta: "Request a Consultation",
  heroSupportingLine: "Corporate • Commercial • Residential • Healthcare • Industrial",
  commitments: [
    {
      title: "Operational Reliability",
      description: "Keeping critical building systems and daily services running efficiently.",
      icon: "Settings2",
    },
    {
      title: "Asset Protection",
      description: "Preserving property condition through planned maintenance and surface protection.",
      icon: "ShieldCheck",
    },
    {
      title: "Safety & Compliance",
      description: "Supporting responsible operations and safety-focused work practices.",
      icon: "HardHat",
    },
    {
      title: "Property Enhancement",
      description: "Improving the appearance, functionality and long-term value of spaces.",
      icon: "Sparkles",
    },
  ],
  aboutEyebrow: "WHO WE ARE",
  aboutHeading: "One Accountable Partner.\nComplete Property Solutions.",
  aboutParagraphs: [
    "POWERPLAY Property and Facility Solutions is an emerging integrated property and facility solutions company based in Bengaluru.",
    "We bring together technical services, soft services, painting, protective coatings and décor solutions under one accountable management team.",
    "Our approach combines preventive maintenance, coordinated service delivery, professional workmanship and responsible operations to help organisations maintain, protect and improve the buildings they depend on.",
    "By bringing multiple property services together, we help simplify vendor coordination and support safer, cleaner and better-managed environments.",
  ],
  aboutExperienceNumber: "25+ Years",
  aboutExperienceLabel: "Professional Experience of Our Managing Partner",
  aboutCta: "Discover POWERPLAY",
  divisionsEyebrow: "OUR EXPERTISE",
  divisionsHeading: "Two Specialised Divisions.\nOne Unified Commitment.",
  divisionsDescription:
    "From everyday facility operations to long-term asset protection, our two specialised divisions address the diverse needs of modern properties.",
  divisions: [
    {
      id: "ifm",
      number: "Division 01",
      title: "POWERPLAY Integrated Facility Solutions",
      description:
        "Comprehensive technical and soft services designed to support efficient, safe and reliable building operations.",
      services: [
        "Engineering & MEP",
        "Property Maintenance",
        "Housekeeping & Soft Services",
        "Safety & Security",
        "Utility Management",
        "Civil & Infrastructure Support",
      ],
      ctaLabel: "Explore Facility Solutions",
      href: "/services/integrated-facility-management",
      imageUrl: "/images/engineering-mep.webp",
    },
    {
      id: "painting",
      number: "Division 02",
      title: "POWERPLAY Painting, Coatings & Décor",
      description:
        "Professional painting, surface protection and decorative solutions that improve property appearance, durability and functionality.",
      services: [
        "Interior & Exterior Painting",
        "Protective & Specialty Coatings",
        "Surface Preparation",
        "Waterproofing Support",
        "Decorative Finishes",
        "Maintenance Painting",
      ],
      ctaLabel: "Explore Painting & Coatings",
      href: "/services/painting-coatings-decor",
      imageUrl: "/images/painting-decor.webp",
    },
  ],
  servicesEyebrow: "COMPREHENSIVE CAPABILITIES",
  servicesHeading: "Everything Your Property Needs.\nUnder One Roof.",
  servicesDescription:
    "Coordinated property and facility services designed around operational requirements, occupant comfort and long-term asset preservation.",
  industriesEyebrow: "SECTOR-SPECIFIC SOLUTIONS",
  industriesHeading: "Different Environments.\nOne Standard of Commitment.",
  industriesDescription:
    "Our service capabilities are designed to address the operational and maintenance requirements of diverse property environments.",
  whyEyebrow: "THE POWERPLAY ADVANTAGE",
  whyHeading: "Taking Ownership.\nDelivering Lasting Value.",
  whyDescription:
    "We believe effective property management begins with accountability. Our approach brings together experienced leadership, coordinated teams and quality-focused service delivery.",
  whyFeatures: [
    {
      title: "Experienced Leadership",
      description: "Practical leadership backed by multidisciplinary professional experience.",
      icon: "Award",
    },
    {
      title: "Integrated Service Delivery",
      description: "Technical, soft and property enhancement services coordinated under one management approach.",
      icon: "Layers",
    },
    {
      title: "Preventive Maintenance Focus",
      description: "Planned maintenance practices designed to support operational reliability.",
      icon: "CalendarCheck",
    },
    {
      title: "Quality Workmanship",
      description: "Professional execution with attention to detail and surface durability.",
      icon: "CheckCircle2",
    },
    {
      title: "Safety-Oriented Operations",
      description: "Responsible work practices and awareness of operational risks.",
      icon: "ShieldAlert",
    },
    {
      title: "Long-Term Asset Preservation",
      description: "A property-focused approach that considers both present requirements and future value.",
      icon: "TrendingUp",
    },
  ],
  whyCta: "Discover Our Approach",
  methodologyEyebrow: "HOW WE WORK",
  methodologyHeading: "A Structured Approach to Better Property Management.",
  methodologyNote:
    "Proposed operating methodology structured for consistent service planning, execution and continuous review.",
  methodologySteps: [
    {
      step: "01",
      title: "Assess",
      description: "Understand the property, its infrastructure and operational requirements.",
    },
    {
      step: "02",
      title: "Plan",
      description: "Define service priorities, maintenance schedules and resource requirements.",
    },
    {
      step: "03",
      title: "Mobilise",
      description: "Coordinate the required teams, equipment and service resources.",
    },
    {
      step: "04",
      title: "Execute",
      description: "Carry out agreed services with attention to quality and safety.",
    },
    {
      step: "05",
      title: "Monitor",
      description: "Review service performance and identify improvement opportunities.",
    },
    {
      step: "06",
      title: "Improve",
      description: "Refine processes to support consistent service quality and long-term value.",
    },
  ],
  leadershipEyebrow: "EXPERIENCED LEADERSHIP",
  leadershipHeading: "Experience That Drives Excellence.",
  leadershipCopy:
    "AB Prasanna Erappa brings multidisciplinary experience across operations, administration, facilities and support services. His practical understanding of property operations, team management and service coordination guides POWERPLAY’s commitment to responsible, reliable and quality-focused service delivery.",
  leadershipCta: "Meet Our Leadership",
  ctaHeading: "Let’s Build Better-Managed,\nBetter-Protected Properties.",
  ctaDescription:
    "Whether you require integrated facility management, technical maintenance or professional painting and coating solutions, POWERPLAY is ready to understand your property requirements.",
  ctaPrimary: "Request a Consultation",
  ctaSecondary: "Call +91 88616 23388",
};

export const DEFAULT_ABOUT_CONTENT: AboutPageContent = {
  pageTitle: "Managing Properties. Enhancing Possibilities.",
  subtitle: "Integrated expertise. Responsible operations. Long-term property value.",
  bannerImage: "/images/banner-architecture.webp",
  overviewParagraphs: [
    "POWERPLAY Property and Facility Solutions is an emerging integrated property and facility solutions company based in Bengaluru.",
    "We provide a coordinated approach to technical operations, property maintenance, soft services, painting, protective coatings and décor solutions.",
    "Our purpose is to help organisations manage their properties with greater clarity, accountability and operational efficiency.",
    "By bringing diverse property services together under one management team, we help reduce the complexity of coordinating multiple vendors while supporting consistent service standards.",
    "We understand that every property has unique operational requirements. Our approach focuses on understanding those needs and delivering appropriate, quality-focused solutions.",
  ],
  objective:
    "To deliver safe, hygienic, well-maintained and visually enhanced environments through preventive maintenance, responsive operations and professional property enhancement solutions.",
  mission:
    "To create lasting value through reliable facility management, quality workmanship and coordinated service delivery.",
  policy:
    "To build long-term partnerships through cost-effective, timely and responsive services, responsible work practices and high employment standards.",
  strategy:
    "To continuously improve building performance, preserve assets and enhance spaces through coordinated teams, careful planning and quality evaluation.",
  coreValues: [
    "Accountability",
    "Professionalism",
    "Quality Workmanship",
    "Safety Awareness",
    "Operational Reliability",
    "Client Commitment",
  ],
};

export const DEFAULT_LEADERSHIP_CONTENT: LeadershipContent = {
  pageTitle: "Driven by Experience. Guided by Responsibility.",
  subtitle: "Hands-on operational leadership guiding integrated property and facility services.",
  bannerImage: "/images/banner-architecture.webp",
  name: "AB Prasanna Erappa",
  designation: "Managing Partner",
  experienceHighlight: "25+ Years of Professional Experience",
  bioParagraphs: [
    "AB Prasanna Erappa has built his career across operations, administration, facilities and support services.",
    "He leads POWERPLAY with a practical, hands-on understanding of the operational requirements involved in maintaining safe, efficient and professionally managed properties.",
    "His multidisciplinary academic background, leadership training and professional experience contribute to a structured approach to team management, resource planning, vendor coordination and quality-focused service delivery.",
  ],
  academicQualifications: [
    "B.Sc. (PCM)",
    "M.A. (English Literature)",
    "MBA / PGD (IRPM)",
    "LL.B.",
  ],
  leadershipTraining: [
    "Customised Executive Leadership Development Programme, IIM Bangalore",
    "Six Sigma and Internal ISO Auditor Training",
    "Certified Fire Fighter",
    "First Aid Training",
  ],
  serviceCommunityExperience: [
    "Former NCC Company Under Officer and C Certificate holder",
    "Life Member, KSCA Cricket Umpires Association",
    "University-level sporting experience",
    "Resident Welfare Committee experience",
  ],
  previousProfessionalExposure: [
    "Windsor Manor",
    "MacMillan",
    "Acer India",
    "WorldSpace",
    "Bharti AXA",
    "Global Tech Park",
  ],
  previousExposureDisclaimer:
    "Note: These organisations represent the Managing Partner’s previous professional exposure during his individual career. They are not POWERPLAY clients or project engagements.",
  clientBenefits: [
    "Structured operational planning",
    "Statutory and labour compliance awareness",
    "Risk management",
    "Emergency preparedness",
    "Team discipline",
    "Resource optimisation",
    "Vendor management",
    "Quality-focused service delivery",
  ],
  credentialsDisclaimer:
    "The academic qualifications, leadership programmes and training credentials listed on this page are individual leadership credentials of the Managing Partner and must not be construed as corporate certifications of POWERPLAY Property and Facility Solutions.",
};

export const DEFAULT_WHY_POWERPLAY: WhyPowerplayContent = {
  pageTitle: "Taking Ownership. Delivering Lasting Value.",
  description:
    "A coordinated, accountable approach to maintaining, protecting and enhancing the properties you depend on.",
  bannerImage: "/images/banner-architecture.webp",
  differentiators: [
    {
      title: "Experienced leadership",
      description: "Practical operational guidance rooted in 25+ years of individual leadership experience across facilities and administration.",
    },
    {
      title: "Integrated technical and soft services",
      description: "Engineering, housekeeping, safety and civil support coordinated within one management framework.",
    },
    {
      title: "Dedicated painting and coatings division",
      description: "Specialised surface preparation, waterproofing support, decorative finishes and protective coatings.",
    },
    {
      title: "Preventive maintenance focus",
      description: "Planned inspections and upkeep to minimise reactive disruptions and extend system longevity.",
    },
    {
      title: "Safety-oriented operations",
      description: "Responsible site work practices, PPE compliance and proactive operational risk awareness.",
    },
    {
      title: "Quality workmanship",
      description: "Attention to detail, surface durability and structured quality reviews across every task.",
    },
    {
      title: "Coordinated vendor management",
      description: "Single-point accountability that simplifies multi-service scheduling and oversight.",
    },
    {
      title: "Cost-conscious service delivery",
      description: "Disciplined resource allocation focused on operational efficiency without compromising standards.",
    },
    {
      title: "Client-focused approach",
      description: "Tailored service scopes structured around each property’s specific operational needs.",
    },
    {
      title: "Long-term asset preservation",
      description: "Balancing daily usability with protective measures that safeguard long-term building value.",
    },
  ],
  commitmentHeading: "Our Commitment to Every Property",
  commitmentCopy:
    "Every property has its own demands. We approach each one with the same discipline: understand the building, plan the work, coordinate accountable teams and review quality so that responsibility is not lost between vendors.",
  closingStatement:
    "We take responsibility for the spaces you depend on, so you can focus on the business that matters.",
};

export const DEFAULT_SERVICES: ServiceRecord[] = [
  {
    slug: "integrated-facility-management",
    division: "ifm",
    title: "Integrated Facility Management",
    shortDesc:
      "Single-point accountability across engineering, housekeeping, utilities, safety and infrastructure operations.",
    heroHeading: "Complete Facility Management.\nSeamless Operations.",
    heroDesc:
      "Integrated technical, operational and soft services designed to support the daily performance, safety and upkeep of your property.",
    imageUrl: "/images/engineering-mep.webp",
    bannerUrl: "/images/banner-ifm.webp",
    sortOrder: 1,
    isFeaturedHome: false,
    content: {
      introParagraphs: [
        "Effective facility management requires coordination across engineering, maintenance, housekeeping, utilities, safety and infrastructure.",
        "POWERPLAY Integrated Facility Solutions brings these capabilities together through a single point of accountability, helping property teams simplify service coordination and focus on their core responsibilities.",
      ],
      sections: [
        {
          heading: "Service Capabilities",
          description:
            "A comprehensive suite of technical and operational capabilities structured for modern properties:",
          items: [
            "Property Management",
            "Engineering & MEP",
            "Housekeeping & Soft Services",
            "Building Automation",
            "Utilities Management",
            "Safety & Security",
            "Regulatory Compliance Support",
            "Civil & Infrastructure Maintenance",
            "Landscaping & Grounds",
            "Procurement & Contract Management",
          ],
        },
      ],
      benefits: [
        {
          title: "One Accountable Partner",
          description: "Coordinated technical and soft services under one management approach.",
        },
        {
          title: "Reduced Vendor Complexity",
          description: "Simplified service planning, scheduling and coordination.",
        },
        {
          title: "Consistent Standards",
          description: "Shared service expectations and quality-focused evaluation.",
        },
      ],
      closingHeading: "Simplify Facility Operations with One Accountable Team.",
      closingCtaLabel: "Request a Facility Consultation",
    },
    seoTitle: "Integrated Facility Management Services in Bengaluru | POWERPLAY",
    seoDescription:
      "Comprehensive integrated facility management in Bengaluru covering Engineering & MEP, Soft Services, Safety & Security, and Civil & Grounds Maintenance.",
  },
  {
    slug: "engineering-mep-utilities",
    division: "ifm",
    title: "Engineering, MEP & Utilities",
    shortDesc:
      "Planned maintenance and operational support for mechanical, electrical, plumbing and critical building infrastructure.",
    heroHeading: "Keeping Critical Infrastructure Operational.",
    heroDesc:
      "Professional engineering and utility maintenance support designed to help buildings function efficiently and reliably.",
    imageUrl: "/images/engineering-mep.webp",
    bannerUrl: "/images/banner-ifm.webp",
    sortOrder: 2,
    isFeaturedHome: true,
    content: {
      sections: [
        {
          heading: "Property & MEP Maintenance",
          description:
            "Mechanical, electrical, plumbing and general property maintenance support for commercial, residential and industrial environments.",
          items: [
            "Preventive electrical & switchgear maintenance",
            "HVAC and mechanical system upkeep",
            "Plumbing networks, pumps and hydro-pneumatic systems",
            "DG set and backup power operational coordination",
          ],
        },
        {
          heading: "Building Automation & AV",
          description:
            "Maintenance support for building management systems, access control, biometric systems and audio-video infrastructure.",
          items: [
            "Building Management System (BMS) monitoring support",
            "Access control & biometric terminal maintenance",
            "Meeting room & boardroom audio-video infrastructure support",
          ],
        },
        {
          heading: "Water & Waste Management",
          description:
            "Maintenance of sewage treatment plants and water treatment plants, tank water supply, water tank cleaning and grease trap cleaning.",
          items: [
            "STP & WTP operational upkeep",
            "Tank water supply management",
            "Scheduled overhead and underground water tank cleaning",
            "Grease trap cleaning and drainage maintenance",
          ],
        },
        {
          heading: "Audits & Optimisation",
          description:
            "Energy optimisation, water quality audits and waterproofing support based on property requirements.",
        },
        {
          heading: "Contract Management",
          description:
            "Annual maintenance contracts and coordinated engineering maintenance services.",
        },
      ],
      closingHeading: "Keep Your Building Systems Performing.",
      closingCtaLabel: "Request an Engineering Consultation",
    },
    seoTitle: "Engineering, MEP & Utility Maintenance Services Bengaluru | POWERPLAY",
    seoDescription:
      "MEP maintenance, BMS support, STP/WTP upkeep, water tank cleaning, energy optimisation and AMC management in Bengaluru by POWERPLAY.",
  },
  {
    slug: "facility-soft-services",
    division: "ifm",
    title: "Facility & Soft Services",
    shortDesc:
      "Professional housekeeping, specialised cleaning, pantry operations and environmental hygiene services.",
    heroHeading: "Cleaner Spaces. Better Experiences.",
    heroDesc:
      "Professional soft services focused on environmental hygiene, occupant comfort and consistent property presentation.",
    imageUrl: "/images/housekeeping.webp",
    bannerUrl: "/images/banner-ifm.webp",
    sortOrder: 3,
    isFeaturedHome: true,
    content: {
      introParagraphs: [
        "A well-maintained environment contributes to occupant comfort, workplace presentation and everyday operational efficiency.",
        "Our soft service capabilities are designed to support the cleanliness, usability and presentation of the properties we serve.",
      ],
      sections: [
        {
          heading: "Hygiene & Housekeeping",
          items: [
            "Professional housekeeping",
            "Specialised cleaning",
            "Carpet shampooing",
            "Pest control",
          ],
        },
        {
          heading: "Workplace Services",
          items: ["Pantry operations", "Waste management"],
        },
        {
          heading: "Exterior Maintenance",
          items: ["Façade cleaning", "Exterior maintenance"],
        },
        {
          heading: "Procurement Support",
          items: [
            "Housekeeping consumables procurement",
            "Stationery procurement",
          ],
        },
      ],
      closingHeading: "Maintain Clean, Welcoming & Hygienic Spaces.",
      closingCtaLabel: "Discuss Your Facility Requirements",
    },
    seoTitle: "Corporate Housekeeping & Soft Services in Bengaluru | POWERPLAY",
    seoDescription:
      "Professional housekeeping, specialised cleaning, pest control, façade cleaning, pantry operations and consumables procurement in Bengaluru.",
  },
  {
    slug: "safety-security-compliance",
    division: "ifm",
    title: "Safety, Security & Compliance",
    shortDesc:
      "Security management, fire and life safety maintenance, workplace safety and regulatory compliance support.",
    heroHeading: "Protecting People, Properties and Operations.",
    heroDesc:
      "Safety-oriented property services that support responsible operations, risk awareness and preventive practices.",
    imageUrl: "/images/safety-security.webp",
    bannerUrl: "/images/banner-ifm.webp",
    sortOrder: 4,
    isFeaturedHome: true,
    content: {
      sections: [
        {
          heading: "Security Management",
          description:
            "Physical, passive and civil security services, together with CCTV and electronic security system maintenance.",
        },
        {
          heading: "Fire & Life Safety",
          description:
            "Maintenance support for fire alarms, public alarm systems, sprinklers and hydrants.",
        },
        {
          heading: "Employee Health & Safety",
          description:
            "Workplace safety programmes, risk awareness and preventive work practices.",
        },
        {
          heading: "Regulatory Compliance Support",
          description:
            "Assistance with statutory approvals, authority liaison and applicable regulatory requirements.",
        },
        {
          heading: "Our Approach",
          description:
            "We support a proactive and responsible approach to operational risk through preventive practices, awareness and careful preparation.",
        },
      ],
      complianceNote:
        "POWERPLAY supports operational preparedness, equipment upkeep and documentation liaison in alignment with property requirements. Final statutory approvals remain subject to applicable government and regulatory authorities.",
      closingHeading: "Strengthen Site Safety & Operational Preparedness.",
      closingCtaLabel: "Request a Safety & Security Consultation",
    },
    seoTitle: "Safety, Security & Fire Life Safety Maintenance Bengaluru | POWERPLAY",
    seoDescription:
      "Security coordination, fire alarm and hydrant system maintenance, workplace safety awareness and regulatory liaison support in Bengaluru.",
  },
  {
    slug: "civil-space-grounds-management",
    division: "ifm",
    title: "Civil, Space & Grounds Management",
    shortDesc:
      "Infrastructure maintenance, civil repairs, interior works, landscaping and property improvement support.",
    heroHeading: "Maintaining Every Detail of Your Property.",
    heroDesc:
      "Coordinated infrastructure, interior, landscape and property maintenance support for functional and well-presented environments.",
    imageUrl: "/images/civil-grounds.webp",
    bannerUrl: "/images/banner-ifm.webp",
    sortOrder: 5,
    isFeaturedHome: true,
    content: {
      sections: [
        {
          heading: "Civil, Interiors & Space",
          items: [
            "Infrastructure management assistance",
            "Interior works",
            "Space planning",
            "Civil repairs",
            "Furniture refurbishment",
            "Renovation support",
            "Demolition and debris clearance assistance",
          ],
        },
        {
          heading: "Grounds & Amenities",
          items: ["Landscaping", "Swimming pool maintenance"],
        },
        {
          heading: "Parking Management",
          items: ["Parking area painting", "Parking management"],
        },
      ],
      closingHeading: "Preserve & Improve Your Property Infrastructure.",
      closingCtaLabel: "Plan Your Property Improvements",
    },
    seoTitle: "Civil Maintenance, Landscaping & Space Management Bengaluru | POWERPLAY",
    seoDescription:
      "Civil repairs, interior works, space planning, landscaping, swimming pool maintenance and parking management in Bengaluru by POWERPLAY.",
  },
  {
    slug: "painting-coatings-decor",
    division: "painting",
    title: "Painting, Coatings & Décor",
    shortDesc:
      "Professional painting, surface protection and decorative solutions improving durability, condition and aesthetics.",
    heroHeading: "Beyond Maintenance.\nTransforming Spaces.",
    heroDesc:
      "Professional painting, protective coatings and decorative finishes designed to improve the appearance, condition and durability of your property.",
    imageUrl: "/images/painting-decor.webp",
    bannerUrl: "/images/banner-painting.webp",
    sortOrder: 6,
    isFeaturedHome: false,
    content: {
      introParagraphs: [
        "POWERPLAY Painting, Coatings & Décor brings together surface preparation, painting, protective treatments and decorative solutions.",
        "Our approach focuses on quality workmanship, appropriate surface treatments and visual enhancement to support the long-term condition of buildings.",
      ],
      sections: [
        {
          heading: "Painting Services",
          items: [
            "Interior painting",
            "Exterior painting",
            "Commercial painting",
            "Residential painting",
            "Industrial premises painting",
            "Maintenance painting",
          ],
        },
        {
          heading: "Protective & Specialty Coatings",
          description:
            "Suitable protective coating applications for metal, concrete and building surfaces.",
        },
        {
          heading: "Surface Preparation",
          description:
            "Surface cleaning, scraping, crack filling, putty application and priming.",
        },
        {
          heading: "Waterproofing Support",
          description:
            "Solutions designed to help protect building surfaces against moisture-related deterioration.",
        },
        {
          heading: "Decorative Finishes",
          items: [
            "Decorative wall finishes",
            "Texture painting",
            "Feature walls",
          ],
        },
        {
          heading: "Service Model",
          description:
            "Supply and application services based on the agreed project scope and surface requirements.",
        },
      ],
      processSteps: [
        { step: "01", title: "Assessment", description: "Inspect substrate condition, exposure and moisture factors." },
        { step: "02", title: "Surface Preparation", description: "Cleaning, scraping, crack filling, putty and priming." },
        { step: "03", title: "Product Selection", description: "Specify suitable primer, paint or protective coating systems." },
        { step: "04", title: "Application", description: "Controlled execution by trained applicators following safety norms." },
        { step: "05", title: "Quality Inspection", description: "Check finish uniformity, film coverage and surface integrity." },
        { step: "06", title: "Maintenance", description: "Periodic touch-ups and planned re-coating schedules." },
      ],
      processNote: "Proposed surface treatment methodology subject to property assessment and scope approval.",
      closingHeading: "Protect Today. Preserve Tomorrow.",
      closingCtaLabel: "Request a Painting & Coatings Consultation",
    },
    seoTitle: "Commercial Painting, Protective Coatings & Décor Bengaluru | POWERPLAY",
    seoDescription:
      "Commercial, industrial and residential painting, protective coatings, surface preparation, waterproofing support and decorative finishes in Bengaluru.",
  },
  {
    slug: "interior-exterior-painting",
    division: "painting",
    title: "Painting & Decorative Finishes",
    shortDesc:
      "Interior, exterior, commercial, residential and industrial painting with professional decorative finishes.",
    heroHeading: "Interior & Exterior Painting Excellence.",
    heroDesc:
      "Supply and application painting services for corporate offices, commercial properties, residential communities and industrial premises.",
    imageUrl: "/images/painting-decor.webp",
    bannerUrl: "/images/banner-painting.webp",
    sortOrder: 7,
    isFeaturedHome: true,
    content: {
      introParagraphs: [
        "Well-executed interior and exterior painting elevates property presentation while shielding walls and facades against daily wear and weathering.",
        "POWERPLAY delivers structured supply-and-application painting projects tailored to occupied workplaces, commercial complexes, apartments and industrial buildings.",
      ],
      sections: [
        {
          heading: "Core Painting Capabilities",
          items: [
            "Interior painting for offices, lobbies, corridors and residences",
            "Exterior weather-resistant facade and elevation painting",
            "Commercial & retail space repainting with minimal disruption",
            "Residential apartment common-area and tower exterior painting",
            "Industrial premises wall, bay and safety-line painting",
            "Planned maintenance painting contracts",
          ],
        },
        {
          heading: "Service Model",
          description:
            "End-to-end supply and application services structured around agreed project scope, surface condition and scheduling requirements.",
        },
      ],
      closingHeading: "Refresh and Protect Your Property Surfaces.",
      closingCtaLabel: "Request a Painting Estimate",
    },
    seoTitle: "Interior & Exterior Commercial Painting Services Bengaluru | POWERPLAY",
    seoDescription:
      "Professional interior, exterior, commercial, residential and industrial painting services in Bengaluru with disciplined surface preparation.",
  },
  {
    slug: "protective-specialty-coatings",
    division: "painting",
    title: "Protective Coatings & Surface Solutions",
    shortDesc:
      "Surface preparation, specialty coatings, waterproofing support and maintenance painting for improved durability.",
    heroHeading: "Protective & Specialty Coatings for Asset Longevity.",
    heroDesc:
      "Targeted protective coating systems for structural metal, concrete floors, utility zones and high-wear building surfaces.",
    imageUrl: "/images/protective-coatings.webp",
    bannerUrl: "/images/banner-painting.webp",
    sortOrder: 8,
    isFeaturedHome: true,
    content: {
      introParagraphs: [
        "Industrial and commercial building structures face constant exposure to moisture, abrasion, chemical vapours and environmental stress.",
        "POWERPLAY provides specialised protective coating applications designed to safeguard structural steel, concrete surfaces and critical utility zones.",
      ],
      sections: [
        {
          heading: "Protective Coating Applications",
          items: [
            "Anti-corrosive primers and topcoats for structural metal and steel",
            "Industrial and warehouse floor coating applications",
            "Protective concrete and masonry sealers",
            "Utility room, plant room and service corridor protective finishes",
          ],
        },
        {
          heading: "Workmanship & Safety",
          description:
            "Executed with appropriate surface preparation, manufacturer-aligned application procedures and personal protective equipment.",
        },
      ],
      closingHeading: "Shield Structural Surfaces Against Premature Wear.",
      closingCtaLabel: "Consult Our Coatings Team",
    },
    seoTitle: "Protective & Industrial Specialty Coatings in Bengaluru | POWERPLAY",
    seoDescription:
      "Anti-corrosive structural metal coatings, concrete protection and industrial specialty coating applications in Bengaluru by POWERPLAY.",
  },
  {
    slug: "surface-preparation-waterproofing",
    division: "painting",
    title: "Surface Preparation & Waterproofing",
    shortDesc:
      "Thorough cleaning, scraping, crack filling, priming and waterproofing support to protect against moisture deterioration.",
    heroHeading: "Built on Sound Surface Preparation & Waterproofing Support.",
    heroDesc:
      "Correcting substrate defects and addressing moisture pathways before finishing to support long-term coating durability.",
    imageUrl: "/images/civil-grounds.webp",
    bannerUrl: "/images/banner-painting.webp",
    sortOrder: 9,
    isFeaturedHome: false,
    content: {
      introParagraphs: [
        "Every durable paint or protective coating system depends on thorough substrate preparation and moisture control.",
        "We execute systematic surface preparation and waterproofing support to prevent premature peeling, dampness and surface deterioration.",
      ],
      sections: [
        {
          heading: "Surface Preparation Steps",
          items: [
            "High-pressure washing and surface cleaning",
            "Loose paint scraping and flaking removal",
            "Crack opening, routing and elastomeric crack filling",
            "Putty application, sanding and appropriate primer coats",
          ],
        },
        {
          heading: "Waterproofing Support",
          items: [
            "Exterior wall damp-proofing and elastomeric coating systems",
            "Terrace, parapet and wet-area waterproofing support",
            "Expansion joint and hairline crack sealing support",
          ],
        },
      ],
      closingHeading: "Address Dampness & Substrate Issues at the Source.",
      closingCtaLabel: "Schedule a Surface Assessment",
    },
    seoTitle: "Surface Preparation & Waterproofing Support Bengaluru | POWERPLAY",
    seoDescription:
      "Professional wall scraping, crack filling, priming and waterproofing support in Bengaluru to protect buildings against moisture deterioration.",
  },
  {
    slug: "decorative-finishes",
    division: "painting",
    title: "Decorative Finishes",
    shortDesc:
      "Bespoke decorative wall finishes, texture painting and feature walls for refined commercial and residential interiors.",
    heroHeading: "Refined Decorative Finishes & Feature Walls.",
    heroDesc:
      "Architectural wall textures and bespoke decorative treatments crafted for reception lobbies, boardrooms and residential interiors.",
    imageUrl: "/images/painting-decor.webp",
    bannerUrl: "/images/banner-painting.webp",
    sortOrder: 10,
    isFeaturedHome: false,
    content: {
      introParagraphs: [
        "Interior finishes shape how occupants and visitors experience a space. Our decorative finishes bring depth, warmth and architectural character to commercial and residential interiors.",
      ],
      sections: [
        {
          heading: "Decorative Solutions",
          items: [
            "Decorative wall finishes for lobbies, executive suites and lounges",
            "Exterior and interior architectural texture painting",
            "Custom accent and feature walls",
            "Coordinated colour consultation and finish sampling",
          ],
        },
      ],
      closingHeading: "Elevate Interior Spaces with Crafted Wall Finishes.",
      closingCtaLabel: "Explore Decorative Finish Options",
    },
    seoTitle: "Decorative Wall Finishes & Texture Painting Bengaluru | POWERPLAY",
    seoDescription:
      "Decorative wall finishes, architectural texture painting and feature walls for commercial and residential interiors in Bengaluru.",
  },
];

export const DEFAULT_INDUSTRIES: IndustryRecord[] = [
  {
    slug: "corporate-offices-it-workspaces",
    title: "Corporate Offices & IT Workspaces",
    shortDesc:
      "Dependable utilities, clean workspaces, access control and well-managed shared amenities.",
    detailedDesc:
      "Support productive and professionally maintained workplaces through dependable utilities, engineering maintenance, housekeeping, access control and shared amenity management.",
    imageUrl: "/images/corporate-offices.webp",
    capabilities: [
      "Engineering & MEP reliability for critical office hours",
      "High-standard workstation, lobby and washroom housekeeping",
      "Access control, biometric & visitor security support",
      "Pantry, meeting room AV and interior painting maintenance",
    ],
    sortOrder: 1,
  },
  {
    slug: "commercial-buildings",
    title: "Commercial Buildings",
    shortDesc:
      "Coordinated engineering, housekeeping and security services for multi-occupant properties.",
    detailedDesc:
      "Support efficient building operations through coordinated technical maintenance, soft services, security and common-area upkeep.",
    imageUrl: "/images/commercial-buildings.webp",
    capabilities: [
      "Centralised MEP, DG, HVAC and water system maintenance",
      "Common-area, atrium and facade cleanliness",
      "Fire & life safety systems upkeep and security coordination",
      "Exterior repainting and structural surface protection",
    ],
    sortOrder: 2,
  },
  {
    slug: "shopping-malls-retail-spaces",
    title: "Shopping Malls & Retail Spaces",
    shortDesc:
      "High-footfall hygiene, common-area upkeep, façade maintenance, parking and safety support.",
    detailedDesc:
      "Address the demands of high-footfall environments through housekeeping, façade maintenance, common-area management, parking and safety support.",
    imageUrl: "/images/shopping-malls-retail.webp",
    capabilities: [
      "Continuous high-footfall floor care and washroom hygiene",
      "Parking lot management, markings and signage painting",
      "Façade glass cleaning and common-area upkeep",
      "Crowd-oriented safety, fire alarm and security preparedness",
    ],
    sortOrder: 3,
  },
  {
    slug: "residential-apartments-communities",
    title: "Residential Apartments & Communities",
    shortDesc:
      "Common-area maintenance, landscaping, swimming pool care, water systems and resident-focused services.",
    detailedDesc:
      "Support well-maintained residential environments through common-area upkeep, landscaping, swimming pool maintenance, water systems and resident-focused services.",
    imageUrl: "/images/residential-communities.webp",
    capabilities: [
      "STP/WTP operations, overhead tank cleaning and water supply",
      "Clubhouse, landscaped gardens and swimming pool maintenance",
      "Tower exterior painting, waterproofing support and civil repairs",
      "24/7 security coordination and resident-centric common area care",
    ],
    sortOrder: 4,
  },
  {
    slug: "hospitals-healthcare-facilities",
    title: "Hospitals & Healthcare Facilities",
    shortDesc:
      "Environmental hygiene, pest control, waste management and reliable utility support.",
    detailedDesc:
      "Support healthcare property requirements through environmental hygiene, pest control, waste management, utility maintenance and safety-oriented services.",
    imageUrl: "/images/healthcare.webp",
    capabilities: [
      "Disciplined environmental hygiene and sanitisation protocols",
      "Structured waste segregation and pest control programmes",
      "Uninterrupted utility, HVAC and backup power maintenance",
      "Low-VOC interior painting and washable protective wall finishes",
    ],
    sortOrder: 5,
  },
  {
    slug: "industrial-properties",
    title: "Industrial Properties",
    shortDesc:
      "Infrastructure maintenance, protective coatings, utility upkeep and safety-oriented operations.",
    detailedDesc:
      "Support industrial environments through infrastructure maintenance, utility management, protective coatings and responsible operational practices.",
    imageUrl: "/images/industrial-properties.webp",
    capabilities: [
      "Plant utility, plumbing and electrical maintenance support",
      "Anti-corrosive metal coatings and industrial floor coatings",
      "Industrial premises painting and safety zone demarcation",
      "PPE-compliant work practices and fire hydrant system upkeep",
    ],
    sortOrder: 6,
  },
];

export const DEFAULT_PRIVACY_POLICY: LegalPageContent = {
  pageTitle: "Privacy Policy",
  lastUpdated: "December 2026",
  intro:
    "POWERPLAY Property and Facility Solutions (“POWERPLAY”, “we”, “our”) is committed to safeguarding the personal information shared with us through www.powerplaypfs.in and our direct communication channels.",
  sections: [
    {
      heading: "1. Information We Collect",
      body: [
        "When you submit an enquiry or consultation request on our website, we collect the details you voluntarily provide: your full name, company or organisation name, email address, mobile number, property location, property type, required service, and project requirements.",
        "We also record basic technical metadata such as submission timestamp, source page URL, and IP address solely for enquiry routing, anti-spam protection, and service administration.",
      ],
    },
    {
      heading: "2. How We Use Your Information",
      body: [
        "We use your enquiry details exclusively to respond to your service requests, prepare consultation proposals, schedule property assessments, and communicate regarding POWERPLAY Property and Facility Solutions services.",
        "We do not sell, rent, or trade your personal contact information to third-party marketers.",
      ],
    },
    {
      heading: "3. Data Storage, Security & Retention",
      body: [
        "Enquiry records are stored securely with restricted administrative access. We retain enquiry information only for as long as necessary to address your business request, maintain operational records, or comply with applicable Indian legal obligations.",
      ],
    },
    {
      heading: "4. Cookies & Essential Session Data",
      body: [
        "Our public website operates without intrusive third-party advertising trackers. Essential cookies are used only for administrative authentication within the protected management portal.",
      ],
    },
    {
      heading: "5. Your Rights & Contact",
      body: [
        "You may request access to, correction of, or deletion of your enquiry information by contacting AB Prasanna Erappa at prasanna.erappa@powerplaypfs.in or +91 88616 23388, or by writing to No. 10/3, 1002-T10, Mallasandra, Off Kanakapura Road, Talaghattapura Post, Bengaluru – 560109.",
      ],
    },
  ],
};

export const DEFAULT_TERMS_CONDITIONS: LegalPageContent = {
  pageTitle: "Terms & Conditions",
  lastUpdated: "December 2026",
  intro:
    "These Terms & Conditions govern your use of www.powerplaypfs.in, operated by POWERPLAY Property and Facility Solutions, Bengaluru, India.",
  sections: [
    {
      heading: "1. Informational Scope",
      body: [
        "The content on this website is provided for general corporate information regarding POWERPLAY Property and Facility Solutions’ integrated facility management and painting, coatings & décor capabilities. Service scopes, deliverables, timelines, and commercial terms are governed solely by formal written proposals and executed service agreements.",
      ],
    },
    {
      heading: "2. Representative Imagery & Credentials",
      body: [
        "Architectural and facility photography presented across this website is representative of commercial environments and service domains, and does not constitute depictions of specific client sites unless expressly stated.",
        "Academic qualifications, training programmes, and prior career exposures listed on the Leadership page reflect the individual background of the Managing Partner and do not represent corporate certifications or POWERPLAY client engagements.",
      ],
    },
    {
      heading: "3. Enquiry Submissions",
      body: [
        "Submitting an enquiry through our website initiates a consultation discussion and does not constitute a binding service contract until mutually agreed in writing.",
      ],
    },
    {
      heading: "4. Intellectual Property",
      body: [
        "The POWERPLAY name, tagline (“In Charge. Enhancing Value.”), brand graphics, and website content are the property of POWERPLAY Property and Facility Solutions and may not be reproduced for commercial purposes without prior written permission.",
      ],
    },
    {
      heading: "5. Governing Law & Jurisdiction",
      body: [
        "These Terms & Conditions are governed by the laws of India, and any disputes arising out of website usage shall be subject to the exclusive jurisdiction of the courts in Bengaluru, Karnataka.",
      ],
    },
  ],
};

export const DEFAULT_PAGE_SEO: PageSeoRecord[] = [
  {
    path: "/",
    title: "POWERPLAY | Property & Facility Management Services in Bengaluru",
    description:
      "POWERPLAY provides integrated facility management, engineering, housekeeping, property maintenance, painting and protective coating solutions in Bengaluru.",
    keywords:
      "Facility management services in Bangalore, Facility management company in Bengaluru, Integrated facility management services, Property management services in Bangalore, Commercial building maintenance, MEP maintenance services, Corporate housekeeping services, Commercial painting services, Protective coating services, Industrial painting services, Property maintenance company in Bengaluru",
    ogImage: "/images/og-powerplay.jpg",
  },
  {
    path: "/about-us",
    title: "About Us | POWERPLAY Property and Facility Solutions Bengaluru",
    description:
      "Learn about POWERPLAY Property and Facility Solutions in Bengaluru—our integrated approach, mission, strategy and core values.",
    keywords: "About POWERPLAY, property management Bengaluru, facility management company",
    ogImage: "/images/og-powerplay.jpg",
  },
  {
    path: "/leadership",
    title: "Leadership — AB Prasanna Erappa | POWERPLAY",
    description:
      "Meet AB Prasanna Erappa, Managing Partner at POWERPLAY, bringing 25+ years of multidisciplinary professional experience in operations and facilities.",
    keywords: "AB Prasanna Erappa, POWERPLAY leadership, Managing Partner Bengaluru",
    ogImage: "/images/og-powerplay.jpg",
  },
  {
    path: "/industries",
    title: "Industries We Serve | POWERPLAY Property and Facility Solutions",
    description:
      "Tailored facility management, engineering, housekeeping, painting and protective coatings for offices, malls, residences, healthcare and industrial sites.",
    keywords: "corporate office facility management, residential apartment maintenance Bengaluru",
    ogImage: "/images/og-powerplay.jpg",
  },
  {
    path: "/why-powerplay",
    title: "Why POWERPLAY | Accountable Property & Facility Management",
    description:
      "Discover POWERPLAY’s single-point accountability, preventive maintenance focus, safety orientation and structured 6-step operating methodology.",
    keywords: "why POWERPLAY, facility management accountability, preventive property maintenance",
    ogImage: "/images/og-powerplay.jpg",
  },
  {
    path: "/contact-us",
    title: "Contact Us | POWERPLAY Property and Facility Solutions Bengaluru",
    description:
      "Contact POWERPLAY Property and Facility Solutions in Bengaluru for facility management, MEP maintenance, painting and protective coatings consultations.",
    keywords: "contact POWERPLAY Bengaluru, facility management consultation Kanakapura Road",
    ogImage: "/images/og-powerplay.jpg",
  },
  {
    path: "/privacy-policy",
    title: "Privacy Policy | POWERPLAY Property and Facility Solutions",
    description:
      "Privacy Policy describing how POWERPLAY Property and Facility Solutions collects, uses and protects enquiry information.",
    keywords: "POWERPLAY privacy policy",
    ogImage: "/images/og-powerplay.jpg",
  },
  {
    path: "/terms-and-conditions",
    title: "Terms & Conditions | POWERPLAY Property and Facility Solutions",
    description:
      "Terms & Conditions governing use of the POWERPLAY Property and Facility Solutions website.",
    keywords: "POWERPLAY terms and conditions",
    ogImage: "/images/og-powerplay.jpg",
  },
];
