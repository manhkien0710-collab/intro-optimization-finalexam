import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Circle,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  BookOpen,
  Activity,
  FileText,
  Sparkles,
} from 'lucide-react';
import { ROADMAP_WEEKS } from '../data/roadmap';
import { THEORY_CHAPTERS } from '../data/theory';
import { ALL_EXAMS } from '../data/exams';
import { StudyProgressState } from '../hooks/useStudyProgress';

interface DashboardPageProps {
  progress: StudyProgressState;
  daysRemaining: number;
  onToggleRoadmapTask: (id: string) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({
  progress,
  daysRemaining,
  onToggleRoadmapTask,
}) => {
  const [openWeek, setOpenWeek] = useState<number>(1);

  const totalTasks = ROADMAP_WEEKS.reduce((s, w) => s + w.tasks.length, 0);
  const doneTasks = progress.completedRoadmapIds.length;
  const totalSections = THEORY_CHAPTERS.reduce((s, c) => s + c.sections.length, 0);
  const doneSections = progress.completedSections.length;
  const doneExams = Object.keys(progress.examRecords).length;

  const avgExamScore = (() => {
    const recs = Object.values(progress.examRecords);
    if (recs.length === 0) return '—';
    const avg = recs.reduce((s, r) => s + r.selfScore, 0) / recs.length;
    return `${avg.toFixed(1)}/10`;
  })();

  const roadmapPct = Math.round((doneTasks / Math.max(1, totalTasks)) * 100);

  return (
    <div className="space-y-8">
      {/* Hero Banner */}
      <section className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-red-50 border border-red-200 px-3 py-1 text-xs font-semibold text-[#B91C1C]">
              HUST · Khoa Toán – Tin · Mã học phần MI3052 (Kỳ 2026.1)
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-900">
              Lộ trình 2 tháng Chinh phục Cuối kỳ Nhập môn Các Phương pháp Tối ưu
            </h1>
            <p className="text-sm text-stone-600 leading-relaxed">
              Tổng hợp trọn vẹn giáo trình, slide giảng dạy lớp{' '}
              <span className="font-semibold text-stone-800">TS. Đặng Đình Công</span>, bài giảng{' '}
              <span className="font-semibold text-stone-800">TS. Tạ Anh Sơn</span>, đề thi các khóa
              K65–K70 và 6 phòng thí nghiệm trực quan tương tác.
            </p>
          </div>
          <div className="shrink-0 rounded-2xl bg-[#B91C1C] text-white p-5 text-center min-w-[170px] shadow-sm">
            <div className="text-xs uppercase tracking-wider opacity-90">Thời gian còn lại</div>
            <div className="text-4xl font-bold font-mono my-1">{daysRemaining}</div>
            <div className="text-xs opacity-90">ngày ôn luyện</div>
          </div>
        </div>

        {/* KPI Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 mt-6 pt-6 border-t border-stone-200">
          <div className="rounded-xl bg-stone-50 border border-stone-200 p-3.5">
            <div className="text-xs text-stone-500 font-medium">Tiến độ Lộ trình 8 tuần</div>
            <div className="text-2xl font-bold font-mono text-stone-900 mt-1">
              {doneTasks}/{totalTasks}{' '}
              <span className="text-sm font-semibold text-teal-700">({roadmapPct}%)</span>
            </div>
          </div>
          <div className="rounded-xl bg-stone-50 border border-stone-200 p-3.5">
            <div className="text-xs text-stone-500 font-medium">Mục Lý thuyết đã nắm</div>
            <div className="text-2xl font-bold font-mono text-stone-900 mt-1">
              {doneSections}/{totalSections}
            </div>
          </div>
          <div className="rounded-xl bg-stone-50 border border-stone-200 p-3.5">
            <div className="text-xs text-stone-500 font-medium">Đề thi đã luyện</div>
            <div className="text-2xl font-bold font-mono text-stone-900 mt-1">
              {doneExams}/{ALL_EXAMS.length}
            </div>
          </div>
          <div className="rounded-xl bg-stone-50 border border-stone-200 p-3.5">
            <div className="text-xs text-stone-500 font-medium">Điểm trung bình tự chấm</div>
            <div className="text-2xl font-bold font-mono text-[#B91C1C] mt-1">
              {avgExamScore}
            </div>
          </div>
        </div>
      </section>

      {/* Quick Action Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Link
          to="/theory"
          className="group rounded-2xl border border-stone-200 bg-white p-4 hover:border-[#B91C1C] transition-all shadow-sm"
        >
          <div className="flex items-center justify-between mb-2">
            <BookOpen className="h-5 w-5 text-[#B91C1C]" />
            <ArrowRight className="h-4 w-4 text-stone-400 group-hover:translate-x-1 transition-transform" />
          </div>
          <div className="font-bold text-stone-900">Học Lý thuyết 5 Chương</div>
          <p className="text-xs text-stone-500 mt-1">
            Chuẩn ký hiệu Δ_k, Armijo m₁, KKT, chứng minh mẫu & bẫy thi
          </p>
        </Link>

        <Link
          to="/labs"
          className="group rounded-2xl border border-stone-200 bg-white p-4 hover:border-teal-700 transition-all shadow-sm"
        >
          <div className="flex items-center justify-between mb-2">
            <Activity className="h-5 w-5 text-teal-700" />
            <ArrowRight className="h-4 w-4 text-stone-400 group-hover:translate-x-1 transition-transform" />
          </div>
          <div className="font-bold text-stone-900">6 Visual Labs Trực quan</div>
          <p className="text-xs text-stone-500 mt-1">
            Hình chiếu, Hessian, Gradient vs Newton, Đơn hình 2 Pha, KKT, Frank–Wolfe
          </p>
        </Link>

        <Link
          to="/exams"
          className="group rounded-2xl border border-stone-200 bg-white p-4 hover:border-amber-600 transition-all shadow-sm"
        >
          <div className="flex items-center justify-between mb-2">
            <FileText className="h-5 w-5 text-amber-600" />
            <ArrowRight className="h-4 w-4 text-stone-400 group-hover:translate-x-1 transition-transform" />
          </div>
          <div className="font-bold text-stone-900">Kho 11 Đề HUST & Dự đoán</div>
          <p className="text-xs text-stone-500 mt-1">
            Từ HK2019 đến IT1-K69 (02/2026) & Đề GK IT1-K70 kèm lời giải chi tiết
          </p>
        </Link>

        <Link
          to="/exams/generator"
          className="group rounded-2xl border border-stone-200 bg-white p-4 hover:border-violet-700 transition-all shadow-sm"
        >
          <div className="flex items-center justify-between mb-2">
            <Sparkles className="h-5 w-5 text-violet-700" />
            <ArrowRight className="h-4 w-4 text-stone-400 group-hover:translate-x-1 transition-transform" />
          </div>
          <div className="font-bold text-stone-900">Sinh Đề Thi Thử Mới</div>
          <p className="text-xs text-stone-500 mt-1">
            Tạo đề 90 phút mới vô hạn có lời giải phân số & KKT chính xác
          </p>
        </Link>
      </section>

      {/* Exam Structure Weight Analysis */}
      <section className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-6 shadow-sm">
        <h2 className="text-lg font-bold text-stone-900 mb-1">
          Phân bố Trọng số Đề thi Cuối kỳ MI3052 (Thống kê K65–K69)
        </h2>
        <p className="text-xs text-stone-500 mb-4">
          Dựa trên phân tích 7 đề cuối kỳ thật (2019–2026): Đề thi gồm 4–5 câu, 90 phút, không sử dụng tài liệu.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          {[
            {
              title: 'QHTT, Đơn hình & Đối ngẫu',
              pct: 30,
              color: 'bg-[#B91C1C]',
              note: 'Pha I + Độ lệch bù hoặc Lập mô hình 2 biến + Hình học',
            },
            {
              title: 'Có ràng buộc: KKT & Frank–Wolfe',
              pct: 25,
              color: 'bg-teal-700',
              note: 'Kiểm tra điểm KKT (IT1-K69, NMTUK65) + 1 bước Frank–Wolfe',
            },
            {
              title: 'Tối ưu Không ràng buộc',
              pct: 25,
              color: 'bg-blue-600',
              note: 'Điểm dừng, Gradient Exact/Armijo (m₁, α) & Newton thuần túy',
            },
            {
              title: 'Giải tích Lồi & Chứng minh',
              pct: 20,
              color: 'bg-amber-600',
              note: 'Điểm cực biên, Hình chiếu, Diện đa diện, BĐT biến phân',
            },
          ].map((item) => (
            <div key={item.title} className="rounded-xl border border-stone-200 bg-stone-50 p-3.5">
              <div className="flex justify-between font-bold text-stone-900 mb-1.5">
                <span>{item.title}</span>
                <span className="font-mono">{item.pct}%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-stone-200 overflow-hidden mb-2">
                <div className={`h-full ${item.color}`} style={{ width: `${item.pct * 2.5}%` }} />
              </div>
              <p className="text-[11px] text-stone-600 leading-snug">{item.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 8-Week Interactive Roadmap */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-stone-900">
              Kế hoạch Ôn tập Chi tiết 8 Tuần (60 Ngày)
            </h2>
            <p className="text-xs text-stone-500">
              Tick vào từng nhiệm vụ khi hoàn thành — tiến độ tự động lưu trên trình duyệt của bạn
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {ROADMAP_WEEKS.map((w) => {
            const isOpen = openWeek === w.week;
            const weekDone = w.tasks.filter((t) =>
              progress.completedRoadmapIds.includes(t.id),
            ).length;
            const allWeekDone = weekDone === w.tasks.length;

            return (
              <div
                key={w.week}
                className="rounded-2xl border border-stone-200 bg-white overflow-hidden shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => setOpenWeek(isOpen ? 0 : w.week)}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-stone-50 transition-colors"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${
                          allWeekDone
                            ? 'bg-teal-100 text-teal-800'
                            : 'bg-red-50 text-[#B91C1C]'
                        }`}
                      >
                        Tuần {w.week}
                      </span>
                      <span className="text-[11px] font-medium text-stone-500">
                        {w.phase} · {w.examWeight}
                      </span>
                    </div>
                    <div className="font-bold text-base text-stone-900">{w.title}</div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className="rounded-lg bg-stone-100 px-2.5 py-1 text-xs font-mono font-semibold text-stone-700">
                      {weekDone}/{w.tasks.length}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="h-4 w-4 text-stone-500" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-stone-500" />
                    )}
                  </div>
                </button>

                {isOpen && (
                  <div className="border-t border-stone-200 px-5 py-4 bg-stone-50/50 space-y-3">
                    <p className="text-xs text-stone-600 italic">
                      Mục tiêu: {w.goal}
                    </p>
                    <div className="space-y-2">
                      {w.tasks.map((task) => {
                        const checked = progress.completedRoadmapIds.includes(task.id);
                        return (
                          <div
                            key={task.id}
                            className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border p-3.5 transition-colors ${
                              checked
                                ? 'border-teal-200 bg-teal-50/50'
                                : 'border-stone-200 bg-white'
                            }`}
                          >
                            <button
                              type="button"
                              onClick={() => onToggleRoadmapTask(task.id)}
                              className="flex items-start gap-3 text-left flex-1"
                            >
                              {checked ? (
                                <CheckCircle2 className="h-5 w-5 text-teal-700 shrink-0 mt-0.5" />
                              ) : (
                                <Circle className="h-5 w-5 text-stone-300 shrink-0 mt-0.5" />
                              )}
                              <div>
                                <div
                                  className={`text-sm font-semibold ${
                                    checked
                                      ? 'line-through text-stone-500'
                                      : 'text-stone-900'
                                  }`}
                                >
                                  {task.title}
                                </div>
                                <div className="text-xs text-stone-600 mt-0.5">
                                  {task.detail}
                                </div>
                              </div>
                            </button>
                            {task.link && (
                              <Link
                                to={task.link}
                                className="shrink-0 inline-flex items-center gap-1 rounded-lg bg-stone-100 hover:bg-[#B91C1C] hover:text-white px-3 py-1.5 text-xs font-semibold text-stone-800 transition-colors self-start sm:self-center"
                              >
                                {task.linkLabel || 'Mở ngay'}
                                <ArrowRight className="h-3.5 w-3.5" />
                              </Link>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
