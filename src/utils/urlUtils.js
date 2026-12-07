/**
 * Builds canonical lesson URLs for QR codes and sharing.
 * Uses window.location.origin dynamically so deployed production domains
 * are automatically reflected instead of hardcoded localhost URLs.
 */
export function buildLessonPath(subjectId, grade, topicId) {
  if (!subjectId || !grade || !topicId) return "/";
  return `/lesson/${encodeURIComponent(subjectId)}/${encodeURIComponent(grade)}/${encodeURIComponent(topicId)}`;
}

export function buildLessonFullUrl(subjectId, grade, topicId) {
  const path = buildLessonPath(subjectId, grade, topicId);
  if (typeof window === "undefined") return path;
  return `${window.location.origin}${path}`;
}
