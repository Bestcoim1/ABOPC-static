/*
  =====================================================================
  TRANG CHỦ: BANNER TRƯỢT (carousel)
  Phần JavaScript này được viết với sự hỗ trợ của AI (Claude), vì môn học không dạy JS.
  =====================================================================
  Ý tưởng: tất cả slide đều có trong HTML nhưng CSS chỉ hiện slide có class "hien".
  JavaScript chỉ việc chuyển class "hien" sang slide khác:
    - khi bấm mũi tên trái / phải
    - khi bấm một nút ở thanh chọn bên dưới
    - tự động sau mỗi 6 giây (dừng lại khi chuột đang nằm trên banner)
  Nếu tắt JavaScript, trang vẫn hiện slide đầu tiên.
*/

var banner = document.getElementById('banner-truot');

if (banner) {
  var cacSlide = banner.querySelectorAll('.slide');
  var cacNutChon = banner.querySelectorAll('.nut-chon');
  var slideHienTai = 0;
  var henGio = null;

  function hienSlide(so) {
    // Quay vòng: sau slide cuối là slide đầu, trước slide đầu là slide cuối
    if (so < 0) so = cacSlide.length - 1;
    if (so >= cacSlide.length) so = 0;

    cacSlide[slideHienTai].classList.remove('hien');
    cacNutChon[slideHienTai].classList.remove('dang-chon');
    cacSlide[so].classList.add('hien');
    cacNutChon[so].classList.add('dang-chon');
    slideHienTai = so;
  }

  function batDauTuChay() {
    clearInterval(henGio);
    henGio = setInterval(function () {
      hienSlide(slideHienTai + 1);
    }, 6000);
  }

  banner.querySelector('.mui-ten-trai').addEventListener('click', function () {
    hienSlide(slideHienTai - 1);
    batDauTuChay();
  });
  banner.querySelector('.mui-ten-phai').addEventListener('click', function () {
    hienSlide(slideHienTai + 1);
    batDauTuChay();
  });

  for (var i = 0; i < cacNutChon.length; i++) {
    // Lưu số thứ tự của nút vào thuộc tính để đọc lại khi bấm
    cacNutChon[i].setAttribute('data-so', i);
    cacNutChon[i].addEventListener('click', function () {
      hienSlide(parseInt(this.getAttribute('data-so'), 10));
      batDauTuChay();
    });
  }

  banner.addEventListener('mouseenter', function () {
    clearInterval(henGio);
  });
  banner.addEventListener('mouseleave', batDauTuChay);

  batDauTuChay();
}
