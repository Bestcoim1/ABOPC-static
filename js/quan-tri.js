/*
  =====================================================================
  CÁC TRANG QUẢN TRỊ (quan-tri/)
  Phần JavaScript này được viết với sự hỗ trợ của AI (Claude), vì môn học không dạy JS.
  =====================================================================
  Trang Tổng quan: đếm sản phẩm, đơn hàng, doanh thu, số sản phẩm hết hàng.
  Trang Đơn hàng: liệt kê mọi đơn đã đặt trên trình duyệt này và có nút
  "Bước tiếp" để giả lập cửa hàng xác nhận / giao đơn.
  (Thêm 13/12)
  Trang Đăng nhập: kiểm tra tài khoản demo admin@abopc.vn / admin123.
  Trang Thêm / sửa sản phẩm: mở với ?id=... thì điền sẵn thông tin, xem trước ảnh,
  kiểm tra giá. KHÔNG ghi vào dữ liệu thật (chỉ minh hoạ).
  Trang Khách hàng: thêm khách từ các đơn đã đặt trên trình duyệt này.
  Ô tìm nhanh trên các bảng: ẩn những dòng không chứa chữ đã gõ.
*/

var TRANG_THAI = ['Đã đặt', 'Đã xác nhận', 'Đang giao', 'Đã giao'];
var cacDon = docDuLieu(KHOA_DON_HANG, []);

function dongDon(don, viTri, coNut) {
  var soMon = 0;
  for (var i = 0; i < don.mon.length; i++) soMon += don.mon[i].soLuong;
  var html = '<tr>' +
    '<td><strong>' + don.ma + '</strong></td>' +
    '<td>' + don.ngay + '</td>' +
    '<td>' + don.ten + '<br><span class="chu-mo">' + don.email + '</span></td>' +
    (coNut ? '<td>' + soMon + '</td>' : '') +
    '<td>' + dinhDangTien(don.tong) + '</td>' +
    '<td><span class="nhan-trang-thai">' + TRANG_THAI[don.buoc - 1] + '</span>';
  if (coNut && don.buoc < 4) {
    html += ' <button class="nut nut-vien nut-nho" type="button" data-buoc-tiep="' + viTri + '">Bước tiếp</button>';
  }
  return html + '</td></tr>';
}

/* ---------- Tổng quan ---------- */
if (document.getElementById('so-san-pham')) {
  var doanhThu = 0;
  for (var i = 0; i < cacDon.length; i++) doanhThu += cacDon[i].tong;
  var soHet = SAN_PHAM.filter(function (sp) { return !sp.conHang; }).length;

  document.getElementById('so-san-pham').textContent = SAN_PHAM.length;
  document.getElementById('so-don-hang').textContent = cacDon.length;
  document.getElementById('doanh-thu').textContent = dinhDangTien(doanhThu);
  document.getElementById('so-het-hang').textContent = soHet;

  if (cacDon.length > 0) {
    var html = '';
    for (var j = 0; j < Math.min(5, cacDon.length); j++) html += dongDon(cacDon[j], j, false);
    document.getElementById('bang-don-moi').innerHTML = html;
  }
}

/* ---------- Đơn hàng ---------- */
var bangDon = document.getElementById('bang-don-hang');

function veBangDon() {
  if (cacDon.length === 0) return;
  var html = '';
  for (var i = 0; i < cacDon.length; i++) html += dongDon(cacDon[i], i, true);
  bangDon.innerHTML = html;
}

if (bangDon) {
  bangDon.addEventListener('click', function (suKien) {
    var nut = suKien.target.closest('[data-buoc-tiep]');
    if (!nut) return;
    var viTri = parseInt(nut.getAttribute('data-buoc-tiep'), 10);
    cacDon[viTri].buoc++;
    luuDuLieu(KHOA_DON_HANG, cacDon);
    veBangDon();
  });
  veBangDon();
}


/* ---------- Đăng nhập quản trị (tài khoản minh hoạ) ---------- */
var KHOA_QUAN_TRI = 'abopc-quan-tri';   // {email} khi quản trị viên đã đăng nhập
var formQuanTri = document.getElementById('form-dang-nhap-qt');

if (formQuanTri) {
  formQuanTri.addEventListener('submit', function (suKien) {
    suKien.preventDefault();
    var oEmail = formQuanTri.elements['email'];
    var oMatKhau = formQuanTri.elements['mat-khau'];
    var loi = document.getElementById('loi-dang-nhap');

    if (oEmail.value.trim().toLowerCase() === 'admin@abopc.vn' && oMatKhau.value === 'admin123') {
      luuDuLieu(KHOA_QUAN_TRI, { email: 'admin@abopc.vn' });
      window.location.href = formQuanTri.getAttribute('action');
    } else {
      oEmail.classList.add('loi');
      oMatKhau.classList.add('loi');
      loi.textContent = 'Email hoặc mật khẩu chưa đúng. Hãy dùng tài khoản minh hoạ bên dưới.';
      rungLen(formQuanTri);   // cả hộp đăng nhập rung nhẹ
    }
  });
}

// Hiện email người đang đăng nhập ở cột menu
var nguoiQuanTri = docDuLieu(KHOA_QUAN_TRI, null);
if (nguoiQuanTri && document.getElementById('email-quan-tri')) {
  document.getElementById('email-quan-tri').textContent = nguoiQuanTri.email;
}

// Bấm "Đăng xuất": xoá thông tin đăng nhập rồi để liên kết đưa về trang đăng nhập
var nutDangXuat = document.querySelector('[data-dang-xuat]');
if (nutDangXuat) {
  nutDangXuat.addEventListener('click', function () {
    localStorage.removeItem(KHOA_QUAN_TRI);
  });
}


/* ---------- Ô tìm nhanh trên bảng ---------- */
var cacOTim = document.querySelectorAll('[data-loc-bang]');
for (var t = 0; t < cacOTim.length; t++) {
  cacOTim[t].addEventListener('input', function () {
    var tuKhoa = this.value.trim().toLowerCase();
    var bang = document.getElementById(this.getAttribute('data-loc-bang'));
    var cacDong = bang.querySelectorAll('tbody tr');
    for (var d = 0; d < cacDong.length; d++) {
      var chu = cacDong[d].textContent.toLowerCase();
      cacDong[d].hidden = chu.indexOf(tuKhoa) === -1;
    }
  });
}


/* ---------- Thêm / sửa sản phẩm ---------- */
var formSanPham = document.getElementById('form-san-pham');

if (formSanPham) {
  var o = formSanPham.elements;
  var anhXem = document.getElementById('xem-anh');
  var spSua = timSanPham(layThamSo('id'));

  // Chế độ Sửa: điền sẵn thông tin sản phẩm có id trên địa chỉ web
  if (spSua) {
    document.title = 'Sửa sản phẩm | Quản trị ABOPC';
    document.getElementById('tieu-de-form').textContent = 'Sửa sản phẩm';
    document.getElementById('duong-dan-cuoi').textContent = 'Sửa: ' + spSua.ten;
    o['ten'].value = spSua.ten;
    o['ma'].value = spSua.ma;
    o['hang'].value = spSua.hang;
    o['loai'].value = spSua.loai;
    o['gia'].value = spSua.gia;
    if (spSua.giaCu > 0) o['gia-cu'].value = spSua.giaCu;
    o['nhan'].value = spSua.nhan;
    o['con-hang'].value = spSua.conHang ? 'co' : 'khong';
    for (var s = 0; s < spSua.thongSo.length && s < 2; s++) {
      o['ts-ten-' + (s + 1)].value = spSua.thongSo[s][0];
      o['ts-gia-tri-' + (s + 1)].value = spSua.thongSo[s][1];
    }
    anhXem.src = GOC + spSua.anh;
  }

  // Chọn ảnh từ máy: hiện ngay trong khung xem trước
  o['anh'].addEventListener('change', function () {
    if (this.files.length > 0) {
      anhXem.src = URL.createObjectURL(this.files[0]);
    }
  });

  // Bấm Lưu: trình duyệt đã kiểm tra các ô required, ở đây kiểm tra thêm giá gốc
  formSanPham.addEventListener('submit', function (suKien) {
    suKien.preventDefault();
    var gia = Number(o['gia'].value);
    var giaCu = Number(o['gia-cu'].value);
    var loiGia = document.getElementById('loi-gia');

    if (o['gia-cu'].value !== '' && giaCu <= gia) {
      o['gia-cu'].classList.add('loi');
      loiGia.textContent = 'Giá gốc phải lớn hơn giá bán (hoặc để trống nếu không giảm giá).';
      rungLen(o['gia-cu']);
      return;
    }
    o['gia-cu'].classList.remove('loi');
    loiGia.textContent = '';
    document.getElementById('thong-bao-luu').textContent =
      'Đã lưu "' + o['ten'].value.trim() + '" (minh hoạ: dữ liệu thật không thay đổi vì không có máy chủ).';
  });
}


/* ---------- Khách hàng: thêm khách từ các đơn đã đặt ---------- */
var bangKhach = document.getElementById('bang-khach-hang');

if (bangKhach) {
  var khachTheoEmail = {};   // gộp các đơn có cùng email thành 1 khách
  for (var k = 0; k < cacDon.length; k++) {
    var don = cacDon[k];
    if (!khachTheoEmail[don.email]) {
      khachTheoEmail[don.email] = { ten: don.ten, email: don.email, diaChi: don.diaChi, soDon: 0, tong: 0 };
    }
    khachTheoEmail[don.email].soDon++;
    khachTheoEmail[don.email].tong += don.tong;
  }

  for (var email in khachTheoEmail) {
    if (bangKhach.textContent.indexOf(email) !== -1) continue;   // đã có trong bảng
    var kh = khachTheoEmail[email];
    var tinh = kh.diaChi.split(', ').pop();
    bangKhach.innerHTML += '<tr>' +
      '<td><strong>' + kh.ten + '</strong><br><span class="chu-mo">' + kh.email + '</span></td>' +
      '<td>—</td>' +
      '<td>' + tinh + '</td>' +
      '<td>' + kh.soDon + '</td>' +
      '<td>' + dinhDangTien(kh.tong) + '</td>' +
      '<td><span class="nhan-trang-thai moi">Từ đơn demo</span></td>' +
      '</tr>';
  }
}
