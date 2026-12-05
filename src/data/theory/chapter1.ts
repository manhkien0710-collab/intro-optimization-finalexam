import { TheoremBlock } from '../../components/TheoremCard';

export interface TheorySection {
  id: string;
  title: string;
  summary: string;
  blocks: TheoremBlock[];
}

export interface TheoryChapter {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  examWeight: string;
  labId: string;
  labTitle: string;
  overview: string;
  sections: TheorySection[];
}

export const CHAPTER_1: TheoryChapter = {
  id: 'chapter-1',
  number: 1,
  title: 'Bài toán Tối ưu, Tập lồi & Tập lồi Đa diện',
  subtitle: 'Chương 0 & Chương 1 · Giáo trình Nguyễn Thị Bạch Kim & Slide Tạ Anh Sơn',
  examWeight: '~10–15% điểm thi cuối kỳ (Câu chứng minh lý thuyết + lập mô hình)',
  labId: 'convex-projection',
  labTitle: 'Lab 1: Tập lồi, Đỉnh & Siêu phẳng tựa',
  overview: String.raw`Chương mở đầu cung cấp ngôn ngữ toán học chung cho toàn bộ môn học: phát biểu bài toán tối ưu tổng quát $\min\{f(x) \mid x \in D\}$, phân tích điều kiện tồn tại nghiệm tối ưu (Weierstrass & tính bậc cưỡng), và nền tảng hình học của **tập lồi**, **điểm cực biên**, **tập lồi đa diện** và **diện**.`,
  sections: [
    {
      id: 'c1-s1',
      title: '1.1 Bài toán tối ưu & Điều kiện tồn tại nghiệm',
      summary: 'Khái niệm nghiệm toàn cục, địa phương và hai điều kiện kinh điển bảo đảm bài toán có nghiệm.',
      blocks: [
        {
          kind: 'definition',
          title: 'Bài toán tối ưu & Nghiệm tối ưu',
          body: String.raw`Bài toán tối ưu tổng quát có dạng:
$$\min \{f(x) \mid x \in D\} \quad (P)$$
trong đó $D \subseteq \mathbb{R}^n$ là **tập chấp nhận được** và $f : \mathbb{R}^n \to \mathbb{R}$ là **hàm mục tiêu**.
- Điểm $x^* \in D$ là **nghiệm tối ưu toàn cục** nếu $f(x^*) \le f(x)\;\forall x \in D$.
- Điểm $x^* \in D$ là **nghiệm tối ưu địa phương** nếu tồn tại $\varepsilon > 0$ sao cho $f(x^*) \le f(x)\;\forall x \in D \cap B(x^*, \varepsilon)$.
- Tập giá trị $f(D)$ có thể rơi vào 3 trường hợp: có nghiệm tối ưu, **vô nghiệm** ($D = \varnothing$), hoặc **không bị chặn** ($\inf_{x \in D} f(x) = -\infty$, hay cận dưới đúng không đạt được trên $D$).`,
        },
        {
          kind: 'theorem',
          title: 'Định lý Weierstrass & Hàm bậc cưỡng (Coercive)',
          body: String.raw`1. **(Định lý Weierstrass):** Nếu $D \subset \mathbb{R}^n$ là tập **compact** (đóng và bị chặn) khác rỗng và $f$ **liên tục** trên $D$ thì bài toán $(P)$ luôn có nghiệm tối ưu toàn cục.
2. **(Mở rộng cho tập đóng không bị chặn):** Nếu $D \subset \mathbb{R}^n$ đóng khác rỗng, $f$ liên tục và có tập mức dưới $\mathcal{L}_\alpha(f) \cap D = \{x \in D \mid f(x) \le \alpha\}$ khác rỗng và bị chặn với một $\alpha \in \mathbb{R}$ nào đó (đặc biệt khi $f$ **bậc cưỡng**: $\lim_{\|x\| \to \infty, x \in D} f(x) = +\infty$), thì $(P)$ luôn có nghiệm tối ưu toàn cục.`,
          detailsTitle: 'Cách trình bày trong đề thi (IT1-K68 Câu 4, NMTUK65)',
          detailsBody: String.raw`Khi gặp câu hỏi *"Không cần giải hãy cho biết bài toán có nghiệm tối ưu không và vì sao?"* trong đề thi HUST:
- **Nếu $D$ bị chặn:** Kiểm tra $D$ đóng (tập xác định bởi các bất đẳng thức $\le$ của hàm liên tục), bị chặn (nằm trong một hình cầu hay hộp chữ nhật), khác rỗng (chỉ ra 1 điểm thuộc $D$) và $f$ liên tục $\implies$ có nghiệm theo **Weierstrass**.
- **Nếu $D$ không bị chặn (vd $x_1, x_2 \ge 0, x_1+x_2 \ge 1$):** Chọn $x^0 \in D$, đặt $\alpha = f(x^0)$, chứng minh tập mức dưới $D_\alpha = \{x \in D \mid f(x) \le \alpha\}$ đóng, khác rỗng và bị chặn (hoặc chứng minh $f(x) \to +\infty$ khi $\|x\| \to +\infty$) $\implies$ quy về Weierstrass trên $D_\alpha$ compact!`,
        },
        {
          kind: 'trap',
          title: 'Bẫy thi hay gặp: Tập mở hoặc hàm không đạt cận dưới',
          body: String.raw`- Cho $\min \{e^x \mid x \in \mathbb{R}\}$: $f(x) > 0$ bị chặn dưới bởi $0$, tập $D = \mathbb{R}$ đóng khác rỗng, nhưng $\inf e^x = 0$ không đạt được tại bất kỳ $x \in \mathbb{R}$ nào $\implies$ **không có nghiệm tối ưu**!
- Cho $\min \{x \mid x \in (0, 1)\}$: $D$ bị chặn nhưng **không đóng** $\implies$ không có nghiệm tối ưu!`,
        },
      ],
    },
    {
      id: 'c1-s2',
      title: '1.2 Tập afin, Tập lồi, Bao lồi & Điểm cực biên',
      summary: 'Định nghĩa hình học cốt lõi của giải tích lồi và đặc trưng điểm cực biên.',
      blocks: [
        {
          kind: 'definition',
          title: 'Tập afin, Tập lồi & Tổ hợp lồi',
          body: String.raw`- Tập $M \subseteq \mathbb{R}^n$ là **tập afin** nếu với mọi $x^1, x^2 \in M$ và mọi $\lambda \in \mathbb{R}$, ta có $\lambda x^1 + (1-\lambda) x^2 \in M$ (chứa cả đường thẳng qua hai điểm).
- Tập $C \subseteq \mathbb{R}^n$ là **tập lồi** nếu với mọi $x^1, x^2 \in C$ và mọi $\lambda \in [0, 1]$, ta có $\lambda x^1 + (1-\lambda) x^2 \in C$ (chứa cả đoạn thẳng nối hai điểm).
- **Bao lồi** $\operatorname{conv}(E)$ là tập lồi nhỏ nhất chứa $E$, bằng tập tất cả các tổ hợp lồi $\sum_{i=1}^k \lambda_i x^i$ với $\lambda_i \ge 0, \sum \lambda_i = 1, x^i \in E$.`,
        },
        {
          kind: 'definition',
          title: 'Điểm cực biên (Extreme Point) — Câu 1 Đề IT1-K69',
          body: String.raw`Cho tập lồi $X \subset \mathbb{R}^n$. Điểm $x^0 \in X$ được gọi là **điểm cực biên** của $X$ nếu nó không nằm trong phần trong của bất kỳ đoạn thẳng nào nằm hoàn toàn trong $X$; tức là:
$$\forall x^1, x^2 \in X,\; \forall \lambda \in (0, 1):\; x^0 = \lambda x^1 + (1-\lambda)x^2 \implies x^1 = x^2 = x^0.$$
Tương đương: tập $X \setminus \{x^0\}$ vẫn là tập lồi.`,
        },
        {
          kind: 'theorem',
          title: 'Các phép toán bảo toàn tính lồi',
          body: String.raw`1. Giao của một họ tùy ý (hữu hạn hoặc vô hạn) các tập lồi là một tập lồi.
2. Tổng Minkowski $A + B = \{a + b \mid a \in A, b \in B\}$, hiệu $A - B$, và tích $\alpha A$ với $A, B$ lồi đều là tập lồi.
3. Ảnh và nghịch ảnh của tập lồi qua ánh xạ afin $T(x) = Ax + b$ đều là tập lồi.`,
        },
      ],
    },
    {
      id: 'c1-s3',
      title: '1.3 Siêu phẳng, Nón, Tập lồi Đa diện & Diện',
      summary: 'Nền tảng lý thuyết cho Quy hoạch tuyến tính: đa diện, đỉnh, phương lùi xa và diện.',
      blocks: [
        {
          kind: 'definition',
          title: 'Tập lồi đa diện, Diện (Face) & Đỉnh',
          body: String.raw`- **Siêu phẳng:** $H = \{x \in \mathbb{R}^n \mid \langle p, x \rangle = \alpha\}$ với $p \ne 0$.
- **Tập lồi đa diện:** Giao của hữu hạn các nửa không gian đóng: $P = \{x \in \mathbb{R}^n \mid Ax \le b\}$.
- **Phương lùi xa:** Với $D \subset \mathbb{R}^n$ lồi khác rỗng, $d \ne 0$ là **phương lùi xa** của $D$ nếu $x + td \in D\;\forall x \in D, \forall t \ge 0$. Tập lồi đóng $D$ bị chặn $\iff$ không có phương lùi xa nào.
- **Diện (Face):** Tập con khác rỗng $F \subset D$ là một **diện** của tập lồi $D$ nếu hễ $x, y \in D$ và $\exists \lambda \in (0, 1)$ sao cho $\lambda x + (1-\lambda)y \in F$ thì $x, y \in F$.
- **Đỉnh** của tập lồi đa diện $P$ chính là diện $0$-chiều (điểm cực biên của $P$).`,
        },
        {
          kind: 'theorem',
          title: 'Định lý Cực trị trên Tập lồi Đa diện & Đỉnh kề (IT1-K68 C3, CNTT-K66 C4)',
          body: String.raw`1. Một điểm $x^0 \in D = \{x \mid Ax = b, x \ge 0\}$ là **đỉnh** của $D$ $\iff$ hệ các cột $\{A_j \mid j \in J(x^0)\}$ với $J(x^0) = \{j : x^0_j > 0\}$ độc lập tuyến tính (tức $x^0$ là một **phương án cực biên**).
2. Nếu bài toán $\max\{\langle d, x \rangle \mid x \in M\}$ ($M$ đa diện khác rỗng) có nghiệm tối ưu thì tập nghiệm tối ưu $F = \arg\max_{x \in M} \langle d, x \rangle$ là một **diện** của $M$; hơn nữa nếu $M$ có ít nhất một đỉnh thì tồn tại nghiệm tối ưu là **đỉnh** của $M$.
3. Nếu đỉnh $u_0$ của đa diện bị chặn $M$ thỏa mãn $\langle d, u_0 \rangle \ge \langle d, u_i \rangle$ với mọi đỉnh kề $u_1, \dots, u_h$ của $u_0$, thì $u_0$ là nghiệm tối ưu toàn cục.`,
          detailsTitle: 'Chứng minh mẫu chuẩn Đề IT1-K68 Câu 3 & GK 2026.1 Câu 2',
          detailsBody: String.raw`- **Tập nghiệm $F = \arg\max_{x \in M} \langle d, x \rangle$ là một diện:** Giả sử $x, y \in M$ và $z = \lambda x + (1-\lambda) y \in F$ với $\lambda \in (0, 1)$. Khi đó $\langle d, x \rangle \le v^*$ và $\langle d, y \rangle \le v^*$ (với $v^*$ là giá trị tối ưu). Nhưng $v^* = \langle d, z \rangle = \lambda \langle d, x \rangle + (1-\lambda) \langle d, y \rangle$. Vì $\lambda > 0$ và $1-\lambda > 0$, đẳng thức buộc $\langle d, x \rangle = \langle d, y \rangle = v^*$, tức $x, y \in F$. Vậy $F$ là một diện của $M$!
- **Chú ý cho Đề GK 2026.1 Câu 2:** Với $g(x) = \|Bx - c\|^2$ (là hàm **lồi**), cực đại $\max_{x \in D} g(x)$ vẫn có tập nghiệm là hợp của các diện hoặc nếu $g$ lồi chặt thì đạt tại đỉnh — nhưng đề GK 2026.1 phát biểu tập nghiệm tối ưu của $\max \{g(x) \mid x \in D\}$ là một diện của $D$: dùng tính lồi nghiêm ngặt theo ảnh $Bx$ (khi $g(z) = \lambda g(x) + (1-\lambda)g(y)$ hay với $g(x) = \|Bx-c\|^2$, giả sử $\lambda x+(1-\lambda)y \in \arg\max g$ suy ra $g(\lambda x+(1-\lambda)y) \le \lambda g(x)+(1-\lambda)g(y) \le M^* \implies g(x)=g(y)=M^*$) ta suy ra ngay $x, y$ đều thuộc tập nghiệm tối ưu!`,
        },
      ],
    },
  ],
};
