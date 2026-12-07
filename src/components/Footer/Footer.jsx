import React from "react";
import { Link } from "react-router-dom";
import { GraduationCap, Dna, FlaskConical, BookOpen, Heart } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Main footer grid */}
        <div className="grid grid-cols-1 gap-10 py-12 sm:grid-cols-2 lg:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#1E40AF] text-white shadow-md">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <p className="font-display text-lg font-extrabold text-[#172554]">
                  OSON{" "}
                  <span className="bg-gradient-to-r from-[#2563EB] to-cyan-500 bg-clip-text text-transparent">
                    FAN
                  </span>
                </p>
                <p className="text-xs font-medium text-slate-400">
                  Interaktiv ta'lim platformasi
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-500">
              Maktab o'quvchilari uchun 3D interaktiv biologiya va kimyo darslari. 5-sinfdan 11-sinfgacha.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="mb-4 text-xs font-extrabold uppercase tracking-widest text-slate-400">
              Fanlar
            </h3>
            <ul className="space-y-2.5">
              <li>
                <Link
                  to="/?subject=biologiya"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-emerald-600"
                >
                  <Dna className="h-4 w-4 text-emerald-500" />
                  Biologiya
                </Link>
              </li>
              <li>
                <Link
                  to="/?subject=kimyo"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-[#2563EB]"
                >
                  <FlaskConical className="h-4 w-4 text-[#2563EB]" />
                  Kimyo
                </Link>
              </li>
              <li>
                <a
                  href="#dars-tanlash"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-purple-600"
                >
                  <BookOpen className="h-4 w-4 text-purple-500" />
                  Dars tanlash
                </a>
              </li>
            </ul>
          </div>

          {/* Features */}
          <div>
            <h3 className="mb-4 text-xs font-extrabold uppercase tracking-widest text-slate-400">
              Imkoniyatlar
            </h3>
            <ul className="space-y-2 text-sm font-semibold text-slate-600">
              {[
                "3D Interaktiv modellar",
                "AI ovozli tushuntirish",
                "Bilimni sinash testlari",
                "QR kod orqali ulashish",
                "Wikipedia integratsiyasi"
              ].map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-100 py-6 sm:flex-row">
          <p className="text-sm font-medium text-slate-500">
            © {year} OSON FAN. Barcha huquqlar himoyalangan.
          </p>
          <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-400">
            O'zbek o'quvchilari uchun{" "}
            <Heart className="h-3.5 w-3.5 fill-rose-400 text-rose-400" />
            bilan yaratildi
          </p>
        </div>
      </div>
    </footer>
  );
}
