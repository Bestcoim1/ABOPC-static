/*
  =====================================================================
  TRANG CHI TIẾT SẢN PHẨM: nút + / − số lượng và báo số còn trong kho
  Phần JavaScript này được viết với sự hỗ trợ của AI (Claude), vì môn học không dạy JS.
  =====================================================================
  Nút "Thêm vào giỏ hàng" có thuộc tính data-lay-so-luong, nên file chung.js
  sẽ đọc số trong ô #so-luong khi thêm vào giỏ.
  Số lượng không được vượt quá số còn trong kho (hàm soToiDa trong chung.js).
  Khi bấm + tới giới hạn thì hiện dòng chữ cam "Chỉ còn ... sản phẩm".
*/

var oSoLuong = document.getElementById('so-luong');

if (oSoLuong) {
  var nutMua = document.querySelector('.hop-mua [data-them-gio]');
  var idSanPham = nutMua.getAttribute('data-them-gio');
  var toiDa = Math.max(1, soToiDa(idSanPham));
  oSoLuong.max = toiDa;

  // Dòng báo số lượng còn lại, đặt ngay dưới ô số lượng
  var baoTon = document.createElement('p');
  baoTon.className = 'bao-ton';
  baoTon.setAttribute('role', 'status');
  document.querySelector('.hop-mua .dong-so-luong').after(baoTon);

  // Sắp hết hàng (còn 1–4 cái) thì báo luôn khi mở trang
  var soTon = laySoTon(idSanPham);
  if (soTon > 0 && soTon < 5) {
    baoTon.textContent = 'Chỉ còn ' + soTon + ' sản phẩm trong kho.';
  }

  function doiSoLuong(buoc) {
    var so = parseInt(oSoLuong.value, 10) || 1;
    so = so + buoc;
    if (so < 1) so = 1;
    if (so > toiDa) {
      so = toiDa;
      baoTon.textContent = toiDa < 10
        ? 'Chỉ còn ' + toiDa + ' sản phẩm trong kho, bạn không thể chọn thêm.'
        : 'Mỗi đơn mua tối đa 10 sản phẩm này.';
    }
    oSoLuong.value = so;
  }

  document.querySelector('.hop-mua .nut-tru').addEventListener('click', function () {
    doiSoLuong(-1);
  });
  document.querySelector('.hop-mua .nut-cong').addEventListener('click', function () {
    doiSoLuong(1);
  });
  // Gõ thẳng số vào ô: kiểm tra lại khi rời ô
  oSoLuong.addEventListener('change', function () {
    doiSoLuong(0);
  });
}
