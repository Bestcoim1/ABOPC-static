/*
  =====================================================================
  TRANG GIỎ HÀNG
  Phần JavaScript này được viết với sự hỗ trợ của AI (Claude), vì môn học không dạy JS.
  =====================================================================
  Đọc giỏ hàng đã lưu (localStorage), vẽ mỗi món thành một dòng bằng khuôn
  <template id="khuon-dong-gio">, rồi tính tiền. Mỗi lần đổi số lượng hay xoá,
  ta lưu lại giỏ và vẽ lại toàn bộ (cách đơn giản, dễ hiểu nhất).

  Các trường hợp lỗi được kiểm tra mỗi lần vẽ:
    - Sản phẩm đã HẾT HÀNG             -> dòng báo đỏ, khoá nút thanh toán
    - Số lượng NHIỀU HƠN SỐ CÒN TRONG KHO -> dòng báo đỏ + nút "Giảm về N", khoá thanh toán
    - GIÁ ĐÃ THAY ĐỔI so với lúc bỏ vào giỏ -> dòng báo vàng, vẫn thanh toán được
    - Sản phẩm đã NGỪNG BÁN (không còn trong dữ liệu) -> tự bỏ khỏi giỏ và báo vàng
  Muốn xem thử tất cả lỗi: mở mua-hang/gio-hang.html?demo=loi (nạp sẵn một giỏ hàng mẫu).
*/

var danhSachGio = document.getElementById('danh-sach-gio');


/* ---------- Giỏ hàng mẫu để demo các trường hợp lỗi ---------- */
if (layThamSo('demo') === 'loi') {
  luuDuLieu(KHOA_GIO, [
    { id: '9', soLuong: 1, giaLuc: 6630000 },     // Gigabyte X670: đã hết hàng
    { id: '2', soLuong: 5, giaLuc: 25500000 },    // RTX 4080 Super: kho chỉ còn 2
    { id: '1', soLuong: 1, giaLuc: 15990000 },    // i9-14900K: giá đã GIẢM
    { id: '4', soLuong: 2, giaLuc: 3090000 },     // RAM Corsair: giá đã TĂNG
    { id: '999', soLuong: 1, giaLuc: 1000000 }    // mã không còn bán
  ]);
  // Bỏ ?demo=loi trên địa chỉ để tải lại trang không bị nạp lại giỏ mẫu
  history.replaceState(null, '', window.location.pathname);
}


/* ---------- Kiểm tra một món trong giỏ ----------
   Trả về { loi: 'het-hang' | 'vuot-kho' | '', giaDoi: true/false } */
function kiemTraMon(mon) {
  var sp = timSanPham(mon.id);
  var ketQua = { loi: '', giaDoi: false };
  if (laySoTon(mon.id) === 0) {
    ketQua.loi = 'het-hang';
  } else if (mon.soLuong > soToiDa(mon.id)) {
    ketQua.loi = 'vuot-kho';
  }
  if (mon.giaLuc && mon.giaLuc !== sp.gia) {
    ketQua.giaDoi = true;
  }
  return ketQua;
}


/* ---------- Bỏ các sản phẩm đã ngừng bán ---------- */
function boMonNgungBan() {
  var gio = layGioHang();
  var conLai = [];
  var soBo = 0;
  for (var i = 0; i < gio.length; i++) {
    if (timSanPham(gio[i].id)) conLai.push(gio[i]);
    else soBo++;
  }
  if (soBo > 0) {
    luuDuLieu(KHOA_GIO, conLai);
    document.getElementById('chu-canh-bao-ngung-ban').textContent =
      soBo + ' sản phẩm trong giỏ đã ngừng kinh doanh nên được bỏ ra khỏi giỏ.';
    document.getElementById('canh-bao-ngung-ban').hidden = false;
  }
}


/* ---------- Vẽ giỏ hàng ---------- */
function veGioHang() {
  var gio = layGioHang();
  var coHang = gio.length > 0;

  // Giỏ trống thì hiện hộp "Giỏ hàng trống", ngược lại hiện danh sách
  document.getElementById('gio-trong').hidden = coHang;
  document.getElementById('gio-co-hang').hidden = !coHang;
  document.getElementById('so-mon').textContent = demSoMon(gio);

  danhSachGio.innerHTML = '';
  var khuon = document.getElementById('khuon-dong-gio');
  var soHetHang = 0;
  var soVuotKho = 0;
  var soGiaDoi = 0;

  for (var i = 0; i < gio.length; i++) {
    var sp = timSanPham(gio[i].id);
    if (!sp) continue;
    var dong = khuon.content.firstElementChild.cloneNode(true);
    dong.querySelector('.dong-gio-anh').src = GOC + sp.anh;
    dong.querySelector('.dong-gio-anh').alt = sp.ten;
    dong.querySelector('.dong-gio-loai').textContent = sp.loai;
    dong.querySelector('.dong-gio-ten').textContent = sp.ten;
    dong.querySelector('.dong-gio-ten').href = GOC + sp.duongDan;
    dong.querySelector('.dong-gio-gia').textContent = dinhDangTien(sp.gia) + ' / cái';
    dong.querySelector('input').value = gio[i].soLuong;
    dong.querySelector('input').max = Math.max(1, soToiDa(sp.id));
    dong.querySelector('.dong-gio-thanh-tien').textContent = dinhDangTien(sp.gia * gio[i].soLuong);

    // Ghi nhớ vị trí món hàng trên các nút để biết bấm vào món nào
    dong.querySelector('.nut-tru').setAttribute('data-vi-tri', i);
    dong.querySelector('.nut-cong').setAttribute('data-vi-tri', i);
    dong.querySelector('input').setAttribute('data-vi-tri', i);
    dong.querySelector('.nut-xoa').setAttribute('data-vi-tri', i);

    // Báo lỗi riêng cho món này
    var kiemTra = kiemTraMon(gio[i]);
    var bao = dong.querySelector('.dong-gio-bao');
    if (kiemTra.loi === 'het-hang') {
      soHetHang++;
      dong.classList.add('dong-gio-loi');
      bao.textContent = 'Sản phẩm này vừa hết hàng. Hãy xoá khỏi giỏ để tiếp tục thanh toán.';
      bao.hidden = false;
      // Hết hàng thì không cho đổi số lượng
      dong.querySelector('.nut-tru').disabled = true;
      dong.querySelector('.nut-cong').disabled = true;
      dong.querySelector('input').disabled = true;
    } else if (kiemTra.loi === 'vuot-kho') {
      soVuotKho++;
      dong.classList.add('dong-gio-loi');
      bao.textContent = 'Kho chỉ còn ' + soToiDa(sp.id) + ' sản phẩm, bạn đang chọn ' + gio[i].soLuong + '. ';
      var nutGiam = document.createElement('button');
      nutGiam.type = 'button';
      nutGiam.className = 'nut-giam-ve';
      nutGiam.setAttribute('data-vi-tri', i);
      nutGiam.textContent = 'Giảm về ' + soToiDa(sp.id);
      bao.appendChild(nutGiam);
      bao.hidden = false;
    }
    if (kiemTra.giaDoi) soGiaDoi++;
    if (kiemTra.giaDoi && !kiemTra.loi) {
      var tang = sp.gia > gio[i].giaLuc;
      bao.textContent = 'Giá đã ' + (tang ? 'tăng' : 'giảm') + ': ' +
        dinhDangTien(gio[i].giaLuc) + ' → ' + dinhDangTien(sp.gia) + '.';
      bao.className = 'dong-gio-bao bao-vang';
      bao.hidden = false;
    }
    danhSachGio.appendChild(dong);
  }

  // Hộp cảnh báo đỏ ở trên + khoá nút thanh toán
  var coLoiKho = soHetHang + soVuotKho > 0;
  var chuLoi = [];
  if (soHetHang > 0) chuLoi.push(soHetHang + ' sản phẩm đã hết hàng');
  if (soVuotKho > 0) chuLoi.push(soVuotKho + ' sản phẩm đặt nhiều hơn số còn trong kho');
  document.getElementById('chu-canh-bao-kho').textContent = chuLoi.join(', ') + '.';
  document.getElementById('canh-bao-kho').hidden = !coLoiKho;
  document.getElementById('nut-thanh-toan').hidden = coLoiKho;
  document.getElementById('nut-thanh-toan-khoa').hidden = !coLoiKho;
  document.getElementById('ly-do-khoa').hidden = !coLoiKho;

  // Hộp cảnh báo vàng: giá thay đổi
  document.getElementById('chu-canh-bao-gia').textContent =
    soGiaDoi + ' sản phẩm có giá khác lúc bạn bỏ vào giỏ. Tổng tiền đã tính theo giá mới.';
  document.getElementById('canh-bao-gia').hidden = soGiaDoi === 0;

  var tien = tinhTien(gio);
  document.getElementById('tam-tinh').textContent = dinhDangTien(tien.tamTinh);
  document.getElementById('phi-giao').textContent = tien.phiGiao === 0 ? 'Miễn phí' : dinhDangTien(tien.phiGiao);
  document.getElementById('tong-cong').textContent = dinhDangTien(tien.tongCong);
  veMienPhiGiao(tien.tamTinh);
  capNhatSoDem();
}

/* ---------- Thanh "còn thiếu bao nhiêu để được miễn phí giao" ----------
   MUC_MIEN_PHI_GIAO = 2.550.000 ₫ (khai báo trong chung.js, cùng chỗ tính phí giao).
   Độ dài thanh = tạm tính / mức miễn phí, tối đa 100%. */
function veMienPhiGiao(tamTinh) {
  var chu = document.getElementById('chu-mien-phi');
  var thanh = document.getElementById('thanh-mien-phi');
  var conThieu = MUC_MIEN_PHI_GIAO - tamTinh;
  if (conThieu > 0) {
    chu.textContent = 'Mua thêm ' + dinhDangTien(conThieu) + ' để được miễn phí giao hàng.';
    thanh.style.width = Math.round(tamTinh / MUC_MIEN_PHI_GIAO * 100) + '%';
    thanh.classList.remove('du');
  } else {
    chu.textContent = 'Đơn của bạn đã được miễn phí giao hàng.';
    thanh.style.width = '100%';
    thanh.classList.add('du');       // đủ mức: thanh đổi sang màu xanh
  }
}

/* ---------- Hoàn tác ----------
   Trước khi xoá, chép lại giỏ cũ vào biến gioTruocKhiXoa.
   Bấm "Hoàn tác" trên thông báo thì lưu lại giỏ cũ và vẽ lại. */
var gioTruocKhiXoa = null;

function hoanTacXoa() {
  if (!gioTruocKhiXoa) return;
  luuDuLieu(KHOA_GIO, gioTruocKhiXoa);
  gioTruocKhiXoa = null;
  veGioHang();
  hienThongBao('Đã khôi phục giỏ hàng.');
}

function doiSoLuongTrongGio(viTri, soMoi) {
  var gio = layGioHang();
  var toiDa = soToiDa(gio[viTri].id);
  if (soMoi < 1) soMoi = 1;
  if (soMoi > toiDa) {
    soMoi = toiDa;
    hienThongBao(toiDa < 10 ? 'Kho chỉ còn ' + toiDa + ' sản phẩm này.' : 'Mỗi đơn mua tối đa 10 sản phẩm này.', '', '', true);
  }
  gio[viTri].soLuong = soMoi;
  luuDuLieu(KHOA_GIO, gio);
  veGioHang();
}

// Bấm nút trong danh sách giỏ
danhSachGio.addEventListener('click', function (suKien) {
  var nut = suKien.target.closest('button');
  if (!nut) return;
  var viTri = parseInt(nut.getAttribute('data-vi-tri'), 10);
  var gio = layGioHang();

  if (nut.classList.contains('nut-tru')) {
    doiSoLuongTrongGio(viTri, gio[viTri].soLuong - 1);
  } else if (nut.classList.contains('nut-cong')) {
    doiSoLuongTrongGio(viTri, gio[viTri].soLuong + 1);
  } else if (nut.classList.contains('nut-giam-ve')) {
    gio[viTri].soLuong = soToiDa(gio[viTri].id);
    luuDuLieu(KHOA_GIO, gio);
    veGioHang();
  } else if (nut.classList.contains('nut-xoa')) {
    gioTruocKhiXoa = layGioHang(); // chép giỏ cũ để còn hoàn tác
    var tenMon = timSanPham(gio[viTri].id).ten;
    gio.splice(viTri, 1);          // splice: xoá 1 phần tử tại vị trí viTri
    luuDuLieu(KHOA_GIO, gio);
    veGioHang();
    hienThongBao('Đã xoá "' + tenMon + '" khỏi giỏ.', 'Hoàn tác', hoanTacXoa);
  }
});

// Gõ số trực tiếp vào ô số lượng
danhSachGio.addEventListener('change', function (suKien) {
  var o = suKien.target;
  doiSoLuongTrongGio(parseInt(o.getAttribute('data-vi-tri'), 10), parseInt(o.value, 10) || 1);
});

// "Sửa giúp tôi": bỏ món hết hàng, giảm món vượt kho về đúng số còn lại
document.getElementById('nut-tu-sua').addEventListener('click', function () {
  var gio = layGioHang();
  var gioMoi = [];
  for (var i = 0; i < gio.length; i++) {
    var toiDa = soToiDa(gio[i].id);
    if (toiDa === 0) continue;                       // hết hàng: bỏ ra
    if (gio[i].soLuong > toiDa) gio[i].soLuong = toiDa;
    gioMoi.push(gio[i]);
  }
  luuDuLieu(KHOA_GIO, gioMoi);
  veGioHang();
  hienThongBao('Đã bỏ sản phẩm hết hàng và giảm số lượng theo kho.');
});

// "Đã hiểu": lấy giá mới làm giá lúc bỏ vào giỏ, nên không báo nữa
document.getElementById('nut-da-hieu-gia').addEventListener('click', function () {
  var gio = layGioHang();
  for (var i = 0; i < gio.length; i++) {
    var sp = timSanPham(gio[i].id);
    if (sp) gio[i].giaLuc = sp.gia;
  }
  luuDuLieu(KHOA_GIO, gio);
  veGioHang();
});

// "Xoá toàn bộ giỏ hàng": mở hộp xác nhận <dialog> thay cho confirm()
var hopXoaGio = document.getElementById('hop-xoa-gio');
document.getElementById('xoa-gio').addEventListener('click', function () {
  hopXoaGio.showModal();                        // mở hộp, phím Esc để đóng
  document.getElementById('nut-giu-gio').focus();   // con trỏ ở nút an toàn
});
document.getElementById('nut-giu-gio').addEventListener('click', function () {
  hopXoaGio.close();
});
document.getElementById('nut-xac-nhan-xoa').addEventListener('click', function () {
  hopXoaGio.close();
  gioTruocKhiXoa = layGioHang();
  luuDuLieu(KHOA_GIO, []);
  veGioHang();
  hienThongBao('Đã xoá toàn bộ giỏ hàng.', 'Hoàn tác', hoanTacXoa);
});

boMonNgungBan();
veGioHang();
