import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Clock,
  Play,
  Pause,
  RotateCcw,
  Eye,
  EyeOff,
  Activity,
  Printer,
  CheckCircle2,
} from 'lucide-react';
import { ALL_EXAMS } from '../data/exams';
import { RichMathText } from '../components/MathTex';
import { StudyProgressState } from '../hooks/useStudyProgress';

interface ExamDetailPageProps {
  progress: StudyProgressState;
  onSaveScore: (examId: string, score: number, maxScore: number) => void;
}

export const ExamDetailPage: React.FC<ExamDetailPageProps> = ({
  progress,
  onSaveScore,
}) => {
  const { examId } = useParams<{ examId: string }>();
  const exam = ALL_EXAMS.find((e) => e.id === examId);

  const [timedMode, setTimedMode] = useState(false);
  const [timerRunning, setTimerRunning] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(
    (exam?.durationMinutes ?? 90) * 60,
  );
  const [submitted, setSubmitted] = useState(false);
  const [revealedMap, setRevealedMap] = useState<Record<number, boolean>>({});
  const [hintMap, setHintMap] = useState<Record<number, boolean>>({});
  const [scores, setScores] = useState<Record<number, number>>({});
  const [showPhoto, setShowPhoto] = useState(false);

  useEffect(() => {
    setSecondsLeft((exam?.durationMinutes ?? 90) * 60);
    setTimerRunning(false);
    setSubmitted(false);
    setRevealedMap({});
    setHintMap({});
    setScores({});
    setShowPhoto(false);
  }, [exam?.id, exam?.durationMinutes]);

  useEffect(() => {
    if (!timerRunning || !timedMode) return;
    const id = window.setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          setTimerRunning(false);
          setSubmitted(true);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, timedMode]);

  if (!exam) {
    return (
      <div className="rounded-2xl border border-stone-200 bg-white p-8 text-center">
        <p className="text-stone-700 font-semibold">Không tìm thấy đề thi này.</p>
        <Link
          to="/exams"
          className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#B91C1C]"
        >
          <ArrowLeft className="h-4 w-4" /> Quay lại Kho đề thi
        </Link>
      </div>
    );
  }

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');
  const totalSelfScore = exam.questions.reduce(
    (acc, q) => acc + (scores[q.number] ?? 0),
    0,
  );
  const existingRecord = progress.examRecords[exam.id];

  return (
    <div className="space-y-6">
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/exams"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 hover:text-[#B91C1C]"
        >
          <ArrowLeft className="h-4 w-4" /> Kho Đề thi
        </Link>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setTimedMode((v) => !v);
              setTimerRunning(false);
              setSubmitted(false);
              setSecondsLeft(exam.durationMinutes * 60);
            }}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
              timedMode
                ? 'bg-[#B91C1C] text-white'
                : 'bg-white border border-stone-300 text-stone-800 hover:bg-stone-100'
            }`}
          >
            <Clock className="h-3.5 w-3.5" />
            {timedMode ? 'Đang bật: Thi thử bấm giờ' : `Bật Thi thử ${exam.durationMinutes} phút`}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-100"
          >
            <Printer className="h-3.5 w-3.5" /> In đề / PDF
          </button>
        </div>
      </div>

      {/* Exam Header */}
      <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500">
          <span className="font-semibold text-[#B91C1C]">
            Đại học Bách khoa Hà Nội · Khoa Toán – Tin · {exam.courseCode}
          </span>
          <span className="font-mono">
            Ngày thi / Nguồn: {exam.dateLabel} · {exam.durationMinutes} phút · {exam.totalPoints} điểm
          </span>
        </div>
        <h1 className="text-2xl font-bold text-stone-900">{exam.title}</h1>
        {exam.notes && (
          <div className="rounded-xl bg-amber-50 border border-amber-200 px-3.5 py-2.5 text-xs text-amber-950">
            {exam.notes}
          </div>
        )}
        {exam.sourceImageUrl && (
          <div className="no-print">
            <button
              type="button"
              onClick={() => setShowPhoto((v) => !v)}
              className="text-xs font-semibold text-teal-700 hover:underline"
            >
              {showPhoto ? 'Ẩn ảnh chụp đề gốc' : 'Xem ảnh chụp đề thi gốc (từ Microsoft Teams)'}
            </button>
            {showPhoto && (
              <img
                src={exam.sourceImageUrl}
                alt={exam.title}
                className="mt-3 max-h-[520px] rounded-xl border border-stone-200 object-contain"
              />
            )}
          </div>
        )}
      </div>

      {/* Timed Mode Bar */}
      {timedMode && (
        <div className="no-print sticky top-2 z-20 rounded-2xl border border-red-200 bg-white/95 backdrop-blur p-4 shadow-md flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-red-50 px-3.5 py-2 font-mono text-2xl font-bold text-[#B91C1C]">
              {mm}:{ss}
            </div>
            <div className="text-xs text-stone-600">
              {submitted
                ? 'Đã nộp bài! Hãy xem lời giải từng câu và tự chấm điểm bên dưới.'
                : 'Lời giải tạm ẩn để mô phỏng phòng thi thật (không sử dụng tài liệu).'}
            </div>
          </div>
          <div className="flex items-center gap-2">
            {!submitted && (
              <>
                <button
                  type="button"
                  onClick={() => setTimerRunning((r) => !r)}
                  className="inline-flex items-center gap-1 rounded-lg bg-stone-900 px-3 py-1.5 text-xs font-semibold text-white"
                >
                  {timerRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  {timerRunning ? 'Tạm dừng' : 'Bắt đầu bấm giờ'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTimerRunning(false);
                    setSecondsLeft(exam.durationMinutes * 60);
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-stone-700"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTimerRunning(false);
                    setSubmitted(true);
                  }}
                  className="rounded-lg bg-[#B91C1C] px-3.5 py-1.5 text-xs font-semibold text-white"
                >
                  Nộp bài & Mở đáp án
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Questions */}
      <div className="space-y-5">
        {exam.questions.map((q) => {
          const canShowSolutions = !timedMode || submitted;
          const isRevealed = Boolean(revealedMap[q.number]);
          const isHintOpen = Boolean(hintMap[q.number]);

          return (
            <div
              key={q.number}
              className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-6 shadow-sm space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-lg bg-[#B91C1C] px-2.5 py-1 text-xs font-bold text-white">
                    Câu {q.number} ({q.points.toFixed(1)}đ)
                  </span>
                  <span className="text-xs font-semibold text-stone-600">
                    {q.topic}
                  </span>
                </div>
                {q.labLink && (
                  <Link
                    to={q.labLink}
                    className="no-print inline-flex items-center gap-1 rounded-lg bg-teal-50 border border-teal-200 px-2.5 py-1 text-[11px] font-semibold text-teal-800 hover:bg-teal-100"
                  >
                    <Activity className="h-3.5 w-3.5" /> Mở Visual Lab tương ứng
                  </Link>
                )}
              </div>

              <RichMathText text={q.prompt} className="text-[15px] text-stone-900" />

              {canShowSolutions && (
                <div className="no-print flex flex-wrap items-center gap-2 pt-1">
                  {q.hint && (
                    <button
                      type="button"
                      onClick={() =>
                        setHintMap((m) => ({ ...m, [q.number]: !m[q.number] }))
                      }
                      className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-900 hover:bg-amber-100"
                    >
                      {isHintOpen ? 'Ẩn gợi ý' : 'Xem gợi ý hướng làm'}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      setRevealedMap((m) => ({ ...m, [q.number]: !m[q.number] }))
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 px-3.5 py-1.5 text-xs font-semibold text-stone-800"
                  >
                    {isRevealed ? (
                      <>
                        <EyeOff className="h-3.5 w-3.5" /> Ẩn lời giải
                      </>
                    ) : (
                      <>
                        <Eye className="h-3.5 w-3.5" /> Xem lời giải chi tiết
                      </>
                    )}
                  </button>
                </div>
              )}

              {canShowSolutions && isHintOpen && q.hint && (
                <div className="rounded-xl bg-amber-50/70 border border-amber-200 p-3.5 text-xs text-amber-950">
                  <strong>Gợi ý:</strong> {q.hint}
                </div>
              )}

              {canShowSolutions && isRevealed && (
                <div className="rounded-xl border border-teal-200 bg-teal-50/40 p-4 space-y-2.5 text-sm text-stone-800">
                  <div className="text-xs font-bold uppercase tracking-wide text-teal-800">
                    Lời giải chi tiết Câu {q.number}
                  </div>
                  {q.solutionSteps.map((step, idx) => (
                    <div key={idx} className="border-l-2 border-teal-300 pl-3">
                      <RichMathText text={step} />
                    </div>
                  ))}
                </div>
              )}

              {timedMode && submitted && (
                <div className="no-print flex items-center gap-3 pt-2 border-t border-stone-100 text-xs">
                  <span className="font-semibold text-stone-700">
                    Tự chấm điểm Câu {q.number} (tối đa {q.points}đ):
                  </span>
                  <input
                    type="number"
                    min={0}
                    max={q.points}
                    step={0.25}
                    value={scores[q.number] ?? ''}
                    onChange={(e) =>
                      setScores((prev) => ({
                        ...prev,
                        [q.number]: Math.min(
                          q.points,
                          Math.max(0, Number(e.target.value) || 0),
                        ),
                      }))
                    }
                    className="w-20 rounded-lg border border-stone-300 px-2 py-1 font-mono font-bold text-stone-900"
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Self-grading save bar */}
      <div className="no-print rounded-2xl border border-stone-200 bg-white p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="text-sm">
          {existingRecord ? (
            <span className="inline-flex items-center gap-1.5 font-semibold text-teal-700">
              <CheckCircle2 className="h-4 w-4" />
              Kết quả đã lưu gần nhất: {existingRecord.selfScore.toFixed(2)} / {existingRecord.maxScore} điểm
            </span>
          ) : (
            <span className="text-stone-600">
              Hoàn thành xong hãy lưu kết quả để theo dõi tiến độ ôn thi trên Bảng điều khiển.
            </span>
          )}
        </div>

        <div className="flex items-center gap-3">
          {timedMode && submitted && (
            <span className="font-mono text-sm font-bold text-[#B91C1C]">
              Tổng điểm: {totalSelfScore.toFixed(2)} / {exam.totalPoints}
            </span>
          )}
          <button
            type="button"
            onClick={() =>
              onSaveScore(
                exam.id,
                timedMode && submitted ? totalSelfScore : exam.totalPoints,
                exam.totalPoints,
              )
            }
            className="rounded-xl bg-teal-700 hover:bg-teal-800 px-4 py-2 text-xs font-semibold text-white"
          >
            {timedMode && submitted ? 'Lưu điểm tự chấm' : 'Đánh dấu đã ôn xong đề này'}
          </button>
        </div>
      </div>
    </div>
  );
};
