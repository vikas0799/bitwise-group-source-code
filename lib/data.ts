export type NavItem = {
  label: string;
  href: string;
};

export type UnitSlug = "school" | "media" | "software" | "analysis";

export type Unit = {
  slug: UnitSlug;
  /** Official company name. Use it as written. */
  name: string;
  /** Name without the "Bitwise " prefix, for tight spaces. */
  shortName: string;
  /** What the company sells, one line. */
  sells: string;
  headline: string;
  description: string;
  services: readonly string[];
  tagline: string;
  /** Page on bitwiseventuresgroup.org. */
  path: `/${UnitSlug}`;
  /** A company with its own website. Only the school has one for now. */
  externalSite?: { label: string; href: string };
  email: string;
  /** Planned mailbox name; see the note above `units`. */
  plannedMailbox: string;
  image: string;
  lead?: boolean;
};

export type Feature = {
  title: string;
  description: string;
  metric: string;
};

export type PortfolioItem = {
  title: string;
  unit: UnitSlug;
  description: string;
  image: string;
  tags: readonly string[];
  result: string;
  href?: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
};

export const siteUrl = "https://www.bitwiseventuresgroup.org";

/** Every company's site, card and letterhead carries this line beside the master logo. */
export const groupCompanyLine = "A Bitwise Ventures Group company";

export const contactInfo = {
  email: "bitwiseventuresgroup@gmail.com",
  phone: "+91 99887 28749",
  phoneHref: "tel:+919988728749",
  whatsappHref: "https://wa.me/919988728749",
  website: "bitwiseventuresgroup.org",
  websiteHref: siteUrl,
  officeAddress: "Latghat Rohuwar, Azamgarh, Uttar Pradesh, 276136",
  proprietor: "Mrs. Ramita Patel",
  contactPerson: "Mr. Vikas Patel",
  contactRole: "Software Engineer & Trainer"
} as const;

/*
 * Brand rules
 * - Bitwise School leads: it is listed first and featured everywhere.
 * - Media, Software and Analysis share this site (bitwiseventuresgroup.org/<slug>)
 *   and one inbox for now.
 * - Planned mailboxes are school@, media@, software@ and analysis@. Until they
 *   exist, every company uses the group Gmail inbox. Mail links tag the subject
 *   with the company name so the shared inbox can be sorted.
 */
export const units: readonly Unit[] = [
  {
    slug: "school",
    name: "Bitwise School",
    shortName: "School",
    sells: "Tech training and courses",
    headline: "Learn. Practice. Succeed.",
    description:
      "Live and recorded coding courses in DSA, Full Stack, C++, Java and Python, plus corporate training and college partnerships.",
    services: [
      "C++, Java & Python",
      "Data Structures & Algorithms",
      "Full Stack Development",
      "Cloud Computing & DevOps",
      "AI Tools & Prompt Engineering",
      "Live & Recorded Courses",
      "Corporate Training",
      "Internship & Placement Support",
      "College / School Partnerships"
    ],
    tagline: "Learn. Practice. Succeed.",
    path: "/school",
    externalSite: { label: "bitwiseschool.com", href: "https://www.bitwiseschool.com" },
    email: contactInfo.email,
    plannedMailbox: "school@",
    image: "/images/units/school.svg",
    lead: true
  },
  {
    slug: "media",
    name: "Bitwise Media & Marketing Services",
    shortName: "Media & Marketing",
    sells: "Social media, ads, branding",
    headline: "We market. You grow.",
    description:
      "Social media, paid ads and branding that connect your story to the customers who are already looking for it.",
    services: [
      "Social Media Management",
      "Google Ads",
      "Meta Ads",
      "Branding & Identity",
      "SEO & Digital Marketing",
      "Lead Generation Campaigns",
      "Reels & Video Content",
      "Landing Pages"
    ],
    tagline: "We market. You grow.",
    path: "/media",
    email: contactInfo.email,
    plannedMailbox: "media@",
    image: "/images/units/media.svg"
  },
  {
    slug: "software",
    name: "Bitwise Software Solutions and Consultancy Services",
    shortName: "Software Solutions",
    sells: "Apps, websites, custom software, consulting",
    headline: "Building smart solutions for a better tomorrow.",
    description:
      "Websites, mobile apps and custom software, built and explained by the engineer who writes them, with consulting when you need a plan first.",
    services: [
      "Website Development",
      "Mobile App Development",
      "Custom Software / SaaS",
      "API Development & Integration",
      "Cloud Setup",
      "AI Chatbot Development",
      "Business Tech Consulting",
      "Startup Tech Guidance"
    ],
    tagline: "Building smart solutions for a better tomorrow.",
    path: "/software",
    email: contactInfo.email,
    plannedMailbox: "software@",
    image: "/images/units/software.svg"
  },
  {
    slug: "analysis",
    name: "Bitwise Data Analysis & Business Support",
    shortName: "Data Analysis",
    sells: "Dashboards, reports, back-office",
    headline: "Turning data into decisions.",
    description:
      "Dashboards, regular reports and back-office support that turn daily operations and sales data into decisions you can act on.",
    services: [
      "Excel Dashboards",
      "Power BI Reports",
      "Sales / Revenue Analysis",
      "KPI Tracking",
      "MIS Reporting",
      "Data Entry / Processing",
      "CRM Data Handling",
      "Virtual Assistants"
    ],
    tagline: "Turning data into decisions.",
    path: "/analysis",
    email: contactInfo.email,
    plannedMailbox: "analysis@",
    image: "/images/units/analysis.svg"
  }
];

export const leadUnit = units.find((unit) => unit.lead) ?? units[0];
export const sharedUnits = units.filter((unit) => !unit.lead);

export function getUnit(slug: string) {
  return units.find((unit) => unit.slug === slug);
}

export function unitMailto(unit: Unit, subject = "Enquiry") {
  return `mailto:${unit.email}?subject=${encodeURIComponent(`[${unit.name}] ${subject}`)}`;
}

export const navItems: readonly NavItem[] = [
  { label: "About", href: "/#about" },
  { label: "Companies", href: "/#companies" },
  { label: "School", href: "/school" },
  { label: "Industries", href: "/#industries" },
  { label: "Work", href: "/#portfolio" },
  { label: "Contact", href: "/#contact" }
];

export const heroStats = [
  { value: 1, suffix: "", label: "master brand" },
  { value: 4, suffix: "", label: "companies" },
  { text: "Endless", label: "possibilities" }
] as const;

export const features: readonly Feature[] = [
  {
    title: "Innovation",
    description:
      "We turn emerging technology into practical systems that ship, scale and keep improving.",
    metric: "Future-ready"
  },
  {
    title: "Founder-led",
    description:
      "You work directly with the engineer who builds and teaches, not a chain of account managers.",
    metric: "Direct access"
  },
  {
    title: "Quality & Trust",
    description:
      "Delivery runs on clear documentation, measurable standards and disciplined execution.",
    metric: "Reliable"
  },
  {
    title: "Scalable Solutions",
    description:
      "Every solution is planned for adoption, governance, performance and long-term extension.",
    metric: "Built to grow"
  },
  {
    title: "Business Growth",
    description:
      "We focus on revenue, efficiency and customer experience, not technology theater.",
    metric: "Outcome-led"
  },
  {
    title: "Long-term Partnership",
    description:
      "We stay close after launch with fixes, training and strategic support.",
    metric: "Always-on"
  }
];

export const industries = [
  "EdTech",
  "Agriculture",
  "Logistics",
  "Retail",
  "Startups",
  "Small Businesses"
] as const;

export const portfolioItems: readonly PortfolioItem[] = [
  {
    title: "Bitwise School",
    unit: "school",
    description:
      "Live and recorded coding courses plus a free, daily-updated opportunities portal for Indian students.",
    image: "/images/portfolio-cloud-academy.svg",
    tags: ["LMS", "Courses", "Placement"],
    result: "Live at bitwiseschool.com",
    href: "https://www.bitwiseschool.com"
  },
  {
    title: "AI Operations Console",
    unit: "software",
    description:
      "A role-based workflow platform for service teams with AI triage, SLA tracking and live dashboards.",
    image: "/images/portfolio-ai-operations.svg",
    tags: ["SaaS", "AI", "Cloud"],
    result: "Concept build"
  },
  {
    title: "Executive KPI Command Center",
    unit: "analysis",
    description:
      "Unified Power BI reporting for revenue, operations, customer pipelines and executive review rhythms.",
    image: "/images/portfolio-kpi-command.svg",
    tags: ["Power BI", "MIS", "Automation"],
    result: "Concept build"
  },
  {
    title: "Digital Growth Engine",
    unit: "media",
    description:
      "Full-funnel campaign architecture with brand refresh, paid acquisition and conversion analytics.",
    image: "/images/portfolio-growth-engine.svg",
    tags: ["SEO", "Ads", "Brand"],
    result: "Concept build"
  }
];

// Add real client quotes here, only with each client's written permission.
export const testimonials: readonly Testimonial[] = [];
