/*
  =====================================================================
  XÂY DỰNG CẤU HÌNH (cong-cu/xay-dung-cau-hinh.html) VÀ KIỂM TRA TƯƠNG THÍCH (cong-cu/kiem-tra-tuong-thich.html)
  Phần JavaScript này được viết với sự hỗ trợ của AI (Claude), vì môn học không dạy JS.
  =====================================================================
  Cả hai trang dùng chung 8 ô <select> (CPU, GPU, Bo mạch chủ...).
  Ở cả hai trang, file chon-linh-kien.js ẩn các ô select và thay bằng pop-up chọn linh kiện.
  Cấu hình được lưu trong localStorage dưới dạng object, ví dụ:
      { cpu: '7', main: '3', ram: '4' }
  nên chọn ở trang này thì sang trang kia vẫn còn.

  Trang Kiểm tra tương thích chạy thêm 6 phép kiểm tra, dựa vào thông tin
  "kiemTra" của mỗi sản phẩm trong file du-lieu-san-pham.js.
*/

var CAC_O = ['cpu', 'gpu', 'main', 'ram', 'ssd', 'psu', 'case', 'cooler'];
var cauHinh = docDuLieu(KHOA_CAU_HINH, {});


/* ---------- Đọc / ghi ô chọn ---------- */

function dienOChon() {
  for (var i = 0; i < CAC_O.length; i++) {
    var oChon = document.getElementById('chon-' + CAC_O[i]);
    oChon.value = cauHinh[CAC_O[i]] || '';
  }
}

function layLinhKien(o) {
  return cauHinh[o] ? timSanPham(cauHinh[o]) : null;
}


/* ---------- Cập nhật hộp tóm tắt (dùng cho cả 2 trang) ---------- */

function capNhatTomTat() {
  var tong = 0;
  var soDaChon = 0;

  for (var i = 0; i < CAC_O.length; i++) {
    var o = CAC_O[i];
    var sp = layLinhKien(o);
    var oChon = document.getElementById('chon-' + o);
    // Viền xanh cho ô đã chọn linh kiện
    oChon.closest('.o-linh-kien').classList.toggle('da-chon', sp !== null);

    var dongTomTat = document.querySelector('[data-tom-tat="' + o + '"]');
    if (dongTomTat) dongTomTat.textContent = sp ? sp.ten : '—';

    if (sp) {
      tong += sp.gia;
      soDaChon++;
    }
  }

  document.getElementById('tong-cau-hinh').textContent = dinhDangTien(tong);
  var oSoDaChon = document.getElementById('so-da-chon');
  if (oSoDaChon) oSoDaChon.textContent = soDaChon;

  // Vẽ lại các khối "đã chọn" của pop-up (file chon-linh-kien.js)
  if (typeof veKhungChon === 'function') {
    veKhungChon();
  }

  // Trang tương thích có thêm phần kiểm tra
  if (document.getElementById('ket-qua-kiem-tra')) {
    kiemTraTuongThich();
  }
}


/* ---------- 6 phép kiểm tra tương thích ----------
   Mỗi phép trả về: { ketQua: 'dat' | 'canh-bao' | 'loi' | 'cho', chu: 'giải thích' } */

function kt(sp) {
  return sp ? (sp.kiemTra || {}) : null;
}

function kiemTraTuongThich() {
  var cpu = kt(layLinhKien('cpu'));
  var gpu = kt(layLinhKien('gpu'));
  var main = kt(layLinhKien('main'));
  var ram = kt(layLinhKien('ram'));
  var psu = kt(layLinhKien('psu'));
  var vo = kt(layLinhKien('case'));
  var tan = kt(layLinhKien('cooler'));
  var CHO = { ketQua: 'cho', chu: 'Chọn đủ linh kiện để kiểm tra' };
  var cacKetQua = [];

  // 1. CPU ↔ Bo mạch chủ: cùng đế cắm (socket)
  if (cpu && main) {
    cacKetQua.push(cpu.socket === main.socket
      ? { ketQua: 'dat', chu: 'Cùng đế cắm ' + cpu.socket }
      : { ketQua: 'loi', chu: 'CPU dùng ' + cpu.socket + ' nhưng bo mạch chủ dùng ' + main.socket });
  } else {
    cacKetQua.push(CHO);
  }

  // 2. RAM ↔ Bo mạch chủ: cùng loại DDR
  if (ram && main) {
    cacKetQua.push(ram.ram === main.ram
      ? { ketQua: 'dat', chu: 'Bo mạch chủ hỗ trợ ' + ram.ram }
      : { ketQua: 'loi', chu: 'RAM ' + ram.ram + ' không lắp được bo mạch ' + main.ram });
  } else {
    cacKetQua.push(CHO);
  }

  // 3. GPU ↔ Vỏ máy: card phải ngắn hơn chiều dài tối đa của vỏ
  if (gpu && vo) {
    if (gpu.dai > vo.gpuToiDa) {
      cacKetQua.push({ ketQua: 'loi', chu: 'Card dài ' + gpu.dai + 'mm, vỏ chỉ chứa ' + vo.gpuToiDa + 'mm' });
    } else if (vo.gpuToiDa - gpu.dai < 20) {
      cacKetQua.push({ ketQua: 'canh-bao', chu: 'Vừa nhưng sát: còn dư ' + (vo.gpuToiDa - gpu.dai) + 'mm' });
    } else {
      cacKetQua.push({ ketQua: 'dat', chu: 'Card ' + gpu.dai + 'mm, vỏ chứa tối đa ' + vo.gpuToiDa + 'mm' });
    }
  } else {
    cacKetQua.push(CHO);
  }

  // 4. Bo mạch chủ ↔ Vỏ máy: vỏ hỗ trợ kích cỡ bo mạch
  if (main && vo) {
    cacKetQua.push(vo.kichCo.indexOf(main.kichCo) !== -1
      ? { ketQua: 'dat', chu: 'Vỏ hỗ trợ bo mạch ' + main.kichCo }
      : { ketQua: 'loi', chu: 'Vỏ chỉ hỗ trợ ' + vo.kichCo.join(', ') + ', bo mạch là ' + main.kichCo });
  } else {
    cacKetQua.push(CHO);
  }

  // 5. PSU ↔ Hệ thống: công suất nguồn nên lớn hơn mức tiêu thụ ước tính ít nhất 30%
  var tieuThu = 0;
  if (cpu) tieuThu += cpu.congSuat;
  if (gpu) tieuThu += gpu.congSuat;
  if (cpu || gpu) tieuThu += 100;   // bo mạch, RAM, ổ cứng, quạt...
  var oCongSuat = document.getElementById('cong-suat');
  oCongSuat.textContent = tieuThu > 0
    ? 'Khoảng ' + tieuThu + 'W · nên dùng nguồn từ ' + Math.ceil(tieuThu * 1.3 / 50) * 50 + 'W'
    : 'Thêm CPU hoặc GPU để xem ước tính';

  if (psu && tieuThu > 0) {
    if (psu.congSuat < tieuThu) {
      cacKetQua.push({ ketQua: 'loi', chu: 'Nguồn ' + psu.congSuat + 'W yếu hơn mức tiêu thụ ' + tieuThu + 'W' });
    } else if (psu.congSuat < tieuThu * 1.3) {
      cacKetQua.push({ ketQua: 'canh-bao', chu: 'Nguồn ' + psu.congSuat + 'W đủ nhưng ít dư (nên dư 30%)' });
    } else {
      cacKetQua.push({ ketQua: 'dat', chu: 'Nguồn ' + psu.congSuat + 'W đủ cho ' + tieuThu + 'W' });
    }
  } else {
    cacKetQua.push(CHO);
  }

  // 6. Tản nhiệt ↔ CPU (và vỏ máy nếu đã chọn)
  if (tan && cpu) {
    if (tan.tanNhiet < cpu.congSuat) {
      cacKetQua.push({ ketQua: 'loi', chu: 'Tản chỉ giải được ' + tan.tanNhiet + 'W' });
    } else if (vo && tan.kieu === 'khi' && tan.cao > vo.tanToiDa) {
      cacKetQua.push({ ketQua: 'canh-bao', chu: 'Tản cao ' + tan.cao + 'mm, vỏ chỉ chứa ' + vo.tanToiDa + 'mm' });
    } else if (vo && tan.kieu === 'nuoc' && !vo.ket360) {
      cacKetQua.push({ ketQua: 'loi', chu: 'Vỏ máy không lắp được két nước 360mm' });
    } else {
      cacKetQua.push({ ketQua: 'dat', chu: 'Tản giải được ' + tan.tanNhiet + 'W, CPU cần ' + cpu.congSuat + 'W' });
    }
  } else {
    cacKetQua.push(CHO);
  }

  // Ghi kết quả vào 6 dòng <li> và đếm số Đạt / Cảnh báo / Lỗi
  var cacDong = document.querySelectorAll('#ket-qua-kiem-tra .kiem-tra');
  var dem = { 'dat': 0, 'canh-bao': 0, 'loi': 0, 'cho': 0 };
  for (var i = 0; i < cacDong.length; i++) {
    cacDong[i].className = 'kiem-tra ' + cacKetQua[i].ketQua;
    cacDong[i].querySelector('span').textContent = cacKetQua[i].chu;
    dem[cacKetQua[i].ketQua]++;
  }
  document.getElementById('so-dat').textContent = dem['dat'];
  document.getElementById('so-canh-bao').textContent = dem['canh-bao'];
  document.getElementById('so-loi').textContent = dem['loi'];
}


/* ---------- Sự kiện ---------- */

// Đổi một ô chọn => lưu cấu hình và cập nhật
for (var i = 0; i < CAC_O.length; i++) {
  document.getElementById('chon-' + CAC_O[i]).addEventListener('change', function () {
    var o = this.getAttribute('data-o');
    if (this.value) {
      cauHinh[o] = this.value;
    } else {
      delete cauHinh[o];
    }
    luuDuLieu(KHOA_CAU_HINH, cauHinh);
    capNhatTomTat();
  });
}

document.getElementById('them-tat-ca').addEventListener('click', function () {
  var soMon = 0;
  for (var i = 0; i < CAC_O.length; i++) {
    var sp = layLinhKien(CAC_O[i]);
    if (sp && sp.conHang) {
      themVaoGio(sp.id, 1);
      soMon++;
    }
  }
  if (soMon === 0) {
    hienThongBao('Chưa chọn linh kiện nào (hoặc linh kiện đang hết hàng).');
  } else {
    hienThongBao('Đã thêm ' + soMon + ' linh kiện vào giỏ.', 'Xem giỏ', 'mua-hang/gio-hang.html');
  }
});

var nutXoa = document.getElementById('xoa-cau-hinh');
if (nutXoa) {
  nutXoa.addEventListener('click', function () {
    cauHinh = {};
    luuDuLieu(KHOA_CAU_HINH, cauHinh);
    dienOChon();
    capNhatTomTat();
  });
}

dienOChon();
capNhatTomTat();
