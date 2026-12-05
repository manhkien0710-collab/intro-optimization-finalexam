import React, { useState } from 'react';
import { FileText, Image, Download, Eye, X } from 'lucide-react';
import { COURSE_MATERIALS, CourseMaterialItem } from '../data/materials';

type FilterCat = 'all' | CourseMaterialItem['category'];

const CATEGORY_LABELS: Record<FilterCat, string> = {
  all: 'Tất cả (21 tài liệu)',
  slide: 'Slide bài giảng (4)',
  exercise: 'Bài tập MI3052',
  photo: 'Ảnh bài tập SGK (4)',
  textbook: 'Giáo trình NTBK (2)',
  midterm: 'Đề Giữa kỳ (10)',
};

export const MaterialsPage: React.FC = () => {
  const [filter, setFilter] = useState<FilterCat>('all');
  const [previewItem, setPreviewItem] = useState<CourseMaterialItem | null>(null);

  const items =
    filter === 'all'
      ? COURSE_MATERIALS
      : COURSE_MATERIALS.filter((m) => m.category === filter);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-stone-900">
          Kho Tài liệu Lớp Nhập môn các PPTU 2026.1
        </h1>
        <p className="text-sm text-stone-600 mt-1">
          Toàn bộ slide, bài tập, giáo trình và đề giữa kỳ được tải trực tiếp từ Microsoft Teams lớp TS. Đặng Đình Công
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {(Object.keys(CATEGORY_LABELS) as FilterCat[]).map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
              filter === cat
                ? 'bg-[#B91C1C] text-white'
                : 'bg-white border border-stone-200 text-stone-700 hover:bg-stone-100'
            }`}
          >
            {CATEGORY_LABELS[cat]}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm flex flex-col justify-between gap-4"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-md bg-stone-100 px-2.5 py-0.5 text-[11px] font-semibold text-stone-700">
                  {item.fileType === 'pdf' ? (
                    <FileText className="h-3.5 w-3.5 text-[#B91C1C]" />
                  ) : (
                    <Image className="h-3.5 w-3.5 text-teal-700" />
                  )}
                  {item.fileType.toUpperCase()} · {item.chapterTag}
                </span>
                <span className="text-[11px] text-stone-500">
                  {item.authorOrSource}
                </span>
              </div>
              <h3 className="text-base font-bold text-stone-900">{item.title}</h3>
              <p className="text-xs text-stone-600 leading-relaxed">
                {item.description}
              </p>
            </div>

            <div className="flex items-center gap-2 pt-2 border-t border-stone-100">
              <button
                type="button"
                onClick={() => setPreviewItem(item)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 px-3 py-1.5 text-xs font-semibold text-stone-800 transition-colors"
              >
                <Eye className="h-3.5 w-3.5" /> Xem trực tiếp
              </button>
              <a
                href={item.url}
                download
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#B91C1C] hover:bg-[#991B1B] px-3 py-1.5 text-xs font-semibold text-white transition-colors"
              >
                <Download className="h-3.5 w-3.5" /> Tải xuống
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Preview Modal */}
      {previewItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/60 p-4">
          <div className="flex flex-col w-full max-w-5xl h-[88vh] rounded-2xl bg-white shadow-xl overflow-hidden">
            <div className="flex items-center justify-between border-b border-stone-200 px-5 py-3.5">
              <div>
                <h3 className="font-bold text-sm text-stone-900">
                  {previewItem.title}
                </h3>
                <p className="text-xs text-stone-500">{previewItem.authorOrSource}</p>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={previewItem.url}
                  download
                  className="inline-flex items-center gap-1 rounded-lg bg-[#B91C1C] px-3 py-1.5 text-xs font-semibold text-white"
                >
                  <Download className="h-3.5 w-3.5" /> Tải về
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewItem(null)}
                  className="rounded-lg p-1.5 text-stone-500 hover:bg-stone-100"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>
            <div className="flex-1 bg-stone-100 overflow-auto p-3 flex items-center justify-center">
              {previewItem.fileType === 'image' ? (
                <img
                  src={previewItem.url}
                  alt={previewItem.title}
                  className="max-h-full max-w-full rounded-lg object-contain shadow"
                />
              ) : (
                <iframe
                  src={previewItem.url}
                  title={previewItem.title}
                  className="w-full h-full rounded-lg border border-stone-300 bg-white"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
