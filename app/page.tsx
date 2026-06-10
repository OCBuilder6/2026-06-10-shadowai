"use client";

import { useState } from "react";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import HowItWorks from "@/components/HowItWorks";
import RiskAssessor from "@/components/RiskAssessor";
import Pricing from "@/components/Pricing";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  const [assessorOpen, setAssessorOpen] = useState(false);

  return (
    <main className="min-h-screen bg-white">
      <Nav onTryClick={() => setAssessorOpen(true)} />
      <Hero onTryClick={() => setAssessorOpen(true)} />
      <Features />
      <HowItWorks />
      <RiskAssessor open={assessorOpen} onClose={() => setAssessorOpen(false)} />
      <Pricing onTryClick={() => setAssessorOpen(true)} />
      <CTA onTryClick={() => setAssessorOpen(true)} />
      <Footer />
    </main>
  );
}
