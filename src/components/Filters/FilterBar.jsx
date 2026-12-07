import React from "react";
import {
  Dna, FlaskConical, GraduationCap, BookOpen,
  ChevronDown, CheckCircle2, ChevronRight
} from "lucide-react";

const SUBJECT_ICONS = { Dna, FlaskConical };

export default function FilterBar({
  subjects,
  grades,
  topics,
  selectedSubject,
  selectedGrade,
  selectedTopicId,
  onSubjectChange,
  onGradeChange,
  onTopicChange
}) {
  const activeSubjectObj = subjects.find((s) => s.id === selectedSubject);
  const isBio = selectedSubject === "biologiya";

  return (
    <section
      aria-label="Fan, sinf va mavzu filtrlari"
      className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-soft"
    >
      {/* Top colour accent strip */}
      <div
        className={`h-1.5 w-full bg-gradient-to-r transition-all duration-500 ${
          isBio
            ? "from-emerald-400 via-teal-500 to-cyan-400"
            : selectedSubject
            ? "from-[#2563EB] via-indigo-500 to-cyan-500"
            : "from-slate-200 to-slate-300"
        }`}
      />

      <div className="p-4 sm:p-6">
        {/* Header row */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-xl text-xs font-extrabold transition-colors ${
                selectedSubject
                  ? isBio
                    ? "bg-emerald-500 text-white"
                    : "bg-[#2563EB] text-white"
                  : "bg-blue-50 text-[#2563EB]"
              }`}
            >
              {selectedTopicId ? "✓" : selectedGrade ? "3" : selectedSubject ? "2" : "1"}
            </div>
            <div>
              <h2 className="font-display text-base font-extrabold text-[#172554] sm:text-lg">
                Darsni tanlang
              </h2>
              <p className="text-xs text-slate-400">
                Fan → Sinf → Mavzu ketma-ketligida tanlang
              </p>
            </div>
          </div>

          {/* Breadcrumb summary */}
          {activeSubjectObj && (
            <div className="flex flex-wrap items-center gap-1.5 text-xs font-semibold">
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 ${
                  isBio
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-blue-100 text-[#1E40AF]"
                }`}
              >
                {activeSubjectObj.name}
              </span>
              {selectedGrade && (
                <>
                  <ChevronRight className="h-3 w-3 text-slate-400" />
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-slate-600">
                    {selectedGrade}-sinf
                  </span>
                </>
              )}
              {topics.length > 0 && (
                <>
                  <ChevronRight className="h-3 w-3 text-slate-400" />
                  <span className="rounded-full bg-purple-50 px-2.5 py-1 text-purple-700">
                    {topics.length} ta mavzu
                  </span>
                </>
              )}
              {selectedTopicId && (
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              )}
            </div>
          )}
        </div>

        {/* Filters grid */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">

          {/* ── FILTER 1: FAN TANLASH ─────────────────────────── */}
          <div className="lg:col-span-4">
            <div className="mb-2 flex items-center gap-1.5">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#2563EB] text-[9px] font-extrabold text-white">
                1
              </span>
              <label className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                Fan tanlash
              </label>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {subjects.map((subj) => {
                const IconComp = SUBJECT_ICONS[subj.icon] || BookOpen;
                const isActive = selectedSubject === subj.id;
                const subjIsBio = subj.id === "biologiya";

                return (
                  <button
                    key={subj.id}
                    type="button"
                    onClick={() => onSubjectChange(subj.id)}
                    aria-pressed={isActive}
                    className={`group relative flex items-center gap-2.5 overflow-hidden rounded-2xl border-2 px-3.5 py-3 text-left transition-all duration-200 ${
                      isActive
                        ? subjIsBio
                          ? "border-emerald-400 bg-gradient-to-br from-emerald-50 to-teal-50/60 text-emerald-900 shadow-md shadow-emerald-100"
                          : "border-[#2563EB] bg-gradient-to-br from-blue-50 to-indigo-50/60 text-[#172554] shadow-md shadow-blue-100"
                        : "border-slate-200 bg-slate-50/60 text-slate-700 hover:border-slate-300 hover:bg-white hover:shadow-sm"
                    }`}
                  >
                    {/* Hover shimmer */}
                    <span
                      aria-hidden
                      className={`absolute inset-0 rounded-2xl transition-opacity duration-200 ${
                        isActive ? "opacity-0" : "opacity-0 group-hover:opacity-100"
                      } bg-gradient-to-br ${
                        subjIsBio ? "from-emerald-50 to-teal-50" : "from-blue-50 to-indigo-50"
                      }`}
                    />
                    <span
                      className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-all ${
                        subjIsBio
                          ? isActive
                            ? "bg-gradient-to-br from-emerald-400 to-teal-500 text-white shadow-sm"
                            : "bg-emerald-100 text-emerald-700"
                          : isActive
                          ? "bg-gradient-to-br from-[#2563EB] to-indigo-600 text-white shadow-sm"
                          : "bg-blue-100 text-[#2563EB]"
                      }`}
                    >
                      <IconComp className="h-5 w-5" />
                    </span>
                    <div className="relative min-w-0">
                      <div className="truncate text-sm font-extrabold">{subj.name}</div>
                      <div className="text-[11px] font-medium text-slate-500">5–11-sinf</div>
                    </div>
                    {isActive && (
                      <CheckCircle2
                        className={`absolute right-2.5 top-2.5 h-4 w-4 ${
                          subjIsBio ? "text-emerald-500" : "text-[#2563EB]"
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* ── FILTER 2: SINF TANLASH ─────────────────────────── */}
          <div className="lg:col-span-3">
            <div className="mb-2 flex items-center gap-1.5">
              <span
                className={`flex h-4 w-4 items-center justify-center rounded-full text-[9px] font-extrabold text-white transition-colors ${
                  selectedSubject ? "bg-[#2563EB]" : "bg-slate-300"
                }`}
              >
                2
              </span>
              <label
                htmlFor="filter-grade"
                className="flex items-center gap-1 text-xs font-extrabold uppercase tracking-wider text-slate-500"
              >
                <GraduationCap className="h-3.5 w-3.5" />
                Sinf tanlash
              </label>
            </div>
            <div className="relative">
              <select
                id="filter-grade"
                value={selectedGrade || ""}
                disabled={!selectedSubject}
                onChange={(e) =>
                  onGradeChange(e.target.value ? Number(e.target.value) : null)
                }
                className={`w-full appearance-none rounded-2xl border-2 px-4 py-3.5 pr-10 text-sm font-semibold transition-all duration-200 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 ${
                  selectedGrade
                    ? "border-[#2563EB] bg-blue-50 text-[#172554]"
                    : "border-slate-200 bg-slate-50/60 text-[#172554] focus:border-[#2563EB] focus:bg-white"
                }`}
              >
                <option value="">
                  {selectedSubject ? "Sinfni tanlang..." : "Avval fanni tanlang"}
                </option>
                {grades.map((g) => (
                  <option key={g} value={g}>
                    {g}-sinf
                  </option>
                ))}
              </select>
              <ChevronDown
                className={`pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 transition-colors ${
                  selectedGrade ? "text-[#2563EB]" : "text-slate-400"
                }`}
              />
            </div>
          </div>

          {/* ── FILTER 3: MAVZU TANLASH ─────────────────────────── */}
          <div className="md:col-span-2 lg:col-span-5">
            <div className="mb-2 flex items-center gap-1.5">
              <span
                className={`flex h-4 w-4 items-center justify-center rounded-full text-[9px] font-extrabold text-white transition-colors ${
                  selectedGrade ? "bg-purple-500" : "bg-slate-300"
                }`}
              >
                3
              </span>
              <label
                htmlFor="filter-topic"
                className="flex items-center gap-1 text-xs font-extrabold uppercase tracking-wider text-slate-500"
              >
                <BookOpen className="h-3.5 w-3.5 text-purple-500" />
                Mavzu tanlash
              </label>
            </div>
            <div className="relative">
              <select
                id="filter-topic"
                value={selectedTopicId || ""}
                disabled={!selectedSubject || !selectedGrade}
                onChange={(e) => onTopicChange(e.target.value || null)}
                className={`w-full appearance-none rounded-2xl border-2 px-4 py-3.5 pr-10 text-sm font-semibold transition-all duration-200 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50 ${
                  selectedTopicId
                    ? "border-purple-400 bg-purple-50 text-[#172554]"
                    : "border-slate-200 bg-slate-50/60 text-[#172554] focus:border-purple-400 focus:bg-white"
                }`}
              >
                <option value="">
                  {!selectedSubject
                    ? "Avval fan va sinfni tanlang"
                    : !selectedGrade
                    ? "Avval sinfni tanlang"
                    : "Mavzuni tanlang..."}
                </option>
                {topics.map((t, idx) => (
                  <option key={t.id} value={t.id}>
                    {idx + 1}. {t.title}
                  </option>
                ))}
              </select>
              <ChevronDown
                className={`pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 transition-colors ${
                  selectedTopicId ? "text-purple-500" : "text-slate-400"
                }`}
              />
            </div>
          </div>
        </div>

        {/* Step guide pills */}
        {!selectedSubject && (
          <div className="mt-5 flex flex-wrap items-center gap-2">
            {[
              { step: 1, label: "Fan tanlang", active: true },
              { step: 2, label: "Sinf tanlang", active: false },
              { step: 3, label: "Mavzu tanlang", active: false }
            ].map(({ step, label, active }) => (
              <div
                key={step}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                  active
                    ? "bg-blue-100 text-[#1E40AF]"
                    : "bg-slate-100 text-slate-400"
                }`}
              >
                <span
                  className={`flex h-4 w-4 items-center justify-center rounded-full text-[9px] font-extrabold ${
                    active ? "bg-[#2563EB] text-white" : "bg-slate-300 text-white"
                  }`}
                >
                  {step}
                </span>
                {label}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
