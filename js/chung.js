/*
  =====================================================================
  JAVASCRIPT DÙNG CHUNG CHO MỌI TRANG
  Phần JavaScript này được viết với sự hỗ trợ của AI (Claude), vì môn học không dạy JS.
  =====================================================================
  Nhiệm vụ của file:
    1. Lưu và đọc dữ liệu trong trình duyệt (localStorage): giỏ hàng, yêu thích,
       so sánh, cấu hình PC, đơn hàng, tài khoản.
    2. Cập nhật con số trên biểu tượng giỏ hàng và yêu thích ở đầu trang.
    3. Xử lý các nút "Thêm vào giỏ", tim (yêu thích), "So sánh", "Thêm vào cấu hình"
       trên MỌI trang (dùng một hàm lắng nghe sự kiện click cho cả trang).
    4. Hiện hộp thông báo nhỏ ở góc dưới bên phải.
    5. Báo lỗi khi: thêm quá số lượng trong kho, so sánh quá 3 món hoặc khác loại,
       ảnh không tải được (đổi sang ảnh thay thế), mất kết nối mạng.
  Lưu ý: không có máy chủ thật. Mọi dữ liệu chỉ nằm trên trình duyệt đang dùng.
*/


/* ---------- 1. Đường dẫn gốc của web ----------
   Trang ở thư mục con (vd: san-pham/chi-tiet/intel-core-i9-14900k.html) cần thêm "../../" trước đường dẫn ảnh.
   Ta lấy đường dẫn của chính file chung.js rồi bỏ đi phần "js/chung.js". */
var GOC = '';
(function () {
  var cacScript = document.getElementsByTagName('script');
  for (var i = 0; i < cacScript.length; i++) {
    var src = cacScript[i].getAttribute('src') || '';
    if (src.indexOf('js/chung.js') !== -1) {
      GOC = src.replace('js/chung.js', '');
    }
  }
})();


/* ---------- 2. Đọc / ghi localStorage ----------
   localStorage chỉ lưu được chữ (string), nên dùng JSON để đổi mảng/đối tượng sang chữ. */
function docDuLieu(ten, macDinh) {
  try {
    var chu = localStorage.getItem(ten);
    return chu ? JSON.parse(chu) : macDinh;
  } catch (loi) {
    return macDinh;
  }
}

function luuDuLieu(ten, giaTri) {
  try {
    localStorage.setItem(ten, JSON.stringify(giaTri));
  } catch (loi) {
    // Trình duyệt chặn lưu (ví dụ chế độ ẩn danh): bỏ qua
  }
}

// Tên các "ngăn" dữ liệu
var KHOA_GIO = 'abopc-gio-hang';          // [{id: '1', soLuong: 2}, ...]
var KHOA_YEU_THICH = 'abopc-yeu-thich';   // ['1', '5', ...]
var KHOA_SO_SANH = 'abopc-so-sanh';       // tối đa 3 id
var KHOA_CAU_HINH = 'abopc-cau-hinh';     // {cpu: '1', gpu: '2', ...}
var KHOA_DON_HANG = 'abopc-don-hang';     // danh sách đơn đã đặt
var KHOA_TAI_KHOAN = 'abopc-tai-khoan';   // {ten, email, hetHan} khi đã đăng nhập
var KHOA_DS_TAI_KHOAN = 'abopc-ds-tai-khoan';   // các tài khoản đã tạo (mô phỏng)

// Lấy tài khoản đang đăng nhập. Trả về null nếu chưa đăng nhập HOẶC phiên đã hết hạn.
// hetHan = thời điểm hết phiên (số mili-giây, xem tai-khoan.js). Không có hetHan = không hết hạn.
function layTaiKhoan() {
  var tk = docDuLieu(KHOA_TAI_KHOAN, null);
  if (tk && tk.hetHan && Date.now() > tk.hetHan) return null;
  return tk;
}

// true nếu đã từng đăng nhập nhưng phiên đã hết hạn
function phienDaHetHan() {
  var tk = docDuLieu(KHOA_TAI_KHOAN, null);
  return !!(tk && tk.hetHan && Date.now() > tk.hetHan);
}


/* ---------- 3. Hàm tiện ích ---------- */

// Tìm sản phẩm theo id trong mảng SAN_PHAM (file du-lieu-san-pham.js)
function timSanPham(id) {
  for (var i = 0; i < SAN_PHAM.length; i++) {
    if (SAN_PHAM[i].id === String(id)) {
      return SAN_PHAM[i];
    }
  }
  return null;
}

// 15040000 -> "15.040.000 ₫"
function dinhDangTien(so) {
  return so.toLocaleString('vi-VN') + ' ₫';
}

// Số sản phẩm còn trong kho. Hết hàng = 0. Không ghi trong TON_KHO thì coi là còn 10.
function laySoTon(id) {
  var sp = timSanPham(id);
  if (!sp || !sp.conHang) return 0;
  if (TON_KHO[sp.id] !== undefined) return TON_KHO[sp.id];
  return 10;
}

// Mỗi đơn mua tối đa 10 cái một sản phẩm, và không quá số còn trong kho
function soToiDa(id) {
  return Math.min(10, laySoTon(id));
}

// Lấy tham số trên địa chỉ web, ví dụ ?q=rtx -> layThamSo('q') = 'rtx'
function layThamSo(ten) {
  return new URLSearchParams(window.location.search).get(ten) || '';
}


/* ---------- 4. Giỏ hàng ---------- */

function layGioHang() {
  return docDuLieu(KHOA_GIO, []);
}

// Thêm vào giỏ. Trả về số lượng của món đó trong giỏ sau khi thêm,
// và daChamTran = true nếu muốn thêm nhiều hơn số còn trong kho.
function themVaoGio(id, soLuong) {
  var gio = layGioHang();
  var toiDa = soToiDa(id);
  var mon = null;
  for (var i = 0; i < gio.length; i++) {
    if (gio[i].id === id) mon = gio[i];
  }
  if (!mon) {
    // giaLuc: giá lúc bỏ vào giỏ, để sau này biết giá có thay đổi không
    mon = { id: id, soLuong: 0, giaLuc: timSanPham(id).gia };
    gio.push(mon);
  }
  var muonCo = mon.soLuong + soLuong;
  mon.soLuong = Math.min(toiDa, muonCo);
  luuDuLieu(KHOA_GIO, gio);
  capNhatSoDem();
  return { soLuong: mon.soLuong, daChamTran: muonCo > toiDa };
}

function demSoMon(gio) {
  var tong = 0;
  for (var i = 0; i < gio.length; i++) {
    tong += gio[i].soLuong;
  }
  return tong;
}

// Đơn từ mức này trở lên được miễn phí giao (trang giỏ hàng cũng dùng số này)
var MUC_MIEN_PHI_GIAO = 2550000;

// Tính tạm tính, phí giao (miễn phí từ 2.550.000 ₫) và tổng cộng
function tinhTien(gio) {
  var tamTinh = 0;
  for (var i = 0; i < gio.length; i++) {
    var sp = timSanPham(gio[i].id);
    if (sp) {
      tamTinh += sp.gia * gio[i].soLuong;
    }
  }
  var phiGiao = (tamTinh === 0 || tamTinh >= MUC_MIEN_PHI_GIAO) ? 0 : 50000;
  return { tamTinh: tamTinh, phiGiao: phiGiao, tongCong: tamTinh + phiGiao };
}


/* ---------- 5. Con số trên đầu trang ---------- */

function capNhatSoDem() {
  var oGio = document.getElementById('so-gio-hang');
  var oTim = document.getElementById('so-yeu-thich');
  var soMon = demSoMon(layGioHang());
  var soTim = docDuLieu(KHOA_YEU_THICH, []).length;
  // Chuỗi rỗng => CSS .con-so:empty sẽ ẩn vòng tròn đỏ
  if (oGio) oGio.textContent = soMon > 0 ? soMon : '';
  if (oTim) oTim.textContent = soTim > 0 ? soTim : '';
}


/* ---------- 5b. Rung ô / hộp khi nhập sai ----------
   Thêm class "rung" để chạy hiệu ứng @keyframes rung (viết trong css/chung.css).
   Xoá class rồi thêm lại để lần bấm sau vẫn rung. */
function rungLen(phanTu) {
  if (!phanTu) return;
  phanTu.classList.remove('rung');
  void phanTu.offsetWidth;          // buộc trình duyệt vẽ lại, để hiệu ứng chạy lại từ đầu
  phanTu.classList.add('rung');
}
// Rung mọi ô đang báo lỗi (class "loi") trong một form
function rungCacOLoi(form) {
  var cacO = form.querySelectorAll('.loi');
  for (var i = 0; i < cacO.length; i++) {
    rungLen(cacO[i]);
  }
}

/* ---------- 6. Thông báo nhỏ góc dưới ---------- */

var henGioThongBao = null;

// laLoi = true: hộp màu đỏ, trình đọc màn hình đọc ngay (role="alert")
// duongDan có thể là:
//   - một địa chỉ (chuỗi)  -> hiện liên kết, ví dụ "Xem giỏ"
//   - một hàm (function)   -> hiện NÚT, bấm thì chạy hàm đó, ví dụ "Hoàn tác"
function hienThongBao(noiDung, chuLienKet, duongDan, laLoi) {
  var hop = document.getElementById('thong-bao');
  if (!hop) {
    hop = document.createElement('div');
    hop.id = 'thong-bao';
    document.body.appendChild(hop);
  }
  hop.className = laLoi ? 'thong-bao thong-bao-loi' : 'thong-bao';
  hop.setAttribute('role', laLoi ? 'alert' : 'status');
  hop.textContent = noiDung;
  var coNut = typeof duongDan === 'function';
  if (chuLienKet && coNut) {
    var nutHanhDong = document.createElement('button');
    nutHanhDong.type = 'button';
    nutHanhDong.textContent = chuLienKet;
    nutHanhDong.addEventListener('click', function () {
      hop.hidden = true;
      duongDan();
    });
    hop.appendChild(nutHanhDong);
  } else if (chuLienKet) {
    var lienKet = document.createElement('a');
    lienKet.href = GOC + duongDan;
    lienKet.textContent = chuLienKet;
    hop.appendChild(lienKet);
  }
  hop.hidden = false;
  clearTimeout(henGioThongBao);
  // Thông báo có nút (Hoàn tác) để lâu hơn: 6 giây, để kịp bấm
  henGioThongBao = setTimeout(function () {
    hop.hidden = true;
  }, coNut ? 6000 : 3000);
}


/* ---------- 7. Tô màu nút yêu thích / so sánh đã chọn ---------- */

function danhDauNutDaChon() {
  var yeuThich = docDuLieu(KHOA_YEU_THICH, []);
  var soSanh = docDuLieu(KHOA_SO_SANH, []);
  var cacNutTim = document.querySelectorAll('[data-yeu-thich]');
  for (var i = 0; i < cacNutTim.length; i++) {
    var co = yeuThich.indexOf(cacNutTim[i].getAttribute('data-yeu-thich')) !== -1;
    cacNutTim[i].classList.toggle('da-chon', co);
  }
  var cacNutSoSanh = document.querySelectorAll('[data-so-sanh]');
  for (var j = 0; j < cacNutSoSanh.length; j++) {
    var co2 = soSanh.indexOf(cacNutSoSanh[j].getAttribute('data-so-sanh')) !== -1;
    cacNutSoSanh[j].classList.toggle('da-chon', co2);
  }
}


/* ---------- 8. Tạo thẻ sản phẩm từ <template id="khuon-sanpham"> ----------
   Dùng ở trang danh sách, yêu thích. Sao chép khuôn rồi điền chữ vào. */
function taoTheSanPham(sp) {
  var khuon = document.getElementById('khuon-sanpham');
  var the = khuon.content.firstElementChild.cloneNode(true);
  var duongDan = GOC + sp.duongDan;

  var nhan = the.querySelector('.sanpham-nhan');
  if (sp.nhan && sp.nhan !== 'Hết hàng') {
    nhan.textContent = sp.nhan;
    if (sp.nhan.charAt(0) !== '−') nhan.classList.add('nhan-den');
  } else {
    nhan.remove();
  }

  the.querySelector('.sanpham-tim').setAttribute('data-yeu-thich', sp.id);
  the.querySelector('.sanpham-anh').href = duongDan;
  var anh = the.querySelector('.sanpham-anh img');
  anh.src = GOC + sp.anh;
  anh.alt = sp.ten;
  if (!sp.conHang) {
    var chuHet = document.createElement('span');
    chuHet.className = 'het-hang';
    chuHet.textContent = 'HẾT HÀNG';
    the.querySelector('.sanpham-anh').appendChild(chuHet);
  }

  the.querySelector('.sanpham-loai').textContent = sp.loai;
  var tinhTrang = the.querySelector('.con-hang');
  tinhTrang.textContent = sp.conHang ? 'Còn hàng' : 'Tạm hết hàng';
  if (!sp.conHang) tinhTrang.classList.add('het');
  the.querySelector('.ma-sp').textContent = 'Mã: ' + sp.ma;

  var ten = the.querySelector('.sanpham-ten a');
  ten.href = duongDan;
  ten.textContent = sp.ten;

  var bangThongSo = the.querySelector('.thong-so');
  for (var i = 0; i < sp.thongSo.length; i++) {
    var dong = document.createElement('div');
    var dt = document.createElement('dt');
    var dd = document.createElement('dd');
    dt.textContent = sp.thongSo[i][0];
    dd.textContent = sp.thongSo[i][1];
    dong.appendChild(dt);
    dong.appendChild(dd);
    bangThongSo.appendChild(dong);
  }

  the.querySelector('.gia strong').textContent = dinhDangTien(sp.gia);
  var giaCu = the.querySelector('.gia del');
  if (sp.giaCu) giaCu.textContent = dinhDangTien(sp.giaCu);
  else giaCu.remove();

  var cacNut = the.querySelectorAll('.sanpham-nut button');
  cacNut[0].setAttribute('data-them-gio', sp.id);
  cacNut[0].disabled = !sp.conHang;
  cacNut[1].setAttribute('data-them-cau-hinh', sp.id);
  cacNut[2].setAttribute('data-so-sanh', sp.id);
  return the;
}


/* ---------- 9. Một hàm click cho cả trang ----------
   Thay vì gắn sự kiện cho từng nút, ta lắng nghe click trên toàn trang rồi xem
   người dùng vừa bấm vào nút nào (dựa vào thuộc tính data-...). */

// Danh mục sản phẩm -> ô trong công cụ Xây dựng cấu hình
var O_CAU_HINH = {
  'CPU': 'cpu', 'GPU': 'gpu', 'Bo mạch chủ': 'main', 'RAM': 'ram',
  'SSD': 'ssd', 'PSU': 'psu', 'Vỏ máy': 'case', 'Tản nhiệt': 'cooler'
};

document.addEventListener('click', function (suKien) {
  var nut;

  // a) Thêm vào giỏ
  nut = suKien.target.closest('[data-them-gio]');
  if (nut) {
    var id = nut.getAttribute('data-them-gio');
    var soLuong = 1;
    if (nut.hasAttribute('data-lay-so-luong')) {
      var oSoLuong = document.getElementById('so-luong');
      soLuong = Math.max(1, Math.min(10, parseInt(oSoLuong.value, 10) || 1));
    }
    if (laySoTon(id) === 0) {
      hienThongBao('Sản phẩm này đang tạm hết hàng.', '', '', true);
      return;
    }
    var ketQua = themVaoGio(id, soLuong);
    if (ketQua.daChamTran) {
      hienThongBao('Kho chỉ còn ' + soToiDa(id) + ' sản phẩm này. Giỏ của bạn đã có ' + ketQua.soLuong + '.', 'Xem giỏ', 'mua-hang/gio-hang.html', true);
    } else {
      hienThongBao('Đã thêm "' + timSanPham(id).ten + '" vào giỏ.', 'Xem giỏ', 'mua-hang/gio-hang.html');
    }
    return;
  }

  // a2) Mua ngay: bỏ vào giỏ (đúng số lượng đang chọn) rồi sang thẳng trang thanh toán
  nut = suKien.target.closest('[data-mua-ngay]');
  if (nut) {
    var idMua = nut.getAttribute('data-mua-ngay');
    if (laySoTon(idMua) === 0) {
      hienThongBao('Sản phẩm này đang tạm hết hàng.', '', '', true);
      return;
    }
    var oSo = document.getElementById('so-luong');
    var soMua = oSo ? Math.max(1, Math.min(10, parseInt(oSo.value, 10) || 1)) : 1;
    // Nếu giỏ đã có món này thì đặt lại đúng số đang chọn, không cộng dồn
    var gioMua = layGioHang();
    for (var k = 0; k < gioMua.length; k++) {
      if (gioMua[k].id === idMua) gioMua[k].soLuong = 0;
    }
    luuDuLieu(KHOA_GIO, gioMua);
    themVaoGio(idMua, soMua);
    window.location.href = GOC + 'mua-hang/thanh-toan.html';
    return;
  }

  // b) Yêu thích: bấm lần nữa để bỏ
  nut = suKien.target.closest('[data-yeu-thich]');
  if (nut) {
    var idTim = nut.getAttribute('data-yeu-thich');
    var ds = docDuLieu(KHOA_YEU_THICH, []);
    var viTri = ds.indexOf(idTim);
    if (viTri === -1) {
      ds.push(idTim);
      hienThongBao('Đã thêm vào danh sách yêu thích.', 'Xem', 'mua-hang/yeu-thich.html');
    } else {
      ds.splice(viTri, 1);
      hienThongBao('Đã bỏ khỏi danh sách yêu thích.');
    }
    luuDuLieu(KHOA_YEU_THICH, ds);
    capNhatSoDem();
    danhDauNutDaChon();
    // Trang Yêu thích cần vẽ lại danh sách
    if (typeof veYeuThich === 'function') veYeuThich();
    return;
  }

  // c) So sánh: tối đa 3 sản phẩm, và phải CÙNG LOẠI (CPU với CPU...)
  nut = suKien.target.closest('[data-so-sanh]');
  if (nut) {
    var idSs = nut.getAttribute('data-so-sanh');
    var dsSs = docDuLieu(KHOA_SO_SANH, []);
    var vt = dsSs.indexOf(idSs);
    var spDau = dsSs.length > 0 ? timSanPham(dsSs[0]) : null;   // món đầu tiên trong bảng
    var spMoi = timSanPham(idSs);
    if (vt !== -1) {
      dsSs.splice(vt, 1);
      hienThongBao('Đã bỏ khỏi bảng so sánh.');
    } else if (dsSs.length >= 3) {
      hienThongBao('Bảng so sánh đã đủ 3 sản phẩm. Bỏ bớt một món rồi thêm lại.', 'Mở bảng', 'mua-hang/so-sanh.html', true);
      return;
    } else if (spDau && spDau.loai !== spMoi.loai) {
      hienThongBao('Chỉ so sánh sản phẩm cùng loại. Bảng đang có ' + spDau.loai + ', còn đây là ' + spMoi.loai + '.', 'Mở bảng', 'mua-hang/so-sanh.html', true);
      return;
    } else {
      dsSs.push(idSs);
      hienThongBao('Đã thêm vào bảng so sánh (' + dsSs.length + '/3).', 'Xem', 'mua-hang/so-sanh.html');
    }
    luuDuLieu(KHOA_SO_SANH, dsSs);
    danhDauNutDaChon();
    return;
  }

  // d) Thêm vào cấu hình PC
  nut = suKien.target.closest('[data-them-cau-hinh]');
  if (nut) {
    var sp = timSanPham(nut.getAttribute('data-them-cau-hinh'));
    var o = O_CAU_HINH[sp.loai];
    if (!o) {
      hienThongBao('Sản phẩm này không thuộc cấu hình PC.');
      return;
    }
    var cauHinh = docDuLieu(KHOA_CAU_HINH, {});
    cauHinh[o] = sp.id;
    luuDuLieu(KHOA_CAU_HINH, cauHinh);
    hienThongBao('Đã đặt "' + sp.ten + '" vào cấu hình.', 'Xem cấu hình', 'cong-cu/xay-dung-cau-hinh.html');
  }
});


/* ---------- 10. Chạy khi trang vừa mở ---------- */
capNhatSoDem();
danhDauNutDaChon();

// Giữ lại từ khoá trong ô tìm kiếm ở đầu trang
var oTuKhoa = document.getElementById('tu-khoa');
if (oTuKhoa && layThamSo('q')) {
  oTuKhoa.value = layThamSo('q');
}


/* ---------- 11. Ảnh không tải được -> dùng ảnh thay thế ----------
   Sự kiện "error" của ảnh không nổi bọt lên trên, nên phải bắt ở giai đoạn
   capture (tham số thứ 3 = true). Ảnh đã lỗi TRƯỚC khi file này chạy thì
   kiểm tra bằng complete + naturalWidth === 0. */
function doiAnhThayThe(anh) {
  if (anh.classList.contains('anh-loi')) return;   // đã đổi rồi, tránh lặp vô hạn
  if (anh.classList.contains('icon')) return;      // icon nhỏ thì bỏ qua (alt rỗng nên không hiện gì)
  anh.classList.add('anh-loi');
  anh.src = GOC + 'images/anh-thay-the.svg';
  if (!anh.alt) anh.alt = 'Không tải được ảnh';
}

document.addEventListener('error', function (suKien) {
  if (suKien.target.tagName === 'IMG') doiAnhThayThe(suKien.target);
}, true);

for (var a = 0; a < document.images.length; a++) {
  var anhTrang = document.images[a];
  if (anhTrang.getAttribute('src') && anhTrang.complete && anhTrang.naturalWidth === 0) {
    doiAnhThayThe(anhTrang);
  }
}


/* ---------- 12. Mất kết nối mạng ----------
   Trình duyệt báo sự kiện "offline" khi mất mạng và "online" khi có lại. */
function hienMatMang(matMang) {
  var thanh = document.getElementById('thanh-mat-mang');
  if (!thanh) {
    thanh = document.createElement('div');
    thanh.id = 'thanh-mat-mang';
    thanh.className = 'thanh-mat-mang';
    thanh.setAttribute('role', 'alert');
    thanh.textContent = 'Mất kết nối mạng. Bạn vẫn xem được trang đang mở, giỏ hàng vẫn được lưu trên máy.';
    document.body.appendChild(thanh);
  }
  thanh.hidden = !matMang;
}

window.addEventListener('offline', function () {
  hienMatMang(true);
});
window.addEventListener('online', function () {
  hienMatMang(false);
  hienThongBao('Đã kết nối mạng trở lại.');
});
if (navigator.onLine === false) hienMatMang(true);

/* Menu dùng thẻ details cùng tên nên chỉ mở một bảng tại một thời điểm.
   JavaScript hỗ trợ đóng menu khi bấm ra ngoài, chuyển tiêu điểm hoặc nhấn Esc. */
function dongMenuBenNgoai(suKien) {
  var menu = document.querySelector('.dau-trang details[open]');
  if (menu && !menu.contains(suKien.target)) menu.open = false;
}

document.addEventListener('click', dongMenuBenNgoai);
document.addEventListener('focusin', dongMenuBenNgoai);
document.addEventListener('keydown', function (suKien) {
  if (suKien.key !== 'Escape') return;
  var menu = document.querySelector('.dau-trang details[open]');
  if (!menu) return;
  menu.open = false;
  menu.querySelector('summary').focus();
});
