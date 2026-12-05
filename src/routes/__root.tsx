import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { type ReactNode } from "react";
import { Analytics } from "@vercel/analytics/react";

import appCss from "../styles.css?url";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { Toaster } from "../components/ui/sonner";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        {error?.message && (
          <p className="mt-4 text-xs text-red-600 font-mono bg-red-50 p-3 rounded-lg border border-red-200 text-left overflow-x-auto max-h-32">
            {error.message}
          </p>
        )}
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "COSDVL Pharmaceuticals — Innovation for the Skin Enlightenment" },
      {
        name: "description",
        content:
          "COSDVL Pharmaceuticals Pvt. Ltd. — Leading dermatology solutions, broad-spectrum sunscreens, glutathione face washes, antifungal creams, and topical treatments trusted by clinicians worldwide.",
      },
      {
        name: "keywords",
        content:
          "COSDVL Pharmaceuticals, Dermatology Products, Evidence-Based Skincare, Sunscreen Gel SPF 50+, Glutathione Face Wash, Antifungal Cream, Topical Corticosteroids, Kojic Acid Cream, Finasteride Tablets, Levocetirizine Tablets, Itraconazole Capsules, Cosmetics Manufacturer Mumbai India, Skin Enlightenment",
      },
      { name: "author", content: "COSDVL Pharmaceuticals Pvt. Ltd." },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
      { name: "googlebot", content: "index, follow, max-snippet:-1, max-image-preview:large" },
      { name: "geo.region", content: "IN-MH" },
      { name: "geo.placename", content: "Navi Mumbai, Thane, Maharashtra, India" },
      { name: "theme-color", content: "#0F172A" },

      // OpenGraph / Facebook
      { property: "og:site_name", content: "COSDVL Pharmaceuticals" },
      {
        property: "og:title",
        content: "COSDVL Pharmaceuticals — Innovation for the Skin Enlightenment",
      },
      {
        property: "og:description",
        content: "Innovative dermatology solutions backed by science, quality and trust. Trusted by doctors and clinics worldwide.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://cosdvl.com/" },
      { property: "og:image", content: "https://cosdvl.com/og-preview.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "COSDVL Pharmaceuticals — Science. Innovation. Skin Enlightenment." },
      { property: "og:locale", content: "en_US" },

      // Twitter Cards
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "COSDVL Pharmaceuticals — Innovation for the Skin Enlightenment" },
      {
        name: "twitter:description",
        content: "Evidence-based dermatological solutions & high-efficacy formulations trusted by healthcare professionals.",
      },
      { name: "twitter:image", content: "https://cosdvl.com/og-preview.png" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "icon", href: "/favicon.png", type: "image/png", sizes: "32x32" },
      { rel: "icon", href: "/COSDVL%20LOGO.png", type: "image/png", sizes: "192x192" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png", sizes: "180x180" },
      { rel: "manifest", href: "/site.webmanifest" },
      { rel: "canonical", href: "https://cosdvl.com/" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400;1,500&family=Inter:ital,opsz,wght@0,14..32,300;0,14..32,400;0,14..32,500;0,14..32,600;0,14..32,700;1,14..32,300;1,14..32,400&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  const globalSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalBusiness",
        "@id": "https://cosdvl.com/#organization",
        "name": "COSDVL Pharmaceuticals Pvt. Ltd.",
        "alternateName": ["COSDVL", "COSDVL Dermatology", "COSDVL India", "COSDVL Skincare"],
        "url": "https://cosdvl.com/",
        "logo": "https://cosdvl.com/COSDVL%20LOGO.png",
        "image": "https://cosdvl.com/COSDVL%20LOGO.png",
        "description": "COSDVL Pharmaceuticals develops evidence-based dermatology, cosmetic and pharmaceutical solutions trusted by healthcare professionals worldwide.",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "301, Third Floor, Trupti Enclave, H. No. 0118/50-70, Ghansoli, Rabale, Thane",
          "addressLocality": "Navi Mumbai",
          "addressRegion": "Maharashtra",
          "postalCode": "400701",
          "addressCountry": "IN"
        },
        "telephone": "+91-9172103303",
        "email": "cosdvlpharmaceutical@gmail.com",
        "priceRange": "$$",
        "openingHoursSpecification": [
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
            "opens": "09:00",
            "closes": "18:00"
          }
        ]
      },
      {
        "@type": "Brand",
        "@id": "https://cosdvl.com/#brand",
        "name": "COSDVL",
        "alternateName": ["COSDVL Pharmaceuticals", "COSDVL Dermatology", "COSDVL Skincare"],
        "logo": "https://cosdvl.com/COSDVL%20LOGO.png",
        "url": "https://cosdvl.com/",
        "description": "COSDVL is a premier pharmaceutical dermatology brand delivering evidence-based skincare formulations across India and globally."
      },
      {
        "@type": "WebSite",
        "@id": "https://cosdvl.com/#website",
        "url": "https://cosdvl.com/",
        "name": "COSDVL Pharmaceuticals",
        "alternateName": "COSDVL",
        "description": "Innovation for the Skin Enlightenment — Evidence-Based Dermatology Solutions",
        "publisher": {
          "@id": "https://cosdvl.com/#organization"
        },
        "potentialAction": {
          "@type": "SearchAction",
          "target": "https://cosdvl.com/products?search={search_term_string}",
          "query-input": "required name=search_term_string"
        }
      }
    ]
  };

  return (
    <html lang="en">
      <head>
        <HeadContent />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(globalSchema) }}
        />
      </head>
      <body>
        {children}
        <Scripts />
        <Analytics />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <Header />
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
      <Footer />
      <Toaster />
    </QueryClientProvider>
  );
}
