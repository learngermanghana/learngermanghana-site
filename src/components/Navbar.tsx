"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { SITE, LINKS } from "@/lib/site";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Upcoming Classes", href: LINKS.classes },
  { label: "Study Abroad", href: "/study-abroad" },
  { label: "German Books", href: LINKS.books },
  { label: "German Music", href: LINKS.music },
  { label: "Goethe Sample Tests", href: LINKS.exams },
  { label: "Placement Test", href: LINKS.placementTest },
  { label: "Team", href: LINKS.visitorGuide },
  { label: "Contact", href: "/contact" },
];
const mobileExtras = [
  { label: "About the academy", href: "/about" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-[#e8edf5] bg-white/95 backdrop-blur">
      <div className="mx-auto flex min-h-[74px] max-w-[1320px] items-center justify-between gap-2 px-3 py-2 sm:px-6">
        <Link href="/" aria-label={SITE.brand + " homepage"} onClick={() => setOpen(false)} className="flex min-w-0 items-center gap-2 sm:gap-3">
          <Image src="/logo.svg" alt="" width={40} height={40} priority className="hidden h-10 w-10 shrink-0 rounded-xl min-[380px]:block" />
          <span className="min-w-0 leading-[1.1]">
            <strong className="block text-[12px] font-extrabold tracking-tight text-[#10254a] sm:text-[16px]">Learn Language<br />Education Academy</strong>
            <span className="mt-1 hidden text-[10px] font-semibold text-[#526987] sm:block">Learning powered by Falowen</span>
          </span>
        </Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-2 text-[12px] font-bold text-[#405675] xl:flex 2xl:gap-3">
          {navItems.map((item) => item.href.startsWith("/") ?
            <Link key={item.label} href={item.href} aria-current={(pathname === item.href || (item.href === "/study-abroad" && pathname.startsWith("/study-in-"))) ? "page" : undefined} className={`whitespace-nowrap hover:text-[#075cf1] ${item.href === "/study-abroad" ? "rounded-md bg-[#eaf1ff] px-2 py-2 text-[#174bbb]" : ""}`}>{item.label}</Link> :
            <a key={item.label} href={item.href} className="whitespace-nowrap hover:text-[#075cf1]">{item.label}</a>)}
        </nav>
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <a href="https://www.falowen.app/login/" className="inline-flex min-h-9 items-center justify-center rounded-xl border border-[#c7d5ed] bg-white px-2.5 text-xs font-bold text-[#10254a] hover:bg-[#eff5ff] sm:min-h-10 sm:px-4 sm:text-sm">Log in</a>
          <a href="https://www.falowen.app/signup?program=german" className="inline-flex min-h-9 items-center justify-center rounded-xl bg-[#075cf1] px-2.5 text-xs font-bold text-white hover:bg-[#0349c8] sm:min-h-10 sm:px-4 sm:text-sm">Register</a>
          <button type="button" aria-label={open ? "Close menu" : "Open menu"} aria-controls="academy-nav-menu" aria-expanded={open}
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xl text-[#10254a] hover:bg-[#eff5ff] xl:hidden">☰</button>
        </div>
      </div>
      {/* Keep both shortcuts visible on phones without opening the full menu. */}
      <div className="border-t border-[#e8edf5] px-3 py-1.5 sm:px-6 xl:hidden">
        <div className="mx-auto grid max-w-[1320px] grid-cols-2 gap-2">
          <a href={LINKS.music} className="flex items-center justify-center gap-1.5 rounded-lg bg-[#f3efff] px-2 py-2 text-center text-xs font-extrabold text-[#5336a9] hover:bg-[#e9e1ff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5336a9]"><span aria-hidden="true">♫</span> German Music</a>
          <Link href="/study-abroad" onClick={() => setOpen(false)} aria-current={(pathname === "/study-abroad" || pathname.startsWith("/study-in-")) ? "page" : undefined} className="flex items-center justify-center rounded-lg bg-[#eaf1ff] px-2 py-2 text-center text-xs font-extrabold text-[#174bbb] hover:bg-[#dce8ff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174bbb]">Study Abroad <span aria-hidden="true" className="ml-1">→</span></Link>
        </div>
      </div>
      {open ? (
        <nav id="academy-nav-menu" aria-label="Mobile navigation" className="mx-auto max-w-[1320px] border-t border-[#e8edf5] bg-white px-4 py-3 xl:hidden">
          {[...navItems, ...mobileExtras].map((item) => (
            item.href.startsWith("/") ?
              <Link key={item.label} href={item.href} onClick={() => setOpen(false)} aria-current={(pathname === item.href || (item.href === "/study-abroad" && pathname.startsWith("/study-in-"))) ? "page" : undefined} className="block rounded-xl px-3 py-3 text-sm font-semibold text-[#203b61] hover:bg-[#eff5ff]">{item.label}</Link> :
              <a key={item.label} href={item.href} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3 text-sm font-semibold text-[#203b61] hover:bg-[#eff5ff]">{item.label}</a>
          ))}
        </nav>
      ) : null}
    </header>
  );
}
