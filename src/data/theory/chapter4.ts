import { TheoryChapter } from './chapter1';

export const CHAPTER_4: TheoryChapter = {
  id: 'chapter-4',
  number: 4,
  title: 'Quy hoạch Tuyến tính, Đơn hình & Đối ngẫu',
  subtitle: 'Chương 1 (QHTT) · Slide TS. Tạ Anh Sơn (Chuong_1_QHTT_v0.pdf) & Nhánh cận',
  examWeight: '~30% điểm thi cuối kỳ (Câu 3.0–4.0đ gần như 100% xuất hiện)',
  labId: 'lp-simplex',
  labTitle: 'Lab 4: QHTT Hình học 2 biến & Bảng Đơn hình Hai Pha HUST',
  overview: String.raw`Phần Quy hoạch tuyến tính (QHTT) chiếm tỷ trọng điểm lớn nhất trong đề thi cuối kỳ MI3052. Bạn cần nắm vững: chuyển dạng chính tắc, giải hình học 2 biến, lập bảng **Đơn hình & Đơn hình Hai Pha chuẩn ký hiệu HUST** ($\Delta_k = \sum_{j \in J_B} z_{jk} c_j - c_k$), **Bảng lập bài toán Đối ngẫu**, **Định lý Độ lệch bù** và kỹ thuật **Nhánh cận (0–1)**.`,
  sections: [
    {
      id: 'c4-s1',
      title: '4.1 Mô hình hóa, Dạng chính tắc & Phương pháp hình học 2 biến',
      summary: 'Quy tắc chuẩn hóa mọi bài toán QHTT về dạng min Ax = b, b ≥ 0, x ≥ 0.',
      blocks: [
        {
          kind: 'definition',
          title: 'Dạng chính tắc chuẩn HUST',
          body: String.raw`$$\min f(x) = \langle c, x \rangle \quad \text{v.đ.k.} \quad Ax = b,\; x \ge 0 \quad (b \ge 0).$$
**Quy tắc chuyển về dạng chính tắc:**
1. Nếu $\max \langle c, x \rangle \implies$ đổi thành $\min \langle -c, x \rangle$ (hoặc giữ dấu nhưng đảo chiều $\Delta_k$ — an toàn nhất trong thi cử là chuyển về $\min$).
2. Nếu vế phải $b_i < 0 \implies$ nhân cả hai vế của ràng buộc $i$ với $-1$ (nhớ đổi chiều $\le \leftrightarrow \ge$).
3. Ràng buộc $\le b_i$: **cộng thêm** biến phụ $x_{n+k} \ge 0$ (hệ số mục tiêu $0$).
4. Ràng buộc $\ge b_i$: **trừ đi** biến phụ $x_{n+k} \ge 0$ (hệ số mục tiêu $0$).
5. Biến $x_j \le 0$: đặt $x_j' = -x_j \ge 0$; biến $x_j$ tự do: đặt $x_j = x_j^+ - x_j^-$ ($x_j^+, x_j^- \ge 0$).`,
        },
        {
          kind: 'algorithm',
          title: 'Giải QHTT 2 biến bằng phương pháp hình học (IT1-K68 Câu 2, CNTT-K66 Câu 2)',
          body: String.raw`1. Vẽ từng đường thẳng biên $a_{i1} x_1 + a_{i2} x_2 = b_i$ trên mặt phẳng $Ox_1 x_2$ và gạch bỏ nửa mặt phẳng không thỏa mãn bất đẳng thức để xác định **miền chấp nhận được $D$**.
2. Nếu $D$ bị chặn khác rỗng: liệt kê tọa độ **tất cả các đỉnh** của đa giác $D$ bằng cách giải hệ giao hai đường biên, rồi tính giá trị $f(x)$ tại từng đỉnh (hoặc tịnh tiến đường mức $\langle c, x \rangle = z$ theo hướng $+c$ cho bài toán $\max$, hướng $-c$ cho bài toán $\min$).
3. Đỉnh cuối cùng đường mức còn chạm vào $D$ chính là **nghiệm tối ưu** (nếu đường mức song song một cạnh ngoài cùng thì **cả đoạn thẳng nối hai đỉnh đó** đều là nghiệm tối ưu — vô số nghiệm).`,
        },
      ],
    },
    {
      id: 'c4-s2',
      title: '4.2 Thuật toán Đơn hình & Đơn hình Hai Pha (Chuẩn ký hiệu HUST)',
      summary: 'Phải thuộc chính xác dấu ước lượng Δ_k của giáo trình SAMI-HUST.',
      blocks: [
        {
          kind: 'algorithm',
          title: 'Quy tắc Bảng Đơn hình chuẩn HUST (Bài toán min Ax = b, x ≥ 0)',
          body: String.raw`Ký hiệu cơ sở hiện tại $J_B$ gồm $m$ chỉ số tương ứng các cột đơn vị của bảng:
- **Ước lượng tại cột $k$:**
$$\Delta_k = \sum_{i=1}^{m} c_{B_i} z_{ik} - c_k \quad (\text{với } k \in J_B \text{ thì luôn có } \Delta_k = 0).$$
- **Bước 1 (Kiểm tra tối ưu):** Nếu $\Delta_k \le 0$ với mọi $k \notin J_B \implies$ **DỪNG, phương án hiện tại là TỐI ƯU**.
- **Bước 2 (Kiểm tra không bị chặn):** Nếu $\exists k \notin J_B$ sao cho $\Delta_k > 0$ và $z_{ik} \le 0\;\forall i = 1, \dots, m \implies$ **DỪNG, bài toán KHÔNG BỊ CHẶN dưới** (không có nghiệm tối ưu hữu hạn).
- **Bước 3 (Chọn phần tử chính):**
  - **Cột quay $s$:** Chọn $\Delta_s = \max \{\Delta_k \mid \Delta_k > 0\}$.
  - **Dòng quay $r$:** Với các dòng có $z_{is} > 0$, tính $\theta_i = \frac{x_{B_i}}{z_{is}}$ và chọn $\theta_r = \min \{\theta_i \mid z_{is} > 0\}$. Phần tử chính là $z_{rs} > 0$.
- **Bước 4 (Biến đổi Gauss–Jordan):**
  - Đưa $A_s$ vào thay $A_{B_r}$ (cập nhật $c_{B_r} \leftarrow c_s$).
  - $\text{Dòng } r \text{ mới} = \frac{\text{Dòng } r \text{ cũ}}{z_{rs}}$; với $i \ne r$: $\text{Dòng } i \text{ mới} = \text{Dòng } i \text{ cũ} - z_{is} \cdot (\text{Dòng } r \text{ mới})$.`,
        },
        {
          kind: 'algorithm',
          title: 'Thuật toán Đơn hình Hai Pha (IT1-K69 Câu 4, IT1-K67 Câu 2, NMTUK65 Câu 2)',
          body: String.raw`- **Khi nào cần Pha I?** Khi hệ $Ax = b$ ($b \ge 0$) sau khi đã cộng/trừ biến phụ vẫn còn các dòng **chưa có cột véc-tơ đơn vị $+e_i$** (thường do ràng buộc $=$ hoặc $\ge$). Ta **chỉ thêm biến giả $x_{g_j} \ge 0$ vào các dòng thiếu véc-tơ đơn vị**.
- **Pha I:** Giải bài toán phụ $\min w = \sum x_{g_j}$ trên cùng hệ ràng buộc (mọi biến gốc/phụ có chi phí $0$, mỗi biến giả có chi phí $1$).
  - *Quy tắc gọn bảng HUST:* Hễ biến giả nào được đưa ra khỏi cơ sở trong Pha I thì **gạch bỏ luôn cột của biến giả đó** ở các bảng tiếp theo!
  - Nếu Pha I kết thúc với $w^* > 0 \implies$ **Bài toán ban đầu VÔ NGHIỆM** (kết luận ngay!).
  - Nếu Pha I kết thúc với $w^* = 0$ (không còn biến giả nào dương trong cơ sở) $\implies$ thu được một **phương án cực biên (PACB) $\hat{x}$** của bài toán gốc!
- **Pha II:** Bỏ toàn bộ các cột biến giả, khôi phục hàng hệ số mục tiêu gốc $c$, tính lại $\Delta_k$ và tiếp tục chạy Đơn hình từ $\hat{x}$ cho đến khi tối ưu hoặc không bị chặn.`,
        },
        {
          kind: 'trap',
          title: 'Lưu ý cực quan trọng: Đừng nhầm dấu Δ_k với giáo trình nước ngoài!',
          body: String.raw`Một số sách tiếng Anh định nghĩa reduced cost $\bar{c}_k = c_k - c_B^T B^{-1} A_k = -\Delta_k$ nên tiêu chuẩn dừng là $\bar{c}_k \ge 0$. Ở **HUST (Slide thầy Tạ Anh Sơn & sách cô Bạch Kim)**, ký hiệu luôn là $\Delta_k = \sum c_{B_i} z_{ik} - c_k$ cho bài toán **min**: **tối ưu khi mọi $\Delta_k \le 0$**, chọn vào cơ sở cột có **$\Delta_s > 0$ lớn nhất**! Hãy kiểm tra lại công thức $\Delta_k$ ngay trên đầu nháp trước khi kẻ bảng.`,
        },
      ],
    },
    {
      id: 'c4-s3',
      title: '4.3 Lý thuyết Đối ngẫu, Định lý Độ lệch bù & Nhánh cận',
      summary: 'Cấu trúc đề thi ưa thích nhất của HUST: Pha I + Độ lệch bù + Đối ngẫu.',
      blocks: [
        {
          kind: 'theorem',
          title: 'Bảng chuyển đổi Cặp bài toán Đối ngẫu chuẩn HUST (Slide 112/126)',
          body: String.raw`Cho bài toán gốc $(P)$ dạng $\min f(x) = \langle c, x \rangle$ và bài toán đối ngẫu $(D)$ dạng $\max w(y) = \langle b, y \rangle$:

| Thành phần ở gốc $(P): \min \langle c, x \rangle$ | Thành phần tương ứng ở đối ngẫu $(D): \max \langle b, y \rangle$ |
|---|---|
| Ràng buộc $i$: $\langle a^i, x \rangle = b_i$ | Biến $y_i$ **tự do** |
| Ràng buộc $i$: $\langle a^i, x \rangle \le b_i$ | Biến $y_i \le 0$ |
| Ràng buộc $i$: $\langle a^i, x \rangle \ge b_i$ | Biến $y_i \ge 0$ |
| Biến $x_j \ge 0$ | Ràng buộc $j$: $\langle A_j, y \rangle \le c_j$ |
| Biến $x_j \le 0$ | Ràng buộc $j$: $\langle A_j, y \rangle \ge c_j$ |
| Biến $x_j$ **tự do** | Ràng buộc $j$: $\langle A_j, y \rangle = c_j$ |

*(Nếu gốc $(P)$ viết dưới dạng $\max \langle c, x \rangle$, thì đối ngẫu $(D)$ là $\min \langle b, y \rangle$ với các quy tắc đối xứng: $\le b_i \leftrightarrow y_i \ge 0$, $\ge b_i \leftrightarrow y_i \le 0$, $x_j \ge 0 \leftrightarrow \langle A_j, y \rangle \ge c_j$, $x_j \le 0 \leftrightarrow \langle A_j, y \rangle \le c_j$, dấu $=$ luôn ứng với biến tự do.)*`,
        },
        {
          kind: 'theorem',
          title: 'Ba Định lý Đối ngẫu & Định lý Độ lệch bù (Complementary Slackness)',
          body: String.raw`1. **(Đối ngẫu yếu):** Với mọi PACD $x$ của $(P): \min \langle c,x\rangle$ và $y$ của $(D): \max \langle b,y\rangle$, luôn có $\langle c, x \rangle \ge \langle b, y \rangle$.
   - *Hệ quả:* Nếu $(P)$ không bị chặn dưới $\implies (D)$ vô nghiệm; nếu $(D)$ không bị chặn trên $\implies (P)$ vô nghiệm.
2. **(Đối ngẫu mạnh):** $(P)$ có nghiệm tối ưu $\iff (D)$ có nghiệm tối ưu, và khi đó $\langle c, x^* \rangle = \langle b, y^* \rangle$.
3. **(Định lý Độ lệch bù):** Cặp phương án chấp nhận được $(x^*, y^*)$ là tối ưu khi và chỉ khi đồng thời thỏa mãn hai nhóm điều kiện:
   - $y_i^* \cdot \big(b_i - \langle a^i, x^* \rangle\big) = 0 \quad \forall i = 1, \dots, m$ (nếu ràng buộc thứ $i$ của $(P)$ là bất đẳng thức chặt $< b_i$ hoặc $> b_i$ thì $y_i^* = 0$).
   - $x_j^* \cdot \big(c_j - \langle A_j, y^* \rangle\big) = 0 \quad \forall j = 1, \dots, n$ (nếu $x_j^* \ne 0$ thì ràng buộc thứ $j$ của $(D)$ buộc phải đạt dấu $=$!).`,
          detailsTitle: 'Hai quy trình "ăn điểm tuyệt đối" câu Độ lệch bù trong đề HUST',
          detailsBody: String.raw`**Dạng 1 (Đã biết nghiệm $x^*$ của $(P)$, tìm nghiệm $y^*$ của $(D)$ — IT1-K68, CNTT-K66):**
- B1: Viết chính xác $(D)$.
- B2: Với mỗi $x_j^* \ne 0 \implies$ viết phương trình $\langle A_j, y \rangle = c_j$. Với mỗi ràng buộc bất đẳng thức $i$ của $(P)$ không đạt dấu bằng tại $x^* \implies$ đặt $y_i = 0$.
- B3: Giải hệ phương trình tuyến tính tìm $y^*$. Kiểm tra lại $y^*$ thỏa mọi ràng buộc của $(D)$ (và kiểm tra $\langle c, x^* \rangle = \langle b, y^* \rangle$).

**Dạng 2 (Đã tìm được PACB $\hat{x}$ ở Pha I, kiểm tra $\hat{x}$ có tối ưu không — IT1-K69 C4, NMTUK65 C2, TTK65 C2):**
- B1: Viết $(D)$.
- B2: Nếu $\hat{x}$ là nghiệm tối ưu thì tồn tại $y^*$ thỏa mãn điều kiện độ lệch bù với $\hat{x}$. Từ các thành phần $\hat{x}_j > 0$, lập hệ phương trình $\langle A_j, y \rangle = c_j$.
- B3: Giải hệ tìm $y^*$ (nếu hệ vô nghiệm hoặc $y^*$ tìm được **vi phạm** một ràng buộc còn lại của $(D)$ / vi phạm dấu $y_i$) $\implies$ **KẾT LUẬN: $\hat{x}$ KHÔNG PHẢI nghiệm tối ưu**! Ngược lại nếu $y^*$ thỏa mãn mọi ràng buộc của $(D)$ (và dấu $y_i$) $\implies$ **$\hat{x}$ LÀ nghiệm tối ưu**!`,
        },
        {
          kind: 'algorithm',
          title: 'Thuật toán Nhánh cận (Branch & Bound) cho Quy hoạch nguyên 0–1 (TTK65 Câu 4)',
          body: String.raw`Cho bài toán cái ba lô $\max \sum_{j=1}^n c_j x_j$ v.đ.k. $\sum_{j=1}^n a_j x_j \le b,\; x_j \in \{0, 1\}$:
1. Sắp xếp các biến theo tỷ số giá trị / trọng lượng giảm dần: $\frac{c_1}{a_1} \ge \frac{c_2}{a_2} \ge \dots \ge \frac{c_n}{a_n}$.
2. **Tính cận trên tại mỗi nút:** Giải **bài toán nới lỏng liên tục** ($0 \le x_j \le 1$) bằng tham lam (nhét tối đa phần còn lại của biến có tỷ số lớn nhất tiếp theo); lấy phần nguyên $\lfloor z_{LP} \rfloor$ làm cận trên $UB$ (vì hệ số mục tiêu nguyên).
3. **Phân nhánh:** Chọn biến phân số $x_k \in (0, 1)$ (hoặc phân nhánh tuần tự $x_k = 1$ và $x_k = 0$).
4. **Cắt nhánh (Fathoming):** Cắt nhánh ngay nếu: (i) nút vô nghiệm (vượt quá trọng lượng $b$); (ii) nghiệm nới lỏng đã nguyên hoàn toàn (cập nhật kỷ lục $LB = z_{best}$); hoặc (iii) $UB \le LB$.`,
        },
      ],
    },
  ],
};
