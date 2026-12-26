# ABOPC – Website bán linh kiện PC (bản HTML + CSS dễ học)

Đồ án môn Thiết kế web cơ bản. Mở file `index.html` bằng trình duyệt là chạy, không cần cài gì.

Tài liệu này là **bản đồ code**: giúp cả nhóm biết mỗi phần nằm ở file nào, dùng kiến thức gì, và trả lời được khi giảng viên hỏi.

---

## 1. Cấu trúc thư mục

Mở [trang chủ](index.html) sau khi giải nén toàn bộ thư mục. Có **64 trang HTML** với 64 tên file khác nhau. Chỉ trang chủ dùng tên `index.html`. Mỗi đường dẫn trong tài liệu được tính từ thư mục chứa trang chủ.

~~~text
abopc-html-css/
├── index.html, 404.html, bao-tri.html
├── thong-tin/            Giới thiệu, khuyến mãi và bảng mẫu giao diện
├── san-pham/             3 trang danh sách và 1 trang báo lỗi
│   └── chi-tiet/         26 trang đặt theo tên sản phẩm
├── mua-hang/             Giỏ hàng, thanh toán, yêu thích và so sánh
├── tai-khoan/            Đăng nhập, quên mật khẩu và trang cá nhân
├── don-hang/             Đơn của tôi, tra cứu đơn và đơn khách
├── cong-cu/              Cấu hình, tương thích, góc máy và AI tư vấn
├── cong-dong/            Danh sách và 5 bài viết
├── quan-tri/             8 trang quản trị
├── css/                  18 file CSS
├── js/                   17 file JavaScript có ghi chú AI
├── images/               Ảnh và biểu tượng
├── fonts/                3 file phông chữ Inter
├── INTER-LICENSE.txt
├── LUCIDE-LICENSE.txt
└── README.md
~~~

**Tra cứu theo thành viên** ở [mục 7](#7-tra-cứu-theo-thành-viên). A điều phối khung chung. B phụ trách thẻ sản phẩm và phân trang. C phụ trách biểu mẫu và khung quản trị. D phụ trách công cụ và cộng đồng. Đây là phân công dự kiến để cả nhóm đối chiếu khi làm việc.

---

## 2. Quy ước viết code

| Tiêu chí | Cách làm trong đồ án |
|---|---|
| Đặt tên class | Tiếng Việt không dấu, nối bằng gạch ngang: `sanpham`, `nut`, `nut-do`, `hop-tong`, `dau-trang` |
| HTML | Dùng nhiều `<div>` để chia khối; thêm `header`, `nav`, `main`, `footer`, `form`, `table` ở chỗ cần |
| Kích thước | Chủ yếu `px` (font-size, padding, margin, width). Dùng `%` cho mặt bàn ở trang Bố trí góc máy |
| Căn chỉnh | `margin`, `padding`, `text-align`; bố cục hàng ngang dùng **Flexbox**, lưới sản phẩm dùng **Grid** |
| Màu | Viết thẳng mã màu, ví dụ đỏ chính `#c92525`, chữ `#1c1512`, nền `#fffbf5`, viền `#e8e3e0` |
| Hiệu ứng | Chỉ `:hover` (đổi màu nền / màu viền / gạch chân) |
| Responsive | `@media (max-width: ...)` trong CSS. Các mốc: 1279px, 1023px, 767px, 639px |
| Accessibility | Ảnh có `alt`, ô nhập có `<label for>`, nút chỉ có icon thì có `title`, link "Bỏ qua, đến nội dung" ở đầu trang |

---

## 3. Bản đồ CSS

Mọi trang nạp `css/chung.css` trước. Các file sau chỉ bổ sung kiểu dáng cho nhóm trang tương ứng. Bấm tên file để mở mã nguồn.

| File trong css/ | Phạm vi |
|---|---|
| [chung.css](css/chung.css) | Phông chữ, đầu trang, menu, chân trang, nút, biểu mẫu chung, thẻ sản phẩm, phân trang, thông báo và bố cục trên điện thoại |
| [trang-chu.css](css/trang-chu.css) | Banner trượt, danh mục, dải hỗ trợ và sản phẩm nổi bật |
| [gioi-thieu.css](css/gioi-thieu.css) | Sứ mệnh, giá trị và các mốc thời gian |
| [khuyen-mai.css](css/khuyen-mai.css) | Ưu đãi tuần và đếm ngược |
| [trang-loi.css](css/trang-loi.css) | Trang 404 và trường hợp mã sản phẩm không tồn tại |
| [danh-sach-san-pham.css](css/danh-sach-san-pham.css) | Ba trang danh sách, bộ lọc và lưới kết quả |
| [chi-tiet-san-pham.css](css/chi-tiet-san-pham.css) | Mẫu chung cho 26 sản phẩm, ảnh, nút mua và bảng thông số |
| [mua-hang.css](css/mua-hang.css) | Giỏ, cảnh báo tồn kho, tổng tiền, giao hàng và thanh toán |
| [yeu-thich-so-sanh.css](css/yeu-thich-so-sanh.css) | Lưới yêu thích và bảng so sánh cuộn ngang |
| [dang-nhap.css](css/dang-nhap.css) | Đăng nhập, đăng ký, kiểm tra mật khẩu và phần dùng chung với quên mật khẩu |
| [trang-ca-nhan.css](css/trang-ca-nhan.css) | Hồ sơ, màu đại diện, đơn gần đây và hoạt động cộng đồng |
| [don-hang.css](css/don-hang.css) | Danh sách đơn, các bước giao hàng và biểu mẫu tra cứu |
| [cong-cu.css](css/cong-cu.css) | Thanh chọn công cụ, cấu hình, tương thích và hộp chọn linh kiện |
| [bo-tri-goc-may.css](css/bo-tri-goc-may.css) | Mặt bàn mô phỏng, đồ vật và bảng tính điểm |
| [ai-tu-van.css](css/ai-tu-van.css) | Nhu cầu, trò chuyện và thẻ gợi ý cấu hình |
| [cong-dong.css](css/cong-dong.css) | Lưới bài, bộ lọc, cột phụ và form đăng bài |
| [bai-viet.css](css/bai-viet.css) | Ảnh, cấu hình, bình luận và chấm điểm của 5 bài |
| [quan-tri.css](css/quan-tri.css) | Menu quản trị, bảng, biểu đồ, thẻ số liệu và form sản phẩm |

**CSS nội bộ** nằm trong thẻ `<style>` cuối `<head>` của 6 trang. Bảng mẫu, bảo trì, lỗi sản phẩm, quên mật khẩu và đăng nhập quản trị có khối giao diện riêng. Trang tổng quan quản trị đặt chiều cao 7 cột biểu đồ tại đây. Năm bài viết giữ 25 thuộc tính `style` để thể hiện tỷ lệ đánh giá theo dữ liệu từng bài.

Khi thêm sản phẩm, đặt trang HTML trong `san-pham/chi-tiet/` và cập nhật trường `duongDan` trong [dữ liệu sản phẩm](js/du-lieu-san-pham.js). Giữ `id` ổn định để giỏ hàng, yêu thích và so sánh nhận đúng mặt hàng. Đường dẫn bài viết trong hồ sơ nằm ở `LINK_BAI_CONG_DONG` trong [mã tài khoản](js/tai-khoan.js).

**Trạng thái lỗi dùng chung** nằm ở `css/chung.css`, mục 7b: `.canh-bao` (hàng Flexbox có chữ và nút, `.canh-bao-do` = phải sửa mới đi tiếp, `.canh-bao-vang` = lưu ý), `.the-chu` (thẻ chữ bấm được), `.hang-nut`, `.goi-y`, `.thanh-mat-mang`, `img.anh-loi`, `.thong-bao-loi` (hộp thông báo nhỏ màu đỏ).

**Thẻ sản phẩm** (dễ bị hỏi nhất) nằm ở `css/chung.css`, mục 6:

```html
<div class="sanpham">
  <span class="sanpham-nhan">−9%</span>          <!-- nhãn đỏ góc trái: position: absolute -->
  <button class="sanpham-tim">...</button>        <!-- nút tim góc phải -->
  <a class="sanpham-anh">...</a>                  <!-- khung ảnh -->
  <div class="sanpham-chu">                       <!-- loại, tên, thông số, giá -->
    ...
    <div class="sanpham-nut">...</div>            <!-- 3 nút: Thêm vào giỏ, Thêm vào cấu hình, So sánh -->
  </div>
</div>
```

Trên điện thoại (dưới 640px) thẻ chuyển thành 2 cột: ảnh 100px bên trái, chữ bên phải (`grid-template-columns: 100px 1fr`).


### 3b. Trang quản trị (quan-tri/)

Có 8 file nằm cùng cấp trong `quan-tri/`, không có thư mục con, nên mọi đường dẫn tới ảnh / CSS / JS chỉ cần một `../`. Các trang sau đăng nhập dùng chung khung: cột menu trái `.cot-menu` (logo, 6 mục, hộp "Quản trị viên", Đăng xuất, Về cửa hàng) + cột nội dung `.cot-quan-tri`. Mục đang xem có class `dang-xem` (nền hồng, chữ đỏ).

| Trang | Đường dẫn | Có gì |
|---|---|---|
| Đăng nhập | `quan-tri/dang-nhap-quan-tri.html` | Hộp giữa màn hình. Tài khoản demo **admin@abopc.vn / admin123**. Tắt JS thì nút Đăng nhập đi thẳng tới Tổng quan |
| Tổng quan | `quan-tri/tong-quan.html` | 4 thẻ số liệu, biểu đồ doanh thu 7 ngày (số liệu mẫu, vẽ bằng `div`), hộp "Cần chú ý", đơn hàng mới nhất |
| Đơn hàng | `quan-tri/quan-ly-don-hang.html` | Bảng đơn đặt trên trình duyệt này, nút "Bước tiếp", ô tìm nhanh |
| Sản phẩm & kho | `quan-tri/san-pham-va-kho.html` | Bảng 26 sản phẩm, nút **Thêm sản phẩm**, nút **Sửa** ở mỗi dòng, ô tìm nhanh |
| Thêm / sửa sản phẩm | `quan-tri/them-sua-san-pham.html` | Form 2 cột: thông tin chung, giá và kho, thông số, ảnh, tình trạng. Mở với `?id=1` là chế độ Sửa (JS điền sẵn). Bấm Lưu chỉ hiện thông báo, **không** ghi dữ liệu thật |
| Khách hàng | `quan-tri/khach-hang.html` | 3 thẻ số liệu, bảng khách mẫu có nhãn hạng (VIP / Thân thiết / Mới); khách đặt đơn trên trình duyệt này được thêm vào cuối bảng |
| Mã giảm giá, Đánh giá | `quan-tri/ma-giam-gia.html`, `quan-tri/danh-gia.html` | Bảng dữ liệu mẫu |

**Biểu đồ cột không cần thư viện:** `.bieu-do` là hàng Flexbox có `align-items: flex-end` nên đáy các cột thẳng hàng; mỗi `.thanh` có chiều cao viết thẳng trong HTML (`style="height: 104px"` = 65 triệu × 1,6px).

**Lưu ý khi bảo vệ:** đây là giao diện quản trị mô phỏng. Không có máy chủ nên không chặn được người lạ vào admin và không lưu được sản phẩm thật; muốn làm thật cần thêm backend (ví dụ PHP + MySQL).

### 3c. Giao diện các trường hợp lỗi (thêm ngày 13/12)

| Trường hợp | Ở đâu | Cách làm |
|---|---|---|
| **404** – đường dẫn sai | `404.html` | Số 404 lớn, ô tìm kiếm, 2 nút, lưới 6 trang hay dùng. Máy chủ (vd GitHub Pages) tự trả về file này khi địa chỉ không có |
| Sản phẩm không tồn tại | `san-pham/khong-tim-thay-san-pham.html` | Mở `san-pham/danh-sach-san-pham.html?id=999` → JS chuyển sang trang này và ghi mã 999. Có 4 thẻ sản phẩm gợi ý viết sẵn bằng HTML. `?id=7` (có thật) thì chuyển tới trang chi tiết |
| **503** – đang bảo trì | `bao-tri.html` | Trang đứng riêng, đầu trang chỉ có logo, 3 ô thông tin (Grid 3 cột), không có JS |
| Ảnh không tải được | mọi trang (`js/chung.js` mục 11) | Bắt sự kiện `error` của `<img>` rồi đổi sang `images/anh-thay-the.svg`. Tắt JS thì trình duyệt hiện chữ `alt` |
| Mất mạng | mọi trang (`js/chung.js` mục 12) | Sự kiện `offline` / `online` → hiện / ẩn thanh đen ở đáy màn hình |
| Tìm không có kết quả | `san-pham/danh-sach-san-pham.html` | Hộp `#khong-ket-qua` viết sẵn trong HTML (có `hidden`); JS hiện ra kèm gợi ý cách tìm và từ khoá mẫu |
| Bộ lọc quá chặt | như trên | Mỗi điều kiện đang lọc thành 1 thẻ "✕ Giá đến 1.000.000 ₫ → 2 sản phẩm": bấm để bỏ riêng điều kiện đó. Báo thêm khi giá "Từ" lớn hơn giá "Đến" |
| Danh mục trống | như trên | `?danh-muc=Laptop` → "Danh mục chưa có sản phẩm" + danh mục gợi ý |
| Giỏ hàng trống | `mua-hang/gio-hang.html` | Hộp `.hop-trong` có sẵn, thêm nút "Xem danh sách yêu thích" |
| Hết hàng / vượt tồn kho | giỏ hàng, trang chi tiết | Số tồn kho trong `TON_KHO` (`du-lieu-san-pham.js`). Dòng giỏ bị lỗi có viền đỏ + chữ đỏ + nút "Giảm về 2"; hộp đỏ phía trên có nút "Sửa giúp tôi"; nút thanh toán bị khoá. Trang chi tiết báo "Chỉ còn 1 sản phẩm" và không cho bấm + quá số đó |
| Giá đã thay đổi | giỏ hàng | Giỏ lưu `giaLuc` (giá lúc bỏ vào giỏ). Khác giá hiện tại → chữ vàng "Giá đã giảm: … → …" + hộp vàng có nút "Đã hiểu" |
| Sản phẩm ngừng bán | giỏ hàng, yêu thích | Mã không còn trong dữ liệu → tự bỏ ra và báo vàng |
| So sánh quá 3 món / khác loại | mọi trang có nút "So sánh", `mua-hang/so-sanh.html` | Thông báo nhỏ màu đỏ chặn lại. Trang so sánh nhắc khi chỉ có 1 món, khi đã đủ 3 món, và báo đỏ + nút "Chỉ giữ CPU" khi bị lẫn loại |
| Yêu thích trống | `mua-hang/yeu-thich.html` | Hộp `.hop-trong` có sẵn; khi có món hết hàng thì báo vàng |
| Bỏ trống ô, email sai định dạng | `tai-khoan/dang-nhap.html` | Chữ đỏ dưới từng ô, ô viền đỏ và rung, con trỏ nhảy tới ô sai đầu tiên. Kiểm tra khi rời ô; gõ lại thì chữ lỗi tự mất |
| Sai email hoặc mật khẩu | như trên | Hộp đỏ trên form: "Email hoặc mật khẩu chưa đúng. Bạn còn 4 lần thử." Sai 5 lần thì khoá nút Đăng nhập 30 giây, có đếm ngược. Tài khoản thử: **demo@abopc.vn / abopc123** |
| Email đã được đăng ký | tab Tạo tài khoản | Chữ đỏ dưới ô email + nút "Đăng nhập bằng email này" (chuyển tab, điền sẵn email) |
| Mật khẩu yếu / nhập lại không khớp | tab Tạo tài khoản | Cần ít nhất 8 ký tự, có cả chữ và số. Thanh 3 vạch đổi màu khi gõ (Yếu đỏ, Trung bình cam, Mạnh xanh). Ô "Nhập lại mật khẩu" báo khi không khớp |
| Quên mật khẩu: email không tồn tại | `tai-khoan/quen-mat-khau.html` | Chữ đỏ + liên kết "Tạo tài khoản mới". Email đúng thì hiện hộp xanh "Đã gửi liên kết" (mô phỏng) |
| Phiên đăng nhập hết hạn | `tai-khoan/trang-ca-nhan.html`, `tai-khoan/dang-nhap.html?het-phien=1` | Phiên dài 30 phút (30 ngày nếu chọn Ghi nhớ). Hết hạn thì trang tài khoản hiện hộp "Phiên đã hết hạn" + nút Đăng nhập lại; trang đăng nhập hiện hộp vàng, đăng nhập xong quay về trang cũ. Xem thử: `tai-khoan/trang-ca-nhan.html?demo=het-phien` |

Mọi trường hợp trên đều có đường dẫn bấm thử ở mục 5 của `thong-tin/bang-mau-giao-dien.html`.

### 3d. Cộng đồng và AI tư vấn (thêm ngày 15/12)

Ý tưởng: khác với các trang bán linh kiện thông thường, ABOPC có một góc nhỏ cho người mê **máy Mini-ITX và máy "độc lạ"** (khung tự chế, open frame...) khoe thành phẩm.

| Trang | Đường dẫn | Có gì |
|---|---|---|
| Cộng đồng | `cong-dong/cong-dong.html` | Lưới 5 bài mẫu (ảnh, nhãn chủ đề, tác giả, điểm, lượt thích, số bình luận), lọc theo chủ đề, sắp xếp, cột phụ (quy tắc, thành viên tích cực), form **Đăng thành phẩm** |
| Bài viết | `cong-dong/khung-thep-do-hai-tang.html` | Ảnh lớn, bảng cấu hình, chia sẻ của chủ bài, bình luận (có trả lời của chủ bài), bảng phân bố điểm + chấm điểm 1–5, linh kiện tương tự đang bán, bài khác |
| AI tư vấn | `cong-cu/ai-tu-van.html` | Form "Nhu cầu của bạn" + khung trò chuyện có sẵn một đoạn hội thoại mẫu, thẻ cấu hình gợi ý có kiểm tra vừa vặn, câu hỏi gợi ý nhanh |

| Trang cá nhân | `tai-khoan/trang-ca-nhan.html` (sau khi đăng nhập) | Dải hồ sơ tối: ảnh đại diện bằng chữ cái đầu (chọn được màu), hạng thành viên (Mới / Thân thiết / VIP theo tổng tiền đơn), giới thiệu ngắn, 4 số liệu. Menu mục bên trái dính khi cuộn (`position: sticky`). Các khối: đơn hàng gần đây, bài đăng của tôi, hoạt động cộng đồng (bình luận, chấm điểm, đã thích), lối tắt, form sửa hồ sơ (tên, số điện thoại, giới thiệu, địa chỉ, màu ảnh đại diện). CSS ở `css/trang-ca-nhan.css`, JS ở `js/tai-khoan.js` mục 8 |

**Lưu ý khi bảo vệ:** không có máy chủ nên bài đăng, bình luận, điểm chỉ lưu trong trình duyệt (bài mới hiện nhãn "Đang chờ duyệt", chỉ người đăng thấy). AI tư vấn **chưa phải AI thật**: câu trả lời chọn từ mẫu soạn sẵn; muốn làm thật cần máy chủ gọi API của một mô hình AI. Trang ghi rõ điều này bằng hộp vàng "Giao diện mô phỏng".

Ảnh bài đăng ở `images/cong-dong/` (bản lớn + bản `-nho` cho thẻ). Các trang này được tạo bằng script `tao-trang.py` (lưu ở `ABOPC-static/_sao-luu-cong-dong-2026-12-15/nguon/`), script đó cũng thêm 2 mục "Cộng đồng", "AI tư vấn" vào menu và chân trang của mọi trang cũ.

---

### 3e. Tiện ích cho người mua (thêm ngày 15/12)

| Tiện ích | Ở đâu | Code |
|---|---|---|
| Thanh "Mua thêm X ₫ để được miễn phí giao" | `mua-hang/gio-hang.html` | `veMienPhiGiao()` trong `js/gio-hang.js`, mức `MUC_MIEN_PHI_GIAO` trong `js/chung.js`; CSS `.thanh-tien-do` trong `mua-hang.css` |
| Nút "Hoàn tác" sau khi xoá một món hoặc cả giỏ | `mua-hang/gio-hang.html` | `hoanTacXoa()`; `hienThongBao(..., 'Hoàn tác', hamCanChay)` — tham số thứ 3 là hàm thì hiện nút |
| Hộp xác nhận xoá cả giỏ bằng `<dialog>` (thay `confirm()`) | `mua-hang/gio-hang.html` | `#hop-xoa-gio`, CSS `.hop-xac-nhan` |
| Tự điền thông tin giao hàng lần trước + nút xoá | `mua-hang/thanh-toan.html` | localStorage `abopc-thong-tin-giao` trong `js/thanh-toan.js`; các ô có `autocomplete` |
| Nút "Mua ngay" (bỏ vào giỏ rồi sang thanh toán) | `san-pham/chi-tiet/` | `data-mua-ngay` trong `js/chung.js` §9; CSS `.nut-mua-ngay` trong `chi-tiet-san-pham.css` |
| Link "Lên đầu trang" (không cần JS) | trang chủ, sản phẩm, khuyến mãi, cộng đồng | `<body id="dau-trang">` + `<a href="#dau-trang">`; CSS `.len-dau` |

Thử nhanh: mở một sản phẩm giá dưới 2.550.000 ₫, thêm vào giỏ để thấy thanh miễn phí giao; xoá món rồi bấm "Hoàn tác".

### 3f. Giao diện điện thoại (sửa ngày 15/12)

- Thẻ sản phẩm dưới 640px: 2 thẻ dọc mỗi hàng (trước là 1 thẻ nằm ngang), ẩn loại/mã/thông số/đánh giá; 3 nút xếp dọc. CSS: `chung.css` mục 8, `trang-chu.css` và `danh-sach-san-pham.css` (lưới 2 cột).
- Trang danh sách: danh mục thành một hàng vuốt ngang; phần lọc giá / tình trạng / thương hiệu nằm trong `<details class="loc-them">`, JavaScript (`danh-sach.js`) thu gọn khi màn hình hẹp và ghi số điều kiện đang lọc. Tắt JS thì phần lọc vẫn mở như cũ. Cột có `min-width: 0` để hàng vuốt ngang không đẩy trang rộng ra.
- Banner trang chủ: thanh chọn slide thành hàng vuốt ngang, chữ 11px (trước 9px).
- Ô nhập chữ 16px trên điện thoại để iPhone không tự phóng to khi bấm vào ô.
- Đã kiểm tra mọi trang ở 360px và 390px: không trang nào bị tràn ngang.

### 3g. Ảnh banner trượt trang chủ (sửa ngày 15/12)

- Ảnh slide 2–5 trước dùng `object-fit: contain` nên ảnh khổ 16:9 (i9, Ryzen 9, RTX 4070 Ti) bị dải đen hai bên, còn ảnh RTX 4080 (khổ dài) thì gần kín khung. Nay đổi sang `object-fit: cover`: ảnh nào cũng phủ kín khung, chỉ cắt bớt mép trên/dưới là phần nền.
- Ảnh RTX 4080 có class `anh-giu-trai` (`object-position: left center`) để khi khung hẹp lại vẫn giữ phần chữ bên trái.
- Điện thoại (dưới 640px): ảnh nằm trên cùng theo khổ 16:9 (`aspect-ratio`), bên dưới là tên sản phẩm + nút "Xem sản phẩm", không còn khoảng đen trống phía trên ảnh; khung slide cao 380px (trước 440px).
- Chữ "Xem sản phẩm →" luôn nằm trên một dòng (trước bị vỡ dòng ở màn 360px).
- CSS: `trang-chu.css` mục banner trượt và mục điện thoại. Bản sao lưu: `ABOPC-static/_sao-luu-banner-2026-12-15/truoc-khi-sua.tgz`.

## 4. JavaScript (có sự hỗ trợ của AI)

> **Ghi chú cho buổi bảo vệ:** môn học không dạy JavaScript. Phần JS được viết **với sự hỗ trợ của AI (Claude)** và được thêm vào để các tính năng quan trọng của cửa hàng chạy được. Đầu mỗi file trong `js/` đều có dòng ghi chú này. Nếu tắt JavaScript, tất cả trang vẫn hiển thị đầy đủ nội dung HTML + CSS.

Dữ liệu được lưu trong **localStorage** của trình duyệt (không có máy chủ), nên giỏ hàng, đơn hàng… vẫn còn khi tải lại trang.

| File | Tính năng |
|---|---|
| `du-lieu-san-pham.js` | Mảng `SAN_PHAM`: tên, giá, ảnh, thông số của 26 sản phẩm; đối tượng `TON_KHO`: số còn lại của vài sản phẩm sắp hết |
| `chung.js` | Dùng ở mọi trang: lưu/đọc localStorage, số đếm trên icon giỏ hàng và tim, xử lý nút **Thêm vào giỏ / Yêu thích / So sánh / Thêm vào cấu hình**, hộp thông báo nhỏ, hàm `rungLen` làm ô / hộp rung khi nhập sai (màu đỏ khi lỗi), kiểm tra tồn kho, chặn so sánh quá 3 món / khác loại, ảnh thay thế, thanh mất mạng |
| `trang-chu.js` | Banner tự chuyển slide, mũi tên trái/phải, thanh chọn bên dưới |
| `danh-sach.js` | Tìm kiếm, lọc theo danh mục / giá / thương hiệu / còn hàng, sắp xếp; 3 kiểu "không có sản phẩm"; chuyển `?id=` sang trang chi tiết hoặc trang không tồn tại; vẽ trang Yêu thích |
| `chi-tiet.js` | Nút + / − số lượng ở trang chi tiết, không cho vượt số còn trong kho |
| `gio-hang.js` | Vẽ giỏ hàng, đổi số lượng, xoá, tính tạm tính / phí giao / tổng; báo hết hàng, vượt kho, giá đổi, ngừng bán; khoá nút thanh toán khi còn lỗi. `?demo=loi` nạp giỏ mẫu có đủ các lỗi |
| `thanh-toan.js` | Kiểm tra form (họ tên, số điện thoại 10 số, email, địa chỉ), tạo đơn hàng |
| `tai-khoan.js` | Đăng nhập / tạo tài khoản / quên mật khẩu **mô phỏng** (tài khoản lưu trong localStorage), kiểm tra từng ô, đếm số lần sai, độ mạnh mật khẩu, phiên hết hạn, trang tài khoản, đăng xuất |
| `don-hang.js` | Danh sách đơn của tôi, tra cứu đơn theo mã + email |
| `so-sanh.js` | Bảng so sánh tối đa 3 sản phẩm cùng loại, hộp nhắc phía trên bảng. `?demo=khac-loai` đặt sẵn CPU + GPU |
| `cau-hinh.js` | Xây dựng cấu hình + 6 phép kiểm tra tương thích (socket, DDR, chiều dài GPU, kích cỡ bo mạch, công suất nguồn, tản nhiệt) |
| `chon-linh-kien.js` | Pop-up chọn linh kiện ở trang Xây dựng cấu hình và Kiểm tra tương thích: ẩn ô `<select>`, mở cửa sổ `<dialog>` có lọc giá / hãng / còn hàng, tìm kiếm, sắp xếp, cảnh báo nhanh khi không tương thích |
| `goc-may.js` | Vẽ mặt bàn theo kích thước thật, chấm điểm bố trí |
| `khuyen-mai.js` | Đồng hồ đếm ngược ưu đãi |
| `cong-dong.js` | Trang Cộng đồng: lọc theo chủ đề (`?the=itx`), sắp xếp, nút Thích, đăng thành phẩm (xem trước ảnh, thu nhỏ ảnh bằng `canvas`, kiểm tra form, bài chờ duyệt), bình luận và chấm điểm ở trang bài viết |
| `ai-tu-van.js` | AI tư vấn **mô phỏng**: đọc từ khoá + ngân sách trong câu hỏi, chọn 1 trong 4 mẫu trả lời viết sẵn, vẽ thẻ cấu hình (giá lấy từ `SAN_PHAM`), nút thêm cả bộ vào giỏ / mở trong Xây dựng cấu hình. Không gọi API |
| `quan-tri.js` | Thống kê ở trang quản trị, chuyển trạng thái đơn hàng, đăng nhập quản trị (tài khoản demo), điền sẵn form khi sửa sản phẩm, xem trước ảnh, ô tìm nhanh trên bảng, gộp khách hàng từ các đơn |

---

## 5. Kịch bản demo (5 phút)

1. **Trang chủ**: bấm mũi tên banner → bấm "Thêm vào giỏ" ở một sản phẩm → số trên icon giỏ tăng.
2. Gõ `rtx` vào ô tìm kiếm → trang danh sách chỉ còn card đồ hoạ. Chọn danh mục CPU, sắp xếp "Giá tăng dần".
3. Mở một sản phẩm → tăng số lượng lên 2 → "Thêm vào giỏ hàng".
4. **Giỏ hàng**: đổi số lượng, xoá 1 món, xem tổng tiền thay đổi.
5. **Thanh toán**: bấm "Đặt hàng" khi để trống → hiện lỗi đỏ. Điền đúng → nhận mã đơn `ABO-xxxxxx`.
6. **Tra cứu đơn**: nhập mã đơn + email → thấy thanh tiến trình. Vào **Quản trị → Đơn hàng**, bấm "Bước tiếp", quay lại tra cứu để thấy đơn đã sang bước mới.
7. **Công cụ → Xây dựng cấu hình**: bấm "Chọn CPU" → pop-up mở ra, thử lọc theo hãng và sắp xếp giá → chọn Intel i9. Bấm "Chọn Bo mạch chủ" → dòng bo mạch AM5 có cảnh báo đỏ "Khác đế cắm với CPU đã chọn". Chọn nó rồi sang **Kiểm tra tương thích** thấy báo lỗi đỏ "CPU dùng LGA 1700 nhưng bo mạch chủ dùng AM5".
8. **Quản trị**: vào `quan-tri/dang-nhap-quan-tri.html`, đăng nhập bằng tài khoản demo → Tổng quan → Sản phẩm & kho → bấm "Sửa" ở Intel i9 → form điền sẵn; nhập giá gốc nhỏ hơn giá bán rồi bấm Lưu để thấy báo lỗi.
9. **Bố trí góc máy**: chọn bàn 120 × 60 và 2 màn hình 34" → điểm giảm, hiện cảnh báo không đủ chỗ.
10. **Các trường hợp lỗi** (mở `thong-tin/bang-mau-giao-dien.html`, mục 5, bấm lần lượt):
    - `404.html` và `san-pham/danh-sach-san-pham.html?id=999` → trang lỗi có ô tìm kiếm, không phải trang trắng.
    - Gõ `laptop` vào ô tìm kiếm → "Không tìm thấy kết quả" kèm gợi ý. Mở thẻ "Lọc quá chặt" → bấm thẻ "✕ Giá đến…" để bỏ đúng điều kiện đó.
    - `mua-hang/gio-hang.html?demo=loi` → dòng đỏ (hết hàng, vượt kho), dòng vàng (giá đổi), nút thanh toán bị khoá. Bấm "Sửa giúp tôi" → nút thanh toán mở lại.
    - Ở trang danh sách bấm "So sánh" ở một CPU rồi một GPU → thông báo đỏ "Chỉ so sánh sản phẩm cùng loại".
    - Mở trang chi tiết NZXT Kraken Elite 360 (còn 1 cái) → bấm Thêm vào giỏ 2 lần → báo kho chỉ còn 1.
    - Mất mạng: F12 → tab Network → chọn Offline → thanh đen hiện ở đáy trang.
11. **Lỗi đăng nhập, đăng ký** (`tai-khoan/dang-nhap.html`):
    - Bấm "Đăng nhập" khi để trống → 2 ô đỏ và rung. Gõ `demo@abopc.vn` + mật khẩu sai → hộp đỏ "Bạn còn 4 lần thử".
    - Tab "Tạo tài khoản": gõ mật khẩu `abc` → thanh độ mạnh 1 vạch đỏ; nhập lại khác → "không khớp". Dùng email `demo@abopc.vn` → "Email này đã được đăng ký", bấm "Đăng nhập bằng email này".
    - "Quên mật khẩu?" → gõ một email lạ → "Không có tài khoản nào dùng email này".
    - Mở `tai-khoan/trang-ca-nhan.html?demo=het-phien` → "Phiên đăng nhập đã hết hạn" → Đăng nhập lại → về lại trang tài khoản.
12. **Cộng đồng + AI tư vấn**:
    - Menu → **Cộng đồng** → bấm thẻ "Độc lạ" → còn 2 bài. Bấm "Thích" ở một bài → số tăng, thẻ đỏ.
    - Kéo xuống **Đăng thành phẩm** → bấm "Gửi bài" khi để trống → các ô đỏ và rung. Chọn ảnh, điền đủ → bài mới hiện đầu danh sách với nhãn "Đang chờ duyệt".
    - Mở một bài → viết bình luận, chấm 5 điểm → điểm trung bình đổi.
    - Đăng nhập `demo@abopc.vn / abopc123` → **Trang cá nhân** thấy bình luận, điểm, bài đã thích vừa làm. Kéo xuống "Hồ sơ và bảo mật", nhập số điện thoại sai → báo lỗi; thêm giới thiệu, chọn màu Đỏ → Lưu → phần đầu hồ sơ đổi theo.
    - Menu → **AI tư vấn** → bấm "Máy tháp chơi game 50 triệu" → trợ lý "đang soạn" rồi trả lời kèm thẻ cấu hình → "Thêm các món có bán vào giỏ" hoặc "Mở trong Xây dựng cấu hình".

---

## 6. Câu hỏi giảng viên có thể hỏi

**Vì sao lưới sản phẩm dùng Grid mà thanh menu dùng Flexbox?**
Grid hợp với bố cục 2 chiều (hàng và cột đều nhau, ví dụ 4 thẻ mỗi hàng). Flexbox hợp với 1 hàng các phần tử nằm ngang (logo, ô tìm kiếm, các icon).

**Header cố định trên cùng thì sao nội dung không bị che?**
`.dau-trang` dùng `position: fixed; top: 0`. Thẻ `<main class="noi-dung">` có `padding-top: 109px` đúng bằng chiều cao header.

**Menu "Sản phẩm" xổ xuống làm bằng gì?**
Mỗi menu dùng thẻ `<details>` với tiêu đề `<summary>`. Các menu có cùng thuộc tính `name="dieu-huong"` nên khi mở một bảng, trình duyệt tự đóng bảng trước. Mã trong `js/chung.js` hỗ trợ đóng menu khi nhấn Esc, bấm ra ngoài hoặc di chuyển tiêu điểm sang vùng khác.

**Làm sao trang co lại trên điện thoại?**
Các trang dùng `@media (max-width: ...)` ở cuối. Ví dụ dưới 1023px ẩn menu ngang, hiện nút ☰; dưới 640px lưới danh sách hiển thị 2 thẻ mỗi hàng.

**`hidden` là gì?**
Thuộc tính HTML để ẩn phần tử. Ví dụ trang giỏ hàng có sẵn hai khối "Giỏ trống" và "Danh sách giỏ"; JavaScript bỏ `hidden` ở khối cần hiện.

**`<template>` là gì?**
Một đoạn HTML mẫu không hiển thị. JavaScript sao chép nó để tạo thêm thẻ sản phẩm hoặc dòng giỏ hàng, nên phần giao diện vẫn được viết bằng HTML + CSS.

**Pop-up chọn linh kiện (trang Xây dựng cấu hình và Kiểm tra tương thích) làm thế nào?**
Dùng thẻ HTML `<dialog>`. JavaScript gọi `showModal()` để mở: trình duyệt tự làm tối phần trang phía sau (CSS `::backdrop`), giữ con trỏ bàn phím bên trong cửa sổ và tự đóng khi bấm **Esc**. Khi chọn một sản phẩm, JS ghi id vào ô `<select>` đã ẩn rồi báo sự kiện `change`, nên phần lưu cấu hình trong `cau-hinh.js` không phải viết lại. Nếu tắt JavaScript, pop-up không hiện và trang dùng lại các ô `<select>` bình thường.

**Ảnh bị lỗi thì sao biết để thay?**
Thẻ `<img>` báo sự kiện `error` khi không tải được. Sự kiện này không "nổi bọt" lên `document`, nên `chung.js` lắng nghe ở giai đoạn capture (`addEventListener('error', ..., true)`) rồi đổi `src` sang ảnh thay thế. Thêm class `anh-loi` để không đổi lặp lại mãi nếu chính ảnh thay thế cũng lỗi.

**Trang bảo trì và trang 404 khác nhau thế nào?**
404 = trang không có (lỗi phía người dùng gõ sai địa chỉ), web vẫn chạy nên vẫn có đầu trang đầy đủ. 503 = máy chủ tạm ngừng, mọi trang đều không vào được, nên `bao-tri.html` đứng một mình: chỉ có logo, không có menu dẫn tới trang khác.

**Vì sao lỗi kho thì màu đỏ còn giá đổi thì màu vàng?**
Đỏ = phải sửa mới đi tiếp được (nút thanh toán bị khoá). Vàng = chỉ báo cho biết, khách vẫn thanh toán được. Đây là quy ước màu dùng chung (`.canh-bao-do`, `.canh-bao-vang`).

**Vì sao báo "Email hoặc mật khẩu chưa đúng" mà không nói rõ sai ô nào?**
Nếu báo "Email không tồn tại", người lạ có thể thử từng email để biết ai đã có tài khoản. Báo chung chung thì không dò được. Trang Quên mật khẩu trong đồ án vẫn báo "email không có tài khoản" cho dễ hiểu; web thật thường chỉ nói "Nếu email đúng, bạn sẽ nhận được thư".

**Mật khẩu lưu trong localStorage có an toàn không?**
Không. Đây là đăng nhập mô phỏng vì đồ án không có máy chủ. Web thật gửi mật khẩu lên máy chủ, máy chủ chỉ lưu bản đã mã hoá một chiều (hash) và tự quản lý phiên đăng nhập.

**Dữ liệu lưu ở đâu?**
Trong localStorage của trình duyệt. Mở trên máy khác hoặc trình duyệt khác sẽ không thấy giỏ hàng cũ. Đây là đồ án mô phỏng, không có máy chủ và không thanh toán thật.


## 7. Tra cứu theo thành viên

Mã trang trùng với bảng phân công. Mỗi trang đã có [chung.css](css/chung.css). Cột cuối ghi các file cần đọc thêm và đánh dấu trang có CSS nội bộ.

### A · Khung chung và trang chủ (7 trang)

| Mã | Giao diện | File HTML | CSS bổ sung |
|---|---|---|---|
| T01 | Trang chủ | [index.html](index.html) | [trang-chu.css](css/trang-chu.css) |
| T02 | Giới thiệu | [thong-tin/gioi-thieu.html](thong-tin/gioi-thieu.html) | [gioi-thieu.css](css/gioi-thieu.css) |
| T03 | Khuyến mãi | [thong-tin/khuyen-mai.html](thong-tin/khuyen-mai.html) | [khuyen-mai.css](css/khuyen-mai.css) |
| T04 | Không tìm thấy trang | [404.html](404.html) | [trang-loi.css](css/trang-loi.css) |
| T05 | Không tìm thấy sản phẩm | [san-pham/khong-tim-thay-san-pham.html](san-pham/khong-tim-thay-san-pham.html) | [trang-loi.css](css/trang-loi.css), CSS nội bộ |
| T06 | Đang bảo trì | [bao-tri.html](bao-tri.html) | CSS nội bộ |
| T07 | Bảng mẫu giao diện | [thong-tin/bang-mau-giao-dien.html](thong-tin/bang-mau-giao-dien.html) | CSS nội bộ |

### B · Sản phẩm và quản trị kho (35 trang)

| Mã | Giao diện | File HTML | CSS bổ sung |
|---|---|---|---|
| T08 | Danh sách sản phẩm · Trang 1 | [san-pham/danh-sach-san-pham.html](san-pham/danh-sach-san-pham.html) | [danh-sach-san-pham.css](css/danh-sach-san-pham.css) |
| T09 | Danh sách sản phẩm · Trang 2 | [san-pham/danh-sach-san-pham-trang-2.html](san-pham/danh-sach-san-pham-trang-2.html) | [danh-sach-san-pham.css](css/danh-sach-san-pham.css) |
| T10 | Danh sách sản phẩm · Trang 3 | [san-pham/danh-sach-san-pham-trang-3.html](san-pham/danh-sach-san-pham-trang-3.html) | [danh-sach-san-pham.css](css/danh-sach-san-pham.css) |
| T11 | Intel Core i9-14900K | [san-pham/chi-tiet/intel-core-i9-14900k.html](san-pham/chi-tiet/intel-core-i9-14900k.html) | [chi-tiet-san-pham.css](css/chi-tiet-san-pham.css) |
| T12 | NVIDIA GeForce RTX 4080 Super | [san-pham/chi-tiet/nvidia-geforce-rtx-4080-super.html](san-pham/chi-tiet/nvidia-geforce-rtx-4080-super.html) | [chi-tiet-san-pham.css](css/chi-tiet-san-pham.css) |
| T13 | ASUS ROG Strix B650E-F Gaming | [san-pham/chi-tiet/asus-rog-strix-b650e-f-gaming.html](san-pham/chi-tiet/asus-rog-strix-b650e-f-gaming.html) | [chi-tiet-san-pham.css](css/chi-tiet-san-pham.css) |
| T14 | Corsair Vengeance DDR5 32GB | [san-pham/chi-tiet/corsair-vengeance-ddr5-32gb.html](san-pham/chi-tiet/corsair-vengeance-ddr5-32gb.html) | [chi-tiet-san-pham.css](css/chi-tiet-san-pham.css) |
| T15 | Samsung 990 Pro 2TB NVMe | [san-pham/chi-tiet/samsung-990-pro-2tb-nvme.html](san-pham/chi-tiet/samsung-990-pro-2tb-nvme.html) | [chi-tiet-san-pham.css](css/chi-tiet-san-pham.css) |
| T16 | Lian Li O11 Dynamic EVO | [san-pham/chi-tiet/lian-li-o11-dynamic-evo.html](san-pham/chi-tiet/lian-li-o11-dynamic-evo.html) | [chi-tiet-san-pham.css](css/chi-tiet-san-pham.css) |
| T17 | AMD Ryzen 9 7950X3D | [san-pham/chi-tiet/amd-ryzen-9-7950x3d.html](san-pham/chi-tiet/amd-ryzen-9-7950x3d.html) | [chi-tiet-san-pham.css](css/chi-tiet-san-pham.css) |
| T18 | MSI GeForce RTX 4070 Ti Gaming X | [san-pham/chi-tiet/msi-geforce-rtx-4070-ti-gaming-x.html](san-pham/chi-tiet/msi-geforce-rtx-4070-ti-gaming-x.html) | [chi-tiet-san-pham.css](css/chi-tiet-san-pham.css) |
| T19 | Gigabyte X670 AORUS Elite AX | [san-pham/chi-tiet/gigabyte-x670-aorus-elite-ax.html](san-pham/chi-tiet/gigabyte-x670-aorus-elite-ax.html) | [chi-tiet-san-pham.css](css/chi-tiet-san-pham.css) |
| T20 | G.Skill Trident Z5 RGB 64GB | [san-pham/chi-tiet/gskill-trident-z5-rgb-64gb.html](san-pham/chi-tiet/gskill-trident-z5-rgb-64gb.html) | [chi-tiet-san-pham.css](css/chi-tiet-san-pham.css) |
| T21 | WD Black SN850X 1TB NVMe | [san-pham/chi-tiet/wd-black-sn850x-1tb-nvme.html](san-pham/chi-tiet/wd-black-sn850x-1tb-nvme.html) | [chi-tiet-san-pham.css](css/chi-tiet-san-pham.css) |
| T22 | Corsair RM850x 850W 80+ Gold | [san-pham/chi-tiet/corsair-rm850x-850w-80-plus-gold.html](san-pham/chi-tiet/corsair-rm850x-850w-80-plus-gold.html) | [chi-tiet-san-pham.css](css/chi-tiet-san-pham.css) |
| T23 | NZXT Kraken Elite 360 RGB | [san-pham/chi-tiet/nzxt-kraken-elite-360-rgb.html](san-pham/chi-tiet/nzxt-kraken-elite-360-rgb.html) | [chi-tiet-san-pham.css](css/chi-tiet-san-pham.css) |
| T24 | be quiet! Dark Rock Pro 5 | [san-pham/chi-tiet/be-quiet-dark-rock-pro-5.html](san-pham/chi-tiet/be-quiet-dark-rock-pro-5.html) | [chi-tiet-san-pham.css](css/chi-tiet-san-pham.css) |
| T25 | Fractal Design North Charcoal | [san-pham/chi-tiet/fractal-design-north-charcoal.html](san-pham/chi-tiet/fractal-design-north-charcoal.html) | [chi-tiet-san-pham.css](css/chi-tiet-san-pham.css) |
| T26 | Seasonic Prime TX-1000 1000W | [san-pham/chi-tiet/seasonic-prime-tx-1000-1000w.html](san-pham/chi-tiet/seasonic-prime-tx-1000-1000w.html) | [chi-tiet-san-pham.css](css/chi-tiet-san-pham.css) |
| T27 | ABOPC Nano ITX | [san-pham/chi-tiet/abopc-nano-itx.html](san-pham/chi-tiet/abopc-nano-itx.html) | [chi-tiet-san-pham.css](css/chi-tiet-san-pham.css) |
| T28 | ABOPC Pulse Air | [san-pham/chi-tiet/abopc-pulse-air.html](san-pham/chi-tiet/abopc-pulse-air.html) | [chi-tiet-san-pham.css](css/chi-tiet-san-pham.css) |
| T29 | ABOPC Vertex 4000D | [san-pham/chi-tiet/abopc-vertex-4000d.html](san-pham/chi-tiet/abopc-vertex-4000d.html) | [chi-tiet-san-pham.css](css/chi-tiet-san-pham.css) |
| T30 | ABOPC Titan Full Tower | [san-pham/chi-tiet/abopc-titan-full-tower.html](san-pham/chi-tiet/abopc-titan-full-tower.html) | [chi-tiet-san-pham.css](css/chi-tiet-san-pham.css) |
| T31 | ABOPC View 24" | [san-pham/chi-tiet/abopc-view-24-inch.html](san-pham/chi-tiet/abopc-view-24-inch.html) | [chi-tiet-san-pham.css](css/chi-tiet-san-pham.css) |
| T32 | ABOPC View 27" | [san-pham/chi-tiet/abopc-view-27-inch.html](san-pham/chi-tiet/abopc-view-27-inch.html) | [chi-tiet-san-pham.css](css/chi-tiet-san-pham.css) |
| T33 | ABOPC View 32" 4K | [san-pham/chi-tiet/abopc-view-32-inch-4k.html](san-pham/chi-tiet/abopc-view-32-inch-4k.html) | [chi-tiet-san-pham.css](css/chi-tiet-san-pham.css) |
| T34 | ABOPC UltraWide 34" | [san-pham/chi-tiet/abopc-ultrawide-34-inch.html](san-pham/chi-tiet/abopc-ultrawide-34-inch.html) | [chi-tiet-san-pham.css](css/chi-tiet-san-pham.css) |
| T35 | ABOPC Giá đỡ đơn | [san-pham/chi-tiet/abopc-gia-do-don.html](san-pham/chi-tiet/abopc-gia-do-don.html) | [chi-tiet-san-pham.css](css/chi-tiet-san-pham.css) |
| T36 | ABOPC Giá đỡ đôi | [san-pham/chi-tiet/abopc-gia-do-doi.html](san-pham/chi-tiet/abopc-gia-do-doi.html) | [chi-tiet-san-pham.css](css/chi-tiet-san-pham.css) |
| T39 | Yêu thích | [mua-hang/yeu-thich.html](mua-hang/yeu-thich.html) | [yeu-thich-so-sanh.css](css/yeu-thich-so-sanh.css) |
| T40 | So sánh sản phẩm | [mua-hang/so-sanh.html](mua-hang/so-sanh.html) | [yeu-thich-so-sanh.css](css/yeu-thich-so-sanh.css) |
| T61 | Sản phẩm và kho | [quan-tri/san-pham-va-kho.html](quan-tri/san-pham-va-kho.html) | [quan-tri.css](css/quan-tri.css) |
| T62 | Thêm và sửa sản phẩm | [quan-tri/them-sua-san-pham.html](quan-tri/them-sua-san-pham.html) | [quan-tri.css](css/quan-tri.css) |
| T63 | Mã giảm giá | [quan-tri/ma-giam-gia.html](quan-tri/ma-giam-gia.html) | [quan-tri.css](css/quan-tri.css) |
| T64 | Đánh giá | [quan-tri/danh-gia.html](quan-tri/danh-gia.html) | [quan-tri.css](css/quan-tri.css) |

### C · Khách hàng và giao dịch (12 trang)

| Mã | Giao diện | File HTML | CSS bổ sung |
|---|---|---|---|
| T37 | Giỏ hàng | [mua-hang/gio-hang.html](mua-hang/gio-hang.html) | [mua-hang.css](css/mua-hang.css) |
| T38 | Thanh toán | [mua-hang/thanh-toan.html](mua-hang/thanh-toan.html) | [mua-hang.css](css/mua-hang.css) |
| T41 | Đăng nhập và đăng ký | [tai-khoan/dang-nhap.html](tai-khoan/dang-nhap.html) | [dang-nhap.css](css/dang-nhap.css) |
| T42 | Quên mật khẩu | [tai-khoan/quen-mat-khau.html](tai-khoan/quen-mat-khau.html) | [dang-nhap.css](css/dang-nhap.css), CSS nội bộ |
| T43 | Trang cá nhân | [tai-khoan/trang-ca-nhan.html](tai-khoan/trang-ca-nhan.html) | [trang-ca-nhan.css](css/trang-ca-nhan.css) |
| T44 | Đơn hàng của tôi | [don-hang/don-hang-cua-toi.html](don-hang/don-hang-cua-toi.html) | [don-hang.css](css/don-hang.css) |
| T45 | Tra cứu đơn hàng | [don-hang/tra-cuu-don.html](don-hang/tra-cuu-don.html) | [don-hang.css](css/don-hang.css) |
| T46 | Đơn hàng của khách | [don-hang/don-hang-khach.html](don-hang/don-hang-khach.html) | [don-hang.css](css/don-hang.css) |
| T57 | Đăng nhập quản trị | [quan-tri/dang-nhap-quan-tri.html](quan-tri/dang-nhap-quan-tri.html) | [quan-tri.css](css/quan-tri.css), CSS nội bộ |
| T58 | Tổng quan quản trị | [quan-tri/tong-quan.html](quan-tri/tong-quan.html) | [quan-tri.css](css/quan-tri.css), CSS nội bộ |
| T59 | Quản lý đơn hàng | [quan-tri/quan-ly-don-hang.html](quan-tri/quan-ly-don-hang.html) | [quan-tri.css](css/quan-tri.css) |
| T60 | Khách hàng | [quan-tri/khach-hang.html](quan-tri/khach-hang.html) | [quan-tri.css](css/quan-tri.css) |

### D · Công cụ và cộng đồng (10 trang)

| Mã | Giao diện | File HTML | CSS bổ sung |
|---|---|---|---|
| T47 | Xây dựng cấu hình PC | [cong-cu/xay-dung-cau-hinh.html](cong-cu/xay-dung-cau-hinh.html) | [cong-cu.css](css/cong-cu.css) |
| T48 | Kiểm tra tương thích | [cong-cu/kiem-tra-tuong-thich.html](cong-cu/kiem-tra-tuong-thich.html) | [cong-cu.css](css/cong-cu.css) |
| T49 | Bố trí góc máy | [cong-cu/bo-tri-goc-may.html](cong-cu/bo-tri-goc-may.html) | [cong-cu.css](css/cong-cu.css), [bo-tri-goc-may.css](css/bo-tri-goc-may.css) |
| T50 | AI tư vấn cấu hình | [cong-cu/ai-tu-van.html](cong-cu/ai-tu-van.html) | [ai-tu-van.css](css/ai-tu-van.css) |
| T51 | Cộng đồng | [cong-dong/cong-dong.html](cong-dong/cong-dong.html) | [cong-dong.css](css/cong-dong.css) |
| T52 | Khung thép đỏ hai tầng, nguồn SFX nằm dưới | [cong-dong/khung-thep-do-hai-tang.html](cong-dong/khung-thep-do-hai-tang.html) | [cong-dong.css](css/cong-dong.css), [bai-viet.css](css/bai-viet.css) |
| T53 | Hộp ITX đỏ đen có quai xách đi LAN | [cong-dong/hop-itx-do-den-co-quai-xach.html](cong-dong/hop-itx-do-den-co-quai-xach.html) | [cong-dong.css](css/cong-dong.css), [bai-viet.css](css/bai-viet.css) |
| T54 | Khung ống nhựa PVC tự chế giá 150 nghìn | [cong-dong/khung-ong-nhua-pvc.html](cong-dong/khung-ong-nhua-pvc.html) | [cong-dong.css](css/cong-dong.css), [bai-viet.css](css/bai-viet.css) |
| T55 | Máy văn phòng không quạt trên giá chữ L | [cong-dong/may-khong-quat-gia-chu-l.html](cong-dong/may-khong-quat-gia-chu-l.html) | [cong-dong.css](css/cong-dong.css), [bai-viet.css](css/bai-viet.css) |
| T56 | Mini PC dựng đứng trên tấm mica trong suốt | [cong-dong/mini-pc-mica-trong-suot.html](cong-dong/mini-pc-mica-trong-suot.html) | [cong-dong.css](css/cong-dong.css), [bai-viet.css](css/bai-viet.css) |
