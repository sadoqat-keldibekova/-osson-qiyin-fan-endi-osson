/**
 * Speech synthesis service for OSON FAN.
 * Uses the browser Web Speech API as the default provider and is structured so
 * a backend AI TTS endpoint can be swapped in without exposing API keys in the frontend.
 */

class WebSpeechProvider {
  constructor() {
    this.isSupported = typeof window !== "undefined" && "speechSynthesis" in window;
    this.activeUtterance = null;
  }

  getVoices() {
    if (!this.isSupported) return [];
    return window.speechSynthesis.getVoices() || [];
  }

  pickBestVoice(preferredLang = "uz") {
    const voices = this.getVoices();
    if (voices.length === 0) {
      return { voice: null, isUzbek: false, fallbackLabel: null };
    }

    const uzVoice = voices.find((v) => v.lang?.toLowerCase().startsWith(preferredLang.toLowerCase()));
    if (uzVoice) {
      return { voice: uzVoice, isUzbek: true, fallbackLabel: uzVoice.name };
    }

    // Fallback order: Turkish (phonetically closer to Uzbek Latin), Russian, English, or default
    const fallbackOrder = ["tr", "ru", "en"];
    for (const code of fallbackOrder) {
      const candidate = voices.find((v) => v.lang?.toLowerCase().startsWith(code));
      if (candidate) {
        return {
          voice: candidate,
          isUzbek: false,
          fallbackLabel: `${candidate.name} (${candidate.lang})`
        };
      }
    }

    return {
      voice: voices[0],
      isUzbek: false,
      fallbackLabel: `${voices[0].name} (${voices[0].lang})`
    };
  }

  speakText(text, { voice, rate = 1, lang = "uz-UZ", onStart, onEnd, onError } = {}) {
    if (!this.isSupported) {
      onError?.("Brauzeringiz ovozli o'qishni (Web Speech API) qo'llab-quvvatlamaydi.");
      return;
    }

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = rate;
    utterance.pitch = 1;
    utterance.lang = voice?.lang || lang;
    if (voice) {
      utterance.voice = voice;
    }

    utterance.onstart = () => onStart?.();
    utterance.onend = () => onEnd?.();
    utterance.onerror = (event) => {
      if (event.error !== "interrupted" && event.error !== "canceled") {
        onError?.("Ovozli tushuntirishni ijro etishda xatolik yuz berdi.");
      }
    };

    this.activeUtterance = utterance;
    window.speechSynthesis.speak(utterance);
  }

  pause() {
    if (this.isSupported && window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
      window.speechSynthesis.pause();
    }
  }

  resume() {
    if (this.isSupported && window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    }
  }

  stop() {
    if (this.isSupported) {
      window.speechSynthesis.cancel();
    }
    this.activeUtterance = null;
  }
}

/**
 * Future backend AI TTS adapter placeholder (no secrets in frontend).
 * Requests would POST { text, lang: "uz", rate } to `/api/tts` on our own server.
 */
export class BackendAITTSProvider {
  constructor(endpoint = "/api/tts") {
    this.endpoint = endpoint;
  }
  async synthesize() {
    throw new Error("Backend AI TTS endpoint hali ulanmagan.");
  }
}

export const speechService = new WebSpeechProvider();
