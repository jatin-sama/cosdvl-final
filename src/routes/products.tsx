import { createFileRoute } from "@tanstack/react-router";
import { useState, useRef, type ReactNode } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Search, ShieldCheck } from "lucide-react";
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
          "COSDVL, COSDVL Products, COSDVL Dermatology Portfolio, COSDVL Formulations, Sunscreen Gel SPF 50, Glutathione Facewash, Clobetasol Cream, Luliconazole Cream, Levocetirizine Tablets, Finasteride Tablets, Itraconazole Capsules, Ketoconazole Soap, Kojic Acid Cream, COSDVL India",
      },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
      { property: "og:site_name", content: "COSDVL Pharmaceuticals" },
      { property: "og:title", content: "Dermatology & Cosmetics Portfolio — COSDVL Pharmaceuticals" },
      {
        property: "og:description",
        content:
          "Scientifically formulated pharmaceutical dermatology portfolio: Sunscreens, anti-acne, anti-fungal, hair care, moisturizers & pigmentation treatments.",
      },
      { property: "og:url", content: "https://cosdvl.com/products" },
      { property: "og:image", content: "https://cosdvl.com/COSDVL%20LOGO.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "COSDVL Dermatology & Cosmetics Catalog" },
      {
        name: "twitter:description",
        content: "Explore evidence-based dermatology formulations and pharmaceutical active skincare catalog.",
      },
      { name: "twitter:image", content: "https://cosdvl.com/COSDVL%20LOGO.png" },
    ],
    links: [{ rel: "canonical", href: "https://cosdvl.com/products" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          "name": "COSDVL Dermatology & Cosmetic Formulations",
          "url": "https://cosdvl.com/products",
          "numberOfItems": PRODUCTS.length,
          "itemListElement": PRODUCTS.slice(0, 10).map((p, idx) => ({
            "@type": "ListItem",
            "position": idx + 1,
            "item": {
              "@type": "Product",
              "name": p.name,
              "category": p.category,
              "description": p.subtitle,
              "image": p.image ? `https://cosdvl.com${p.image}` : "https://cosdvl.com/COSDVL%20LOGO.png",
              "brand": {
                "@type": "Brand",
                "name": "COSDVL"
              }
            }
          }))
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
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function ProductImage({ product }: { product: ProductItem }) {
  const [imageError, setImageError] = useState(false);
  const hasExplicitImage = Boolean(product.image && product.image.trim() !== "");

  if (!hasExplicitImage || imageError) {
    return (
      <div className="relative h-full w-full flex flex-col items-center justify-center p-6 bg-[#F4F4F1] select-none">
        <img
          src="/COSDVL%20LOGO.png"
          alt="COSDVL Pharmaceuticals"
          className="max-h-14 w-auto object-contain opacity-25 transition-transform duration-500 group-hover:scale-105"
        />
        <span className="mt-3 text-[9.5px] font-semibold uppercase tracking-widest text-[#0B1629]/30">
          {product.category}
        </span>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full flex items-center justify-center p-6 bg-gradient-to-b from-[#FAFAF8] to-white overflow-hidden">
      <img
        src={product.image}
        alt={product.name}
        loading="lazy"
        onError={() => setImageError(true)}
        className="max-h-full max-w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.06]"
      />
    </div>
  );
}

import { ProductInquiryModal } from "@/components/ProductInquiryModal";

function ProductCard({
  product,
  index,
  onInquire,
}: {
  product: ProductItem;
  index: number;
  onInquire: (productName: string) => void;
}) {
  return (
    <Reveal delay={(index % 4) * 0.07}>
      <div className="group relative flex flex-col h-full bg-white border border-[#E4E4E0]/80 overflow-hidden transition-all duration-500 ease-out hover:-translate-y-2 hover:shadow-[var(--shadow-xl)] hover:border-[#E4E4E0]">
        {/* Image Container */}
        <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-[#E4E4E0]/60 flex items-center justify-center">
          <ProductImage product={product} />

          {/* Hover overlay with quick inquiry */}
          <div className="absolute inset-0 bg-[#0B1629]/0 group-hover:bg-[#0B1629]/6 transition-colors duration-400" />
        </div>

        {/* Content */}
        <div className="flex flex-col justify-between flex-1 p-6">
          <div>
            {/* Category */}
            <span className="inline-block text-[9.5px] font-semibold uppercase tracking-[0.18em] text-[#2B5BA8] mb-3">
              {product.category}
            </span>

            {/* Name */}
            <h3
              className="font-display font-medium text-[#0B1629] leading-snug transition-colors duration-200 group-hover:text-[#2B5BA8]"
              style={{ fontSize: "clamp(1.25rem, 2vw, 1.5rem)" }}
            >
              {product.name}
            </h3>

            {/* Subtitle */}
            <p className="mt-2 text-[13px] text-[#445571] font-light leading-relaxed">
              {product.subtitle}
            </p>
          </div>

          {/* CTA — slides up from bottom on hover */}
          <div className="mt-6 pt-5 border-t border-[#E4E4E0]/60 flex items-center justify-between">
            <button
              type="button"
              onClick={() => onInquire(product.name)}
              className="inline-flex items-center gap-2 text-[12.5px] font-semibold uppercase tracking-[0.08em] text-[#0B1629] hover:text-[#2B5BA8] transition-colors group/btn cursor-pointer"
            >
              Inquire Now
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" />
            </button>
            {/* Category accent dot */}
            <div className="h-6 w-6 rounded-full border border-[#E4E4E0] flex items-center justify-center">
              <div className="h-1.5 w-1.5 rounded-full bg-[#2B5BA8]" />
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [inquiryProduct, setInquiryProduct] = useState<string | null>(null);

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
    <div className="min-h-screen bg-[#FAFAF8] text-[#0B1629] antialiased pt-24 md:pt-32">

      {/* ─── Hero ─── */}
      <section className="relative overflow-hidden bg-white pt-16 md:pt-28 pb-14 md:pb-18 px-6 md:px-10 border-b border-[#E4E4E0]/60">
        {/* Molecular dot pattern */}
        <div className="pointer-events-none absolute inset-0 opacity-[0.03]">
          <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="molecular-pattern" width="64" height="64" patternUnits="userSpaceOnUse">
                <circle cx="32" cy="32" r="2" fill="#0B1629" />
                <circle cx="8" cy="8" r="1.5" fill="#0B1629" />
                <circle cx="56" cy="8" r="1.5" fill="#0B1629" />
                <circle cx="8" cy="56" r="1.5" fill="#0B1629" />
                <circle cx="56" cy="56" r="1.5" fill="#0B1629" />
                <line x1="8" y1="8" x2="32" y2="32" stroke="#0B1629" strokeWidth="0.4" />
                <line x1="56" y1="8" x2="32" y2="32" stroke="#0B1629" strokeWidth="0.4" />
                <line x1="8" y1="56" x2="32" y2="32" stroke="#0B1629" strokeWidth="0.4" />
                <line x1="56" y1="56" x2="32" y2="32" stroke="#0B1629" strokeWidth="0.4" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#molecular-pattern)" />
          </svg>
        </div>

        <div className="relative z-10 mx-auto max-w-[1400px]">
          <Reveal>
            <p className="eyebrow-brand mb-5">Therapeutic Portfolio</p>
          </Reveal>
          <Reveal delay={0.06}>
            <h1
              className="font-display font-light text-[#0B1629] tracking-tight leading-[1.06] max-w-4xl text-balance"
              style={{ fontSize: "clamp(2.25rem, 5.5vw, 4.75rem)" }}
            >
              Our Product Based Formulation
              {selectedCategory !== "all" && (
                <span className="italic text-[#445571]">
                  {" "}in {CATEGORIES.find(c => c.id === selectedCategory)?.name ?? selectedCategory}
                </span>
              )}
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 text-[15.5px] text-[#445571] font-light max-w-2xl leading-[1.8]">
              Scientifically formulated dermatology and pharmaceutical products developed with
              quality, safety, and clinical efficacy as first principles.
            </p>
          </Reveal>

          {/* Search Bar */}
          <Reveal delay={0.14}>
            <div className="mt-10 max-w-md">
              <div className="relative flex items-center">
                <Search className="absolute left-4 h-4 w-4 text-[#445571]/50 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search by name, ingredient or category…"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-3.5 rounded-full bg-[#FAFAF8] border border-[#E4E4E0] text-[13.5px] text-[#0B1629] placeholder-[#445571]/45 shadow-[var(--shadow-xs)] transition-all duration-300 focus:outline-none focus:border-[#0B1629] focus:ring-2 focus:ring-[#0B1629]/8 font-light"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute right-4 text-[11.5px] font-medium text-[#445571]/50 hover:text-[#0B1629] transition-colors"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─── Category Filter (Sticky) ─── */}
      <section className="sticky top-[64px] lg:top-[72px] z-30 bg-white/95 backdrop-blur-xl border-b border-[#E4E4E0]/60 py-4 px-6 md:px-10 transition-all shadow-[var(--shadow-xs)]">
        <div className="mx-auto max-w-[1400px] flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
          {CATEGORIES.map((cat) => {
            const isSelected =
              selectedCategory.toLowerCase() === cat.id.toLowerCase() ||
              selectedCategory.toLowerCase() === cat.name.toLowerCase();

            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-[12px] font-medium tracking-[0.04em] whitespace-nowrap transition-all duration-300 flex-shrink-0 ${
                  isSelected
                    ? "bg-[#0B1629] text-white shadow-[var(--shadow-sm)]"
                    : "bg-[#FAFAF8] text-[#445571] hover:bg-[#E4E4E0]/60 hover:text-[#0B1629] border border-[#E4E4E0]"
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>
      </section>

      {/* ─── Product Grid ─── */}
      <section className="py-14 md:py-20 px-6 md:px-10 bg-[#FAFAF8]">
        <div className="mx-auto max-w-[1400px]">
          {filteredProducts.length === 0 ? (
            <div className="py-24 text-center bg-white border border-[#E4E4E0] p-12 max-w-xl mx-auto">
              <h3
                className="font-display font-light text-[#0B1629] mb-3"
                style={{ fontSize: "1.75rem" }}
              >
                No formulations found
              </h3>
              <p className="text-[13.5px] text-[#445571] font-light leading-relaxed">
                We couldn't find any products matching "{searchQuery}". Try a different search term or select a category above.
              </p>
              <button
                onClick={() => { setSelectedCategory("all"); setSearchQuery(""); }}
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#0B1629] px-6 py-3 text-[12.5px] font-medium uppercase tracking-[0.06em] text-white hover:bg-[#2B5BA8] transition-colors"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid gap-5 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredProducts.map((product, idx) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  index={idx}
                  onInquire={(prodName) => setInquiryProduct(prodName)}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-20 md:py-28 px-6 md:px-10 bg-white border-t border-[#E4E4E0]/60">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <p className="eyebrow mb-6">Medical Inquiries</p>
          </Reveal>
          <Reveal delay={0.06}>
            <h2
              className="font-display font-light text-[#0B1629] tracking-tight leading-[1.06] text-balance"
              style={{ fontSize: "clamp(1.875rem, 4vw, 3rem)" }}
            >
              Need detailed formulation data, bulk pricing, or distribution terms?
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-4 text-[15px] text-[#445571] font-light leading-relaxed max-w-xl mx-auto">
              Our medical affairs team provides comprehensive product information,
              clinical documentation, and distributor support.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <button
                type="button"
                onClick={() => setInquiryProduct("General Product Line & Portfolio")}
                className="inline-flex items-center gap-3 rounded-full bg-[#0B1629] px-8 py-4 text-[13px] font-semibold uppercase tracking-[0.06em] text-white shadow-[var(--shadow-md)] transition-all duration-300 hover:bg-[#2B5BA8] hover:shadow-[var(--shadow-brand)] hover:-translate-y-0.5 group cursor-pointer"
              >
                Contact Medical Team
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </button>
              <a
                href="/partner"
                className="inline-flex items-center gap-3 rounded-full border border-[#0B1629] px-8 py-4 text-[13px] font-semibold uppercase tracking-[0.06em] text-[#0B1629] transition-all duration-300 hover:bg-[#0B1629] hover:text-white"
              >
                Partner With Us
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Product Inquiry Form Modal */}
      <ProductInquiryModal
        isOpen={!!inquiryProduct}
        productName={inquiryProduct || ""}
        onClose={() => setInquiryProduct(null)}
      />
    </div>
  );
}
