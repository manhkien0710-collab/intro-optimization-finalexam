import { useState, useEffect, useCallback } from 'react';

export interface ExamAttemptRecord {
  examId: string;
  completedAt: string;
  selfScore: number;
  maxScore: number;
}

export interface StudyProgressState {
  examDate: string; // YYYY-MM-DD
  completedRoadmapIds: string[];
  completedSections: string[];
  examRecords: Record<string, ExamAttemptRecord>;
  quizCorrectIds: string[];
  masteredFlashcardIds: string[];
}

const STORAGE_KEY = 'mi3052_study_progress_v1';

const DEFAULT_STATE: StudyProgressState = {
  examDate: '2027-02-04',
  completedRoadmapIds: [],
  completedSections: [],
  examRecords: {},
  quizCorrectIds: [],
  masteredFlashcardIds: [],
};

function loadProgress(): StudyProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<StudyProgressState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useStudyProgress() {
  const [progress, setProgress] = useState<StudyProgressState>(loadProgress);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage quota errors
    }
  }, [progress]);

  const setExamDate = useCallback((examDate: string) => {
    setProgress((p) => ({ ...p, examDate }));
  }, []);

  const toggleRoadmapTask = useCallback((taskId: string) => {
    setProgress((p) => {
      const exists = p.completedRoadmapIds.includes(taskId);
      return {
        ...p,
        completedRoadmapIds: exists
          ? p.completedRoadmapIds.filter((id) => id !== taskId)
          : [...p.completedRoadmapIds, taskId],
      };
    });
  }, []);

  const toggleSection = useCallback((sectionId: string) => {
    setProgress((p) => {
      const exists = p.completedSections.includes(sectionId);
      return {
        ...p,
        completedSections: exists
          ? p.completedSections.filter((id) => id !== sectionId)
          : [...p.completedSections, sectionId],
      };
    });
  }, []);

  const saveExamScore = useCallback(
    (examId: string, selfScore: number, maxScore = 10) => {
      setProgress((p) => ({
        ...p,
        examRecords: {
          ...p.examRecords,
          [examId]: {
            examId,
            completedAt: new Date().toISOString(),
            selfScore,
            maxScore,
          },
        },
      }));
    },
    [],
  );

  const markQuizCorrect = useCallback((quizId: string) => {
    setProgress((p) =>
      p.quizCorrectIds.includes(quizId)
        ? p
        : { ...p, quizCorrectIds: [...p.quizCorrectIds, quizId] },
    );
  }, []);

  const toggleFlashcardMastered = useCallback((cardId: string) => {
    setProgress((p) => {
      const exists = p.masteredFlashcardIds.includes(cardId);
      return {
        ...p,
        masteredFlashcardIds: exists
          ? p.masteredFlashcardIds.filter((id) => id !== cardId)
          : [...p.masteredFlashcardIds, cardId],
      };
    });
  }, []);

  const daysRemaining = (() => {
    const target = new Date(progress.examDate + 'T08:00:00');
    const now = new Date();
    const diffMs = target.getTime() - now.getTime();
    return Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
  })();

  return {
    progress,
    daysRemaining,
    setExamDate,
    toggleRoadmapTask,
    toggleSection,
    saveExamScore,
    markQuizCorrect,
    toggleFlashcardMastered,
  };
}
