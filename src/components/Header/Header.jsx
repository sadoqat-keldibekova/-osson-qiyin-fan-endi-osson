import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { GraduationCap, Box, BookOpenCheck, Sparkles, Menu, X, Dna, FlaskConical } from "lucide-react";

export default function Header() {
  const location = useLocation();
  const isLessonPage = location.pathname.startsWith("/lesson/");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? "border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur-md"
          : "border-b border-slate-100 bg-white/90 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* ── LEFT: Logo ─────────────────────────────────────────────── */}
        <Link
          to="/"
          className="group flex items-center gap-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50"
        >
          <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#1E40AF] text-white shadow-md transition-all duration-200 group-hover:scale-105 group-hover:shadow-lg group-hover:shadow-blue-500/25">
            <GraduationCap className="h-6 w-6" />
            {/* Animated ring on hover */}
            <span className="absolute inset-0 rounded-2xl ring-2 ring-[#2563EB]/0 transition-all duration-200 group-hover:ring-[#2563EB]/30" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-xl font-extrabold tracking-tight text-[#172554]">
                OSON{" "}
                <span className="bg-gradient-to-r from-[#2563EB] to-cyan-500 bg-clip-text text-transparent">
                  FAN
                </span>
              </span>
              <span className="hidden rounded-full border border-blue-100 bg-gradient-to-r from-blue-50 to-cyan-50 px-2 py-0.5 text-[11px] font-bold text-[#2563EB] sm:inline-flex items-center gap-1">
                <Sparkles className="h-3 w-3" />
                3D
              </span>
            </div>
            <p className="hidden text-[11px] font-medium text-slate-400 sm:block">
              Interaktiv ta'lim platformasi
            </p>
          </div>
        </Link>

        {/* ── RIGHT: Nav links + slogan ──────────────────────────────── */}
        <div className="flex items-center gap-3 lg:gap-5">
          {/* In-page anchors — only on lesson page */}
          {isLessonPage && (
            <nav
              className="hidden items-center gap-1 md:flex"
              aria-label="Dars bo'limlari"
            >
              {[
                { href: "#model-3d", Icon: Box, label: "3D Model", color: "text-[#2563EB]" },
                { href: "#dars-matni", Icon: BookOpenCheck, label: "Darslik", color: "text-emerald-600" },
                { href: "#bilim-testi", label: "Test", color: "text-purple-600" }
              ].map(({ href, Icon: NavIcon, label, color }) => (
                <a
                  key={href}
                  href={href}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-sm font-semibold text-slate-600 transition hover:bg-blue-50 hover:${color}`}
                >
                  {NavIcon && <NavIcon className={`h-4 w-4 ${color}`} />}
                  {label}
                </a>
              ))}
            </nav>
          )}

          {/* Subject pill navigation (home page) */}
          {!isLessonPage && (
            <nav className="hidden items-center gap-1 md:flex">
              <a
                href="#dars-tanlash"
                className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-sm font-semibold text-slate-600 transition hover:bg-emerald-50 hover:text-emerald-700"
              >
                <Dna className="h-4 w-4 text-emerald-500" />
                Biologiya
              </a>
              <a
                href="#dars-tanlash"
                className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-sm font-semibold text-slate-600 transition hover:bg-blue-50 hover:text-[#2563EB]"
              >
                <FlaskConical className="h-4 w-4 text-[#2563EB]" />
                Kimyo
              </a>
            </nav>
          )}

          {/* Slogan pill */}
          <div className="hidden items-center gap-2 rounded-full border border-blue-100/80 bg-gradient-to-r from-blue-50 to-cyan-50 px-4 py-1.5 sm:flex">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            <p className="text-sm font-semibold text-[#1E40AF]">
              Murakkab fanlarni oson o'rganing!
            </p>
          </div>

          {/* Mobile hamburger */}
          <button
            type="button"
            className="rounded-xl p-2 text-slate-600 transition hover:bg-slate-100 md:hidden"
            onClick={() => setMenuOpen((p) => !p)}
            aria-label={menuOpen ? "Menyuni yopish" : "Menyuni ochish"}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="border-t border-slate-100 bg-white px-4 py-3 md:hidden">
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">
            Navigatsiya
          </p>
          <div className="flex flex-col gap-1">
            <Link
              to="/"
              className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-blue-50 hover:text-[#2563EB]"
              onClick={() => setMenuOpen(false)}
            >
              <GraduationCap className="h-4 w-4 text-[#2563EB]" />
              Bosh sahifa
            </Link>
            <a
              href="#dars-tanlash"
              className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-emerald-50 hover:text-emerald-700"
              onClick={() => setMenuOpen(false)}
            >
              <Dna className="h-4 w-4 text-emerald-500" />
              Biologiya
            </a>
            <a
              href="#dars-tanlash"
              className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 hover:bg-blue-50 hover:text-[#2563EB]"
              onClick={() => setMenuOpen(false)}
            >
              <FlaskConical className="h-4 w-4 text-[#2563EB]" />
              Kimyo
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
