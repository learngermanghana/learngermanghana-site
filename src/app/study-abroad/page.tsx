import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { TrackedExternalLink } from "@/components/TrackedExternalLink";
import { SITE, studyGermanyWhatsAppLink } from "@/lib/site";
import { studyCountries } from "@/lib/study-countries";

const title = "Study Abroad from Ghana | Germany, Austria & Switzerland";
const description = "Compare study destinations in Germany, Austria and Switzerland from Ghana. Get independent university application, document review and student visa preparation support in Accra.";
const url = `https://${SITE.primaryDomain}/study-abroad`;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/study-abroad" },
  openGraph: { title, description, url, type: "website", siteName: SITE.brand, images: ["/study/campus-student-germany.webp"] },
  twitter: { card: "summary_large_image", title, description, images: ["/study/campus-student-germany.webp"] },
};

export default function StudyAbroadPage() {
  return (
    <div className="bg-[#faf9f5] text-[#142138]">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "CollectionPage", name: title, description, url, mainEntity: { "@type": "ItemList", itemListElement: studyCountries.map((country, index) => ({ "@type": "ListItem", position: index + 1, name: `Study in ${country.name} from Ghana`, url: `https://${SITE.primaryDomain}${country.path}` })) } }} />
      <div className="mx-auto grid max-w-[1320px] gap-10 px-[18px] py-8 sm:px-8 sm:py-12 lg:gap-12">
        <nav aria-label="Breadcrumb" className="text-sm text-[#536176]"><Link href="/" className="font-semibold text-[#174bbb] hover:underline">Home</Link> <span aria-hidden="true">/</span> <span aria-current="page">Study abroad</span></nav>
        <header className="max-w-4xl">
          <p className="text-xs font-extrabold uppercase tracking-[.08em] text-[#174bbb]">University and visa support · Accra, Ghana</p>
          <h1 className="mt-3 text-[clamp(2.65rem,6vw,4.65rem)] font-extrabold leading-[1.02] tracking-[-.055em]">Study abroad <span className="text-[#174bbb]">from Ghana.</span></h1>
          <p className="mt-5 max-w-3xl text-lg leading-7 text-[#536176]">Explore degree options in Germany, Austria and Switzerland. Compare university requirements, the language of instruction and application pathways, then contact our team for independent enquiries and support.</p>
        </header>
        <section aria-labelledby="destinations-heading">
          <h2 id="destinations-heading" className="text-3xl font-extrabold tracking-tight">Choose your study destination</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {studyCountries.map(country => (
              <article key={country.path} className="flex flex-col overflow-hidden rounded-2xl border border-[#e3e2dd] bg-white">
                <Image src={country.image} alt={country.imageAlt} width={1125} height={750} sizes="(max-width: 768px) 100vw, 33vw" className="aspect-[1.5] w-full object-cover" />
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="text-2xl font-extrabold tracking-tight">Study in {country.name}</h3>
                  <p className="mb-5 mt-3 flex-1 text-sm leading-6 text-[#536176]">{country.summary}</p>
                  <Link href={country.path} className="inline-flex min-h-11 items-center gap-2 self-start font-extrabold text-[#174bbb] hover:underline">View {country.name} guide <span aria-hidden="true">→</span></Link>
                  <a href={country.photoSource} target="_blank" rel="noopener noreferrer" className="mt-2 text-xs text-[#536176] underline underline-offset-2">Illustrative photo: {country.photoCredit}</a>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section aria-labelledby="support-heading" className="rounded-2xl border border-[#dbe4f4] bg-[#f0f5fc] p-5 sm:p-8">
          <h2 id="support-heading" className="text-3xl font-extrabold tracking-tight">Already have admission or a visa appointment?</h2>
          <p className="mt-3 max-w-3xl leading-7 text-[#536176]">You can request individual services: academic eligibility checks, university application and form assistance, document review, CV or motivation letter feedback, and mock visa interview preparation. Choose your destination to see official resources and the appropriate student visa or residence guidance.</p>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-[#536176]">Start on WhatsApp. If documents are needed, we share a restricted Google Drive folder. We discuss fees before work begins; admission and visa decisions remain with universities and the relevant authorities.</p>
          <TrackedExternalLink href={studyGermanyWhatsAppLink("study abroad support for Germany, Austria or Switzerland")} eventLabel="whatsapp" eventSource="study_abroad" target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex min-h-12 items-center justify-center rounded-lg bg-[#087b55] px-5 py-3 text-sm font-extrabold text-white hover:bg-[#075f43]">Enquire on WhatsApp ↗</TrackedExternalLink>
        </section>
      </div>
    </div>
  );
}
