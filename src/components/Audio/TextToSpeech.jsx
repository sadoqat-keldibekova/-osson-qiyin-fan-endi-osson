import React, { useEffect, useMemo, useRef, useState } from "react";
import { Volume2, Play, Pause, Square, RotateCcw, AlertCircle, Gauge } from "lucide-react";
import { speechService } from "../../services/speechService";

const SPEED_OPTIONS = [0.75, 1, 1.25, 1.5];

export default function TextToSpeech({ topic, onActiveSectionChange }) {
  const [status, setStatus] = useState("idle"); // idle | playing | paused
  const [currentIndex, setCurrentIndex] = useState(-1);
  const [rate, setRate] = useState(1);
  const [voiceInfo, setVoiceInfo] = useState({ voice: null, isUzbek: false, fallbackLabel: null });
  const [errorMsg, setErrorMsg] = useState("");
  const cancelledRef = useRef(false);

  const sectionsList = useMemo(() => {
    if (!topic) return [];
    const list = [
      {
        label: "Kirish",
        text: `${topic.title}. ${topic.introduction}`
      }
    ];
    (topic.lesson?.sections || []).forEach((sec, idx) => {
      list.push({
        label: `${idx + 1}-bo'lim: ${sec.heading}`,
        text: `${sec.heading}. ${sec.content}`
      });
    });
    if (topic.lesson?.summary) {
      list.push({
        label: "Xulosa",
        text: `Dars xulosasi. ${topic.lesson.summary}`
      });
    }
    return list;
  }, [topic]);

  // Load voices cleanly (handles Chrome async voiceschanged)
  useEffect(() => {
    const refreshVoices = () => {
      const picked = speechService.pickBestVoice("uz");
      setVoiceInfo(picked);
    };
    refreshVoices();
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.addEventListener("voiceschanged", refreshVoices);
      return () => window.speechSynthesis.removeEventListener("voiceschanged", refreshVoices);
    }
  }, []);

  // Stop speech when topic changes or component unmounts
  useEffect(() => {
    cancelledRef.current = true;
    speechService.stop();
    setStatus("idle");
    setCurrentIndex(-1);
    setErrorMsg("");
    onActiveSectionChange?.(-1);

    return () => {
      cancelledRef.current = true;
      speechService.stop();
    };
  }, [topic?.id]);

  const speakAtIndex = (index, customRate = rate) => {
    if (index < 0 || index >= sectionsList.length) {
      setStatus("idle");
      setCurrentIndex(-1);
      onActiveSectionChange?.(-1);
      return;
    }

    cancelledRef.current = false;
    setErrorMsg("");
    setCurrentIndex(index);
    setStatus("playing");

    // Map section index to lesson section index (-1 for intro/summary, 0..N-1 for lesson sections)
    const lessonSectionIdx =
      index > 0 && index <= (topic?.lesson?.sections?.length || 0) ? index - 1 : -1;
    onActiveSectionChange?.(lessonSectionIdx);

    speechService.speakText(sectionsList[index].text, {
      voice: voiceInfo.voice,
      rate: customRate,
      lang: voiceInfo.isUzbek ? "uz-UZ" : voiceInfo.voice?.lang || "uz-UZ",
      onEnd: () => {
        if (cancelledRef.current) return;
        const nextIdx = index + 1;
        if (nextIdx < sectionsList.length) {
          speakAtIndex(nextIdx, customRate);
        } else {
          setStatus("idle");
          setCurrentIndex(-1);
          onActiveSectionChange?.(-1);
        }
      },
      onError: (msg) => {
        setErrorMsg(msg);
        setStatus("idle");
        onActiveSectionChange?.(-1);
      }
    });
  };

  const handlePlayOrResume = () => {
    if (!speechService.isSupported) {
      setErrorMsg("Kechirasiz, ushbu brauzer Web Speech API ovozli o'qishni qo'llab-quvvatlamaydi.");
      return;
    }
    if (status === "paused") {
      speechService.resume();
      setStatus("playing");
      return;
    }
    speechService.stop();
    speakAtIndex(0, rate);
  };

  const handlePause = () => {
    speechService.pause();
    setStatus("paused");
  };

  const handleStop = () => {
    cancelledRef.current = true;
    speechService.stop();
    setStatus("idle");
    setCurrentIndex(-1);
    onActiveSectionChange?.(-1);
  };

  const handleRateChange = (newRate) => {
    setRate(newRate);
    if (status === "playing" && currentIndex >= 0) {
      cancelledRef.current = true;
      speechService.stop();
      setTimeout(() => speakAtIndex(currentIndex, newRate), 60);
    }
  };

  if (!topic) return null;

  const progressPercent =
    currentIndex >= 0 && sectionsList.length > 0
      ? Math.round(((currentIndex + 1) / sectionsList.length) * 100)
      : 0;

  return (
    <section
      aria-label="AI ovozli tushuntirish"
      className="rounded-3xl border border-indigo-200/80 bg-gradient-to-r from-[#1E40AF] via-[#2563EB] to-cyan-600 p-5 text-white shadow-card sm:p-6"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-3.5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15 backdrop-blur">
            {status === "playing" ? (
              /* Animated waveform when playing */
              <span className="flex items-end gap-0.5 text-white" aria-hidden>
                <span className="waveform-bar" />
                <span className="waveform-bar" />
                <span className="waveform-bar" />
                <span className="waveform-bar" />
                <span className="waveform-bar" />
              </span>
            ) : (
              <Volume2 className="h-6 w-6" />
            )}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-display text-lg font-extrabold">
                AI ovozli tushuntirish
              </h2>
              <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                status === "playing"
                  ? "bg-emerald-400/30 text-emerald-100"
                  : status === "paused"
                  ? "bg-amber-400/30 text-amber-100"
                  : "bg-white/20 text-white"
              }`}>
                {status === "playing"
                  ? "O'qilmoqda..."
                  : status === "paused"
                  ? "⏸ Pauza"
                  : "Tayyor"}
              </span>
            </div>
            <p className="mt-0.5 text-xs text-blue-100 sm:text-sm">
              Dars matnini bo'limma-bo'lim tinglang va asosiy g'oyalarni eslab qoling.
            </p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap items-center gap-2">
          {status === "playing" ? (
            <button
              type="button"
              onClick={handlePause}
              className="inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-2.5 text-sm font-bold text-[#1E40AF] shadow-sm transition hover:bg-blue-50"
            >
              <Pause className="h-4 w-4" />
              Pauza
            </button>
          ) : (
            <button
              type="button"
              onClick={handlePlayOrResume}
              className="inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-2.5 text-sm font-bold text-[#1E40AF] shadow-sm transition hover:bg-blue-50"
            >
              {status === "paused" ? (
                <>
                  <RotateCcw className="h-4 w-4" />
                  Davom ettirish
                </>
              ) : (
                <>
                  <Play className="h-4 w-4 fill-current" />
                  AI ovozli tushuntirish
                </>
              )}
            </button>
          )}

          {status !== "idle" && (
            <button
              type="button"
              onClick={handleStop}
              className="inline-flex items-center gap-1.5 rounded-2xl bg-white/15 px-3.5 py-2.5 text-sm font-bold text-white transition hover:bg-white/25"
            >
              <Square className="h-4 w-4 fill-current" />
              To'xtatish
            </button>
          )}

          {/* Speed Selector */}
          <div className="flex items-center gap-1 rounded-2xl bg-white/15 px-2.5 py-1.5">
            <Gauge className="h-4 w-4 text-cyan-200" />
            {SPEED_OPTIONS.map((spd) => (
              <button
                key={spd}
                type="button"
                onClick={() => handleRateChange(spd)}
                className={`rounded-xl px-2 py-1 text-xs font-bold transition ${
                  rate === spd
                    ? "bg-white text-[#1E40AF]"
                    : "text-blue-100 hover:bg-white/15"
                }`}
              >
                {spd}x
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Progress Bar & Active Section Indicator */}
      {currentIndex >= 0 && (
        <div className="mt-4 rounded-2xl bg-white/10 p-3 backdrop-blur-sm">
          <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-blue-50">
            <span>Hozirgi qism: {sectionsList[currentIndex]?.label}</span>
            <span>
              {currentIndex + 1} / {sectionsList.length} ({progressPercent}%)
            </span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-white/20">
            <div
              className="h-full rounded-full bg-cyan-300 transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      )}

      {/* Voice Availability Notice */}
      {!voiceInfo.isUzbek && speechService.isSupported && (
        <div className="mt-3 flex items-start gap-2 rounded-2xl bg-amber-400/20 px-3.5 py-2 text-xs font-medium text-amber-50">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-200" />
          <span>
            Brauzeringizda mahalliy o'zbek (uz-UZ) ovozi topilmadi. Zaxira ovoz sifatida{" "}
            <strong>{voiceInfo.fallbackLabel || "tizimning standart ovozi"}</strong> ishlatiladi.
          </span>
        </div>
      )}

      {errorMsg && (
        <div className="mt-3 flex items-center gap-2 rounded-2xl bg-rose-500/30 px-3.5 py-2 text-xs font-semibold text-white">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}
    </section>
  );
}
