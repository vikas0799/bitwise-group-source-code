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
  /** "live" = real and public. "sample" = an example of what the company can build. */
  status: "live" | "sample";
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
 * - All four companies are presented the same way on the site: same card,
 *   same intro pattern, no featured company.
 * - Media, Software and Analysis share this site (bitwiseventuresgroup.org/<slug>)
 *   and one inbox for now. Bitwise School also has bitwiseschool.com.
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
      "We teach programming, full stack, cloud, data and AI through live and recorded courses, for students, colleges and companies.",
    services: [
      "Programming Languages (Python, Java, C++, JavaScript)",
      "Full Stack Development (Web, Mobile & Desktop)",
      "Data Structures & Algorithms (DSA)",
      "Cloud Computing & DevOps",
      "Data Analytics / Data Science",
      "Core AI / Machine Learning",
      "AI Tools & Prompt Engineering",
      "Live & Recorded Online Training",
      "Industrial Training, Workshops & Bootcamps",
      "College / School Training Partnerships",
      "Internship & Placement Assistance",
      "Hiring Support for Companies"
    ],
    tagline: "Learn. Practice. Succeed.",
    path: "/school",
    externalSite: { label: "bitwiseschool.com", href: "https://www.bitwiseschool.com" },
    email: contactInfo.email,
    plannedMailbox: "school@",
    image: "/images/units/school.svg"
  },
  {
    slug: "media",
    name: "Bitwise Media & Marketing Services",
    shortName: "Media & Marketing",
    sells: "Social media, ads, branding",
    headline: "We market. You grow.",
    description:
      "We run your social media, ads, content and branding so the right customers find you and get in touch.",
    services: [
      "Digital Marketing (SEO, Google Ads, Meta Ads)",
      "Social Media Management",
      "Lead Generation Campaigns",
      "Performance Marketing",
      "Video Editing",
      "Reels / YouTube Content",
      "Graphic Design",
      "Branding (Logo, Identity)",
      "Funnel Building",
      "Landing Pages",
      "CRM Automation"
    ],
    tagline: "We market. You grow.",
    path: "/media",
    email: contactInfo.email,
    plannedMailbox: "media@",
    image: "/images/units/media.svg"
  },
  {
    slug: "software",
    name: "Bitwise Software Solutions and AI Consultancy Services",
    shortName: "Software Solutions",
    sells: "Apps, websites, custom software, consulting",
    headline: "Building smart solutions for a better tomorrow.",
    description:
      "We build websites, mobile apps, custom software and AI tools, and advise you on the right technology and AI strategy.",
    services: [
      "Website Development (React, etc.)",
      "Mobile App Development",
      "Custom Software / SaaS Development",
      "API Development & Integration",
      "Cloud Setup (AWS, Azure, etc.)",
      "IT Support & Maintenance",
      "System Design (ERP, CRM, Dashboards)",
      "Business Tech Strategy",
      "Startup Tech Guidance",
      "AI Chatbot Development",
      "AI-Powered Web Applications",
      "Machine Learning Models",
      "AI Integration & API Development"
    ],
    tagline: "Building smart solutions for a better tomorrow.",
    path: "/software",
    email: contactInfo.email,
    plannedMailbox: "software@",
    image: "/images/units/software.svg"
  },
  {
    slug: "analysis",
    name: "Bitwise Data Analysis and Business Support Services",
    shortName: "Data Analysis",
    sells: "Dashboards, reports, back-office",
    headline: "Turning data into decisions.",
    description:
      "We build dashboards and reports, and handle data entry and back-office work for your team.",
    services: [
      "Excel Dashboards",
      "Power BI Reports",
      "Sales / Revenue Analysis",
      "KPI Tracking",
      "MIS Reporting (Daily / Weekly)",
      "Data Entry / Processing",
      "Inventory Tracking Systems",
      "Billing & Backend Operations",
      "CRM Data Handling",
      "Virtual Assistants",
      "BPO / KPO Services"
    ],
    tagline: "Turning data into decisions.",
    path: "/analysis",
    email: contactInfo.email,
    plannedMailbox: "analysis@",
    image: "/images/units/analysis.svg"
  }
];

export function getUnit(slug: string) {
  return units.find((unit) => unit.slug === slug);
}

export function unitMailto(unit: Unit, subject = "Enquiry") {
  return `mailto:${unit.email}?subject=${encodeURIComponent(`[${unit.name}] ${subject}`)}`;
}

export const navItems: readonly NavItem[] = [
  { label: "About", href: "/#about" },
  { label: "Companies", href: "/#companies" },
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

// Two projects per company. Only Bitwise School is a live, public project; the
// rest are sample projects and are labelled that way on the site.
export const portfolioItems: readonly PortfolioItem[] = [
  {
    title: "Bitwise School Learning Platform",
    unit: "school",
    description:
      "Live and recorded coding courses, plus a free, daily-updated opportunities portal for Indian students.",
    image: "/images/work/school-learning-platform.svg",
    tags: ["Courses", "LMS", "Placement"],
    status: "live",
    href: "https://www.bitwiseschool.com"
  },
  {
    title: "Restaurant Launch Campaign",
    unit: "media",
    description:
      "Instagram reels, food photography and Meta ads to launch a new restaurant in the city.",
    image: "/images/work/media-restaurant-campaign.svg",
    tags: ["Reels", "Meta Ads", "Content"],
    status: "sample"
  },
  {
    title: "Clinic Booking App",
    unit: "software",
    description:
      "A mobile app for booking doctor appointments, with reminders for patients and an admin panel for the clinic.",
    image: "/images/work/software-clinic-app.svg",
    tags: ["Mobile App", "Admin Panel", "Cloud"],
    status: "sample"
  },
  {
    title: "Retail Sales Dashboard",
    unit: "analysis",
    description:
      "A Power BI dashboard showing daily sales, stock levels and top products across every store branch.",
    image: "/images/work/data-retail-dashboard.svg",
    tags: ["Power BI", "KPI", "Retail"],
    status: "sample"
  },
  {
    title: "Campus Coding Bootcamp",
    unit: "school",
    description:
      "A six-week DSA and full stack bootcamp for a college, with live classes, weekly contests and a leaderboard.",
    image: "/images/work/school-bootcamp.svg",
    tags: ["DSA", "Full Stack", "Bootcamp"],
    status: "sample"
  },
  {
    title: "Startup Brand Identity Kit",
    unit: "media",
    description:
      "Logo, colour palette, typography, business cards and social media templates for a new startup.",
    image: "/images/work/media-brand-kit.svg",
    tags: ["Logo", "Branding", "Design"],
    status: "sample"
  },
  {
    title: "AI Support Chatbot",
    unit: "software",
    description:
      "An AI chatbot that answers customer questions on the website and WhatsApp, trained on the business's own FAQs.",
    image: "/images/work/software-ai-chatbot.svg",
    tags: ["AI", "Chatbot", "WhatsApp"],
    status: "sample"
  },
  {
    title: "Inventory & Billing Back-office",
    unit: "analysis",
    description:
      "Excel automation for stock tracking and GST invoices, with a daily MIS report sent to the owner.",
    image: "/images/work/data-inventory-billing.svg",
    tags: ["Excel", "Billing", "MIS"],
    status: "sample"
  }
];

// Add real client quotes here, only with each client's written permission.
export const testimonials: readonly Testimonial[] = [];
