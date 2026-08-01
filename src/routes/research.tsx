import { createFileRoute } from "@tanstack/react-router";
import { useState, useRef, type ReactNode } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  Microscope,
  Dna,
  Activity,
  Globe,
  Beaker,
} from "lucide-react";

export const Route = createFileRoute("/research")({
  component: ResearchPage,
  head: () => ({
    meta: [
      { title: "Clinical Research & Scientific Publications — COSDVL Dermatology" },
      {
        name: "description",
        content:
          "COSDVL clinical research protocols, double-blind trials, active cosmetic molecule discovery, barrier repair studies, and peer-reviewed dermatological research.",
      },
      {
        name: "keywords",
        content:
          "COSDVL, COSDVL Research, COSDVL Clinical Research, Dermatology Trials India, Barrier Repair Study, Active Skincare Molecules R&D, Double Blind Dermatology Studies",
      },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
      { property: "og:site_name", content: "COSDVL Pharmaceuticals" },
      { property: "og:title", content: "Clinical Research & Scientific Publications — COSDVL" },
      {
        property: "og:description",
        content: "Explore scientific research protocols, clinical trials, and active formulation science guiding COSDVL.",
      },
      { property: "og:url", content: "https://cosdvl.com/research" },
      { property: "og:image", content: "https://cosdvl.com/COSDVL%20LOGO.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "COSDVL Dermatology Research & Publications" },
      {
        name: "twitter:description",
        content: "Scientific innovation, clinical trial protocols, and bio-compatible active formulation research.",
      },
      { name: "twitter:image", content: "https://cosdvl.com/COSDVL%20LOGO.png" },
    ],
    links: [{ rel: "canonical", href: "https://cosdvl.com/research" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "MedicalWebPage",
          "name": "COSDVL Dermatology Clinical Research & Publications",
          "url": "https://cosdvl.com/research",
          "publisher": {
            "@type": "Organization",
            "name": "COSDVL Pharmaceuticals Pvt. Ltd.",
            "logo": "https://cosdvl.com/COSDVL%20LOGO.png"
          }
        })
      }
    ]
  }),
});

function Reveal({
  children,
  delay = 0,
  y = 24,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.95, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const TIMELINE_STEPS = [
  {
    phase: "01",
    title: "Molecular Discovery",
    duration: "Month 1 – 6",
    icon: Microscope,
    summary: "Isolating high-potency bio-actives and botanical compounds.",
    details:
      "Our research begins with searching for molecular compounds that exhibit therapeutic potential. We screen botanical extracts and synthetic molecules for their molecular stability, purity index, and capability to interface with human epidermal cells without inducing inflammatory feedback loops.",
    metric: "10,000+ compounds screened annually",
  },
  {
    phase: "02",
    title: "Synergistic Compounding",
    duration: "Month 7 – 12",
    icon: Beaker,
    summary: "Formulating active molecules in lipid-balanced networks.",
    details:
      "Isolated actives are paired to examine synergistic potency. We utilize state-of-the-art laboratory equipment to create emulsions combining lipophilic and hydrophilic actives. Our focus is preserving molecules from oxidising, ensuring stable performance in consumer containers.",
    metric: "pH equilibrium window: 4.8 – 5.3",
  },
  {
    phase: "03",
    title: "Biocompatibility Assays",
    duration: "Month 13 – 18",
    icon: Dna,
    summary: "Simulating epidermal absorption and cellular tolerance.",
    details:
      "We run in vitro tests utilising 3D reconstructed human epidermis models. We examine how deeply formulations penetrate the stratum corneum, whether they integrate within the lipid lamellae, and verify cellular safety indexes before moving to human participant validation.",
    metric: "99.8% cell viability threshold",
  },
  {
    phase: "04",
    title: "Clinical Trials & Peer Review",
    duration: "Month 19 – 30",
    icon: Activity,
    summary: "Double-blind studies evaluating real-world safety and efficacy.",
    details:
      "In cooperation with leading dermatological departments, we execute randomized, double-blind trials. Efficacy metrics like moisture content, wrinkle depth, hyperpigmentation reduction, and skin barrier TEWL rates are verified using cutometry and visual scanning.",
    metric: "Minimum 8-week testing protocols",
  },
  {
    phase: "05",
    title: "Medical Community Integration",
    duration: "Continuous",
    icon: Globe,
    summary: "Publishing data and distributing formulas to clinicians.",
    details:
      "Once clinical validation is obtained, research results are published in international dermatological journals. The resulting formulas are manufactured under GMP compliance and made available to clinical partners, doctors, and hospitals globally.",
    metric: "Trusted by 1,000+ medical experts",
  },
];



function ResearchPage() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <div className="bg-[#FAFAF8] text-[#0B1629] min-h-screen pt-20 md:pt-24 overflow-x-hidden">

      {/* ─── Hero ─── */}
      <section className="relative pt-28 sm:pt-40 md:pt-52 pb-16 md:pb-24 px-6 md:px-10">
        <div className="mx-auto max-w-[1400px]">
          <Reveal>
            <p className="eyebrow mb-5">Science Center</p>
          </Reveal>
          <Reveal delay={0.06}>
            <h1
              className="font-display font-light text-[#0B1629] leading-[1.05] text-balance max-w-5xl"
              style={{ fontSize: "clamp(2.75rem, 6.5vw, 6rem)" }}
            >
              Evidence over promise.
              <br />
              <em className="italic text-[#2B5BA8]" style={{ fontWeight: 300 }}>
                Science in every drop.
              </em>
            </h1>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-8 text-[#445571] max-w-2xl leading-[1.85] text-[15.5px] font-light">
              At COSDVL, we reject marketing gimmicks. Our research lab operates on a strict
              scientific creed: synthesising pharmaceutical-grade active molecules that are
              clinically proven to restore, defend, and enlighten the skin.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ─── Philosophy Section ─── */}
      <section className="py-20 px-6 md:px-10 bg-white border-y border-[#E4E4E0]/50">
        <div className="mx-auto max-w-[1400px] grid md:grid-cols-12 gap-14 items-start">
          <div className="md:col-span-5">
            <Reveal>
              <h2
                className="font-display font-light text-[#0B1629] leading-[1.06]"
                style={{ fontSize: "clamp(1.75rem, 3vw, 2.5rem)" }}
              >
                Our Molecular Philosophy
              </h2>
              <blockquote className="mt-8 border-l-2 border-[#2B5BA8]/30 pl-6">
                <p className="pull-quote text-[1.05rem] text-[#445571]">
                  "The skin is a complex, responsive biological canvas. We do not cover it;
                  we study its chemistry, offering biological building blocks it recognises."
                </p>
              </blockquote>
            </Reveal>
          </div>
          <div className="md:col-span-7 md:pl-10 space-y-5 text-[#445571] text-[15px] leading-[1.9] font-light">
            <Reveal delay={0.1}>
              <p>
                Our laboratory is focused on biomimetic chemistry. By formulating with ingredients
                that copy the skin's natural cellular constituents — such as ceramides, cholesterol,
                and essential fatty acids — we achieve optimal absorption levels without disrupting
                the delicate stratum corneum barrier.
              </p>
              <p className="mt-5">
                We believe that pH stability is critical. While high-acid active peels show quick
                surface peeling, they often destroy the skin's acid mantle, inviting environmental
                micro-irritations. COSDVL designs formulas that deliver results gradually,
                respecting the natural skin renewal cycle (typically 28 days).
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ─── R&D Innovation Timeline ─── */}
      <section className="py-28 md:py-44 px-6 md:px-10 bg-[#FAFAF8]">
        <div className="mx-auto max-w-[1400px]">
          <Reveal>
            <p className="eyebrow-brand mb-5">Research Workflow</p>
            <h2
              className="font-display font-light text-[#0B1629] mb-16"
              style={{ fontSize: "clamp(2rem, 4vw, 3.25rem)" }}
            >
              The Path of Innovation
            </h2>
          </Reveal>

          <div className="grid lg:grid-cols-12 gap-10 items-start">
            {/* Timeline Tabs */}
            <div className="lg:col-span-5 space-y-2">
              {TIMELINE_STEPS.map((step, idx) => {
                const isSelected = activeStep === idx;
                return (
                  <Reveal key={step.phase} delay={idx * 0.05}>
                    <button
                      onClick={() => setActiveStep(idx)}
                      className={`w-full flex items-center gap-5 p-5 text-left border transition-all duration-300 ${
                        isSelected
                          ? "bg-white border-[#2B5BA8]/30 shadow-[var(--shadow-sm)]"
                          : "border-[#E4E4E0]/60 bg-transparent hover:border-[#0B1629]/20 hover:bg-white/50"
                      }`}
                    >
                      {/* Phase number */}
                      <span
                        className={`font-mono text-[11px] font-bold flex-shrink-0 ${
                          isSelected ? "text-[#2B5BA8]" : "text-[#445571]/40"
                        }`}
                      >
                        {step.phase}
                      </span>
                      <div>
                        <h4 className="text-[12.5px] font-semibold uppercase tracking-[0.06em] text-[#0B1629]">
                          {step.title}
                        </h4>
                        <p className="text-[11px] text-[#445571]/60 mt-0.5 font-light">{step.duration}</p>
                      </div>
                      {/* Active indicator */}
                      {isSelected && (
                        <div className="ml-auto flex-shrink-0 h-1.5 w-1.5 rounded-full bg-[#2B5BA8]" />
                      )}
                    </button>
                  </Reveal>
                );
              })}
            </div>

            {/* Detail Panel */}
            <div className="lg:col-span-7 bg-white border border-[#E4E4E0]/60 p-8 md:p-12 min-h-[420px] flex flex-col justify-between shadow-[var(--shadow-sm)]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  {/* Phase label */}
                  <span className="text-[10px] tracking-[0.25em] font-bold uppercase text-[#2B5BA8]">
                    Phase {TIMELINE_STEPS[activeStep].phase} · {TIMELINE_STEPS[activeStep].duration}
                  </span>
                  <h3
                    className="font-display font-medium text-[#0B1629] mt-3 mb-6 leading-snug"
                    style={{ fontSize: "clamp(1.5rem, 2.5vw, 2rem)" }}
                  >
                    {TIMELINE_STEPS[activeStep].title}
                  </h3>
                  <p className="text-[#445571] text-[14.5px] leading-[1.9] mb-8 font-light">
                    {TIMELINE_STEPS[activeStep].details}
                  </p>

                  {/* Metric callout */}
                  <div className="bg-[#FAFAF8] border border-[#E4E4E0]/60 p-5 flex items-center justify-between gap-4">
                    <div>
                      <span className="text-[9.5px] uppercase text-[#445571]/50 tracking-[0.18em] font-semibold block mb-1">
                        Key Metric
                      </span>
                      <span
                        className="font-display font-medium text-[#0B1629]"
                        style={{ fontSize: "1.125rem" }}
                      >
                        {TIMELINE_STEPS[activeStep].metric}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Step navigation */}
              <div className="mt-8 flex items-center gap-2">
                {TIMELINE_STEPS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveStep(i)}
                    className={`h-1 transition-all duration-300 ${
                      i === activeStep ? "w-8 bg-[#2B5BA8]" : "w-4 bg-[#E4E4E0] hover:bg-[#0B1629]/20"
                    }`}
                    aria-label={`Go to step ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Formulation Manifesto ─── */}
      <section className="py-24 px-6 md:px-10 bg-white border-y border-[#E4E4E0]/50">
        <div className="mx-auto max-w-[1400px] grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <Reveal>
              <p className="eyebrow mb-5">Advanced Formulation</p>
              <h2
                className="font-display font-light text-[#0B1629] mb-8 leading-[1.06]"
                style={{ fontSize: "clamp(1.875rem, 3.5vw, 3rem)" }}
              >
                Achieving Lamellar Phase Biocompatibility
              </h2>
              <div className="space-y-5 text-[#445571] text-[14.5px] leading-[1.9] font-light">
                <p>
                  Most conventional creams contain unordered spherical lipid droplets suspended in
                  water. These formulas tend to rest superficially on top of the skin, offering only
                  short-lived surface-level hydration.
                </p>
                <p>
                  COSDVL formulations are built on a lamellar structure that mimics the lipid matrix
                  of human skin. By aligning ceramides, cholesterol, and fatty acids into
                  microscopic sheet-like layers, we create a carrier network that naturally
                  integrates with the intercellular space of the stratum corneum.
                </p>
              </div>
            </Reveal>
          </div>
          <div className="bg-[#FAFAF8] border border-[#E4E4E0]/60 p-8 md:p-10">
            <Reveal delay={0.1}>
              <h3
                className="font-display font-medium text-[#0B1629] mb-8"
                style={{ fontSize: "1.375rem" }}
              >
                Our Formulation Manifesto
              </h3>
              <ul className="space-y-7">
                {[
                  {
                    t: "Biomimetic Actives Only",
                    c: "We omit petrochemical oils, silicones, and artificial fillers that form an occlusive plastic film on the skin.",
                  },
                  {
                    t: "Synergistic Concentration",
                    c: "Actives are incorporated at peer-reviewed therapeutic strengths — not too low to be useless, and not too high to trigger irritation.",
                  },
                  {
                    t: "Sustained Release Delivery",
                    c: "Utilising lipid-encapsulation techniques to deliver active molecules slowly over 12 to 24 hours, preventing dermal overload.",
                  },
                ].map((item, idx) => (
                  <li key={idx} className="flex gap-5 border-t border-[#E4E4E0]/60 pt-7 first:border-0 first:pt-0">
                    <span className="font-mono text-[11px] text-[#2B5BA8] font-bold flex-shrink-0 mt-0.5">
                      0{idx + 1}
                    </span>
                    <div>
                      <h4 className="text-[12.5px] font-semibold uppercase tracking-[0.07em] text-[#0B1629] mb-2">
                        {item.t}
                      </h4>
                      <p className="text-[13.5px] text-[#445571] leading-[1.85] font-light">{item.c}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>


    </div>
  );
}
