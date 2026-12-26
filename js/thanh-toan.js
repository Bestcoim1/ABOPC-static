/*
  =====================================================================
  TRANG THANH TOÁN
  Phần JavaScript này được viết với sự hỗ trợ của AI (Claude), vì môn học không dạy JS.
  =====================================================================
    1. Hiện tóm tắt đơn hàng từ giỏ hàng đã lưu.
    2. Khi bấm "Đặt hàng": kiểm tra từng ô (họ tên, số điện thoại, email, địa chỉ).
       Ô sai thì viền đỏ (class "loi") và hiện chữ báo lỗi bên dưới.
    3. Nếu hợp lệ: tạo đơn hàng, lưu vào danh sách đơn, xoá giỏ, hiện hộp thành công.
    4. Nhớ thông tin giao hàng (localStorage 'abopc-thong-tin-giao') để lần sau tự điền.
*/

var KHOA_THONG_TIN_GIAO = 'abopc-thong-tin-giao';

var form = document.getElementById('form-thanh-toan');
var gioHienTai = layGioHang();

function veTomTat() {
  var hop = document.getElementById('tom-tat-don');
  if (gioHienTai.length === 0) {
    document.getElementById('canh-bao-trong').hidden = false;
    return;
  }
  hop.innerHTML = '';
  for (var i = 0; i < gioHienTai.length; i++) {
    var sp = timSanPham(gioHienTai[i].id);
    var dong = document.createElement('div');
    dong.className = 'mon-tom-tat';
    dong.innerHTML = '<span></span><span></span>';
    dong.children[0].textContent = sp.ten + ' × ' + gioHienTai[i].soLuong;
    dong.children[1].textContent = dinhDangTien(sp.gia * gioHienTai[i].soLuong);
    hop.appendChild(dong);
  }
  var tien = tinhTien(gioHienTai);
  document.getElementById('tam-tinh').textContent = dinhDangTien(tien.tamTinh);
  document.getElementById('phi-giao').textContent = tien.phiGiao === 0 ? 'Miễn phí' : dinhDangTien(tien.phiGiao);
  document.getElementById('tong-cong').textContent = dinhDangTien(tien.tongCong);
}

// Báo lỗi cho một ô: viền đỏ + chữ đỏ bên dưới. loiChu rỗng = hết lỗi.
function baoLoi(o, loiChu) {
  o.classList.toggle('loi', loiChu !== '');
  o.parentElement.querySelector('.bao-loi').textContent = loiChu;
}

function kiemTraForm() {
  var hopLe = true;
  var hoTen = form.elements['ho-ten'];
  var sdt = form.elements['sdt'];
  var email = form.elements['email'];
  var diaChi = form.elements['dia-chi'];

  if (hoTen.value.trim().length < 2) {
    baoLoi(hoTen, 'Vui lòng nhập họ và tên.');
    hopLe = false;
  } else {
    baoLoi(hoTen, '');
  }

  // Số điện thoại Việt Nam: 10 chữ số, bắt đầu bằng 0
  if (!/^0\d{9}$/.test(sdt.value.trim())) {
    baoLoi(sdt, 'Số điện thoại gồm 10 chữ số, bắt đầu bằng 0.');
    hopLe = false;
  } else {
    baoLoi(sdt, '');
  }

  if (!/^\S+@\S+\.\S+$/.test(email.value.trim())) {
    baoLoi(email, 'Email chưa đúng, ví dụ: ten@gmail.com');
    hopLe = false;
  } else {
    baoLoi(email, '');
  }

  if (diaChi.value.trim().length < 5) {
    baoLoi(diaChi, 'Vui lòng nhập địa chỉ nhận hàng.');
    hopLe = false;
  } else {
    baoLoi(diaChi, '');
  }
  return hopLe;
}

form.addEventListener('submit', function (suKien) {
  suKien.preventDefault();   // không gửi form đi (vì không có máy chủ)

  if (gioHienTai.length === 0) {
    hienThongBao('Giỏ hàng đang trống.');
    return;
  }
  if (!kiemTraForm()) {
    rungCacOLoi(form);                            // các ô sai rung nhẹ
    form.querySelector('.o-nhap.loi').focus();   // đưa con trỏ tới ô sai đầu tiên
    return;
  }

  // Tạo mã đơn ngẫu nhiên dạng ABO-123456
  var maDon = 'ABO-' + Math.floor(100000 + Math.random() * 900000);
  var donHang = {
    ma: maDon,
    ngay: new Date().toLocaleDateString('vi-VN'),
    ten: form.elements['ho-ten'].value.trim(),
    email: form.elements['email'].value.trim().toLowerCase(),
    diaChi: form.elements['dia-chi'].value.trim() + ', ' + form.elements['tinh'].value,
    thanhToan: form.elements['thanh-toan'].value,
    mon: gioHienTai,
    tong: tinhTien(gioHienTai).tongCong,
    buoc: 1   // 1 = Đã đặt, 2 = Đã xác nhận, 3 = Đang giao, 4 = Đã giao
  };

  // Nhớ thông tin giao hàng cho lần đặt sau (không lưu ghi chú)
  luuDuLieu(KHOA_THONG_TIN_GIAO, {
    hoTen: form.elements['ho-ten'].value.trim(),
    sdt: form.elements['sdt'].value.trim(),
    email: form.elements['email'].value.trim(),
    diaChi: form.elements['dia-chi'].value.trim(),
    tinh: form.elements['tinh'].value
  });

  var cacDon = docDuLieu(KHOA_DON_HANG, []);
  cacDon.unshift(donHang);   // đơn mới nhất lên đầu
  luuDuLieu(KHOA_DON_HANG, cacDon);
  luuDuLieu(KHOA_GIO, []);
  capNhatSoDem();

  document.querySelector('.gio-hai-cot').hidden = true;
  document.getElementById('ma-don-moi').textContent = maDon;
  document.getElementById('dat-thanh-cong').hidden = false;
  window.scrollTo(0, 0);
});

// Tự điền tên và email nếu đã đăng nhập
var taiKhoan = layTaiKhoan();   // null nếu chưa đăng nhập hoặc phiên đã hết hạn
if (taiKhoan) {
  form.elements['ho-ten'].value = taiKhoan.ten;
  form.elements['email'].value = taiKhoan.email;
}

// Tự điền thông tin giao hàng đã dùng ở lần đặt trước
var thongTinCu = docDuLieu(KHOA_THONG_TIN_GIAO, null);
if (thongTinCu) {
  if (!form.elements['ho-ten'].value) form.elements['ho-ten'].value = thongTinCu.hoTen;
  if (!form.elements['email'].value) form.elements['email'].value = thongTinCu.email;
  form.elements['sdt'].value = thongTinCu.sdt;
  form.elements['dia-chi'].value = thongTinCu.diaChi;
  form.elements['tinh'].value = thongTinCu.tinh;
  document.getElementById('da-dien-san').hidden = false;
}

// "Xoá thông tin đã lưu": quên thông tin cũ và làm trống các ô
document.getElementById('xoa-thong-tin-luu').addEventListener('click', function () {
  localStorage.removeItem(KHOA_THONG_TIN_GIAO);
  form.elements['sdt'].value = '';
  form.elements['dia-chi'].value = '';
  if (!taiKhoan) {
    form.elements['ho-ten'].value = '';
    form.elements['email'].value = '';
  }
  document.getElementById('da-dien-san').hidden = true;
  form.elements['ho-ten'].focus();
});

veTomTat();
