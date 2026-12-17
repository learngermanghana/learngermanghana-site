import Link from "next/link";
import { studyCountries } from "@/lib/study-countries";

export function StudyDestinationLinks({ currentPath }: { currentPath?: string }) {
  return (
    <section aria-labelledby="study-destinations-heading" id="study-destinations" className="scroll-mt-36">
      <h2 id="study-destinations-heading" className="text-[clamp(1.65rem,3vw,2.5rem)] font-extrabold leading-tight tracking-tight text-[#142138]">Explore study destinations</h2>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        {studyCountries.map(country => (
          <Link key={country.path} href={country.path} aria-current={currentPath === country.path ? "page" : undefined}
            className={`flex flex-col gap-2 rounded-2xl border p-5 text-[#142138] transition hover:border-[#174bbb] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#174bbb] ${currentPath === country.path ? "border-[#174bbb] bg-[#edf4ff]" : "border-[#e3e2dd] bg-white"}`}>
            <strong className="text-lg font-extrabold">Study in {country.name}</strong>
            <span className="flex-1 text-sm leading-6 text-[#536176]">{country.summary}</span>
            <span className="text-sm font-extrabold text-[#174bbb]">{currentPath === country.path ? "Current destination" : "Explore support →"}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
