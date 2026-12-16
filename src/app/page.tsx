import type { Metadata } from "next";
import { ClassroomLanding } from "@/components/ClassroomLanding";

export const metadata: Metadata = {
  title: "Learn German Online | Classes, Free Placement Test, Goethe Practice & Books",
  description: "Learn German from anywhere with Learn Language Education Academy, based in Ghana. Join live online classes, take a free A1–B1 placement test, practise Goethe-style exams and shop Falowen German books.",
  keywords: ["learn German online", "German classes Ghana", "online German classes worldwide", "German language school Ghana", "Goethe sample test", "Goethe exam practice", "German placement test", "German course books", "Falowen"],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Learn German from Anywhere | Learn Language Education Academy",
    description: "German classes online and in Accra, free placement testing, independent Goethe-style exam practice and Falowen books.",
    url: "/",
    type: "website",
    images: [{ url: "/classroom/falowen-class-hero.webp", alt: "Learn Language Education Academy classroom" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Learn German from Anywhere | Learn Language Education Academy",
    description: "Classes, placement tests, Goethe-style exam practice and German books powered by Falowen.",
    images: ["/classroom/falowen-class-hero.webp"],
  },
};

export default function HomePage() {
  return <ClassroomLanding />;
}
