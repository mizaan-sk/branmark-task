"use client";

import Link from "next/link";

export default function Navbar({ variant = "default" }) {
  const isLight = variant === "light";

  return (
    <header
      className={
        isLight
          ? "sticky top-0 z-50 w-full border-b border-[#E8EAF0] bg-white/90 px-4 backdrop-blur-lg md:px-[4vw]"
          : "fixed left-0 right-0 top-4 z-50 mx-auto max-w-7xl px-4 pointer-events-none md:top-[1.2vw] md:max-w-[78vw] md:px-[4vw]"
      }
    >
      <div
        className={
          isLight
            ? "mx-auto flex h-16 max-w-7xl items-center justify-between md:h-[4.7vw] md:max-w-[88vw]"
            : "pointer-events-auto mx-auto flex w-full items-center justify-between rounded-full border border-white/30 bg-[#180336]/40 px-4 py-2 shadow-[inset_0_1px_2px_rgba(255,255,255,0.4),0_15px_40px_rgba(0,0,0,0.4)] backdrop-blur-3xl transition-all duration-300 sm:px-8 sm:py-5 md:px-[2vw] md:py-[1vw]"
        }
      >
        {/* Official Rivreach Logo */}
        <Link href="/" className="flex items-center group">
          <img
            src="/assets/rivreach-logo.webp"
            alt="Rivreach logo"
            width={184}
            height={43}
            className={`h-6 w-auto object-contain transition-transform duration-300 group-hover:scale-105 sm:h-9 md:h-[2.4vw] ${
              isLight ? "" : "brightness-0 invert"
            }`}
          />
        </Link>

        <nav aria-label="Main navigation" className="flex items-center gap-2 sm:gap-6 md:gap-[1.5vw]">
          {isLight && (
            <div className="hidden items-center gap-6 text-sm font-semibold text-slate-600 lg:flex md:gap-[1.5vw] md:text-[0.9vw]">
              <Link href="/#proof" className="transition-colors hover:text-[#0B1B3D]">
                Client Results
              </Link>
              <Link href="/#creative" className="transition-colors hover:text-[#0B1B3D]">
                Creative Showcase
              </Link>
              <Link href="/#services" className="transition-colors hover:text-[#0B1B3D]">
                Services
              </Link>
            </div>
          )}
          {/* <Link
            href={isLight ? "/about" : "/#about"}
            className={`text-xs font-semibold transition-colors sm:text-sm md:text-[0.95vw] ${
              isLight
                ? "text-[#0B1B3D] hover:text-[#FF5914]"
                : "text-white/90 hover:text-[#FF8A58]"
            }`}
          >
            About
          </Link> */}
          <Link
            href="/#contact"
            className={`whitespace-nowrap rounded-full px-3 py-2.5 text-[10px] font-bold text-white transition-all hover:bg-[#e04705] hover:scale-105 active:scale-95 sm:px-7 sm:py-3 sm:text-sm md:px-[1.8vw] md:py-[0.7vw] md:text-[0.95vw] ${
              isLight
                ? "bg-[#FF5914] shadow-none"
                : "bg-[#FF5914] shadow-lg hover:shadow-orange-500/40"
            }`}
          >
            Book a Strategy Call
          </Link>
        </nav>
      </div>
    </header>
  );
}

