"use client";

import { usePathname } from "next/navigation";
import { TrackedExternalLink } from "@/components/TrackedExternalLink";
import { studyGermanyWhatsAppLink, WEBSITE_WHATSAPP_LINK } from "@/lib/site";

export function WhatsAppContact() {
  const pathname = usePathname();
  const path = pathname.replace(/\/$/, "");
  const interests: Record<string, string> = {
    "/study-in-germany": "studying in Germany",
    "/study-in-austria": "studying in Austria",
    "/study-in-switzerland": "studying in Switzerland",
    "/study-abroad": "study abroad support for Germany, Austria or Switzerland",
  };
  const interest = interests[path];
  return (
    <aside aria-label="Contact Learn Language Education Academy" className="fixed z-50" style={{ bottom: "max(16px, env(safe-area-inset-bottom))", right: "max(16px, env(safe-area-inset-right))" }}>
      <TrackedExternalLink
        href={interest ? studyGermanyWhatsAppLink(interest) : WEBSITE_WHATSAPP_LINK}
        eventLabel="whatsapp"
        eventSource="floating_whatsapp"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp us now"
        className="inline-flex min-h-12 max-w-[calc(100vw-32px)] items-center justify-center gap-2 rounded-full bg-[#087b55] px-4 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-[#075f43] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087b55]"
      >
        <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20.5 11.6a8.5 8.5 0 0 1-12.7 7.4L3 20l1.2-4.5a8.5 8.5 0 1 1 16.3-3.9Z" />
          <path d="M9 7.5c-.6-.4-1.5.5-1.5 1.5 0 2.8 3.4 6.2 6.2 6.2 1 0 1.9-.9 1.5-1.5l-1.5-1c-.4-.2-.9.5-1.1.5-1.1-.3-2.3-1.4-2.6-2.6 0-.3.7-.8.5-1.2Z" />
        </svg>
        WhatsApp us now
      </TrackedExternalLink>
    </aside>
  );
}
