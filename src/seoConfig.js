export const SITE_URL = "https://gaintclout.com";
export const DEFAULT_IMAGE = `${SITE_URL}/images/og-image.png`;

export const pages = {
  "/": {
    title: "GAINT Clout | AI Agents, SEO Websites & Quantum Solutions",
    description:
      "GAINT Clout builds custom AI agents, SEO-friendly websites, web and mobile apps, business automation, cybersecurity and quantum-safe solutions in India.",
  },
  "/about": {
    title: "About GAINT Clout | AI Technology Company Hyderabad",
    description:
      "Meet GAINT Clout Technologies, a Hyderabad company building custom AI agents, software, SEO-friendly websites, cybersecurity, quantum and GIS solutions.",
  },
  "/service": {
    title: "AI Agents, SEO Website & Software Services | GAINT Clout",
    description:
      "Build custom AI agents, SEO-friendly websites, web and mobile apps, custom software, cybersecurity and GIS solutions with GAINT Clout in Hyderabad.",
  },
  "/services": {
    title: "AI Agents, SEO Website & Software Services | GAINT Clout",
    description:
      "Build custom AI agents, SEO-friendly websites, web and mobile apps, custom software, cybersecurity and GIS solutions with GAINT Clout in Hyderabad.",
  },
  "/pqc": {
    title: "KAVACH-Q Post-Quantum Security Platform | GAINT",
    description:
      "Explore KAVACH-Q by GAINT for cryptographic discovery, quantum-risk scoring, post-quantum migration planning and compliance-ready evidence.",
  },
  "/qkd": {
    title: "Quantum Key Distribution (QKD) Solutions | GAINT Clout",
    description:
      "Explore GAINT's QKD research roadmap, quantum key-management prototypes and planned quantum-secure communication solutions for critical sectors.",
  },
  "/gis": {
    title: "AI-Powered GIS Solutions | GAINT",
    description:
      "Use AI-powered GIS, predictive mapping and location intelligence from GAINT to improve planning, monitoring and decision-making.",
  },
  "/gispage": {
    title: "GIS Services & Location Intelligence | GAINT Clout",
    description:
      "Explore GAINT's GIS services for spatial analysis, predictive mapping, location intelligence and data-driven planning.",
  },
  "/internsapp": {
    title: "GAINT InternsHub | Internship Management Platform",
    description:
      "GAINT InternsHub is an internship management platform for organizing applications, student engagement, mentoring and program administration.",
  },
  "/contact": {
    title: "Contact GAINT Clout | AI & Software Company Hyderabad",
    description:
      "Contact GAINT Clout Technologies in Hyderabad for custom AI agents, SEO websites, software, cybersecurity, quantum-safe and GIS projects.",
  },
  "/career": {
    title: "Careers at GAINT Clout Technologies | Hyderabad",
    description:
      "Explore technology careers and opportunities at GAINT Clout Technologies in Hyderabad.",
  },
  "/donorgo": {
    title: "DonorGO Digital Giving Platform | GAINT",
    description:
      "Discover DonorGO, GAINT's digital platform designed to make donor engagement and giving simpler.",
  },
  "/wellnestai": {
    title: "WellNest AI Station | GAINT",
    description:
      "Explore WellNest AI Station, an intelligent wellness solution from GAINT Clout Technologies.",
  },
  "/immuneiq": {
    title: "GAINT ImmuneIQ | Intelligent Health Technology",
    description:
      "Learn about GAINT ImmuneIQ and its intelligent approach to health technology.",
  },
  "/workshop": {
    title: "AI Agent Workshop in Hyderabad | GAINT",
    description:
      "Join GAINT's hands-on AI Agent Workshop in Hyderabad and learn how to build intelligent automation.",
  },
  "/privacy": {
    title: "Privacy Policy | GAINT Clout Technologies",
    description: "Read the GAINT Clout Technologies privacy policy.",
  },
  "/terms": {
    title: "Terms and Conditions | GAINT Clout Technologies",
    description: "Read the terms and conditions for GAINT Clout Technologies.",
  },
};

export function getCanonicalPath(pathname) {
  return pathname === "/service" ? "/services" : pathname;
}
