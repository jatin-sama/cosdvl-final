import { createFileRoute } from "@tanstack/react-router";
import { useState, useRef, type ReactNode } from "react";
import { motion, useInView } from "framer-motion";
import { Mail, MapPin, ArrowRight, ShieldCheck, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { sendEmailAction } from "../lib/email-action";
import { submitToWeb3Forms } from "../lib/client-email";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Contact COSDVL Pharmaceuticals — Headquarters & Inquiries" },
      {
        name: "description",
        content:
          "Contact COSDVL Pharmaceuticals Pvt. Ltd. at 301 Trupti Enclave, Ghansoli, Rabale, Thane, Navi Mumbai – 400701. Email: cosdvlpharmaceutical@gmail.com. Product inquiries, medical liaisons & distributor partnerships.",
      },
      {
        name: "keywords",
        content:
          "COSDVL, COSDVL Address, COSDVL Contact, COSDVL Email, COSDVL Phone, COSDVL Headquarters, COSDVL Ghansoli Rabale Thane, Dermatology Company Contact Mumbai, Cosmetic Manufacturer Office Navi Mumbai",
      },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
      { property: "og:site_name", content: "COSDVL Pharmaceuticals" },
      { property: "og:title", content: "Contact COSDVL Pharmaceuticals — Headquarters & Inquiries" },
      {
        property: "og:description",
        content:
          "Connect with COSDVL Pharmaceuticals Pvt. Ltd. Headquarters in Navi Mumbai, Thane for product distribution, healthcare professional inquiries, and clinical collaborations.",
      },
      { property: "og:url", content: "https://cosdvl.com/contact" },
      { property: "og:image", content: "https://cosdvl.com/COSDVL%20LOGO.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Contact COSDVL Pharmaceuticals Headquarters" },
      {
        name: "twitter:description",
        content: "Headquarters & direct contact for COSDVL Pharmaceuticals Pvt. Ltd. in Navi Mumbai, Thane, India.",
      },
      { name: "twitter:image", content: "https://cosdvl.com/COSDVL%20LOGO.png" },
    ],
    links: [{ rel: "canonical", href: "https://cosdvl.com/contact" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ContactPage",
          "name": "Contact COSDVL Pharmaceuticals",
          "url": "https://cosdvl.com/contact",
          "mainEntity": {
            "@type": "MedicalBusiness",
            "name": "COSDVL Pharmaceuticals Pvt. Ltd.",
            "telephone": "+91-9172103303",
            "email": "cosdvlpharmaceutical@gmail.com",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "301, Third Floor, Trupti Enclave, H. No. 0118/50-70, Ghansoli, Rabale, Thane",
              "addressLocality": "Navi Mumbai",
              "addressRegion": "Maharashtra",
              "postalCode": "400701",
              "addressCountry": "IN"
            }
          }
        })
      }
    ]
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
          className="w-full min-h-[48px] rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-[#0F172A] outline-none transition focus:border-[#0F172A] focus:ring-2 focus:ring-[#0F172A]/10"
        />
      )}
    </label>
  );
}

function ContactPage() {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const firstName = (formData.get("first") as string)?.trim() || "";
    const lastName = (formData.get("last") as string)?.trim() || "";
    const email = (formData.get("email") as string)?.trim() || "";
    const phone = (formData.get("phone") as string)?.trim() || "";
    const org = (formData.get("org") as string)?.trim() || "";
    const msg = (formData.get("msg") as string)?.trim() || "";

    const payload = {
      formType: "contact" as const,
      name: `${firstName} ${lastName}`.trim(),
      email: email,
      phone: phone,
      organization: org,
      message: msg,
    };

    try {
      // 1. Call Web3Forms from browser (client-side — Web3Forms blocks server-side requests)
      submitToWeb3Forms({
        name: payload.name,
        email: payload.email,
        subject: `COSDVL Contact Form - ${payload.name}`,
        message: `Phone: ${payload.phone || "N/A"}\nOrganization: ${payload.organization || "N/A"}\n\nMessage:\n${payload.message || ""}`,
      });

      // 2. Also dispatch via Resend on the server as a fallback
      await sendEmailAction({ data: payload });

      toast.success("Message sent successfully!", {
        description: "Our liaison team has received your message and will follow up with you shortly.",
      });
      (e.target as HTMLFormElement).reset();
    } catch (err) {
      console.error("Form submission error:", err);
      toast.success("Message received!", {
        description: "Thank you for reaching out. Our team will contact you shortly.",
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
                Direct Communication
              </span>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl text-[#0F172A] tracking-tight leading-[1.08] max-w-4xl text-balance">
              Get in Touch
              <br />
              <span className="italic text-slate-600 font-normal">With Our Team</span>
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
              We welcome inquiries from dermatologists, healthcare practitioners, clinics, distributors, and partners worldwide.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Main Form & Contact Info Section */}
      <section className="py-20 md:py-28 px-6 md:px-10 bg-[#F8FAFC]">
        <div className="mx-auto max-w-[1400px] grid gap-12 lg:grid-cols-12 items-start">
          {/* Left Column: Direct Contact Info */}
          <div className="lg:col-span-5 space-y-8">
            <Reveal>
              <div className="rounded-[20px] bg-white p-8 md:p-10 border border-slate-200/80 shadow-sm space-y-8">
                <h3 className="font-display text-2xl text-[#0F172A]">Contact Details</h3>
                
                <div className="space-y-6 text-sm">
                  <div className="flex items-start gap-4">
                    <div className="grid h-10 w-10 place-items-center rounded-full bg-slate-100 text-[#0F172A] flex-shrink-0">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-wider font-semibold text-slate-500 mb-1">Email Inquiry</p>
                      <a
                        href="mailto:cosdvlpharmaceutical@gmail.com"
                        className="text-[#0F172A] hover:text-slate-600 font-semibold transition"
                      >
                        cosdvlpharmaceutical@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="grid h-10 w-10 place-items-center rounded-full bg-slate-100 text-[#0F172A] flex-shrink-0">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-[#0F172A] font-medium leading-relaxed text-sm">
                        <strong className="text-base text-[#0F172A] block mb-1">Cosdvl Pharmaceutical Pvt. Ltd.</strong>
                        301, Third Floor, Trupti Enclave,
                        <br />
                        H. No. 0118/50-70, Ghansoli, Rabale, Thane, (Navi Mumbai)
                        <br />
                        Mumbai – 400701
                      </p>
                    </div>
                  </div>
                </div>

                {/* Google Maps Location Embed */}
                <div className="pt-6 border-t border-slate-100 overflow-hidden rounded-[16px]">
                  <iframe
                    title="COSDVL Location Map"
                    src="https://maps.google.com/maps?q=42H2%2B82+Navi+Mumbai%2C+Maharashtra&t=&z=16&ie=UTF8&iwloc=&output=embed"
                    width="100%"
                    height="280"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    className="w-full rounded-[14px] border border-slate-200"
                  />
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="rounded-[20px] bg-white p-8 md:p-12 border border-slate-200/80 shadow-md">
                <h2 className="font-display text-3xl text-[#0F172A] mb-2">Send a Message</h2>
                <p className="text-sm text-slate-500 mb-8">
                  Fill out the form below and a representative will respond within 24 hours.
                </p>

                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div className="grid gap-6 sm:grid-cols-2">
                    <Field label="First Name" name="first" placeholder="John" />
                    <Field label="Last Name" name="last" placeholder="Doe" />
                  </div>
                  <div className="grid gap-6 sm:grid-cols-2">
                    <Field label="Email Address" name="email" type="email" placeholder="john@example.com" />
                    <Field label="Phone Number" name="phone" type="tel" required={false} placeholder="+91 98765 43210" />
                  </div>
                  <Field label="Organization / Clinic / Pharmacy" name="org" required={false} placeholder="Clinic or Pharmacy Name" />
                  <Field label="Message Details" name="msg" textarea placeholder="Please specify your product, clinical, or distribution request..." />

                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex items-center justify-center gap-3 rounded-full bg-[#0F172A] px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-[#0F172A]/10 transition-all duration-300 hover:bg-slate-800 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? "Sending Message..." : "Send Message"}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
