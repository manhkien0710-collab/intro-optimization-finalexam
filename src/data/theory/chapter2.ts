import { TheoryChapter } from './chapter1';

export const CHAPTER_2: TheoryChapter = {
  id: 'chapter-2',
  number: 2,
  title: 'Hàm lồi, Hình chiếu & Bài toán Quy hoạch Lồi',
  subtitle: 'Chương 2 · Giáo trình Nguyễn Thị Bạch Kim & Slide Tạ Anh Sơn',
  examWeight: '~10–15% điểm thi cuối kỳ (Tiêu chuẩn Hessian, Hình chiếu, Định lý lồi)',
  labId: 'convex-function-hessian',
  labTitle: 'Lab 2: Epigraph, Đường mức & Ma trận Hessian',
  overview: String.raw`Tính lồi là ranh giới giữa bài toán "dễ" và "khó" trong tối ưu: với bài toán tối ưu lồi, **mọi cực tiểu địa phương đều là cực tiểu toàn cục**. Chương này trình bày các tiêu chuẩn nhận biết hàm lồi (đặc biệt qua ma trận Hessian và tiêu chuẩn Sylvester), định lý cực trị và bài toán **Hình chiếu lên tập lồi**.`,
  sections: [
    {
      id: 'c2-s1',
      title: '2.1 Định nghĩa hàm lồi, Epigraph & Tập mức dưới',
      summary: 'Liên hệ giữa tính lồi của hàm số và tính lồi của các tập hợp gắn với nó.',
      blocks: [
        {
          kind: 'definition',
          title: 'Hàm lồi, Hàm lồi chặt & Hàm lõm',
          body: String.raw`Cho tập lồi $X \subseteq \mathbb{R}^n$ và hàm $f : X \to \mathbb{R}$.
- $f$ là **hàm lồi** trên $X$ nếu $\forall x^1, x^2 \in X, \forall \lambda \in [0, 1]$:
$$f\big(\lambda x^1 + (1-\lambda)x^2\big) \le \lambda f(x^1) + (1-\lambda) f(x^2).$$
- $f$ là **hàm lồi chặt** nếu dấu $<$ xảy ra với mọi $x^1 \ne x^2$ và $\lambda \in (0, 1)$.
- $f$ là **hàm lõm** trên $X$ $\iff -f$ là hàm lồi trên $X$.
- **Đồ thị trên (Epigraph):** $\operatorname{epi}(f) = \{(x, \mu) \in X \times \mathbb{R} \mid f(x) \le \mu\}$.
- **Tập mức dưới:** $\mathcal{L}_\alpha(f) = \{x \in X \mid f(x) \le \alpha\}$.`,
        },
        {
          kind: 'theorem',
          title: 'Đặc trưng qua Epigraph & Tập mức dưới (Đề GK & Bài tập Ch.2)',
          body: String.raw`1. $f$ là hàm lồi trên $X$ $\iff$ $\operatorname{epi}(f)$ là tập lồi trong $\mathbb{R}^{n+1}$ (tương tự, $f$ lõm $\iff \operatorname{hypo}(f)$ lồi).
2. Nếu $f$ là hàm lồi trên $X$ thì với mọi $\alpha \in \mathbb{R}$, tập mức dưới $\mathcal{L}_\alpha(f)$ là tập lồi.
*(Lưu ý: Điều ngược lại không đúng! Ví dụ $f(x) = x^3$ có mọi tập mức dưới $(-\infty, \sqrt[3]{\alpha}]$ đều lồi nhưng $f$ không lồi.)*`,
        },
      ],
    },
    {
      id: 'c2-s2',
      title: '2.2 Tiêu chuẩn bậc 1, bậc 2 (Ma trận Hessian) & Định thức con chính',
      summary: 'Công cụ thực hành số 1 để kiểm tra tính lồi của hàm khả vi trong mọi đề thi.',
      blocks: [
        {
          kind: 'theorem',
          title: 'Tiêu chuẩn bậc 1 & Tiêu chuẩn bậc 2 cho hàm khả vi',
          body: String.raw`Giả sử $X \subseteq \mathbb{R}^n$ là tập lồi mở (hoặc $f$ xác định trên tập mở chứa $X$).
- **(Bậc 1):** Với $f$ khả vi trên $X$:
  $f$ lồi trên $X \iff f(y) \ge f(x) + \langle \nabla f(x), y - x \rangle\;\forall x, y \in X$.
- **(Bậc 2):** Với $f \in C^2(X)$:
  - $f$ lồi trên $X \iff$ ma trận Hessian $\nabla^2 f(x)$ **nửa xác định dương** ($\succeq 0$) tại mọi $x \in X$.
  - Nếu $\nabla^2 f(x)$ **xác định dương** ($\succ 0$) tại mọi $x \in X$ thì $f$ là **hàm lồi chặt** trên $X$.
  *(Chú ý: chiều ngược lại của lồi chặt không luôn đúng ở điểm cô lập, ví dụ $f(x) = x^4$ lồi chặt nhưng $f''(0) = 0$.)*`,
        },
        {
          kind: 'algorithm',
          title: 'Tiêu chuẩn Sylvester kiểm tra Ma trận xác định dương / nửa xác định dương',
          body: String.raw`Cho ma trận đối xứng $H = (h_{ij}) \in \mathbb{R}^{n \times n}$. Ký hiệu $\Delta_k$ là **định thức con chính dẫn đầu** cấp $k$ ($k = 1, \dots, n$):
- $H \succ 0$ (xác định dương) $\iff \Delta_1 > 0, \Delta_2 > 0, \dots, \Delta_n > 0$.
- $H \prec 0$ (xác định âm) $\iff (-1)^k \Delta_k > 0$ ($\Delta_1 < 0, \Delta_2 > 0, \Delta_3 < 0, \dots$).
- $H \succeq 0$ (nửa xác định dương) $\iff$ **mọi định thức con chính** (không chỉ dẫn đầu!) đều $\ge 0$ (hoặc mọi giá trị riêng $\lambda_i \ge 0$).`,
          detailsTitle: 'Ví dụ đề Toán Tin K65 Câu 3: Kiểm tra hàm 3 biến có tham số α',
          detailsBody: String.raw`Xét $f(x_1,x_2,x_3) = 3\alpha x_1^2 + 4x_1x_2 + 4x_2^2 + 2x_1x_3 + 4x_2x_3 + x_3^2$:
Ma trận Hessian $H = \begin{pmatrix} 6\alpha & 4 & 2 \\ 4 & 8 & 4 \\ 2 & 4 & 2 \end{pmatrix}$.
Tính các định thức con chính dẫn đầu (hoặc xét trực tiếp biến đổi dạng toàn phương):
- Với $x = (0, 1, -2)^T$: $x^T H x = 8(1) + 2(4) - 16 = 0$, nhưng chú ý dòng 2 và dòng 3 tỉ lệ ($[4, 8, 4] = 2 \cdot [2, 4, 2]$) nên $\det(H) = 0$ luôn!
- Ta nhóm bình phương: $f(x) = (2x_2 + x_3)^2 + \dots$ Thực chất $H$ có các định thức con chính cấp 2 là $48\alpha - 16$ và $12\alpha - 4$, cấp 1 là $6\alpha, 8, 2$: với $\alpha \ge \frac{1}{3}$ thì $3\alpha x_1^2 + \dots = (3\alpha - 1)x_1^2 + (x_1 + 2x_2 + x_3)^2 \ge 0 \implies H \succeq 0 \implies f$ là **hàm lồi**! Với $\alpha < \frac{1}{3}$, tại $(1, -\frac{1}{2}, 0)^T$ cho $f < 0 \implies$ không lồi không lõm!`,
        },
        {
          kind: 'theorem',
          title: 'Các phép toán bảo toàn hàm lồi',
          body: String.raw`- Tổ hợp tuyến tính không âm: $\sum_{i=1}^m \alpha_i f_i(x)$ với $\alpha_i \ge 0, f_i$ lồi là hàm lồi.
- Bao trên từng điểm: $g(x) = \sup_{i \in I} f_i(x)$ với $f_i$ lồi là hàm lồi.
- Hợp thành với ánh xạ afin: $g(x) = f(Ax + b)$ lồi nếu $f$ lồi.
- Tổng quát của $f(x) = \frac{1}{2}x^T A x + b^T x + c$: lồi $\iff A \succeq 0$; lồi chặt $\iff A \succ 0$.`,
        },
      ],
    },
    {
      id: 'c2-s3',
      title: '2.3 Bài toán Quy hoạch lồi & Định lý Hình chiếu',
      summary: 'Hai kết quả thường xuyên xuất hiện ở Câu 1–3 trong mọi đề thi cuối kỳ HUST.',
      blocks: [
        {
          kind: 'theorem',
          title: 'Định lý cơ bản của Quy hoạch lồi (Đề GK 2026.1 Câu 1)',
          body: String.raw`Xét bài toán tối ưu lồi $\min \{f(x) \mid x \in D\}$ với $D$ là tập lồi và $f$ là hàm lồi trên $D$.
1. Mọi nghiệm tối ưu **địa phương** đều là nghiệm tối ưu **toàn cục**.
2. Tập hợp các nghiệm tối ưu toàn cục $X^*$ là một **tập lồi**.
3. Nếu $f$ là hàm **lồi chặt** trên $D$ thì nghiệm tối ưu toàn cục (nếu tồn tại) là **duy nhất**.`,
          detailsTitle: 'Chứng minh ý 1 (3 dòng ăn trọn điểm Đề GK 2026.1 Câu 1)',
          detailsBody: String.raw`Giả sử $x^0 \in D$ là cực tiểu địa phương, tức tồn tại $r > 0$ sao cho $f(x^0) \le f(z)\;\forall z \in D \cap B(x^0, r)$.
Lấy $x \in D$ bất kỳ khác $x^0$. Vì $D$ lồi nên với mọi $\lambda \in (0, 1)$, điểm $z_\lambda = (1-\lambda)x^0 + \lambda x = x^0 + \lambda(x - x^0) \in D$.
Chọn $\lambda \in (0, 1)$ đủ nhỏ sao cho $\lambda \|x - x^0\| < r$, khi đó $z_\lambda \in D \cap B(x^0, r)$, nên:
$$f(x^0) \le f(z_\lambda) = f\big((1-\lambda)x^0 + \lambda x\big) \le (1-\lambda)f(x^0) + \lambda f(x).$$
Rút gọn $\lambda f(x^0) \le \lambda f(x)$ và chia $\lambda > 0$ được $f(x^0) \le f(x)\;\forall x \in D$. Vậy $x^0$ là nghiệm tối ưu toàn cục.`,
        },
        {
          kind: 'theorem',
          title: 'Cực đại hàm lồi trên tập lồi compact (IT1-K69 Câu 1)',
          body: String.raw`Nếu $f : \mathbb{R}^n \to \mathbb{R}$ là hàm lồi liên tục và $X \subset \mathbb{R}^n$ là tập lồi compact khác rỗng thì bài toán $\max \{f(x) \mid x \in X\}$ có ít nhất một nghiệm tối ưu đạt tại một **điểm cực biên** của $X$.
*(Đặc biệt áp dụng cho $f(x) = \|x\|^2 + \beta$ trong đề IT1-K69 ngày 04/02/2026!)*`,
          detailsTitle: 'Chứng minh mẫu chuẩn Đề IT1-K69 Câu 1',
          detailsBody: String.raw`1. Vì $X$ compact khác rỗng và $f$ liên tục, theo Weierstrass tập nghiệm tối ưu $S = \arg\max_{x \in X} f(x)$ khác rỗng và đóng, bị chặn nên $S$ cũng compact.
2. Trong các điểm của $S$, xét một điểm cực biên của $S$ (hoặc sử dụng Định lý Krein–Milman / Minkowksi: mọi điểm thuộc tập lồi compact $X$ là tổ hợp lồi của các điểm cực biên $e^1, \dots, e^k$ của $X$ — cụ thể lấy $x^* \in S$ có chuẩn Euclid $\|x^*\|$ lớn nhất trên $S$, hoặc trực tiếp chứng minh điểm cực biên của $S$ cũng là điểm cực biên của $X$? *Lưu ý*: $S$ chưa chắc lồi khi lấy $\max f$, nên ta dùng cách an toàn nhất cho $\mathbb{R}^n$!).
3. **Cách chứng minh chắc chắn cho mọi $f$ lồi (không giả sử $S$ lồi):** Lấy $x^* \in S$. Vì $X \subset \mathbb{R}^n$ là tập lồi compact nên theo **Định lý Carathéodory / Minkowski**, $x^*$ biểu diễn được thành tổ hợp lồi của các điểm cực biên $e^1, \dots, e^m$ của $X$: $x^* = \sum_{i=1}^m \lambda_i e^i$ ($\lambda_i > 0, \sum \lambda_i = 1$).
4. Do $f$ lồi trên $X$ (bất đẳng thức Jensen): $f(x^*) = f\left(\sum_{i=1}^m \lambda_i e^i\right) \le \sum_{i=1}^m \lambda_i f(e^i) \le \sum_{i=1}^m \lambda_i f(x^*) = f(x^*)$.
Dấu bằng buộc $f(e^i) = f(x^*)$ với mọi $i$. Vậy ít nhất một (thực ra mọi) điểm cực biên $e^i$ trong biểu diễn này là nghiệm tối ưu của $\max_{x \in X} f(x)$!`,
        },
        {
          kind: 'theorem',
          title: 'Định lý Hình chiếu lên tập lồi đóng (IT1-K67 Câu 3)',
          body: String.raw`Cho tập lồi đóng khác rỗng $C \subset \mathbb{R}^n$ và $z \in \mathbb{R}^n$.
1. Tồn tại **duy nhất** điểm $P_C(z) \in C$ sao cho $\|P_C(z) - z\| = \min_{x \in C} \|x - z\|$.
2. **Đặc trưng góc tù (Bất đẳng thức biến phân cho hình chiếu):**
$$y^* = P_C(z) \iff y^* \in C \text{ và } \langle z - y^*, x - y^* \rangle \le 0 \quad \forall x \in C.$$`,
        },
      ],
    },
  ],
};
