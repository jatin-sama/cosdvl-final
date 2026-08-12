export interface ProductItem {
  id: string;
  name: string;
  subtitle: string;
  category: string;
  description: string;
  image?: string;
  tag?: string;
}

export interface CategoryInfo {
  id: string;
  name: string;
  description: string;
  image?: string;
}

export const CATEGORIES: CategoryInfo[] = [
  { id: "all", name: "All Products", description: "Complete dermatology and pharmaceutical product range." },
  { id: "sunscreen", name: "Sunscreen", description: "Advanced broad-spectrum photo-protection formulations." },
  { id: "anti-acne", name: "Anti Acne", description: "Targeted dermatological care for acne-prone skin." },
  { id: "moisturizers", name: "Moisturizers", description: "Deep barrier repair and 24-hour hydrators." },
  { id: "hair-care", name: "Hair Care", description: "Trichological treatments for hair health and restoration." },
  { id: "steroids", name: "Steroids", description: "Topical corticosteroid solutions for inflammatory conditions." },
  { id: "melasma", name: "Melasma", description: "Depigmenting and radiance-restoring skin formulations." },
  { id: "anti-histamine", name: "Anti Histamine", description: "Systemic anti-allergic and soothing dermatological care." },
  { id: "antifungal", name: "Antifungal", description: "Broad-spectrum anti-fungal therapies for skin and scalp." },
];

export const PRODUCTS: ProductItem[] = [
  // Sunscreen
  {
    id: "uvtouch-matte-sunscreen",
    name: "UV Touch Matte Sunscreen",
    subtitle: "Ultra-Light Photoprotection Gel",
    category: "Sunscreen",
    description: "Ultra-light broad-spectrum photoprotection gel-cream engineered for sensitive and daily wear.",
    tag: "Broad Spectrum Protection",
    image: "/Uv Touch Matte Sunscreen Gel.jpeg",
  },

  // Anti Acne
  {
    id: "redupore-acne",
    name: "Redupore Acne",
    subtitle: "Pore-Refining Anti-Acne Treatment",
    category: "Anti Acne",
    description: "Pore-refining anti-acne treatment formulation targeting blemishes and excess sebum.",
    tag: "Targeted Blemish Care",
    image: "/ReduPore ACNE Cream.jpeg",
  },

  // Moisturizers
  {
    id: "hydrafeel-5d-cream",
    name: "Hydrafeel 5D Cream",
    subtitle: "Intensive 5D Moisturizing Cream",
    category: "Moisturizers",
    description: "5D multi-molecular hydration cream for intense barrier repair and moisture retention.",
    tag: "5D Multi-Hydration",
    image: "/HydraFeel 5D intensive Moisturizing Cream.jpeg",
  },
  {
    id: "hydrafeel-5d-lotion",
    name: "Hydrafeel 5D Lotion",
    subtitle: "Deep Hydration Barrier Lotion",
    category: "Moisturizers",
    description: "Lightweight 5D hydration lotion offering smooth application and long-lasting barrier defence.",
    tag: "Deep Moisturizing Lotion",
  },
  {
    id: "hydraface-ac-spf-30",
    name: "Hydraface AC (SPF 30)",
    subtitle: "Daily Hydrating Day Cream SPF 30",
    category: "Moisturizers",
    description: "Dual-action hydrating day cream infused with broad-spectrum SPF 30 for daily facial protection.",
    tag: "Hydrating Day SPF 30",
    image: "/HydraFace AC Acne Moisturizer cream.jpeg",
  },
  {
    id: "dewface-cream",
    name: "Dewface Cream",
    subtitle: "Vitalizing Glow Facial Cream",
    category: "Moisturizers",
    description: "Nourishing facial cream designed to replenish skin vitality and impart a healthy dew glow.",
    tag: "Skin Replenishing Cream",
    image: "/DewFace Ultra Moisturizing Cream.jpeg",
  },
  {
    id: "cosfeel-cleansing-lotion",
    name: "Cosfeel Cleansing Lotion",
    subtitle: "Gentle Non-Foaming Cleanser",
    category: "Moisturizers",
    description: "Gentle non-foaming dermatological cleansing lotion maintaining natural skin balance.",
    tag: "Gentle Cleansing",
    image: "/Cosfeel Face Cleansing Lotion.jpeg",
  },
  {
    id: "cosgluta-3g-facewash",
    name: "Cosgluta 3G Facewash",
    subtitle: "Glutathione Radiance Facewash",
    category: "Moisturizers",
    description: "Triple-action facewash formulated with antioxidant Glutathione for clear, radiant skin.",
    tag: "Radiance Facewash",
    image: "/Cosgluta 3G Facewash Gel.png",
  },

  // Steroids
  {
    id: "mpotent-cream",
    name: "Mpotent Cream",
    subtitle: "Topical Corticosteroid Cream",
    category: "Steroids",
    description: "Potent topical corticosteroid cream for targeted control of inflammatory dermatoses.",
    tag: "Topical Anti-Inflammatory",
  },
  {
    id: "mpotent-lotion",
    name: "Mpotent Lotion",
    subtitle: "Fluid Corticosteroid Lotion",
    category: "Steroids",
    description: "Fluid corticosteroid formulation ideal for application over wider or hairy body areas.",
    tag: "Topical Fluid Therapy",
  },
  {
    id: "mpotent-f-15gm",
    name: "Mpotent F 15gm",
    subtitle: "Dual-Action Anti-Inflammatory Ointment",
    category: "Steroids",
    description: "Combination anti-inflammatory and antibacterial topical ointment in 15g pack.",
    tag: "Combination Therapy",
    image: "/Mpotent-F Cream.jpeg",
  },
  {
    id: "cpotent-cream",
    name: "Cpotent Cream",
    subtitle: "High-Efficacy Corticosteroid Cream",
    category: "Steroids",
    description: "High-efficacy topical corticosteroid cream for resistant dermatological conditions.",
    tag: "High Efficacy Relief",
    image: "/Cpotent Cream.png",
  },
  {
    id: "hpotent-cream",
    name: "Hpotent Cream",
    subtitle: "Acute Anti-Inflammatory Relief",
    category: "Steroids",
    description: "Soothing anti-inflammatory cream formulated for acute flare-up management.",
    tag: "Acute Skin Care",
    image: "/HSPotent Cream.jpeg",
  },
  {
    id: "hpotent-s3",
    name: "HPotent S3",
    subtitle: "Keratolytic Corticosteroid Formulation",
    category: "Steroids",
    description: "Synergistic corticosteroid and keratolytic formulation for scaly hyperkeratotic lesions.",
    tag: "Keratolytic Synergy",
  },

  // Hair Care
  {
    id: "tab-reversidil-2-5mg",
    name: "Tab. Reversidil 2.5mg",
    subtitle: "Trichological Restoration 2.5mg",
    category: "Hair Care",
    description: "Systemic trichological formulation engineered to promote hair growth and density (2.5mg).",
    tag: "Trichological Solution 2.5mg",
  },
  {
    id: "tab-reversidil-1-25mg",
    name: "Tab. Reversidil 1.25mg",
    subtitle: "Hair Density Maintenance 1.25mg",
    category: "Hair Care",
    description: "Low-dose systemic trichological tablet for hair restoration maintenance (1.25mg).",
    tag: "Trichological Solution 1.25mg",
  },
  {
    id: "tab-odfina",
    name: "Tab. ODFina",
    subtitle: "Targeted Anti-Alopecia Therapy",
    category: "Hair Care",
    description: "Targeted oral anti-androgenic therapy designed to combat androgenetic alopecia.",
    tag: "Anti-Alopecia Therapy",
    image: "/ODFina Finasteride Tablet.jpeg",
  },

  // Melasma
  {
    id: "melahyde-cream",
    name: "Melahyde Cream",
    subtitle: "Advanced Depigmenting Cream",
    category: "Melasma",
    description: "Advanced depigmenting cream for reducing hyperpigmentation and melasma spots.",
    tag: "Targeted Depigmentation",
    image: "/Melahyde Cream.jpeg",
  },
  {
    id: "cojicos-lite-cream",
    name: "Cojicos Lite Cream",
    subtitle: "Kojic Acid Skin Brightener",
    category: "Melasma",
    description: "Gentle skin-brightening cream formulated with Kojic acid and antioxidants.",
    tag: "Skin Brightening",
    image: "/Cojicos Lite Cream.jpeg",
  },
  {
    id: "tab-oxistress-hc",
    name: "Tab. Oxistress HC",
    subtitle: "Systemic Antioxidant Complex",
    category: "Melasma",
    description: "Systemic antioxidant tablet designed to combat cellular oxidative stress in skin.",
    tag: "Systemic Antioxidant",
  },
  {
    id: "tab-cosgluta",
    name: "Tab. Cosgluta",
    subtitle: "Oral Glutathione Supplement",
    category: "Melasma",
    description: "Oral L-Glutathione supplement supporting overall skin brightness and detoxification.",
    tag: "Oral Glutathione",
    image: "/Cosgluta Tablets.jpeg",
  },
  {
    id: "tab-biszin",
    name: "Tab. Biszin",
    subtitle: "Mineral Skin Repair Complex",
    category: "Melasma",
    description: "Nutraceutical formulation enriched with zinc and essential minerals for skin repair.",
    tag: "Mineral Supplement",
  },

  // Anti Histamine
  {
    id: "dvhist-l-5mg",
    name: "Dvhist L 5mg",
    subtitle: "Non-Drowsy Anti-Allergic 5mg",
    category: "Anti Histamine",
    description: "Non-drowsy 2nd generation antihistamine tablet for rapid relief of allergic skin reactions (5mg).",
    tag: "Anti-Allergic Relief 5mg",
  },
  {
    id: "dvhist-l-10mg",
    name: "Dvhist L 10mg",
    subtitle: "Systemic Anti-Histamine 10mg",
    category: "Anti Histamine",
    description: "Higher strength antihistamine formulation for severe systemic allergic pruritus (10mg).",
    tag: "Anti-Allergic Relief 10mg",
    image: "/Dvhist L 10 Levocetirizine Tablets.png",
  },

  // Antifungal
  {
    id: "convenox-100mg",
    name: "Convenox 100mg",
    subtitle: "Oral Antifungal Capsule 100mg",
    category: "Antifungal",
    description: "Systemic broad-spectrum oral antifungal capsule formulation (100mg).",
    tag: "Systemic Antifungal 100mg",
    image: "/Convenox 100mg Capsules.jpeg",
  },
  {
    id: "convenox-200mg",
    name: "Convenox 200mg",
    subtitle: "Broad-Spectrum Antifungal 200mg",
    category: "Antifungal",
    description: "High-potency systemic antifungal capsule for persistent fungal skin infections (200mg).",
    tag: "Systemic Antifungal 200mg",
    image: "/Convenox 200mg Capsules.jpeg",
  },
  {
    id: "lufthanza-cream",
    name: "Lufthanza Cream",
    subtitle: "Rapid Relief Antifungal Cream",
    category: "Antifungal",
    description: "Topical antifungal cream providing rapid symptomatic relief and fungal eradication.",
    tag: "Topical Antifungal",
    image: "/Lufthanza Cream.png",
  },
  {
    id: "lufthanza-plus-cream",
    name: "Lufthanza+ Cream",
    subtitle: "Dual-Action Antifungal & Soothing",
    category: "Antifungal",
    description: "Enhanced dual-action antifungal and anti-inflammatory cream for itchy skin fungal infections.",
    tag: "Dual Action Antifungal",
  },
  {
    id: "orfolin-af-50gm",
    name: "Orfolin AF 50gm",
    subtitle: "Antifungal Dusting Powder 50g",
    category: "Antifungal",
    description: "Broad-spectrum antifungal dusting powder/cream 50g for moisture-prone areas.",
    tag: "Antifungal 50g Pack",
    image: "/Orfolin AF cream.jpeg",
  },
  {
    id: "dvket-shampoo",
    name: "Dvket Shampoo",
    subtitle: "Therapeutic Antifungal Scalp Cleanser",
    category: "Antifungal",
    description: "Therapeutic anti-dandruff and antifungal scalp cleansing shampoo.",
    tag: "Scalp Care Shampoo",
    image: "/DVKET Shampoo with conditioner.jpeg",
  },
];

/**
 * Returns explicit image path for a product if assigned, otherwise an empty array.
 * Strictly 1-to-1 mapping without fallbacks or guessing.
 */
export function getProductImageSources(product: ProductItem): string[] {
  if (product.image && product.image.trim() !== "") {
    return [product.image];
  }
  return [];
}

/**
 * Constructs structured mailto URL for product inquiry
 */
export function createInquiryMailto(productName: string): string {
  const email = "cosdvlpharmaceutical@gmail.com";
  const subject = encodeURIComponent(`Product Inquiry - ${productName}`);
  const body = encodeURIComponent(
`Hello,

I would like to inquire about ${productName}.

Please share:
• Product details
• Availability
• MOQ
• Distribution information

Thank you.`
  );
  return `mailto:${email}?subject=${subject}&body=${body}`;
}
