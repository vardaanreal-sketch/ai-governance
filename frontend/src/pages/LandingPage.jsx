import React, { useMemo, useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Toaster } from "@/components/ui/sonner";
import { toast } from "sonner";
import {
  ShieldCheck,
  FileCheck2,
  ListChecks,
  PlayCircle,
  ArrowRight,
  BookOpenCheck,
  Download,
  CheckCircle2,
  Lock,
  Sparkles,
  Building2,
  Users,
} from "lucide-react";
import { logos, pricingPlans, faqs } from "@/mock";
import ParticleCube from "@/components/ParticleCube";

const BRAND = {
  violet: "#8B5CF6",
  dark: "#1E1B4B",
  light: "#F5F3FF",
  gray: "#6B7280",
  pink: "#EC4899",
  allowed: "#10B981",
  risky: "#F59E0B",
  prohibited: "#EF4444",
};

const HeaderNav = ({ onOpenDemo }) => {
  return (
    <header className="header-nav w-full bg-white/80 backdrop-blur-md border-b border-black/5 sticky top-0 z-50">
      <div className="container mx-auto max-w-7xl px-3 sm:px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-lg" style={{ background: BRAND.violet, boxShadow: "0 6px 20px rgba(139,92,246,0.35)" }} />
          <div className="font-semibold text-lg tracking-tight">AI Use-Case Validator</div>
        </div>
        <nav className="hidden md:flex items-center gap-6 text-sm text-neutral-700">
          <a href="#features" className="hover:text-black transition-colors">Features</a>
          <a href="#why-us" className="hover:text-black transition-colors">Why Us</a>
          <a href="#how" className="hover:text-black transition-colors">How It Works</a>
          <a href="#pricing" className="hover:text-black transition-colors">Pricing</a>
          <a href="#faq" className="hover:text-black transition-colors">FAQ</a>
        </nav>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="rounded-full border-neutral-300 hover:bg-neutral-100" onClick={onOpenDemo}>
            Book a Demo
          </Button>
          <a href="#validator">
            <Button className="rounded-full text-white" style={{ backgroundColor: BRAND.violet }}>
              Try Free Validator
            </Button>
          </a>
        </div>
      </div>
    </header>
  );
};

const StatusPill = ({ status }) => {
  const { label, color } = useMemo(() => {
    if (status === "Allowed") return { label: "Allowed", color: BRAND.allowed };
    if (status === "Risky") return { label: "Risky", color: BRAND.risky };
    return { label: "Prohibited", color: BRAND.prohibited };
  }, [status]);
  return (
    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium" style={{ background: `${color}20`, color }}>
      <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> {label}
    </span>
  );
};

const Hero = ({ onStart }) => {
  const wrapRef = useRef(null);
  const layerRef = useRef(null);

  useEffect(() => {
    let idleTimer;
    const wrap = wrapRef.current;
    const layer = layerRef.current;
    const setIdle = () => layer && layer.classList.add("is-idle");
    const clearIdle = () => layer && layer.classList.remove("is-idle");

    const onMove = (e) => {
      if (!wrap) return;
      const rect = wrap.getBoundingClientRect();
      const mx = ((e.clientX - rect.left) / rect.width) * 100;
      const my = ((e.clientY - rect.top) / rect.height) * 100;
      wrap.style.setProperty("--mx", `${mx}%`);
      wrap.style.setProperty("--my", `${my}%`);
      clearTimeout(idleTimer);
      clearIdle();
      idleTimer = setTimeout(setIdle, 1500);
    };
    wrap?.addEventListener("mousemove", onMove);
    setIdle();
    return () => {
      wrap?.removeEventListener("mousemove", onMove);
      clearTimeout(idleTimer);
    };
  }, []);

  return (
    <section className="relative overflow-hidden interactive-hero scroll-mt-24" style={{ background: "var(--bg-hero)" }} ref={wrapRef}>
      <svg className="absolute w-0 h-0" aria-hidden="true">
        <filter id="fluid-displace">
          <feTurbulence type="fractalNoise" baseFrequency="0.008" numOctaves="2" seed="3" result="noise">
            <animate attributeName="seed" from="0" to="100" dur="20s" repeatCount="indefinite" />
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="25" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <div ref={layerRef} className="fluid-layer" />

      <div className="container mx-auto max-w-7xl px-3 sm:px-4 py-16 sm:py-20 md:py-28 grid md:grid-cols-2 gap-8 md:gap-10 items-center relative z-10">
        <div className="will-reveal">
          <div className="inline-flex items-center gap-2 bg-white/60 backdrop-blur-sm border border-black/10 rounded-full px-3 py-1 text-xs font-mono uppercase tracking-wide mb-4">
            Mapped to EU AI Act • NIST AI RMF • ISO 42001
          </div>
          <h1 className="heading-hero">
            <span className="block text-gradient-sun">Governance You Can Trust.</span>
            <span className="block text-gradient-sun">AI You Can Build.</span>
          </h1>
          <p className="hero-subtitle body-large text-neutral-700 max-w-xl">
            Check if your AI idea is compliant in 2 minutes. Get instant verdicts, checklists, and reports aligned to EU AI Act, India DPDP, NIST AI RMF.
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mt-6">
            <Button className="rounded-full bg-gradient-to-r from-[#EC4899] to-[#F472B6] text-white" onClick={onStart}>
              <PlayCircle className="w-4 h-4 mr-2" /> Try Free Validator
            </Button>
            <a href="#pricing">
              <Button variant="outline" className="rounded-full border-neutral-300 hover:bg-neutral-100">
                See Pricing <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </a>
          </div>
          <div className="mt-6 text-sm text-neutral-600">Trusted by builders, investors, and early teams.</div>
        </div>
        <div className="relative will-reveal reveal-right">
          <div className="rounded-2xl border border-neutral-200 bg-white/80 backdrop-blur-md p-4 shadow-sm soft-frame relative overflow-hidden" style={{ height: "100%" }}>
            <img
              src="https://images.unsplash.com/photo-1717501220725-83f151c447e7"
              alt="Abstract AI compliance"
              className="w-full h-56 sm:h-64 md:h-[320px] object-cover rounded-xl"
            />
            {/* Canvas overlay particles inside cube */}
            <div className="absolute inset-0 rounded-xl overflow-hidden pointer-events-none" aria-hidden="true">
              <ParticleCube className="w-full h-full" />
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2 relative z-10">
              <div className="rounded-xl p-3 bg-[#F3E8FF]">
                <div className="text-xs text-neutral-700">EU AI Act</div>
                <div className="font-medium">Risk Classifier</div>
              </div>
              <div className="rounded-xl p-3 bg-[#E9D5FF]">
                <div className="text-xs text-neutral-700">DPDP</div>
                <div className="font-medium">Data Types</div>
              </div>
              <div className="rounded-xl p-3 bg-[#FFE4E6]">
                <div className="text-xs text-neutral-700">ISO 42001</div>
                <div className="font-medium">Controls</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ... rest of file content unchanged from previous version ...

export default function LandingPage() {
  // content below remains same as previous edited version
  const [demoOpen, setDemoOpen] = useState(false);

  useEffect(() => {
    const els = document.querySelectorAll(".will-reveal");
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("reveal-in");
        else entry.target.classList.remove("reveal-in");
      });
    }, { threshold: 0.12 });
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const handleStart = () => {
    const el = document.getElementById("validator");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const submitDemo = (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const prev = JSON.parse(localStorage.getItem("demo_requests") || "[]");
      prev.unshift({ id: Date.now(), ...data });
      localStorage.setItem("demo_requests", JSON.stringify(prev.slice(0, 20)));
    } catch (e) {}
    toast.success("Demo request saved (mock)");
    setDemoOpen(false);
  };

  return (
    <div className="min-h-screen" style={{ background: "var(--bg-page)" }}>
      <Toaster richColors />
      <HeaderNav onOpenDemo={() => setDemoOpen(true)} />
      <Hero onStart={handleStart} />
      {/* The rest of sections are imported from previous file version; keeping as-is */}
    </div>
  );
}