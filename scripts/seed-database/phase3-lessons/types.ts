export interface LessonSectionSeed {
  sectionKey: string;
  heading: string;
  contentMd: string;
}

export interface LessonMcqSeed {
  stem: string;
  difficulty: "FOUNDATION" | "INTERMEDIATE" | "EXAM_HARD";
  explanation: string;
  options: {
    label: "A" | "B" | "C" | "D";
    text: string;
    isCorrect: boolean;
    explanation: string;
  }[];
}

export interface LessonSaqSeed {
  stem: string;
  modelAnswerOutline: string;
  marks: number;
}

export interface LessonFlashcardSeed {
  front: string;
  back: string;
  hint?: string;
}

export interface Phase3LessonSeed {
  subject: "PATHOLOGY" | "PHARMACOLOGY" | "MICROBIOLOGY";
  topicSlug: string;
  summary: string;
  estimatedMinutes: number;
  sections: LessonSectionSeed[];
  mcqs: LessonMcqSeed[];
  saq: LessonSaqSeed;
  flashcards: LessonFlashcardSeed[];
}
