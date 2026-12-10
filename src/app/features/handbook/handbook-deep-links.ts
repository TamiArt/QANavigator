import { HANDBOOK_LEARNING_MODULES } from "./handbook-learning";

export interface LearningDeepLink {
  moduleIndex: number;
  lessonIndex: number;
}

export function parseLearningDeepLink(hash: string): LearningDeepLink | null {
  const match = hash.match(/^#learning\/([^/]+)\/([^/]+)$/);
  if (!match) return null;

  const moduleId = decodeURIComponent(match[1]);
  const lessonId = decodeURIComponent(match[2]);
  const moduleIndex = HANDBOOK_LEARNING_MODULES.findIndex((item) => item.id === moduleId);
  if (moduleIndex < 0) return null;

  const lessonIndex = HANDBOOK_LEARNING_MODULES[moduleIndex].lessons.findIndex(
    (lesson) => lesson.id === lessonId,
  );
  return lessonIndex < 0 ? null : { moduleIndex, lessonIndex };
}

export function getLearningDeepLink(moduleId: string, lessonId: string): string {
  return `#learning/${encodeURIComponent(moduleId)}/${encodeURIComponent(lessonId)}`;
}

export function parseHandbookArticleDeepLink(hash: string): string | null {
  const match = hash.match(/^#handbook-article\/([^/]+)$/);
  return match ? decodeURIComponent(match[1]) : null;
}

export function getHandbookArticleDeepLink(topicId: string): string {
  return `#handbook-article/${encodeURIComponent(topicId)}`;
}

export function isHandbookDeepLink(hash: string): boolean {
  return Boolean(parseLearningDeepLink(hash) || parseHandbookArticleDeepLink(hash));
}
