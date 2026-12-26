/*
  =====================================================================
  TRANG SO SÁNH SẢN PHẨM
  Phần JavaScript này được viết với sự hỗ trợ của AI (Claude), vì môn học không dạy JS.
  =====================================================================
  Lấy tối đa 3 sản phẩm đã chọn, vẽ thành bảng <table>:
  mỗi CỘT là một sản phẩm, mỗi HÀNG là một thông tin (ảnh, giá, danh mục...).
  Hộp nhắc phía trên bảng:
    - chỉ có 1 sản phẩm   -> nhắc thêm 1 món CÙNG LOẠI (nút mở đúng danh mục)
    - đã đủ 3 sản phẩm    -> nhắc bỏ bớt nếu muốn thêm món khác
    - có món khác loại    -> báo đỏ, nút "Chỉ giữ ..." bỏ các món khác loại
      (chung.js đã chặn thêm khác loại, nhưng dữ liệu cũ vẫn có thể bị lẫn)
*/

var bang = document.getElementById('bang-so-sanh');

function veBangSoSanh() {
  var ds = docDuLieu(KHOA_SO_SANH, []);
  var cacSanPham = [];
  for (var i = 0; i < ds.length; i++) {
    var sp = timSanPham(ds[i]);
    if (sp) cacSanPham.push(sp);
  }

  document.getElementById('so-sanh-trong').hidden = cacSanPham.length > 0;
  document.getElementById('co-so-sanh').hidden = cacSanPham.length === 0;
  veCanhBao(cacSanPham);

  // Mỗi hàng: [tiêu đề hàng, hàm trả về nội dung ô cho 1 sản phẩm]
  var cacHang = [
    ['Sản phẩm', function (sp) {
      return '<img src="' + GOC + sp.anh + '" alt=""><a href="' + GOC + sp.duongDan + '"><strong>' + sp.ten + '</strong></a>';
    }],
    ['Giá', function (sp) { return '<span class="gia-so-sanh">' + dinhDangTien(sp.gia) + '</span>'; }],
    ['Danh mục', function (sp) { return sp.loai; }],
    ['Thương hiệu', function (sp) { return sp.hang; }],
    ['Tình trạng', function (sp) { return sp.conHang ? 'Còn hàng' : 'Tạm hết hàng'; }],
    ['Thông số 1', function (sp) { return sp.thongSo[0] ? sp.thongSo[0][0] + ': ' + sp.thongSo[0][1] : '—'; }],
    ['Thông số 2', function (sp) { return sp.thongSo[1] ? sp.thongSo[1][0] + ': ' + sp.thongSo[1][1] : '—'; }],
    ['', function (sp) {
      return '<button class="nut nut-do" type="button" data-them-gio="' + sp.id + '"' + (sp.conHang ? '' : ' disabled') + '>Thêm vào giỏ</button> ' +
             '<button class="nut nut-vien" type="button" data-bo="' + sp.id + '">Bỏ</button>';
    }]
  ];

  var html = '';
  for (var h = 0; h < cacHang.length; h++) {
    html += '<tr><th>' + cacHang[h][0] + '</th>';
    for (var c = 0; c < cacSanPham.length; c++) {
      html += '<td>' + cacHang[h][1](cacSanPham[c]) + '</td>';
    }
    html += '</tr>';
  }
  bang.innerHTML = html;
}

function veCanhBao(cacSanPham) {
  var hop = document.getElementById('canh-bao-so-sanh');
  var chu = document.getElementById('chu-canh-bao-so-sanh');
  var nut = document.getElementById('nut-canh-bao-so-sanh');
  hop.hidden = true;
  nut.hidden = false;
  nut.removeAttribute('data-chi-giu');
  if (cacSanPham.length === 0) return;

  var loaiDau = cacSanPham[0].loai;
  var khacLoai = false;
  for (var i = 1; i < cacSanPham.length; i++) {
    if (cacSanPham[i].loai !== loaiDau) khacLoai = true;
  }

  if (khacLoai) {
    hop.className = 'canh-bao canh-bao-do';
    chu.innerHTML = '<strong>Các sản phẩm không cùng loại</strong>';
    chu.appendChild(document.createTextNode('So sánh ' + loaiDau + ' với loại khác sẽ không có ý nghĩa vì thông số khác nhau.'));
    nut.textContent = 'Chỉ giữ ' + loaiDau;
    nut.setAttribute('data-chi-giu', loaiDau);
    nut.href = '#';
  } else if (cacSanPham.length === 1) {
    hop.className = 'canh-bao canh-bao-vang';
    chu.textContent = 'Mới có 1 sản phẩm. Thêm ít nhất 1 ' + loaiDau + ' nữa để so sánh.';
    nut.textContent = 'Chọn thêm ' + loaiDau;
    nut.href = GOC + 'san-pham/danh-sach-san-pham.html?danh-muc=' + encodeURIComponent(loaiDau);
  } else if (cacSanPham.length >= 3) {
    hop.className = 'canh-bao canh-bao-vang';
    chu.textContent = 'Bảng đã đủ 3 sản phẩm. Muốn so sánh món khác, hãy bấm "Bỏ" ở một cột trước.';
    nut.hidden = true;
  } else {
    return;   // 2 sản phẩm cùng loại: không cần nhắc gì
  }
  hop.hidden = false;
}

// Nút "Chỉ giữ CPU": bỏ các sản phẩm khác loại với món đầu tiên
document.getElementById('nut-canh-bao-so-sanh').addEventListener('click', function (suKien) {
  var loaiGiu = this.getAttribute('data-chi-giu');
  if (!loaiGiu) return;            // đang là liên kết bình thường thì để trình duyệt mở
  suKien.preventDefault();
  var ds = docDuLieu(KHOA_SO_SANH, []).filter(function (id) {
    var sp = timSanPham(id);
    return sp && sp.loai === loaiGiu;
  });
  luuDuLieu(KHOA_SO_SANH, ds);
  veBangSoSanh();
});

// Nút "Bỏ": xoá sản phẩm khỏi bảng so sánh
bang.addEventListener('click', function (suKien) {
  var nut = suKien.target.closest('[data-bo]');
  if (!nut) return;
  var ds = docDuLieu(KHOA_SO_SANH, []);
  var viTri = ds.indexOf(nut.getAttribute('data-bo'));
  if (viTri !== -1) ds.splice(viTri, 1);
  luuDuLieu(KHOA_SO_SANH, ds);
  veBangSoSanh();
});

// Demo: mua-hang/so-sanh.html?demo=khac-loai đặt sẵn 1 CPU + 1 GPU để xem báo lỗi khác loại
if (layThamSo('demo') === 'khac-loai') {
  luuDuLieu(KHOA_SO_SANH, ['1', '2']);
  history.replaceState(null, '', window.location.pathname);
}

veBangSoSanh();
