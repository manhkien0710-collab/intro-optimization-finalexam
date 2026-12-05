import { TheoryChapter } from './chapter1';

export const CHAPTER_5: TheoryChapter = {
  id: 'chapter-5',
  number: 5,
  title: 'Quy hoạch Phi tuyến Có ràng buộc (KKT, Lagrange & Frank–Wolfe)',
  subtitle: 'Chương 4 Đề cương · Tài liệu tham khảo MI3052 & Giáo trình Nguyễn Thị Bạch Kim (Phần 2)',
  examWeight: '~25% điểm thi cuối kỳ (Câu KKT 2.0–3.0đ + Câu Frank–Wolfe 1.0đ)',
  labId: 'kkt-lagrange',
  labTitle: 'Lab 5: Hình học KKT & Nón pháp tuyến (cùng Lab 6: Frank–Wolfe)',
  overview: String.raw`Chương cuối giải quyết bài toán tổng quát $\min \{f(x) \mid g_i(x) \le 0,\; h_j(x) = 0\}$. Trong đề thi HUST các khóa gần đây (IT1-K67, IT1-K68, IT1-K69), phần này luôn có từ 1 đến 2 câu: chứng minh bất đẳng thức biến phân trên tập lồi, **kiểm tra hoặc giải bài toán bằng Định lý KKT / Nhân tử Lagrange**, và **tính bước lặp thuật toán Frank–Wolfe**.`,
  sections: [
    {
      id: 'c5-s1',
      title: '5.1 Điều kiện tối ưu trên tập lồi & Nhân tử Lagrange (Ràng buộc đẳng thức)',
      summary: 'Bất đẳng thức biến phân cho bài toán trên tập lồi và bài toán chỉ có ràng buộc đẳng thức.',
      blocks: [
        {
          kind: 'theorem',
          title: 'Điều kiện tối ưu bậc nhất trên tập lồi C (IT1-K67 Câu 1, Bài 4.1)',
          body: String.raw`Cho $f : \mathbb{R}^n \to \mathbb{R}$ khả vi và $C \subset \mathbb{R}^n$ là tập lồi khác rỗng:
- **(Điều kiện cần):** Nếu $x^* \in C$ là cực tiểu địa phương của $\min \{f(x) \mid x \in C\}$ thì:
$$\langle \nabla f(x^*),\; x - x^* \rangle \ge 0 \quad \forall x \in C \iff \min_{x \in C} \langle \nabla f(x^*),\; x - x^* \rangle = 0.$$
- **(Điều kiện cần & đủ cho hàm lồi):** Nếu $f$ là **hàm lồi** khả vi trên tập lồi $C$, thì bất đẳng thức trên là điều kiện **cần và đủ** để $x^*$ là nghiệm tối ưu toàn cục.
- *(Trường hợp riêng)* Nếu $x^* \in \operatorname{int} C$ (IT1-K68 Câu 1), ta rút ra $\nabla f(x^*) = 0$.`,
        },
        {
          kind: 'theorem',
          title: 'Phương pháp Nhân tử Lagrange cho ràng buộc đẳng thức (Bài 4.5)',
          body: String.raw`Xét bài toán $\min \{f(x) \mid h_1(x) = 0, \dots, h_p(x) = 0\}$ với $f, h_j \in C^1$. Nếu $x^*$ là cực tiểu địa phương và các véc-tơ $\nabla h_1(x^*), \dots, \nabla h_p(x^*)$ **độc lập tuyến tính**, thì tồn tại duy nhất $\mu = (\mu_1, \dots, \mu_p)^T \in \mathbb{R}^p$ (dấu của $\mu_j$ tùy ý!) sao cho:
$$\nabla f(x^*) + \sum_{j=1}^{p} \mu_j \nabla h_j(x^*) = 0 \quad \text{và} \quad h_j(x^*) = 0\;\forall j = 1, \dots, p.$$`,
        },
      ],
    },
    {
      id: 'c5-s2',
      title: '5.2 Định lý Karush–Kuhn–Tucker (KKT) & Điều kiện chính quy (CQ)',
      summary: 'Trọng tâm tuyệt đối của Chương 5: phát biểu KKT, LICQ, Slater và quy trình giải.',
      blocks: [
        {
          kind: 'theorem',
          title: 'Định lý Karush–Kuhn–Tucker (KKT)',
          body: String.raw`Xét bài toán quy hoạch phi tuyến có ràng buộc dạng chuẩn $\le 0$:
$$\min f(x) \quad \text{v.đ.k.} \quad g_i(x) \le 0\;(i=1,\dots,m),\quad h_j(x) = 0\;(j=1,\dots,p).$$
Giả sử $f, g_i, h_j$ khả vi liên tục tại $x^*$. Nếu $x^*$ là cực tiểu địa phương và thỏa mãn một **điều kiện chính quy (Constraint Qualification — CQ)** nào đó, thì tồn tại $\lambda \in \mathbb{R}^m, \mu \in \mathbb{R}^p$ sao cho 4 nhóm điều kiện sau thỏa mãn:
1. **(Chấp nhận được gốc):** $g_i(x^*) \le 0\;\forall i,\quad h_j(x^*) = 0\;\forall j$.
2. **(Chấp nhận được đối ngẫu):** $\lambda_i \ge 0\;\forall i = 1, \dots, m$ ($\mu_j \in \mathbb{R}$ tự do).
3. **(Độ lệch bù):** $\lambda_i g_i(x^*) = 0\;\forall i = 1, \dots, m$ (nếu $g_i(x^*) < 0$ thì bắt buộc $\lambda_i = 0$).
4. **(Điều kiện dừng hàm Lagrange):**
$$\nabla_x L(x^*, \lambda, \mu) = \nabla f(x^*) + \sum_{i=1}^{m} \lambda_i \nabla g_i(x^*) + \sum_{j=1}^{p} \mu_j \nabla h_j(x^*) = 0.$$`,
        },
        {
          kind: 'definition',
          title: 'Các Điều kiện Chính quy (CQ) & Điều kiện Đủ toàn cục cho Bài toán lồi',
          body: String.raw`Để kết luận KKT là điều kiện cần (và đủ), bạn **phải nêu rõ một trong các CQ sau trong bài thi**:
- **CQ1 (Ràng buộc tuyến tính / Afin):** Mọi $g_i, h_j$ đều là hàm afin ($a_i^T x - b_i$) $\implies$ CQ luôn đúng không cần kiểm tra thêm!
- **CQ2 (LICQ — Độc lập tuyến tính):** Các gradient của các ràng buộc đẳng thức $\{\nabla h_j(x^*)\}$ cùng với các ràng buộc bất đẳng thức **tích cực** $\{\nabla g_i(x^*) \mid i \in I(x^*)\}$ (với $I(x^*) = \{i : g_i(x^*) = 0\}$) là **độc lập tuyến tính**.
- **CQ3 (Điều kiện Slater cho bài toán lồi):** Khi $f, g_i$ lồi, $h_j$ afin và tồn tại $\bar{x}$ thỏa $g_i(\bar{x}) < 0\;\forall i$ (điểm trong chặt) và $h_j(\bar{x}) = 0$.

**Điều kiện ĐỦ (Bài toán lồi):** Nếu bài toán là **tối ưu lồi** ($f, g_i$ lồi, $h_j$ afin) thì **mọi điểm $x^*$ thỏa mãn KKT (với $\lambda \ge 0$) đều là nghiệm tối ưu toàn cục** (không cần CQ cho chiều đủ!).`,
        },
        {
          kind: 'algorithm',
          title: 'Quy trình 4 bước giải & kiểm tra bài toán KKT trong đề thi HUST',
          body: String.raw`1. **Bước 0 (Tồn tại & CQ):** Viết lại tất cả bất đẳng thức về dạng $g_i(x) \le 0$ (ví dụ $x_1 \ge 0 \implies -x_1 \le 0$). Chứng minh tồn tại nghiệm (Weierstrass hoặc hàm bậc cưỡng) và chỉ ra CQ (tuyến tính / Slater / LICQ).
2. **Bước 1 (Thiết lập hệ KKT):** Viết đầy đủ 4 điều kiện, đặc biệt lưu ý dấu $\lambda_i \ge 0$ và phương trình $\lambda_i g_i(x) = 0$.
3. **Bước 2 (Xét trường hợp ràng buộc tích cực hoặc kiểm tra điểm cho trước):**
   - *Nếu đề cho sẵn ứng viên $x^{(1)}, x^{(2)}$ (IT1-K69, NMTUK65, HK2019.1):* Thay trực tiếp vào $g_i$ tìm $I(x^{(k)})$, đặt $\lambda_i = 0$ với $i \notin I(x^{(k)})$, giải hệ tuyến tính tìm các $\lambda_i$ còn lại rồi kiểm tra xem tất cả $\lambda_i \ge 0$ hay không!
   - *Nếu đề bắt tìm toàn bộ nghiệm (IT1-K68 C4, IT1-K67 C4):* Chia trường hợp các tập chỉ số tích cực $I \subseteq \{1,\dots,m\}$ (ưu tiên kiểm tra xem biến nào buộc phải tích cực do biểu thức gradient không thể triệt tiêu).
4. **Bước 3 (Kết luận):** Nếu bài toán lồi, điểm KKT tìm được chính là nghiệm tối ưu toàn cục; nếu không lồi, so sánh giá trị $f$ tại các điểm KKT (khi đã chứng minh có nghiệm tối ưu toàn cục và mọi cực tiểu thỏa CQ).`,
        },
        {
          kind: 'trap',
          title: 'Bẫy thi kinh điển: Quên đổi dấu ≥ thành ≤ hoặc đánh mất LICQ',
          body: String.raw`- **Lỗi hay gặp nhất:** Khi đề viết ràng buộc $x_1 + x_2 \ge 1$ hoặc bài toán $\max f(x)$, nếu viết $L = f + \lambda(1 - x_1 - x_2)$ thì $\lambda \ge 0$; còn nếu để nguyên $g = x_1+x_2-1 \ge 0$ mà dùng dấu cộng $+\lambda \nabla g$ sẽ ngược dấu $\lambda$! Luôn quy về chuẩn **$\min f(x)$ với $g_i(x) \le 0$**.
- **Hiểu đúng trực giác hình học:** Điều kiện dừng $\nabla f + \sum_{i \in I} \lambda_i \nabla g_i = 0$ với $\lambda_i \ge 0$ có nghĩa là véc-tơ hướng giảm $-\nabla f(x^*)$ phải nằm trong **nón pháp tuyến ngoài** sinh bởi các $\nabla g_i(x^*)$ ($i \in I(x^*)$)!`,
        },
      ],
    },
    {
      id: 'c5-s3',
      title: '5.3 Thuật toán Frank–Wolfe (Phương pháp Hướng khả dĩ)',
      summary: 'Mục thường xuất hiện ở Câu 5 (1.0đ) trong đề mới như IT1-K69 (04/02/2026) & Bài 4.6.',
      blocks: [
        {
          kind: 'algorithm',
          title: 'Thuật toán Frank–Wolfe (Conditional Gradient)',
          body: String.raw`Xét bài toán $\min \{f(x) \mid x \in X\}$ với $f \in C^1$ và $X \subset \mathbb{R}^n$ là **tập lồi đa diện bị chặn** (hoặc tập lồi compact) khác rỗng.
**Khởi đầu:** Chọn điểm chấp nhận được $x^0 \in X$, sai số $\varepsilon > 0$, $k := 0$.
**Bước lặp $k$:**
1. Tính gradient $\nabla f(x^k)$.
2. **(Tuyến tính hóa — Giải bài toán con QHTT):** Tìm một đỉnh tối ưu $y^k \in X$ giải bài toán quy hoạch tuyến tính:
$$y^k \in \arg\min_{y \in X} \langle \nabla f(x^k),\; y \rangle.$$
3. Đặt **hướng khả dĩ** $d^k = y^k - x^k$. Tính **đại lượng khe hở (Frank–Wolfe gap):**
$$g_k = \langle \nabla f(x^k),\; x^k - y^k \rangle = -\langle \nabla f(x^k),\; d^k \rangle \ge 0.$$
Nếu $g_k \le \varepsilon$ thì DỪNG (vì theo điều kiện tối ưu trên tập lồi, $\min_{y\in X}\langle\nabla f(x^k), y-x^k\rangle = 0$).
4. **(Tìm cỡ bước trên đoạn $[0, 1]$):** Tìm $t_k \in \arg\min_{t \in [0, 1]} f(x^k + t d^k)$ (lưu ý $x^k + t d^k = (1-t)x^k + t y^k \in X$ với mọi $t \in [0, 1]$ nên không bao giờ văng ra khỏi miền $X$!).
5. Cập nhật $x^{k+1} = x^k + t_k d^k$, tăng $k := k+1$.`,
        },
        {
          kind: 'trap',
          title: 'Bẫy trong Đề IT1-K69 Câu 5 & Bài 4.6: Miền không bị chặn và khoảng [0, 1]!',
          body: String.raw`1. Luôn nhớ $t_k$ trong Frank–Wolfe **bị ràng buộc trong đoạn $[0, 1]$**: nếu nghiệm không ràng buộc $t_{unconstrained} > 1$ thì phải **lấy $t_k = 1$** (vì với $t > 1$, $x^k + td^k$ vượt ra ngoài đoạn nối $x^k$ tới $y^k$ và có thể thoát khỏi $X$).
2. Trong đề IT1-K69 Câu 5: $\min \{\frac{1}{2}(x_1 - \alpha)^2 + x_2^2 + \alpha x_1 \mid x_1, x_2 \ge 0,\; x_1 + x_2 \ge 10\}$, để ý $\nabla f(x) = (x_1, 2x_2)^T$. Tại $x^0 = (10, 10)^T$, $\nabla f(x^0) = (10, 20)^T > 0$ nên bài toán con $\min \{10y_1 + 20y_2 \mid y_1,y_2\ge 0, y_1+y_2\ge 10\}$ vẫn có nghiệm hữu hạn tại $y^0 = (10, 0)^T$! Từ đó $d^0 = (0, -10)^T$ và $t_0 = 1 \implies x^1 = (10, 0)^T$.`,
        },
      ],
    },
  ],
};
