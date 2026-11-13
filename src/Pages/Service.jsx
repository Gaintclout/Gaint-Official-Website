import React, { useState, useRef } from "react";
import Header from "@/components/Header";
import { Link } from "react-router-dom";
import {
  Cpu,
  BrainCircuit,
  MessageCircle,
  Code,
  ShieldCheck,
  Atom,
  Palette,
  TrendingUp,
  MapPinned,
  MonitorSmartphone,
  ChevronsLeftRightEllipsis,
} from "lucide-react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { Globe2 } from "lucide-react";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

// -------------------- Services Data --------------------
const services = [
  {
    icon: <BrainCircuit className="w-12 h-12 text-indigo-600 animate-pulse" />,
    title: "Custom AI Agents & AI Development",
    desc: "Build custom AI agents, RAG systems and intelligent automation using machine learning, NLP and computer vision.",
  },
  {
    icon: (
      <ChevronsLeftRightEllipsis className="w-12 h-12 text-indigo-600 animate-pulse" />
    ), // ✅ better than Code
    title: "Custom Website & App Development",
    desc: "Build fast, responsive, SEO-friendly websites, scalable web apps and cross-platform mobile applications.",
  },
  {
    icon: (
      <MonitorSmartphone className="w-12 h-12 text-indigo-600 animate-pulse" />
    ),
    title: "Software Development",
    desc: "Custom software, outsourcing, testing, migration, and .NET consulting.",
  },
  {
    icon: <ShieldCheck className="w-12 h-12 text-indigo-600 animate-pulse" />, // ✅ correct
    title: "Cyber Security",
    desc: "Encryption, firewalls, threat detection, penetration testing, and compliance.",
  },
  {
    icon: <Atom className="w-12 h-12 text-indigo-600 animate-pulse" />,
    title: "R&D On Post-Quantum Cryptography & QKD",
    desc: "Quantum-safe encryption and next-gen cybersecurity research.",
  },
  {
    icon: <MapPinned className="w-12 h-12 text-indigo-600 animate-pulse" />, // ✅ NOW VALID
    title: "Geographic Information System (GIS)",
    desc: "Spatial data analysis, mapping, smart city planning, and geospatial intelligence.",
    link: "/gis",
  },
  {
    icon: <Palette className="w-12 h-12 text-indigo-600 animate-pulse" />, // ✅ correct
    title: "Creative Designing",
    desc: "Logos, branding, UI/UX, graphic design, and marketing creatives.",
  },
  {
    icon: <TrendingUp className="w-12 h-12 text-indigo-600 animate-pulse" />, // ✅ correct
    title: "SEO & Digital Marketing",
    desc: "SEO, PPC, SMO, branding, and lead generation strategies.",
  },
  {
    icon: <MessageCircle className="w-12 h-12 text-indigo-600 animate-pulse" />, // ✅ correct
    title: "Consultation",
    desc: "Expert guidance on technology, business strategy, and digital transformation.",
  },
];

// -------------------- Component --------------------
export default function ServicesOffered() {
  const heroRef = useRef(null);

  return (
    <div className="font-gothic text-gray-800 scroll-smooth">
      <Header />
      <ScrollToTop />

      {/* ---------------- HERO / ABOUT SECTION ---------------- */}
      <section
        id="about"
        ref={heroRef}
        className="relative h-[500px] md:h-[500px] w-full flex items-center justify-end overflow-hidden bg-black"
      >
        {/* Background Video */}
        <img
          src="/images/service-1.jpeg"
          alt="Services Background"
          className="absolute top-0 left-0 w-full h-full object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/40"></div>

        {/* Text Overlay */}
        <div className="relative z-10 flex max-w-5xl flex-col items-end px-8 text-right text-white md:px-24">
          <h1
            className=" 
         leading-tight mb-6 animate-fadeInUp
        bg-gradient-to-r from-[#ffffff] to-[#ffffff] bg-clip-text text-transparent        
        text-4xl sm:text-5xl md:text-6xl lg:text-7xl
        drop-shadow-[0_0_20px_rgba(0,0,0,0.4)]
      "
          >
            AI &amp; Software Services
          </h1>

          <p className="max-w-[760px] text-lg leading-relaxed text-gray-200 animate-fadeIn font-[Century Gothic] sm:text-xl md:text-2xl lg:text-3xl">
            Custom AI agents, SEO-friendly websites, scalable applications,
            cybersecurity and digital solutions for growing organizations.
          </p>
        </div>
      </section>

      {/* ---------------- SERVICES GRID ---------------- */}
      <section className="bg-gray-50 py-16 px-6 md:px-12">
        <span className="absolute bottom-10 left-6 sm:left-20 z-0 pointer-events-none text-gray-200 text-5xl sm:text-5xl md:text-8xl rotate-[-12deg]">
    ⟨ψ|H|ψ⟩
  </span>
        <div className="max-w-7xl mx-auto text-center mb-12">
          <h2 className="text-4xl  text-gray-900 mb-4">Our Services</h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-2xl">
            We provide end-to-end technology solutions that merge intelligence,
            scalability and creative design for businesses worldwide
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <div
              key={index}
              className="p-5 sm:p-6 md:p-8 bg-white rounded-xl shadow-md hover:shadow-2xl 
      transition transform hover:-translate-y-2 text-center"
            >
              {/* ICON */}
              <div className="w-12 h-12 flex items-center justify-center rounded-md mx-auto mb-5 shadow-md bg-indigo-50">
                {service.icon}
              </div>

              {/* TITLE */}
              <h3 className="text-lg sm:text-xl md:text-2xl  text-gray-900 mb-2">
                {service.title}
              </h3>

              {/* DESCRIPTION */}
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- FOOTER ---------------- */}
      <Footer />
    </div>
  );
}
