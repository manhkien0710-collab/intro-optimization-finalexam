export interface CourseMaterialItem {
  id: string;
  title: string;
  category: 'slide' | 'exercise' | 'textbook' | 'midterm' | 'photo';
  authorOrSource: string;
  description: string;
  url: string;
  fileType: 'pdf' | 'image';
  chapterTag: string;
}

export const COURSE_MATERIALS: CourseMaterialItem[] = [
  // Slides bài giảng
  {
    id: 'slide-ch0',
    title: 'Chương 0: Giới thiệu Nhập môn Các Phương pháp Tối ưu',
    category: 'slide',
    authorOrSource: 'TS. Tạ Anh Sơn (SAMI–HUST)',
    description:
      'Các bài toán thực tế (đường đi ngắn nhất, người du lịch, cái ba lô, lập kế hoạch sản xuất), phân loại bài toán tối ưu và quy trình mô hình hóa.',
    url: 'materials/slides/chuong-0-gioi-thieu.pdf',
    fileType: 'pdf',
    chapterTag: 'Chương 1',
  },
  {
    id: 'slide-ch12',
    title: 'Chương 1 & 2: Tập lồi, Tập lồi đa diện và Hàm lồi',
    category: 'slide',
    authorOrSource: 'TS. Tạ Anh Sơn (SAMI–HUST)',
    description:
      'Tập afin, bao lồi, điểm cực biên, siêu phẳng, nón, phương lùi xa, diện, tập lồi đa diện và các tiêu chuẩn nhận biết hàm lồi.',
    url: 'materials/slides/chuong-1-2-tap-loi-ham-loi.pdf',
    fileType: 'pdf',
    chapterTag: 'Chương 1–2',
  },
  {
    id: 'slide-ch3',
    title: 'Chương 3: Bài toán Tối ưu Không ràng buộc',
    category: 'slide',
    authorOrSource: 'TS. Tạ Anh Sơn (SAMI–HUST)',
    description:
      'Điều kiện bậc 1 & 2, lược đồ hướng giảm, tìm chính xác theo tia, quay lui Armijo (m₁, α), tốc độ hội tụ và Thuật toán Newton thuần túy.',
    url: 'materials/slides/chuong-3-toi-uu-khong-rang-buoc.pdf',
    fileType: 'pdf',
    chapterTag: 'Chương 3',
  },
  {
    id: 'slide-ch4',
    title: 'Chương 1 (QHTT): Quy hoạch Tuyến tính, Đơn hình & Đối ngẫu',
    category: 'slide',
    authorOrSource: 'TS. Tạ Anh Sơn (SAMI–HUST)',
    description:
      '128 slide đầy đủ về mô hình QHTT, phương pháp hình học 2 biến, bảng đơn hình chuẩn HUST (Δ_k), đơn hình hai pha và lý thuyết đối ngẫu.',
    url: 'materials/slides/chuong-4-qhtt.pdf',
    fileType: 'pdf',
    chapterTag: 'Chương 4',
  },

  // Bài tập & Ảnh SGK
  {
    id: 'ex-mi3052',
    title: 'Bài tập tham khảo MI3052 (Cập nhật 23/03/2025)',
    category: 'exercise',
    authorOrSource: 'TS. Phạm Thị Hoài (Khoa Toán–Tin, HUST)',
    description:
      'Tuyển tập bài tập chính thức gồm 4 chương: Mở đầu & Giải tích lồi (1.1–1.42), Không ràng buộc (Ch.2), QHTT (Ch.3), Có ràng buộc KKT & Frank–Wolfe (4.1–4.10).',
    url: 'materials/exercises/bai-tap-mi3052-2025.pdf',
    fileType: 'pdf',
    chapterTag: 'Toàn khóa',
  },
  {
    id: 'photo-ch2-55',
    title: 'Ảnh bài tập Chương 2 SGK — Trang 55 (Lớp 2026.1)',
    category: 'photo',
    authorOrSource: 'TS. Đặng Đình Công chia sẻ (28/09/2026)',
    description:
      'Bài tập 1–7 Chương 2 (tập lồi A+B, A−B, cực tiểu hàm lõm trên đa diện, đa diện có đỉnh, diện F = Argmin, nhận biết hàm lồi trên S₁, S₂, S₃).',
    url: 'materials/exercises/bt-chuong-2-p55.jpeg',
    fileType: 'image',
    chapterTag: 'Chương 1–2',
  },
  {
    id: 'photo-ch2-56',
    title: 'Ảnh bài tập Chương 2 SGK — Trang 56 (Lớp 2026.1)',
    category: 'photo',
    authorOrSource: 'TS. Đặng Đình Công chia sẻ (28/09/2026)',
    description:
      'Bài tập 8–15 Chương 2 (vẽ bao lồi, bài toán tối ưu trên đa giác, điểm cực biên 0 của {Ax≤b, x≥0}, tập mức dưới, hàm afin, hypograph).',
    url: 'materials/exercises/bt-chuong-2-p56.jpeg',
    fileType: 'image',
    chapterTag: 'Chương 1–2',
  },
  {
    id: 'photo-ch3-89',
    title: 'Ảnh bài tập Chương 3 SGK — Trang 89 (Lớp 2026.1)',
    category: 'photo',
    authorOrSource: 'TS. Đặng Đình Công chia sẻ (16/10/2026)',
    description:
      'Bài tập 1–5 Chương 3 (hướng giảm, tìm chính xác theo tia cho hàm bậc 3, hàm bậc 4, hàm toàn phương 3 biến với ma trận đường chéo 1, 3, 9).',
    url: 'materials/exercises/bt-chuong-3-p89.jpeg',
    fileType: 'image',
    chapterTag: 'Chương 3',
  },
  {
    id: 'photo-ch3-90',
    title: 'Ảnh bài tập Chương 3 SGK — Trang 90 (Lớp 2026.1)',
    category: 'photo',
    authorOrSource: 'TS. Đặng Đình Công chia sẻ (16/10/2026)',
    description:
      'Bài tập 6–10 Chương 3 (Newton thuần túy trên hàm bậc 4 và hàm toàn phương, điều kiện bậc 1–2 cho hàm mũ e^{x₁+x₂}, Gradient quay lui).',
    url: 'materials/exercises/bt-chuong-3-p90.jpeg',
    fileType: 'image',
    chapterTag: 'Chương 3',
  },

  // Giáo trình
  {
    id: 'tb-part1',
    title: 'Giáo trình Các Phương pháp Tối ưu — Phần 1 (Lý thuyết & Thuật toán)',
    category: 'textbook',
    authorOrSource: 'PGS. TS. Nguyễn Thị Bạch Kim (NXB Bách khoa)',
    description:
      'Giáo trình chuẩn của bộ môn Toán Tối ưu HUST: Giải tích lồi, Bài toán tối ưu, Quy hoạch tuyến tính & Bài toán vận tải.',
    url: 'materials/textbook/giao-trinh-ntbk-phan-1.pdf',
    fileType: 'pdf',
    chapterTag: 'Chương 1–4',
  },
  {
    id: 'tb-part2',
    title: 'Giáo trình Các Phương pháp Tối ưu — Phần 2 (Quy hoạch nguyên & Phi tuyến)',
    category: 'textbook',
    authorOrSource: 'PGS. TS. Nguyễn Thị Bạch Kim (NXB Bách khoa)',
    description:
      'Phần 2 gồm Quy hoạch nguyên (thuật toán Nhánh cận) và Quy hoạch phi tuyến (không ràng buộc, KKT, hướng khả dĩ Frank–Wolfe).',
    url: 'materials/textbook/giao-trinh-ntbk-phan-2.pdf',
    fileType: 'pdf',
    chapterTag: 'Chương 3–5',
  },

  // Đề giữa kỳ
  {
    id: 'gk-20261-photo',
    title: 'Đề thi Giữa kỳ 2026.1 — Đề 2 (IT1-K70, thi 02/11/2026)',
    category: 'midterm',
    authorOrSource: 'Lớp Nhập môn các PPTU 2026.1 (Teams Posts)',
    description:
      'Ảnh chụp đề thi giữa kỳ chính thức ngày 02/11/2026 của lớp (60 phút, 4 câu: bài toán tối ưu lồi, diện đa diện, lập mô hình, hướng giảm).',
    url: 'materials/midterms/de-gk-20261-it1-k70-de2.jpeg',
    fileType: 'image',
    chapterTag: 'Giữa kỳ',
  },
  {
    id: 'gk-k69',
    title: 'Đề thi Giữa kỳ IT1-K69 (2025.1 — Đề 1)',
    category: 'midterm',
    authorOrSource: 'De_Thi_GK_ToiUu_Used.zip',
    description: 'Đề thi giữa kỳ gần nhất trước K70 của khóa IT1-K69.',
    url: 'materials/midterms/DeGK-NMTU-IT1-K69-251.pdf',
    fileType: 'pdf',
    chapterTag: 'Giữa kỳ',
  },
  {
    id: 'gk-k68',
    title: 'Đề thi Giữa kỳ IT1-K68 (Đề 1)',
    category: 'midterm',
    authorOrSource: 'De_Thi_GK_ToiUu_Used.zip',
    description: 'Đề thi giữa kỳ lớp IT1-K68.',
    url: 'materials/midterms/DeGK-NMTU-K68.pdf',
    fileType: 'pdf',
    chapterTag: 'Giữa kỳ',
  },
  {
    id: 'gk-k67-nmtu',
    title: 'Đề thi Giữa kỳ NMTU K67',
    category: 'midterm',
    authorOrSource: 'De_Thi_GK_ToiUu_Used.zip',
    description: 'Đề thi giữa kỳ NMTU K67 (2 trang).',
    url: 'materials/midterms/DeGK-NMTU-K67.pdf',
    fileType: 'pdf',
    chapterTag: 'Giữa kỳ',
  },
  {
    id: 'gk-k67-cq',
    title: 'Đề thi Giữa kỳ MI3050 Toán Tin K67 (2024.2)',
    category: 'midterm',
    authorOrSource: 'De_Thi_GK_ToiUu_Used.zip',
    description: 'Đề thi giữa kỳ lớp Toán Tin K67.',
    url: 'materials/midterms/DeGK-CPPTU-K67-CQ.pdf',
    fileType: 'pdf',
    chapterTag: 'Giữa kỳ',
  },
  {
    id: 'gk-k66-nmtu',
    title: 'Đề thi Giữa kỳ NMTU K66',
    category: 'midterm',
    authorOrSource: 'De_Thi_GK_ToiUu_Used.zip',
    description: 'Đề thi giữa kỳ NMTU K66.',
    url: 'materials/midterms/DeGK-NMTU-K66.pdf',
    fileType: 'pdf',
    chapterTag: 'Giữa kỳ',
  },
  {
    id: 'gk-k66-cq',
    title: 'Đề thi Giữa kỳ CPPTU K66 (CQ)',
    category: 'midterm',
    authorOrSource: 'De_Thi_GK_ToiUu_Used.zip',
    description: 'Đề thi giữa kỳ CPPTU K66 hệ chính quy.',
    url: 'materials/midterms/DeGK-CPPTU-K66-CQ.pdf',
    fileType: 'pdf',
    chapterTag: 'Giữa kỳ',
  },
  {
    id: 'gk-k65-nmtu',
    title: 'Đề thi Giữa kỳ NMTU K65',
    category: 'midterm',
    authorOrSource: 'De_Thi_GK_ToiUu_Used.zip',
    description: 'Đề thi giữa kỳ NMTU K65 (gồm câu QHTT đầu đề).',
    url: 'materials/midterms/DeGK-NMTU-K65.pdf',
    fileType: 'pdf',
    chapterTag: 'Giữa kỳ',
  },
  {
    id: 'gk-k65-cq',
    title: 'Đề thi Giữa kỳ CPPTU K65 (CQ)',
    category: 'midterm',
    authorOrSource: 'De_Thi_GK_ToiUu_Used.zip',
    description: 'Đề thi giữa kỳ CPPTU K65 hệ chính quy (2 trang).',
    url: 'materials/midterms/DeGK-CPPTU-K65-CQ.pdf',
    fileType: 'pdf',
    chapterTag: 'Giữa kỳ',
  },
  {
    id: 'gk-k64-cq',
    title: 'Đề thi Giữa kỳ CPPTU K64',
    category: 'midterm',
    authorOrSource: 'De_Thi_GK_ToiUu_Used.zip',
    description: 'Đề thi giữa kỳ CPPTU khóa K64.',
    url: 'materials/midterms/DeGkCPPTU-K64.pdf',
    fileType: 'pdf',
    chapterTag: 'Giữa kỳ',
  },
];
