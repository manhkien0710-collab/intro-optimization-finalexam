import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  RefreshCw,
  Eye,
  EyeOff,
  Activity,
  Printer,
  Clock,
} from 'lucide-react';
import { generateMockExam } from '../math/examGenerator';
import { RichMathText } from '../components/MathTex';

export const ExamGeneratorPage: React.FC = () => {
  const [seed, setSeed] = useState(2026);
  const [showSolutions, setShowSolutions] = useState(false);

  const exam = useMemo(() => generateMockExam(seed), [seed]);

  const randomizeSeed = () => {
    setSeed(Math.floor(1000 + Math.random() * 90000));
    setShowSolutions(false);
  };

  return (
    <div className="space-y-6">
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/exams"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-600 hover:text-[#B91C1C]"
        >
          <ArrowLeft className="h-4 w-4" /> Quay lại Kho Đề thi
        </Link>
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3 py-1.5 text-xs">
            <span className="text-stone-500">Mã đề:</span>
            <input
              type="number"
              value={seed}
              onChange={(e) => setSeed(Math.max(1, Number(e.target.value) || 1))}
              className="w-20 font-mono font-bold text-stone-900 focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={randomizeSeed}
            className="inline-flex items-center gap-1.5 rounded-xl bg-violet-700 hover:bg-violet-800 px-3.5 py-2 text-xs font-semibold text-white"
          >
            <RefreshCw className="h-3.5 w-3.5" /> Tạo đề mới ngẫu nhiên
          </button>
          <button
            type="button"
            onClick={() => setShowSolutions((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#B91C1C] hover:bg-[#991B1B] px-3.5 py-2 text-xs font-semibold text-white"
          >
            {showSolutions ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            {showSolutions ? 'Ẩn tất cả lời giải' : 'Hiện lời giải chi tiết'}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs font-semibold text-stone-700"
          >
            <Printer className="h-3.5 w-3.5" /> In đề
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500">
          <span className="font-semibold text-violet-700">
            Trình Sinh Đề Thi Thử Tự động · Bám sát ma trận đề HUST MI3052
          </span>
          <span className="inline-flex items-center gap-1 font-mono">
            <Clock className="h-3.5 w-3.5" /> {exam.durationMinutes} phút · {exam.totalPoints} điểm
          </span>
        </div>
        <h1 className="text-2xl font-bold text-stone-900">{exam.title}</h1>
        <p className="text-xs text-stone-600">
          Mọi bài toán QHTT, Newton, Gradient, KKT và Frank–Wolfe được giải tự động bằng bộ tính toán phân số chính xác để đảm bảo đáp án chuẩn xác 100%.
        </p>
      </div>

      <div className="space-y-5">
        {exam.questions.map((q) => (
          <div
            key={q.number}
            className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-6 shadow-sm space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-100 pb-3">
              <div className="flex items-center gap-2">
                <span className="rounded-lg bg-violet-700 px-2.5 py-1 text-xs font-bold text-white">
                  Câu {q.number} ({q.points.toFixed(1)}đ)
                </span>
                <span className="text-xs font-semibold text-stone-600">{q.topic}</span>
              </div>
              {q.labLink && (
                <Link
                  to={q.labLink}
                  className="no-print inline-flex items-center gap-1 rounded-lg bg-teal-50 border border-teal-200 px-2.5 py-1 text-[11px] font-semibold text-teal-800"
                >
                  <Activity className="h-3.5 w-3.5" /> Mở Lab
                </Link>
              )}
            </div>

            <RichMathText text={q.prompt} className="text-[15px] text-stone-900" />

            {showSolutions && (
              <div className="rounded-xl border border-teal-200 bg-teal-50/40 p-4 space-y-2.5 text-sm text-stone-800">
                <div className="text-xs font-bold uppercase tracking-wide text-teal-800">
                  Đáp án chi tiết Câu {q.number}
                </div>
                {q.solutionSteps.map((step, i) => (
                  <div key={i} className="border-l-2 border-teal-300 pl-3">
                    <RichMathText text={step} />
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
