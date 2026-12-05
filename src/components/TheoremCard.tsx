import React, { useState } from 'react';
import {
  BookOpen,
  AlertTriangle,
  Cpu,
  Award,
  Bookmark,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { RichMathText } from './MathTex';

export type TheoremKind =
  | 'definition'
  | 'theorem'
  | 'algorithm'
  | 'example'
  | 'trap';

export interface TheoremBlock {
  kind: TheoremKind;
  title: string;
  body: string;
  detailsTitle?: string;
  detailsBody?: string;
}

const STYLES: Record<
  TheoremKind,
  {
    bg: string;
    border: string;
    badgeBg: string;
    badgeText: string;
    label: string;
    icon: React.FC<{ className?: string }>;
  }
> = {
  definition: {
    bg: 'bg-teal-50/60',
    border: 'border-l-4 border-teal-700 border-t border-r border-b border-stone-200',
    badgeBg: 'bg-teal-700',
    badgeText: 'text-white',
    label: 'Định nghĩa',
    icon: Bookmark,
  },
  theorem: {
    bg: 'bg-white',
    border: 'border-l-4 border-[#B91C1C] border-t border-r border-b border-stone-200',
    badgeBg: 'bg-[#B91C1C]',
    badgeText: 'text-white',
    label: 'Định lý / Mệnh đề',
    icon: BookOpen,
  },
  algorithm: {
    bg: 'bg-indigo-50/50',
    border: 'border-l-4 border-indigo-600 border-t border-r border-b border-stone-200',
    badgeBg: 'bg-indigo-600',
    badgeText: 'text-white',
    label: 'Thuật toán',
    icon: Cpu,
  },
  example: {
    bg: 'bg-amber-50/60',
    border: 'border-l-4 border-amber-600 border-t border-r border-b border-stone-200',
    badgeBg: 'bg-amber-600',
    badgeText: 'text-white',
    label: 'Ví dụ chuẩn HUST',
    icon: Award,
  },
  trap: {
    bg: 'bg-rose-50/70',
    border: 'border-l-4 border-rose-600 border-t border-r border-b border-rose-200',
    badgeBg: 'bg-rose-600',
    badgeText: 'text-white',
    label: 'Bẫy thi thường gặp',
    icon: AlertTriangle,
  },
};

export const TheoremCard: React.FC<{ block: TheoremBlock }> = ({ block }) => {
  const [open, setOpen] = useState(false);
  const style = STYLES[block.kind];
  const Icon = style.icon;

  return (
    <div className={`rounded-xl p-4 sm:p-5 shadow-sm ${style.bg} ${style.border}`}>
      <div className="mb-2.5 flex flex-wrap items-center gap-2">
        <span
          className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-0.5 text-xs font-semibold tracking-wide ${style.badgeBg} ${style.badgeText}`}
        >
          <Icon className="h-3.5 w-3.5" />
          {style.label}
        </span>
        <h4 className="text-base font-bold text-stone-900">{block.title}</h4>
      </div>

      <RichMathText text={block.body} className="text-[15px] text-stone-800" />

      {block.detailsBody && (
        <div className="mt-3 pt-2 border-t border-stone-200/80">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 px-3 py-1.5 text-xs font-semibold text-stone-800 transition-colors"
          >
            {open ? (
              <ChevronUp className="h-3.5 w-3.5" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" />
            )}
            {block.detailsTitle || 'Xem chứng minh / Lời giải chi tiết'}
          </button>
          {open && (
            <div className="mt-3 rounded-lg bg-white/90 border border-stone-200 p-3.5 text-sm text-stone-800">
              <RichMathText text={block.detailsBody} />
            </div>
          )}
        </div>
      )}
    </div>
  );
};
