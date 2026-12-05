import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  Calendar,
  BookOpen,
  Activity,
  FileText,
  Zap,
  FolderOpen,
  Menu,
  X,
  GraduationCap,
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  daysRemaining: number;
  examDate: string;
  onChangeExamDate: (date: string) => void;
}

const NAV_ITEMS = [
  {
    to: '/',
    label: 'Lộ trình 2 tháng',
    icon: Calendar,
    end: true,
  },
  {
    to: '/theory',
    label: 'Giáo trình Lý thuyết',
    icon: BookOpen,
    badge: '5 chương',
  },
  {
    to: '/labs',
    label: 'Trực quan Hóa (Labs)',
    icon: Activity,
    badge: '6 Labs',
  },
  {
    to: '/exams',
    label: 'Kho Đề thi & Thi thử',
    icon: FileText,
    badge: '11 + Sinh đề',
  },
  {
    to: '/practice',
    label: 'Ôn nhanh & Sổ tay',
    icon: Zap,
  },
  {
    to: '/materials',
    label: 'Tài liệu Lớp 2026.1',
    icon: FolderOpen,
  },
];

export const Layout: React.FC<LayoutProps> = ({
  children,
  daysRemaining,
  examDate,
  onChangeExamDate,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-white border-r border-stone-200 px-4 py-5">
      <div>
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-3 px-2 mb-6 group"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#B91C1C] text-white shadow-sm group-hover:bg-[#991B1B] transition-colors">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-bold tracking-tight text-stone-900">
              MI3052 · HUST
            </div>
            <div className="text-[11px] font-medium text-stone-500">
              Nhập môn Các PP Tối ưu
            </div>
          </div>
        </Link>

        <nav className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-red-50 text-[#B91C1C] font-semibold'
                      : 'text-stone-700 hover:bg-stone-100 hover:text-stone-900'
                  }`
                }
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </span>
                {item.badge && (
                  <span className="rounded-md bg-stone-100 px-1.5 py-0.5 text-[10px] font-semibold text-stone-600">
                    {item.badge}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      <div className="mt-6 rounded-xl border border-stone-200 bg-stone-50 p-3.5">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">
            Đếm ngược thi CK
          </span>
          <span className="rounded-full bg-[#B91C1C] px-2 py-0.5 text-xs font-bold text-white">
            {daysRemaining} ngày
          </span>
        </div>
        <div className="mt-2">
          <label className="block text-[11px] text-stone-500 mb-1">
            Ngày thi dự kiến:
          </label>
          <input
            type="date"
            value={examDate}
            onChange={(e) => onChangeExamDate(e.target.value)}
            className="w-full rounded-lg border border-stone-200 bg-white px-2 py-1 text-xs font-mono text-stone-700 focus:border-[#B91C1C] focus:outline-none"
          />
        </div>
        <p className="mt-2 text-[11px] leading-snug text-stone-500">
          Lớp 2026.1 · TS. Đặng Đình Công · Thi 90 phút không tài liệu
        </p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-stone-900 flex flex-col lg:flex-row">
      {/* Mobile Header */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-stone-200 bg-white/95 backdrop-blur px-4 py-3 lg:hidden">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#B91C1C] text-white">
            <GraduationCap className="h-4 w-4" />
          </div>
          <span className="font-bold text-sm text-stone-900">
            MI3052 · Ôn thi Cuối kỳ
          </span>
        </Link>
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-red-50 px-2.5 py-1 text-xs font-semibold text-[#B91C1C]">
            Còn {daysRemaining} ngày
          </span>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="rounded-lg p-1.5 text-stone-600 hover:bg-stone-100"
            aria-label="Mở menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div
            className="fixed inset-0 bg-stone-900/40"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-50 w-72 max-w-[85vw] h-full">
            {sidebarContent}
          </div>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden lg:block lg:w-64 lg:shrink-0 lg:sticky lg:top-0 lg:h-screen">
        {sidebarContent}
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 px-4 py-6 sm:px-8 sm:py-8 lg:px-10 max-w-6xl mx-auto w-full">
        {children}
      </main>
    </div>
  );
};
