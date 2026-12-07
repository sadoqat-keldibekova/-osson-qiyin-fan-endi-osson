import React, { useEffect, useState } from "react";
import {
  Award, CheckCircle2, XCircle, ArrowRight, RotateCcw,
  HelpCircle, Trophy, Star, Zap
} from "lucide-react";

export default function QuizSection({ topic }) {
  const questions = topic?.quiz || [];
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [answersRecord, setAnswersRecord] = useState([]);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setSubmitted(false);
    setAnswersRecord([]);
    setFinished(false);
  }, [topic?.id]);

  if (!topic || questions.length === 0) return null;

  const currentQuestion = questions[currentIdx];
  const isCorrect = submitted && selectedOption === currentQuestion.correctAnswer;

  const handleSubmitAnswer = () => {
    if (selectedOption === null || submitted) return;
    setSubmitted(true);
    setAnswersRecord((prev) => [
      ...prev,
      {
        question: currentQuestion.question,
        chosen: selectedOption,
        correct: currentQuestion.correctAnswer,
        isCorrect: selectedOption === currentQuestion.correctAnswer,
        explanation: currentQuestion.explanation,
        options: currentQuestion.options
      }
    ]);
  };

  const handleNext = () => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((p) => p + 1);
      setSelectedOption(null);
      setSubmitted(false);
    } else {
      setFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setSubmitted(false);
    setAnswersRecord([]);
    setFinished(false);
  };

  const totalCorrect = answersRecord.filter((a) => a.isCorrect).length;
  const percentage = Math.round((totalCorrect / questions.length) * 100);
  const progressWidth = Math.round(
    ((finished ? questions.length : currentIdx + (submitted ? 1 : 0)) / questions.length) * 100
  );

  const scoreLabel =
    percentage >= 90
      ? { text: "A'lo!", color: "text-emerald-600", bg: "from-emerald-400 to-teal-500" }
      : percentage >= 70
      ? { text: "Yaxshi!", color: "text-blue-600", bg: "from-[#2563EB] to-cyan-500" }
      : percentage >= 50
      ? { text: "O'rtacha", color: "text-amber-600", bg: "from-amber-400 to-orange-500" }
      : { text: "Qayta urining!", color: "text-rose-600", bg: "from-rose-400 to-pink-500" };

  return (
    <section
      id="bilim-testi"
      aria-label="Bilimni tekshirish testi"
      className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-soft"
    >
      {/* Top strip */}
      <div className="h-1.5 w-full bg-gradient-to-r from-purple-400 via-violet-500 to-indigo-500" />

      <div className="p-5 sm:p-8">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-5">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-100 to-violet-100 text-purple-600">
              <HelpCircle className="h-6 w-6" />
            </div>
            <div>
              <h2 className="font-display text-xl font-extrabold text-[#172554]">
                Bilimingizni sinab ko'ring!
              </h2>
              <p className="text-xs font-medium text-slate-500">
                {topic.title} • {questions.length} ta test savoli
              </p>
            </div>
          </div>

          {!finished && (
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-purple-50 px-3.5 py-1.5 text-xs font-extrabold text-purple-700 ring-1 ring-purple-200">
                {currentIdx + 1} / {questions.length}
              </span>
              {/* Quick dots */}
              <div className="hidden items-center gap-1 sm:flex">
                {questions.map((_, i) => (
                  <span
                    key={i}
                    className={`h-2 w-2 rounded-full transition-all ${
                      i < currentIdx
                        ? answersRecord[i]?.isCorrect
                          ? "bg-emerald-400"
                          : "bg-rose-400"
                        : i === currentIdx
                        ? "h-2.5 w-2.5 bg-purple-500"
                        : "bg-slate-200"
                    }`}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Progress bar */}
        <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-gradient-to-r from-purple-400 via-violet-500 to-indigo-500 transition-all duration-500"
            style={{ width: `${progressWidth}%` }}
          />
        </div>

        {!finished ? (
          <div className="mt-6">
            {/* Question */}
            <div className="rounded-2xl bg-gradient-to-br from-slate-50 to-purple-50/40 p-4">
              <h3 className="font-display text-base font-extrabold text-[#172554] sm:text-lg">
                <span className="mr-2 inline-flex h-7 w-7 items-center justify-center rounded-xl bg-purple-100 text-sm font-extrabold text-purple-700">
                  {currentIdx + 1}
                </span>
                {currentQuestion.question}
              </h3>
            </div>

            {/* Options */}
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {currentQuestion.options.map((option, oIdx) => {
                const isSelected = selectedOption === oIdx;
                const isThisCorrect = oIdx === currentQuestion.correctAnswer;
                const letter = ["A", "B", "C", "D"][oIdx];

                let btnCls = "border-slate-200 bg-slate-50/70 text-[#172554] hover:border-purple-300 hover:bg-purple-50/50";
                let letterCls = "bg-white text-slate-600 ring-1 ring-slate-200";

                if (!submitted && isSelected) {
                  btnCls = "border-purple-400 bg-purple-50 text-purple-900 ring-2 ring-purple-400/20 shadow-sm";
                  letterCls = "bg-purple-500 text-white";
                } else if (submitted) {
                  if (isThisCorrect) {
                    btnCls = "border-emerald-400 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-400/20";
                    letterCls = "bg-emerald-500 text-white";
                  } else if (isSelected && !isThisCorrect) {
                    btnCls = "border-rose-400 bg-rose-50 text-rose-900 ring-2 ring-rose-400/20";
                    letterCls = "bg-rose-500 text-white";
                  } else {
                    btnCls = "border-slate-200 bg-slate-50/40 text-slate-400";
                    letterCls = "bg-slate-200 text-slate-500";
                  }
                }

                return (
                  <button
                    key={oIdx}
                    type="button"
                    disabled={submitted}
                    onClick={() => setSelectedOption(oIdx)}
                    className={`flex items-center justify-between gap-3 rounded-2xl border-2 p-4 text-left text-sm font-semibold transition-all duration-200 ${btnCls}`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold transition-all ${letterCls}`}
                      >
                        {letter}
                      </span>
                      <span className="leading-snug">{option}</span>
                    </div>
                    {submitted && isThisCorrect && (
                      <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-600" />
                    )}
                    {submitted && isSelected && !isThisCorrect && (
                      <XCircle className="h-5 w-5 shrink-0 text-rose-600" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Feedback */}
            {submitted && (
              <div
                className={`mt-5 rounded-2xl border p-4 ${
                  isCorrect
                    ? "border-emerald-200 bg-gradient-to-br from-emerald-50 to-teal-50/40 text-emerald-900"
                    : "border-rose-200 bg-gradient-to-br from-rose-50 to-pink-50/40 text-rose-900"
                }`}
              >
                <div className="flex items-center gap-2 text-sm font-extrabold">
                  {isCorrect ? (
                    <>
                      <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                      <span>Barakalla! To'g'ri javob! 🎉</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="h-5 w-5 text-rose-600" />
                      <span>
                        Noto'g'ri. To'g'ri javob:{" "}
                        <strong className="text-rose-700">
                          {currentQuestion.options[currentQuestion.correctAnswer]}
                        </strong>
                      </span>
                    </>
                  )}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed sm:text-sm">
                  {currentQuestion.explanation}
                </p>
              </div>
            )}

            {/* Action row */}
            <div className="mt-6 flex items-center justify-between">
              <div className="text-xs font-semibold text-slate-400">
                {answersRecord.filter((a) => a.isCorrect).length} to'g'ri /{" "}
                {answersRecord.length} javoblangan
              </div>
              <div className="flex gap-3">
                {!submitted ? (
                  <button
                    type="button"
                    disabled={selectedOption === null}
                    onClick={handleSubmitAnswer}
                    className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-purple-500 to-violet-600 px-6 py-3 text-sm font-bold text-white shadow-md transition hover:from-purple-600 hover:to-violet-700 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Zap className="h-4 w-4" />
                    Javobni tekshirish
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-2 rounded-2xl bg-[#172554] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#1E40AF]"
                  >
                    {currentIdx + 1 < questions.length ? "Keyingi savol" : "Natijani ko'rish"}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </div>
        ) : (
          /* ── RESULTS SCREEN ── */
          <div className="mt-6">
            {/* Score circle */}
            <div className="flex flex-col items-center text-center">
              <div
                className={`flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br ${scoreLabel.bg} text-white shadow-lg`}
              >
                {percentage >= 70 ? (
                  <Trophy className="h-10 w-10" />
                ) : (
                  <Award className="h-10 w-10" />
                )}
              </div>
              <div className="mt-4 flex items-center gap-2">
                <h3 className={`font-display text-2xl font-extrabold sm:text-3xl ${scoreLabel.color}`}>
                  {scoreLabel.text}
                </h3>
                {percentage >= 90 && (
                  <div className="flex">
                    {[1, 2, 3].map((i) => (
                      <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                )}
              </div>

              {/* Score bar */}
              <div className="mt-4 w-full max-w-xs">
                <div className="mb-2 flex justify-between text-xs font-bold text-slate-500">
                  <span>Natija</span>
                  <span className={`text-sm font-extrabold ${scoreLabel.color}`}>
                    {totalCorrect}/{questions.length} ({percentage}%)
                  </span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${scoreLabel.bg} transition-all duration-700`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>

              <p className="mt-3 text-sm text-slate-600">
                Siz {questions.length} ta savoldan{" "}
                <strong className={scoreLabel.color}>{totalCorrect}</strong> tasiga to'g'ri javob berdingiz.
              </p>
            </div>

            {/* Answer review */}
            <div className="mt-8 space-y-2.5">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                Javoblar sharhi
              </h4>
              {answersRecord.map((item, idx) => (
                <div
                  key={idx}
                  className={`rounded-2xl border p-4 text-xs sm:text-sm ${
                    item.isCorrect
                      ? "border-emerald-200 bg-emerald-50/60"
                      : "border-rose-200 bg-rose-50/60"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-bold text-[#172554]">
                      {idx + 1}. {item.question}
                    </span>
                    {item.isCorrect ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                    ) : (
                      <XCircle className="h-4 w-4 shrink-0 text-rose-600" />
                    )}
                  </div>
                  {!item.isCorrect && (
                    <p className="mt-1 font-semibold text-rose-700">
                      ✓ To'g'ri: {item.options[item.correct]}
                    </p>
                  )}
                  <p className="mt-1 text-slate-600">{item.explanation}</p>
                </div>
              ))}
            </div>

            {/* Restart button */}
            <div className="mt-6 flex justify-center">
              <button
                type="button"
                onClick={handleRestart}
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-purple-500 to-violet-600 px-8 py-3.5 text-sm font-bold text-white shadow-md transition hover:from-purple-600 hover:to-violet-700"
              >
                <RotateCcw className="h-4 w-4" />
                Qayta ishlash
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
