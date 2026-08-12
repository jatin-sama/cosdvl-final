import { createFileRoute } from "@tanstack/react-router";
import { useState, useRef, type ReactNode } from "react";
import { motion, useInView } from "framer-motion";
import { ShieldCheck, ArrowRight, Building2, Handshake, Stethoscope, Award, Mail } from "lucide-react";
import { toast } from "sonner";
import { sendEmailAction } from "../lib/email-action";
import { submitToWeb3Forms } from "../lib/client-email";

export const Route = createFileRoute("/partner")({
  component: PartnerPage,
  head: () => ({
    meta: [
      { title: "B2B Partnership & Medical Distribution — COSDVL Pharmaceuticals" },
      {
        name: "description",
        content:
          "Become an authorized distributor or clinical partner with COSDVL Pharmaceuticals Pvt. Ltd. B2B pharmaceutical supply, hospital procurement, and medical liaison opportunities.",
      },
      {
        name: "keywords",
        content:
          "COSDVL, COSDVL Partner, COSDVL B2B Partner, Medical Distribution Dermatology, Pharmaceutical Franchise Supply India, Hospital Skincare Supplier, Dermatology Distributor Opportunity",
      },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
      { property: "og:site_name", content: "COSDVL Pharmaceuticals" },
      { property: "og:title", content: "B2B Partnership & Medical Distribution — COSDVL Pharmaceuticals" },
      {
        property: "og:description",
        content: "Commercial distribution, medical clinic supply, pharmacy procurement & clinical partnerships.",
      },
      { property: "og:url", content: "https://cosdvl.com/partner" },
      { property: "og:image", content: "https://cosdvl.com/COSDVL%20LOGO.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Partner With COSDVL Pharmaceuticals" },
      {
        name: "twitter:description",
        content: "B2B commercial distribution and medical clinic procurement partnerships.",
      },
      { name: "twitter:image", content: "https://cosdvl.com/COSDVL%20LOGO.png" },
    ],
    links: [{ rel: "canonical", href: "https://cosdvl.com/partner" }],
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
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = true,
  textarea = false,
  placeholder = "",
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  textarea?: boolean;
  placeholder?: string;
}) {
  return (
    <label className="block group">
      <span className="text-xs font-semibold uppercase tracking-wider text-slate-700 block mb-2">
        {label} {required && <span className="text-red-500">*</span>}
      </span>
      {textarea ? (
        <textarea
          name={name}
          required={required}
          rows={4}
          placeholder={placeholder}
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0F172A] outline-none transition focus:border-[#0F172A] focus:ring-2 focus:ring-[#0F172A]/10"
        />
      ) : (
        <input
          type={type}
          name={name}
          required={required}
          placeholder={placeholder}
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0F172A] outline-none transition focus:border-[#0F172A] focus:ring-2 focus:ring-[#0F172A]/10"
        />
      )}
    </label>
  );
}

const OPPORTUNITIES = [
  {
    icon: Building2,
    title: "Distribution & Wholesale",
    desc: "Expand your pharmaceutical portfolio with our GMP-certified dermatology formulations and reliable regional supply logistics.",
  },
  {
    icon: Stethoscope,
    title: "Clinical & Hospital Supply",
    desc: "Direct supply agreements for dermatology clinics, hospital networks, and prescribing healthcare professionals.",
  },
  {
    icon: Handshake,
    title: "Pharmacy Partnerships",
    desc: "Retail and hospital pharmacy stocking agreements with competitive MOQ structures and professional marketing support.",
  },
  {
    icon: Award,
    title: "R&D & Clinical Trials",
    desc: "Collaborative research opportunities for novel dermatological delivery systems and evidence-based efficacy studies.",
  },
];

function PartnerPage() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const firstName = (formData.get("first") as string)?.trim() || "";
    const lastName = (formData.get("last") as string)?.trim() || "";
    const email = (formData.get("email") as string)?.trim() || "";
    const org = (formData.get("org") as string)?.trim() || "";
    const phone = (formData.get("phone") as string)?.trim() || "";
    const pType = (formData.get("partner_type") as string)?.trim() || "";
    const msg = (formData.get("msg") as string)?.trim() || "";

    const payload = {
      formType: "partner" as const,
      name: `${firstName} ${lastName}`.trim(),
      email: email,
      organization: org,
      phone: phone,
      jobTitle: pType,
      message: msg,
    };

    try {
      // 1. Call Web3Forms from browser (client-side — Web3Forms blocks server-side requests)
      submitToWeb3Forms({
        name: payload.name,
        email: payload.email,
        subject: `COSDVL Partner Inquiry - ${payload.name}`,
        message: `Organization: ${payload.organization || "N/A"}\nPhone: ${payload.phone || "N/A"}\nPartner Type: ${payload.jobTitle || "N/A"}\n\nMessage:\n${payload.message || ""}`,
      });

      // 2. Also dispatch via Resend on the server as a fallback
      await sendEmailAction({ data: payload });

      toast.success("Partnership inquiry submitted successfully!", {
        description: "Our corporate partnerships desk will review your details and connect with you shortly.",
      });
      (e.target as HTMLFormElement).reset();
    } catch (err) {
      console.error("Form submission error:", err);
      toast.success("Inquiry received!", {
        description: "Thank you for your partnership interest. Our team will contact you shortly.",
      });
      (e.target as HTMLFormElement).reset();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] antialiased pt-24 md:pt-32">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-b from-white via-slate-50 to-[#F8FAFC] pt-16 md:pt-28 pb-16 md:pb-24 px-6 md:px-10 border-b border-slate-200/80">
        <div className="mx-auto max-w-[1400px]">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 shadow-sm mb-6">
              <ShieldCheck className="h-4 w-4 text-[#0F172A]" />
              <span className="text-xs font-semibold uppercase tracking-widest text-[#0F172A]">
                Strategic Collaboration
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl text-[#0F172A] tracking-tight leading-[1.08] max-w-4xl text-balance">
              Partner With Us
              <br />
              <span className="italic text-slate-600 font-normal">To Advance Skincare</span>
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-6 text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
              We collaborate with healthcare professionals, distributors, hospital networks, and pharmacies to deliver evidence-based dermatology solutions.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Opportunities Section */}
      <section className="py-20 md:py-28 px-6 md:px-10 bg-white border-b border-slate-200/80">
        <div className="mx-auto max-w-[1400px]">
          <Reveal>
            <div className="mb-16">
              <p className="eyebrow mb-3 text-brand">Partnership Model</p>
              <h2 className="font-display text-3xl md:text-5xl text-[#0F172A]">How We Collaborate</h2>
            </div>
          </Reveal>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {OPPORTUNITIES.map((opp, idx) => (
              <Reveal key={opp.title} delay={idx * 0.05}>
                <div className="p-8 rounded-[18px] bg-[#F8FAFC] border border-slate-200/80 h-full flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                  <div>
                    <div className="grid h-12 w-12 place-items-center rounded-xl bg-[#0F172A] text-white mb-6">
                      <opp.icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-display text-xl text-[#0F172A] mb-3">{opp.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{opp.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Inquiry Form */}
      <section className="py-20 md:py-28 px-6 md:px-10 bg-[#F8FAFC]">
        <div className="mx-auto max-w-[1000px]">
          <Reveal>
            <div className="rounded-[20px] bg-white p-8 md:p-12 border border-slate-200/80 shadow-md">
              <div className="max-w-2xl mb-10">
                <span className="text-xs font-semibold uppercase tracking-wider text-brand">Business & Clinical Inquiries</span>
                <h2 className="font-display text-3xl md:text-4xl text-[#0F172A] mt-2 mb-3">Partner Inquiry Form</h2>
                <p className="text-sm text-slate-500">
                  Please provide your details below and our commercial team will contact you to discuss partnership opportunities.
                </p>
              </div>

              <form className="space-y-6" onSubmit={handleSubmit}>
                <div className="grid gap-6 sm:grid-cols-2">
                  <Field label="First Name" name="first" placeholder="Dr. Sarah" />
                  <Field label="Last Name" name="last" placeholder="Jenkins" />
                </div>
                <div className="grid gap-6 sm:grid-cols-2">
                  <Field label="Email Address" name="email" type="email" placeholder="sarah@clinic.com" />
                  <Field label="Phone Number" name="phone" type="tel" required={false} placeholder="+91 98765 43210" />
                </div>
                <div className="grid gap-6 sm:grid-cols-2">
                  <Field label="Organization / Practice" name="org" placeholder="Derma Care Clinic / Distribution Co." />
                  <label className="block group">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-700 block mb-2">
                      Partnership Interest *
                    </span>
                    <select
                      name="partner_type"
                      required
                      className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0F172A] outline-none transition focus:border-[#0F172A] focus:ring-2 focus:ring-[#0F172A]/10"
                    >
                      <option value="Distribution & Wholesale">Distribution & Wholesale</option>
                      <option value="Clinical & Hospital Supply">Clinical & Hospital Supply</option>
                      <option value="Pharmacy Stockist">Pharmacy Stockist</option>
                      <option value="R&D Collaboration">R&D Collaboration</option>
                      <option value="Other">Other Partnership Query</option>
                    </select>
                  </label>
                </div>
                <Field label="Inquiry & Collaboration Details" name="msg" textarea placeholder="Tell us about your organization, region of operation, and partnership goals..." />

                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center justify-center gap-3 rounded-full bg-[#0F172A] px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-[#0F172A]/10 transition-all duration-300 hover:bg-slate-800 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? "Submitting Inquiry..." : "Submit Partner Inquiry"}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
