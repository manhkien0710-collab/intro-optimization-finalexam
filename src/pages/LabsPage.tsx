import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { LABS_CATALOG, LabHost } from '../components/labs/LabHost';

export const LabsPage: React.FC = () => {
  const { labId } = useParams<{ labId?: string }>();
  const navigate = useNavigate();

  const activeLab =
    LABS_CATALOG.find((l) => l.id === labId) ?? LABS_CATALOG[0];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-stone-900">
          Phòng thí nghiệm Trực quan Tối ưu (6 Visual Labs)
        </h1>
        <p className="text-sm text-stone-600 mt-1">
          Trực quan hóa mọi định lý và thuật toán trọng tâm của MI3052 bằng dữ liệu từ các đề thi HUST thật
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {LABS_CATALOG.map((lab) => {
          const isActive = lab.id === activeLab.id;
          return (
            <button
              key={lab.id}
              type="button"
              onClick={() => navigate(`/labs/${lab.id}`)}
              className={`rounded-xl border p-3.5 text-left transition-all ${
                isActive
                  ? 'border-[#B91C1C] bg-red-50/70 shadow-sm'
                  : 'border-stone-200 bg-white hover:bg-stone-50'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span
                  className={`rounded px-2 py-0.5 text-[11px] font-bold ${
                    isActive
                      ? 'bg-[#B91C1C] text-white'
                      : 'bg-stone-100 text-stone-700'
                  }`}
                >
                  Lab {lab.number}
                </span>
                <span className="text-[11px] font-medium text-stone-500">
                  {lab.chapter}
                </span>
              </div>
              <div className="text-sm font-bold text-stone-900">{lab.title}</div>
              <p className="text-xs text-stone-600 mt-1 line-clamp-2">
                {lab.description}
              </p>
            </button>
          );
        })}
      </div>

      <LabHost labId={activeLab.id} />
    </div>
  );
};
