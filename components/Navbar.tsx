"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
  { label: "Thesis", href: "#thesis" },
  { label: "Technology", href: "#technology" },
  { label: "Team", href: "#team" },
  { label: "Backed by", href: "#backed-by" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 620);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const light = !scrolled && !open;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-4 py-4 lg:px-12">
        <Link href="#top" aria-label="Flucta — home" onClick={() => setOpen(false)}>
          <Image
            src={light ? "/icons/logo-flucta-light.svg" : "/icons/logo-flucta-dark.svg"}
            alt="Flucta"
            width={119}
            height={24}
            className="h-5 w-[99px] transition-opacity duration-300 hover:opacity-70 lg:h-6 lg:w-[119px]"
            priority
          />
        </Link>

        {/* Desktop nav */}
        <nav
          className={`hidden items-center gap-8 rounded-pill py-1 pl-6 pr-1 backdrop-blur-md transition-colors duration-300 md:flex ${
            scrolled ? "bg-[rgba(3,8,17,0.08)]" : "bg-[rgba(0,91,199,0.2)]"
          }`}
        >
          <ul
            className={`flex items-center gap-6 text-[14px] transition-colors duration-300 ${
              scrolled ? "text-ink" : "text-white"
            }`}
          >
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="transition-opacity duration-200 hover:opacity-60"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#contact"
            className="rounded-pill bg-ink px-6 py-3 text-[14px] font-medium text-white transition-transform duration-200 hover:scale-[1.04] active:scale-[0.98]"
          >
            Get in touch
          </a>
        </nav>

        {/* Mobile hamburger */}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="-m-2 flex flex-col items-center justify-center gap-[5.5px] p-2 md:hidden"
        >
          <span
            className={`block h-[1.5px] w-[18px] rounded-full transition-all duration-300 ${
              light ? "bg-white" : "bg-ink"
            } ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
          />
          <span
            className={`block h-[1.5px] w-[18px] rounded-full transition-all duration-300 ${
              light ? "bg-white" : "bg-ink"
            } ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`mx-4 grid overflow-hidden rounded-card bg-white/90 shadow-[0px_12px_40px_rgba(3,8,17,0.12)] backdrop-blur-xl transition-all duration-300 md:hidden ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <nav className="min-h-0 overflow-hidden">
          <ul className="flex flex-col gap-1 p-4 text-[16px] font-medium text-ink">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3 py-2.5 transition-colors duration-200 hover:bg-mist"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="block rounded-pill bg-ink px-6 py-3 text-center text-[14px] text-white"
              >
                Get in touch
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
