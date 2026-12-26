/*
  =====================================================================
  ĐƠN HÀNG CỦA TÔI (don-hang/don-hang-cua-toi.html) VÀ TRA CỨU ĐƠN (don-hang/tra-cuu-don.html, don-hang/don-hang-khach.html)
  Phần JavaScript này được viết với sự hỗ trợ của AI (Claude), vì môn học không dạy JS.
  =====================================================================
  Đơn hàng được tạo ở trang Thanh toán và lưu trong localStorage.
  Mỗi đơn có "buoc" từ 1 đến 4 để vẽ thanh tiến trình giao hàng.
  (Trang Quản trị > Đơn hàng có nút chuyển đơn sang bước tiếp theo.)
*/

var TEN_BUOC = ['Đã đặt', 'Đã xác nhận', 'Đang giao', 'Đã giao'];

// Tạo khối HTML cho một đơn hàng
function taoKhoiDon(don) {
  var khoi = document.createElement('div');
  khoi.className = 'don';

  var dsMon = '';
  for (var i = 0; i < don.mon.length; i++) {
    var sp = timSanPham(don.mon[i].id);
    if (sp) dsMon += '<p class="don-mon">' + sp.ten + ' × ' + don.mon[i].soLuong + '</p>';
  }

  var thanhTienTrinh = '';
  for (var b = 1; b <= 4; b++) {
    thanhTienTrinh += '<div class="buoc' + (b <= don.buoc ? ' xong' : '') + '">' + TEN_BUOC[b - 1] + '</div>';
  }

  khoi.innerHTML =
    '<div class="don-dau">' +
      '<div><p class="don-ma">' + don.ma + '</p><p class="don-ngay">Đặt ngày ' + don.ngay + ' · ' + don.thanhToan + '</p></div>' +
      '<span class="trang-thai">' + TEN_BUOC[don.buoc - 1] + '</span>' +
    '</div>' +
    '<div class="tien-trinh">' + thanhTienTrinh + '</div>' +
    dsMon +
    '<p class="don-tong">Tổng cộng: ' + dinhDangTien(don.tong) + '</p>';
  return khoi;
}

/* ---------- Trang Đơn hàng của tôi ---------- */
var danhSachDon = document.getElementById('danh-sach-don');
if (danhSachDon) {
  var cacDon = docDuLieu(KHOA_DON_HANG, []);
  document.getElementById('don-trong').hidden = cacDon.length > 0;
  document.getElementById('co-don').hidden = cacDon.length === 0;
  for (var i = 0; i < cacDon.length; i++) {
    danhSachDon.appendChild(taoKhoiDon(cacDon[i]));
  }
}

/* ---------- Trang Tra cứu đơn ---------- */
var formTraCuu = document.getElementById('form-tra-cuu');
if (formTraCuu) {
  formTraCuu.addEventListener('submit', function (suKien) {
    suKien.preventDefault();
    var oMa = formTraCuu.elements['ma-don'];
    var oEmail = formTraCuu.elements['email'];
    var ma = oMa.value.trim().toUpperCase();
    var email = oEmail.value.trim().toLowerCase();

    oMa.parentElement.querySelector('.bao-loi').textContent = ma ? '' : 'Vui lòng nhập mã đơn.';
    oEmail.parentElement.querySelector('.bao-loi').textContent = email ? '' : 'Vui lòng nhập email.';
    if (!ma || !email) {
      rungLen(formTraCuu);
      return;
    }

    var ketQua = document.getElementById('ket-qua-tra-cuu');
    ketQua.hidden = false;
    ketQua.innerHTML = '';

    var cacDon = docDuLieu(KHOA_DON_HANG, []);
    var donTimThay = null;
    for (var i = 0; i < cacDon.length; i++) {
      if (cacDon[i].ma === ma && cacDon[i].email === email) {
        donTimThay = cacDon[i];
      }
    }

    if (donTimThay) {
      ketQua.appendChild(taoKhoiDon(donTimThay));
    } else {
      ketQua.innerHTML = '<p class="bao-loi">Không tìm thấy đơn hàng. Kiểm tra lại mã đơn và email.</p>';
      rungLen(formTraCuu);
    }
  });
}
