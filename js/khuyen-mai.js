/*
  =====================================================================
  TRANG KHUYẾN MÃI: đồng hồ đếm ngược
  Phần JavaScript này được viết với sự hỗ trợ của AI (Claude), vì môn học không dạy JS.
  =====================================================================
  Đếm ngược tới 23:59:59 Chủ nhật tuần này. Mỗi giây cập nhật lại chữ một lần.
*/

var oDemNguoc = document.getElementById('dem-nguoc');

function hai(so) {
  return so < 10 ? '0' + so : '' + so;   // 5 -> "05"
}

function tinhNgayKetThuc() {
  var ketThuc = new Date();
  var soNgayToiChuNhat = (7 - ketThuc.getDay()) % 7;   // getDay(): 0 = Chủ nhật
  ketThuc.setDate(ketThuc.getDate() + soNgayToiChuNhat);
  ketThuc.setHours(23, 59, 59, 0);
  return ketThuc;
}

function capNhatDemNguoc() {
  var conLai = Math.max(0, tinhNgayKetThuc() - new Date());   // mili giây
  var giay = Math.floor(conLai / 1000);
  var ngay = Math.floor(giay / 86400);
  var gio = Math.floor((giay % 86400) / 3600);
  var phut = Math.floor((giay % 3600) / 60);
  giay = giay % 60;
  oDemNguoc.textContent = 'Kết thúc sau ' + ngay + ' ngày ' + hai(gio) + ':' + hai(phut) + ':' + hai(giay);
}

if (oDemNguoc) {
  capNhatDemNguoc();
  setInterval(capNhatDemNguoc, 1000);
}
