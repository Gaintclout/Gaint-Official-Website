import React, { useState, useEffect, useRef } from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";
import {
  Briefcase,
  BarChart,
  Settings,
  Rocket,
  Cpu,
  Heart,
  MapPinned,
  Banknote,
  GraduationCap,
  HeartPulse,
  Factory,
  Clapperboard,
  Landmark,
  Building2,
  ShoppingBag,
  ShieldCheck,
  KeyRound,
  LineChart,
  Map,
} from "lucide-react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Link } from "react-router-dom";
import { Atom } from "lucide-react";
import Header from "@/components/Header";
import { NavLink } from "react-router-dom";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

// ✅ Animated Counter Hook
function useCounter(target, duration = 2000) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const increment = target / (duration / 20);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else setCount(Math.ceil(start));
    }, 20);
    return () => clearInterval(timer);
  }, [target, duration]);
  return count;
}

function Home() {
  const heroRef = useRef(null);

  // ✅ Initialize AOS + Parallax Scroll
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });

    const handleScroll = () => {
      if (heroRef.current) {
        const offset = window.scrollY * 0.5;
        heroRef.current.style.backgroundPositionY = `${offset}px`;
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ✅ Animated Counters
  const clients = useCounter(9);
  const projects = useCounter(9);
  const awards = useCounter(2);

  {
    /* Scrolling logos */
  }
  const logos = [
    "/images/Aims.png",
    "/images/btb.png",
    "/images/sun.png",
    "/images/Datafabric.png",
    "/images/XSdata.png",
    "/images/klu.png" ,
    "/images/vedha.png",
    "/images/trust.png",
    "/images/ITTH.png",
    "/images/klh.png",

  ];
  return (
    <div className="font-century gothic text-gray-800 scroll-smooth">
      {/* ---------------- HEADER ---------------- */}
      <Header />
      <ScrollToTop />

      {/* ---------------- HERO / ABOUT ---------------- */}
      <section
        id="about"
        ref={heroRef}
        className="relative min-h-screen w-full flex items-center justify-center md:justify-end overflow-hidden"
      >
        {/* 🔹 Fullscreen Background Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover"
        >
          <source src="/hero-bg.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* 🔹 Left background slit image */}
        <img
          src="/images/slit.png"
          alt="Quantum slit"
          className="
      absolute left-1 sm:left-2 md:left-6 lg:left-10
      top-1/2 -translate-y-1/2
      z-[1]
      w-[180px] sm:w-[260px] md:w-[420px] lg:w-[600px] xl:w-[750px]
      opacity-10 object-contain rounded-3xl
    "
        />

        {/* 🔹 Quantum notation 1 */}
        <span
          className="
      absolute z-[3]
      top-[42%] left-2 sm:left-4 md:left-0
      -translate-y-1/2
      text-white/20
      text-4xl sm:text-5xl md:text-7xl lg:text-8xl xl:text-9xl
      font-thin rotate-[-15deg]
      pointer-events-none
    "
        >
          ⟨H⟩
        </span>

        {/* 🔹 Quantum notation 2 */}
        <span
          className="
      absolute z-[3]
      bottom-16 left-20 sm:left-32 md:left-48 lg:left-72 xl:left-80
      text-white/25
      text-3xl sm:text-4xl md:text-5xl lg:text-6xl 
      font-light rotate-[15deg]
      pointer-events-none
    "
        >
          |Ψ⟩
        </span>

        {/* 🔹 Quantum notation 3 */}
        <div
          className="
      absolute z-[3] pointer-events-none
      top-[68%] left-[18%]
      sm:left-[20%]
      md:left-[22%]
      lg:left-[26%]
      xl:left-[30%]
      -translate-y-1/2
    "
        >
          <span className="text-white/20 text-2xl sm:text-3xl md:text-4xl lg:text-[52px] xl:text-[60px] font-thin tracking-widest">
            ⟨x|ψ⟩
          </span>
        </div>

        {/* 🔹 Overlay */}
        <div className="absolute inset-0 bg-white/20"></div>

        {/* 🔹 Right-aligned text overlay */}
        <div className="relative z-10 w-full flex flex-col items-center md:items-end text-center md:text-left text-white px-4 sm:px-6 md:px-12 lg:px-20 xl:px-24">
          <div className="w-full max-w-[95%] sm:max-w-[90%] md:max-w-3xl lg:max-w-4xl">
            {/* Certification badges above the hero box */}
            <div className="mb-3 flex flex-col items-center gap-2 sm:flex-row sm:flex-wrap md:justify-start">
              {[
                "ISO 9001:2015 Certified",
                "ISO/IEC 27001:2022 Certified",
              ].map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center justify-center whitespace-nowrap rounded-full border border-cyan-300/50 bg-slate-950/35 px-3 py-1.5 text-[9px] font-semibold tracking-[0.05em] text-cyan-50 shadow-[0_0_24px_rgba(34,211,238,0.25)] backdrop-blur-md sm:px-4 sm:py-2 sm:text-[11px] md:text-xs"
                >
                  {badge}
                </span>
              ))}
            </div>

            {/* Hero text box */}
            <div className="bg-white/0 backdrop-blur-lg border border-white/10 rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.3)] p-6 sm:p-8 md:p-10 lg:p-12 xl:p-14 transition-all hover:bg-white/20 hover:shadow-[0_10px_40px_rgba(0,0,0,0.4)]">
              {/* Heading */}
              <h1
                className="
          font-semibold leading-none mb-4 sm:mb-5 md:mb-6 animate-fadeInUp
          bg-gradient-to-r from-[#ffffff] to-[#ffffff] bg-clip-text text-transparent
          text-[52px] sm:text-[72px] md:text-[110px] lg:text-[150px] xl:text-[190px]
          drop-shadow-[0_0_20px_rgba(0,0,0,0.4)]
        "
              >
                GAINT
              </h1>

              {/* Subtext */}
              <p
                className="
          text-base sm:text-xl md:text-3xl lg:text-4xl xl:text-5xl
          bg-gradient-to-r from-[#ffffff] to-[#ffff00]
          bg-clip-text text-transparent
          max-w-[700px]
          leading-[1.35] md:leading-[1.2]
          tracking-wide
          animate-fadeIn
          font-extrabold italic
        "
              >
                Driving the Next <br />
                <span>
                  Generation Through <br />
                </span>
                <span>
                  INNOVATION in <br />
                </span>
                <span className="bg-gradient-to-r from-[#ffffff] to-[#ffff00] bg-clip-text text-transparent whitespace-normal sm:whitespace-nowrap century gothic">
                  AI <span className="mx-0">&</span> Quantum Computing
                </span>
              </p>
              <p className="mt-6 max-w-2xl text-sm leading-relaxed text-white/90 sm:text-base md:text-lg">
                <strong>GAINT Clout Technologies</strong> builds custom AI
                agents, SEO-friendly websites, scalable web and mobile
                applications, business automation and quantum-safe
                cybersecurity solutions from Hyderabad, India.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- COUNTERS ---------------- */}
      <section className="bg-gradient-to-r from-green-600 to-blue-600 text-white py-12 sm:py-16 text-center">
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div data-aos="fade-up">
            <h3 className="text-5xl sm:text-6xl md:text-[90px] lg:text-[100px] mb-2">
              {clients}+
            </h3>
            <p className="text-lg sm:text-xl md:text-[28px]">Happy Clients</p>
          </div>

          <div data-aos="fade-up" data-aos-delay="200">
            <h3 className="text-5xl sm:text-6xl md:text-[90px] lg:text-[100px]  mb-2">
              {projects}+
            </h3>
            <p className="text-lg sm:text-xl md:text-[28px]">
              AI Projects Delivered
            </p>
          </div>
          <div data-aos="fade-up" data-aos-delay="400">
            <h3 className="text-5xl sm:text-6xl md:text-[90px] lg:text-[100px]  mb-2">
              {awards}
            </h3>
            <p className="text-lg sm:text-xl md:text-[28px]">
              Awards & Recognitions
            </p>
          </div>
        </div>
      </section>

      {/* ---------------- SERVICES ---------------- */}
      {/* ---------------- INDUSTRIES WE SERVICE (BLUE THEME) ---------------- */}
      <section
        id="services"
        className="py-12 md:py-20 bg-transparent backdrop-blur-0"
      >
        <h2 className="ml-20">
          <span className="text-8xl text-gray-200 rotate-2">⟨ψ⟩</span>
        </h2>
        {/* Heading */}
        <div className="text-center mb-10 md:mb-16 px-4" data-aos="fade-up">
          <h3 className="text-3xl md:text-5xl  text-gray-800 mb-4">
            Industries We Service
          </h3>
          <p className="text-lg md:text-2xl text-gray-500 max-w-3xl mx-auto">
            Empowering every sector through AI-driven transformation and
            automation.
          </p>
        </div>
        {/* Industries Grid */}
        {/* Responsive Breakdown:
      - Default: 1 column (mobile)
      - sm: 2 columns (tablets)
      - lg: 3 columns (small laptops)
      - xl: 5 columns (large desktops)
  */}{" "}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8 px-6 md:px-12 lg:px-20 place-items-center">
          {[
            {
              icon: (
                <GraduationCap className="w-10 h-10 md:w-12 md:h-12 text-[#4285F4] transition-transform duration-300 group-hover:scale-110 group-hover:text-blue-500" />
              ),
              title: "Education",
              desc: "AI-powered learning platforms, adaptive assessments, and smart academic analytics.",
            },
            {
              icon: (
                <HeartPulse className="w-10 h-10 md:w-12 md:h-12 text-[#4285F4] transition-transform duration-300 group-hover:scale-110 group-hover:text-blue-500" />
              ),
              title: "Healthcare & Pharma",
              desc: "AI diagnostics, telemedicine, predictive analytics, and connected medical ecosystems.",
            },
            {
              icon: (
                <Landmark className="w-10 h-10 md:w-12 md:h-12 text-[#4285F4] transition-transform duration-300 group-hover:scale-110 group-hover:text-blue-500" />
              ),
              title: "Public Sector",
              desc: "Smart governance, digital citizen services, and policy analytics using AI.",
            },
            {
              icon: (
                <MapPinned className="w-10 h-10 md:w-12 md:h-12 text-[#4285F4] transition-transform duration-300 group-hover:scale-110 group-hover:text-blue-500" />
              ),
              title: "GIS",
              desc: "Geographic Information System (GIS) for mapping and data-driven insights.Includes base map layers from cadastral maps and digitization.",
            },
            {
              icon: (
                <BarChart className="w-10 h-10 md:w-12 md:h-12 text-[#4285F4] transition-transform duration-300 group-hover:scale-110 group-hover:text-blue-500" />
              ),
              title: "Data Analytics",
              desc: "Advanced data insights, BI dashboards, and decision automation.",
            },
            {
              icon: (
                <Briefcase className="w-10 h-10 md:w-12 md:h-12 text-[#4285F4] transition-transform duration-300 group-hover:scale-110 group-hover:text-blue-500" />
              ),
              title: "Professional Services",
              desc: "Workflow optimization, document AI, and smart client management systems.",
            },
            {
              icon: (
                <Clapperboard className="w-10 h-10 md:w-12 md:h-12 text-[#4285F4] transition-transform duration-300 group-hover:scale-110 group-hover:text-blue-500" />
              ),
              title: "Media & Entertainment",
              desc: "Content recommendation, media automation, and AI-driven audience insights.",
            },
            {
              icon: (
                <ShoppingBag className="w-10 h-10 md:w-12 md:h-12 text-[#4285F4] transition-transform duration-300 group-hover:scale-110 group-hover:text-blue-500" />
              ),
              title: "Retail",
              desc: "AI-driven personalization, inventory forecasting, and sentiment engagement.",
            },
            {
              icon: (
                <Building2 className="w-10 h-10 md:w-12 md:h-12 text-[#4285F4] transition-transform duration-300 group-hover:scale-110 group-hover:text-blue-500" />
              ),
              title: "Real Estate",
              desc: "AI property valuation, virtual tours, and predictive real estate analytics.",
            },
            {
              icon: (
                <Factory className="w-10 h-10 md:w-12 md:h-12 text-[#4285F4] transition-transform duration-300 group-hover:scale-110 group-hover:text-blue-500" />
              ),
              title: "Manufacturing",
              desc: "Smart factory automation, robotics integration, and predictive maintenance.",
            },
          ].map((industry, i) => (
            <div
              key={i}
              data-aos="fade-up"
              data-aos-delay={i * 50}
              className="group relative backdrop-blur-sm bg-white/20 border border-white/30 rounded-2xl shadow-md w-full max-w-[280px] h-[320px] text-center p-6 md:p-8 hover:scale-105 hover:shadow-blue-300/50 transition-all duration-300 overflow-hidden flex flex-col items-center"
            >
              {/* Blue Glow Layer */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl bg-[#4285F4]/10 pointer-events-none"></div>

              {/* Icon */}
              <div className="flex justify-center mb-4 relative z-10">
                {industry.icon}
              </div>

              {/* Content */}
              <h4 className=" text-xl md:text-2xl mb-3 text-gray-800 relative z-10 leading-tight">
                {industry.title}
              </h4>
              <p className="text-gray-600 text-sm md:text-base relative z-10 flex-grow overflow-hidden">
                {industry.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- PRODUCTS ---------------- */}
      <section id="products" className="py-20 bg-transparent backdrop-blur-0">
        {/* Heading */}
        <div className="text-center mb-12" data-aos="fade-up">
          <h3 className="text-2xl sm:text-4xl md:text-5xl text-gray-800 mb-3">
            Our Products
          </h3>
          <p className="text-gray-500 text-xl sm:text-2xl md:text-2xl">
            Innovations developed by GAINT
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 md:gap-8 px-6 md:px-12 lg:px-20 place-items-center">
          {[
            {
              icon: (
                <Heart className="w-10 h-10 md:w-12 md:h-12 text-[#4285F4] transition-transform duration-300 group-hover:scale-110 group-hover:text-blue-500" />
              ),
              name: "DonorGO",
              desc: "Smart blood donation and emergency request system integrating donors, hospitals, and NGOs.",
              link: "/donorgo",
            },
            {
              icon: (
                <GraduationCap className="w-10 h-10 md:w-12 md:h-12 text-[#4285F4] transition-transform duration-300 group-hover:scale-110 group-hover:text-blue-500" />
              ),
              name: "GAINT InternsHub",
              desc: "AI-driven internship & training platform with projects, code evaluation, and job placement.",
              link: "/internsapp",
            },
            {
              icon: (
                <Banknote className="w-10 h-10 md:w-12 md:h-12 text-[#4285F4] transition-transform duration-300 group-hover:scale-110 group-hover:text-blue-500" />
              ),
              name: "GAINT ImmuneIQ",
              desc: "AI-fintech dashboard for investment analytics, trading insights, and market prediction.",
              link: "/Immuneiq",
            },
            {
              icon: (
                <HeartPulse className="w-10 h-10 md:w-12 md:h-12 text-[#4285F4] transition-transform duration-300 group-hover:scale-110 group-hover:text-blue-500" />
              ),
              name: "WellNest AI Station",
              desc: "AI-powered smart healthcare kiosk integrating vitals monitoring, telemedicine, and real-time diagnostics for rural and urban health ecosystems.",
              link: "/wellnestai",
            },
            {
              icon: (
                <Cpu className="w-10 h-10 md:w-12 md:h-12 text-[#4285F4] transition-transform duration-300 group-hover:scale-110 group-hover:text-blue-500" />
              ),
              name: "UNIPS",
              desc: "(Urban Noise Intelligence & Processing System)UNIPS is an AI-based platform for monitoring urban noise levels, analyzing environmental data, and supporting smart city decision-making.",
              link: "/gis",
            },
            {
              icon: (
                <ShieldCheck className="w-10 h-10 md:w-12 md:h-12 text-[#4285F4] transition-transform duration-300 group-hover:scale-110 group-hover:text-blue-500" />
              ),
              name: "KAVACH-Q",
              desc: "Post-quantum migration platform for cryptographic discovery, quantum-risk scoring, migration planning and compliance evidence.",
              link: "/pqc",
            },
            {
              icon: (
                <KeyRound className="w-10 h-10 md:w-12 md:h-12 text-[#4285F4] transition-transform duration-300 group-hover:scale-110 group-hover:text-blue-500" />
              ),
              name: "QKD Research",
              desc: "GAINT's research roadmap for quantum key distribution, secure key management and quantum-secure communications.",
              link: "/qkd",
            },
          ].map((product, i) => (
            <Link
              key={i}
              to={product.link}
              data-aos="fade-up"
              data-aos-delay={i * 50}
              className="group relative backdrop-blur-sm bg-white/20 border border-white/30 rounded-2xl shadow-md w-full max-w-[280px] h-[320px] text-center p-6 md:p-8 hover:scale-105 hover:shadow-blue-300/50 transition-all duration-300 overflow-hidden flex flex-col items-center"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl bg-[#4285F4]/10 pointer-events-none"></div>

              <div className="flex justify-center mb-4 relative z-10">
                {product.icon}
              </div>

              <h4 className=" text-xl md:text-2xl mb-3 text-gray-800 relative z-10 leading-tight">
                {product.name}
              </h4>

              <p className="text-gray-600 text-sm md:text-base relative z-10 flex-grow overflow-hidden">
                {product.desc}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Scrolling logos */}

      <section className="bg-white py-10 overflow-hidden">
        <div className="text-center mb-8">
          <h3 className="text-3xl sm:text-4xl md:text-5xl text-gray-800">
            Our Collaborations
          </h3>
          <p className="text-gray-500 text-xl sm:text-2xl md:text-2xl mt-4">
            Industry, Academia and Media partnerships powering GAINT
          </p>
        </div>

        {/* Scrolling logos wrapper */}
        <div className="relative flex overflow-hidden py-10 bg-white">
          {/* Duplicate logos for seamless loop */}
          <div className="flex animate-scroll gap-20">
            {[...logos, ...logos].map((logo, i) => (
              <img
                key={i}
                src={logo}
                alt={`Partner ${i + 1}`}
                className="h-10  object-contain grayscale hover:grayscale-0 transition-all duration-300"
              />
            ))}
          </div>
        </div>

        {/* Tailwind custom animation */}
        <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          display: flex;
          width: calc(200%); /* double width for looping */
          animation: scroll 35s linear infinite;
        }
      `}</style>
      </section>

      {/* ---------------- FOOTER ---------------- */}
      <Footer />
    </div>
  );
}

export default Home;
