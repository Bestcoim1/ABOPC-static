/*
  =====================================================================
  BỐ TRÍ GÓC MÁY (cong-cu/bo-tri-goc-may.html)
  Phần JavaScript này được viết với sự hỗ trợ của AI (Claude), vì môn học không dạy JS.
  =====================================================================
  Mọi kích thước tính bằng cm (theo thông số thật của sản phẩm), sau đó đổi
  sang phần trăm (%) so với mặt bàn để đặt vị trí bằng CSS:
        left = x / chiềuRộngBàn * 100 %
        top  = y / chiềuSâuBàn  * 100 %
  Mỗi khi người dùng đổi một lựa chọn trong form, ta tính lại và vẽ lại.
*/

var formGocMay = document.getElementById('form-goc-may');
var matBan = document.getElementById('mat-ban');

// Kích thước cố định của bàn phím, lót chuột, chuột (cm)
var BAN_PHIM = { rong: 44, sau: 14 };
var LOT_CHUOT = { rong: 25, sau: 22 };
var CHUOT = { rong: 6, sau: 11 };
var LE = 3;   // khoảng cách tối thiểu với mép bàn (cm)

// Đặt một đồ vật lên mặt bàn: x, y, rộng, sâu đều tính bằng cm
function datDoVat(phanTu, x, y, rong, sau, banRong, banSau) {
  phanTu.style.left = (x / banRong * 100) + '%';
  phanTu.style.top = (y / banSau * 100) + '%';
  phanTu.style.width = (rong / banRong * 100) + '%';
  phanTu.style.height = (sau / banSau * 100) + '%';
}

function giaTriChon(ten) {
  return formGocMay.elements[ten].value;
}

function veGocMay() {
  // 1. Đọc lựa chọn
  var ban = giaTriChon('ban').split('x');        // "140x60" -> ["140", "60"]
  var banRong = parseInt(ban[0], 10);
  var banSau = parseInt(ban[1], 10);
  var voMay = timSanPham(giaTriChon('vo-may'));
  var viTri = giaTriChon('vi-tri');
  var manHinh = timSanPham(giaTriChon('man-hinh'));
  var soManHinh = parseInt(giaTriChon('so-man-hinh'), 10);
  var giaDo = giaTriChon('gia-do') ? timSanPham(giaTriChon('gia-do')) : null;

  // 2. Chiều cao mặt bàn trên màn hình giữ đúng tỉ lệ rộng / sâu
  matBan.style.height = (matBan.offsetWidth * banSau / banRong) + 'px';
  matBan.style.backgroundSize = (10 / banRong * 100) + '% ' + (10 / banSau * 100) + '%';   // ô lưới 10cm

  var vanDe = [];   // danh sách vấn đề tìm thấy

  // 3. Vỏ máy: đặt sát mép trái / phải, hoặc dưới gầm bàn (không chiếm mặt bàn)
  var oVoMay = document.getElementById('vo-may');
  var vungTrongTrai = 0;           // phần mặt bàn còn trống, tính từ trái
  var vungTrongPhai = banRong;     // ... tới phải
  if (viTri === 'gam') {
    oVoMay.hidden = true;
  } else {
    oVoMay.hidden = false;
    var voRong = voMay.kiemTra.rong;
    var voSau = voMay.kiemTra.sau;
    var voX = viTri === 'trai' ? LE : banRong - LE - voRong;
    datDoVat(oVoMay, voX, LE, voRong, voSau, banRong, banSau);
    if (voSau > banSau - LE) vanDe.push('Vỏ máy sâu ' + voSau + 'cm, gần bằng chiều sâu bàn.');
    if (viTri === 'trai') vungTrongTrai = voX + voRong + LE;
    else vungTrongPhai = voX - LE;
  }
  var rongTrong = vungTrongPhai - vungTrongTrai;

  // 4. Màn hình: đặt cạnh nhau, căn giữa phần bàn còn trống
  var mhRong = manHinh.kiemTra.rong;
  var mhSau = giaDo ? 12 : 22;     // có giá đỡ thì chân đế nhỏ hơn
  var tongRongMH = mhRong * soManHinh;
  var mhX = vungTrongTrai + (rongTrong - tongRongMH) / 2;
  if (tongRongMH > rongTrong) {
    vanDe.push('Màn hình rộng ' + tongRongMH + 'cm, phần bàn trống chỉ còn ' + Math.round(rongTrong) + 'cm.');
  }
  datDoVat(document.getElementById('man-hinh-1'), mhX, LE, mhRong, mhSau, banRong, banSau);
  var oMH2 = document.getElementById('man-hinh-2');
  oMH2.hidden = soManHinh < 2;
  if (soManHinh === 2) {
    datDoVat(oMH2, mhX + mhRong, LE, mhRong, mhSau, banRong, banSau);
    document.getElementById('man-hinh-1').textContent = 'Màn hình 1';
  } else {
    document.getElementById('man-hinh-1').textContent = 'Màn hình';
  }
  if (giaDo && giaDo.id === '90301' && soManHinh === 2) {
    vanDe.push('Giá đỡ đơn chỉ giữ được 1 màn hình.');
  }

  // 5. Bàn phím + lót chuột + chuột: hàng phía trước, căn giữa phần bàn trống
  var tongRongHangTruoc = BAN_PHIM.rong + 4 + LOT_CHUOT.rong;
  var bpX = vungTrongTrai + (rongTrong - tongRongHangTruoc) / 2;
  var bpY = banSau - LE - BAN_PHIM.sau - 4;
  datDoVat(document.getElementById('ban-phim'), bpX, bpY, BAN_PHIM.rong, BAN_PHIM.sau, banRong, banSau);
  var lotX = bpX + BAN_PHIM.rong + 4;
  var lotY = banSau - LE - LOT_CHUOT.sau;
  datDoVat(document.getElementById('lot-chuot'), lotX, lotY, LOT_CHUOT.rong, LOT_CHUOT.sau, banRong, banSau);
  datDoVat(document.getElementById('chuot'), lotX + 15, lotY + 8, CHUOT.rong, CHUOT.sau, banRong, banSau);
  if (tongRongHangTruoc > rongTrong) {
    vanDe.push('Không đủ chỗ cho bàn phím và lót chuột cạnh vỏ máy.');
  }
  // Màn hình đè lên bàn phím (bàn quá nông)?
  if (LE + mhSau > bpY) {
    vanDe.push('Bàn quá nông: màn hình chạm vào bàn phím.');
  }

  // 6. Phần trăm diện tích bàn đã dùng
  var dienTich = tongRongMH * mhSau + BAN_PHIM.rong * BAN_PHIM.sau + LOT_CHUOT.rong * LOT_CHUOT.sau;
  if (viTri !== 'gam') dienTich += voMay.kiemTra.rong * voMay.kiemTra.sau;
  var phanTram = Math.round(dienTich / (banRong * banSau) * 100);
  document.getElementById('phan-tram').textContent = phanTram + '%';
  document.getElementById('thanh-mau').style.width = Math.min(phanTram, 100) + '%';
  if (phanTram > 75) vanDe.push('Mặt bàn khá chật (' + phanTram + '% đã dùng).');

  // 7. Nhận xét và điểm (10 điểm, mỗi vấn đề trừ 1,5 điểm)
  var nhanXet = document.getElementById('nhan-xet');
  if (vanDe.length === 0) {
    nhanXet.textContent = 'Các thiết bị không chồng lấn trên mặt bàn.';
    nhanXet.classList.remove('canh-bao');
  } else {
    nhanXet.textContent = vanDe.join(' ');
    nhanXet.classList.add('canh-bao');
  }
  var diem = Math.max(0, 10 - vanDe.length * 1.5 - Math.max(0, phanTram - 40) / 20);
  document.getElementById('diem').textContent = diem.toFixed(1).replace('.', ',');
  document.getElementById('kich-thuoc-ban').textContent =
    '← ' + banRong + ' cm → · Sâu ' + banSau + ' cm · Vị trí ngồi ở phía dưới';

  // 8. Tổng tiền
  var tong = voMay.gia + manHinh.gia * soManHinh + (giaDo ? giaDo.gia : 0);
  document.getElementById('tong-goc-may').textContent = dinhDangTien(tong);
  document.getElementById('mo-ta-goc-may').textContent =
    '1 vỏ máy · ' + soManHinh + ' màn hình' + (giaDo ? ' · ' + giaDo.ten.replace('ABOPC ', '').toLowerCase() : '');
}

// Đổi bất kỳ lựa chọn nào trong form => vẽ lại
formGocMay.addEventListener('change', veGocMay);
// Đổi kích thước cửa sổ => tính lại chiều cao mặt bàn
window.addEventListener('resize', veGocMay);

document.getElementById('them-goc-may').addEventListener('click', function () {
  themVaoGio(giaTriChon('vo-may'), 1);
  themVaoGio(giaTriChon('man-hinh'), parseInt(giaTriChon('so-man-hinh'), 10));
  if (giaTriChon('gia-do')) themVaoGio(giaTriChon('gia-do'), 1);
  hienThongBao('Đã thêm vỏ máy và màn hình vào giỏ.', 'Xem giỏ', 'mua-hang/gio-hang.html');
});

veGocMay();
