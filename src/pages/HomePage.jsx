import React, { useState, useCallback, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Dna, FlaskConical, GraduationCap, BookOpen, Sparkles,
  ChevronRight, Star, Users, Zap, Microscope, Atom
} from "lucide-react";

import FilterBar from "../components/Filters/FilterBar.jsx";
import QRCodePanel from "../components/QRCode/QRCodePanel.jsx";
import LessonIntro from "../components/Lesson/LessonIntro.jsx";
import LessonContent from "../components/Lesson/LessonContent.jsx";
import TextToSpeech from "../components/Audio/TextToSpeech.jsx";
import Model3DViewer from "../components/Model3D/Model3DViewer.jsx";
import QuizSection from "../components/Quiz/QuizSection.jsx";

import {
  getSubjects,
  getGradesBySubject,
  getTopicsBySubjectAndGrade,
  getTopicById,
  getTopicPosition,
  getPlatformStats
} from "../services/lessonService.js";
import { buildLessonPath } from "../utils/urlUtils.js";

// ─────────────────────────── HERO SECTION ───────────────────────────────────
function HeroSection({ stats }) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#1E3A8A] to-[#1E40AF] px-4 py-16 text-white sm:px-6 sm:py-24 lg:px-8">
      {/* Decorative blurred blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 h-[520px] w-[520px] rounded-full bg-cyan-500/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-blue-800/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-700/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-4xl text-center">
        {/* Badge */}
        <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold tracking-wider text-cyan-200 backdrop-blur">
          <Sparkles className="h-3.5 w-3.5" />
          3D INTERAKTIV TA'LIM PLATFORMASI
        </span>

        {/* Headline */}
        <h1 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
          Murakkab fanlarni{" "}
          <span className="bg-gradient-to-r from-cyan-300 via-blue-300 to-indigo-300 bg-clip-text text-transparent">
            oson o'rganing!
          </span>
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base text-blue-200 sm:text-lg">
          Biologiya va Kimyoni 3D modellari, interaktiv testlar va AI ovozli tushuntirishlar orqali kashf eting.
          5-sinfdan 11-sinfgacha bo'lgan barcha mavzular mavjud.
        </p>

        {/* Stats row */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm font-semibold">
          <div className="flex items-center gap-2 rounded-2xl bg-white/10 px-4 py-2 backdrop-blur">
            <BookOpen className="h-4 w-4 text-cyan-300" />
            <span>
              <strong className="text-white">{stats.totalTopics}+</strong> Mavzu
            </span>
          </div>
          <div className="flex items-center gap-2 rounded-2xl bg-white/10 px-4 py-2 backdrop-blur">
            <GraduationCap className="h-4 w-4 text-emerald-300" />
            <span>
              <strong className="text-white">5–11</strong> Sinf
            </span>
          </div>
          <div className="flex items-center gap-2 rounded-2xl bg-white/10 px-4 py-2 backdrop-blur">
            <Zap className="h-4 w-4 text-yellow-300" />
            <span>
              <strong className="text-white">3D</strong> Interaktiv
            </span>
          </div>
          <div className="flex items-center gap-2 rounded-2xl bg-white/10 px-4 py-2 backdrop-blur">
            <Star className="h-4 w-4 text-amber-300" />
            <span>
              <strong className="text-white">Bepul</strong> Ta'lim
            </span>
          </div>
        </div>

        {/* Scroll CTA */}
        <a
          href="#dars-tanlash"
          className="mt-10 inline-flex items-center gap-2 rounded-2xl bg-white px-7 py-3.5 text-sm font-extrabold text-[#1E40AF] shadow-lg transition hover:bg-blue-50 hover:shadow-xl"
        >
          Darsni boshlash
          <ChevronRight className="h-4 w-4" />
        </a>
      </div>
    </section>
  );
}

// ─────────────────────────── SUBJECT CARDS ──────────────────────────────────
function SubjectCards({ onSelectSubject }) {
  const cards = [
    {
      id: "biologiya",
      name: "Biologiya",
      emoji: "🧬",
      Icon: Dna,
      description: "Hujayra, organizmlar, anatomi va genetika — tirik dunyo siri.",
      count: "20+ mavzu",
      gradient: "from-emerald-500 to-teal-600",
      bg: "bg-emerald-50",
      border: "border-emerald-200",
      text: "text-emerald-700",
      ring: "ring-emerald-500/30"
    },
    {
      id: "kimyo",
      name: "Kimyo",
      emoji: "⚗️",
      Icon: FlaskConical,
      description: "Atomlar, molekulalar, reaksiyalar va elementlar jadvali.",
      count: "20+ mavzu",
      gradient: "from-blue-500 to-indigo-600",
      bg: "bg-blue-50",
      border: "border-blue-200",
      text: "text-blue-700",
      ring: "ring-blue-500/30"
    }
  ];

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
      {cards.map((card) => {
        const { Icon } = card;
        return (
          <button
            key={card.id}
            type="button"
            onClick={() => onSelectSubject(card.id)}
            className={`group relative overflow-hidden rounded-3xl border-2 ${card.border} ${card.bg} p-6 text-left shadow-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:ring-4 ${card.ring}`}
          >
            {/* Decorative circle */}
            <div
              aria-hidden="true"
              className={`absolute -right-8 -top-8 h-32 w-32 rounded-full bg-gradient-to-br ${card.gradient} opacity-10 transition-transform duration-300 group-hover:scale-150`}
            />

            <div className="flex items-start gap-4">
              <div
                className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${card.gradient} text-white shadow-md`}
              >
                <Icon className="h-7 w-7" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">{card.emoji}</span>
                  <h3 className={`font-display text-xl font-extrabold ${card.text}`}>
                    {card.name}
                  </h3>
                </div>
                <p className="mt-1 text-sm font-medium text-slate-600">
                  {card.description}
                </p>
                <span
                  className={`mt-3 inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ${card.bg} ${card.text} ring-1 ${card.ring}`}
                >
                  {card.count}
                </span>
              </div>
            </div>

            <div className={`mt-4 flex items-center gap-1 text-xs font-bold ${card.text}`}>
              <span>Darslarni ko'rish</span>
              <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </div>
          </button>
        );
      })}
    </div>
  );
}

// ─────────────────────────── HOW IT WORKS ───────────────────────────────────
function HowItWorks() {
  const steps = [
    {
      num: "1",
      Icon: BookOpen,
      title: "Fan va sinf tanlang",
      desc: "Biologiya yoki Kimyoni, so'ng sinfingizni tanlang.",
      color: "bg-blue-100 text-[#2563EB]"
    },
    {
      num: "2",
      Icon: Atom,
      title: "3D modelni o'rganing",
      desc: "Interaktiv 3D model bilan har bir qismni yaqindan ko'ring.",
      color: "bg-purple-100 text-purple-600"
    },
    {
      num: "3",
      Icon: Microscope,
      title: "Bilimingizni sinang",
      desc: "Mavzu bo'yicha test ishlang va natijangizni ko'ring.",
      color: "bg-emerald-100 text-emerald-600"
    }
  ];

  return (
    <section className="rounded-3xl bg-gradient-to-br from-slate-50 to-blue-50/40 p-6 ring-1 ring-slate-200/80 sm:p-8">
      <div className="mb-6 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-[#2563EB]">
          <Sparkles className="h-3.5 w-3.5" />
          Qanday ishlaydi?
        </span>
        <h2 className="mt-2 font-display text-xl font-extrabold text-[#172554] sm:text-2xl">
          3 qadamda o'rganish
        </h2>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {steps.map((step, i) => {
          const { Icon } = step;
          return (
            <div key={i} className="flex flex-col items-center rounded-2xl bg-white p-5 shadow-sm text-center">
              <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${step.color} mb-3`}>
                <Icon className="h-6 w-6" />
              </div>
              <div className="mb-1 text-xs font-extrabold uppercase tracking-widest text-slate-400">
                QADAM {step.num}
              </div>
              <h3 className="font-display text-sm font-extrabold text-[#172554]">
                {step.title}
              </h3>
              <p className="mt-1 text-xs text-slate-500 leading-relaxed">{step.desc}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

// ─────────────────────────── LESSON WORKSPACE ───────────────────────────────
function LessonWorkspace({ topic, positionInfo }) {
  const [activeSpeechIdx, setActiveSpeechIdx] = useState(-1);

  useEffect(() => {
    setActiveSpeechIdx(-1);
  }, [topic?.id]);

  if (!topic) return null;

  return (
    <div className="mt-8 space-y-6">
      {/* QR + Intro row */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <QRCodePanel topic={topic} />
        </div>
        <div className="lg:col-span-2">
          <LessonIntro topic={topic} />
        </div>
      </div>

      {/* 3D Model */}
      <Model3DViewer topic={topic} positionInfo={positionInfo} />

      {/* TTS */}
      <TextToSpeech topic={topic} onActiveSectionChange={setActiveSpeechIdx} />

      {/* Lesson text */}
      <LessonContent topic={topic} activeSpeechSectionIndex={activeSpeechIdx} />

      {/* Quiz */}
      <QuizSection topic={topic} />
    </div>
  );
}

// ─────────────────────────── HOME PAGE ──────────────────────────────────────
export default function HomePage() {
  const navigate = useNavigate();
  const location = useLocation();

  const subjects = getSubjects();
  const stats = getPlatformStats();

  const [selectedSubject, setSelectedSubject] = useState(null);
  const [selectedGrade, setSelectedGrade] = useState(null);
  const [selectedTopicId, setSelectedTopicId] = useState(null);

  const grades = selectedSubject ? getGradesBySubject(selectedSubject) : [];
  const topics =
    selectedSubject && selectedGrade
      ? getTopicsBySubjectAndGrade(selectedSubject, selectedGrade)
      : [];

  const selectedTopic = getTopicById(selectedTopicId);
  const positionInfo = selectedTopicId
    ? getTopicPosition(selectedSubject, selectedGrade, selectedTopicId)
    : null;

  const handleSubjectChange = useCallback((subjectId) => {
    setSelectedSubject(subjectId);
    setSelectedGrade(null);
    setSelectedTopicId(null);
  }, []);

  const handleGradeChange = useCallback((grade) => {
    setSelectedGrade(grade);
    setSelectedTopicId(null);
  }, []);

  const handleTopicChange = useCallback(
    (topicId) => {
      setSelectedTopicId(topicId);
      if (topicId && selectedSubject && selectedGrade) {
        // Update URL for shareable deep links
        navigate(buildLessonPath(selectedSubject, selectedGrade, topicId), {
          replace: true,
          state: { fromHome: true }
        });
      }
    },
    [selectedSubject, selectedGrade, navigate]
  );

  // If visiting a lesson URL directly, stay on homepage but load that topic
  useEffect(() => {
    if (location.state?.fromHome) return;
    // Reset on plain "/" visit
    if (location.pathname === "/") {
      setSelectedSubject(null);
      setSelectedGrade(null);
      setSelectedTopicId(null);
    }
  }, []);

  return (
    <>
      {/* HERO */}
      <HeroSection stats={stats} />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Subject quick-select cards (shown when no subject chosen) */}
        {!selectedSubject && (
          <div className="mb-10 space-y-8">
            <div className="text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-[#2563EB]">
                <BookOpen className="h-3.5 w-3.5" />
                Fanni tanlang
              </span>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-[#172554] sm:text-3xl">
                Qaysi fanni o'rganmoqchisiz?
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Darsga kirishish uchun avval fan tanlang.
              </p>
            </div>
            <SubjectCards onSelectSubject={handleSubjectChange} />
            <HowItWorks />
          </div>
        )}

        {/* Filter Bar */}
        <div id="dars-tanlash">
          <FilterBar
            subjects={subjects}
            grades={grades}
            topics={topics}
            selectedSubject={selectedSubject}
            selectedGrade={selectedGrade}
            selectedTopicId={selectedTopicId}
            onSubjectChange={handleSubjectChange}
            onGradeChange={handleGradeChange}
            onTopicChange={handleTopicChange}
          />
        </div>

        {/* Lesson Workspace — shown when a topic is selected */}
        {selectedTopic ? (
          <LessonWorkspace topic={selectedTopic} positionInfo={positionInfo} />
        ) : (
          selectedSubject && (
            <div className="mt-10 flex flex-col items-center rounded-3xl border border-dashed border-slate-300 bg-white/60 py-16 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-100 to-indigo-100">
                {selectedSubject === "biologiya" ? (
                  <Dna className="h-8 w-8 text-emerald-600" />
                ) : (
                  <FlaskConical className="h-8 w-8 text-[#2563EB]" />
                )}
              </div>
              <h3 className="mt-4 font-display text-lg font-extrabold text-[#172554]">
                {!selectedGrade
                  ? "Sinfni tanlang"
                  : "Mavzuni tanlang"}
              </h3>
              <p className="mt-1.5 max-w-sm text-sm text-slate-500">
                {!selectedGrade
                  ? "Mavzularni ko'rish uchun avval sinfingizni tanlang."
                  : "Darsni boshlash uchun yuqoridan mavzuni tanlang."}
              </p>
            </div>
          )
        )}
      </div>
    </>
  );
}
