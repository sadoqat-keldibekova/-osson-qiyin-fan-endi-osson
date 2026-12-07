import React, { useEffect, useState } from "react";
import QRCode from "qrcode";
import { Download, QrCode, Check, Copy, X, ExternalLink, Scan } from "lucide-react";
import { buildLessonFullUrl } from "../../utils/urlUtils";

export default function QRCodePanel({ topic }) {
  const [qrDataUrl, setQrDataUrl] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [copied, setCopied] = useState(false);

  const targetUrl = topic
    ? buildLessonFullUrl(topic.subject, topic.grade, topic.id)
    : "";

  useEffect(() => {
    let active = true;
    if (!targetUrl) return;

    QRCode.toDataURL(targetUrl, {
      width: 400,
      margin: 2,
      color: { dark: "#172554", light: "#FFFFFF" }
    })
      .then((url) => { if (active) setQrDataUrl(url); })
      .catch(() => { if (active) setQrDataUrl(""); });

    return () => { active = false; };
  }, [targetUrl]);

  if (!topic) return null;

  const isBio = topic.subject === "biologiya";

  const handleDownload = () => {
    if (!qrDataUrl) return;
    const link = document.createElement("a");
    link.href = qrDataUrl;
    link.download = `oson-fan-${topic.id}-qr.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(targetUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <>
      {/* Panel card */}
      <div
        className={`flex h-full flex-col rounded-3xl border bg-white shadow-soft transition-all duration-300 overflow-hidden ${
          isBio ? "border-emerald-200" : "border-blue-200"
        }`}
      >
        {/* Colour strip */}
        <div
          className={`h-1.5 w-full bg-gradient-to-r ${
            isBio ? "from-emerald-400 to-teal-500" : "from-[#2563EB] to-cyan-500"
          }`}
        />

        <div className="flex flex-1 flex-col p-4 sm:p-5">
          {/* Header */}
          <div className="mb-3 flex items-center gap-2">
            <div
              className={`flex h-8 w-8 items-center justify-center rounded-xl ${
                isBio ? "bg-emerald-100 text-emerald-600" : "bg-blue-100 text-[#2563EB]"
              }`}
            >
              <QrCode className="h-4 w-4" />
            </div>
            <div>
              <span
                className={`text-xs font-extrabold uppercase tracking-wider ${
                  isBio ? "text-emerald-700" : "text-[#2563EB]"
                }`}
              >
                Mavzu QR kodi
              </span>
              <p className="text-[11px] text-slate-400">Telefondan skanerlang</p>
            </div>
          </div>

          {/* QR image */}
          <button
            type="button"
            onClick={() => setShowModal(true)}
            title="QR kodni kattalashtirib ko'rish"
            className="group mx-auto flex h-36 w-36 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 p-2 transition hover:border-[#2563EB] hover:shadow-md"
          >
            {qrDataUrl ? (
              <img
                src={qrDataUrl}
                alt={`${topic.title} uchun QR kod`}
                className="h-full w-full rounded-xl object-contain"
              />
            ) : (
              <div className="flex flex-col items-center gap-2 text-slate-300">
                <QrCode className="h-10 w-10" />
                <span className="text-[10px] font-semibold">Yuklanmoqda...</span>
              </div>
            )}
          </button>

          {/* Description */}
          <p className="mt-3 text-center text-xs text-slate-500 leading-relaxed">
            QR kodni skanerlang va{" "}
            <strong className="text-[#172554]">{topic.grade}-sinf</strong>{" "}
            darsiga to'g'ridan-to'g'ri o'ting.
          </p>

          {/* Action buttons */}
          <div className="mt-4 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => setShowModal(true)}
              className={`inline-flex w-full items-center justify-center gap-2 rounded-2xl py-2.5 text-xs font-bold transition ${
                isBio
                  ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                  : "bg-blue-50 text-[#1E40AF] hover:bg-blue-100"
              }`}
            >
              <Scan className="h-3.5 w-3.5" />
              Kattalashtirib ko'rish
            </button>
            <button
              type="button"
              onClick={handleDownload}
              disabled={!qrDataUrl}
              className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#2563EB] py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#1E40AF] disabled:opacity-50"
            >
              <Download className="h-3.5 w-3.5" />
              QR kodni yuklab olish
            </button>
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="QR kod oynasi"
          onClick={(e) => { if (e.target === e.currentTarget) setShowModal(false); }}
        >
          <div className="relative w-full max-w-sm rounded-3xl bg-white p-6 text-center shadow-2xl">
            <button
              type="button"
              onClick={() => setShowModal(false)}
              aria-label="Yopish"
              className="absolute right-4 top-4 rounded-full p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-5 w-5" />
            </button>

            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold ${
                isBio ? "bg-emerald-50 text-emerald-700" : "bg-blue-50 text-[#2563EB]"
              }`}
            >
              <QrCode className="h-3.5 w-3.5" />
              Skanerlang va o'rganing
            </span>

            <h3 className="mt-3 font-display text-base font-extrabold text-[#172554] leading-tight">
              {topic.title}
            </h3>
            <p className="mt-1 text-xs font-semibold text-slate-500">
              {isBio ? "Biologiya" : "Kimyo"} • {topic.grade}-sinf
            </p>

            {/* Large QR */}
            <div className="mx-auto my-5 flex h-60 w-60 items-center justify-center rounded-2xl border-2 border-slate-100 bg-white p-3 shadow-inner">
              {qrDataUrl && (
                <img src={qrDataUrl} alt={topic.title} className="h-full w-full object-contain" />
              )}
            </div>

            <div className="flex flex-col gap-2.5">
              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#2563EB] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#1E40AF]"
              >
                <Download className="h-4 w-4" />
                QR kodni yuklab olish (PNG)
              </button>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-bold text-slate-700 transition hover:bg-slate-100"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-600" />
                    <span className="text-emerald-700">Havola nusxalandi!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    Dars havolasini nusxalash
                  </>
                )}
              </button>
              <a
                href={targetUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-600 transition hover:bg-blue-50 hover:text-[#2563EB]"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Havolani ochish
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
