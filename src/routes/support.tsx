import { createFileRoute } from "@tanstack/react-router";
import { useState, useRef, type ReactNode } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  Phone,
  Mail,
  Clock,
  MapPin,
  ChevronDown,
  Activity,
  Award,
  Truck,
  UserCheck,
  Calendar,
  Send,
  ArrowRight,
} from "lucide-react";
import { toast } from "sonner";
import { sendEmailAction } from "../lib/email-action";
import { submitToWeb3Forms } from "../lib/client-email";

export const Route = createFileRoute("/support")({
  component: SupportPage,
  head: () => ({
    meta: [
      { title: "Dermatology Support & Clinician Help Center — COSDVL" },
      {
        name: "description",
        content:
          "COSDVL Support Center: Access doctor portals, sample requests, clinical trial data, pharmaceutical quality certificates, and distributor inquiry help.",
      },
      {
        name: "keywords",
        content:
          "COSDVL, COSDVL Support, Dermatology Doctor Portal, Pharmaceutical Sample Request, COSDVL Help Center, Dermatology Products FAQ, Prescriber Support India",
      },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
      { property: "og:site_name", content: "COSDVL Pharmaceuticals" },
      { property: "og:title", content: "Dermatology Support & Clinician Help Center — COSDVL" },
      {
        property: "og:description",
        content: "Medical professional support, clinician sample inquiries, distributor help, and dermatology FAQs.",
      },
      { property: "og:url", content: "https://cosdvl.com/support" },
      { property: "og:image", content: "https://cosdvl.com/COSDVL%20LOGO.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "COSDVL Support & Clinician Help Center" },
      {
        name: "twitter:description",
        content: "Medical professional support, clinician sample inquiries, distributor help, and dermatology FAQs.",
      },
      { name: "twitter:image", content: "https://cosdvl.com/COSDVL%20LOGO.png" },
    ],
    links: [{ rel: "canonical", href: "https://cosdvl.com/support" }],
    scripts: [
      {
        type: "application/ld+json",
        innerHTML: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: [
            {
              "@type": "Question",
              name: "Are COSDVL formulations suitable for compromised skin barriers?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Yes. Many of our core products, particularly the Ceramide Restore Concentrate, are formulated specifically with biomimetic lipid complexes that restore skin barriers. However, we advise patients with severely compromised skin or eczema flares to consult their dermatologist before introducing new active formulas.",
              },
            },
            {
              "@type": "Question",
              name: "Can COSDVL products be integrated with medical prescription treatments?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Absolutely. Our formulas are engineered with physiological pH balance parameters, minimizing cellular stress, making them ideal companions for topical retinoid or acne treatments. Please share our formulation sheets (available in the Download Center) with your treating clinician for direct guidance.",
              },
            },
            {
              "@type": "Question",
              name: "How do I register as an authorized medical distributor?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Medical clinics and pharmacies can apply for commercial accounts. Please fill out our Distributor inquiry form below or schedule a callback with our medical logistics manager, submitting clinical license details for validation.",
              },
            },
            {
              "@type": "Question",
              name: "What is your clinical safety validation process?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "Every formulation undergoes independent skin tolerance patch testing, chemical stability logs (under different temperature profiles), and double-blind clinical trials. We do not test ingredients on animals.",
              },
            },
            {
              "@type": "Question",
              name: "How long does shipping take for medical samples?",
              acceptedAnswer: {
                "@type": "Answer",
                text: "For verified clinical institutions, sample deliveries are completed within 3 to 5 business days in domestic territories. International distribution periods vary based on local customs and temperature-controlled logistics constraints.",
              },
            },
          ],
        }),
      },
    ],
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

// Support Category cards
const PORTALS = [
  {
    icon: Award,
    title: "Clinician & Doctor Support",
    desc: "For dermatologists and medical professionals requesting clinical studies, compounding sheets, or product samples.",
    action: "Request Samples",
    tag: "clinician",
  },
  {
    icon: Truck,
    title: "Distributor & Logistics",
    desc: "For wholesale distribution, international shipping inquiries, bulk orders, and commercial contracts.",
    action: "Contact Wholesale",
    tag: "distributor",
  },
  {
    icon: UserCheck,
    title: "Patient & Skincare Support",
    desc: "For consumer inquiries regarding ingredient safety, routine advisory, and authorized retailer verification.",
    action: "Submit Inquiry",
    tag: "general",
  },
];

// FAQs Data
const FAQS = [
  {
    q: "Are COSDVL formulations suitable for compromised skin barriers?",
    a: "Yes. Many of our core products, particularly the Ceramide Restore Concentrate, are formulated specifically with biomimetic lipid complexes that restore skin barriers. However, we advise patients with severely compromised skin or eczema flares to consult their dermatologist before introducing new active formulas.",
  },
  {
    q: "Can COSDVL products be integrated with medical prescription treatments?",
    a: "Absolutely. Our formulas are engineered with physiological pH balance parameters, minimizing cellular stress, making them ideal companions for topical retinoid or acne treatments. Please share our formulation sheets (available in the Download Center) with your treating clinician for direct guidance.",
  },
  {
    q: "How do I register as an authorized medical distributor?",
    a: "Medical clinics and pharmacies can apply for commercial accounts. Please fill out our Distributor inquiry form below or schedule a callback with our medical logistics manager, submitting clinical license details for validation.",
  },
  {
    q: "What is your clinical safety validation process?",
    a: "Every formulation undergoes independent skin tolerance patch testing, chemical stability logs (under different temperature profiles), and double-blind clinical trials. We do not test ingredients on animals.",
  },
  {
    q: "How long does shipping take for medical samples?",
    a: "For verified clinical institutions, sample deliveries are completed within 3 to 5 business days in domestic territories. International distribution periods vary based on local customs and temperature-controlled logistics constraints.",
  },
];

function SupportPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [activeFormTab, setActiveFormTab] = useState<"general" | "clinician">("general");

  // Callback request state
  const [phone, setPhone] = useState("");
  const [timePreference, setTimePreference] = useState("Morning (9 AM - 12 PM)");
  const [callbackDate, setCallbackDate] = useState("");

  const [loadingCallback, setLoadingCallback] = useState(false);
  const [loadingInquiry, setLoadingInquiry] = useState(false);

  const handleCallbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone) {
      toast.error("Please enter a valid phone number.");
      return;
    }
    if (!callbackDate) {
      toast.error("Please select a date for the callback.");
      return;
    }

    setLoadingCallback(true);
    const payload = {
      formType: "callback" as const,
      name: `Callback Request - Phone: ${phone}`,
      email: "callback@cosdvl.com",
      phone: phone,
      callbackDate: callbackDate,
      callbackTime: timePreference,
      message: `Preferred callback date: ${callbackDate}, preferred time slot: ${timePreference}.`,
    };

    try {
      // 1. Call Web3Forms from browser
      submitToWeb3Forms({
        name: payload.name,
        email: payload.email,
        subject: `COSDVL Callback Request - ${phone}`,
        message: payload.message || "",
      });

      // 2. Resend server-side fallback
      const res = await sendEmailAction({ data: payload });
      if (res.success) {
        toast.success("Callback request submitted successfully", {
          description: `A representative will call you on ${callbackDate} during ${timePreference}.`,
        });
        setPhone("");
        setCallbackDate("");
      } else {
        toast.error("Failed to schedule callback. Please try again.");
      }
    } catch (err) {
      console.error(err);
      toast.error("An unexpected error occurred. Please try again.");
    } finally {
      setLoadingCallback(false);
    }
  };

  const handleInquirySubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoadingInquiry(true);

    const formData = new FormData(e.currentTarget);
    const first = formData.get("first") as string;
    const last = formData.get("last") as string;
    const email = formData.get("email") as string;
    const phone = (formData.get("phone") as string) || "";
    const org = (formData.get("org") as string) || "";
    const license = (formData.get("license") as string) || "";
    const practice = (formData.get("practice") as string) || "";
    const formula = (formData.get("formula") as string) || "";
    const msg = formData.get("msg") as string;

    const payload = {
      formType:
        activeFormTab === "clinician"
          ? ("support_clinician" as const)
          : ("support_general" as const),
      name: `${first} ${last}`,
      email: email,
      phone: phone,
      organization: activeFormTab === "clinician" ? practice : org,
      license: activeFormTab === "clinician" ? license : undefined,
      message:
        activeFormTab === "clinician"
          ? `Phone: ${phone || "N/A"}\nRequested sample formula: ${formula}\nPractice: ${practice}\nMedical License: ${license}\n\nMessage:\n${msg}`
          : `Phone: ${phone || "N/A"}\n\nMessage:\n${msg}`,
    };

    try {
      // 1. Call Web3Forms from browser
      submitToWeb3Forms({
        name: payload.name,
        email: payload.email,
        subject: `COSDVL Support Inquiry - ${payload.formType.toUpperCase()} from ${payload.name}`,
        message: payload.message || "",
      });

      // 2. Resend server-side fallback
      const res = await sendEmailAction({ data: payload });
      if (res.success) {
        toast.success("Thank you for your message", {
          description:
            "Our support liaison team has received your inquiry and will respond within 24 business hours.",
        });
        e.currentTarget.reset();
      } else {
        toast.error("Failed to send inquiry. Please try again.");
      }
    } catch (err) {
      console.error(err);
      toast.error("An unexpected error occurred. Please try again.");
    } finally {
      setLoadingInquiry(false);
    }
  };

  return (
    <div className="bg-canvas text-ink min-h-screen pt-20 md:pt-24 overflow-x-hidden">
      {/* Hero Header */}
      <section className="relative pt-32 pb-16 px-6 md:px-10">
        <div className="mx-auto max-w-[1400px]">
          <Reveal>
            <p className="eyebrow mb-6">Liaison Center</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-ink leading-[1.05]">
              Dedicated Support.
              <br />
              <span className="italic text-brand">Clinically Connected.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 text-ink-soft max-w-xl leading-relaxed text-sm md:text-base">
              Need assistance? Connect with our dedicated support liaisons. Whether you are a
              dermatologist seeking clinical samples or a consumer with custom routine questions, we
              are ready to assist.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Support Portals Row */}
      <section className="py-20 px-6 md:px-10 bg-white border-y border-line">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid gap-6 md:gap-8 lg:grid-cols-3">
            {PORTALS.map((portal, idx) => {
              const Icon = portal.icon;
              return (
                <Reveal key={portal.title} delay={idx * 0.05}>
                  <div className="bg-canvas border border-line p-8 rounded-sm hover:border-brand transition-all duration-300 h-full flex flex-col justify-between">
                    <div>
                      <div className="h-10 w-10 bg-white rounded-full flex items-center justify-center text-brand border border-line mb-6">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="font-display text-lg md:text-xl text-ink mb-3">
                        {portal.title}
                      </h3>
                      <p className="text-ink-soft text-xs leading-relaxed mb-6">{portal.desc}</p>
                    </div>
                    <button
                      onClick={() => {
                        if (portal.tag === "clinician") {
                          setActiveFormTab("clinician");
                          document
                            .getElementById("inquiry-form")
                            ?.scrollIntoView({ behavior: "smooth" });
                        } else {
                          setActiveFormTab("general");
                          document
                            .getElementById("inquiry-form")
                            ?.scrollIntoView({ behavior: "smooth" });
                        }
                      }}
                      className="text-xs font-semibold text-brand hover:text-brand-dark transition-colors inline-flex items-center gap-1.5 self-start"
                    >
                      {portal.action} <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Support Grid (FAQ + Request Callback) */}
      <section className="py-24 px-6 md:px-10 bg-canvas">
        <div className="mx-auto max-w-[1400px] grid lg:grid-cols-12 gap-16">
          {/* FAQ Accordion Column */}
          <div className="lg:col-span-7">
            <Reveal>
              <h2 className="font-display text-3xl md:text-4xl text-ink mb-12">
                Frequently Asked Questions
              </h2>
            </Reveal>

            <div className="space-y-4">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <Reveal key={idx} delay={idx * 0.05}>
                    <div className="bg-white border border-line rounded-sm overflow-hidden">
                      <button
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="w-full flex items-center justify-between p-6 text-left hover:bg-neutral-50 transition"
                      >
                        <span className="font-display text-sm md:text-base font-medium text-ink pr-6">
                          {faq.q}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 text-ink-soft transition-transform duration-300 ${
                            isOpen ? "rotate-180 text-brand" : ""
                          }`}
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                          >
                            <div className="p-6 pt-0 text-ink-soft text-xs md:text-sm leading-relaxed border-t border-line/50">
                              {faq.a}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* Callback Panel Column */}
          <div className="lg:col-span-5">
            <Reveal>
              <div className="bg-white border border-line p-8 md:p-10 rounded-sm shadow-[0_8px_30px_rgba(0,0,0,0.02)] sticky top-[100px]">
                <h3 className="font-display text-xl text-ink mb-4">Request a Callback</h3>
                <p className="text-ink-soft text-xs leading-relaxed mb-8">
                  Short on time? Input your details below, and a medical support representative will
                  contact you at your convenience.
                </p>

                <form onSubmit={handleCallbackSubmit} className="space-y-5">
                  <div>
                    <label className="block text-[10px] font-semibold uppercase tracking-wider text-ink-soft mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (555) 000-0000"
                      className="w-full border border-line bg-transparent px-4 py-3 rounded text-xs text-ink outline-none focus:border-brand transition"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold uppercase tracking-wider text-ink-soft mb-2">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      value={callbackDate}
                      onChange={(e) => setCallbackDate(e.target.value)}
                      className="w-full border border-line bg-transparent px-4 py-3 rounded text-xs text-ink outline-none focus:border-brand transition"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold uppercase tracking-wider text-ink-soft mb-2">
                      Preferred Time Range
                    </label>
                    <select
                      value={timePreference}
                      onChange={(e) => setTimePreference(e.target.value)}
                      className="w-full border border-line bg-white px-4 py-3 rounded text-xs text-ink outline-none focus:border-brand transition"
                    >
                      <option>Morning (9 AM - 12 PM)</option>
                      <option>Afternoon (12 PM - 4 PM)</option>
                      <option>Evening (4 PM - 6 PM)</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    disabled={loadingCallback}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-ink hover:bg-brand text-white py-3.5 text-xs font-medium transition disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Phone className="h-3.5 w-3.5" strokeWidth={1.5} />
                    {loadingCallback ? "Scheduling..." : "Schedule Callback"}
                  </button>
                </form>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Inquiry Form and Contact details */}
      <section id="inquiry-form" className="py-24 px-6 md:px-10 bg-white border-t border-line">
        <div className="mx-auto max-w-[1400px] grid lg:grid-cols-12 gap-16">
          {/* Inquiry form column */}
          <div className="lg:col-span-7">
            <Reveal>
              <div className="flex gap-4 border-b border-line mb-10 pb-1">
                <button
                  onClick={() => setActiveFormTab("general")}
                  className={`pb-4 text-xs font-semibold uppercase tracking-wider border-b-2 transition ${
                    activeFormTab === "general"
                      ? "border-brand text-brand"
                      : "border-transparent text-ink-soft hover:text-ink"
                  }`}
                >
                  General Inquiry
                </button>
                <button
                  onClick={() => setActiveFormTab("clinician")}
                  className={`pb-4 text-xs font-semibold uppercase tracking-wider border-b-2 transition ${
                    activeFormTab === "clinician"
                      ? "border-brand text-brand"
                      : "border-transparent text-ink-soft hover:text-ink"
                  }`}
                >
                  Clinician Sample Request
                </button>
              </div>
            </Reveal>

            <form onSubmit={handleInquirySubmit} className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <Reveal>
                  <label className="block text-[10px] font-semibold uppercase tracking-wider text-ink-soft mb-2">
                    First Name
                  </label>
                  <input
                    type="text"
                    required
                    name="first"
                    className="w-full border-b border-line bg-transparent py-2.5 text-xs text-ink outline-none focus:border-brand transition"
                  />
                </Reveal>
                <Reveal delay={0.05}>
                  <label className="block text-[10px] font-semibold uppercase tracking-wider text-ink-soft mb-2">
                    Last Name
                  </label>
                  <input
                    type="text"
                    required
                    name="last"
                    className="w-full border-b border-line bg-transparent py-2.5 text-xs text-ink outline-none focus:border-brand transition"
                  />
                </Reveal>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <Reveal>
                  <label className="block text-[10px] font-semibold uppercase tracking-wider text-ink-soft mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    name="email"
                    placeholder="name@example.com"
                    className="w-full border-b border-line bg-transparent py-2.5 text-xs text-ink outline-none focus:border-brand transition"
                  />
                </Reveal>
                <Reveal delay={0.05}>
                  <label className="block text-[10px] font-semibold uppercase tracking-wider text-ink-soft mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="+91 98765 43210"
                    className="w-full border-b border-line bg-transparent py-2.5 text-xs text-ink outline-none focus:border-brand transition"
                  />
                </Reveal>
              </div>

              {activeFormTab === "clinician" ? (
                <>
                  <div className="grid gap-6 md:grid-cols-2">
                    <Reveal>
                      <label className="block text-[10px] font-semibold uppercase tracking-wider text-ink-soft mb-2">
                        Medical License Number
                      </label>
                      <input
                        type="text"
                        required
                        name="license"
                        placeholder="NPI / License Code"
                        className="w-full border-b border-line bg-transparent py-2.5 text-xs text-ink outline-none focus:border-brand transition"
                      />
                    </Reveal>
                    <Reveal delay={0.05}>
                      <label className="block text-[10px] font-semibold uppercase tracking-wider text-ink-soft mb-2">
                        Practice / Hospital Name
                      </label>
                      <input
                        type="text"
                        required
                        name="practice"
                        className="w-full border-b border-line bg-transparent py-2.5 text-xs text-ink outline-none focus:border-brand transition"
                      />
                    </Reveal>
                  </div>
                  <Reveal>
                    <label className="block text-[10px] font-semibold uppercase tracking-wider text-ink-soft mb-2">
                      Requested Sample Formula
                    </label>
                    <select
                      name="formula"
                      className="w-full border border-line bg-white px-4 py-3 rounded text-xs text-ink outline-none focus:border-brand transition"
                    >
                      <option>Ceramide Restore Concentrate (Signature Serum)</option>
                      <option>Mineral Defense SPF 50+ (Sunscreen)</option>
                      <option>Radiance Renewal Cream (Advanced Care)</option>
                      <option>Multiple Formula Portfolio</option>
                    </select>
                  </Reveal>
                </>
              ) : (
                <Reveal>
                  <label className="block text-[10px] font-semibold uppercase tracking-wider text-ink-soft mb-2">
                    Organization / Company
                  </label>
                  <input
                    type="text"
                    name="org"
                    className="w-full border-b border-line bg-transparent py-2.5 text-xs text-ink outline-none focus:border-brand transition"
                  />
                </Reveal>
              )}

              <Reveal>
                <label className="block text-[10px] font-semibold uppercase tracking-wider text-ink-soft mb-2">
                  Message / Details
                </label>
                <textarea
                  required
                  name="msg"
                  rows={4}
                  placeholder="Tell us how we can help you..."
                  className="w-full border-b border-line bg-transparent py-2.5 text-xs text-ink outline-none focus:border-brand transition"
                ></textarea>
              </Reveal>

              <Reveal>
                <button
                  type="submit"
                  disabled={loadingInquiry}
                  className="inline-flex items-center gap-2 rounded-full bg-ink hover:bg-brand text-white px-8 py-4 text-xs font-medium transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loadingInquiry ? "Submitting..." : "Submit Inquiry"}
                  <Send className="h-3.5 w-3.5" />
                </button>
              </Reveal>
            </form>
          </div>

          {/* Contact Details Column */}
          <div className="lg:col-span-5 lg:pl-10 space-y-12">
            <Reveal>
              <h3 className="font-display text-xl text-ink mb-6">Contact Channels</h3>
              <div className="space-y-6 text-sm">
                <div className="flex gap-4">
                  <Mail className="h-4.5 w-4.5 text-brand flex-shrink-0 mt-1" />
                  <div>
                    <span className="block text-[10px] uppercase font-semibold text-ink-soft tracking-wider">
                      Clinical Support
                    </span>
                    <a
                      href="mailto:clinical@cosdvl.com"
                      className="text-ink hover:text-brand transition font-medium"
                    >
                      clinical@cosdvl.com
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Mail className="h-4.5 w-4.5 text-brand flex-shrink-0 mt-1" />
                  <div>
                    <span className="block text-[10px] uppercase font-semibold text-ink-soft tracking-wider">
                      Distributor Queries
                    </span>
                    <a
                      href="mailto:logistics@cosdvl.com"
                      className="text-ink hover:text-brand transition font-medium"
                    >
                      logistics@cosdvl.com
                    </a>
                  </div>
                </div>

                <div className="flex gap-4">
                  <Phone className="h-4.5 w-4.5 text-brand flex-shrink-0 mt-1" />
                  <div>
                    <span className="block text-[10px] uppercase font-semibold text-ink-soft tracking-wider">
                      Toll-Free Phone
                    </span>
                    <span className="text-ink font-medium">+91 1800 000 000</span>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal>
              <h3 className="font-display text-xl text-ink mb-6">Operating Office Hours</h3>
              <div className="flex gap-4 text-sm text-ink-soft leading-relaxed">
                <Clock className="h-4.5 w-4.5 text-brand flex-shrink-0 mt-1" />
                <div>
                  <p className="text-ink font-medium">Monday — Friday</p>
                  <p className="text-xs">09:00 AM — 06:00 PM (IST)</p>
                  <p className="text-[11px] opacity-75 mt-2">
                    *Closed on national holidays. Standard email support responses occur within 24
                    hours.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal>
              <h3 className="font-display text-xl text-ink mb-6">Office Locations</h3>
              <div className="flex gap-4 text-sm text-ink-soft leading-relaxed">
                <MapPin className="h-4.5 w-4.5 text-brand flex-shrink-0 mt-1" />
                <div>
                  <p className="text-ink font-medium">COSDVL Pharmaceuticals Pvt. Ltd.</p>
                  <p className="text-xs">
                    Research & Administration Block
                    <br />
                    Sector 45, Gurgaon, Haryana
                    <br />
                    India
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
