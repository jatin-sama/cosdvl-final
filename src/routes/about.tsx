import { createFileRoute } from "@tanstack/react-router";
import { useRef, type ReactNode } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import aboutImg from "@/assets/about-editorial.png";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({
    meta: [
      { title: "About COSDVL Pharmaceuticals — Science, Quality & Trust in Dermatology" },
      {
        name: "description",
        content:
          "Learn about COSDVL Pharmaceuticals Pvt. Ltd., headquartered in Navi Mumbai, Thane. Formulating evidence-based dermatology & cosmetic solutions trusted by healthcare professionals.",
      },
      {
        name: "keywords",
        content:
          "About COSDVL, COSDVL Pharmaceuticals Pvt Ltd, Dermatology Company India, Cosmetic Formulations Manufacturer, Pharmaceutical R&D Dermatology, Navi Mumbai Thane Pharma Company",
      },
      { property: "og:title", content: "About COSDVL Pharmaceuticals — Science, Quality & Trust" },
      {
        property: "og:description",
        content:
          "COSDVL Pharmaceuticals Pvt. Ltd. develops innovative dermatology solutions engineered by researchers, formulated by chemists, and trusted by clinicians.",
      },
      { property: "og:url", content: "https://cosdvl-final.vercel.app/about" },
      { property: "og:image", content: "https://cosdvl-final.vercel.app/COSDVL%20LOGO.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "About COSDVL Pharmaceuticals" },
      {
        name: "twitter:description",
        content: "Developing evidence-based dermatology solutions backed by science, quality and clinical trust.",
      },
    ],
    links: [{ rel: "canonical", href: "https://cosdvl-final.vercel.app/about" }],
  }),
});

function Reveal({
  children,
  delay = 0,
  y = 32,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function AboutPage() {
  return (
    <div className="bg-canvas text-ink overflow-x-hidden pt-20 md:pt-24">
      {/* Hero Section */}
      <section className="relative pt-24 sm:pt-32 md:pt-44 pb-16 md:pb-24 px-6 md:px-10">
        <div className="mx-auto max-w-[1400px]">
          <Reveal>
            <p className="eyebrow mb-4 sm:mb-6">About Us</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="font-display text-3xl sm:text-5xl md:text-7xl lg:text-8xl text-ink leading-[1.08] text-balance">
              A dermatology company built on
              <span className="italic text-brand"> science, quality</span> and trust.
            </h1>
          </Reveal>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 sm:py-24 md:py-36 px-6 md:px-10">
        <div className="mx-auto grid max-w-[1400px] gap-10 md:grid-cols-12 md:gap-16 lg:gap-24">
          <div className="md:col-span-5">
            <Reveal>
              <div className="overflow-hidden rounded-[16px]">
                <motion.img
                  src={aboutImg}
                  alt="COSDVL Pharmaceuticals editorial"
                  width={1600}
                  height={1800}
                  loading="lazy"
                  className="w-full h-[360px] sm:h-[480px] md:h-[680px] object-cover"
                  initial={{ scale: 1.15 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </Reveal>
          </div>
          <div className="md:col-span-7 md:pt-16">
            <Reveal>
              <p className="eyebrow mb-8">Our Company</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="font-display text-4xl md:text-6xl text-ink leading-[1.1]">
                COSDVL Pharmaceuticals Pvt. Ltd.
              </h2>
            </Reveal>
            <Reveal delay={0.15}>
              <div className="mt-14 space-y-10 max-w-2xl">
                <p className="text-ink-soft text-[16px] leading-[1.8]">
                  COSDVL Pharmaceuticals Pvt. Ltd. develops innovative dermatology solutions
                  engineered by researchers, formulated by chemists and trusted by clinicians
                  worldwide.
                </p>
                <p className="text-ink-soft text-[16px] leading-[1.8]">
                  Every product is the outcome of rigorous science — refined for the skin, and
                  validated for real clinical outcomes. We are committed to delivering
                  evidence-based skincare that healthcare professionals can trust with their
                  patients.
                </p>
                <p className="text-ink-soft text-[16px] leading-[1.8]">
                  Our mission is clear: to innovate dermatology solutions backed by science,
                  quality, and trust — for every skin, everywhere.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.25}>
              <a
                href="/products"
                className="group mt-14 inline-flex items-center gap-3 text-[13px] font-medium text-ink"
              >
                <span className="border-b border-ink pb-1">Explore our products</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-40 md:py-64 px-6 bg-canvas">
        <div className="mx-auto max-w-6xl text-center">
          <Reveal>
            <p className="eyebrow mb-10">Our Mission</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="font-display text-4xl md:text-7xl lg:text-8xl leading-[1.05] text-ink text-balance">
              To develop <span className="italic text-brand">innovative dermatology solutions</span>{" "}
              backed by science, quality and trust — for every skin, everywhere.
            </h2>
          </Reveal>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-32 md:py-48 px-6 md:px-10 bg-white">
        <div className="mx-auto max-w-[1400px]">
          <Reveal>
            <div className="max-w-3xl mb-24">
              <p className="eyebrow mb-6">Our Values</p>
              <h2 className="font-display text-4xl md:text-6xl text-ink leading-[1.05] text-balance">
                Principles that guide
                <span className="italic"> our work.</span>
              </h2>
            </div>
          </Reveal>

          <div className="grid gap-12 md:grid-cols-2">
            {[
              {
                title: "Science First",
                desc: "Every formula is grounded in peer-reviewed dermatological research.",
              },
              {
                title: "Quality Obsessed",
                desc: "Pharmaceutical-grade manufacturing at every stage of production.",
              },
              {
                title: "Clinical Excellence",
                desc: "Formulations validated by dermatologists for measurable results.",
              },
              {
                title: "Trusted Globally",
                desc: "Innovations relied upon by healthcare professionals worldwide.",
              },
            ].map((v, i) => (
              <Reveal key={v.title} delay={i * 0.05}>
                <div>
                  <h3 className="font-display text-2xl md:text-3xl text-ink mb-4">{v.title}</h3>
                  <p className="text-ink-soft leading-[1.8]">{v.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
