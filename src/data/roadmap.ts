export interface RoadmapTask {
  id: string;
  title: string;
  detail: string;
  link?: string;
  linkLabel?: string;
}

export interface RoadmapWeek {
  week: number;
  title: string;
  phase: string;
  examWeight: string;
  goal: string;
  tasks: RoadmapTask[];
}

export const ROADMAP_WEEKS: RoadmapWeek[] = [
  {
    week: 1,
    title: 'Tuần 1: Mô hình hóa, Tập lồi & Tập lồi Đa diện',
    phase: 'Giai đoạn 1 · Nền tảng Giải tích lồi (20% điểm thi)',
    examWeight: 'Câu 1 / Câu 3 trong đề CK',
    goal: 'Nắm vững khái niệm tập lồi, bao lồi, điểm cực biên, đa diện, diện, phương lùi xa và định lý cực trị trên đa diện.',
    tasks: [
      {
        id: 'w1-t1',
        title: 'Đọc Chương 1: Bài toán tối ưu & Tập lồi đa diện',
        detail: 'Học mô hình hóa sản xuất, Định lý Weierstrass & hàm bậc cưỡng (coercive), điểm cực biên và mối liên hệ đỉnh ↔ PACB.',
        link: '/theory/chapter-1',
        linkLabel: 'Mở Chương 1',
      },
      {
        id: 'w1-t2',
        title: 'Thực hành Lab 1: Tập lồi, Đỉnh & Siêu phẳng tựa',
        detail: 'Kéo thả điểm trong đa giác, đường tròn, hình trăng khuyết và xoay véc-tơ pháp tuyến c để thấy cực trị đạt tại đỉnh.',
        link: '/labs/convex-projection',
        linkLabel: 'Mở Lab 1',
      },
      {
        id: 'w1-t3',
        title: 'Chứng minh 2 định lý nền tảng hay ra thi',
        detail: 'Tự chứng minh lại: (1) Đỉnh u₀ tốt hơn các đỉnh kề u₁..uₕ thì u₀ tối ưu (IT1-K68, CNTT-K66); (2) Tập nghiệm QHTT là tập lồi & là một diện.',
        link: '/exams/it1-k68-2025',
        linkLabel: 'Xem Đề IT1-K68',
      },
      {
        id: 'w1-t4',
        title: 'Làm bài tập Chương 1–2 trong PDF MI3052',
        detail: 'Giải Bài 1.1 – 1.42 (tập trung bài chứng minh tập lồi, tập mức dưới và bài tập Chương 2 ảnh trang 55–56).',
        link: '/materials',
        linkLabel: 'Mở Tài liệu',
      },
    ],
  },
  {
    week: 2,
    title: 'Tuần 2: Hàm lồi, Ma trận Hessian & Hình chiếu lên Tập lồi',
    phase: 'Giai đoạn 1 · Nền tảng Giải tích lồi (20% điểm thi)',
    examWeight: 'Rất hay ra: Hình chiếu + Kiểm tra Hessian',
    goal: 'Thành thạo tiêu chuẩn nhận biết hàm lồi (bậc 1, Hessian/Sylvester), tính chất cực tiểu toàn cục và chứng minh tồn tại – duy nhất hình chiếu.',
    tasks: [
      {
        id: 'w2-t1',
        title: 'Học Chương 2: Hàm lồi, Epigraph & Hình chiếu',
        detail: 'Đọc kỹ định lý cực tiểu địa phương = toàn cục cho bài toán lồi và định lý tồn tại, duy nhất hình chiếu lên tập lồi đóng.',
        link: '/theory/chapter-2',
        linkLabel: 'Mở Chương 2',
      },
      {
        id: 'w2-t2',
        title: 'Khám phá Lab 2: Epigraph, Tập mức & Hessian 2D',
        detail: 'Thử thay đổi hệ số ma trận Hessian, quan sát định thức con chính Sylvester Δ₁, Δ₂ và giá trị riêng chuyển trạng thái lồi/yên ngựa.',
        link: '/labs/convex-function-hessian',
        linkLabel: 'Mở Lab 2',
      },
      {
        id: 'w2-t3',
        title: 'Luyện câu Hình chiếu (Đề IT1-K67 Câu 3 & IT1-K69 Câu 1)',
        detail: 'Tập trình bày hoàn chỉnh chứng minh hình chiếu P_C(z) và cực đại ||x||² đạt tại điểm cực biên của tập lồi compact.',
        link: '/exams/it1-k67-2024',
        linkLabel: 'Xem Đề IT1-K67',
      },
      {
        id: 'w2-t4',
        title: 'Kiểm tra nhanh 10 câu trắc nghiệm Chương 1–2',
        detail: 'Củng cố các bẫy lý thuyết (hàm tựa lồi, lồi chặt, điều kiện để f đạt cực trị trên tập không bị chặn).',
        link: '/practice',
        linkLabel: 'Làm Trắc nghiệm',
      },
    ],
  },
  {
    week: 3,
    title: 'Tuần 3: Tối ưu Không ràng buộc & Phương pháp Gradient',
    phase: 'Giai đoạn 2 · Không ràng buộc (25% điểm thi)',
    examWeight: '1.5 – 3.0đ trong đề CK',
    goal: 'Nắm điều kiện tối ưu bậc 1, bậc 2, lược đồ hướng giảm, Thuật toán Gradient 3.1 (Tìm chính xác theo tia) và 3.2 (Quay lui Armijo m₁, α).',
    tasks: [
      {
        id: 'w3-t1',
        title: 'Học Chương 3 (Mục 3.1–3.3): Điều kiện tối ưu & Gradient',
        detail: 'Thuộc công thức bước chính xác cho hàm toàn phương, điều kiện dừng Armijo f(x^k + t_k d^k) ≤ f(x^k) + m₁ t_k ⟨∇f(x^k), d^k⟩.',
        link: '/theory/chapter-3',
        linkLabel: 'Mở Chương 3',
      },
      {
        id: 'w3-t2',
        title: 'Thực nghiệm Lab 3: Hiện tượng Zig-zag & Đường cong Armijo',
        detail: 'So sánh Exact Line Search (góc trực giao 90° giữa hai gradient liên tiếp) với Armijo Backtracking trên đồ thị φ(t).',
        link: '/labs/unconstrained-descent',
        linkLabel: 'Mở Lab 3',
      },
      {
        id: 'w3-t3',
        title: 'Giải tay bước lặp Gradient từ Đề thật',
        detail: 'Làm Đề CNTT-K66 Câu 3 (f có e^{x₁+x₂}), NMTUK65 Câu 3 (quay lui m₁ = α = 0.5) và IT1-K69 Câu 3 (chứng minh trực giao).',
        link: '/exams/cntt-k66-2023',
        linkLabel: 'Xem Đề CNTT-K66',
      },
    ],
  },
  {
    week: 4,
    title: 'Tuần 4: Phương pháp Newton thuần túy & Ôn giữa kỳ 2026.1',
    phase: 'Giai đoạn 2 · Không ràng buộc (25% điểm thi)',
    examWeight: 'Hay xuất hiện ở IT1-K68, CNTT-K66, Toán Tin K65',
    goal: 'Thành thạo Thuật toán Newton thuần túy 3.4, phân biệt 3 tốc độ hội tụ, giải quyết trọn vẹn bài tập Chương 3 và Đề GK 2026.1.',
    tasks: [
      {
        id: 'w4-t1',
        title: 'Học Chương 3 (Mục 3.4–3.5): Newton thuần túy & Hội tụ bậc 2',
        detail: 'Hiểu 3 ưu điểm và 3 nhược điểm của Newton thuần túy (slide 32–33 Chương 3 của thầy Tạ Anh Sơn).',
        link: '/theory/chapter-3',
        linkLabel: 'Mở Chương 3',
      },
      {
        id: 'w4-t2',
        title: 'Giải Đề Giữa kỳ 2026.1 (IT1-K70, 02/11/2026) & Bài tập Ch.3',
        detail: 'Làm toàn bộ 4 câu Đề GK 2026.1 thầy Đặng Đình Công ra và đối chiếu với Bài 2.1 – 2.10 (ảnh trang 89–90).',
        link: '/exams/gk-20261-it1-k70',
        linkLabel: 'Làm Đề GK 2026.1',
      },
      {
        id: 'w4-t3',
        title: 'Tổng ôn Đề Toán Tin K65 (Câu 3) & IT1-K68 (Câu 5)',
        detail: 'Luyện câu hỏi lý thuyết: Khi nào nên chọn tìm chính xác theo tia vs quay lui? Làm rõ trong lời giải mẫu.',
        link: '/exams/it1-k68-2025',
        linkLabel: 'Xem Đề IT1-K68',
      },
    ],
  },
  {
    week: 5,
    title: 'Tuần 5: Quy hoạch Tuyến tính — Hình học & Đơn hình Hai Pha',
    phase: 'Giai đoạn 3 · QHTT & Đối ngẫu (30% điểm thi)',
    examWeight: 'Câu lớn 3.0 – 4.0đ mọi đề CK',
    goal: 'Lập bảng Đơn hình & Hai pha chuẩn ký hiệu HUST (Δ_k = Σ c_{Bi} z_{ik} - c_k ≤ 0) chính xác từng phân số không sai dấu.',
    tasks: [
      {
        id: 'w5-t1',
        title: 'Học Chương 4 (Mục 4.1–4.3): Chính tắc, Hình học & Đơn hình 2 Pha',
        detail: 'Nắm quy tắc chuyển max/min, biến tự do, bất đẳng thức đổi dấu khi RHS < 0, và cách bỏ cột biến giả khi ra khỏi cơ sở.',
        link: '/theory/chapter-4',
        linkLabel: 'Mở Chương 4',
      },
      {
        id: 'w5-t2',
        title: 'Luyện trên Lab 4: Bảng Đơn hình Từng bước & Tự chọn Pivot',
        detail: 'Chạy các bài tập mẫu IT1-K69 Câu 4, IT1-K67 Câu 2, NMTUK65 Câu 2 ở chế độ Tự luyện chọn cột/dòng quay.',
        link: '/labs/lp-simplex',
        linkLabel: 'Mở Lab 4',
      },
      {
        id: 'w5-t3',
        title: 'Làm 5 bài Đơn hình từ Bài tập MI3052 (Bài 3.9, 3.14, 3.29)',
        detail: 'Thực hành xử lý trường hợp vô nghiệm ở Pha I (w > 0) và trường hợp không bị chặn (Δ_k > 0, mọi z_{jk} ≤ 0).',
        link: '/exams/it1-k67-2024',
        linkLabel: 'Xem Đề IT1-K67',
      },
    ],
  },
  {
    week: 6,
    title: 'Tuần 6: Đối ngẫu QHTT, Độ lệch bù & Nhánh cận',
    phase: 'Giai đoạn 3 · QHTT & Đối ngẫu (30% điểm thi)',
    examWeight: 'Dạng bài 100% xuất hiện: Pha I + Độ lệch bù!',
    goal: 'Thuộc lòng bảng đối ngẫu HUST, thành thạo 2 dạng bài kinh điển (từ nghiệm (P) suy ra (D) và kiểm tra PACB x̂ có tối ưu không), plus Nhánh cận 0-1.',
    tasks: [
      {
        id: 'w6-t1',
        title: 'Học Chương 4 (Mục 4.4–4.6): Đối ngẫu, Độ lệch bù & Nhánh cận',
        detail: 'Ghi nhớ bảng quy đổi biến ↔ ràng buộc (slide 112/126), Đối ngẫu yếu, Đối ngẫu mạnh và 2 cặp điều kiện độ lệch bù.',
        link: '/theory/chapter-4',
        linkLabel: 'Mở Chương 4',
      },
      {
        id: 'w6-t2',
        title: 'Luyện 3 đề thật cùng mô-típ: IT1-K69 C4, NMTUK65 C2, TTK65 C2',
        detail: 'Mô-típ: Pha I tìm PACB x̂ → viết (D) → thế vào độ lệch bù kiểm tra x̂ tối ưu. Đặc biệt chú ý IT1-K69 vừa thi 02/2026!',
        link: '/exams/it1-k69-2026',
        linkLabel: 'Xem Đề IT1-K69',
      },
      {
        id: 'w6-t3',
        title: 'Luyện bài Nhánh cận 0–1 (Toán Tin K65 Câu 4)',
        detail: 'Tự vẽ cây nhánh cận bài toán cái ba lô 4 biến nhị phân, tính cận trên tuyến tính (LP relaxation) tại mỗi nút.',
        link: '/exams/ttk65-2023',
        linkLabel: 'Xem Đề TTK65',
      },
    ],
  },
  {
    week: 7,
    title: 'Tuần 7: Tối ưu Có ràng buộc — Lagrange, KKT & Frank–Wolfe',
    phase: 'Giai đoạn 4 · Có ràng buộc & Thuật toán nâng cao (25%)',
    examWeight: 'Câu KKT (2–3đ) + Frank–Wolfe (1đ)',
    goal: 'Nắm trọn định lý KKT, vai trò điều kiện chính quy (LICQ / Slater), phân tích nón pháp tuyến và tính thành thạo 1–2 bước Frank–Wolfe.',
    tasks: [
      {
        id: 'w7-t1',
        title: 'Học Chương 5: KKT, Lagrange & Thuật toán Frank–Wolfe',
        detail: 'Thuộc 4 nhóm điều kiện KKT, quy trình giải theo các trường hợp ràng buộc tích cực, và bẫy mất LICQ (Bài 4.7).',
        link: '/theory/chapter-5',
        linkLabel: 'Mở Chương 5',
      },
      {
        id: 'w7-t2',
        title: 'Thực hành Lab 5 (Nón pháp tuyến KKT) & Lab 6 (Frank–Wolfe)',
        detail: 'Kéo điểm kiểm tra xem khi nào -∇f(x) lọt vào nón pháp tuyến sinh bởi các ∇gᵢ(x) tích cực; chạy Frank–Wolfe đề IT1-K69 Câu 5.',
        link: '/labs/kkt-lagrange',
        linkLabel: 'Mở Lab 5',
      },
      {
        id: 'w7-t3',
        title: 'Giải trọn bộ câu KKT trong 5 đề gần nhất',
        detail: 'IT1-K69 C2, IT1-K68 C4, IT1-K67 C4, CNTT-K66 C5, Bài 4.4 – 4.10. Chú ý lập luận tồn tại nghiệm trước khi giải!',
        link: '/exams/it1-k69-2026',
        linkLabel: 'Xem Đề IT1-K69',
      },
    ],
  },
  {
    week: 8,
    title: 'Tuần 8: Tổng ôn & Bấm giờ 90 phút Thi thử Cuối kỳ',
    phase: 'Giai đoạn 5 · Về đích',
    examWeight: 'Thi thật 90 phút · Không tài liệu',
    goal: 'Rèn tốc độ tính tay chính xác, trình bày sạch sẽ 5 câu trong 90 phút, lấp mọi lỗ hổng bằng Flashcards và Sổ tay công thức.',
    tasks: [
      {
        id: 'w8-t1',
        title: 'Bấm giờ 90 phút với Đề Dự đoán 2026.1 — Đề A & Đề B',
        detail: 'Bật chế độ Thi thử 90 phút, không nhìn lời giải, tự chấm điểm theo thang điểm từng câu và ghi nhận kết quả.',
        link: '/exams/mock-20261-a',
        linkLabel: 'Thi thử Đề A',
      },
      {
        id: 'w8-t2',
        title: 'Sinh thêm ít nhất 2 đề thi mới từ Trình Sinh Đề',
        detail: 'Thay đổi tham số ngẫu nhiên để tránh học vẹt số liệu (đặc biệt dạng Pha I + KKT + Frank–Wolfe).',
        link: '/exams/generator',
        linkLabel: 'Mở Trình Sinh Đề',
      },
      {
        id: 'w8-t3',
        title: 'Tổng rà soát Sổ tay Công thức & Flashcards bẫy thi',
        detail: 'Ôn lại dấu Δ_k, bảng đối ngẫu, công thức bước Armijo/Newton, điều kiện KKT & Frank–Wolfe trước ngày thi.',
        link: '/practice',
        linkLabel: 'Mở Sổ tay',
      },
    ],
  },
];
