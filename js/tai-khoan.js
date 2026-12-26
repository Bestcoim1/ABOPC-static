/*
  =====================================================================
  ĐĂNG NHẬP / TẠO TÀI KHOẢN (tai-khoan/dang-nhap.html), QUÊN MẬT KHẨU (tai-khoan/quen-mat-khau.html)
  VÀ TRANG TÀI KHOẢN (tai-khoan/trang-ca-nhan.html)
  Phần JavaScript này được viết với sự hỗ trợ của AI (Claude), vì môn học không dạy JS.
  =====================================================================
  ĐÂY LÀ ĐĂNG NHẬP MÔ PHỎNG: không có máy chủ. Các tài khoản đã tạo được lưu
  trong localStorage của trình duyệt (kể cả mật khẩu, nên KHÔNG an toàn như web thật).
  Có sẵn một tài khoản thử: demo@abopc.vn / abopc123

  Các trường hợp lỗi được báo:
    - Bỏ trống ô bắt buộc, email sai định dạng        -> chữ đỏ dưới từng ô
    - Sai email hoặc mật khẩu                         -> hộp đỏ trên form (không nói rõ sai ô nào)
    - Nhập sai 5 lần                                  -> khoá nút Đăng nhập 30 giây
    - Email đã được đăng ký                           -> chữ đỏ + nút "Đăng nhập bằng email này"
    - Mật khẩu yếu, nhập lại không khớp               -> thanh độ mạnh + chữ đỏ
    - Quên mật khẩu nhưng email không có tài khoản    -> chữ đỏ + liên kết tạo tài khoản
    - Phiên đăng nhập hết hạn                         -> hộp báo ở trang tài khoản và trang đăng nhập
  Ô được kiểm tra khi rời ô (blur) và khi bấm nút gửi; gõ lại thì chữ lỗi tự mất.
*/

var formDangNhap = document.getElementById('form-dang-nhap');
var formDangKy = document.getElementById('form-dang-ky');
var formQuen = document.getElementById('form-quen-mat-khau');


/* ---------- 1. Danh sách tài khoản (mô phỏng) ---------- */

var TAI_KHOAN_DEMO = { ten: 'Khách demo', email: 'demo@abopc.vn', matKhau: 'abopc123' };

function layDanhSachTaiKhoan() {
  var ds = docDuLieu(KHOA_DS_TAI_KHOAN, []);
  ds.push(TAI_KHOAN_DEMO);          // tài khoản thử luôn có (không cần lưu)
  return ds;
}

function timTaiKhoan(email) {
  var ds = layDanhSachTaiKhoan();
  for (var i = 0; i < ds.length; i++) {
    if (ds[i].email === email) return ds[i];
  }
  return null;
}

// Đăng nhập thành công: lưu tài khoản kèm thời điểm hết phiên rồi chuyển trang.
// Phiên dài 30 phút, hoặc 30 ngày nếu chọn "Ghi nhớ đăng nhập".
var MOT_PHUT = 60 * 1000;
function dangNhapXong(ten, email, ghiNho) {
  var thoiGian = ghiNho ? 30 * 24 * 60 * MOT_PHUT : 30 * MOT_PHUT;
  luuDuLieu(KHOA_TAI_KHOAN, { ten: ten, email: email, hetHan: Date.now() + thoiGian });
  // Chỉ quay về các trang trong danh sách này (không nhận đường dẫn lạ trên địa chỉ)
  var trangQuayVe = { 'account': '../tai-khoan/trang-ca-nhan.html', 'checkout': '../mua-hang/thanh-toan.html' };
  window.location.href = trangQuayVe[layThamSo('quay-ve')] || '../tai-khoan/trang-ca-nhan.html';
}


/* ---------- 2. Kiểm tra từng ô ---------- */

function laEmail(chu) {
  return /^\S+@\S+\.\S+$/.test(chu);
}

// Báo lỗi cho một ô: viền đỏ + chữ đỏ bên dưới. loiChu rỗng = hết lỗi.
// phanThem: một nút / liên kết đặt sau chữ lỗi (không bắt buộc)
function baoLoiO(o, loiChu, phanThem) {
  var dongLoi = o.parentElement.querySelector('.bao-loi');
  o.classList.toggle('loi', loiChu !== '');
  o.setAttribute('aria-invalid', loiChu !== '' ? 'true' : 'false');
  dongLoi.textContent = loiChu;
  if (phanThem) dongLoi.appendChild(phanThem);
}

function loiEmail(giaTri) {
  if (giaTri === '') return 'Vui lòng nhập email.';
  if (!laEmail(giaTri)) return 'Email chưa đúng định dạng, ví dụ: ban@example.com';
  return '';
}

// Chấm điểm mật khẩu từ 0 đến 3
function chamDiemMatKhau(mk) {
  var diem = 0;
  if (mk.length >= 8) diem++;
  if (/[a-zA-Z]/.test(mk) && /[0-9]/.test(mk)) diem++;
  if (mk.length >= 12 || /[^a-zA-Z0-9]/.test(mk)) diem++;   // dài hoặc có ký tự đặc biệt
  return diem;
}

function loiMatKhauMoi(mk) {
  if (mk === '') return 'Vui lòng nhập mật khẩu.';
  if (mk.length < 8) return 'Mật khẩu quá ngắn: cần ít nhất 8 ký tự (đang có ' + mk.length + ').';
  if (!/[a-zA-Z]/.test(mk) || !/[0-9]/.test(mk)) return 'Mật khẩu yếu: cần có cả chữ và số.';
  return '';
}

// Kiểm tra một ô theo tên của nó. Trả về chữ lỗi ('' = đúng).
function kiemTraO(o) {
  var giaTri = o.value.trim();
  var loi = '';
  if (o.name === 'email') {
    loi = loiEmail(giaTri);
  } else if (o.name === 'ten') {
    loi = giaTri.length < 2 ? 'Vui lòng nhập họ và tên.' : '';
  } else if (o.name === 'mat-khau') {
    if (o.form === formDangKy) loi = loiMatKhauMoi(o.value);
    else loi = o.value === '' ? 'Vui lòng nhập mật khẩu.' : '';
  } else if (o.name === 'nhap-lai') {
    if (o.value === '') loi = 'Vui lòng nhập lại mật khẩu.';
    else if (o.value !== formDangKy.elements['mat-khau'].value) loi = 'Mật khẩu nhập lại không khớp.';
  }
  baoLoiO(o, loi);
  return loi === '';
}

// Kiểm tra cả form. Trả về true nếu mọi ô đều đúng.
function kiemTraForm(form) {
  var hopLe = true;
  var cacO = form.querySelectorAll('.o-nhap');
  for (var i = 0; i < cacO.length; i++) {
    if (!kiemTraO(cacO[i])) hopLe = false;
  }
  if (!hopLe) {
    rungCacOLoi(form);                              // các ô sai rung nhẹ (chung.js)
    form.querySelector('.o-nhap.loi').focus();      // đưa con trỏ tới ô sai đầu tiên
  }
  return hopLe;
}

// Rời ô thì kiểm tra (chỉ khi đã gõ gì đó), gõ lại thì xoá chữ lỗi
function ganKiemTraKhiGo(form) {
  if (!form) return;
  var cacO = form.querySelectorAll('.o-nhap');
  for (var i = 0; i < cacO.length; i++) {
    cacO[i].addEventListener('blur', function () {
      // Ô đang báo lỗi thì để nguyên (nếu viết lại sẽ mất nút "Đăng nhập bằng email này" trong dòng lỗi)
      if (this.value !== '' && !this.classList.contains('loi')) kiemTraO(this);
    });
    cacO[i].addEventListener('input', function () {
      if (this.classList.contains('loi')) baoLoiO(this, '');
    });
  }
}
ganKiemTraKhiGo(formDangNhap);
ganKiemTraKhiGo(formDangKy);
ganKiemTraKhiGo(formQuen);


/* ---------- 3. Trang đăng nhập: 2 tab ---------- */

function chonTab(idForm) {
  var cacTab = document.querySelectorAll('.tab');
  for (var j = 0; j < cacTab.length; j++) {
    cacTab[j].classList.toggle('dang-chon', cacTab[j].getAttribute('data-tab') === idForm);
  }
  formDangNhap.hidden = idForm !== 'form-dang-nhap';
  formDangKy.hidden = idForm !== 'form-dang-ky';
}

if (formDangNhap) {
  var cacTab = document.querySelectorAll('.tab');
  for (var i = 0; i < cacTab.length; i++) {
    cacTab[i].addEventListener('click', function () {
      chonTab(this.getAttribute('data-tab'));
    });
  }
  // tai-khoan/dang-nhap.html?tab=dang-ky mở thẳng tab Tạo tài khoản
  if (layThamSo('tab') === 'dang-ky') chonTab('form-dang-ky');
  // Bị đưa về đây vì hết phiên
  if (layThamSo('het-phien') === '1') {
    document.getElementById('canh-bao-het-phien').hidden = false;
  }
}


/* ---------- 4. Đăng nhập: sai mật khẩu, nhập sai nhiều lần ---------- */

var KHOA_SAI = 'abopc-sai-dang-nhap';    // {soLan: 2, khoaDen: 0}
var SO_LAN_TOI_DA = 5;
var henGioKhoa = null;

function hienLoiDangNhap(chu) {
  var hop = document.getElementById('loi-dang-nhap');
  document.getElementById('chu-loi-dang-nhap').textContent = chu;
  hop.hidden = chu === '';
  if (chu !== '') rungLen(hop);
}

// Khoá nút Đăng nhập và đếm ngược từng giây
function demNguocKhoa() {
  var nut = document.getElementById('nut-dang-nhap');
  clearInterval(henGioKhoa);
  function capNhat() {
    var sai = docDuLieu(KHOA_SAI, { soLan: 0, khoaDen: 0 });
    var conLai = Math.ceil((sai.khoaDen - Date.now()) / 1000);
    if (conLai <= 0) {
      clearInterval(henGioKhoa);
      luuDuLieu(KHOA_SAI, { soLan: 0, khoaDen: 0 });
      nut.disabled = false;
      hienLoiDangNhap('');
      return;
    }
    nut.disabled = true;
    document.getElementById('chu-loi-dang-nhap').textContent =
      'Bạn đã nhập sai ' + SO_LAN_TOI_DA + ' lần. Thử lại sau ' + conLai + ' giây, hoặc bấm "Quên mật khẩu?".';
    document.getElementById('loi-dang-nhap').hidden = false;
  }
  capNhat();
  henGioKhoa = setInterval(capNhat, 1000);
}

if (formDangNhap) {
  // Mở trang khi đang bị khoá thì tiếp tục đếm ngược
  if (docDuLieu(KHOA_SAI, { khoaDen: 0 }).khoaDen > Date.now()) demNguocKhoa();

  formDangNhap.addEventListener('submit', function (suKien) {
    suKien.preventDefault();
    hienLoiDangNhap('');
    if (!kiemTraForm(formDangNhap)) return;

    var email = formDangNhap.elements['email'].value.trim().toLowerCase();
    var matKhau = formDangNhap.elements['mat-khau'];
    var tk = timTaiKhoan(email);

    if (!tk || tk.matKhau !== matKhau.value) {
      // Không nói rõ sai email hay sai mật khẩu: người lạ không dò được email nào đã đăng ký
      var sai = docDuLieu(KHOA_SAI, { soLan: 0, khoaDen: 0 });
      sai.soLan++;
      if (sai.soLan >= SO_LAN_TOI_DA) {
        sai.khoaDen = Date.now() + 30 * 1000;
        luuDuLieu(KHOA_SAI, sai);
        demNguocKhoa();
        rungLen(document.getElementById('loi-dang-nhap'));
      } else {
        luuDuLieu(KHOA_SAI, sai);
        hienLoiDangNhap('Email hoặc mật khẩu chưa đúng. Bạn còn ' + (SO_LAN_TOI_DA - sai.soLan) + ' lần thử.');
      }
      matKhau.value = '';
      matKhau.focus();
      return;
    }

    luuDuLieu(KHOA_SAI, { soLan: 0, khoaDen: 0 });
    dangNhapXong(tk.ten, tk.email, formDangNhap.elements['ghi-nho'].checked);
  });
}


/* ---------- 5. Tạo tài khoản: email trùng, mật khẩu yếu, nhập lại không khớp ---------- */

if (formDangKy) {
  // Thanh độ mạnh: tô 1, 2 hoặc 3 vạch tuỳ điểm
  var oMatKhauMoi = formDangKy.elements['mat-khau'];
  oMatKhauMoi.addEventListener('input', function () {
    var hop = document.getElementById('do-manh');
    var diem = chamDiemMatKhau(this.value);
    var cacMuc = ['muc-yeu', 'muc-yeu', 'muc-vua', 'muc-manh'];   // 0 điểm vẫn tô 1 vạch đỏ
    var cacChu = ['Quá yếu', 'Yếu', 'Trung bình', 'Mạnh'];
    hop.hidden = this.value === '';
    hop.className = 'do-manh ' + cacMuc[diem];
    document.getElementById('chu-do-manh').textContent = 'Độ mạnh: ' + cacChu[diem];
  });

  formDangKy.addEventListener('submit', function (suKien) {
    suKien.preventDefault();
    if (!kiemTraForm(formDangKy)) return;

    var oEmail = formDangKy.elements['email'];
    var email = oEmail.value.trim().toLowerCase();
    if (timTaiKhoan(email)) {
      // Email đã có tài khoản: gợi ý đăng nhập thay vì tạo mới
      var nut = document.createElement('button');
      nut.type = 'button';
      nut.className = 'nut-chu-do';
      nut.textContent = 'Đăng nhập bằng email này';
      nut.addEventListener('click', function () {
        chonTab('form-dang-nhap');
        formDangNhap.elements['email'].value = email;
        formDangNhap.elements['mat-khau'].focus();
      });
      baoLoiO(oEmail, 'Email này đã được đăng ký. ', nut);
      rungLen(oEmail);
      oEmail.focus();
      return;
    }

    var ten = formDangKy.elements['ten'].value.trim();
    var ds = docDuLieu(KHOA_DS_TAI_KHOAN, []);
    ds.push({ ten: ten, email: email, matKhau: oMatKhauMoi.value });
    luuDuLieu(KHOA_DS_TAI_KHOAN, ds);
    dangNhapXong(ten, email, false);
  });
}


/* ---------- 6. Quên mật khẩu: email không có tài khoản ---------- */

if (formQuen) {
  formQuen.addEventListener('submit', function (suKien) {
    suKien.preventDefault();
    if (!kiemTraForm(formQuen)) return;

    var oEmail = formQuen.elements['email'];
    var email = oEmail.value.trim().toLowerCase();
    if (!timTaiKhoan(email)) {
      var lienKet = document.createElement('a');
      lienKet.className = 'chu-do';
      lienKet.href = 'dang-nhap.html?tab=dang-ky';
      lienKet.textContent = 'Tạo tài khoản mới';
      baoLoiO(oEmail, 'Không có tài khoản nào dùng email này. Kiểm tra lại chính tả, hoặc ', lienKet);
      rungLen(oEmail);
      return;
    }

    formQuen.hidden = true;
    document.getElementById('email-da-gui').textContent = email;
    document.getElementById('da-gui').hidden = false;
  });
}


/* ---------- 7. Trang tài khoản: chưa đăng nhập / hết phiên / đã đăng nhập ---------- */

var hopDaDangNhap = document.getElementById('da-dang-nhap');
if (hopDaDangNhap) {
  // Demo: tai-khoan/trang-ca-nhan.html?demo=het-phien tạo một phiên đã hết hạn để xem giao diện
  if (layThamSo('demo') === 'het-phien') {
    luuDuLieu(KHOA_TAI_KHOAN, { ten: 'Khách demo', email: 'demo@abopc.vn', hetHan: Date.now() - 1000 });
    history.replaceState(null, '', window.location.pathname);
  }

  var taiKhoan = layTaiKhoan();
  if (taiKhoan) {
    document.getElementById('chua-dang-nhap').hidden = true;
    hopDaDangNhap.hidden = false;
    document.getElementById('ten-nguoi-dung').textContent = taiKhoan.ten;
    document.getElementById('email-nguoi-dung').textContent = taiKhoan.email;
  } else if (phienDaHetHan()) {
    document.getElementById('chua-dang-nhap').hidden = true;
    document.getElementById('het-phien').hidden = false;
    localStorage.removeItem(KHOA_TAI_KHOAN);       // xoá phiên cũ
  }
  document.getElementById('dang-xuat').addEventListener('click', function () {
    localStorage.removeItem(KHOA_TAI_KHOAN);
    window.location.reload();
  });
}


/* ---------- 8. Trang cá nhân: số liệu, đơn gần đây, cộng đồng, sửa hồ sơ (thêm 15/12/2026) ----------
   Chỉ chạy khi đã đăng nhập. Dữ liệu đọc từ localStorage:
     - đơn hàng: KHOA_DON_HANG (chung.js)
     - tab Cộng đồng: 'abopc-cd-bai-moi', 'abopc-cd-binh-luan', 'abopc-cd-diem', 'abopc-cd-thich' (cong-dong.js)
     - hồ sơ thêm (giới thiệu, số điện thoại...): 'abopc-ho-so', mỗi email một hồ sơ */

var KHOA_HO_SO = 'abopc-ho-so';

var LINK_BAI_CONG_DONG = {
  '1': 'cong-dong/khung-thep-do-hai-tang.html',
  '2': 'cong-dong/hop-itx-do-den-co-quai-xach.html',
  '3': 'cong-dong/khung-ong-nhua-pvc.html',
  '4': 'cong-dong/may-khong-quat-gia-chu-l.html',
  '5': 'cong-dong/mini-pc-mica-trong-suot.html'
};
// Tiêu đề bài viết hiển thị trong tab Cộng đồng
var TEN_BAI_CONG_DONG = {
  '1': 'Khung thép đỏ hai tầng, nguồn SFX nằm dưới',
  '2': 'Hộp ITX đỏ đen có quai xách đi LAN',
  '3': 'Khung ống nhựa PVC tự chế giá 150 nghìn',
  '4': 'Máy văn phòng không quạt trên giá chữ L',
  '5': 'Mini PC dựng đứng trên tấm mica trong suốt'
};
var TEN_TINH_TRANG = ['Đã đặt', 'Đã xác nhận', 'Đang giao', 'Đã giao'];
var TEN_CHU_DE_BAI = { 'itx': 'Mini-ITX', 'doc-la': 'Độc lạ', 'open-frame': 'Open frame', 'tu-che': 'Tự chế' };

// "Lê Phương Anh" -> "LA"
function chuCaiDau(ten) {
  var cacTu = ten.trim().split(/\s+/);
  var dau = cacTu[0].charAt(0);
  var cuoi = cacTu.length > 1 ? cacTu[cacTu.length - 1].charAt(0) : '';
  return (dau + cuoi).toUpperCase();
}

function veTrangCaNhan(tk) {
  var tatCaHoSo = docDuLieu(KHOA_HO_SO, {});
  var hoSo = tatCaHoSo[tk.email] || {};

  // --- Đầu hồ sơ ---
  var anh = document.getElementById('anh-chu-cai');
  anh.textContent = chuCaiDau(tk.ten);
  anh.style.backgroundColor = hoSo.mau || '#3a2f2b';
  document.getElementById('ten-nguoi-dung').textContent = tk.ten;
  document.getElementById('email-nguoi-dung').textContent = tk.email;
  if (hoSo.gioiThieu) document.getElementById('gioi-thieu-hien').textContent = hoSo.gioiThieu;

  // --- Đơn hàng: số đơn, tổng tiền -> hạng thành viên, bảng 3 đơn mới nhất ---
  var cacDon = docDuLieu(KHOA_DON_HANG, []);
  var tongTien = 0;
  for (var i = 0; i < cacDon.length; i++) tongTien += cacDon[i].tong;
  var hang = 'Thành viên mới';
  if (cacDon.length > 0) hang = 'Khách thân thiết';
  if (tongTien >= 50000000) hang = 'Khách VIP';
  document.getElementById('hang-thanh-vien').textContent = hang;
  document.getElementById('so-don').textContent = cacDon.length;

  var dongDon = document.getElementById('dong-don-gan-day');
  var ganDay = cacDon.slice(-3).reverse();          // 3 đơn cuối, mới nhất lên đầu
  for (var d = 0; d < ganDay.length; d++) {
    var dong = document.createElement('tr');
    dong.innerHTML = '<td><strong></strong></td><td></td><td><span class="nhan-tinh-trang"></span></td><td></td>';
    dong.children[0].firstChild.textContent = ganDay[d].ma;
    dong.children[1].textContent = ganDay[d].ngay;
    dong.children[2].firstChild.textContent = TEN_TINH_TRANG[ganDay[d].buoc - 1];
    if (ganDay[d].buoc === 4) dong.children[2].firstChild.classList.add('xong');
    dong.children[3].textContent = dinhDangTien(ganDay[d].tong);
    dongDon.appendChild(dong);
  }
  document.getElementById('bang-don-gan-day').hidden = ganDay.length === 0;
  document.getElementById('chua-co-don').hidden = ganDay.length > 0;

  // --- Bài đăng của tôi (bài tự đăng ở tab Cộng đồng, đang chờ duyệt) ---
  var cacBai = docDuLieu('abopc-cd-bai-moi', []);
  var luoi = document.getElementById('luoi-bai-ca-nhan');
  for (var b = cacBai.length - 1; b >= 0; b--) {
    var the = document.createElement('div');
    the.className = 'the-bai-nho';
    the.innerHTML = '<img alt=""><div><span class="nhan-cho-duyet">Đang chờ duyệt</span>' +
      '<p class="ten-bai-nho"></p><p class="phu-bai-nho"></p></div>';
    the.querySelector('img').src = cacBai[b].anh;
    the.querySelector('img').alt = cacBai[b].ten;
    the.querySelector('.ten-bai-nho').textContent = cacBai[b].ten;
    the.querySelector('.phu-bai-nho').textContent = TEN_CHU_DE_BAI[cacBai[b].chuDe] + ' · đăng ngày ' + cacBai[b].ngay;
    luoi.appendChild(the);
  }
  document.getElementById('so-bai').textContent = cacBai.length;
  document.getElementById('chua-co-bai').hidden = cacBai.length > 0;

  // --- Hoạt động: bình luận, chấm điểm, bài đã thích ---
  var hoatDong = [];
  var binhLuan = docDuLieu('abopc-cd-binh-luan', {});
  var soBinhLuan = 0;
  for (var ma in binhLuan) {
    for (var k = 0; k < binhLuan[ma].length; k++) {
      soBinhLuan++;
      hoatDong.push({ loai: 'Bình luận', ma: ma, chu: '"' + binhLuan[ma][k].noiDung + '"', ngay: binhLuan[ma][k].ngay });
    }
  }
  var diem = docDuLieu('abopc-cd-diem', {});
  for (var maDiem in diem) {
    hoatDong.push({ loai: 'Chấm điểm', ma: maDiem, chu: diem[maDiem] + ' / 5 điểm', ngay: '' });
  }
  var daThich = docDuLieu('abopc-cd-thich', []);
  for (var t = 0; t < daThich.length; t++) {
    hoatDong.push({ loai: 'Đã thích', ma: daThich[t], chu: '', ngay: '' });
  }
  document.getElementById('so-binh-luan-cua-toi').textContent = soBinhLuan;
  document.getElementById('so-da-thich').textContent = daThich.length;

  var dsHoatDong = document.getElementById('ds-hoat-dong');
  for (var h = 0; h < hoatDong.length; h++) {
    var hd = hoatDong[h];
    if (!TEN_BAI_CONG_DONG[hd.ma]) continue;          // bỏ qua bài không còn tồn tại
    var muc = document.createElement('li');
    muc.innerHTML = '<span class="loai-hoat-dong"></span><div><a></a><p></p></div><span class="ngay-hoat-dong"></span>';
    muc.querySelector('.loai-hoat-dong').textContent = hd.loai;
    muc.querySelector('a').textContent = TEN_BAI_CONG_DONG[hd.ma];
    muc.querySelector('a').href = GOC + LINK_BAI_CONG_DONG[hd.ma];
    muc.querySelector('p').textContent = hd.chu;
    muc.querySelector('.ngay-hoat-dong').textContent = hd.ngay;
    dsHoatDong.appendChild(muc);
  }
  document.getElementById('chua-co-hoat-dong').hidden = dsHoatDong.children.length > 0;

  // --- Điền sẵn form hồ sơ ---
  document.getElementById('hs-ten').value = tk.ten;
  document.getElementById('hs-sdt').value = hoSo.sdt || '';
  document.getElementById('hs-gioi-thieu').value = hoSo.gioiThieu || '';
  document.getElementById('hs-dia-chi').value = hoSo.diaChi || '';
  document.getElementById('hs-bao-binh-luan').checked = hoSo.baoBinhLuan !== false;
  var oMau = document.querySelector('input[name="mau"][value="' + (hoSo.mau || '#3a2f2b') + '"]');
  if (oMau) oMau.checked = true;
}

var formHoSo = document.getElementById('form-ho-so');
if (formHoSo && layTaiKhoan()) {
  veTrangCaNhan(layTaiKhoan());

  formHoSo.addEventListener('submit', function (suKien) {
    suKien.preventDefault();
    var oTen = document.getElementById('hs-ten');
    var oSdt = document.getElementById('hs-sdt');
    var ten = oTen.value.trim();
    var sdt = oSdt.value.trim();
    var coLoi = false;

    var loiTen = document.getElementById('loi-hs-ten');
    loiTen.hidden = ten.length >= 2;
    loiTen.textContent = 'Tên cần ít nhất 2 ký tự.';
    oTen.classList.toggle('loi', ten.length < 2);
    if (ten.length < 2) { rungLen(oTen); coLoi = true; }

    var sdtSai = sdt !== '' && !/^0\d{9}$/.test(sdt);
    var loiSdt = document.getElementById('loi-hs-sdt');
    loiSdt.hidden = !sdtSai;
    loiSdt.textContent = 'Số điện thoại gồm 10 số, bắt đầu bằng 0.';
    oSdt.classList.toggle('loi', sdtSai);
    if (sdtSai) { rungLen(oSdt); coLoi = true; }
    if (coLoi) return;

    // Lưu hồ sơ thêm theo email
    var tk = layTaiKhoan();
    var tatCaHoSo = docDuLieu(KHOA_HO_SO, {});
    tatCaHoSo[tk.email] = {
      sdt: sdt,
      gioiThieu: document.getElementById('hs-gioi-thieu').value.trim(),
      diaChi: document.getElementById('hs-dia-chi').value.trim(),
      mau: formHoSo.querySelector('input[name="mau"]:checked').value,
      baoBinhLuan: document.getElementById('hs-bao-binh-luan').checked
    };
    luuDuLieu(KHOA_HO_SO, tatCaHoSo);

    // Đổi tên: sửa ở phiên đăng nhập và trong danh sách tài khoản
    tk.ten = ten;
    luuDuLieu(KHOA_TAI_KHOAN, tk);
    var ds = docDuLieu(KHOA_DS_TAI_KHOAN, []);
    for (var i = 0; i < ds.length; i++) {
      if (ds[i].email === tk.email) ds[i].ten = ten;
    }
    luuDuLieu(KHOA_DS_TAI_KHOAN, ds);

    // Vẽ lại phần đầu hồ sơ cho khớp
    var anh = document.getElementById('anh-chu-cai');
    anh.textContent = chuCaiDau(ten);
    anh.style.backgroundColor = tatCaHoSo[tk.email].mau;
    document.getElementById('ten-nguoi-dung').textContent = ten;
    document.getElementById('gioi-thieu-hien').textContent = tatCaHoSo[tk.email].gioiThieu ||
      'Chưa có lời giới thiệu. Bấm "Sửa hồ sơ" để thêm vài dòng về bạn và bộ máy của bạn.';
    document.getElementById('da-luu-ho-so').hidden = false;
    hienThongBao('Đã lưu hồ sơ.');
  });
}
