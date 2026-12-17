import Link from "next/link";

import { Container } from "@/components/Container";
import { LocationMap } from "@/components/LocationMap";
import { SectionTitle } from "@/components/SectionTitle";
import { SITE, WHATSAPP_LINK } from "@/lib/site";

export default function ContactPage() {
  return (
    <Container>
      <section className="py-12 sm:py-16">
        <SectionTitle
          title="Contact"
          subtitle="Share your details and we will reach out with the best registration or placement guidance."
        />

        <div className="grid gap-4 lg:grid-cols-3">
          <div className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm lg:col-span-2">
            <div className="text-lg font-semibold">Register</div>
            <p className="mt-2 text-sm leading-6 text-neutral-700">
              Use our lead form so we can confirm your level and recommend the right class before you register.
            </p>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/lead-capture?intent=register"
                className="inline-flex items-center justify-center rounded-2xl bg-brand-950 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-900"
              >
                Submit your details
              </Link>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-2xl border border-black/10 bg-white px-5 py-3 text-sm font-semibold hover:bg-neutral-50"
              >
                Talk to us
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-black/10 bg-white p-6 shadow-sm">
            <div className="text-lg font-semibold">Contact details</div>
            <div className="mt-4 space-y-3 text-sm text-neutral-700">
              <div>
                <span className="text-neutral-500">Email:</span> {SITE.email}
              </div>
              <div>
                <span className="text-neutral-500">WhatsApp:</span> +{SITE.phoneIntl}
              </div>
              <div>
                <span className="text-neutral-500">Call now:</span>{" "}
                <a href="tel:+233205706589" className="font-semibold hover:underline">+233205706589</a>
              </div>
              <div>
                <span className="text-neutral-500">Location:</span> {SITE.location}
              </div>
            </div>
          </div>
        </div>

        <section aria-labelledby="study-support-contact" className="mt-6 rounded-3xl border border-[#dbe4f4] bg-[#f0f5fc] p-6">
          <h2 id="study-support-contact" className="text-lg font-bold text-[#142138]">Need university or student visa application support?</h2>
          <p className="mt-2 text-sm leading-6 text-[#536176]">Get assistance with study options, forms, document review and interview preparation separately from German class registration.</p>
          <Link href="/study-in-germany" className="mt-4 inline-flex rounded-xl bg-[#174bbb] px-4 py-3 text-sm font-bold text-white hover:bg-[#13377f]">Study in Germany from Ghana <span className="ml-2" aria-hidden="true">→</span></Link>
        </section>

        <LocationMap
          className="mt-6"
          title="Visit our location"
          caption="Get turn-by-turn directions to our Awoshie campus."
        />
      </section>
    </Container>
  );
}
