import React, { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { ArrowLeft, AlertTriangle } from "lucide-react";

import QRCodePanel from "../components/QRCode/QRCodePanel.jsx";
import LessonIntro from "../components/Lesson/LessonIntro.jsx";
import LessonContent from "../components/Lesson/LessonContent.jsx";
import TextToSpeech from "../components/Audio/TextToSpeech.jsx";
import Model3DViewer from "../components/Model3D/Model3DViewer.jsx";
import QuizSection from "../components/Quiz/QuizSection.jsx";

import {
  getTopicByRoute,
  getTopicPosition
} from "../services/lessonService.js";

export default function LessonPage() {
  const { subjectId, grade, topicId } = useParams();
  const navigate = useNavigate();
  const [activeSpeechIdx, setActiveSpeechIdx] = useState(-1);

  const topic = getTopicByRoute(subjectId, Number(grade), topicId);
  const positionInfo = topic
    ? getTopicPosition(subjectId, Number(grade), topicId)
    : null;

  // Reset speech highlight when topic changes
  useEffect(() => {
    setActiveSpeechIdx(-1);
  }, [topicId]);

  if (!topic) {
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center px-4 py-24 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-amber-100 text-amber-600">
          <AlertTriangle className="h-8 w-8" />
        </div>
        <h1 className="mt-5 font-display text-2xl font-extrabold text-[#172554]">
          Mavzu topilmadi
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Ushbu dars sahifasi mavjud emas yoki URL noto'g'ri kiritilgan.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-[#2563EB] px-6 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#1E40AF]"
        >
          <ArrowLeft className="h-4 w-4" />
          Bosh sahifaga qaytish
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Back navigation */}
      <div className="mb-6">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm ring-1 ring-slate-200 transition hover:bg-blue-50 hover:text-[#2563EB]"
        >
          <ArrowLeft className="h-4 w-4" />
          Orqaga
        </button>
      </div>

      {/* QR + Intro */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <QRCodePanel topic={topic} />
        </div>
        <div className="lg:col-span-2">
          <LessonIntro topic={topic} />
        </div>
      </div>

      {/* 3D Model */}
      <div className="mt-6">
        <Model3DViewer topic={topic} positionInfo={positionInfo} />
      </div>

      {/* TTS */}
      <div className="mt-6">
        <TextToSpeech topic={topic} onActiveSectionChange={setActiveSpeechIdx} />
      </div>

      {/* Lesson Text */}
      <div className="mt-6">
        <LessonContent topic={topic} activeSpeechSectionIndex={activeSpeechIdx} />
      </div>

      {/* Quiz */}
      <div className="mt-6 pb-10">
        <QuizSection topic={topic} />
      </div>
    </div>
  );
}
