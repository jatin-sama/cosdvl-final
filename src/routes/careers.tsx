import { createFileRoute } from "@tanstack/react-router";
import { useState, useRef, type ReactNode } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  ArrowRight,
  Mail,
  Microscope,
  TrendingUp,
  Users,
  Heart,
  ChevronDown,
  CheckCircle2,
  Send,
} from "lucide-react";

export const Route = createFileRoute("/careers")({
  component: CareersPage,
  head: () => ({
    meta: [
      { title: "Pharmaceutical & Dermatology Careers — COSDVL" },
      {
        name: "description",
        content:
          "Build your career at COSDVL Pharmaceuticals Pvt. Ltd. Explore pharmaceutical R&D, clinical trial management, medical representation, and regulatory affairs jobs in Mumbai.",
      },
      {
        name: "keywords",
        content:
          "COSDVL, COSDVL Careers, COSDVL Jobs, Pharma Jobs Mumbai, Dermatology Scientist Jobs, Medical Representative Opportunities Thane, Cosmetic Formulation Jobs India",
      },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
      { property: "og:site_name", content: "COSDVL Pharmaceuticals" },
      { property: "og:title", content: "Pharmaceutical & Dermatology Careers — COSDVL" },
      {
        property: "og:description",
        content: "Explore careers in pharmaceutical formulation, clinical trials, medical sales & dermatology innovation.",
      },
      { property: "og:url", content: "https://cosdvl.com/careers" },
      { property: "og:image", content: "https://cosdvl.com/COSDVL%20LOGO.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "COSDVL Pharmaceutical Careers" },
      {
        name: "twitter:description",
        content: "Explore careers in pharmaceutical formulation, clinical trials, medical sales & dermatology innovation.",
      },
      { name: "twitter:image", content: "https://cosdvl.com/COSDVL%20LOGO.png" },
    ],
    links: [{ rel: "canonical", href: "https://cosdvl.com/careers" }],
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
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// 1. Why Work With Us Data
const WHY_WORK_WITH_US = [
  {
    icon: Microscope,
    title: "Research & Innovation",
    desc: "Work alongside leading scientists and dermatologists in developing evidence-based pharmaceutical formulations.",
  },
  {
    icon: TrendingUp,
    title: "Career Growth",
    desc: "Continuous professional development, mentorship programs, and clear pathways for career advancement.",
  },
  {
    icon: Users,
    title: "Collaborative Culture",
    desc: "A supportive, inclusive environment built on mutual respect, intellectual rigor, and shared scientific passion.",
  },
  {
    icon: Heart,
    title: "Meaningful Impact",
    desc: "Improve patient well-being and confidence worldwide through high-efficacy dermatological care.",
  },
];

// 2. Areas of Interest Data (Departments/Roles)
const AREAS_OF_INTEREST = [
  {
    name: "Research & Development",
    desc: "Formulation chemistry, active ingredient testing, and topical delivery innovation.",
  },
  {
    name: "Quality Assurance",
    desc: "Ensuring strict adherence to global cGMP standards and pharmaceutical compliance.",
  },
  {
    name: "Quality Control",
    desc: "Analytical testing, batch stability validation, and raw material qualification.",
  },
  {
    name: "Production",
    desc: "Precision pharmaceutical manufacturing, cleanroom operations, and packaging.",
  },
  {
    name: "Regulatory Affairs",
    desc: "Dossier compilation, licensing, and compliance management with global health authorities.",
  },
  {
    name: "Marketing",
    desc: "Brand strategy, clinical communications, and scientific product positioning.",
  },
  {
    name: "Sales",
    desc: "Medical liaison, dermatologist relationship management, and clinical detailing.",
  },
  {
    name: "Commercial Operations",
    desc: "Supply chain management, logistics, and institutional distribution networks.",
  },
  {
    name: "Human Resources",
    desc: "Talent acquisition, organizational development, and employee experience.",
  },
  {
    name: "Internships",
    desc: "Rotational learning programs for promising pharmacy, biotechnology, and science graduates.",
  },
];

// 3. Recruitment Timeline Process
const PROCESS_STEPS = [
  {
    number: "01",
    title: "Resume Submission",
    desc: "Send your CV directly to cosdvlpharmaceutical@gmail.com with your area of interest.",
  },
  {
    number: "02",
    title: "Application Review",
    desc: "Our talent acquisition team evaluates your qualifications against emerging team needs.",
  },
  {
    number: "03",
    title: "Interview",
    desc: "Engage in technical and cultural discussions with functional leaders and department heads.",
  },
  {
    number: "04",
    title: "Selection",
    desc: "Successful candidates receive a comprehensive offer and mutual alignment roadmap.",
  },
  {
    number: "05",
    title: "Onboarding",
    desc: "Structured orientation program introducing our science, culture, and operational standards.",
  },
];

// 4. FAQ Data
const FAQS = [
  {
    q: "Do you have current openings?",
    a: "COSDVL Pharmaceuticals does not publish open job vacancies online. We continuously accept spontaneous applications from talented professionals and review them as future opportunities arise.",
  },
  {
    q: "How do I apply?",
    a: "Simply email your CV directly to cosdvlpharmaceutical@gmail.com with your preferred area of interest in the subject line (e.g. 'Application for Research & Development').",
  },
  {
    q: "What resume format is preferred?",
    a: "PDF format is strongly preferred to ensure consistent formatting across all operating systems and devices.",
  },
  {
    q: "How long does the review process take?",
    a: "Our talent acquisition team reviews submitted resumes on a rolling basis. When a relevant opening develops that matches your background, a representative will reach out directly.",
  },
];

function FAQItem({ faq }: { faq: typeof FAQS[0] }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-[16px] bg-white border border-slate-200/80 overflow-hidden transition-all">
      <button
        onClick={() => setOpen(!open)}
        className="w-full p-6 text-left flex items-center justify-between gap-4 focus:outline-none"
      >
        <span className="font-display text-lg text-[#0F172A] font-semibold">{faq.q}</span>
        <span
          className={`grid h-8 w-8 place-items-center rounded-full bg-slate-100 text-[#0F172A] transition-transform duration-300 ${
            open ? "rotate-180 bg-[#0F172A] text-white" : ""
          }`}
        >
          <ChevronDown className="h-4 w-4" />
        </span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div className="px-6 pb-6 pt-2 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
              {faq.a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function CareersPage() {
  const scrollToSubmit = () => {
    const el = document.getElementById("submit-resume");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      window.location.href = "mailto:cosdvlpharmaceutical@gmail.com?subject=General%20Resume%20Submission";
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] antialiased selection:bg-[#0F172A] selection:text-white pt-24 md:pt-32">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50 to-[#F8FAFC] pt-16 md:pt-28 pb-20 md:pb-28 px-6 md:px-10 border-b border-slate-200/80">
        {/* Subtle Background Geometry */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.03]">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="grid-pattern" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#0F172A" strokeWidth="1" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid-pattern)" />
          </svg>
        </div>

        <div className="relative z-10 mx-auto max-w-[1400px]">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 shadow-sm mb-6">
              <ShieldCheck className="h-4 w-4 text-[#0F172A]" />
              <span className="text-xs font-semibold uppercase tracking-widest text-[#0F172A]">
                Corporate Careers
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl text-[#0F172A] tracking-tight leading-[1.08] max-w-4xl text-balance">
              Build Your Career at COSDVL
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-6 text-base sm:text-lg md:text-xl text-slate-600 max-w-2xl leading-relaxed font-normal">
              Join a team dedicated to innovation, quality and advancing dermatological healthcare.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-10">
              <button
                onClick={scrollToSubmit}
                className="inline-flex items-center gap-3 rounded-full bg-[#0F172A] px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-[#0F172A]/10 transition-all duration-300 hover:bg-slate-800 hover:scale-[1.02]"
              >
                Submit Your Resume
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. WHY WORK WITH US SECTION */}
      <section className="py-20 md:py-28 px-6 md:px-10 bg-white border-b border-slate-200/80">
        <div className="mx-auto max-w-[1400px]">
          <Reveal>
            <div className="mb-16 max-w-2xl">
              <p className="eyebrow mb-3 text-brand">Culture & Values</p>
              <h2 className="font-display text-3xl md:text-5xl text-[#0F172A] tracking-tight">
                Why Work With Us
              </h2>
            </div>
          </Reveal>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_WORK_WITH_US.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.05}>
                <div className="p-8 rounded-[20px] bg-[#F8FAFC] border border-slate-200/80 h-full flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                  <div>
                    <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[#0F172A] text-white mb-6">
                      <item.icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-display text-xl text-[#0F172A] mb-3">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. AREAS OF INTEREST SECTION */}
      <section className="py-20 md:py-28 px-6 md:px-10 bg-[#F8FAFC] border-b border-slate-200/80">
        <div className="mx-auto max-w-[1400px]">
          <Reveal>
            <div className="mb-16 max-w-3xl">
              <p className="eyebrow mb-3 text-brand">Functional Areas</p>
              <h2 className="font-display text-3xl md:text-5xl text-[#0F172A] tracking-tight mb-4">
                Areas of Interest
              </h2>
              <p className="text-sm md:text-base text-slate-600 leading-relaxed">
                Explore the operational areas across COSDVL. Select your preferred area when emailing your resume.
              </p>
            </div>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {AREAS_OF_INTEREST.map((area, idx) => {
              const mailtoLink = `mailto:cosdvlpharmaceutical@gmail.com?subject=${encodeURIComponent(
                `Application for ${area.name}`
              )}`;

              return (
                <Reveal key={area.name} delay={(idx % 5) * 0.04}>
                  <div className="group relative flex flex-col justify-between h-full p-7 rounded-[20px] bg-white border border-slate-200/80 shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                    <div>
                      <h3 className="font-display text-lg text-[#0F172A] font-semibold leading-snug group-hover:text-slate-700 transition-colors pt-1">
                        {area.name}
                      </h3>
                      <p className="mt-3 text-xs text-slate-500 leading-relaxed">
                        {area.desc}
                      </p>
                    </div>

                    <div className="mt-8 pt-4 border-t border-slate-100">
                      <a
                        href={mailtoLink}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F172A] hover:text-slate-600 transition-colors group/link"
                      >
                        Email Resume
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/link:translate-x-1" />
                      </a>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. RECRUITMENT PROCESS SECTION */}
      <section className="py-20 md:py-28 px-6 md:px-10 bg-white border-b border-slate-200/80">
        <div className="mx-auto max-w-[1400px]">
          <Reveal>
            <div className="mb-16 text-center max-w-2xl mx-auto">
              <p className="eyebrow mb-3 text-brand">Candidate Journey</p>
              <h2 className="font-display text-3xl md:text-5xl text-[#0F172A] tracking-tight">
                Recruitment Process
              </h2>
            </div>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5 relative">
            {PROCESS_STEPS.map((step, idx) => (
              <Reveal key={step.number} delay={idx * 0.05}>
                <div className="relative p-6 rounded-[20px] bg-[#F8FAFC] border border-slate-200/80 h-full flex flex-col justify-between">
                  <div>
                    <span className="font-display text-3xl font-bold text-slate-300 block mb-4">
                      {step.number}
                    </span>
                    <h3 className="font-display text-lg text-[#0F172A] font-semibold mb-2">
                      {step.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. RESUME SUBMISSION CTA SECTION */}
      <section id="submit-resume" className="py-20 md:py-28 px-6 md:px-10 bg-[#F8FAFC]">
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <div className="rounded-[24px] bg-white p-8 md:p-14 border border-slate-200/90 shadow-xl text-center">
              <div className="inline-flex items-center justify-center h-14 w-14 rounded-full bg-slate-100 text-[#0F172A] mb-6">
                <Send className="h-6 w-6" />
              </div>

              <h2 className="font-display text-3xl md:text-5xl text-[#0F172A] tracking-tight mb-4">
                Submit Your Resume
              </h2>

              <p className="text-sm md:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed mb-8">
                We're always interested in connecting with talented professionals. If your skills align with our future opportunities, we'll reach out when a suitable position becomes available.
              </p>

              {/* Email Badge */}
              <div className="inline-flex items-center gap-2 rounded-xl bg-slate-100 px-5 py-3 text-sm font-semibold text-[#0F172A] border border-slate-200 mb-8">
                <Mail className="h-4 w-4 text-[#0F172A]" />
                <span>cosdvlpharmaceutical@gmail.com</span>
              </div>

              {/* Suggested Email Subjects */}
              <div className="max-w-xl mx-auto bg-[#F8FAFC] rounded-xl p-6 border border-slate-200/80 mb-10 text-left">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
                  Suggested Email Subject Format:
                </p>
                <code className="text-xs font-mono text-[#0F172A] bg-white px-3 py-1.5 rounded border border-slate-200 block mb-3 font-bold">
                  Application for [Department or Position]
                </code>
                <p className="text-xs text-slate-500 mb-2">Examples:</p>
                <ul className="space-y-1.5 text-xs text-slate-700 font-medium">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 flex-shrink-0" />
                    Application for Research & Development
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 flex-shrink-0" />
                    Application for Marketing
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 flex-shrink-0" />
                    Application for Internship
                  </li>
                </ul>
              </div>

              {/* Primary Button */}
              <a
                href="mailto:cosdvlpharmaceutical@gmail.com?subject=Application%20for%20COSDVL%20Pharmaceuticals"
                className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-3 rounded-full bg-[#0F172A] px-10 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#0F172A]/10 transition-all duration-300 hover:bg-slate-800 hover:scale-[1.02]"
              >
                Send Resume
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. FAQ SECTION */}
      <section className="py-20 md:py-28 px-6 md:px-10 bg-white border-t border-slate-200/80">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <div className="text-center mb-14">
              <p className="eyebrow mb-3 text-brand">Got Questions?</p>
              <h2 className="font-display text-3xl md:text-5xl text-[#0F172A] tracking-tight">
                Frequently Asked Questions
              </h2>
            </div>
          </Reveal>

          <div className="space-y-4">
            {FAQS.map((faq) => (
              <Reveal key={faq.q}>
                <FAQItem faq={faq} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
