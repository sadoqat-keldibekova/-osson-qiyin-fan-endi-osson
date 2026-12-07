import subjectsData from "../data/subjects.json";
import biologyData from "../data/biology.json";
import chemistryData from "../data/chemistry.json";

const TOPICS_BY_SUBJECT = {
  biologiya: biologyData,
  kimyo: chemistryData
};

export function getSubjects() {
  return subjectsData;
}

export function getSubjectById(subjectId) {
  return subjectsData.find((s) => s.id === subjectId) || null;
}

export function getGradesBySubject(subjectId) {
  const subject = getSubjectById(subjectId);
  if (!subject) return [];
  const topics = TOPICS_BY_SUBJECT[subjectId] || [];
  const available = new Set(topics.map((t) => t.grade));
  return subject.grades.filter((g) => available.has(g));
}

export function getTopicsBySubjectAndGrade(subjectId, grade) {
  if (!subjectId || !grade) return [];
  const topics = TOPICS_BY_SUBJECT[subjectId] || [];
  return topics.filter((t) => Number(t.grade) === Number(grade));
}

export function getTopicById(topicId) {
  if (!topicId) return null;
  const all = [...biologyData, ...chemistryData];
  return all.find((t) => t.id === topicId) || null;
}

export function getTopicByRoute(subjectId, grade, topicId) {
  if (!subjectId || !grade || !topicId) return null;
  const topics = getTopicsBySubjectAndGrade(subjectId, grade);
  return topics.find((t) => t.id === topicId) || null;
}

export function getTopicPosition(subjectId, grade, topicId) {
  const list = getTopicsBySubjectAndGrade(subjectId, grade);
  const index = list.findIndex((t) => t.id === topicId);
  return {
    index: index >= 0 ? index + 1 : 0,
    total: list.length
  };
}

export function getPlatformStats() {
  return {
    subjects: subjectsData.length,
    grades: 7,
    totalTopics: biologyData.length + chemistryData.length,
    biologyCount: biologyData.length,
    chemistryCount: chemistryData.length
  };
}
