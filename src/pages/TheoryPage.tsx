import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { CheckCircle2, Circle, Activity, ArrowRight } from 'lucide-react';
import { THEORY_CHAPTERS } from '../data/theory';
import { RichMathText } from '../components/MathTex';
import { TheoremCard } from '../components/TheoremCard';
import { LabHost } from '../components/labs/LabHost';
import { StudyProgressState } from '../hooks/useStudyProgress';

interface TheoryPageProps {
  progress: StudyProgressState;
  onToggleSection: (sectionId: string) => void;
}

export const TheoryPage: React.FC<TheoryPageProps> = ({
  progress,
  onToggleSection,
}) => {
  const { chapterId } = useParams<{ chapterId?: string }>();
  const navigate = useNavigate();

  const activeChapter =
    THEORY_CHAPTERS.find((c) => c.id === chapterId) ?? THEORY_CHAPTERS[0];

  const doneInChapter = activeChapter.sections.filter((s) =>
    progress.completedSections.includes(s.id),
  ).length;

  return (
    <div className="space-y-6">
      {/* Chapter Selector */}
      <div className="flex flex-wrap gap-2">
        {THEORY_CHAPTERS.map((ch) => {
          const isActive = ch.id === activeChapter.id;
          const chDone = ch.sections.filter((s) =>
            progress.completedSections.includes(s.id),
          ).length;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => navigate(`/theory/${ch.id}`)}
              className={`rounded-xl border px-3.5 py-2 text-left transition-colors ${
                isActive
                  ? 'border-[#B91C1C] bg-[#B91C1C] text-white shadow-sm'
                  : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-100'
              }`}
            >
              <div className="text-[11px] font-semibold opacity-85">
                Chương {ch.number} · {chDone}/{ch.sections.length}
              </div>
              <div className="text-xs font-bold line-clamp-1 max-w-[200px]">
                {ch.title}
              </div>
            </button>
          );
        })}
      </div>

      {/* Chapter Header */}
      <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-md bg-red-50 px-2.5 py-1 text-xs font-semibold text-[#B91C1C]">
            {activeChapter.subtitle}
          </span>
          <span className="rounded-md bg-amber-50 border border-amber-200 px-2.5 py-1 text-xs font-semibold text-amber-900">
            {activeChapter.examWeight}
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-stone-900">
          Chương {activeChapter.number}: {activeChapter.title}
        </h1>
        <RichMathText text={activeChapter.overview} className="text-sm text-stone-600" />
        <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-stone-200">
          <div className="text-xs font-semibold text-stone-600">
            Đã nắm vững:{' '}
            <span className="font-mono text-teal-700">
              {doneInChapter}/{activeChapter.sections.length} mục
            </span>
          </div>
          <Link
            to={`/labs/${activeChapter.labId}`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-teal-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-teal-800"
          >
            <Activity className="h-3.5 w-3.5" />
            Mở toàn màn hình: {activeChapter.labTitle}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Sections */}
      <div className="space-y-8">
        {activeChapter.sections.map((section) => {
          const isDone = progress.completedSections.includes(section.id);
          return (
            <section key={section.id} className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-200 pb-3">
                <div>
                  <h2 className="text-xl font-bold text-stone-900">
                    {section.title}
                  </h2>
                  <p className="text-xs text-stone-500 mt-0.5">{section.summary}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleSection(section.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold shrink-0 transition-colors ${
                    isDone
                      ? 'border-teal-600 bg-teal-50 text-teal-800'
                      : 'border-stone-300 bg-white text-stone-700 hover:bg-stone-100'
                  }`}
                >
                  {isDone ? (
                    <CheckCircle2 className="h-4 w-4 text-teal-700" />
                  ) : (
                    <Circle className="h-4 w-4 text-stone-400" />
                  )}
                  {isDone ? 'Đã nắm vững' : 'Đánh dấu đã hiểu'}
                </button>
              </div>

              <div className="space-y-4">
                {section.blocks.map((block, bIdx) => (
                  <TheoremCard key={bIdx} block={block} />
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {/* Embedded Interactive Visual Lab for this Chapter */}
      <section className="pt-4 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-stone-900">
              Trực quan hóa Kiến thức Chương {activeChapter.number}
            </h2>
            <p className="text-xs text-stone-500">
              Tương tác trực tiếp ngay bên dưới để hiểu bản chất hình học & thuật toán
            </p>
          </div>
        </div>
        <LabHost labId={activeChapter.labId} />
      </section>
    </div>
  );
};
