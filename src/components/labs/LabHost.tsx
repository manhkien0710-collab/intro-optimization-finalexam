import React from 'react';
import { ConvexityProjectionLab } from './ConvexityProjectionLab';
import { ConvexFunctionHessianLab } from './ConvexFunctionHessianLab';
import { UnconstrainedDescentLab } from './UnconstrainedDescentLab';
import { LinearProgrammingSimplexLab } from './LinearProgrammingSimplexLab';
import { KKTLagrangeLab } from './KKTLagrangeLab';
import { FrankWolfeLab } from './FrankWolfeLab';

export interface LabMeta {
  id: string;
  number: number;
  title: string;
  chapter: string;
  description: string;
}

export const LABS_CATALOG: LabMeta[] = [
  {
    id: 'convex-projection',
    number: 1,
    title: 'Tập lồi, Điểm cực biên, Siêu phẳng & Hình chiếu',
    chapter: 'Chương 1–2',
    description: 'Kiểm chứng tính lồi qua đoạn thẳng, góc tù của hình chiếu P_C(z) và cực trị tại đỉnh đa diện.',
  },
  {
    id: 'convex-function-hessian',
    number: 2,
    title: 'Hàm lồi, Epigraph, Tập mức & Ma trận Hessian',
    chapter: 'Chương 2',
    description: 'Quan sát epigraph, tiếp tuyến tựa và tiêu chuẩn Sylvester của ma trận Hessian 2×2.',
  },
  {
    id: 'unconstrained-descent',
    number: 3,
    title: 'Gradient (Exact vs Armijo) & Newton thuần túy',
    chapter: 'Chương 3',
    description: 'So sánh đường đi zig-zag trực giao, quy tắc quay lui Armijo và hội tụ 1 bước của Newton.',
  },
  {
    id: 'lp-simplex',
    number: 4,
    title: 'QHTT Hình học 2 biến & Bảng Đơn hình Hai Pha HUST',
    chapter: 'Chương 4',
    description: 'Chạy từng bảng Pha I → Pha II bằng phân số chính xác và kiểm tra Đối ngẫu + Độ lệch bù.',
  },
  {
    id: 'kkt-lagrange',
    number: 5,
    title: 'Hình học KKT & Nón Pháp tuyến (Normal Cone)',
    chapter: 'Chương 5',
    description: 'Kiểm tra véc-tơ -∇f(x) có nằm trong nón sinh bởi ∇gᵢ(x) tích cực và xác định λᵢ ≥ 0.',
  },
  {
    id: 'frank-wolfe',
    number: 6,
    title: 'Thuật toán Frank–Wolfe (Conditional Gradient)',
    chapter: 'Chương 5',
    description: 'Tuyến tính hóa tìm đỉnh y^k trên đa diện, hướng d^k và tìm t_k ∈ [0, 1].',
  },
];

export const LabHost: React.FC<{ labId: string }> = ({ labId }) => {
  switch (labId) {
    case 'convex-projection':
      return <ConvexityProjectionLab />;
    case 'convex-function-hessian':
      return <ConvexFunctionHessianLab />;
    case 'unconstrained-descent':
      return <UnconstrainedDescentLab />;
    case 'lp-simplex':
      return <LinearProgrammingSimplexLab />;
    case 'kkt-lagrange':
      return <KKTLagrangeLab />;
    case 'frank-wolfe':
      return <FrankWolfeLab />;
    default:
      return <ConvexityProjectionLab />;
  }
};
