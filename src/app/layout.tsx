import type { Metadata, Viewport } from "next";
import "@fontsource-variable/geist";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "lenis/dist/lenis.css";
import Motion from "@/components/motion";
import "./globals.css";
import { SITE } from "@/lib/data";

const title = "Ahqaf Ali — Full-stack Developer & R&D Engineer";
const description =
  "I build web platforms and autonomous systems in Bareilly, India. Explore AquaSense, MineX, my work at WTFBuilds and my hybrid VTOL research.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.site),
  title: { default: title, template: "%s — Ahqaf Ali" },
  description,
  authors: [{ name: SITE.name, url: SITE.site }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE.site,
    siteName: SITE.name,
    title,
    description,
  },
  twitter: { card: "summary_large_image", creator: "@ahqafali", title, description },
};

export const viewport: Viewport = { themeColor: "#0d0e0e", width: "device-width", initialScale: 1 };

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.name,
  alternateName: SITE.handle,
  jobTitle: SITE.role,
  email: "mailto:" + SITE.email,
  url: SITE.site,
  sameAs: [SITE.git, SITE.linkedin],
  worksFor: ["WTFBuilds", "EduSphere Technologies", "Invertis Incubation Center"].map((name) => ({
    "@type": "Organization",
    name,
  })),
};

const initTheme = `try{if(localStorage.getItem("aq.theme")==="light"){document.documentElement.dataset.theme="light"}}catch{}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initTheme }} />
      </head>
      <body>
        <Motion />
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
        />
      </body>
    </html>
  );
}
