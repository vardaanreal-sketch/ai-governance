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
      {/* Fluid displacement filter for hero gradient */}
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

const LogosStrip = () => (
  <section className="bg-white will-reveal scroll-mt-24">
    <div className="container mx-auto max-w-7xl px-3 sm:px-4 py-10">
      <div className="text-center text-sm text-neutral-600 mb-6">Trusted by builders, investors, and early teams.</div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 sm:gap-6">
        {logos.map((logo) => (
          <div key={logo.id} className="h-12 rounded-lg border border-neutral-200 bg-white flex items-center justify-center text-neutral-400">
            {logo.name}
          </div>
        ))}
      </div>
    </div>
  </section>
);

const CoreFeatures = () => (
  <section id="features" className="py-16 md:py-24 relative scroll-mt-24" style={{ backgroundColor: BRAND.dark }}>
    <img src="https://images.unsplash.com/photo-1717501219716-b93a67d2f7b2" alt="accent"
         className="pointer-events-none select-none opacity-[0.08] absolute right-0 top-10 w-[420px] sm:w-[520px] h-[420px] sm:h-[520px] object-cover rounded-full blur" />
    <div className="container mx-auto max-w-7xl px-3 sm:px-4">
      <div className="text-white/90 mb-10 will-reveal">
        <h2 className="heading-1 text-gradient-pink">Core Capabilities</h2>
        <p className="body-medium text-white/70">Fast verdicts, actionable checklists, and audit-ready evidence.</p>
      </div>
      <div className="grid md:grid-cols-3 gap-4 sm:gap-6">
        <Card className="bg-white/5 border-white/10 will-reveal reveal-left">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white"><ShieldCheck className="w-5 h-5 text-pink-300" /> Validator</CardTitle>
          </CardHeader>
          <CardContent className="text-white/80">Quick risk verdicts with clear rationale and next steps.</CardContent>
        </Card>
        <Card className="bg:white/5 border-white/10 will-reveal">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white"><ListChecks className="w-5 h-5 text-pink-300" /> Policy API</CardTitle>
          </CardHeader>
          <CardContent className="text-white/80">Actionable compliance checklists mapped to frameworks.</CardContent>
        </Card>
        <Card className="bg-white/5 border-white/10 will-reveal reveal-right">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white"><FileCheck2 className="w-5 h-5 text-pink-300" /> Evidence Pack</CardTitle>
          </CardHeader>
          <CardContent className="text-white/80">Reports, model cards, and transparency docs on demand.</CardContent>
        </Card>
      </div>
    </div>
  </section>
);

const WhyUs = () => (
  <section id="why-us" className="bg-[var(--bg-page)] will-reveal scroll-mt-24">
    <div className="container mx-auto max-w-7xl px-3 sm:px-4 py-16 md:py-24">
      <div className="flex items-center justify-between mb-6">
        <h2 className="heading-1 text-gradient-pink">Why AI Teams Choose Us</h2>
        <img src="https://images.unsplash.com/photo-1684139517679-032b7213ad2e" alt="accent" className="hidden md:block h-16 w-32 object-cover rounded-lg soft-frame" />
      </div>
      <div className="grid md:grid-cols-4 gap-4 sm:gap-6">
        {[{ icon: Sparkles, title: "Save time", text: "No legal deep dives. Fast, clear guidance." }, { icon: Lock, title: "Stay compliant", text: "Auto-updated laws and policies." }, { icon: Building2, title: "Build trust", text: "Share investor-ready reports." }, { icon: Users, title: "Scale safely", text: "API + integrations for teams." }].map((f, i) => (
          <Card key={i} className={`hover-lift will-reveal ${i % 2 === 0 ? 'reveal-left' : 'reveal-right'}`}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><f.icon className="w-5 h-5 text-pink-500" /> {f.title}</CardTitle>
            </CardHeader>
            <CardContent className="text-neutral-700">{f.text}</CardContent>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

const HowItWorks = () => (
  <section id="how" className="bg-white will-reveal scroll-mt-24">
    <div className="container mx-auto max-w-7xl px-3 sm:px-4 py-16 md:py-24">
      <h2 className="heading-1 mb-10 text-gradient-pink">How It Works</h2>
      <div className="grid md:grid-cols-3 gap-4 sm:gap-6">
        {[{ icon: BookOpenCheck, title: "Describe your AI", text: "Tell us your use-case, data, and users." }, { icon: ShieldCheck, title: "Get verdict + safeguards", text: "See risk class, rationale, and controls." }, { icon: Download, title: "Export or integrate", text: "Export PDF or use the API." }].map((s, i) => (
          <Card key={i} className={`will-reveal ${i===0?'reveal-left': i===2?'reveal-right':''}`}>
            <CardContent className="pt-6">
              <div className="w-10 h-10 rounded-full bg-pink-100 flex items-center justify-center mb-3">
                <s.icon className="w-5 h-5 text-pink-600" />
              </div>
              <div className="font-medium mb-1">{s.title}</div>
              <div className="text-neutral-700">{s.text}</div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

const SocialProof = () => (
  <section className="py-16 md:py-24 will-reveal scroll-mt-24" style={{ backgroundColor: BRAND.dark }}>
    <div className="container mx-auto max-w-7xl px-3 sm:px-4">
      <h2 className="heading-1 text-gradient-pink mb-8">AI governance you can prove.</h2>
      <div className="grid md:grid-cols-3 gap-4 sm:gap-6">
        {["“The fastest path to an investor-ready governance pack.”", "“Finally, compliance that unblocks product.”", "“Developer-first and brutally practical.”"].map((q, i) => (
          <Card key={i} className="bg-white/5 border-white/10 will-reveal">
            <CardContent className="text-white/90 pt-6">{q}</CardContent>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

const Pricing = () => (
  <section id="pricing" className="bg-[var(--bg-page)] will-reveal scroll-mt-24">
    <div className="container mx-auto max-w-7xl px-3 sm:px-4 py-16 md:py-24">
      <h2 className="heading-1 mb-6 text-gradient-pink">Simple pricing</h2>
      <div className="grid md:grid-cols-3 gap-4 sm:gap-6">
        {pricingPlans.map((p) => (
          <Card key={p.tier} className={`relative overflow-hidden ${p.highlight ? "ring-2 ring-violet-500" : ""}`}>
            {p.highlight && (
              <Badge className="absolute top-3 right-3 bg-pink-600 hover:bg-pink-600">Popular</Badge>
            )}
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>{p.tier}</span>
                <span className="text-2xl font-semibold">{p.price}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 mb-4">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-neutral-700"><CheckCircle2 className="w-4 h-4 mt-1 text-violet-600" /> {f}</li>
                ))}
              </ul>
              {p.tier === 'Pro' ? (
                <Button className="w-full rounded-full bg-gradient-to-r from-[#EC4899] to-[#F472B6] text-white">Get Started</Button>
              ) : (
                <Button className="w-full rounded-full text-white" style={{ backgroundColor: BRAND.violet }}>Get Started</Button>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

const FAQSection = () => (
  <section id="faq" className="py-16 md:py-24 scroll-mt-24" style={{ backgroundColor: "#EEE9FF" }}>
    <div className="container mx-auto max-w-4xl px-3 sm:px-4 will-reveal">
      <h2 className="heading-1 mb-6 text-gradient-pink">Frequently Asked Questions</h2>
      <Accordion type="single" collapsible className="w-full">
        {faqs.map((f, i) => (
          <AccordionItem key={i} value={`item-${i}`}>
            <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
            <AccordionContent className="text-neutral-700">{f.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);

const Footer = () => (
  <footer className="py-12 will-reveal" style={{ backgroundColor: BRAND.dark }}>
    <div className="container mx-auto max-w-7xl px-3 sm:px-4">
      <div className="grid md:grid-cols-4 gap-6 text-white/80">
        <div>
          <div className="font-semibold mb-2 text-gradient-pink">AI Use-Case Validator</div>
          <div className="text-sm text-white/60">Built in India. Focused on practical AI compliance.</div>
        </div>
        <div>
          <div className="font-medium mb-2">Product</div>
          <ul className="space-y-1 text-white/60">
            <li><a href="#features" className="hover:underline">Features</a></li>
            <li><a href="#pricing" className="hover:underline">Pricing</a></li>
          </ul>
        </div>
        <div>
          <div className="font-medium mb-2">Company</div>
          <ul className="space-y-1 text-white/60">
            <li><a className="hover:underline">Docs</a></li>
            <li><a className="hover:underline">Contact</a></li>
          </ul>
        </div>
        <div>
          <div className="font-medium mb-2">Legal</div>
          <ul className="space-y-1 text-white/60">
            <li><a className="hover:underline">Terms</a></li>
            <li><a className="hover:underline">Privacy</a></li>
          </ul>
        </div>
      </div>
      <Separator className="my-8 opacity-20" />
      <div className="text-white/50 text-sm">© {new Date().getFullYear()} AI Use-Case Validator. All rights reserved.</div>
    </div>
  </footer>
);

function verdictFromDescription(desc) {
  const d = (desc || "").toLowerCase();
  if (d.includes("biometric") || d.includes("surveillance") || d.includes("face") || d.includes("emotion")) return "Prohibited";
  if (d.includes("health") || d.includes("finance") || d.includes("children") || d.includes("employment")) return "Risky";
  return "Allowed";
}

const ValidatorInline = () => {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [dataTypes, setDataTypes] = useState("");
  const [result, setResult] = useState(null);

  const submit = () => {
    if (!title || !desc) {
      toast.error("Please add a title and description");
      return;
    }
    const status = verdictFromDescription(desc);
    const rationale =
      status === "Prohibited"
        ? "Your use-case likely falls under prohibited practices (e.g., biometric categorization, emotion inference)."
        : status === "Risky"
        ? "This is likely a high-risk system. Implement risk management, data governance, and human oversight."
        : "Low-risk use-case. Follow transparency and basic safety practices.";
    const payload = { id: Date.now(), title, desc, dataTypes, status, rationale };
    setResult(payload);
    try {
      const prev = JSON.parse(localStorage.getItem("validator_submissions") || "[]");
      prev.unshift(payload);
      localStorage.setItem("validator_submissions", JSON.stringify(prev.slice(0, 10)));
    } catch (e) {}
    toast.success("Instant verdict ready");
  };

  useEffect(() => {
    const openIfHash = () => {
      if (window.location.hash === "#validator") setOpen(true);
    };
    openIfHash();
    window.addEventListener("hashchange", openIfHash);
    return () => window.removeEventListener("hashchange", openIfHash);
  }, []);

  return (
    <section id="validator" className="bg-white will-reveal scroll-mt-24">
      <div className="container mx-auto max-w-7xl px-3 sm:px-4 py-10">
        <Card className="border-violet-200/60">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span className="text-gradient-pink">Free Validator</span>
              <Button onClick={() => setOpen((s) => !s)} className="rounded-full text-white" style={{ backgroundColor: BRAND.violet }}>
                {open ? "Hide" : "Open"}
              </Button>
            </CardTitle>
          </CardHeader>
          {open && (
            <CardContent className="grid md:grid-cols-2 gap-6">
              <div>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="title">Use-case title</Label>
                    <Input id="title" placeholder="e.g., Loan approval assistant" value={title} onChange={(e) => setTitle(e.target.value)} />
                  </div>
                  <div>
                    <Label htmlFor="desc">Describe your AI</Label>
                    <Textarea id="desc" rows={5} placeholder="Who are the users? What data do you use? What decisions are made?" value={desc} onChange={(e) => setDesc(e.target.value)} />
                  </div>
                  <div>
                    <Label htmlFor="data">Data types</Label>
                    <Input id="data" placeholder="PII, health, biometrics, location..." value={dataTypes} onChange={(e) => setDataTypes(e.target.value)} />
                  </div>
                  <Button onClick={submit} className="rounded-full text-white" style={{ backgroundColor: BRAND.violet }}>Validate Now</Button>
                </div>
              </div>
              <div>
                <div className="rounded-xl border border-neutral-200 p-4 bg-white/70">
                  <div className="flex items-center justify-between">
                    <div className="font-medium">Instant verdict</div>
                    {result && <StatusPill status={result.status} />}
                  </div>
                  <Separator className="my-4" />
                  {!result ? (
                    <div className="text-neutral-500 text-sm">Submit your use-case to see risk class, rationale, and safeguards.</div>
                  ) : (
                    <div>
                      <div className="text-sm text-neutral-600 mb-2">{result.title}</div>
                      <div className="text-sm text-neutral-700 mb-3">{result.rationale}</div>
                      <div className="text-xs text-neutral-500">Suggested next steps:</div>
                      <ul className="list-disc pl-5 text-sm text-neutral-700 space-y-1 mt-1">
                        {result.status === "Allowed" && ["Document model purpose and limitations", "Share transparency notice", "Monitor and iterate"].map((t) => <li key={t}>{t}</li>)}
                        {result.status === "Risky" && ["Add human oversight gates", "Maintain risk management file", "Run bias and robustness tests"].map((t) => <li key={t}>{t}</li>)}
                        {result.status === "Prohibited" && ["Re-scope the use-case to a permitted purpose", "Remove prohibited practices", "Consult legal"].map((t) => <li key={t}>{t}</li>)}
                      </ul>
                      <div className="mt-4 flex items-center gap-2">
                        <Button variant="outline" className="rounded-full" onClick={() => toast.info("PDF export is mocked for now.")}>Export PDF</Button>
                        <Button variant="outline" className="rounded-full">View Checklist</Button>
                      </div>
                    </div>
                  )}
                </div>
                <div className="mt-3 text-xs text-neutral-500">Note: This is a mocked preview. No backend calls yet.</div>
              </div>
            </CardContent>
          )}
        </Card>
      </div>
    </section>
  );
};

export default function LandingPage() {
  const [demoOpen, setDemoOpen] = useState(false);

  // Scroll reveal handler
  useEffect(() => {
    const els = document.querySelectorAll(".will-reveal");
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal-in");
        } else {
          entry.target.classList.remove("reveal-in");
        }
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

      <LogosStrip />

      <ValidatorInline />

      <CoreFeatures />

      <WhyUs />

      <HowItWorks />

      <SocialProof />

      <Pricing />

      <FAQSection />

      <Footer />

      <Dialog open={demoOpen} onOpenChange={setDemoOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Book a Demo</DialogTitle>
          </DialogHeader>
          <form onSubmit={submitDemo} className="space-y-4">
            <div>
              <Label htmlFor="name">Name</Label>
              <Input id="name" name="name" placeholder="Your name" required />
            </div>
            <div>
              <Label htmlFor="email">Work Email</Label>
              <Input id="email" name="email" type="email" placeholder="you@company.com" required />
            </div>
            <div>
              <Label htmlFor="company">Company</Label>
              <Input id="company" name="company" placeholder="Company" />
            </div>
            <div>
              <Label htmlFor="notes">Notes</Label>
              <Textarea id="notes" name="notes" placeholder="What would you like to see?" />
            </div>
            <div className="flex items-center justify-end gap-2 pt-2">
              <Button type="button" variant="outline" onClick={() => setDemoOpen(false)}>Cancel</Button>
              <Button type="submit" className="text-white" style={{ backgroundColor: BRAND.violet }}>Submit</Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}