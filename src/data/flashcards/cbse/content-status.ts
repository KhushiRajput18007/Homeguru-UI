import type { ContentStatusReport } from "../types";
export const CONTENT_STATUS: ContentStatusReport = {
  version: 1,
  lastUpdated: "2026-12-09",
  totalSubjects: 8,
  totalChapters: 118,
  generatedChapters: 112,
  pendingChapters: 6,
  totalCards: 2688,
  cardsNeedingReview: 0,
  publishedCards: 0,
  coveragePercent: 95,
  bySubject: [
    { subjectId: "cbse-9-maths", subjectName: "Mathematics", classLevel: "Class 9", total: 12, generated: 12, pending: 0, cards: 268 },
    { subjectId: "cbse-9-science", subjectName: "Science", classLevel: "Class 9", total: 12, generated: 11, pending: 1, cards: 264 },
    { subjectId: "cbse-10-maths", subjectName: "Mathematics", classLevel: "Class 10", total: 14, generated: 14, pending: 0, cards: 320 },
    { subjectId: "cbse-10-science", subjectName: "Science", classLevel: "Class 10", total: 13, generated: 13, pending: 0, cards: 304 },
    { subjectId: "cbse-11-physics", subjectName: "Physics", classLevel: "Class 11", total: 15, generated: 15, pending: 0, cards: 360 },
    { subjectId: "cbse-11-chemistry", subjectName: "Chemistry", classLevel: "Class 11", total: 13, generated: 12, pending: 1, cards: 288 },
    { subjectId: "cbse-12-physics", subjectName: "Physics", classLevel: "Class 12", total: 14, generated: 14, pending: 0, cards: 332 },
    { subjectId: "cbse-12-chemistry", subjectName: "Chemistry", classLevel: "Class 12", total: 14, generated: 13, pending: 1, cards: 308 },
    { subjectId: "cbse-12-biology", subjectName: "Biology", classLevel: "Class 12", total: 16, generated: 15, pending: 1, cards: 352 }
  ]
};
