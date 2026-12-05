import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FileText,
  Sparkles,
  Clock,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { ALL_EXAMS, ExamPaper } from '../data/exams';
import { StudyProgressState } from '../hooks/useStudyProgress';

type ExamFilter = 'all' | ExamPaper['kind'];

export const ExamsPage: React.FC<{ progress: StudyProgressState }> = ({
  progress,
}) => {
  const [filter, setFilter] = useState<ExamFilter>('all');

  const filtered =
    filter === 'all'
      ? ALL_EXAMS
      : ALL_EXAMS.filter((e) => e.kind === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-stone-900">
            Kho Đề thi HUST & Thi thử 90 phút
          </h1>
          <p className="text-sm text-stone-600 mt-1">
            7 Đề thi cuối kỳ thật (2019–2026), 1 Đề giữa kỳ IT1-K70 mới nhất, 3 Đề dự đoán 2026.1 cùng Trình Sinh Đề tự động
          </p>
        </div>

        <Link
          to="/exams/generator"
          className="inline-flex items-center gap-2 rounded-xl bg-violet-700 hover:bg-violet-800 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shrink-0 transition-colors"
        >
          <Sparkles className="h-4 w-4" />
          Sinh đề thi mới (Không giới hạn)
        </Link>
      </div>

      {/* Filter pills */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'all', label: `Tất cả (${ALL_EXAMS.length})` },
          { id: 'final-past', label: 'Đề Cuối kỳ HUST thật (7)' },
          { id: 'predicted', label: 'Đề Dự đoán 2026.1 (3)' },
          { id: 'midterm-past', label: 'Đề Giữa kỳ IT1-K70 (1)' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setFilter(tab.id as ExamFilter)}
            className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
              filter === tab.id
                ? 'bg-[#B91C1C] text-white'
                : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Exam Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((exam) => {
          const rec = progress.examRecords[exam.id];
          const badge =
            exam.kind === 'final-past'
              ? 'bg-red-50 text-[#B91C1C] border-red-200'
              : exam.kind === 'predicted'
                ? 'bg-violet-50 text-violet-800 border-violet-200'
                : 'bg-amber-50 text-amber-800 border-amber-200';
          const badgeText =
            exam.kind === 'final-past'
              ? 'Đề thi thật HUST'
              : exam.kind === 'predicted'
                ? 'Đề dự đoán 2026.1'
                : 'Đề GK 2026.1 (IT1-K70)';

          return (
            <div
              key={exam.id}
              className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm flex flex-col justify-between gap-4 hover:border-stone-300 transition-colors"
            >
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className={`rounded-md border px-2.5 py-0.5 text-[11px] font-bold ${badge}`}
                  >
                    {badgeText}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-stone-500 font-mono">
                    <Clock className="h-3.5 w-3.5" /> {exam.durationMinutes} phút · {exam.questions.length} câu
                  </span>
                </div>
                <h3 className="text-base font-bold text-stone-900">{exam.title}</h3>
                <div className="flex flex-wrap gap-1.5">
                  {exam.questions.map((q) => (
                    <span
                      key={q.number}
                      className="rounded bg-stone-100 px-2 py-0.5 text-[11px] text-stone-700"
                    >
                      C{q.number}: {q.topic.split(':')[0]}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-stone-100">
                {rec ? (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700">
                    <CheckCircle2 className="h-4 w-4" />
                    Đã tự chấm: {rec.selfScore.toFixed(1)}/{rec.maxScore}
                  </span>
                ) : (
                  <span className="text-xs text-stone-400">Chưa làm bài</span>
                )}
                <Link
                  to={`/exams/${exam.id}`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#B91C1C] hover:bg-[#991B1B] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors"
                >
                  <FileText className="h-3.5 w-3.5" /> Mở đề & Giải
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
