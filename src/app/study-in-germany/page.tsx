import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { TrackedExternalLink } from "@/components/TrackedExternalLink";
import { LINKS, SITE, STUDY_GERMANY_WHATSAPP_LINK, studyGermanyWhatsAppLink } from "@/lib/site";

const title = "Study in Germany from Ghana | University & Visa Support";
const description = "Study in Germany from Ghana. Get university application help, document review, form assistance and student visa interview preparation in Accra.";
const siteUrl = `https://${SITE.primaryDomain}`;
const pagePath = "/study-in-germany";
const pageUrl = siteUrl + pagePath;

export const metadata: Metadata = {
  // Keep this search title concise instead of appending the long global title template.
  title: { absolute: title },
  description,
  alternates: { canonical: pagePath },
  openGraph: {
    title,
    description,
    type: "website",
    url: pageUrl,
    siteName: SITE.brand,
    locale: "en_GH",
    images: [{ url: "/classroom/falowen-class-group.webp", alt: "Learners at Learn Language Education Academy in Accra" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/classroom/falowen-class-group.webp"],
  },
};

// Static study enquiries. Add specific, verified programme adverts here later,
// including the official university link and current application deadline.
const options = [
  {
    name: "Bachelor’s programmes",
    description: "Finished secondary school or planning your first degree? Let's discuss your qualifications and possible undergraduate pathways.",
    interest: "Bachelor's programmes in Germany",
  },
  {
    name: "Master’s programmes",
    description: "Already have a university degree? Get help narrowing down postgraduate options that fit your academic background and goals.",
    interest: "Master's programmes in Germany",
  },
  {
    name: "English-taught programmes",
    description: "Prefer to study in English? Explore suitable programmes and check their individual academic and language requirements.",
    interest: "English-taught university programmes in Germany",
  },
] as const;

const services = [
  {
    id: "university-application-support",
    name: "University application support",
    description: "Explore suitable programmes, organise requirements and get guidance throughout your university application.",
    interest: "university application support",
  },
  {
    id: "eligibility-assessment",
    name: "Eligibility assessment",
    description: "Review your academic and language background against your intended programme’s requirements and discuss possible next steps.",
    interest: "an academic and university eligibility assessment",
  },
  {
    id: "application-form-assistance",
    name: "Application form assistance",
    description: "Already have an application or student visa form? We help you understand the fields and complete them accurately using the information you provide.",
    interest: "university or student visa application form assistance",
  },
  {
    id: "document-review",
    name: "Document review & pre-visa assessment",
    description: "Already have admission or a visa appointment? We review your documents for completeness, consistency and readiness against the relevant checklist.",
    interest: "a document review and pre-visa appointment assessment",
  },
  {
    id: "visa-interview-preparation",
    name: "Visa interview preparation",
    description: "Practise explaining your genuine study plans in a mock interview, get personalised feedback and build confidence before your appointment.",
    interest: "student visa interview preparation and mock interviews",
  },
  {
    id: "cv-motivation-letter",
    name: "CV & motivation letter assistance",
    description: "Get feedback and practical help presenting your own qualifications, experience and motivation clearly and accurately.",
    interest: "CV and motivation letter assistance",
  },
] as const;

const officialResources = [
  {
    name: "DAAD Ghana – admission requirements",
    description: "Review information for applicants from Ghana, including academic qualifications and application routes.",
    href: "https://www.daad-ghana.org/en/study-research-in-germany/eight-steps-to-germany/admission-requirements/",
  },
  {
    name: "DAAD – international degree programmes",
    description: "Explore Bachelor’s and Master’s programmes and filter by language of instruction.",
    href: "https://ip.daad.de/deutschland/studienangebote/international-programmes/en/",
  },
  {
    name: "uni-assist – application guidance",
    description: "Check the application process if your chosen university directs you to uni-assist.",
    href: "https://www.uni-assist.de/en/how-to-apply/",
  },
  {
    name: "German Embassy in Accra – student visa information",
    description: "Confirm current visa application instructions and document requirements directly with the embassy.",
    href: "https://accra.diplo.de/gh-en/service/-visainformation/2615318-2615318",
  },
] as const;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": pageUrl + "#webpage",
      url: pageUrl,
      name: title,
      description,
      inLanguage: "en-GH",
      breadcrumb: { "@id": pageUrl + "#breadcrumb" },
      mainEntity: { "@id": pageUrl + "#service" },
    },
    {
      "@type": "BreadcrumbList",
      "@id": pageUrl + "#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteUrl + "/" },
        { "@type": "ListItem", position: 2, name: "Study in Germany", item: pageUrl },
      ],
    },
    {
      "@type": "Service",
      "@id": pageUrl + "#service",
      name: "University application and student visa preparation support in Ghana",
      serviceType: "University application and student visa preparation assistance",
      description,
      url: pageUrl,
      provider: {
        "@type": "EducationalOrganization",
        name: SITE.name,
        url: siteUrl,
        telephone: "+" + SITE.phoneIntl,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Awoshie, Accra",
          addressCountry: "GH",
        },
      },
      areaServed: { "@type": "Country", name: "Ghana" },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Study and visa support services",
        itemListElement: services.map(service => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.name,
            description: service.description,
            url: pageUrl + "#" + service.id,
          },
        })),
      },
    },
  ],
};

const steps = [
  { title: "Tell us what you need", description: "Choose a service and contact us on WhatsApp. Tell us your current application stage and any upcoming appointment." },
  { title: "Discuss your options", description: "We agree on the assistance you need, next steps and applicable service fees before you proceed." },
  { title: "Prepare with our team", description: "We help with your chosen service and share a restricted Google Drive folder if documents are needed. You review your own information before submission." },
] as const;

const requirements = [
  "Academic certificates and transcripts",
  "Language proficiency evidence (where required)",
  "CV or motivation letter (where required)",
  "Additional documents requested by the university",
];

const faqs = [
  {
    question: "Do I need to speak German?",
    answer: "It depends on the programme. Some programmes are taught in English and some in German. We help you identify the language expectations for the specific programme.",
  },
  {
    question: "How can I apply to a German university from Ghana?",
    answer: "Start by shortlisting programmes and checking academic qualifications, language requirements, deadlines and the application route on the university’s own website. Some institutions use uni-assist and others process applications directly. We can help you navigate these steps.",
  },
  {
    question: "Can I study in Germany with WASSCE or a Ghanaian university degree?",
    answer: "Admission depends on the qualification, its recognition and the chosen programme. A WASSCE certificate, diploma or degree needs to be assessed against the specific entry requirements. We can help you check the relevant university and DAAD guidance; the final assessment is made by the institution.",
  },
  {
    question: "Can you help with German student visa interview preparation in Ghana?",
    answer: "Yes. We offer mock interviews and pre-appointment preparation, including reviewing your own study plans and helping you explain your background and choice of programme clearly. We do not provide scripted or misleading answers, and our preparation does not guarantee visa approval.",
  },
  {
    question: "Can I book only a document review or interview preparation session?",
    answer: "Yes. You can request individual services even if you already have an admission offer or a visa appointment. Tell us what you need and your appointment date when you enquire. You do not have to purchase a full university application package.",
  },
  {
    question: "Can you help me fill in my application or visa forms?",
    answer: "We provide administrative assistance understanding and completing forms using your own accurate information. You must verify all answers before signing or submitting them. We do not make decisions on behalf of universities or visa authorities.",
  },
  {
    question: "How do I submit my documents?",
    answer: "Start with a WhatsApp enquiry. Please do not send sensitive documents in your initial message. If documents are needed after our discussion, we can share a restricted Google Drive folder with you. No website upload or new account is required.",
  },
  {
    question: "How much does a service cost?",
    answer: "Contact us to discuss your specific service, whether it is an assessment, document review, form assistance, interview preparation or a complete application. We explain applicable service fees and any separate third-party fees before you decide to proceed.",
  },
  {
    question: "Does your assistance guarantee admission or a visa?",
    answer: "No. Admission decisions are made by universities, and visa decisions are made by the relevant authorities. We provide independent application guidance, not a guarantee of either outcome.",
  },
];

const whatsappClass = "inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#087b55] px-5 py-3 text-center text-sm font-extrabold text-white hover:bg-[#075f43] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#087b55]";
const linkClass = "inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-[#a6aab2] bg-white px-5 py-3 text-center text-sm font-extrabold text-[#142138] hover:bg-[#edf4ff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#174bbb]";
const headingClass = "text-[clamp(1.85rem,3.2vw,2.75rem)] font-extrabold leading-[1.12] tracking-tight text-[#142138]";

function Enquire({ href = STUDY_GERMANY_WHATSAPP_LINK, children = "Enquire on WhatsApp", className = whatsappClass, ariaLabel }: { href?: string; children?: React.ReactNode; className?: string; ariaLabel?: string }) {
  return (
    <TrackedExternalLink href={href} eventLabel="whatsapp" eventSource="study_in_germany" target="_blank" rel="noopener noreferrer" className={className} aria-label={ariaLabel}>
      {children} <span aria-hidden="true">↗</span>
    </TrackedExternalLink>
  );
}

export default function StudyInGermanyPage() {
  return (
    <div className="bg-[#faf9f5] text-[#142138]">
      <JsonLd data={structuredData} />
      <div className="mx-auto grid max-w-[1320px] gap-12 px-[18px] py-8 sm:px-8 sm:py-12 lg:gap-16">
        <nav aria-label="Breadcrumb" className="-mb-7 flex flex-wrap items-center gap-2 text-sm text-[#536176] lg:-mb-10">
          <Link href="/" className="font-semibold text-[#174bbb] hover:underline">Home</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Study in Germany</span>
        </nav>
        <section aria-labelledby="study-hero-heading" className="grid items-center gap-8 lg:grid-cols-[1.05fr_.95fr] lg:gap-12">
          <div className="min-w-0">
            <p className="text-xs font-extrabold uppercase tracking-[.08em] text-[#174bbb]">University applications &amp; student visa preparation · Accra, Ghana</p>
            <h1 id="study-hero-heading" className="mt-4 text-[clamp(2.65rem,6vw,4.65rem)] font-extrabold leading-[1.02] tracking-[-.055em]">Study in Germany <span className="mt-1 block text-[#174bbb]">from Ghana.</span></h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-[#536176] sm:text-lg">Planning a degree, preparing your documents or getting ready for a student visa interview? Get independent support at every stage of your study journey.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Enquire />
              <a className={linkClass} href="#study-services">View support services</a>
            </div>
            <p className="mt-4 text-sm leading-6 text-[#536176]">Speak directly with our team. No new account or online document upload needed.</p>
          </div>
          <figure className="relative overflow-hidden rounded-2xl bg-[#172b49]">
            <Image src="/classroom/falowen-class-group.webp" alt="Learners at Learn Language Education Academy in Accra" width={720} height={648} sizes="(max-width: 1024px) 100vw, 46vw" className="block aspect-[1.55] w-full object-cover object-center" priority />
            <figcaption className="px-4 py-3 text-sm font-semibold text-white">Learn Language Education Academy · {SITE.location}</figcaption>
          </figure>
        </section>

        <section id="study-options" aria-labelledby="study-options-heading" className="scroll-mt-36">
          <h2 id="study-options-heading" className={headingClass}>Explore university programmes in Germany</h2>
          <p className="mt-2 max-w-2xl text-base leading-7 text-[#536176]">Choose an area to start a conversation with our admissions support team.</p>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {options.map((option) => (
              <article key={option.name} className="flex min-w-0 flex-col rounded-2xl border border-[#e3e2dd] bg-white p-6">
                <h3 className="text-xl font-extrabold leading-tight text-[#142138]">{option.name}</h3>
                <p className="mb-6 mt-3 flex-1 text-sm leading-6 text-[#536176]">{option.description}</p>
                <Enquire href={studyGermanyWhatsAppLink(option.interest)} className="inline-flex min-h-11 items-center gap-2 self-start text-sm font-extrabold text-[#174bbb] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#174bbb]">Ask about this option</Enquire>
              </article>
            ))}
          </div>
          <p className="mt-4 text-sm leading-6 text-[#536176]">Programme availability, deadlines and eligibility vary by institution. These are enquiry categories, not confirmed university offers.</p>
        </section>

        <section id="study-services" aria-labelledby="study-services-heading" className="scroll-mt-36">
          <h2 id="study-services-heading" className={headingClass}>Study and visa support services</h2>
          <p className="mt-2 max-w-3xl text-base leading-7 text-[#536176]">Whether you are just getting started or already have admission or a student visa appointment, choose the individual service you need.</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article key={service.id} id={service.id} className="flex min-w-0 scroll-mt-36 flex-col rounded-2xl border border-[#e3e2dd] bg-white p-5 sm:p-6">
                <h3 className="text-xl font-extrabold leading-tight text-[#142138]">{service.name}</h3>
                <p className="mb-5 mt-3 flex-1 text-sm leading-6 text-[#536176]">{service.description}</p>
                <Enquire
                  href={studyGermanyWhatsAppLink(service.interest)}
                  ariaLabel={`Enquire on WhatsApp about ${service.name}`}
                  className="inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-lg border border-[#c9e4d8] bg-[#eaf7ef] px-4 py-2 text-sm font-extrabold text-[#075f43] hover:bg-[#d8f0e4] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#087b55]"
                />
              </article>
            ))}
          </div>
          <p className="mt-4 text-sm leading-6 text-[#536176]">Individual services are available. Fees are discussed before work begins. We provide administrative help and preparation, not legal advice or a guarantee of admission or visa approval.</p>
        </section>

        <section aria-labelledby="study-process-heading" className="rounded-2xl border border-[#dbe4f4] bg-[#f0f5fc] p-5 sm:p-8">
          <h2 id="study-process-heading" className={headingClass}>How we help</h2>
          <ol className="mt-6 grid gap-6 md:grid-cols-3">
            {steps.map((step, index) => (
              <li key={step.title} className="flex min-w-0 gap-3 md:flex-col">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#174bbb] text-base font-extrabold text-white" aria-hidden="true">{index + 1}</span>
                <div>
                  <h3 className="text-lg font-extrabold text-[#142138]">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#536176]">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="study-documents-heading" className="grid gap-5 lg:grid-cols-[1.15fr_.85fr]">
          <div className="rounded-2xl border border-[#e3e2dd] bg-white p-6 sm:p-8">
            <h2 id="study-documents-heading" className={headingClass}>Prepare your university application documents</h2>
            <p className="mt-3 text-base leading-7 text-[#536176]">You may need the following when applying. Exact requirements will depend on your chosen programme.</p>
            <ul className="mt-5 grid gap-3">
              {requirements.map((item) => <li key={item} className="flex items-start gap-3 text-sm font-semibold leading-6"><span className="text-[#087b55]" aria-hidden="true">✓</span>{item}</li>)}
            </ul>
            <p className="mt-5 border-t border-[#e3e2dd] pt-5 text-sm leading-6 text-[#536176]">For your privacy, wait until we provide a restricted folder link before sharing sensitive documents. Do not make your documents publicly accessible.</p>
          </div>
          <div className="flex flex-col items-start justify-center rounded-2xl bg-[#172b49] p-6 text-white sm:p-8">
            <h2 className="text-[clamp(1.65rem,2.75vw,2.35rem)] font-extrabold leading-tight tracking-tight">Need to learn German first?</h2>
            <p className="mt-3 text-base leading-7 text-[#d8e6f6]">Build your German language skills with Falowen and our academy’s classes in Accra and online.</p>
            <a href={LINKS.classes} className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-lg bg-[#ffdc85] px-5 py-3 text-sm font-extrabold text-[#142138] hover:bg-[#ffe9b5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Explore German classes <span aria-hidden="true">↗</span></a>
          </div>
        </section>

        <section aria-labelledby="study-resources-heading" className="rounded-2xl border border-[#e3e2dd] bg-white p-5 sm:p-8">
          <h2 id="study-resources-heading" className={headingClass}>Official resources for studying in Germany</h2>
          <p className="mt-3 max-w-3xl text-sm leading-6 text-[#536176]">Always check the chosen university’s requirements and the current student visa instructions. These independent official sources are a useful starting point.</p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {officialResources.map(resource => (
              <li key={resource.href} className="rounded-xl border border-[#e3e2dd] p-4">
                <a href={resource.href} target="_blank" rel="noopener noreferrer" className="font-bold text-[#174bbb] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#174bbb]">{resource.name} <span aria-hidden="true">↗</span></a>
                <p className="mt-1 text-sm leading-6 text-[#536176]">{resource.description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="study-faq-heading" className="max-w-4xl">
          <h2 id="study-faq-heading" className={headingClass}>Questions about studying in Germany from Ghana</h2>
          <div className="mt-5 divide-y divide-[#e3e2dd] rounded-2xl border border-[#e3e2dd] bg-white px-5 sm:px-7">
            {faqs.map((faq) => (
              <details key={faq.question} className="py-4">
                <summary className="cursor-pointer font-bold leading-6 text-[#142138] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#174bbb]">{faq.question}</summary>
                <p className="mt-3 text-sm leading-6 text-[#536176]">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section aria-labelledby="study-contact-heading" className="flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-[#174bbb] p-6 text-white sm:p-9">
          <div className="min-w-0">
            <h2 id="study-contact-heading" className="text-3xl font-extrabold leading-tight tracking-tight">Let’s discuss your plans.</h2>
            <p className="mt-2 text-sm leading-6 text-[#e0ebff]">Tell us what you are planning, which service you need or when your appointment is scheduled.</p>
          </div>
          <Enquire className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#ffdc85] px-5 py-3 text-center text-sm font-extrabold text-[#142138] hover:bg-[#ffe9b5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white" />
        </section>
        <p className="-mt-7 text-center text-xs leading-6 text-[#536176]">Independent application guidance from Learn Language Education Academy. University admission and visa outcomes are not guaranteed.</p>
      </div>
    </div>
  );
}
