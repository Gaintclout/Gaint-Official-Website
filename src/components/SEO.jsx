import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import {
  DEFAULT_IMAGE,
  SITE_URL,
  getCanonicalPath,
  pages,
} from "../seoConfig";

const ORGANIZATION_ID = `${SITE_URL}/#organization`;

const structuredData = {
  "/about": {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About GAINT Clout Technologies",
    url: `${SITE_URL}/about`,
    mainEntity: { "@id": ORGANIZATION_ID },
  },
  "/services": {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "AI, Website, Software and Cybersecurity Services",
    url: `${SITE_URL}/services`,
    provider: { "@id": ORGANIZATION_ID },
    areaServed: { "@type": "Country", name: "India" },
    serviceType: [
      "Custom AI Agent Development",
      "SEO-Friendly Website Development",
      "Web and Mobile Application Development",
      "Custom Software Development",
      "Cybersecurity Services",
      "GIS Solutions",
    ],
  },
  "/pqc": {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "KAVACH-Q",
    url: "https://kavachq.com/",
    applicationCategory: "SecurityApplication",
    operatingSystem: "Web",
    publisher: { "@id": ORGANIZATION_ID },
    description: "A post-quantum migration platform for cryptographic discovery, quantum-risk scoring, migration planning and compliance evidence.",
  },
  "/qkd": {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Quantum Key Distribution Research and Solutions",
    url: `${SITE_URL}/qkd`,
    provider: { "@id": ORGANIZATION_ID },
    areaServed: { "@type": "Country", name: "India" },
    serviceType: "Quantum Key Distribution research, prototyping and integration",
  },
  "/contact": {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact GAINT Clout Technologies",
    url: `${SITE_URL}/contact`,
    mainEntity: { "@id": ORGANIZATION_ID },
  },
};

function setMeta(selector, attributes) {
  let element = document.head.querySelector(selector);
  if (!element) {
    element = document.createElement("meta");
    document.head.appendChild(element);
  }
  Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, value));
}

export default function SEO() {
  const { pathname } = useLocation();

  useEffect(() => {
    const normalizedPath = pathname !== "/" ? pathname.replace(/\/$/, "") : "/";
    const page = pages[normalizedPath] || {
      title: "Page Not Found | GAINT Clout Technologies",
      description: "The requested page could not be found on the GAINT Clout Technologies website.",
      noindex: true,
    };
    const canonicalPath = getCanonicalPath(normalizedPath);
    const canonical = `${SITE_URL}${canonicalPath === "/" ? "/" : canonicalPath}`;

    document.title = page.title;
    setMeta('meta[name="description"]', { name: "description", content: page.description });
    setMeta('meta[name="robots"]', { name: "robots", content: page.noindex ? "noindex, follow" : "index, follow" });
    setMeta('meta[property="og:title"]', { property: "og:title", content: page.title });
    setMeta('meta[property="og:description"]', { property: "og:description", content: page.description });
    setMeta('meta[property="og:type"]', { property: "og:type", content: "website" });
    setMeta('meta[property="og:url"]', { property: "og:url", content: canonical });
    setMeta('meta[property="og:image"]', { property: "og:image", content: DEFAULT_IMAGE });
    setMeta('meta[name="twitter:card"]', { name: "twitter:card", content: "summary_large_image" });
    setMeta('meta[name="twitter:title"]', { name: "twitter:title", content: page.title });
    setMeta('meta[name="twitter:description"]', { name: "twitter:description", content: page.description });
    setMeta('meta[name="twitter:image"]', { name: "twitter:image", content: DEFAULT_IMAGE });

    let link = document.head.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = canonical;

    const existingStructuredData = document.getElementById("page-structured-data");
    existingStructuredData?.remove();

    const schema = structuredData[canonicalPath];
    if (schema) {
      const script = document.createElement("script");
      script.id = "page-structured-data";
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(schema);
      document.head.appendChild(script);
    }

    return () => document.getElementById("page-structured-data")?.remove();
  }, [pathname]);

  return null;
}
