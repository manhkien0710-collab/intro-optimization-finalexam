import { PAST_EXAMS, ExamPaper } from './pastExams';
import { PREDICTED_EXAMS } from './predictedExams';

export type { ExamPaper, ExamQuestion } from './pastExams';

export const ALL_EXAMS: ExamPaper[] = [...PAST_EXAMS, ...PREDICTED_EXAMS];
