import { createFileRoute } from "@tanstack/react-router";
import { useState, useRef, type ReactNode } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  Microscope,
  Dna,
  ShieldAlert,
  Flame,
  Activity,
  Brain,
  Globe,
  Leaf,
  Sparkles,
  ArrowRight,
  BookOpen,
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
          "COSDVL Clinical Research, Dermatology Trials India, Barrier Repair Study, Active Skincare Molecules R&D, Double Blind Dermatology Studies",
      },
      { property: "og:title", content: "Clinical Research & Scientific Publications — COSDVL" },
      {
        property: "og:description",
        content: "Explore scientific research protocols, clinical trials, and active formulation science guiding COSDVL.",
      },
      { property: "og:url", content: "https://cosdvl-final.vercel.app/research" },
      { property: "og:image", content: "https://cosdvl-final.vercel.app/COSDVL%20LOGO.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "COSDVL Dermatology Research & Publications" },
      {
        name: "twitter:description",
        content: "Scientific innovation, clinical trial protocols, and bio-compatible active formulation research.",
      },
    ],
    links: [{ rel: "canonical", href: "https://cosdvl-final.vercel.app/research" }],
  }),
});

function Reveal({
  children,
  delay = 0,
  y = 28,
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
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Timeline Steps data
const TIMELINE_STEPS = [
  {
    phase: "01",
    title: "Molecular Discovery",
    duration: "Month 1 - 6",
    icon: Microscope,
    summary: "Isolating high-potency bio-actives and botanical compounds.",
    details:
      "Our research begins with searching for molecular compounds that exhibit therapeutic potential. We screen botanical extracts and synthetic molecules for their molecular stability, purity index, and capability to interface with human epidermal cells without inducing inflammatory feedback loop.",
    metric: "10,000+ compounds screened annually",
  },
  {
    phase: "02",
    title: "Synergistic Compounding",
    duration: "Month 7 - 12",
    icon: Beaker,
    summary: "Formulating active molecules in lipid-balanced networks.",
    details:
      "Isolated actives are paired to examine synergistic potency. We utilize state-of-the-art laboratory equipment to create emulsions combining lipophilic and hydrophilic actives. Our focus is preserving molecules from oxidizing, ensuring stable performance in consumer containers.",
    metric: "pH equilibrium window: 4.8 - 5.3",
  },
  {
    phase: "03",
    title: "Biocompatibility Assays",
    duration: "Month 13 - 18",
    icon: Dna,
    summary: "Simulating epidermal absorption and cellular tolerance.",
    details:
      "We run in vitro tests utilizing 3D reconstructed human epidermis models. We examine how deeply formulations penetrate the stratum corneum, whether they integrate within the lipid lamellae, and verify cellular safety indexes before moving to human participant validation.",
    metric: "99.8% cell viability threshold",
  },
  {
    phase: "04",
    title: "Clinical Trials & Peer Review",
    duration: "Month 19 - 30",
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

const FUTURE_PROJECTS = [
  {
    icon: Brain,
    title: "Epigenetic Regulation",
    desc: "Researching microRNA compounds and peptide sequences that actively target skin cellular aging markers, promoting cellular regeneration and structural protein repair from within.",
  },
  {
    icon: Sparkles,
    title: "Microbiome Bio-Balance",
    desc: "Developing next-generation prebiotics and postbiotics to reinforce the skin's microbial ecosystem, mitigating inflammatory responses associated with acne and eczema.",
  },
  {
    icon: Leaf,
    title: "Eco-Sustainable Green Chemistry",
    desc: "Pioneering green extraction techniques using non-toxic solvents and bio-fermentation methods to yield extremely pure active ingredients with zero environmental footprints.",
  },
  {
    icon: BookOpen,
    title: "AI formulation Optimizers",
    desc: "Utilizing deep learning models to predict emulsion stability and cellular absorption profiles, slashing formulation lead times and discovering optimized ingredient pairings.",
  },
];

function ResearchPage() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <div className="bg-canvas text-ink min-h-screen pt-20 md:pt-24 overflow-x-hidden">
      {/* Hero Header */}
      <section className="relative pt-32 pb-20 px-6 md:px-10">
        <div className="mx-auto max-w-[1400px]">
          <Reveal>
            <p className="eyebrow mb-6">Science Center</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-ink leading-[1.05]">
              Evidence Over Promise.
              <br />
              <span className="italic text-brand">Science In Every Drop.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 text-ink-soft max-w-2xl leading-relaxed text-sm md:text-base">
              At COSDVL, we reject marketing gimmicks. Our research lab operates on a strict
              scientific creed: synthesizing pharmaceutical-grade active molecules that are
              clinically proven to restore, defend, and enlighten the skin.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Editorial Philosophy Section */}
      <section className="py-24 px-6 md:px-10 bg-white border-y border-line">
        <div className="mx-auto max-w-[1400px] grid md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-5">
            <Reveal>
              <h2 className="font-display text-4xl md:text-5xl text-ink leading-tight">
                Our Molecular Philosophy
              </h2>
              <p className="mt-6 text-brand italic font-display text-lg md:text-xl">
                "The skin is a complex, responsive biological canvas. We do not cover it; we study
                its chemistry, offering biological building blocks it recognizes."
              </p>
            </Reveal>
          </div>
          <div className="md:col-span-7 md:pl-10 space-y-6 text-ink-soft text-sm md:text-base leading-relaxed">
            <Reveal delay={0.1}>
              <p>
                Our laboratory is focused on biomimetic chemistry. By formulating with ingredients
                that copy the skin's natural cellular constituents—such as ceramides, cholesterol,
                and essential fatty acids—we achieve optimal absorption levels without disrupting
                the delicate stratum corneum barrier.
              </p>
              <p className="mt-4">
                We believe that pH stability is critical. While high-acid active peels show quick
                surface peeling, they often destroy the skin's acid mantle, inviting environmental
                micro-irritations. COSDVL designs formulas that deliver results gradually,
                respecting the natural skin renewal cycle (typically 28 days).
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* R&D Innovation Timeline */}
      <section className="py-32 px-6 md:px-10 bg-canvas">
        <div className="mx-auto max-w-[1400px]">
          <Reveal>
            <p className="eyebrow mb-6">Our Workflow</p>
            <h2 className="font-display text-3xl md:text-5xl text-ink mb-16">
              The Path of Innovation
            </h2>
          </Reveal>

          {/* Grid Layout for Timeline */}
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            {/* Timeline Tabs */}
            <div className="lg:col-span-5 space-y-3">
              {TIMELINE_STEPS.map((step, idx) => {
                const Icon = step.icon;
                const isSelected = activeStep === idx;
                return (
                  <Reveal key={step.phase} delay={idx * 0.05}>
                    <button
                      onClick={() => setActiveStep(idx)}
                      className={`w-full flex items-center gap-6 p-6 rounded-sm text-left border transition-all duration-300 ${
                        isSelected
                          ? "bg-white border-brand shadow-[0_8px_30px_rgba(0,0,0,0.04)]"
                          : "border-line bg-transparent hover:border-ink-soft"
                      }`}
                    >
                      <span
                        className={`font-mono text-xs font-semibold ${
                          isSelected ? "text-brand" : "text-ink-soft"
                        }`}
                      >
                        {step.phase}
                      </span>
                      <div className="h-10 w-10 rounded-full bg-neutral-100 flex items-center justify-center text-ink flex-shrink-0">
                        <Icon
                          className={`h-5 w-5 ${isSelected ? "text-brand" : "text-ink-soft"}`}
                        />
                      </div>
                      <div>
                        <h4 className="font-semibold text-xs uppercase tracking-wider text-ink">
                          {step.title}
                        </h4>
                        <p className="text-[11px] text-ink-soft mt-0.5">{step.duration}</p>
                      </div>
                    </button>
                  </Reveal>
                );
              })}
            </div>

            {/* Timeline Detail Content */}
            <div className="lg:col-span-7 bg-white border border-line p-8 md:p-12 rounded-sm shadow-[0_10px_40px_rgba(0,0,0,0.02)] min-h-[420px] flex flex-col justify-between">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                >
                  <span className="text-[10px] tracking-[0.25em] font-semibold uppercase text-brand">
                    Phase {TIMELINE_STEPS[activeStep].phase} //{" "}
                    {TIMELINE_STEPS[activeStep].duration}
                  </span>
                  <h3 className="font-display text-2xl md:text-3xl text-ink mt-3 mb-6">
                    {TIMELINE_STEPS[activeStep].title}
                  </h3>
                  <p className="text-ink-soft text-sm leading-relaxed mb-8">
                    {TIMELINE_STEPS[activeStep].details}
                  </p>

                  <div className="bg-canvas border border-line p-5 rounded-sm flex items-center justify-between gap-4">
                    <div>
                      <span className="text-[10px] uppercase text-ink-soft tracking-wider block">
                        Key Metric
                      </span>
                      <span className="font-display font-medium text-ink text-sm md:text-base">
                        {TIMELINE_STEPS[activeStep].metric}
                      </span>
                    </div>
                    <div className="bg-brand/10 p-3 rounded-full text-brand">
                      {(() => {
                        const Icon = TIMELINE_STEPS[activeStep].icon;
                        return <Icon className="h-5 w-5" />;
                      })()}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Chemistry & Synergy Details */}
      <section className="py-24 px-6 md:px-10 bg-white">
        <div className="mx-auto max-w-[1400px] grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <Reveal>
              <p className="eyebrow mb-6">Advanced Formulation</p>
              <h2 className="font-display text-4xl md:text-5xl text-ink mb-8 leading-tight">
                Achieving Lamellar Phase Biocompatibility
              </h2>
              <div className="space-y-6 text-ink-soft text-sm md:text-base leading-relaxed">
                <p>
                  Most conventional creams contain unordered spherical lipid droplets suspended in
                  water. These formulas tend to rest superficially on top of the skin, offering only
                  short-lived surface-level hydration.
                </p>
                <p>
                  COSDVL formulations are built on a lamellar structure that mimics the lipid matrix
                  of human skin. By aligning ceramides, cholesterol, and fatty acids into
                  microscopic sheet-like layers, we create a carrier network that naturally
                  integrates with the intercellular space of the stratum corneum, locking in
                  moisture and accelerating cellular repair.
                </p>
              </div>
            </Reveal>
          </div>
          <div className="relative border border-line p-8 md:p-12 rounded-sm bg-canvas overflow-hidden">
            {/* Background design grids */}
            <div className="absolute right-0 top-0 h-40 w-40 opacity-5 pointer-events-none">
              <svg viewBox="0 0 100 100" className="h-full w-full stroke-current text-ink">
                <circle cx="50" cy="50" r="40" fill="none" strokeWidth="1" />
                <line x1="10" y1="50" x2="90" y2="50" />
                <line x1="50" y1="10" x2="50" y2="90" />
              </svg>
            </div>

            <Reveal delay={0.1}>
              <h3 className="font-display text-xl text-ink mb-6">Our Formulation Manifesto</h3>
              <ul className="space-y-6">
                {[
                  {
                    t: "Biomimetic Actives Only",
                    c: "We omit petrochemical oils, silicones, and artificial fillers that form an occlusive plastic film on the skin.",
                  },
                  {
                    t: "Synergistic Concentration",
                    c: "Actives are incorporated at peer-reviewed therapeutic strengths—not too low to be useless, and not too high to trigger irritation.",
                  },
                  {
                    t: "Sustained Release Delivery",
                    c: "Utilizing lipid-encapsulation techniques to deliver active molecules slowly over 12 to 24 hours, preventing dermal overload.",
                  },
                ].map((item, idx) => (
                  <li key={idx} className="flex gap-4">
                    <span className="font-mono text-xs text-brand font-semibold pt-1">
                      0{idx + 1}
                    </span>
                    <div>
                      <h4 className="font-semibold text-xs uppercase tracking-wider text-ink">
                        {item.t}
                      </h4>
                      <p className="text-[12px] text-ink-soft mt-1 leading-relaxed">{item.c}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Future Initiatives Grid */}
      <section className="py-32 px-6 md:px-10 bg-canvas border-t border-line">
        <div className="mx-auto max-w-[1400px]">
          <Reveal>
            <div className="max-w-3xl mb-20">
              <p className="eyebrow mb-6">Looking Ahead</p>
              <h2 className="font-display text-4xl md:text-6xl text-ink leading-tight">
                Future Research Initiatives
              </h2>
              <p className="text-ink-soft text-sm md:text-base mt-4 leading-relaxed">
                Innovation never rests. Our researchers are currently investigating these pioneering
                frontiers of dermatology to solve next-decade skin health challenges.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-6 md:gap-8 md:grid-cols-2">
            {FUTURE_PROJECTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 0.05}>
                  <div className="bg-white border border-line p-8 rounded-sm hover:border-brand transition-colors duration-300 h-full flex flex-col justify-between group">
                    <div>
                      <div className="h-12 w-12 rounded-full bg-canvas flex items-center justify-center text-brand mb-6 transition-transform duration-500 group-hover:-translate-y-1">
                        <Icon className="h-5 w-5" strokeWidth={1.5} />
                      </div>
                      <h3 className="font-display text-xl md:text-2xl text-ink mb-4">
                        {item.title}
                      </h3>
                      <p className="text-ink-soft text-xs leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
