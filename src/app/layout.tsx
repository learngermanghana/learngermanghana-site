import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { WhatsAppContact } from "@/components/WhatsAppContact";
import { JsonLd } from "@/components/JsonLd";
import { SITE } from "@/lib/site";

const baseUrl = new URL(`https://${SITE.primaryDomain}`);

export const metadata: Metadata = {
  metadataBase: baseUrl,
  title: {
    default: `${SITE.brand} | Learn German & French`,
    template: `%s | ${SITE.brand}`,
  },
  icons: {
    icon: "/logo.svg",
    shortcut: "/logo.svg",
    apple: "/logo.svg",
  },
  description:
    "Learn German in Accra or online with Learn Language Education Academy. Join live classes, buy Falowen German books, practise Goethe-style sample tests, or take a free placement test.",
  openGraph: {
    type: "website",
    url: baseUrl,
    siteName: SITE.brand,
    locale: "en_GH",
    title: `${SITE.brand} | Learn German & French`,
    description:
      "Learn German in Accra or online with Learn Language Education Academy. Join live classes, buy German books, practise Goethe-style sample tests, or take a free placement test.",
    images: [
      {
        url: new URL("/hero/hero.jpg", baseUrl),
        alt: "Learn Language Education Academy students studying German and French",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.brand} | Learn German & French`,
    description:
      "Learn German with Learn Language Education Academy in Ghana: live classes, Falowen German books, Goethe-style mock exams and self-paced learning with tutor and AI support.",
    images: [new URL("/hero/hero.jpg", baseUrl)],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "education",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: SITE.brand,
    alternateName: SITE.websiteName,
    url: baseUrl.toString(),
    description: "German and French language academy offering tutor-led learning in Awoshie, Accra and online.",
    email: SITE.email,
    telephone: `+${SITE.phoneIntl}`,
    areaServed: { "@type": "Country", name: "Ghana" },
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address,
      addressLocality: "Accra",
      addressCountry: "GH",
    },
    sameAs: [
      "https://www.instagram.com/lleaghana/",
      "https://www.youtube.com/@LLEAGhana",
      "https://www.tiktok.com/@lleaghana",
    ],
  };

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "German and French language classes",
    provider: {
      "@type": "Organization",
      name: SITE.brand,
      url: baseUrl.toString(),
    },
    areaServed: {
      "@type": "Country",
      name: "Ghana",
    },
    availableChannel: {
      "@type": "ServiceChannel",
      serviceLocation: {
        "@type": "Place",
        name: "Awoshie, Accra",
      },
      serviceUrl: baseUrl.toString(),
    },
  };

  return (
    <html lang="en">
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8991390842894141"
          crossOrigin="anonymous"
        />
        <script async src="https://www.googletagmanager.com/gtag/js?id=AW-11200479914" />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());

gtag('config', 'AW-11200479914');`,
          }}
        />
        <JsonLd data={organizationSchema} />
        <JsonLd data={serviceSchema} />
      </head>
      <body className="min-h-screen bg-neutral-50 text-neutral-900 antialiased">
        <Navbar />
        <main className="min-h-[70vh]">{children}</main>
        <Footer />
        <WhatsAppContact />
      </body>
    </html>
  );
}
