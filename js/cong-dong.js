/*
  =====================================================================
  TRANG CỘNG ĐỒNG: lọc bài, thích, đăng thành phẩm, bình luận, chấm điểm
  Phần JavaScript này được viết với sự hỗ trợ của AI (Claude), vì môn học không dạy JS.
  =====================================================================
  Dùng cho cong-dong/cong-dong.html và 5 trang bài viết trong cong-dong/.
  Không có máy chủ nên mọi thứ người dùng làm được lưu trong localStorage
  (chỉ trình duyệt này thấy). Các bài mẫu được viết sẵn bằng HTML.
  Tắt JavaScript thì trang vẫn hiện đủ bài, bình luận và điểm đánh giá.
*/

var KHOA_THICH = 'abopc-cd-thich';          // ['1', '3']  các bài đã bấm Thích
var KHOA_BAI_MOI = 'abopc-cd-bai-moi';      // bài người dùng tự đăng
var KHOA_BINH_LUAN = 'abopc-cd-binh-luan';  // { '1': [{ten, noiDung, ngay}], ... }
var KHOA_CHAM_DIEM = 'abopc-cd-diem';       // { '1': 5, ... }

var TEN_CHU_DE = { 'itx': 'Mini-ITX', 'doc-la': 'Độc lạ', 'open-frame': 'Open frame', 'tu-che': 'Tự chế' };


/* ---------- 1. Hàm nhỏ dùng chung ---------- */

// Ngày hôm nay dạng 15/12/2026
function homNay() {
  var d = new Date();
  var ngay = d.getDate() < 10 ? '0' + d.getDate() : d.getDate();
  var thang = d.getMonth() + 1 < 10 ? '0' + (d.getMonth() + 1) : d.getMonth() + 1;
  return ngay + '/' + thang + '/' + d.getFullYear();
}

// "Lê Phương Anh" -> "LA" (chữ cái đầu của từ đầu và từ cuối)
function layChuCai(ten) {
  var cacTu = ten.trim().split(/\s+/);
  var dau = cacTu[0].charAt(0);
  var cuoi = cacTu.length > 1 ? cacTu[cacTu.length - 1].charAt(0) : '';
  return (dau + cuoi).toUpperCase();
}

// Tên người đang dùng: lấy từ tài khoản đã đăng nhập, nếu chưa thì "Khách"
function tenNguoiDung() {
  var tk = layTaiKhoan();
  return tk && tk.ten ? tk.ten : 'Khách';
}

// Hiện / ẩn chữ lỗi dưới một ô
function baoLoi(idChu, oNhap, noiDung) {
  var chu = document.getElementById(idChu);
  chu.textContent = noiDung;
  chu.hidden = !noiDung;
  if (oNhap) {
    if (noiDung) oNhap.classList.add('loi');
    else oNhap.classList.remove('loi');
  }
}


/* ---------- 2. Nút Thích (trang danh sách và trang bài viết) ---------- */

function veNutThich() {
  var daThich = docDuLieu(KHOA_THICH, []);
  var cacNut = document.querySelectorAll('[data-nut-thich]');
  for (var i = 0; i < cacNut.length; i++) {
    var nut = cacNut[i];
    var ma = nut.getAttribute('data-nut-thich');
    var so = nut.querySelector('b');
    // Lưu số gốc (viết trong HTML) lần đầu để tính lại khi bấm
    if (!nut.hasAttribute('data-so-goc')) nut.setAttribute('data-so-goc', so.textContent);
    var coThich = daThich.indexOf(ma) !== -1;
    so.textContent = Number(nut.getAttribute('data-so-goc')) + (coThich ? 1 : 0);
    nut.setAttribute('aria-pressed', coThich ? 'true' : 'false');
    if (coThich) nut.classList.add('da-thich');
    else nut.classList.remove('da-thich');
  }
}

document.addEventListener('click', function (suKien) {
  var nut = suKien.target.closest('[data-nut-thich]');
  if (!nut) return;
  var ma = nut.getAttribute('data-nut-thich');
  var daThich = docDuLieu(KHOA_THICH, []);
  var viTri = daThich.indexOf(ma);
  if (viTri === -1) daThich.push(ma);
  else daThich.splice(viTri, 1);
  luuDuLieu(KHOA_THICH, daThich);
  veNutThich();
});


/* ---------- 3. Trang danh sách: lọc theo chủ đề + sắp xếp ---------- */

var luoiBai = document.getElementById('luoi-bai');

function locVaSapXep() {
  if (!luoiBai) return;
  var chuDe = layThamSo('the') || '';
  var cachSap = document.getElementById('sap-xep-bai').value;
  var cacThe = Array.prototype.slice.call(luoiBai.querySelectorAll('.the-bai'));

  // Sắp xếp: đổi thứ tự các thẻ rồi gắn lại vào lưới
  cacThe.sort(function (a, b) {
    if (a.classList.contains('bai-cua-ban')) return -1;   // bài của bạn luôn ở đầu
    if (b.classList.contains('bai-cua-ban')) return 1;
    if (cachSap === 'thich') return b.getAttribute('data-thich') - a.getAttribute('data-thich');
    if (cachSap === 'diem') return b.getAttribute('data-diem') - a.getAttribute('data-diem');
    return a.getAttribute('data-thu-tu') - b.getAttribute('data-thu-tu');
  });

  var soHien = 0;
  for (var i = 0; i < cacThe.length; i++) {
    var cacChuDe = cacThe[i].getAttribute('data-the').split(' ');
    var hien = chuDe === '' || cacChuDe.indexOf(chuDe) !== -1;
    cacThe[i].hidden = !hien;
    if (hien) soHien++;
    luoiBai.appendChild(cacThe[i]);
  }
  document.getElementById('khong-co-bai').hidden = soHien > 0;

  // Tô đen thẻ chủ đề đang chọn
  var cacNutLoc = document.querySelectorAll('.the-loc');
  for (var j = 0; j < cacNutLoc.length; j++) {
    if (cacNutLoc[j].getAttribute('data-loc') === chuDe) cacNutLoc[j].classList.add('dang-chon');
    else cacNutLoc[j].classList.remove('dang-chon');
  }
}

if (luoiBai) {
  document.getElementById('sap-xep-bai').addEventListener('change', locVaSapXep);
}


/* ---------- 4. Bài người dùng tự đăng ---------- */

// Tạo thẻ bài từ dữ liệu đã lưu (giống thẻ viết sẵn trong HTML)
function taoTheBaiMoi(bai) {
  var the = document.createElement('div');
  the.className = 'the-bai bai-cua-ban';
  the.setAttribute('data-the', bai.chuDe);
  the.setAttribute('data-thich', 0);
  the.setAttribute('data-diem', 0);
  the.setAttribute('data-thu-tu', 0);

  var khungAnh = document.createElement('div');
  khungAnh.className = 'the-bai-anh';
  var anh = document.createElement('img');
  anh.src = bai.anh;
  anh.alt = bai.ten;
  khungAnh.appendChild(anh);

  var chu = document.createElement('div');
  chu.className = 'the-bai-chu';
  chu.innerHTML =
    '<div class="hang-nhan"><span class="nhan-cho-duyet">Đang chờ duyệt</span><span class="nhan-bai"></span></div>' +
    '<h3></h3><p class="tac-gia"><span class="chu-cai"></span><span class="ten"></span></p>' +
    '<p class="tom-tat"></p>' +
    '<div class="the-bai-duoi"><span>Chỉ bạn thấy bài này</span>' +
    '<button class="nut-xoa-bai" type="button">Xoá bài</button></div>';
  // Dùng textContent để chữ người dùng gõ không bị hiểu thành mã HTML
  chu.querySelector('.nhan-bai').textContent = TEN_CHU_DE[bai.chuDe];
  chu.querySelector('h3').textContent = bai.ten;
  chu.querySelector('.chu-cai').textContent = layChuCai(bai.nguoi);
  chu.querySelector('.ten').textContent = bai.nguoi + ' · ' + bai.ngay;
  chu.querySelector('.tom-tat').textContent = bai.moTa;
  chu.querySelector('.nut-xoa-bai').addEventListener('click', function () {
    var ds = docDuLieu(KHOA_BAI_MOI, []).filter(function (x) { return x.ma !== bai.ma; });
    luuDuLieu(KHOA_BAI_MOI, ds);
    the.remove();
    hienThongBao('Đã xoá bài của bạn.');
  });

  the.appendChild(khungAnh);
  the.appendChild(chu);
  return the;
}

function veBaiMoi() {
  if (!luoiBai) return;
  var ds = docDuLieu(KHOA_BAI_MOI, []);
  for (var i = 0; i < ds.length; i++) {
    luoiBai.insertBefore(taoTheBaiMoi(ds[i]), luoiBai.firstChild);
  }
}


/* ---------- 5. Form đăng thành phẩm ---------- */

var formDang = document.getElementById('form-dang-bai');
var anhDaChon = '';   // ảnh đã thu nhỏ, dạng chữ "data:image/jpeg;base64,..."

// Thu nhỏ ảnh còn rộng tối đa 600px để lưu vừa localStorage
function thuNhoAnh(tep, xong) {
  var doc = new FileReader();
  doc.onload = function () {
    var anh = new Image();
    anh.onload = function () {
      var tiLe = Math.min(1, 600 / Math.max(anh.width, anh.height));
      var khung = document.createElement('canvas');
      khung.width = Math.round(anh.width * tiLe);
      khung.height = Math.round(anh.height * tiLe);
      khung.getContext('2d').drawImage(anh, 0, 0, khung.width, khung.height);
      xong(khung.toDataURL('image/jpeg', 0.75));
    };
    anh.src = doc.result;
  };
  doc.readAsDataURL(tep);
}

if (formDang) {
  var oAnh = document.getElementById('anh-bai');
  var xemTruoc = document.getElementById('xem-truoc');
  var oMoTa = document.getElementById('mo-ta-bai');

  // Chọn ảnh -> kiểm tra loại + dung lượng -> hiện xem trước
  oAnh.addEventListener('change', function () {
    var tep = oAnh.files[0];
    anhDaChon = '';
    if (!tep) return;
    if (tep.type.indexOf('image/') !== 0) {
      baoLoi('loi-anh', xemTruoc, 'Tệp này không phải ảnh. Hãy chọn tệp JPG hoặc PNG.');
      return;
    }
    if (tep.size > 5 * 1024 * 1024) {
      baoLoi('loi-anh', xemTruoc, 'Ảnh lớn hơn 5 MB. Hãy chọn ảnh nhỏ hơn.');
      return;
    }
    baoLoi('loi-anh', xemTruoc, '');
    thuNhoAnh(tep, function (duLieu) {
      anhDaChon = duLieu;
      xemTruoc.innerHTML = '';
      var anh = document.createElement('img');
      anh.src = duLieu;
      anh.alt = 'Ảnh xem trước';
      xemTruoc.appendChild(anh);
    });
  });

  // Đếm số ký tự phần "Chia sẻ thêm"
  oMoTa.addEventListener('input', function () {
    document.getElementById('dem-chu').textContent = oMoTa.value.length;
  });

  formDang.addEventListener('submit', function (suKien) {
    suKien.preventDefault();
    var oTen = document.getElementById('ten-bai');
    var oKieu = document.getElementById('kieu-bai');
    var oDongY = document.getElementById('dong-y');
    var oSai = [];

    baoLoi('loi-anh', xemTruoc, anhDaChon ? '' : 'Hãy chọn một ảnh bộ máy của bạn.');
    if (!anhDaChon) oSai.push(xemTruoc);
    baoLoi('loi-ten', oTen, oTen.value.trim().length < 5 ? 'Tên bộ máy cần ít nhất 5 ký tự.' : '');
    if (oTen.value.trim().length < 5) oSai.push(oTen);
    baoLoi('loi-kieu', oKieu, oKieu.value ? '' : 'Hãy chọn một chủ đề.');
    if (!oKieu.value) oSai.push(oKieu);
    baoLoi('loi-mo-ta', oMoTa, oMoTa.value.trim().length < 20 ? 'Viết thêm một chút nhé (ít nhất 20 ký tự).' : '');
    if (oMoTa.value.trim().length < 20) oSai.push(oMoTa);
    baoLoi('loi-dong-y', null, oDongY.checked ? '' : 'Bạn cần đồng ý với quy tắc cộng đồng.');
    if (!oDongY.checked) oSai.push(oDongY.parentNode);

    if (oSai.length > 0) {
      for (var i = 0; i < oSai.length; i++) rungLen(oSai[i]);
      if (oSai[0].focus) oSai[0].focus();
      return;
    }

    var nguoi = document.getElementById('ten-nguoi').value.trim() || tenNguoiDung();
    var bai = {
      ma: 'moi-' + Date.now(),
      ten: oTen.value.trim(),
      chuDe: oKieu.value,
      nguoi: nguoi,
      ngay: homNay(),
      moTa: oMoTa.value.trim(),
      anh: anhDaChon
    };
    var ds = docDuLieu(KHOA_BAI_MOI, []);
    ds.push(bai);
    luuDuLieu(KHOA_BAI_MOI, ds);
    // Kiểm tra lưu được chưa (ảnh quá lớn có thể làm localStorage đầy)
    if (docDuLieu(KHOA_BAI_MOI, []).length !== ds.length) {
      hienThongBao('Trình duyệt hết chỗ lưu ảnh. Hãy chọn ảnh nhỏ hơn.', '', '', true);
      return;
    }

    luoiBai.insertBefore(taoTheBaiMoi(bai), luoiBai.firstChild);
    formDang.reset();
    anhDaChon = '';
    xemTruoc.innerHTML = '<p>Chưa chọn ảnh<br><small>JPG hoặc PNG, tối đa 5 MB</small></p>';
    document.getElementById('dem-chu').textContent = '0';
    locVaSapXep();
    luoiBai.scrollIntoView({ behavior: 'smooth' });
    hienThongBao('Đã gửi bài. Bài sẽ hiện cho mọi người sau khi được duyệt.');
  });
}


/* ---------- 6. Trang bài viết: bình luận ---------- */

var vungBai = document.querySelector('[data-bai]');
var maBai = vungBai ? vungBai.getAttribute('data-bai') : '';
var dsBinhLuan = document.getElementById('ds-binh-luan');

function taoBinhLuan(bl) {
  var dong = document.createElement('div');
  dong.className = 'binh-luan';
  dong.innerHTML = '<span class="chu-cai"></span><div><p class="ten-bl"><strong></strong> <span></span></p><p class="noi"></p></div>';
  dong.querySelector('.chu-cai').textContent = layChuCai(bl.ten);
  dong.querySelector('strong').textContent = bl.ten;
  dong.querySelector('.ten-bl span').textContent = bl.ngay;
  dong.querySelector('.noi').textContent = bl.noiDung;
  return dong;
}

function capNhatSoBinhLuan() {
  var so = dsBinhLuan.querySelectorAll('.binh-luan').length;
  document.getElementById('so-binh-luan').textContent = '(' + so + ')';
}

if (dsBinhLuan) {
  var daLuu = docDuLieu(KHOA_BINH_LUAN, {})[maBai] || [];
  for (var b = 0; b < daLuu.length; b++) dsBinhLuan.appendChild(taoBinhLuan(daLuu[b]));
  capNhatSoBinhLuan();

  document.getElementById('form-binh-luan').addEventListener('submit', function (suKien) {
    suKien.preventDefault();
    var o = document.getElementById('noi-dung-bl');
    var noiDung = o.value.trim();
    if (noiDung.length < 2) {
      baoLoi('loi-bl', o, 'Bình luận đang để trống.');
      rungLen(o);
      o.focus();
      return;
    }
    baoLoi('loi-bl', o, '');
    var bl = { ten: tenNguoiDung(), noiDung: noiDung, ngay: homNay() };
    var tatCa = docDuLieu(KHOA_BINH_LUAN, {});
    if (!tatCa[maBai]) tatCa[maBai] = [];
    tatCa[maBai].push(bl);
    luuDuLieu(KHOA_BINH_LUAN, tatCa);
    dsBinhLuan.appendChild(taoBinhLuan(bl));
    capNhatSoBinhLuan();
    o.value = '';
    hienThongBao('Đã đăng bình luận.');
  });
}


/* ---------- 7. Trang bài viết: chấm điểm ---------- */

var formCham = document.getElementById('form-cham-diem');

// Hiện điểm trung bình mới khi đã chấm (tính thêm điểm của bạn vào)
function veDiemDaCham() {
  var diemCuaBan = docDuLieu(KHOA_CHAM_DIEM, {})[maBai];
  if (!diemCuaBan) return;
  var oDiem = document.getElementById('diem-tb');
  var oTong = document.getElementById('tong-danh-gia');
  if (!oDiem.hasAttribute('data-goc')) {
    oDiem.setAttribute('data-goc', oDiem.textContent.replace(',', '.'));
    oTong.setAttribute('data-goc', parseInt(oTong.textContent, 10));
  }
  var diemGoc = Number(oDiem.getAttribute('data-goc'));
  var tongGoc = Number(oTong.getAttribute('data-goc'));
  var diemMoi = (diemGoc * tongGoc + diemCuaBan) / (tongGoc + 1);
  oDiem.textContent = diemMoi.toFixed(1).replace('.', ',');
  oTong.textContent = (tongGoc + 1) + ' đánh giá';
  document.getElementById('d' + diemCuaBan).checked = true;
  var thongBao = document.getElementById('da-cham');
  thongBao.textContent = 'Bạn đã chấm ' + diemCuaBan + ' điểm. Có thể chọn lại rồi bấm Gửi để sửa.';
  thongBao.hidden = false;
}

if (formCham) {
  formCham.addEventListener('submit', function (suKien) {
    suKien.preventDefault();
    var daChon = formCham.querySelector('input[name="diem"]:checked');
    if (!daChon) {
      baoLoi('loi-diem', null, 'Hãy chọn từ 1 đến 5 điểm.');
      rungLen(formCham.querySelector('.hang-diem'));
      return;
    }
    baoLoi('loi-diem', null, '');
    var tatCa = docDuLieu(KHOA_CHAM_DIEM, {});
    tatCa[maBai] = Number(daChon.value);
    luuDuLieu(KHOA_CHAM_DIEM, tatCa);
    veDiemDaCham();
    hienThongBao('Cảm ơn bạn đã đánh giá!');
  });
  veDiemDaCham();
}


/* ---------- 8. Chạy khi mở trang ---------- */
veBaiMoi();
locVaSapXep();
veNutThich();
