import { TheoryChapter } from './chapter1';

export const CHAPTER_3: TheoryChapter = {
  id: 'chapter-3',
  number: 3,
  title: 'Bài toán Tối ưu Không ràng buộc',
  subtitle: 'Chương 3 · Slide TS. Tạ Anh Sơn (Chuong_3_Bai_toan_toi_uu_khong_rang_buoc.pdf)',
  examWeight: '~20–25% điểm thi cuối kỳ (Điều kiện tối ưu + Gradient Exact/Armijo + Newton thuần túy)',
  labId: 'unconstrained-descent',
  labTitle: 'Lab 3: So sánh Gradient (Exact vs Armijo) và Newton thuần túy',
  overview: String.raw`Xét bài toán $\min \{f(x) \mid x \in \mathbb{R}^n\}$ với $f$ khả vi (hoặc khả vi hai lần). Chương 3 bao gồm: điều kiện tối ưu bậc 1 và bậc 2, lược đồ hướng giảm, **Thuật toán 3.1 (Gradient tìm chính xác theo tia)**, **Thuật toán 3.2 (Gradient quay lui Armijo với $m_1, \alpha$)**, **Thuật toán 3.4 (Newton thuần túy)** và 3 tốc độ hội tụ.`,
  sections: [
    {
      id: 'c3-s1',
      title: '3.1 Điều kiện tối ưu bậc nhất và bậc hai',
      summary: 'Điểm dừng, điều kiện cần/đủ cho hàm lồi và điều kiện ma trận Hessian.',
      blocks: [
        {
          kind: 'theorem',
          title: 'Điều kiện bậc nhất & Trường hợp hàm lồi (Định lý 1.1 – 1.2)',
          body: String.raw`- **(Điều kiện cần bậc nhất):** Nếu $f$ khả vi trên $\mathbb{R}^n$ và $x^*$ là cực tiểu địa phương của $\min_{x \in \mathbb{R}^n} f(x)$ thì $\nabla f(x^*) = 0$. Điểm thỏa $\nabla f(x^*) = 0$ gọi là **điểm dừng**.
- **(Hàm lồi):** Nếu $f$ lồi và khả vi trên $\mathbb{R}^n$, thì $x^*$ là nghiệm tối ưu **toàn cục** $\iff \nabla f(x^*) = 0$.`,
        },
        {
          kind: 'theorem',
          title: 'Điều kiện bậc hai (Định lý 1.3)',
          body: String.raw`Giả sử $f \in C^2(\mathbb{R}^n)$:
1. **(Điều kiện cần):** Nếu $x^*$ là cực tiểu địa phương thì $\nabla f(x^*) = 0$ và $\nabla^2 f(x^*) \succeq 0$ (nửa xác định dương).
2. **(Điều kiện đủ):** Nếu $\nabla f(x^*) = 0$ và $\nabla^2 f(x^*) \succ 0$ (xác định dương) thì $x^*$ là nghiệm **cực tiểu địa phương chặt**.`,
        },
        {
          kind: 'trap',
          title: 'Bẫy thi: Hessian nửa xác định dương chưa đủ kết luận cực tiểu!',
          body: String.raw`Nếu $\nabla f(x^*) = 0$ và $\nabla^2 f(x^*)$ chỉ nửa xác định dương (có $\lambda_i = 0$) hoặc bằng $0$, ta **không kết luận được ngay** từ điều kiện bậc 2! Ví dụ $f(x) = x^3$ có $f'(0) = 0, f''(0) = 0$ nhưng $0$ là điểm uốn; cần xét trực tiếp $f(x) - f(x^*)$ trong lân cận $x^*$ (như Đề NMTUK65 Câu 3).`,
        },
      ],
    },
    {
      id: 'c3-s2',
      title: '3.2 Lược đồ hướng giảm & Thuật toán Gradient (Exact & Armijo)',
      summary: 'Hai thủ tục chọn bước tk chuẩn HUST và bài toán so sánh ưu/nhược điểm.',
      blocks: [
        {
          kind: 'definition',
          title: 'Hướng giảm & Hướng giảm nhanh nhất (Mệnh đề 2.1 – 2.3)',
          body: String.raw`- Véc-tơ $d \in \mathbb{R}^n$ là **hướng giảm** của $f$ tại $x^0$ nếu $\exists \varepsilon > 0 : f(x^0 + td) < f(x^0)\;\forall t \in (0, \varepsilon)$.
- **Điều kiện đủ (Mệnh đề 2.1):** Với $f$ khả vi, nếu $\langle \nabla f(x^0), d \rangle < 0$ thì $d$ là hướng giảm tại $x^0$. (Nếu $f$ lồi khả vi thì đó là điều kiện cần và đủ.)
- **Hướng giảm nhanh nhất:** Trong các hướng đơn vị $\|d\| = 1$, $f$ giảm nhanh nhất theo hướng $d = -\frac{\nabla f(x^0)}{\|\nabla f(x^0)\|}$.`,
        },
        {
          kind: 'algorithm',
          title: 'Thuật toán 3.1: Gradient tìm chính xác theo tia (Exact Line Search)',
          body: String.raw`**Khởi đầu:** Chọn $\varepsilon > 0$, điểm xuất phát $x^0 \in \mathbb{R}^n$ ($\nabla f(x^0) \ne 0$), đặt $k := 0$.
**Bước lặp $k$:**
1. Tìm $t_k = \arg\min_{t \ge 0} \varphi_k(t)$ với $\varphi_k(t) = f\big(x^k - t\nabla f(x^k)\big)$, rồi đặt $x^{k+1} = x^k - t_k \nabla f(x^k)$.
2. Nếu $\|\nabla f(x^{k+1})\| < \varepsilon$ thì DỪNG, ngược lại tăng $k := k+1$.

**Công thức riêng cho hàm toàn phương lồi chặt** $f(x) = \frac{1}{2}x^T A x - b^T x + c$ ($A \succ 0$) với hướng giảm $d^k$:
$$t_k = -\frac{\langle A x^k - b,\; d^k \rangle}{(d^k)^T A d^k} = \frac{\|\nabla f(x^k)\|^2}{(\nabla f(x^k))^T A \nabla f(x^k)} \quad (\text{khi } d^k = -\nabla f(x^k)).$$`,
          detailsTitle: 'Tính chất trực giao kinh điển (IT1-K69 Câu 3)',
          detailsBody: String.raw`Ở bước tìm chính xác theo tia $t_k = \arg\min_{t \ge 0} f(x^k - t\nabla f(x^k)) > 0$, đạo hàm $\varphi_k'(t_k) = 0 \implies -\langle \nabla f(x^{k+1}), \nabla f(x^k) \rangle = 0$.
Do đó quỹ đạo Gradient tìm chính xác theo tia luôn tạo thành **đường gấp khúc vuông góc (zig-zag $90^\circ$)** trong mặt phẳng các đường mức!`,
        },
        {
          kind: 'algorithm',
          title: 'Thuật toán 3.2: Gradient với thủ tục quay lui Armijo',
          body: String.raw`**Tham số chuẩn HUST:** Chọn trước $m_1 \in (0, 1)$, $\alpha \in (0, 1)$ (thường $m_1 \in (0, 0.5)$, $\alpha = 0.5$), sai số $\varepsilon > 0$.
**Tại bước lặp $k$ (với $d^k = -\nabla f(x^k)$):**
1. Đặt $t_k := 1$.
2. Tính $x^{k+1} := x^k + t_k d^k$ và $f(x^{k+1})$.
3. **Kiểm tra điều kiện Armijo:** Nếu
$$f(x^{k+1}) \le f(x^k) + m_1 t_k \langle \nabla f(x^k), d^k \rangle = f(x^k) - m_1 t_k \|\nabla f(x^k)\|^2$$
thì **chấp nhận** $x^{k+1}$; ngược lại đặt $t_k := \alpha t_k$ và quay lại bước 2.
4. Nếu $\|\nabla f(x^{k+1})\| < \varepsilon$ thì DỪNG.`,
        },
        {
          kind: 'example',
          title: 'Trả lời câu hỏi lý thuyết Đề Toán Tin K65 Câu 3(iii): Exact vs Quay lui?',
          body: String.raw`**Hỏi:** Với bài toán hàm toàn phương lồi (hoặc tổng quát), nên chọn thủ tục tìm chính xác theo tia hay quay lui?
- **Nếu $f$ là hàm toàn phương lồi chặt** $\frac{1}{2}x^T A x + b^T x + c$: **Tìm chính xác theo tia** có công thức đóng giải tích $t_k = \frac{\|\nabla f(x^k)\|^2}{(\nabla f(x^k))^T A \nabla f(x^k)}$ tính cực nhanh và giảm mục tiêu tối đa dọc theo tia ở mỗi bước.
- **Nếu $f$ phi tuyến tổng quát (có hàm mũ, bậc cao, đa thức bậc $\ge 4$):** Giải chính xác $\min_{t \ge 0} \varphi_k(t)$ rất tốn chi phí (nhiều khi không giải được bằng công thức đóng), trong khi **thủ tục quay lui Armijo** chỉ cần đánh giá giá trị hàm hữu hạn lần mà vẫn đảm bảo hội tụ ($\|\nabla f(x^k)\| \to 0$ nếu $f$ bị chặn dưới và $\nabla f$ Lipschitz)!`,
        },
      ],
    },
    {
      id: 'c3-s3',
      title: '3.3 Thuật toán Newton thuần túy & Tốc độ hội tụ',
      summary: 'Phương trình Newton, chứng minh 1 bước với hàm toàn phương, 3 ưu điểm & 3 nhược điểm.',
      blocks: [
        {
          kind: 'algorithm',
          title: 'Thuật toán 3.4: Thuật toán Newton thuần túy (Pure Newton)',
          body: String.raw`Để giải $\min \{f(x) \mid x \in \mathbb{R}^n\}$ với $f \in C^2$:
- **Khởi đầu:** Chọn $x^0 \in \mathbb{R}^n$ đủ gần $x^*$, $\varepsilon > 0$.
- **Bước lặp $k$:**
  1. Giải hệ phương trình tuyến tính (**hệ phương trình Newton**) tìm hướng Newton $p^k$:
  $$\big[\nabla^2 f(x^k)\big]\, p^k = -\nabla f(x^k) \quad \big(\text{tức } p^k = -[\nabla^2 f(x^k)]^{-1} \nabla f(x^k)\big).$$
  2. Cập nhật $x^{k+1} := x^k + p^k$ (cỡ bước luôn bằng $1$).
  3. Nếu $\|\nabla f(x^{k+1})\| < \varepsilon$ thì DỪNG.`,
        },
        {
          kind: 'theorem',
          title: 'Tốc độ hội tụ & Định lý hội tụ Newton (Định lý 4.1 & Slide 32–33)',
          body: String.raw`Cho dãy $x^k \to x^*$:
- **Tuyến tính (Linear):** $\|x^{k+1}-x^*\| \le \gamma \|x^k - x^*\|$ với $\gamma \in [0, 1)$ (Gradient descent thường đạt tuyến tính).
- **Trên tuyến tính (Superlinear):** $\|x^{k+1}-x^*\| \le c_k \|x^k - x^*\|$ với $c_k \to 0$.
- **Bậc hai (Quadratic):** $\|x^{k+1}-x^*\| \le \gamma \|x^k - x^*\|^2$ với $\gamma > 0$.

**Ưu điểm của Newton thuần túy:**
1. Với hàm toàn phương $f(x) = \frac{1}{2}x^T A x - b^T x + c$ ($A$ đối xứng xác định dương), hội tụ đến nghiệm toàn cục sau **đúng $1$ vòng lặp**, bất kể $x^0$.
2. Nếu $x^0$ đủ gần điểm dừng $x^*$ và $\nabla^2 f$ liên tục Lipschitz, $\nabla^2 f(x^*) \succ 0$, dãy hội tụ rất nhanh với **tốc độ bậc hai**.

**Nhược điểm của Newton thuần túy:**
1. Nếu $\nabla^2 f(x^k)$ **suy biến** ($\det = 0$), $x^{k+1}$ không xác định được.
2. Nếu $\nabla^2 f(x^k)$ **không xác định dương**, hướng Newton $p^k$ không chắc là hướng giảm (có thể đi tới điểm yên ngựa hoặc cực đại!).
3. Chi phí tính và giải/lưu ma trận Hessian cấp $n \times n$ ($O(n^3)$ mỗi bước) rất tốn kém khi $n$ lớn.`,
        },
      ],
    },
  ],
};
