/**
 * Wikipedia API integration service for OSON FAN.
 * Searches Uzbek Wikipedia (uz.wikipedia.org) first, falls back to English Wikipedia
 * (en.wikipedia.org) if unavailable, caches results in localStorage, and handles
 * network errors gracefully without breaking lesson rendering.
 */

const CACHE_PREFIX = "osonfan_wiki_v1_";
const REQUEST_TIMEOUT_MS = 6500;

async function fetchWithTimeout(url, timeoutMs = REQUEST_TIMEOUT_MS) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    return await response.json();
  } finally {
    clearTimeout(timer);
  }
}

async function queryWikipedia(lang, searchQuery) {
  const baseUrl = `https://${lang}.wikipedia.org/w/api.php`;
  const searchParams = new URLSearchParams({
    action: "query",
    list: "search",
    srsearch: searchQuery,
    srlimit: "3",
    format: "json",
    origin: "*"
  });

  const searchData = await fetchWithTimeout(`${baseUrl}?${searchParams.toString()}`);
  const results = searchData?.query?.search || [];
  if (results.length === 0) {
    return null;
  }

  const bestTitle = results[0].title;
  const pageParams = new URLSearchParams({
    action: "query",
    prop: "extracts|info",
    exintro: "1",
    explaintext: "1",
    exsentences: "6",
    inprop: "url",
    titles: bestTitle,
    redirects: "1",
    format: "json",
    origin: "*"
  });

  const pageData = await fetchWithTimeout(`${baseUrl}?${pageParams.toString()}`);
  const pages = pageData?.query?.pages || {};
  const page = Object.values(pages)[0];
  if (!page || page.missing !== undefined || !page.extract?.trim()) {
    return null;
  }

  return {
    lang,
    title: page.title,
    url: page.fullurl || `https://${lang}.wikipedia.org/wiki/${encodeURIComponent(page.title.replace(/ /g, "_"))}`,
    extract: page.extract.trim()
  };
}

function formatGradeLevelHint(grade) {
  const g = Number(grade);
  if (g <= 6) {
    return "5–6-sinf o'quvchilari uchun sodda va hayotiy misollar bilan moslashtirilgan.";
  }
  if (g <= 9) {
    return "7–9-sinf dasturi asosida ilmiy atamalar tushunarli tilda izohlangan.";
  }
  return "10–11-sinf akademik darajasida chuqurlashtirilgan tahlil bilan boyitilgan.";
}

export async function fetchTopicWikipediaReference(topic) {
  if (!topic) return null;
  const cacheKey = `${CACHE_PREFIX}${topic.id}`;

  try {
    const cachedRaw = localStorage.getItem(cacheKey);
    if (cachedRaw) {
      const cached = JSON.parse(cachedRaw);
      if (cached && Date.now() - cached.fetchedAt < 1000 * 60 * 60 * 24 * 7) {
        return cached;
      }
    }
  } catch {
    // Ignore localStorage access errors
  }

  const uzQuery = topic.wikipediaQuery?.uz || topic.title;
  const enQuery = topic.wikipediaQuery?.en || topic.title;

  try {
    let article = await queryWikipedia("uz", uzQuery);
    let isSupplementaryFallback = false;

    if (!article || article.extract.length < 100) {
      const enArticle = await queryWikipedia("en", enQuery);
      if (enArticle) {
        article = enArticle;
        isSupplementaryFallback = true;
      }
    }

    if (!article) {
      return {
        status: "not-found",
        lang: "uz",
        title: topic.title,
        url: `https://uz.wikipedia.org/wiki/Special:Search?search=${encodeURIComponent(uzQuery)}`,
        extract: "",
        adaptationNote: formatGradeLevelHint(topic.grade),
        isOfflineFallback: true
      };
    }

    const payload = {
      status: "ok",
      lang: article.lang,
      title: article.title,
      url: article.url,
      extract: article.extract,
      isSupplementaryFallback,
      adaptationNote: formatGradeLevelHint(topic.grade),
      isOfflineFallback: false,
      fetchedAt: Date.now()
    };

    try {
      localStorage.setItem(cacheKey, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors
    }

    return payload;
  } catch {
    return {
      status: "offline",
      lang: "uz",
      title: topic.title,
      url: `https://uz.wikipedia.org/wiki/Special:Search?search=${encodeURIComponent(uzQuery)}`,
      extract: "",
      adaptationNote: formatGradeLevelHint(topic.grade),
      isOfflineFallback: true
    };
  }
}
