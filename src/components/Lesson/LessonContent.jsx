import React, { useEffect, useState } from "react";
import { BookOpen, CheckCircle2, Globe, ExternalLink, Sparkles, WifiOff } from "lucide-react";
import { fetchTopicWikipediaReference } from "../../services/wikipediaService";

export default function LessonContent({ topic, activeSpeechSectionIndex }) {
  const [wikiRef, setWikiRef] = useState(null);
  const [wikiLoading, setWikiLoading] = useState(false);

  useEffect(() => {
    let active = true;
    if (!topic) return;

    setWikiLoading(true);
    fetchTopicWikipediaReference(topic)
      .then((res) => {
        if (active) {
          setWikiRef(res);
          setWikiLoading(false);
        }
      })
      .catch(() => {
        if (active) setWikiLoading(false);
      });

    return () => {
      active = false;
    };
  }, [topic?.id]);

  if (!topic) return null;

  const sections = topic.lesson?.sections || [];

  return (
    <section
      id="dars-matni"
      aria-label="Dars mazmuni"
      className="space-y-6 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-soft sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-50 text-[#2563EB]">
            <BookOpen className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display text-xl font-extrabold text-[#172554]">
              Batafsil dars matni
            </h2>
            <p className="text-xs font-medium text-slate-500">
              {topic.grade}-sinf o'quvchilari uchun moslashtirilgan ilmiy tushuntirish
            </p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
          <Sparkles className="h-3.5 w-3.5" />
          {sections.length} ta asosiy bo'lim
        </span>
      </div>

      {/* Lesson Sections */}
      <div className="space-y-5">
        {sections.map((section, idx) => {
          const isBeingRead = activeSpeechSectionIndex === idx;
          return (
            <article
              key={idx}
              className={`rounded-2xl border p-5 transition-all duration-300 ${
                isBeingRead
                  ? "border-[#2563EB] bg-blue-50/60 ring-2 ring-blue-500/20"
                  : "border-slate-200/80 bg-slate-50/40 hover:bg-white"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="flex items-center gap-2.5 font-display text-base font-bold text-[#172554] sm:text-lg">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-[#2563EB] text-xs font-extrabold text-white">
                    {idx + 1}
                  </span>
                  {section.heading}
                </h3>
                {isBeingRead && (
                  <span className="rounded-full bg-[#2563EB] px-2.5 py-0.5 text-[11px] font-bold text-white animate-pulse">
                    O'qilmoqda
                  </span>
                )}
              </div>

              <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
                {section.content}
              </p>

              {section.keyPoints && section.keyPoints.length > 0 && (
                <div className="mt-4 rounded-xl bg-white p-3.5 ring-1 ring-slate-200/70">
                  <div className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                    Eslab qoling:
                  </div>
                  <ul className="space-y-1.5">
                    {section.keyPoints.map((kp, kIdx) => (
                      <li key={kIdx} className="flex items-start gap-2 text-xs font-medium text-[#172554] sm:text-sm">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                        <span>{kp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Lesson Summary */}
      {topic.lesson?.summary && (
        <div className="rounded-2xl border border-cyan-200 bg-gradient-to-r from-cyan-50 to-blue-50 p-5">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#1E40AF]">
            Dars xulosasi
          </h3>
          <p className="mt-1.5 text-sm font-medium leading-relaxed text-[#172554] sm:text-base">
            {topic.lesson.summary}
          </p>
        </div>
      )}

      {/* Wikipedia Source Integration */}
      <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-bold text-[#172554]">
            <Globe className="h-4 w-4 text-[#2563EB]" />
            <span>Qo'shimcha ilmiy manba (Wikipedia)</span>
          </div>
          {wikiRef && (
            <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-slate-600 ring-1 ring-slate-200">
              {wikiRef.isOfflineFallback
                ? "Oflayn zaxira rejimi"
                : wikiRef.lang === "uz"
                ? "O'zbekcha Vikipediya"
                : "Inglizcha Vikipediya (qo'shimcha manba)"}
            </span>
          )}
        </div>

        {wikiLoading ? (
          <div className="mt-3 space-y-2 animate-pulse">
            <div className="h-3 w-3/4 rounded bg-slate-200" />
            <div className="h-3 w-full rounded bg-slate-200" />
          </div>
        ) : wikiRef?.status === "ok" && wikiRef.extract ? (
          <div className="mt-3 space-y-2.5">
            <p className="text-xs font-semibold text-emerald-700">
              {wikiRef.adaptationNote}
            </p>
            <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
              {wikiRef.extract}
            </p>
            <div className="pt-1">
              <a
                href={wikiRef.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#2563EB] hover:underline"
              >
                <span>Manbani ochish: {wikiRef.title}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        ) : (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <WifiOff className="h-3.5 w-3.5 text-slate-400" />
              Internet ulanmagan yoki Vikipediyada mos maqola topilmadi — darsning to'liq mahalliy matni ko'rsatilmoqda.
            </span>
            {wikiRef?.url && (
              <a
                href={wikiRef.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-bold text-[#2563EB] hover:underline"
              >
                Vikipediyadan qidirish <ExternalLink className="h-3 w-3" />
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
