import type { Metadata } from "next";
import Image from "next/image";
import { TrackedExternalLink } from "@/components/TrackedExternalLink";
import { LINKS, SITE, STUDY_GERMANY_WHATSAPP_LINK, studyGermanyWhatsAppLink } from "@/lib/site";

const title = "Study in Germany | University Application Support in Ghana";
const description = "Planning to study in Germany? Explore Bachelor's and Master's study options and get independent university application guidance from Learn Language Education Academy in Accra. Enquire via WhatsApp.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/study-in-germany" },
  openGraph: {
    title,
    description,
    type: "website",
    url: "/study-in-germany",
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

const steps = [
  { title: "Tell us your plans", description: "Contact us on WhatsApp with your current qualification, preferred subject and intended degree." },
  { title: "Discuss your options", description: "We discuss possible pathways, application requirements, next steps and any applicable service fees." },
  { title: "Prepare your application", description: "If you choose to proceed, we help you organise the required documents and share a restricted Google Drive folder when needed." },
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
    question: "Can I apply from Ghana?",
    answer: "Yes, we can discuss study options with applicants in Ghana. Whether you meet the admission requirements depends on your qualifications and the university.",
  },
  {
    question: "How do I submit my documents?",
    answer: "Start with a WhatsApp enquiry. Please do not send sensitive documents in your initial message. If documents are needed after our discussion, we can share a restricted Google Drive folder with you. No website upload or new account is required.",
  },
  {
    question: "How much does application assistance cost?",
    answer: "Contact us to discuss what assistance you need. We explain applicable service fees and distinguish them from any third-party or university fees before you decide to proceed.",
  },
  {
    question: "Does your assistance guarantee admission or a visa?",
    answer: "No. Admission decisions are made by universities, and visa decisions are made by the relevant authorities. We provide independent application guidance, not a guarantee of either outcome.",
  },
];

const whatsappClass = "inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#087b55] px-5 py-3 text-center text-sm font-extrabold text-white hover:bg-[#075f43] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#087b55]";
const linkClass = "inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-[#a6aab2] bg-white px-5 py-3 text-center text-sm font-extrabold text-[#142138] hover:bg-[#edf4ff] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#174bbb]";
const headingClass = "text-[clamp(1.85rem,3.2vw,2.75rem)] font-extrabold leading-[1.12] tracking-tight text-[#142138]";

function Enquire({ href = STUDY_GERMANY_WHATSAPP_LINK, children = "Enquire on WhatsApp", className = whatsappClass }: { href?: string; children?: React.ReactNode; className?: string }) {
  return (
    <TrackedExternalLink href={href} eventLabel="whatsapp" eventSource="study_in_germany" target="_blank" rel="noopener noreferrer" className={className}>
      {children} <span aria-hidden="true">↗</span>
    </TrackedExternalLink>
  );
}

export default function StudyInGermanyPage() {
  return (
    <div className="bg-[#faf9f5] text-[#142138]">
      <div className="mx-auto grid max-w-[1320px] gap-12 px-[18px] py-8 sm:px-8 sm:py-12 lg:gap-16">
        <section aria-labelledby="study-hero-heading" className="grid items-center gap-8 lg:grid-cols-[1.05fr_.95fr] lg:gap-12">
          <div className="min-w-0">
            <p className="text-xs font-extrabold uppercase tracking-[.08em] text-[#174bbb]">University application guidance · Accra, Ghana</p>
            <h1 id="study-hero-heading" className="mt-4 text-[clamp(2.65rem,6vw,4.65rem)] font-extrabold leading-[1.02] tracking-[-.055em]">Study in Germany.<span className="mt-1 block text-[#174bbb]">Find your next step.</span></h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-[#536176] sm:text-lg">Planning a Bachelor’s or Master’s degree? Get help finding suitable programmes, understanding requirements and preparing your university application.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Enquire />
              <a className={linkClass} href="#study-options">Explore study options</a>
            </div>
            <p className="mt-4 text-sm leading-6 text-[#536176]">Speak directly with our team. No new account or online document upload needed.</p>
          </div>
          <figure className="relative overflow-hidden rounded-2xl bg-[#172b49]">
            <Image src="/classroom/falowen-class-group.webp" alt="Learners at Learn Language Education Academy in Accra" width={720} height={648} sizes="(max-width: 1024px) 100vw, 46vw" className="block aspect-[1.55] w-full object-cover object-center" priority />
            <figcaption className="px-4 py-3 text-sm font-semibold text-white">Learn Language Education Academy · {SITE.location}</figcaption>
          </figure>
        </section>

        <section id="study-options" aria-labelledby="study-options-heading" className="scroll-mt-36">
          <h2 id="study-options-heading" className={headingClass}>Which study path are you interested in?</h2>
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
            <h2 id="study-documents-heading" className={headingClass}>Prepare your documents</h2>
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

        <section aria-labelledby="study-faq-heading" className="max-w-4xl">
          <h2 id="study-faq-heading" className={headingClass}>Common questions</h2>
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
            <p className="mt-2 text-sm leading-6 text-[#e0ebff]">Tell us what you would like to study and we can discuss your next steps.</p>
          </div>
          <Enquire className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#ffdc85] px-5 py-3 text-center text-sm font-extrabold text-[#142138] hover:bg-[#ffe9b5] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white" />
        </section>
        <p className="-mt-7 text-center text-xs leading-6 text-[#536176]">Independent application guidance from Learn Language Education Academy. University admission and visa outcomes are not guaranteed.</p>
      </div>
    </div>
  );
}
