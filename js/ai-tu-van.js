/*
  =====================================================================
  TRANG AI TƯ VẤN: khung trò chuyện mô phỏng
  Phần JavaScript này được viết với sự hỗ trợ của AI (Claude), vì môn học không dạy JS.
  =====================================================================
  QUAN TRỌNG: đây CHƯA phải AI thật. Môn học chỉ làm web tĩnh nên không gọi API.
  Cách làm:
    1. Người dùng gõ câu hỏi hoặc điền form "Nhu cầu của bạn".
    2. Hàm chonMau() đọc các từ khoá (itx, đồ hoạ, văn phòng...) và con số ngân sách
       để chọn 1 trong 4 mẫu trả lời viết sẵn trong biến MAU_TRA_LOI.
    3. Hiện dòng "Trợ lý đang soạn câu trả lời..." khoảng 1 giây cho giống trò chuyện thật,
       rồi vẽ câu trả lời + thẻ cấu hình (tên, giá lấy từ SAN_PHAM trong du-lieu-san-pham.js).
  Muốn nối AI thật sau này: thay phần chonMau() bằng lời gọi tới máy chủ.
*/

/* ---------- 1. Các mẫu trả lời viết sẵn ----------
   Mỗi dòng cấu hình: o = ô trong trang Xây dựng cấu hình (cpu, gpu, main...)
                      id = mã sản phẩm có bán; nếu không có id thì ghi ten + giaUoc (giá ước tính) */
var MAU_TRA_LOI = {
  itx: {
    loiMo: 'Với máy Mini-ITX chơi game, mình ưu tiên card đồ hoạ mạnh nhưng phải lọt vỏ nhỏ. Đây là bộ gợi ý:',
    ten: 'Bộ Mini-ITX chơi game 2K',
    dong: [
      { loai: 'CPU', o: 'cpu', id: '7' },
      { loai: 'Card đồ hoạ', o: 'gpu', id: '2' },
      { loai: 'Bo mạch chủ', ten: 'Mini-ITX B650 (AM5, DDR5)', giaUoc: 6500000 },
      { loai: 'RAM', o: 'ram', id: '4' },
      { loai: 'SSD', o: 'ssd', id: '11' },
      { loai: 'Nguồn', ten: 'Nguồn SFX 750W 80+ Gold', giaUoc: 3200000 },
      { loai: 'Tản nhiệt', ten: 'Tản khí thấp, cao tối đa 70 mm', giaUoc: 1500000 },
      { loai: 'Vỏ máy', o: 'case', id: '90101' }
    ],
    kiemTra: [
      ['dat', 'Card dài 310 mm, vỏ Nano ITX nhận tối đa 320 mm.'],
      ['dat', 'CPU và bo mạch cùng đế cắm AM5, RAM DDR5.'],
      ['luu-y', 'Vỏ chỉ nhận tản cao 70 mm: CPU 120W sẽ hơi nóng khi render lâu.']
    ],
    loiKet: 'Bạn muốn mình đổi sang CPU tiết kiệm điện hơn để máy mát hơn không?'
  },
  game: {
    loiMo: 'Máy tháp chơi game thì dễ chọn hơn nhiều vì vỏ rộng, tản và nguồn thoải mái. Mình gợi ý bộ cân bằng giữa CPU và card:',
    ten: 'Bộ tháp chơi game 2K / 4K nhẹ',
    dong: [
      { loai: 'CPU', o: 'cpu', id: '7' },
      { loai: 'Card đồ hoạ', o: 'gpu', id: '8' },
      { loai: 'Bo mạch chủ', o: 'main', id: '3' },
      { loai: 'RAM', o: 'ram', id: '4' },
      { loai: 'SSD', o: 'ssd', id: '11' },
      { loai: 'Nguồn', o: 'psu', id: '12' },
      { loai: 'Tản nhiệt', o: 'cooler', id: '14' },
      { loai: 'Vỏ máy', o: 'case', id: '15' }
    ],
    kiemTra: [
      ['dat', 'Card dài 337 mm, vỏ Fractal North nhận tối đa 355 mm.'],
      ['dat', 'Nguồn 850W dư cho CPU 120W + card 285W.'],
      ['dat', 'Tản Dark Rock Pro 5 cao 168 mm, vỏ nhận tối đa 170 mm.']
    ],
    loiKet: 'Cả bộ đều có bán tại ABOPC nên bạn có thể thêm vào giỏ ngay.'
  },
  doHoa: {
    loiMo: 'Dựng video và làm đồ hoạ cần nhiều nhân CPU, RAM lớn và ổ SSD nhanh. Bộ này mạnh ở cả 3 điểm đó:',
    ten: 'Bộ đồ hoạ và dựng video',
    dong: [
      { loai: 'CPU', o: 'cpu', id: '7' },
      { loai: 'Card đồ hoạ', o: 'gpu', id: '2' },
      { loai: 'Bo mạch chủ', o: 'main', id: '3' },
      { loai: 'RAM', o: 'ram', id: '10' },
      { loai: 'SSD', o: 'ssd', id: '5' },
      { loai: 'Nguồn', o: 'psu', id: '16' },
      { loai: 'Tản nhiệt', o: 'cooler', id: '13' },
      { loai: 'Vỏ máy', o: 'case', id: '6' }
    ],
    kiemTra: [
      ['dat', '16 nhân / 32 luồng, RAM 64GB đủ cho dựng video 4K.'],
      ['dat', 'Vỏ O11 Dynamic EVO gắn được két tản nước 360 mm.'],
      ['luu-y', 'Card RTX 4080 Super chỉ còn 2 chiếc trong kho.']
    ],
    loiKet: 'Nếu ngân sách eo hơn, có thể đổi RAM xuống 32GB để bớt khoảng 3 triệu.'
  },
  thap: {
    loiMo: 'Hiện ABOPC chủ yếu bán linh kiện tầm trung và cao cấp nên chưa có bộ nào dưới 20 triệu. Mình gợi ý bạn đi theo hướng này:',
    ten: 'Hướng chọn cho ngân sách dưới 20 triệu',
    dong: [
      { loai: 'CPU + Bo mạch', ten: 'CPU 6 nhân có sẵn nhân đồ hoạ + bo mạch Mini-ITX', giaUoc: 7000000 },
      { loai: 'RAM', ten: 'DDR5 16GB (2 × 8GB)', giaUoc: 1500000 },
      { loai: 'SSD', o: 'ssd', id: '11' },
      { loai: 'Vỏ máy', o: 'case', id: '90101' },
      { loai: 'Nguồn', ten: 'Nguồn SFX 450W', giaUoc: 1600000 }
    ],
    kiemTra: [
      ['dat', 'Không cần card rời, sau này có thể lắp thêm vì vỏ nhận card 320 mm.'],
      ['luu-y', 'Chỉ chơi được game nhẹ (Liên Minh, Valorant) ở mức trung bình.']
    ],
    loiKet: 'Bạn có thể xem thêm bài "Máy văn phòng không quạt" trong tab Cộng đồng để lấy ý tưởng.'
  }
};


/* ---------- 2. Chọn mẫu trả lời từ câu hỏi ---------- */

// Tìm con số đầu tiên trong câu, ví dụ "khoảng 50 triệu" -> 50
function layNganSach(cau) {
  var timSo = cau.match(/(\d+)\s*(tr|triệu|m)/i);
  return timSo ? Number(timSo[1]) : 0;
}

function chonMau(cau) {
  var chu = cau.toLowerCase();
  var nganSach = layNganSach(chu);
  if (nganSach > 0 && nganSach < 25) return 'thap';
  if (chu.indexOf('đồ hoạ') !== -1 || chu.indexOf('đồ họa') !== -1 || chu.indexOf('video') !== -1 || chu.indexOf('render') !== -1) return 'doHoa';
  if (chu.indexOf('văn phòng') !== -1 || chu.indexOf('học') !== -1) return 'thap';
  if (chu.indexOf('itx') !== -1 || chu.indexOf('nhỏ') !== -1 || chu.indexOf('gọn') !== -1) return 'itx';
  if (chu.indexOf('game') !== -1 || chu.indexOf('tháp') !== -1) return 'game';
  return '';   // không hiểu câu hỏi
}


/* ---------- 3. Vẽ tin nhắn ---------- */

var dsTin = document.getElementById('ds-tin');

function cuonXuongCuoi() {
  dsTin.scrollTop = dsTin.scrollHeight;
}

function themTin(ai, noiDung) {
  var tin = document.createElement('div');
  tin.className = ai ? 'tin tin-ai' : 'tin tin-nguoi';
  var ten = document.createElement('span');
  ten.className = 'ten-gui';
  ten.textContent = ai ? 'Trợ lý' : 'Bạn';
  var bong = document.createElement('div');
  bong.className = 'bong-bong';
  if (typeof noiDung === 'string') {
    var doan = document.createElement('p');
    doan.textContent = noiDung;
    bong.appendChild(doan);
  } else {
    bong.appendChild(noiDung);
  }
  tin.appendChild(ten);
  tin.appendChild(bong);
  dsTin.appendChild(tin);
  cuonXuongCuoi();
  return tin;
}

// Tạo thẻ cấu hình gợi ý từ một mẫu
function taoTheGoiY(maMau) {
  var mau = MAU_TRA_LOI[maMau];
  var khoi = document.createDocumentFragment();

  var mo = document.createElement('p');
  mo.textContent = mau.loiMo;
  khoi.appendChild(mo);

  var the = document.createElement('div');
  the.className = 'the-goi-y';
  var hang = '';
  var tongCoBan = 0;
  var tongUoc = 0;
  for (var i = 0; i < mau.dong.length; i++) {
    var d = mau.dong[i];
    var sp = d.id ? timSanPham(d.id) : null;
    if (sp) {
      tongCoBan += sp.gia;
      tongUoc += sp.gia;
      hang += '<tr><td>' + d.loai + '</td><td><a href="' + GOC + sp.duongDan + '">' + sp.ten +
              '</a></td><td>' + dinhDangTien(sp.gia) + '</td></tr>';
    } else {
      tongUoc += d.giaUoc;
      hang += '<tr><td>' + d.loai + '</td><td>' + d.ten + ' <span class="nhan-chua-co">Chưa có tại ABOPC</span></td><td>~' +
              dinhDangTien(d.giaUoc) + '</td></tr>';
    }
  }
  var kiemTra = '';
  for (var k = 0; k < mau.kiemTra.length; k++) {
    var laDat = mau.kiemTra[k][0] === 'dat';
    kiemTra += '<li><span class="' + (laDat ? 'nhan-dat">Vừa' : 'nhan-luu-y">Lưu ý') + '</span> ' + mau.kiemTra[k][1] + '</li>';
  }
  var dongTong = '<span>Có bán tại ABOPC: <strong>' + dinhDangTien(tongCoBan) + '</strong></span>';
  if (tongUoc !== tongCoBan) dongTong += '<span>Ước tính cả bộ: <strong>' + dinhDangTien(tongUoc) + '</strong></span>';

  // Nội dung ở đây đều là chữ viết sẵn trong file này, không phải chữ người dùng gõ
  the.innerHTML =
    '<p class="ten-goi-y">' + mau.ten + '</p>' +
    '<table class="bang-goi-y"><thead><tr><th>Linh kiện</th><th>Gợi ý</th><th>Giá</th></tr></thead><tbody>' + hang + '</tbody></table>' +
    '<div class="tong-goi-y">' + dongTong + '</div>' +
    '<ul class="ds-kiem-tra">' + kiemTra + '</ul>' +
    '<div class="hang-nut-trai">' +
    '<button class="nut nut-do nut-nho" type="button" data-them-bo="' + maMau + '">Thêm các món có bán vào giỏ</button>' +
    '<button class="nut nut-vien nut-nho" type="button" data-mo-cau-hinh="' + maMau + '">Mở trong Xây dựng cấu hình</button>' +
    '</div>';
  khoi.appendChild(the);

  var ket = document.createElement('p');
  ket.textContent = mau.loiKet;
  khoi.appendChild(ket);
  return khoi;
}

// Người dùng hỏi -> hiện câu hỏi -> "đang soạn" -> câu trả lời
var dangTraLoi = false;
function hoiTroLy(cau) {
  if (dangTraLoi) return;
  dangTraLoi = true;
  themTin(false, cau);
  var dangSoan = themTin(true, 'Trợ lý đang soạn câu trả lời...');
  dangSoan.classList.add('dang-soan');

  setTimeout(function () {
    dangSoan.remove();
    var maMau = chonMau(cau);
    if (maMau) {
      themTin(true, taoTheGoiY(maMau));
    } else {
      themTin(true, 'Mình chưa hiểu rõ nhu cầu của bạn. Bạn thử ghi thêm ngân sách (ví dụ "50 triệu") và mục đích (chơi game, đồ hoạ, văn phòng) hoặc kích thước máy (ITX, tháp) nhé.');
    }
    dangTraLoi = false;
  }, 1000);
}


/* ---------- 4. Ô nhập, câu hỏi gợi ý, form nhu cầu ---------- */

var oTin = document.getElementById('o-tin');

document.getElementById('form-chat').addEventListener('submit', function (suKien) {
  suKien.preventDefault();
  var cau = oTin.value.trim();
  if (!cau) {
    rungLen(oTin);
    oTin.focus();
    return;
  }
  oTin.value = '';
  hoiTroLy(cau);
});

document.getElementById('goi-y-nhanh').addEventListener('click', function (suKien) {
  if (suKien.target.classList.contains('the-chu')) hoiTroLy(suKien.target.textContent);
});

// Form bên trái: ghép các lựa chọn thành một câu hỏi rồi gửi
document.getElementById('form-nhu-cau').addEventListener('submit', function (suKien) {
  suKien.preventDefault();
  var form = suKien.target;
  var nganSach = form.querySelector('#ngan-sach');
  var mucDich = form.querySelector('input[name="muc-dich"]:checked').parentNode.textContent.trim();
  var kichThuoc = form.querySelector('input[name="kich-thuoc"]:checked').value;
  var cacUuTien = form.querySelectorAll('input[name="uu-tien"]:checked');

  var cau = 'Mình cần máy ' + mucDich.toLowerCase();
  if (kichThuoc === 'itx') cau += ', nhỏ gọn ITX';
  if (kichThuoc === 'thap') cau += ', thùng tháp';
  cau += ', ngân sách ' + nganSach.options[nganSach.selectedIndex].text.toLowerCase();
  for (var i = 0; i < cacUuTien.length; i++) {
    cau += (i === 0 ? ', ưu tiên ' : ', ') + cacUuTien[i].parentNode.textContent.trim().toLowerCase();
  }
  cau += '.';
  // Con số ngân sách đưa vào câu để chonMau() đọc được ("40 – 60 triệu" -> 60 triệu)
  hoiTroLy(cau.replace(nganSach.options[nganSach.selectedIndex].text.toLowerCase(),
    nganSach.options[nganSach.selectedIndex].text.toLowerCase() + ' (khoảng ' + nganSach.value + ' triệu)'));
});

// Trò chuyện mới: chỉ giữ lời chào đầu tiên
document.getElementById('lam-moi-chat').addEventListener('click', function () {
  var cacTin = dsTin.querySelectorAll('.tin');
  for (var i = 1; i < cacTin.length; i++) cacTin[i].remove();
  oTin.focus();
});


/* ---------- 5. Nút trong thẻ gợi ý ---------- */

dsTin.addEventListener('click', function (suKien) {
  var nutGio = suKien.target.closest('[data-them-bo]');
  var nutCauHinh = suKien.target.closest('[data-mo-cau-hinh]');
  if (!nutGio && !nutCauHinh) return;
  var mau = MAU_TRA_LOI[(nutGio || nutCauHinh).getAttribute(nutGio ? 'data-them-bo' : 'data-mo-cau-hinh')];

  if (nutGio) {
    var soMon = 0;
    for (var i = 0; i < mau.dong.length; i++) {
      if (mau.dong[i].id) {
        themVaoGio(mau.dong[i].id, 1);
        soMon++;
      }
    }
    hienThongBao('Đã thêm ' + soMon + ' món vào giỏ.', 'Xem giỏ', 'mua-hang/gio-hang.html');
  } else {
    // Ghi các món có bán vào cấu hình đang lưu rồi mở trang Xây dựng cấu hình
    var cauHinh = {};
    for (var j = 0; j < mau.dong.length; j++) {
      if (mau.dong[j].id && mau.dong[j].o) cauHinh[mau.dong[j].o] = mau.dong[j].id;
    }
    luuDuLieu(KHOA_CAU_HINH, cauHinh);
    window.location.href = '../cong-cu/xay-dung-cau-hinh.html';
  }
});

// Khi mở trang: giữ khung chat ở đầu để người xem đọc lời chào trước
