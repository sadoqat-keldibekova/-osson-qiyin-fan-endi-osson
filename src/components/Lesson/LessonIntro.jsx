import React from "react";
import { Target, BookmarkCheck, Sparkles, Dna, FlaskConical, GraduationCap } from "lucide-react";

export default function LessonIntro({ topic }) {
  if (!topic) return null;

  const isBio = topic.subject === "biologiya";
  const subjectColor = isBio
    ? { border: "border-emerald-200", bg: "bg-emerald-50", text: "text-emerald-700", accent: "from-emerald-50 to-teal-50/40", strip: "from-emerald-400 to-teal-500" }
    : { border: "border-blue-200", bg: "bg-blue-50", text: "text-[#2563EB]", accent: "from-blue-50 to-indigo-50/40", strip: "from-[#2563EB] to-indigo-500" };

  return (
    <section
      className={`overflow-hidden rounded-3xl border ${subjectColor.border} bg-white shadow-soft`}
    >
      {/* Top colour strip */}
      <div className={`h-1.5 w-full bg-gradient-to-r ${subjectColor.strip}`} />

      <div className="p-5 sm:p-6">
        {/* Badges */}
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full ${subjectColor.bg} px-3 py-1 text-xs font-extrabold ${subjectColor.text}`}
          >
            {isBio ? <Dna className="h-3.5 w-3.5" /> : <FlaskConical className="h-3.5 w-3.5" />}
            {isBio ? "Biologiya" : "Kimyo"}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-extrabold text-slate-600">
            <GraduationCap className="h-3.5 w-3.5" />
            {topic.grade}-sinf
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-purple-50 px-3 py-1 text-xs font-extrabold text-purple-700">
            <Sparkles className="h-3 w-3" />
            Qisqacha kirish
          </span>
        </div>

        {/* Title */}
        <h1 className="mt-3.5 font-display text-xl font-extrabold leading-tight tracking-tight text-[#172554] sm:text-2xl">
          {topic.title}
        </h1>

        {/* Introduction text */}
        <div className={`mt-3 rounded-2xl bg-gradient-to-br ${subjectColor.accent} p-4`}>
          <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
            {topic.introduction}
          </p>
        </div>

        {/* Two-col: objectives + key terms */}
        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
          {/* Learning Objectives */}
          <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50/80 to-white p-4">
            <div className="mb-3 flex items-center gap-2 text-sm font-extrabold text-[#1E40AF]">
              <div className="flex h-7 w-7 items-center justify-center rounded-xl bg-[#2563EB] text-white">
                <Target className="h-4 w-4" />
              </div>
              Dars maqsadlari
            </div>
            <ul className="space-y-2">
              {(topic.objectives || []).map((obj, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 rounded-xl bg-white px-3 py-2 text-xs font-medium text-slate-700 shadow-sm ring-1 ring-blue-100/60 sm:text-sm"
                >
                  <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#2563EB] to-indigo-600 text-[9px] font-extrabold text-white">
                    {idx + 1}
                  </span>
                  <span>{obj}</span>
                </li>
              ))}
              {(!topic.objectives || topic.objectives.length === 0) && (
                <li className="text-xs text-slate-400">Maqsadlar mavjud emas.</li>
              )}
            </ul>
          </div>

          {/* Key Terms */}
          <div className="rounded-2xl border border-purple-100 bg-gradient-to-br from-purple-50/70 to-white p-4">
            <div className="mb-3 flex items-center gap-2 text-sm font-extrabold text-purple-900">
              <div className="flex h-7 w-7 items-center justify-center rounded-xl bg-purple-600 text-white">
                <BookmarkCheck className="h-4 w-4" />
              </div>
              Muhim ilmiy atamalar
            </div>
            <div className="space-y-2">
              {(topic.keyTerms || []).map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-xl bg-white px-3 py-2 text-xs shadow-sm ring-1 ring-purple-100/80"
                >
                  <span className="font-extrabold text-[#172554]">{item.term}: </span>
                  <span className="text-slate-600">{item.definition}</span>
                </div>
              ))}
              {(!topic.keyTerms || topic.keyTerms.length === 0) && (
                <div className="text-xs text-slate-400">Atamalar mavjud emas.</div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
