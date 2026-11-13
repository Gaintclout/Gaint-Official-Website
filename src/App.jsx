import React, { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

import SEO from "./components/SEO.jsx";

const HomePage = lazy(() => import("./Pages/Home.jsx"));
const About = lazy(() => import("./Pages/About.jsx"));
const Contact = lazy(() => import("./Pages/Contact.jsx"));
const DonorGO = lazy(() => import("./Pages/Donorgo.jsx"));
const WellNestAI = lazy(() => import("./Pages/Wellnestai.jsx"));
const ImmuneIQ = lazy(() => import("./Pages/Immuneiq.jsx"));
const Service = lazy(() => import("./Pages/Service.jsx"));
const InternsAppPage = lazy(() => import("./Pages/InternsAppPage.jsx"));
const QKDPage = lazy(() => import("./Pages/QKD.jsx"));
const PQC = lazy(() => import("./Pages/PQC.jsx"));
const GIS = lazy(() => import("./Pages/Gis.jsx"));
const Workshop = lazy(() => import("./Pages/Workshop.jsx"));
const Career = lazy(() => import("./Pages/Career.jsx"));
const Terms = lazy(() => import("./Pages/Terms.jsx"));
const Privacy = lazy(() => import("./Pages/Privacy.jsx"));
const GISPage = lazy(() => import("./Pages/GISPage.jsx"));
const NotFound = lazy(() => import("./Pages/NotFound.jsx"));

function App() {
  return (
    <>
      <SEO />
      <Suspense
        fallback={
          <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
            Loading GAINT Clout…
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/donorgo" element={<DonorGO />} />
          <Route path="/wellnestai" element={<WellNestAI />} />
          <Route path="/immuneiq" element={<ImmuneIQ />} />
          <Route path="/career" element={<Career />} />
          <Route path="/service" element={<Service />} />
          <Route path="/services" element={<Service />} />
          <Route path="/demo" element={<HomePage />} />
          <Route path="/internsapp" element={<InternsAppPage />} />
          <Route path="/qkd" element={<QKDPage />} />
          <Route path="/pqc" element={<PQC />} />
          <Route path="/gis" element={<GIS />} />
          <Route path="/workshop" element={<Workshop />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/gispage" element={<GISPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </>
  );
}

export default App;
