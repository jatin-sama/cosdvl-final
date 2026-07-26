import { createFileRoute } from "@tanstack/react-router";
import { useState, useRef, type ReactNode } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Search, Mail, ShieldCheck } from "lucide-react";
import {
  CATEGORIES,
  PRODUCTS,
  getProductImageSources,
  createInquiryMailto,
  type ProductItem,
} from "@/data/productsData";

export const Route = createFileRoute("/products")({
  component: ProductsPage,
  head: () => ({
    meta: [
      { title: "Dermatology & Cosmetics Portfolio — COSDVL Pharmaceuticals" },
      {
        name: "description",
        content:
          "Browse COSDVL's complete pharmaceutical dermatology catalog: SPF 50+ sunscreen gels, 3G glutathione facewashes, clobetasol creams, luliconazole antifungal gels, kojic acid depigmenting creams & finasteride hair solutions.",
      },
      {
        name: "keywords",
        content:
          "Dermatology Products India, Sunscreen Gel SPF 50, Glutathione Facewash, Clobetasol Cream, Luliconazole Cream, Levocetirizine Tablets, Finasteride Tablets, Itraconazole 100mg 200mg Capsules, Ketoconazole Soap Shampoo, Kojic Acid Cream, Hydroquinone Cream, COSDVL Portfolio",
      },
      { property: "og:title", content: "Dermatology & Cosmetics Portfolio — COSDVL Pharmaceuticals" },
      {
        property: "og:description",
        content:
          "Scientifically formulated pharmaceutical dermatology portfolio: Sunscreens, anti-acne, anti-fungal, hair care, moisturizers & pigmentation treatments.",
      },
      { property: "og:url", content: "https://cosdvl-final.vercel.app/products" },
      { property: "og:image", content: "https://cosdvl-final.vercel.app/COSDVL%20LOGO.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "COSDVL Dermatology & Cosmetics Catalog" },
      {
        name: "twitter:description",
        content: "Explore evidence-based dermatology formulations and pharmaceutical active skincare catalog.",
      },
    ],
    links: [{ rel: "canonical", href: "https://cosdvl-final.vercel.app/products" }],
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

/**
 * Product Image component with strict 1-to-1 image mapping and COSDVL logo mock placeholder.
 */
function ProductImage({ product }: { product: ProductItem }) {
  const [imageError, setImageError] = useState(false);
  const hasExplicitImage = Boolean(product.image && product.image.trim() !== "");

  if (!hasExplicitImage || imageError) {
    return (
      <div className="relative h-full w-full flex flex-col items-center justify-center p-6 bg-slate-100/70 border-b border-slate-100 select-none">
        <div className="flex flex-col items-center justify-center text-center">
          <img
            src="/COSDVL LOGO.png"
            alt="COSDVL Pharmaceuticals"
            className="max-h-16 w-auto object-contain opacity-70 transition-transform duration-500 group-hover:scale-105"
          />
          <span className="mt-3 text-[10px] font-semibold uppercase tracking-widest text-slate-400">
            cosdvl logo image in mock manner
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full flex items-center justify-center p-6 bg-gradient-to-b from-slate-50/50 to-white">
      <img
        src={product.image}
        alt={product.name}
        loading="lazy"
        onError={() => setImageError(true)}
        className="max-h-full max-w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
    </div>
  );
}

function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredProducts = PRODUCTS.filter((p) => {
    const matchesCategory =
      selectedCategory === "all" ||
      p.category.toLowerCase() === selectedCategory.toLowerCase() ||
      CATEGORIES.find((c) => c.id === selectedCategory)?.name.toLowerCase() === p.category.toLowerCase();

    const matchesSearch =
      searchQuery === "" ||
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] antialiased selection:bg-[#0F172A] selection:text-white pt-24 md:pt-32">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50/80 to-[#F8FAFC] pt-16 md:pt-28 pb-16 md:pb-20 px-6 md:px-10 border-b border-slate-200/60">
        {/* Abstract Molecular Background Pattern */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.035]">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="molecular-pattern" width="60" height="60" patternUnits="userSpaceOnUse">
                <circle cx="30" cy="30" r="2" fill="#0F172A" />
                <circle cx="10" cy="10" r="1.5" fill="#0F172A" />
                <circle cx="50" cy="10" r="1.5" fill="#0F172A" />
                <circle cx="10" cy="50" r="1.5" fill="#0F172A" />
                <circle cx="50" cy="50" r="1.5" fill="#0F172A" />
                <line x1="10" y1="10" x2="30" y2="30" stroke="#0F172A" strokeWidth="0.5" />
                <line x1="50" y1="10" x2="30" y2="30" stroke="#0F172A" strokeWidth="0.5" />
                <line x1="10" y1="50" x2="30" y2="30" stroke="#0F172A" strokeWidth="0.5" />
                <line x1="50" y1="50" x2="30" y2="30" stroke="#0F172A" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#molecular-pattern)" />
          </svg>
        </div>

        <div className="relative z-10 mx-auto max-w-[1400px]">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 shadow-sm mb-6">
              <ShieldCheck className="h-4 w-4 text-[#0F172A]" />
              <span className="text-xs font-semibold uppercase tracking-widest text-[#0F172A]">
                Dermatological Portfolio
              </span>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl text-[#0F172A] tracking-tight leading-[1.08] max-w-4xl text-balance">
              Our Product Portfolio
            </h1>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-6 text-base sm:text-lg md:text-xl text-slate-600 font-normal max-w-3xl leading-relaxed">
              Explore our scientifically formulated dermatology and pharmaceutical products developed with quality, safety and efficacy in mind.
            </p>
          </Reveal>

          {/* Search Bar */}
          <Reveal delay={0.15}>
            <div className="mt-10 max-w-lg">
              <div className="relative flex items-center">
                <Search className="absolute left-4 h-5 w-5 text-slate-400 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search products by name or formulation..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3.5 rounded-full bg-white border border-slate-300 text-sm text-[#0F172A] placeholder-slate-400 shadow-sm transition-all duration-300 focus:outline-none focus:border-[#0F172A] focus:ring-2 focus:ring-[#0F172A]/10"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-4 text-xs font-medium text-slate-400 hover:text-slate-700"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Category Filter Pills (Sticky) */}
      <section className="sticky top-[76px] lg:top-[96px] z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80 py-4 px-6 md:px-10 transition-all">
        <div className="mx-auto max-w-[1400px] flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
          {CATEGORIES.map((cat) => {
            const isSelected =
              selectedCategory.toLowerCase() === cat.id.toLowerCase() ||
              selectedCategory.toLowerCase() === cat.name.toLowerCase();

            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full text-xs font-medium tracking-wide whitespace-nowrap transition-all duration-300 ${
                  isSelected
                    ? "bg-[#0F172A] text-white shadow-md shadow-[#0F172A]/10 scale-[1.02]"
                    : "bg-[#F8FAFC] text-slate-600 hover:bg-slate-200/70 hover:text-[#0F172A] border border-slate-200/60"
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>
      </section>

      {/* Product Catalogue Grid */}
      <section className="py-16 md:py-24 px-6 md:px-10 bg-[#F8FAFC]">
        <div className="mx-auto max-w-[1400px]">
          {filteredProducts.length === 0 ? (
            <div className="py-24 text-center rounded-[18px] bg-white border border-slate-200 p-12 max-w-xl mx-auto shadow-sm">
              <h3 className="font-display text-2xl text-[#0F172A]">No products found</h3>
              <p className="mt-2 text-sm text-slate-500">
                We couldn't find any products matching "{searchQuery}". Try searching for another term or select a category above.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory("all");
                  setSearchQuery("");
                }}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0F172A] px-6 py-3 text-xs font-medium text-white hover:bg-slate-800 transition"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid gap-6 sm:gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredProducts.map((product, idx) => {
                const inquiryMailto = createInquiryMailto(product.name);

                return (
                  <Reveal key={product.id} delay={(idx % 3) * 0.06}>
                    <div className="group relative flex flex-col h-full rounded-[18px] bg-white border border-slate-200/80 shadow-[0_4px_20px_rgba(15,23,42,0.04)] overflow-hidden transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(15,23,42,0.09)]">
                      {/* Image Container (~65% height of card) */}
                      <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-slate-100 flex items-center justify-center">
                        <ProductImage product={product} />
                      </div>

                      {/* Content Area */}
                      <div className="flex flex-col justify-between flex-1 p-6 md:p-8">
                        <div>
                          {/* Category Badge */}
                          <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#0F172A]/70 bg-slate-100 px-3 py-1 rounded-full mb-3">
                            {product.category}
                          </span>

                          {/* Product Title */}
                          <h3 className="font-display text-2xl text-[#0F172A] leading-snug group-hover:text-slate-700 transition-colors">
                            {product.name}
                          </h3>

                          {/* Short Subtitle Only */}
                          <p className="mt-1 text-sm text-slate-500 font-medium leading-relaxed">
                            {product.subtitle}
                          </p>
                        </div>

                        {/* Inquire Now Button */}
                        <div className="mt-8 pt-4 border-t border-slate-100">
                          <a
                            href={inquiryMailto}
                            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F172A] hover:text-slate-600 transition-colors group/btn"
                          >
                            Inquire Now
                            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5 text-[#0F172A]" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-28 px-6 md:px-10 bg-white border-t border-slate-200/80">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <div className="inline-flex items-center justify-center h-12 w-12 rounded-full bg-slate-100 text-[#0F172A] mb-6">
              <Mail className="h-5 w-5" />
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-display text-3xl md:text-5xl text-[#0F172A] tracking-tight leading-tight text-balance">
              Need more information about our products?
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-4 text-base md:text-lg text-slate-600 font-normal leading-relaxed">
              Our team will assist you with product details, bulk orders, and distribution inquiries.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-8">
              <a
                href="mailto:cosdvlpharmaceutical@gmail.com?subject=Medical%20Team%20Inquiry"
                className="inline-flex items-center gap-3 rounded-full bg-[#0F172A] px-8 py-4 text-sm font-semibold text-white shadow-lg shadow-[#0F172A]/10 transition-all duration-300 hover:bg-slate-800 hover:shadow-xl hover:scale-[1.02]"
              >
                Contact Medical Team
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
