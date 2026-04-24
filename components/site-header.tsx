"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Menu, X, Phone, CalendarClock } from "lucide-react";

const nav = [
  { href: "/tee-times", label: "Tee Times" },
  { href: "/rates", label: "Rates" },
  { href: "/course", label: "The Course" },
  { href: "/events", label: "Events" },
  { href: "/instruction", label: "Instruction" },
  { href: "/nineteenth-hole", label: "19th Hole" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-sage-200/60 bg-cream/85 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-3 group">
          <Image
            src="/brand/logo.png"
            alt="Purple Sage Golf Course"
            width={248}
            height={200}
            priority
            className="h-12 w-auto"
          />
          <span className="hidden md:flex flex-col leading-tight">
            <span className="text-xs font-medium uppercase tracking-widest text-sage-600">
              Golf Course
            </span>
            <span className="text-sm text-sage-700">Caldwell, Idaho</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="px-3 py-2 rounded-md text-sm font-medium text-sage-800 hover:bg-sage-100 hover:text-sage-900 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-600"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="tel:+12084592223"
            className="hidden sm:inline-flex items-center gap-1.5 text-sm font-medium text-sage-700 hover:text-sage-900"
          >
            <Phone className="h-4 w-4" />
            (208) 459-2223
          </a>
          <Link
            href="/tee-times"
            className="inline-flex items-center gap-1.5 rounded-md bg-sage-700 px-3.5 py-2 text-sm font-semibold text-cream shadow-sm hover:bg-sage-800 transition"
          >
            <CalendarClock className="h-4 w-4" />
            Book Tee Time
          </Link>
          <button
            type="button"
            className="lg:hidden p-2 -mr-2 text-sage-800 rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-sage-600"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-nav" className="lg:hidden border-t border-sage-200/60 bg-cream">
          <nav className="mx-auto flex max-w-7xl flex-col px-4 py-2 sm:px-6">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="px-3 py-3 rounded-md text-base font-medium text-sage-800 hover:bg-sage-100"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
