/*
  =====================================================================
  TRANG DANH SÁCH SẢN PHẨM (san-pham/) VÀ TRANG YÊU THÍCH (mua-hang/yeu-thich.html)
  Phần JavaScript này được viết với sự hỗ trợ của AI (Claude), vì môn học không dạy JS.
  =====================================================================
  TRANG DANH SÁCH
    HTML đã có sẵn 9 sản phẩm mỗi trang (xem được cả khi tắt JavaScript).
    Khi địa chỉ có tham số lọc, ví dụ:
        san-pham/danh-sach-san-pham.html?danh-muc=CPU&gia-den=15000000&sap-xep=gia-tang
    thì JavaScript sẽ:
      1. đọc các tham số đó,
      2. lọc mảng SAN_PHAM (file du-lieu-san-pham.js),
      3. xoá lưới cũ và vẽ lại các thẻ bằng khuôn <template id="khuon-sanpham">,
      4. ẩn thanh phân trang (vì kết quả lọc nằm trên 1 trang).
    Khi KHÔNG có sản phẩm nào, hiện hộp #khong-ket-qua với 1 trong 3 trường hợp:
      - từ khoá không có kết quả  -> gợi ý cách tìm lại
      - bộ lọc quá chặt            -> mỗi điều kiện là 1 thẻ, bấm để bỏ điều kiện đó
      - danh mục chưa có hàng      -> gợi ý danh mục khác
    Địa chỉ san-pham/danh-sach-san-pham.html?id=999 (mã không có) sẽ chuyển sang trang
    khong-tim-thay-san-pham.html; mã có thật thì chuyển tới trang chi tiết của sản phẩm đó.
  TRANG YÊU THÍCH
    Vẽ các sản phẩm có id nằm trong danh sách yêu thích đã lưu.
*/

var luoi = document.getElementById('luoi-sanpham');
var formLoc = document.getElementById('bo-loc');


/* ---------- Trang danh sách ---------- */

// thamSo: các tham số lọc (URLSearchParams). Mặc định lấy trên địa chỉ trang.
function locSanPham(thamSo) {
  if (!thamSo) thamSo = new URLSearchParams(window.location.search);
  var tuKhoa = (thamSo.get('q') || '').trim().toLowerCase();
  var danhMuc = thamSo.get('danh-muc') || '';
  var giaTu = parseInt(thamSo.get('gia-tu'), 10) || 0;
  var giaDen = parseInt(thamSo.get('gia-den'), 10) || 0;
  var chiConHang = thamSo.get('con-hang') === '1';
  var cacHang = thamSo.getAll('hang');
  var sapXep = thamSo.get('sap-xep') || '';

  // filter(): giữ lại sản phẩm thoả MỌI điều kiện
  var ketQua = SAN_PHAM.filter(function (sp) {
    if (tuKhoa) {
      var chuoi = (sp.ten + ' ' + sp.hang + ' ' + sp.loai + ' ' + sp.ma).toLowerCase();
      if (chuoi.indexOf(tuKhoa) === -1) return false;
    }
    if (danhMuc && sp.loai !== danhMuc) return false;
    if (giaTu && sp.gia < giaTu) return false;
    if (giaDen && sp.gia > giaDen) return false;
    if (chiConHang && !sp.conHang) return false;
    if (cacHang.length > 0 && cacHang.indexOf(sp.hang) === -1) return false;
    return true;
  });

  // sort(): sắp xếp lại
  if (sapXep === 'gia-tang') {
    ketQua.sort(function (a, b) { return a.gia - b.gia; });
  } else if (sapXep === 'gia-giam') {
    ketQua.sort(function (a, b) { return b.gia - a.gia; });
  } else if (sapXep === 'ten') {
    ketQua.sort(function (a, b) { return a.ten.localeCompare(b.ten, 'vi'); });
  }
  return ketQua;
}

function veDanhSach(dsSanPham) {
  luoi.innerHTML = '';
  for (var i = 0; i < dsSanPham.length; i++) {
    luoi.appendChild(taoTheSanPham(dsSanPham[i]));
  }
  danhDauNutDaChon();
}


/* ---------- Khi không có sản phẩm nào ---------- */

// Liệt kê các điều kiện đang lọc. Mỗi điều kiện: [tên tham số, giá trị, chữ hiện ra]
function cacDieuKienDangLoc(thamSo) {
  var ds = [];
  if (thamSo.get('q')) ds.push(['q', thamSo.get('q'), 'Từ khoá "' + thamSo.get('q') + '"']);
  if (thamSo.get('danh-muc')) ds.push(['danh-muc', thamSo.get('danh-muc'), 'Danh mục: ' + thamSo.get('danh-muc')]);
  if (thamSo.get('gia-tu')) ds.push(['gia-tu', thamSo.get('gia-tu'), 'Giá từ ' + dinhDangTien(parseInt(thamSo.get('gia-tu'), 10) || 0)]);
  if (thamSo.get('gia-den')) ds.push(['gia-den', thamSo.get('gia-den'), 'Giá đến ' + dinhDangTien(parseInt(thamSo.get('gia-den'), 10) || 0)]);
  if (thamSo.get('con-hang') === '1') ds.push(['con-hang', '1', 'Chỉ hàng còn']);
  var cacHang = thamSo.getAll('hang');
  for (var i = 0; i < cacHang.length; i++) ds.push(['hang', cacHang[i], 'Hãng: ' + cacHang[i]]);
  return ds;
}

// Tạo bản sao tham số nhưng bỏ đi MỘT điều kiện
function boMotDieuKien(thamSo, ten, giaTri) {
  var banSao = new URLSearchParams(thamSo.toString());
  if (ten === 'hang') {
    var conLai = banSao.getAll('hang').filter(function (h) { return h !== giaTri; });
    banSao.delete('hang');
    for (var i = 0; i < conLai.length; i++) banSao.append('hang', conLai[i]);
  } else {
    banSao.delete(ten);
  }
  return banSao;
}

function hienKhongCoKetQua(thamSo) {
  var tuKhoa = (thamSo.get('q') || '').trim();
  var danhMuc = thamSo.get('danh-muc') || '';
  var tieuDe = document.getElementById('tieu-de-khong-ket-qua');
  var moTa = document.getElementById('mo-ta-khong-ket-qua');
  var hopThe = document.getElementById('the-bo-loc');
  var nutXoa = document.getElementById('nut-xoa-loc');

  luoi.hidden = true;
  document.getElementById('khong-ket-qua').hidden = false;

  // Danh mục có tồn tại trong dữ liệu không?
  var coDanhMuc = false;
  for (var i = 0; i < SAN_PHAM.length; i++) {
    if (SAN_PHAM[i].loai === danhMuc) coDanhMuc = true;
  }

  // Từ khoá một mình (không lọc gì thêm) có ra sản phẩm nào không?
  var tuKhoaCoKetQua = tuKhoa ? locSanPham(new URLSearchParams({ q: tuKhoa })).length > 0 : true;

  if (danhMuc && !coDanhMuc) {
    // TRƯỜNG HỢP 3: danh mục chưa có sản phẩm
    tieuDe.textContent = 'Danh mục "' + danhMuc + '" chưa có sản phẩm';
    moTa.textContent = 'Cửa hàng đang cập nhật hàng cho danh mục này. Bạn xem thử các danh mục khác bên dưới nhé.';
    return;
  }

  if (!tuKhoaCoKetQua) {
    // TRƯỜNG HỢP 1: từ khoá không khớp sản phẩm nào
    tieuDe.textContent = 'Không tìm thấy kết quả cho "' + tuKhoa + '"';
    moTa.textContent = 'Không có sản phẩm nào có tên, hãng hoặc mã chứa từ khoá này. Bạn thử:';
    document.getElementById('goi-y-tim').hidden = false;
    return;
  }

  // TRƯỜNG HỢP 2: bộ lọc quá chặt. Thử bỏ từng điều kiện và đếm số sản phẩm.
  tieuDe.textContent = 'Không có sản phẩm khớp với tất cả bộ lọc';
  var dieuKien = cacDieuKienDangLoc(thamSo);
  var chu = 'Bạn đang lọc cùng lúc ' + dieuKien.length + ' điều kiện.';
  var giaTu = parseInt(thamSo.get('gia-tu'), 10) || 0;
  var giaDen = parseInt(thamSo.get('gia-den'), 10) || 0;
  if (giaTu && giaDen && giaTu > giaDen) {
    chu += ' Lưu ý: giá "Từ" (' + dinhDangTien(giaTu) + ') đang lớn hơn giá "Đến" (' + dinhDangTien(giaDen) + ').';
  }
  moTa.textContent = chu;

  for (var j = 0; j < dieuKien.length; j++) {
    var thamSoMoi = boMotDieuKien(thamSo, dieuKien[j][0], dieuKien[j][1]);
    var soSanPham = locSanPham(thamSoMoi).length;
    var the = document.createElement('a');
    the.className = 'the-chu';
    the.href = GOC + 'san-pham/danh-sach-san-pham.html?' + thamSoMoi.toString();
    the.textContent = '✕ ' + dieuKien[j][2];
    var nho = document.createElement('small');
    nho.textContent = '→ ' + soSanPham + ' sản phẩm';
    the.appendChild(nho);
    hopThe.appendChild(the);
  }
  hopThe.hidden = false;
  document.getElementById('the-goi-y').hidden = true;
  nutXoa.textContent = 'Xoá tất cả bộ lọc';
}

// Điền lại các ô trong form lọc theo địa chỉ, để người dùng thấy mình đang lọc gì
function dienLaiForm() {
  formLoc.elements['gia-tu'].value = layThamSo('gia-tu');
  formLoc.elements['gia-den'].value = layThamSo('gia-den');
  formLoc.elements['con-hang'].checked = layThamSo('con-hang') === '1';
  var cacHang = new URLSearchParams(window.location.search).getAll('hang');
  var cacO = formLoc.querySelectorAll('input[name="hang"]');
  for (var i = 0; i < cacO.length; i++) {
    cacO[i].checked = cacHang.indexOf(cacO[i].value) !== -1;
  }
  var oSapXep = document.querySelector('select[name="sap-xep"]');
  oSapXep.value = layThamSo('sap-xep');

  // Giữ lại danh mục và từ khoá khi bấm "Áp dụng bộ lọc" (thêm ô ẩn vào form)
  ['danh-muc', 'q'].forEach(function (ten) {
    if (layThamSo(ten)) {
      var oAn = document.createElement('input');
      oAn.type = 'hidden';
      oAn.name = ten;
      oAn.value = layThamSo(ten);
      formLoc.appendChild(oAn);
    }
  });

  // Tô đậm danh mục đang xem ở cột trái
  var danhMuc = layThamSo('danh-muc');
  var cacMuc = document.querySelectorAll('.muc-loc');
  for (var j = 0; j < cacMuc.length; j++) {
    var tenMuc = cacMuc[j].querySelector('span').textContent;
    var dangChon = danhMuc ? tenMuc === danhMuc : tenMuc === 'Tất cả';
    cacMuc[j].classList.toggle('dang-chon', dangChon);
  }
}

// san-pham/danh-sach-san-pham.html?id=... : mở trang chi tiết, hoặc trang "không tồn tại"
if (formLoc && layThamSo('id')) {
  var spTheoId = timSanPham(layThamSo('id'));
  window.location.replace(spTheoId
    ? GOC + spTheoId.duongDan
    : 'khong-tim-thay-san-pham.html?id=' + encodeURIComponent(layThamSo('id')));
}

if (formLoc && luoi) {
  // Đổi kiểu sắp xếp thì gửi form ngay, không cần bấm nút
  document.querySelector('select[name="sap-xep"]').addEventListener('change', function () {
    formLoc.submit();
  });

  // Điện thoại (màn hình dưới 640px): thu gọn phần lọc cho danh sách sản phẩm hiện lên sớm.
  // Dòng tiêu đề ghi số điều kiện đang lọc, ví dụ "(2)".
  var soDieuKien = new URLSearchParams(window.location.search).getAll('hang').length;
  if (layThamSo('gia-tu')) soDieuKien++;
  if (layThamSo('gia-den')) soDieuKien++;
  if (layThamSo('con-hang')) soDieuKien++;
  if (soDieuKien > 0) document.getElementById('dem-loc').textContent = '(' + soDieuKien + ')';
  if (window.matchMedia('(max-width: 639px)').matches) document.getElementById('loc-them').open = false;

  if (window.location.search) {
    var ketQua = locSanPham();
    veDanhSach(ketQua);
    dienLaiForm();
    if (ketQua.length === 0) {
      hienKhongCoKetQua(new URLSearchParams(window.location.search));
    }
    document.getElementById('tong-so').textContent = ketQua.length;
    var moTa = 'Kết quả lọc: ' + ketQua.length + ' sản phẩm';
    if (layThamSo('q')) moTa += ' cho từ khoá "' + layThamSo('q') + '"';
    if (layThamSo('danh-muc')) moTa += ' trong danh mục ' + layThamSo('danh-muc');
    document.getElementById('dang-hien').textContent = moTa;
    document.getElementById('phan-trang').hidden = true;
  }
}


/* ---------- Trang yêu thích ---------- */

function veYeuThich() {
  var hopCo = document.getElementById('co-yeu-thich');
  if (!hopCo) return;   // không phải trang yêu thích
  var ds = docDuLieu(KHOA_YEU_THICH, []);
  var cacSanPham = [];
  var cacIdConBan = [];
  var soHetHang = 0;
  for (var i = 0; i < ds.length; i++) {
    var sp = timSanPham(ds[i]);
    if (sp) {
      cacSanPham.push(sp);
      cacIdConBan.push(sp.id);
      if (!sp.conHang) soHetHang++;
    }
  }

  // Sản phẩm đã ngừng bán (không còn trong dữ liệu): bỏ khỏi danh sách đã lưu
  var soNgungBan = ds.length - cacIdConBan.length;
  if (soNgungBan > 0) {
    luuDuLieu(KHOA_YEU_THICH, cacIdConBan);
    capNhatSoDem();
  }
  var loiNhan = [];
  if (soNgungBan > 0) loiNhan.push(soNgungBan + ' sản phẩm đã ngừng kinh doanh nên được bỏ khỏi danh sách.');
  if (soHetHang > 0) loiNhan.push(soHetHang + ' sản phẩm đang tạm hết hàng, chưa thêm vào giỏ được.');
  var hopCanhBao = document.getElementById('canh-bao-yeu-thich');
  document.getElementById('chu-canh-bao-yeu-thich').textContent = loiNhan.join(' ');
  hopCanhBao.hidden = loiNhan.length === 0;

  document.getElementById('yeu-thich-trong').hidden = cacSanPham.length > 0;
  hopCo.hidden = cacSanPham.length === 0;
  document.getElementById('so-yeu-thich-trang').textContent = cacSanPham.length;
  veDanhSach(cacSanPham);
}

veYeuThich();


/* ---------- Trang "Không tìm thấy sản phẩm" (san-pham/khong-tim-thay-san-pham.html) ---------- */
var oMaKhongCo = document.getElementById('ma-khong-ton-tai');
if (oMaKhongCo && layThamSo('id')) {
  oMaKhongCo.textContent = 'mã "' + layThamSo('id') + '"';
}
