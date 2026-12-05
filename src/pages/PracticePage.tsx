import React, { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  RotateCw,
  Printer,
  BookOpen,
} from 'lucide-react';
import { QUIZ_QUESTIONS, FLASHCARDS } from '../data/practice';
import { RichMathText } from '../components/MathTex';
import { StudyProgressState } from '../hooks/useStudyProgress';

interface PracticePageProps {
  progress: StudyProgressState;
  onMarkQuizCorrect: (id: string) => void;
  onToggleFlashcard: (id: string) => void;
}

export const PracticePage: React.FC<PracticePageProps> = ({
  progress,
  onMarkQuizCorrect,
  onToggleFlashcard,
}) => {
  const [tab, setTab] = useState<'quiz' | 'flashcards' | 'cheatsheet'>('quiz');
  const [chapterFilter, setChapterFilter] = useState<number>(0);
  const [selectedAns, setSelectedAns] = useState<Record<string, number>>({});

  // Flashcard state
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const filteredQuiz =
    chapterFilter === 0
      ? QUIZ_QUESTIONS
      : QUIZ_QUESTIONS.filter((q) => q.chapter === chapterFilter);

  const curCard = FLASHCARDS[cardIdx % FLASHCARDS.length];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-stone-900">
            Ôn nhanh, Trắc nghiệm Bẫy thi & Sổ tay Công thức
          </h1>
          <p className="text-sm text-stone-600 mt-1">
            Kiểm tra nhanh kiến thức lý thuyết, flashcard định lý và tờ tóm tắt 1 trang trước giờ vào phòng thi
          </p>
        </div>

        <div className="flex gap-1.5 no-print">
          {[
            { id: 'quiz', label: `Trắc nghiệm (${QUIZ_QUESTIONS.length})` },
            { id: 'flashcards', label: `Flashcards (${FLASHCARDS.length})` },
            { id: 'cheatsheet', label: 'Sổ tay Công thức' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id as typeof tab)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                tab === t.id
                  ? 'bg-[#B91C1C] text-white'
                  : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-100'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {tab === 'quiz' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {[0, 1, 2, 3, 4, 5].map((ch) => (
                <button
                  key={ch}
                  type="button"
                  onClick={() => setChapterFilter(ch)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                    chapterFilter === ch
                      ? 'bg-stone-900 text-white'
                      : 'bg-white border border-stone-200 text-stone-700'
                  }`}
                >
                  {ch === 0 ? 'Tất cả chương' : `Chương ${ch}`}
                </button>
              ))}
            </div>
            <span className="text-xs font-semibold text-teal-700">
              Đã trả lời đúng: {progress.quizCorrectIds.length} / {QUIZ_QUESTIONS.length}
            </span>
          </div>

          <div className="space-y-4">
            {filteredQuiz.map((q, idx) => {
              const chosen = selectedAns[q.id];
              const answered = chosen !== undefined;
              const isCorrect = chosen === q.correctIndex;
              return (
                <div
                  key={q.id}
                  className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm space-y-3"
                >
                  <div className="flex items-center gap-2 text-xs">
                    <span className="rounded bg-stone-100 px-2 py-0.5 font-bold text-stone-700">
                      Câu {idx + 1} · Chương {q.chapter}
                    </span>
                  </div>
                  <RichMathText text={q.question} className="text-sm font-medium text-stone-900" />
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {q.options.map((opt, oIdx) => {
                      const isThisChosen = chosen === oIdx;
                      const isThisRight = oIdx === q.correctIndex;
                      let cls =
                        'border-stone-200 bg-stone-50 hover:bg-stone-100 text-stone-800';
                      if (answered) {
                        if (isThisRight) {
                          cls = 'border-teal-500 bg-teal-50 text-teal-950 font-semibold';
                        } else if (isThisChosen) {
                          cls = 'border-rose-400 bg-rose-50 text-rose-900';
                        }
                      }
                      return (
                        <button
                          key={oIdx}
                          type="button"
                          onClick={() => {
                            setSelectedAns((prev) => ({ ...prev, [q.id]: oIdx }));
                            if (oIdx === q.correctIndex) {
                              onMarkQuizCorrect(q.id);
                            }
                          }}
                          className={`rounded-xl border px-3.5 py-2.5 text-left text-xs transition-colors flex items-start gap-2 ${cls}`}
                        >
                          <span className="font-mono font-bold shrink-0">
                            {String.fromCharCode(65 + oIdx)}.
                          </span>
                          <RichMathText text={opt} />
                        </button>
                      );
                    })}
                  </div>
                  {answered && (
                    <div
                      className={`rounded-xl border p-3 text-xs flex items-start gap-2 ${
                        isCorrect
                          ? 'border-teal-200 bg-teal-50/70 text-teal-950'
                          : 'border-rose-200 bg-rose-50/70 text-rose-950'
                      }`}
                    >
                      {isCorrect ? (
                        <CheckCircle2 className="h-4 w-4 text-teal-700 shrink-0 mt-0.5" />
                      ) : (
                        <XCircle className="h-4 w-4 text-rose-700 shrink-0 mt-0.5" />
                      )}
                      <RichMathText text={q.explanation} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {tab === 'flashcards' && (
        <div className="max-w-2xl mx-auto space-y-4">
          <div className="flex items-center justify-between text-xs text-stone-600">
            <span>
              Thẻ {cardIdx + 1} / {FLASHCARDS.length} · Chương {curCard.chapter}
            </span>
            <span className="font-semibold text-teal-700">
              Đã thuộc: {progress.masteredFlashcardIds.length} / {FLASHCARDS.length}
            </span>
          </div>

          <div
            onClick={() => setFlipped((f) => !f)}
            className="min-h-[240px] cursor-pointer rounded-2xl border-2 border-stone-200 bg-white p-6 sm:p-8 shadow-sm flex flex-col items-center justify-center text-center transition-all hover:border-[#B91C1C]"
          >
            <div className="text-[11px] font-bold uppercase tracking-wider text-stone-400 mb-3">
              {flipped ? 'Mặt sau · Công thức / Phát biểu chuẩn' : 'Mặt trước · Nhấn để lật thẻ'}
            </div>
            <RichMathText
              text={flipped ? curCard.back : curCard.front}
              className="text-base sm:text-lg font-medium text-stone-900"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                setFlipped(false);
                setCardIdx((i) => (i - 1 + FLASHCARDS.length) % FLASHCARDS.length);
              }}
              className="rounded-xl border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-stone-700"
            >
              Thẻ trước
            </button>
            <button
              type="button"
              onClick={() => onToggleFlashcard(curCard.id)}
              className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold ${
                progress.masteredFlashcardIds.includes(curCard.id)
                  ? 'bg-teal-700 text-white'
                  : 'border border-teal-600 text-teal-800 bg-teal-50'
              }`}
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              {progress.masteredFlashcardIds.includes(curCard.id)
                ? 'Đã thuộc thẻ này'
                : 'Đánh dấu đã thuộc'}
            </button>
            <button
              type="button"
              onClick={() => setFlipped((f) => !f)}
              className="inline-flex items-center gap-1 rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs font-semibold text-stone-700"
            >
              <RotateCw className="h-3.5 w-3.5" /> Lật
            </button>
            <button
              type="button"
              onClick={() => {
                setFlipped(false);
                setCardIdx((i) => (i + 1) % FLASHCARDS.length);
              }}
              className="rounded-xl bg-[#B91C1C] px-4 py-2 text-xs font-semibold text-white"
            >
              Thẻ tiếp theo
            </button>
          </div>
        </div>
      )}

      {tab === 'cheatsheet' && (
        <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm space-y-5">
          <div className="flex items-center justify-between border-b border-stone-200 pb-3">
            <div className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-[#B91C1C]" />
              <h2 className="text-xl font-bold text-stone-900">
                Sổ tay Công thức Cuối kỳ MI3052 (Chuẩn HUST)
              </h2>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="no-print inline-flex items-center gap-1.5 rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-semibold text-stone-700"
            >
              <Printer className="h-3.5 w-3.5" /> In Sổ tay
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="rounded-xl border border-stone-200 bg-stone-50 p-4 space-y-2">
              <h3 className="font-bold text-sm text-[#B91C1C]">1. Quy hoạch Tuyến tính & Đơn hình HUST</h3>
              <RichMathText
                text={String.raw`- Chuẩn hóa về $\min \langle c, x \rangle$ v.đ.k. $Ax = b\;(b \ge 0), x \ge 0$.
- Ước lượng: $\Delta_k = \sum_{i=1}^m c_{B_i} z_{ik} - c_k$.
- **Tối ưu:** $\Delta_k \le 0\;\forall k$. **Không bị chặn:** $\exists k: \Delta_k > 0,\; z_{ik} \le 0\;\forall i$.
- Cột vào: $\Delta_s = \max\{\Delta_k > 0\}$. Dòng ra: $\theta_r = \min\{x_{B_i}/z_{is} \mid z_{is} > 0\}$.
- **Pha I:** $\min w = \sum x_{gi}$; nếu $w^* > 0 \implies$ vô nghiệm. Biến giả rời cơ sở $\implies$ bỏ cột đó.`}
              />
            </div>

            <div className="rounded-xl border border-stone-200 bg-stone-50 p-4 space-y-2">
              <h3 className="font-bold text-sm text-violet-800">2. Bảng Đối ngẫu & Độ lệch bù</h3>
              <RichMathText
                text={String.raw`- $(P): \min \langle c,x\rangle \leftrightarrow (D): \max \langle b,y\rangle$:
  - Ràng buộc $= b_i \leftrightarrow y_i$ tự do; $\le b_i \leftrightarrow y_i \le 0$; $\ge b_i \leftrightarrow y_i \ge 0$.
  - Biến $x_j \ge 0 \leftrightarrow \langle A_j, y\rangle \le c_j$; $x_j \le 0 \leftrightarrow \ge c_j$; tự do $\leftrightarrow = c_j$.
- **Độ lệch bù:** $y_i^*(b_i - \langle a^i, x^*\rangle) = 0$ và $x_j^*(c_j - \langle A_j, y^*\rangle) = 0$.`}
              />
            </div>

            <div className="rounded-xl border border-stone-200 bg-stone-50 p-4 space-y-2">
              <h3 className="font-bold text-sm text-blue-800">3. Tối ưu Không ràng buộc</h3>
              <RichMathText
                text={String.raw`- **Bậc 1:** $\nabla f(x^*) = 0$ (cần và đủ nếu $f$ lồi).
- **Bậc 2:** $\nabla f(x^*)=0,\; \nabla^2 f(x^*) \succ 0 \implies$ cực tiểu ĐP chặt.
- **Exact Gradient:** $t_k = \frac{\|\nabla f(x^k)\|^2}{(\nabla f(x^k))^T A \nabla f(x^k)}$ (toàn phương), $\langle \nabla f(x^k), \nabla f(x^{k+1})\rangle = 0$.
- **Armijo ($m_1, \alpha \in (0,1)$):** $t_k=1$, nhận khi $f(x^k+t_kd^k) \le f(x^k) + m_1 t_k \langle \nabla f(x^k), d^k\rangle$, sai thì $t_k := \alpha t_k$.
- **Newton thuần túy:** Giải $\nabla^2 f(x^k)p^k = -\nabla f(x^k)$, $x^{k+1} = x^k + p^k$ (hội tụ bậc 2; 1 bước cho toàn phương $A \succ 0$).`}
              />
            </div>

            <div className="rounded-xl border border-stone-200 bg-stone-50 p-4 space-y-2">
              <h3 className="font-bold text-sm text-teal-800">4. KKT, Lagrange & Frank–Wolfe</h3>
              <RichMathText
                text={String.raw`- Chuẩn hóa ràng buộc: $g_i(x) \le 0,\; h_j(x) = 0$.
- **4 điều kiện KKT:** $g_i \le 0, h_j = 0$; $\lambda_i \ge 0$; $\lambda_i g_i(x^*) = 0$; $\nabla f(x^*) + \sum \lambda_i \nabla g_i(x^*) + \sum \mu_j \nabla h_j(x^*) = 0$.
- **CQ:** Afin hoặc Slater hoặc LICQ ($\{\nabla g_i, i\in I(x^*)\}$ ĐLTT). Bài toán lồi: KKT là ĐỦ!
- **Frank–Wolfe:** $y^k = \arg\min_{y \in X} \langle \nabla f(x^k), y\rangle$, $d^k = y^k - x^k$, $t_k \in \arg\min_{t\in[0,1]} f(x^k + td^k)$.`}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
