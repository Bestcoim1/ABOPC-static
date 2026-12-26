/*
  =====================================================================
  POP-UP CHỌN LINH KIỆN (trang Xây dựng cấu hình và Kiểm tra tương thích)
  Phần JavaScript này được viết với sự hỗ trợ của AI (Claude), vì môn học không dạy JS.
  =====================================================================
  Ý tưởng:
    - Trong HTML vẫn có 8 ô <select> (CPU, GPU...). Khi tắt JavaScript, người dùng
      chọn bằng các ô này như bình thường.
    - Khi bật JavaScript, file này ẩn ô <select> và hiện nút "Chọn ...".
      Bấm nút => mở cửa sổ <dialog> có bộ lọc, ô tìm, sắp xếp và danh sách sản phẩm.
    - Bấm "Chọn" trong pop-up => ghi id sản phẩm vào ô <select> đã ẩn rồi báo sự kiện
      "change". File cau-hinh.js nghe sự kiện này để lưu cấu hình và tính tổng tiền,
      nên ta không phải viết lại phần lưu trữ.
  File cần chạy SAU du-lieu-san-pham.js, chung.js và cau-hinh.js.
*/

// Ô trong cấu hình -> danh mục sản phẩm (ngược với O_CAU_HINH trong chung.js)
var DANH_MUC_CUA_O = {
  cpu: 'CPU', gpu: 'GPU', main: 'Bo mạch chủ', ram: 'RAM',
  ssd: 'SSD', psu: 'PSU', 'case': 'Vỏ máy', cooler: 'Tản nhiệt'
};

var popup = document.getElementById('popup-linh-kien');
var oTimPopup = document.getElementById('tim-popup');
var oSapXepPopup = document.getElementById('sap-xep-popup');
var oChiConHang = document.getElementById('chi-con-hang-popup');
var hopHang = document.getElementById('loc-hang-popup');
var danhSachPopup = document.getElementById('danh-sach-popup');

var oDangMo = '';   // pop-up đang chọn cho ô nào (vd: 'cpu')


/* ---------- 1. Khối "đã chọn" trong từng ô linh kiện ---------- */

// Vẽ lại 8 khối. Hàm này cũng được cau-hinh.js gọi mỗi khi cấu hình thay đổi.
function veKhungChon() {
  for (var i = 0; i < CAC_O.length; i++) {
    var o = CAC_O[i];
    var khung = document.querySelector('[data-khung="' + o + '"]');
    if (!khung) continue;
    var sp = layLinhKien(o);
    var nutChon = khung.querySelector('.nut-chon');
    var hop = khung.querySelector('.linh-kien-da-chon');

    if (sp) {
      nutChon.hidden = true;
      hop.hidden = false;
      var anh = hop.querySelector('.anh-da-chon');
      anh.src = GOC + sp.anh;
      anh.alt = sp.ten;
      hop.querySelector('.ten-da-chon').textContent = sp.ten;
      hop.querySelector('.ma-da-chon').textContent = 'Mã: ' + sp.ma + (sp.conHang ? ' · Còn hàng' : ' · Tạm hết hàng');
      hop.querySelector('.gia-da-chon').textContent = dinhDangTien(sp.gia);
    } else {
      nutChon.hidden = false;
      hop.hidden = true;
    }
  }
}

// Bật JavaScript => ẩn các ô select, hiện khối nút
for (var i = 0; i < CAC_O.length; i++) {
  var oChon = document.getElementById('chon-' + CAC_O[i]);
  var khungChon = document.querySelector('[data-khung="' + CAC_O[i] + '"]');
  if (oChon && khungChon) {
    oChon.hidden = true;
    khungChon.hidden = false;
  }
}

// Đặt (hoặc bỏ) một linh kiện: ghi vào ô select rồi báo "change" cho cau-hinh.js
function datLinhKien(o, id) {
  var oChon = document.getElementById('chon-' + o);
  oChon.value = id;
  oChon.dispatchEvent(new Event('change'));
}


/* ---------- 2. Kiểm tra nhanh khi đang chọn ----------
   Trả về một câu cảnh báo nếu sản phẩm không hợp với linh kiện đã chọn, hoặc '' nếu ổn. */
function canhBaoTuongThich(o, sp) {
  var moi = sp.kiemTra || {};
  var cpu = layLinhKien('cpu');
  var main = layLinhKien('main');
  var ram = layLinhKien('ram');
  var gpu = layLinhKien('gpu');
  var vo = layLinhKien('case');

  if (o === 'cpu' && main && moi.socket !== main.kiemTra.socket) {
    return 'Khác đế cắm với bo mạch đã chọn (' + main.kiemTra.socket + ')';
  }
  if (o === 'main' && cpu && moi.socket !== cpu.kiemTra.socket) {
    return 'Khác đế cắm với CPU đã chọn (' + cpu.kiemTra.socket + ')';
  }
  if (o === 'main' && ram && moi.ram !== ram.kiemTra.ram) {
    return 'Không hỗ trợ RAM ' + ram.kiemTra.ram + ' đã chọn';
  }
  if (o === 'ram' && main && moi.ram !== main.kiemTra.ram) {
    return 'Bo mạch đã chọn chỉ nhận ' + main.kiemTra.ram;
  }
  if (o === 'gpu' && vo && moi.dai > vo.kiemTra.gpuToiDa) {
    return 'Card dài ' + moi.dai + 'mm, vỏ đã chọn chỉ chứa ' + vo.kiemTra.gpuToiDa + 'mm';
  }
  if (o === 'case' && gpu && gpu.kiemTra.dai > moi.gpuToiDa) {
    return 'Không đủ chỗ cho card đồ hoạ đã chọn (' + gpu.kiemTra.dai + 'mm)';
  }
  if (o === 'case' && main && moi.kichCo && moi.kichCo.indexOf(main.kiemTra.kichCo) === -1) {
    return 'Không lắp được bo mạch ' + main.kiemTra.kichCo;
  }
  return '';
}


/* ---------- 3. Vẽ danh sách trong pop-up ---------- */

// Các sản phẩm thuộc danh mục của ô đang mở
function laySanPhamCuaO(o) {
  var ketQua = [];
  for (var i = 0; i < SAN_PHAM.length; i++) {
    if (SAN_PHAM[i].loai === DANH_MUC_CUA_O[o]) {
      ketQua.push(SAN_PHAM[i]);
    }
  }
  return ketQua;
}

// Tạo các ô tick "Hãng sản xuất" theo danh mục
function veLocHang(o) {
  var cacSp = laySanPhamCuaO(o);
  var cacHang = [];
  for (var i = 0; i < cacSp.length; i++) {
    if (cacHang.indexOf(cacSp[i].hang) === -1) cacHang.push(cacSp[i].hang);
  }
  cacHang.sort();

  hopHang.innerHTML = '';
  for (var j = 0; j < cacHang.length; j++) {
    var nhan = document.createElement('label');
    var oTick = document.createElement('input');
    oTick.type = 'checkbox';
    oTick.value = cacHang[j];
    oTick.className = 'tick-hang-popup';
    nhan.appendChild(oTick);
    nhan.appendChild(document.createTextNode(' ' + cacHang[j]));
    hopHang.appendChild(nhan);
  }
}

function veDanhSachPopup() {
  var o = oDangMo;
  var tuKhoa = oTimPopup.value.trim().toLowerCase();
  var khoangGia = document.querySelector('input[name="gia-popup"]:checked').value;
  var giaTu = 0;
  var giaDen = 0;
  if (khoangGia) {
    giaTu = parseInt(khoangGia.split('-')[0], 10);
    giaDen = parseInt(khoangGia.split('-')[1], 10);   // 0 = không giới hạn
  }
  var hangDaTick = [];
  var cacTick = hopHang.querySelectorAll('.tick-hang-popup');
  for (var i = 0; i < cacTick.length; i++) {
    if (cacTick[i].checked) hangDaTick.push(cacTick[i].value);
  }

  // Lọc
  var cacSp = laySanPhamCuaO(o);
  var ketQua = [];
  for (var j = 0; j < cacSp.length; j++) {
    var sp = cacSp[j];
    var chu = (sp.ten + ' ' + sp.ma + ' ' + sp.hang).toLowerCase();
    if (tuKhoa && chu.indexOf(tuKhoa) === -1) continue;
    if (sp.gia < giaTu) continue;
    if (giaDen && sp.gia > giaDen) continue;
    if (hangDaTick.length && hangDaTick.indexOf(sp.hang) === -1) continue;
    if (oChiConHang.checked && !sp.conHang) continue;
    ketQua.push(sp);
  }

  // Sắp xếp
  var cach = oSapXepPopup.value;
  ketQua.sort(function (a, b) {
    if (cach === 'gia-tang') return a.gia - b.gia;
    if (cach === 'gia-giam') return b.gia - a.gia;
    if (cach === 'ten') return a.ten.localeCompare(b.ten);
    return a.thuTu - b.thuTu;
  });

  // Vẽ từng dòng từ <template id="khuon-dong-popup">
  var khuon = document.getElementById('khuon-dong-popup');
  var idDangChon = cauHinh[o] || '';
  danhSachPopup.innerHTML = '';
  for (var k = 0; k < ketQua.length; k++) {
    var s = ketQua[k];
    var dong = khuon.content.firstElementChild.cloneNode(true);
    var anh = dong.querySelector('.dong-popup-anh');
    anh.src = GOC + s.anh;
    anh.alt = s.ten;
    dong.querySelector('.dong-popup-ten').textContent = s.ten;
    dong.querySelector('.dong-popup-ma').textContent = 'Mã SP: ' + s.ma + ' · Hãng: ' + s.hang;

    var thongSo = [];
    for (var t = 0; t < s.thongSo.length; t++) {
      thongSo.push(s.thongSo[t][0] + ': ' + s.thongSo[t][1]);
    }
    dong.querySelector('.dong-popup-thong-so').textContent = thongSo.join(' · ');

    dong.querySelector('.dong-popup-gia strong').textContent = dinhDangTien(s.gia);
    var giaCu = dong.querySelector('.dong-popup-gia del');
    if (s.giaCu) giaCu.textContent = dinhDangTien(s.giaCu);
    else giaCu.remove();
    var tinhTrang = dong.querySelector('.con-hang');
    tinhTrang.textContent = s.conHang ? 'Còn hàng' : 'Tạm hết hàng';
    if (!s.conHang) tinhTrang.classList.add('het');

    var canhBao = canhBaoTuongThich(o, s);
    if (canhBao) {
      var dongCanhBao = dong.querySelector('.dong-popup-canh-bao');
      dongCanhBao.hidden = false;
      dongCanhBao.querySelector('span').textContent = canhBao;
    }

    var nut = dong.querySelector('.nut-them-popup');
    nut.setAttribute('data-chon-id', s.id);
    nut.setAttribute('aria-label', 'Chọn ' + s.ten);
    if (s.id === idDangChon) {
      dong.classList.add('dang-chon');
      nut.textContent = 'Đang chọn';
      nut.className = 'nut nut-vien nut-them-popup';
    }
    danhSachPopup.appendChild(dong);
  }

  document.getElementById('dem-popup').textContent = 'Tìm thấy ' + ketQua.length + ' sản phẩm';
  document.getElementById('popup-trong').hidden = ketQua.length > 0;
}


/* ---------- 4. Mở / đóng pop-up ---------- */

function xoaBoLoc() {
  oTimPopup.value = '';
  oSapXepPopup.value = '';
  oChiConHang.checked = false;
  document.querySelector('input[name="gia-popup"][value=""]').checked = true;
  var cacTick = hopHang.querySelectorAll('.tick-hang-popup');
  for (var i = 0; i < cacTick.length; i++) cacTick[i].checked = false;
}

function moPopup(o) {
  oDangMo = o;
  document.getElementById('tieu-de-popup').textContent = 'Chọn ' + DANH_MUC_CUA_O[o];
  veLocHang(o);
  xoaBoLoc();
  veDanhSachPopup();
  popup.showModal();
  oTimPopup.focus();
}

function dongPopup() {
  popup.close();
}

// Khi pop-up đóng (bấm X, Esc hoặc sau khi chọn): đưa con trỏ bàn phím về nút của ô đó
popup.addEventListener('close', function () {
  var khung = document.querySelector('[data-khung="' + oDangMo + '"]');
  if (!khung) return;
  var cacNut = khung.querySelectorAll('[data-mo-popup]');
  for (var i = 0; i < cacNut.length; i++) {
    // offsetParent = null nghĩa là nút đang bị ẩn
    if (cacNut[i].offsetParent !== null) {
      cacNut[i].focus();
      return;
    }
  }
});

document.getElementById('dong-popup').addEventListener('click', dongPopup);

// Bấm ra vùng tối bên ngoài khung => đóng
popup.addEventListener('click', function (suKien) {
  if (suKien.target === popup) dongPopup();
});


/* ---------- 5. Sự kiện ---------- */

// Nút "Chọn ...", "Đổi" và nút "Bỏ" trong từng ô linh kiện
document.querySelector('.danh-sach-linh-kien').addEventListener('click', function (suKien) {
  var nutMo = suKien.target.closest('[data-mo-popup]');
  if (nutMo) {
    moPopup(nutMo.getAttribute('data-mo-popup'));
    return;
  }
  var nutBo = suKien.target.closest('[data-bo-chon]');
  if (nutBo) {
    var o = nutBo.getAttribute('data-bo-chon');
    datLinhKien(o, '');
    var khung = document.querySelector('[data-khung="' + o + '"]');
    khung.querySelector('.nut-chon').focus();
  }
});

// Nút "Chọn" trên một dòng sản phẩm trong pop-up
danhSachPopup.addEventListener('click', function (suKien) {
  var nut = suKien.target.closest('[data-chon-id]');
  if (!nut) return;
  var sp = timSanPham(nut.getAttribute('data-chon-id'));
  datLinhKien(oDangMo, sp.id);
  dongPopup();
  hienThongBao('Đã chọn "' + sp.ten + '".');
});

// Gõ tìm kiếm, đổi bộ lọc, đổi sắp xếp => vẽ lại danh sách
oTimPopup.addEventListener('input', veDanhSachPopup);
document.querySelector('.popup-loc').addEventListener('change', veDanhSachPopup);
oSapXepPopup.addEventListener('change', veDanhSachPopup);

document.getElementById('xoa-loc-popup').addEventListener('click', function () {
  xoaBoLoc();
  veDanhSachPopup();
});

// Vẽ lần đầu khi mở trang
veKhungChon();
