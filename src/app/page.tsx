import type { Metadata } from "next";
import { ClassroomLanding } from "@/components/ClassroomLanding";
import { JsonLd } from "@/components/JsonLd";
import { SITE } from "@/lib/site";

const homeTitle = "Learn German Ghana | German Classes in Accra & Online";
const description = "Learn German with Learn Language Education Academy in Awoshie, Accra. Choose in-person, live online, hybrid or self-study courses with recorded lectures. Register on Falowen.";

export const metadata: Metadata = {
  title: { absolute: homeTitle },
  description,
  keywords: ["learn German online", "German classes Ghana", "online German classes worldwide", "German language school Ghana", "Goethe sample test", "Goethe exam practice", "German placement test", "German course books", "Falowen"],
  alternates: { canonical: "/" },
  openGraph: {
    title: homeTitle,
    siteName: SITE.websiteName,
    description,
    url: "/",
    type: "website",
    images: [{ url: "/classroom/falowen-class-hero.webp", alt: "Learn Language Education Academy classroom" }],
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description,
    images: ["/classroom/falowen-class-hero.webp"],
  },
};

export default function HomePage() {
  return <>
    <JsonLd data={{
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: SITE.websiteName,
      alternateName: SITE.brand,
      url: `https://${SITE.primaryDomain}/`,
    }} />
    <ClassroomLanding />
  </>;
}
