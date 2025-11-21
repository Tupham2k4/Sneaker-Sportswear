  // Lấy tất cả các nút màu và size
  const colorButtons = document.querySelectorAll('.color-button');
  const sizeButtons = document.querySelectorAll('.size-button');

  // Hàm để xử lý sự kiện click cho các nút màu
  colorButtons.forEach(button => {
      button.addEventListener('click', () => {
          // Xóa lớp active khỏi tất cả các nút màu
          colorButtons.forEach(btn => btn.classList.remove('active'));
          // Thêm lớp active vào nút được nhấp
          button.classList.add('active');
      });
  });

  // Hàm để xử lý sự kiện click cho các nút size
  sizeButtons.forEach(button => {
      button.addEventListener('click', () => {
          // Xóa lớp active khỏi tất cả các nút size
          sizeButtons.forEach(btn => btn.classList.remove('active'));
          // Thêm lớp active vào nút được nhấp
          button.classList.add('active');
      });
  });