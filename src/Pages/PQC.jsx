import React, { useState } from "react";
import Header from "@/components/Header";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import { Shield, Lock, Cpu, Globe } from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
  ResponsiveContainer,
} from "recharts";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

import { Atom, Sparkles } from "lucide-react";

const pqcRoadmapData = [
  { year: 2024, target: 10, milestone: "NIST PQC standards published" },
  { year: 2025, target: 20, milestone: "Inventory and crypto-agility planning" },
  { year: 2026, target: 35, milestone: "Discover and prioritize cryptographic risk" },
  { year: 2027, target: 50, milestone: "Pilot hybrid and PQC deployments" },
  { year: 2028, target: 65, milestone: "Migrate high-risk services" },
  { year: 2029, target: 82, milestone: "Validate, audit and remediate" },
  { year: 2030, target: 100, milestone: "High-value key-establishment target" },
];

export default function PQCProductPage() {
  return (
    <div className="font-sans text-gray-800 scroll-smooth">
      {/* ================= HEADER ================= */}
      <Header />
      <ScrollToTop />

      {/* ================= HERO ================= */}
      <section
        className="relative text-center py-20 md:py-28 px-4 md:px-6 bg-cover bg-center mt-20"
        style={{ backgroundImage: "url('/images/Web.jpg')" }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 max-w-6xl mx-auto">
          <motion.img
            src="/images/KAVACH-Q logo with TM.png"
            alt="KAVACH-Q logo"
            className="mx-auto mb-8 h-36 w-auto max-w-full rounded-2xl object-contain transition-all duration-500 ease-out
            hover:scale-110 hover:-translate-y-2 hover:drop-shadow-[0_0_40px_rgba(34,211,238,0.8)] sm:h-44 md:h-56"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.15 }}
          />

          {/* Heading */}
          <motion.h1
            className="text-3xl sm:text-4xl md:text-6xl mb-6 text-cyan-400"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            GAINT PQC — Post-Quantum Cryptography
          </motion.h1>

          {/* Description */}
          <motion.p
            className="max-w-3xl mx-auto text-lg sm:text-xl md:text-2xl text-gray-300 leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            GAINT's Post-Quantum Cryptography (PQC) initiative secures
            organizations against future quantum threats by delivering scalable,
            standards-based, and AI-driven cryptographic security frameworks
            built for the quantum era.
          </motion.p>

          {/* Section Title */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-cyan-400 mt-16 mb-10">
            PQC vs QKD — The Future of Quantum Security
          </h2>

          {/* Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {/* PQC Card */}
            <div className="p-6 text-left bg-gray-900/70 backdrop-blur-lg rounded-2xl border border-cyan-700 shadow-lg hover:shadow-cyan-500/30 transition">
              <h3 className="flex items-start gap-3 text-xl md:text-2xl mb-4 text-cyan-300 leading-tight">
                <Atom className="mt-1 w-6 h-6 shrink-0 text-cyan-300 drop-shadow-[0_0_8px_#06b6d4]" />
                Post-Quantum Cryptography (PQC)
              </h3>

              <ul className="list-disc list-outside pl-6 text-gray-300 space-y-2 text-sm md:text-base leading-relaxed">
                <li>
                  Software-based quantum-safe security for existing networks.
                </li>
                <li>Relies on mathematically hard lattice-based algorithms.</li>
                <li>
                  Scalable and deployable on existing internet infrastructure.
                </li>
                <li>Ideal for commercial, banking, and cloud environments.</li>
              </ul>
            </div>

            {/* QKD Card */}
            <div className="p-6 text-left bg-gray-900/70 backdrop-blur-lg rounded-2xl border border-violet-700 shadow-lg hover:shadow-violet-500/30 transition">
              <h3 className="flex items-start gap-3 text-xl md:text-2xl mb-4 text-violet-300 leading-tight">
                <Sparkles className="mt-1 w-6 h-6 shrink-0 text-violet-300 drop-shadow-[0_0_8px_#a855f7]" />
                Quantum Key Distribution (QKD)
              </h3>

              <ul className="list-disc list-outside pl-6 text-gray-300 space-y-2 text-sm md:text-base leading-relaxed">
                <li>
                  Hardware-based physical layer encryption using quantum
                  photons.
                </li>
                <li>
                  Offers information-theoretic security — unhackable by physics.
                </li>
                <li>
                  Requires quantum communication channels (fiber/satellite).
                </li>
                <li>
                  Ideal for defense, space, and critical national networks.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-4xl font-semibold text-center text-cyan-400 mb-12">
          GAINT PQC R&D & Product Roadmap
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          {[
            {
              title: "Foundation",
              desc: "Quantum-safe cryptography, NIST PQC standards, QVS scoring, crypto asset discovery, and compliance mapping.",
            },
            {
              title: "Platform Development",
              desc: "Build SCAN, QUEUE, SCORE modules with FastAPI, PostgreSQL, Redis/RQ, and frontend dashboards.",
            },
            {
              title: "Enterprise Validation",
              desc: "Deploy KAVACH-Q with selected enterprises / government clients for repo scans, TLS discovery, QVS scoring, and migration planning.",
            },
            {
              title: "Quantum Security-as-a-Service",
              desc: "Continuous quantum-risk monitoring, PQC migration, compliance reporting, and enterprise governance. ",
            },
          ].map((phase, i) => (
            <motion.div
              key={i}
              className="group relative p-6 bg-gray-900/80 border border-cyan-800 rounded-2xl shadow-lg
                   transition-all duration-500 ease-in-out 
                   hover:-translate-y-3 hover:scale-105 hover:shadow-[0_0_35px_rgba(6,182,212,0.6)]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
            >
              {/* Glowing Border on Hover */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-500/30 to-blue-500/30 opacity-0 group-hover:opacity-100 blur-xl transition duration-500"></div>

              {/* Content */}
              <div className="relative z-10">
                <h3 className="text-xl font-bold text-cyan-300 mb-2">
                  {phase.title}
                </h3>
                <p className="text-gray-300 leading-relaxed">{phase.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* STANDARDS & TRANSITION ROADMAP */}
      <section className="py-20 bg-[#040b18]/90 border-t border-cyan-800">
        <h2 className="text-3xl font-semibold text-center text-cyan-400 mb-8">
          PQC Standards & Transition Roadmap to 2030
        </h2>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 px-6">
          <div>
            <h3 className="text-2xl font-semibold mb-4 text-cyan-300">
              Standards-Based Migration Priorities
            </h3>
            <ul className="list-disc list-inside text-gray-300 space-y-3">
              <li>
                India’s Quantum Mission — National Quantum Communication
                Network.
              </li>
              <li>
                NIST FIPS 203, 204 and 205: ML-KEM, ML-DSA and SLH-DSA.
              </li>
              <li>
                Collaboration with MEITY, DRDO, ISRO & academic institutions.
              </li>
              <li>
                GAINT PQC Labs: Hyderabad (India) — Prototype & Simulation Hub.
              </li>
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-gray-400">
              NIST IR 8547 calls for federal high-value and high-impact systems
              to use post-quantum key establishment by 2030 and begins
              deprecating quantum-vulnerable public-key cryptography after
              2030. Read the{" "}
              <a
                href="https://csrc.nist.gov/pubs/ir/8547/final"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cyan-300 underline decoration-cyan-500/60 underline-offset-4 hover:text-cyan-200"
              >
                official NIST transition guidance
              </a>
              .
            </p>
          </div>
          <div className="rounded-xl border border-cyan-700 bg-gray-900/60 p-4">
            <div className="mb-3">
              <h3 className="text-lg font-semibold text-cyan-100">
                Recommended Migration Readiness Target
              </h3>
              <p className="text-xs text-gray-400">
                GAINT planning roadmap—not measured market adoption or a
                statistical forecast.
              </p>
            </div>
            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={pqcRoadmapData}
                  margin={{ top: 12, right: 20, left: 0, bottom: 8 }}
                >
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="year" stroke="#94a3b8" />
                <YAxis
                  domain={[0, 100]}
                  ticks={[0, 25, 50, 75, 100]}
                  stroke="#94a3b8"
                  tickFormatter={(value) => `${value}%`}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0f172a",
                    border: "1px solid #0e7490",
                    borderRadius: "0.75rem",
                  }}
                  labelStyle={{ color: "#cffafe" }}
                  formatter={(value, name, item) => [
                    `${value}% — ${item.payload.milestone}`,
                    "Readiness target",
                  ]}
                />
                <Legend />
                <ReferenceLine
                  x={2030}
                  stroke="#f59e0b"
                  strokeDasharray="5 5"
                  label={{
                    value: "NIST federal target",
                    position: "insideTopRight",
                    fill: "#fbbf24",
                    fontSize: 12,
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="target"
                  name="Readiness target"
                  stroke="#06b6d4"
                  strokeWidth={3}
                  activeDot={{ r: 7 }}
                />
              </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center bg-slate-800">
        <h2 className="text-3xl md:text-4xl font-bold text-cyan-100 mb-6">
          Partner with GAINT — Build India’s Quantum-Secure Future
        </h2>
        <p className="text-gray-400 mb-10 max-w-3xl mx-auto">
          Discover KAVACH-Q, GAINT's quantum-safe migration platform for
          cryptographic discovery, quantum-risk scoring, migration planning and
          compliance-ready evidence.
        </p>
        <a
          href="https://kavachq.com/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Explore the KAVACH-Q post-quantum migration platform"
          className="bg-cyan-500 hover:bg-cyan-400 text-black font-bold px-8 py-3 rounded-full shadow-lg hover:shadow-cyan-400/30 transition"
        >
          Explore the KAVACH-Q Platform
        </a>
      </section>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}
