const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get("id");

const products = [
  {
    id: 1,
    images: [
      "image/adidas.jpg",
      "image/adidas-ultrabounce2.jpg",
      "image/adidas-ultrabounce3.jpg",
      "image/adidas-ultrabounce4.jpg",
      "image/adidas-ultrabounce5.jpg",
    ],
    name: "Giày Adidas Ultrabounce",
    price: "2.000.000₫",
    colors: ["Hồng", "Xanh lá", "Đen", "Đỏ", "Xanh đậm"],
    sizes: ["37", "38", "39", "40", "41"],
    infor1: "Mã: N/A",
    infor2: "Loại: Sneaker, Thể thao",
    infor3: "Brand: Adidas",
    infor4:
      "Chi tiết sản phẩm: Làm từ một loạt chất liệu tái chế, thân giày có chứa tối thiểu 50% thành phần tái chế. Sản phẩm này đại diện cho một trong số rất nhiều các giải pháp của chúng tôi hướng tới chấm dứt rác thải nhựa.",
  },
  {
    id: 2,
    images: [
      "image/nike_af1.jpg",
      "image/nike_af1(2).jpg",
      "image/nike_af1(3).jpg",
      "image/nike_af1(4).jpg",
      "image/nike_af1(5).jpg",
    ],
    name: "Giày Nike Air Force 1 LV Denim nguyên bản",
    price: "1.500.000₫",
    colors: ["Trắng"],
    sizes: ["38", "39", "40", "41", "42", "43", "44"],
    infor1: "Mã: N/A",
    infor2: "Loại: Sneaker, Thể thao",
    infor3: "Brand: Nike",
    infor4: "Đế khâu 2 lớp chuẩn hàng Trung",
  },
  {
    id: 3,
    images: [
      "image/giay_sneaker.jpeg",
      "image/giay_sneaker_2.jpg",
      "image/giay_sneaker_3.jpg",
      "image/giay_sneaker_4.jpg",
      "image/giay_sneaker_5.jpg",
    ],
    name: "Giày Sneaker nam BN0114",
    price: "239.000₫",
    colors: ["Xanh da trời", "Xám"],
    sizes: ["38", "39", "40", "41", "42"],
    infor1: "Mã: N/A",
    infor2: "Loại: Sneaker, Thể thao",
    infor3: "Brand: Jintoho",
    infor4:
      "Chất liệu: Cao su; Chất liệu đế: EVA; Chức năng: Thoáng khí, phù hợp với mọi loại thời tiết",
  },
  {
    id: 4,
    images: [
      "image/bitis.jpg",
      "image/bitishunter2.jpg",
      "image/bitishunter3.jpg",
      "image/bitishunter4.jpg",
      "image/bitishunter5.jpg",
    ],
    name: "Giày Thể Thao Nam Biti's Hunter Street x Vietmax: Faith Edition",
    price: "1.500.000₫",
    colors: ["Cam"],
    sizes: ["38", "39", "40", "41", "42", "43", "44", "45"],
    infor1: "Mã: N/A",
    infor2: "Loại: Sneaker, Thể thao",
    infor3: "Brand: Biti's",
    infor4:
      "Chi tiết sản phẩm: Đế chất liệu PVC được sử dụng công nghệ phun liệu đế dính vào quai",
  },
  {
    id: 5,
    images: [
      "image/converse.jpg",
      "image/converse(2).jpg",
      "image/converse(3).jpg",
      "image/converse(4).jpg",
      "image/converse(5).jpg",
    ],
    name: "Giày sneakers Converse Chuck Taylor All Star 1970s",
    price: "2.000.000₫",
    colors: ["Đen", "Xanh lá", "Đỏ"],
    sizes: ["38", "39", "40", "41", "42", "43", "44", "45"],
    infor1: "Mã: N/A",
    infor2: "Loại: Sneaker, Thể thao",
    infor3: "Brand: Converse",
    infor4:
      "Chi tiết sản phẩm: Thân giày: Vải; Đế giày: cao su; Phù hợp với nhiều phong cách khác nhau",
  },
  {
    id: 6,
    images: [
      "image/nike_af4.jpg",
      "image/nike_af4(1).jpg",
      "image/nike_af4(2).jpg",
      "image/nike_af4(3).jpg",
      "image/nike_af4(4).jpg",
    ],
    name: "Giày Nike Air Force 4 Fire Red Like Auth",
    price: "2.000.000₫",
    colors: ["Trắng"],
    sizes: ["38", "39", "40", "41", "42", "43", "44", "45"],
    infor1: "Mã: N/A",
    infor2: "Loại: Sneaker, Thể thao",
    infor3: "Brand: Nike",
    infor4:
      "Chi tiết sản phẩm: Chất liệu dày dặn, ôm gọn bảo vệ chân và tạo cảm giác thoải mái khi mang thường xuyên và các hoạt động mạnh. Đế cao su chắc chắn, trống trơn trượt; thân giày chất liệu cao cấp, bền đẹp; đường may chắc chắn, hoàn thiện tỉ mỉ không có keo thừa và chỉ thừa.",
  },
  {
    id: 7,
    images: [
      "image/nike_jordan1.jpg",
      "image/nike_jordan1(1).jpg",
      "image/nike_jordan1(2).jpg",
      "image/nike_jordan1(3).jpg",
      "image/nike_jordan1(4).jpg",
    ],
    name: "Giày Nike Air Jordan 1 Low Black Toe Đỏ Đen",
    price: "1.100.000₫",
    colors: ["Đỏ"],
    sizes: ["38", "39", "40", "41", "42", "43", "44", "45"],
    infor1: "Mã: N/A",
    infor2: "Loại: Sneaker, Thể thao",
    infor3: "Brand: Nike",
    infor4:
      "Chi tiết sản phẩm: Chất liệu Upper: Da PU; Chất liệu đế: Cao su; Kiểu dáng: Cổ thấp; Tình trạng: Mới 100% Fullbox",
  },
  {
    id: 8,
    images: [
      "image/NewBalance.jpg",
      "image/NewBalance(1).jpg",
      "image/NewBalance(2).jpg",
      "image/NewBalance(3).jpg",
      "image/NewBalance(4).jpg",
    ],
    name: "Giày New Balance 530 Retro Running Navy",
    price: "2.690.000₫",
    colors: ["Trắng"],
    sizes: ["38", "39", "40", "41", "42", "43", "44", "45"],
    infor1: "Mã: N/A",
    infor2: "Loại: Sneaker, Thể thao",
    infor3: "Brand: New Balance",
    infor4:
      "Chi tiết sản phẩm: New Balance 530 Retro Running Navy là một đôi giày thể thao mang phong cách retro, được thiết kế với cảm hứng từ những năm 90. Đôi giày này sở hữu phối màu trung tính, giúp dễ dàng kết hợp với nhiều phong cách thời trang khác nhau. Chất liệu lưới thoáng khí kết hợp với lớp da tổng hợp tạo nên sự bền bỉ và thoải mái khi sử dụng.",
  },
  {
    id: 9,
    images: [
      "image/bitis2.png",
      "image/bitis2(1).png",
      "image/bitis2(2).png",
      "image/bitis2(3).png",
      "image/bitis2.png",
    ],
    name: "Giày thể thao Just Do It nam nữ loại đẹp",
    price: "980.000₫",
    colors: ["Cam", "Trắng"],
    sizes: ["38", "39", "40", "41", "42", "43", "44", "45"],
    infor1: "Mã: N/A",
    infor2: "Loại: Sneaker, Thể thao",
    infor3: "Brand: Nike",
    infor4:
      "Chi tiết sản phẩm: Chất liệu: giả da mềm, dế làm sạch; Chất liệu đế: Đế bằng cao su tổng hợp, xẻ rãnh chống trơn trượt.",
  },
  {
    id: 10,
    images: [
      "image/nike_af1_2.jpg",
      "image/nike_af1_2(1).jpg",
      "image/nike_af1_2(2).jpg",
      "image/nike_af1_2(3).jpg",
      "image/nike_af1_2(4).jpg",
    ],
    name: "Giày Nike Air Force 1 Hoa cúc",
    price: "1.150.000₫",
    colors: ["Trắng"],
    sizes: ["38", "39", "40", "41", "42", "43", "44", "45"],
    infor1: "Mã: N/A",
    infor2: "Loại: Sneaker, Thể thao",
    infor3: "Brand: Nike",
    infor4:
      "Chi tiết sản phẩm: Chất lượng bền bỉ, dễ dàng phối đồ, phù hợp với mọi người đi chơi, đi học, đi làm ,...",
  },
  {
    id: 11,
    images: [
      "image/adidas2.jpg",
      "image/adidas2(1).jpg",
      "image/adidas2(2).jpg",
      "image/adidas2(3).jpg",
      "image/adidas2(4).jpg",
    ],
    name: "Giày thể thao Adidas Originals Superstar Pride White Brown",
    price: "1.500.000₫",
    colors: ["Trắng"],
    sizes: ["38", "39", "40", "41", "42", "43", "44", "45"],
    infor1: "Mã: N/A",
    infor2: "Loại: Sneaker, Thể thao",
    infor3: "Brand: Adidas",
    infor4:
      "Chi tiết sản phẩm: Adidas Originals Superstar Pride White Brown – thiết kế biểu tượng với phối màu trắng/nâu tinh tế, tôn vinh sự đa dạng và phong cách cổ điển",
  },
  {
    id: 12,
    images: [
      "image/newbalance2.jpg",
      "image/newbalance2(1).jpg",
      "image/newbalance2(2).jpg",
      "image/newbalance2(3).jpg",
      "image/newbalance2(4).jpg",
    ],
    name: "Giày New Balance Nasa",
    price: "1.000.000₫",
    colors: ["Xanh lá", "Xanh than", "Xanh dương"],
    sizes: ["38", "39", "40", "41", "42", "43", "44", "45"],
    infor1: "Mã: N/A",
    infor2: "Loại: Sneaker, Thể thao",
    infor3: "Brand: New Balance",
    infor4:
      "Chi tiết sản phẩm: New Balance NASA – thiết kế độc đáo lấy cảm hứng từ không gian, kết hợp công nghệ hiện đại và phong cách thể thao đậm chất tương lai.",
  },
  {
    id: 13,
    images: [
      "image/converse2.jpg",
      "image/converse2(1).jpg",
      "image/converse2(2).jpg",
      "image/converse2(3).jpg",
      "image/converse2(4).jpg",
    ],
    name: "Giày Converse Chuck Taylor All Star",
    price: "1.000.000₫",
    colors: ["Trắng", "Đen", "Hồng", "Trắng (hoa)", "Tím"],
    sizes: ["38", "39", "40", "41", "42", "43", "44", "45"],
    infor1: "Mã: N/A",
    infor2: "Loại: Sneaker, Thể thao",
    infor3: "Brand: Converse",
    infor4:
      "Chi tiết sản phẩm: Thiết kế cao cổ mang lại sự hỗ trợ cho mắt cá chân và ổn định. Chất liệu chất lượng cao cấp cho độ bền vượt trội. Lớp đệm mềm mại mang lại sự thoải mái tối đa.",
  },
  {
    id: 14,
    images: [
      "image/adidas3.jpg",
      "image/adidas3(1).jpg",
      "image/adidas3(2).jpg",
      "image/adidas3(3).jpg",
      "image/adidas3(4).jpg",
    ],
    name: "Adidas Valstripes 2 ADV “Black/White Stripes”",
    price: "890.000₫",
    colors: ["Đen"],
    sizes: ["38", "39", "40", "41", "42", "43", "44", "45"],
    infor1: "Mã: N/A",
    infor2: "Loại: Sneaker, Thể thao",
    infor3: "Brand: Adidas",
    infor4:
      "Chi tiết sản phẩm: Chất liệu da cao cấp, thân giày bằng da, đế giày bằng cao su, chống mài mòn, chống trơn trượt",
  },
  {
    id: 15,
    images: [
      "image/nike_jordan1_2.jpg",
      "image/nike_jordan1_2(1).jpg",
      "image/nike_jordan1_2(2).jpg",
      "image/nike_jordan1_2(3).jpg",
      "image/nike_jordan1_2(4).jpg",
    ],
    name: "Giày Air Jordan 1 Low Taxi Yellow",
    price: "600.000₫",
    colors: ["Vàng"],
    sizes: ["38", "39", "40", "41", "42", "43", "44", "45"],
    infor1: "Mã: N/A",
    infor2: "Loại: Sneaker, Thể thao",
    infor3: "Brand: Nike",
    infor4:
      "Chi tiết sản phẩm: Chất liệu da: Da mềm bo viền; Chất liệu đế: Air; Phong cách: Retro/Sport/Street Style",
  },
  {
    id: 16,
    images: [
      "image/LV.jpg",
      "image/LV(1).jpg",
      "image/LV(2).jpg",
      "image/LV(3).jpg",
      "image/LV(4).jpg",
    ],
    name: "Louis Vuitton LV 54 Trainer",
    price: "2.000.000₫",
    colors: ["Đen"],
    sizes: ["38", "39", "40", "41", "42"],
    infor1: "Mã: N/A",
    infor2: "Loại: Sneaker, Thể thao",
    infor3: "Brand: Louis Vuitton",
    infor4:
      "Chi tiết sản phẩm: Chất liệu da: Da mềm bo viền; Chất liệu đế: Air; Phong cách: Retro/Sport/Street Style",
  },
  {
    id: 17,
    images: [
      "image/Gucci.jpg",
      "image/Gucci(1).jpg",
      "image/Gucci(2).jpg",
      "image/Gucci(3).jpg",
      "image/Gucci(4).jpg",
    ],
    name: "Giày thể thao Gucci môi bẩn",
    price: "3.250.000₫",
    colors: ["Trắng"],
    sizes: ["38", "39", "40", "41", "42", "43"],
    infor1: "Mã: N/A",
    infor2: "Loại: Sneaker, Thể thao",
    infor3: "Brand: Gucci",
    infor4:
      "Chi tiết sản phẩm: Giày thể thao Gucci môi bẩn - thiết kế táo bạo với họa tiết môi độc đáo, mang phong cách thời trang đường phố đầy cá tính.",
  },
  {
    id: 18,
    images: [
      "image/gucci-ducky.jpg",
      "image/gucci-ducky(1).jpg",
      "image/gucci-ducky(2).jpg",
      "image/gucci-ducky(3).jpg",
      "image/gucci-ducky(4).jpg",
    ],
    name: "Giày Thể Thao Nam Gucci x Disney Donald Duck Ace",
    price: "9.150.000₫",
    colors: ["Trắng"],
    sizes: ["38", "39", "40", "41", "42", "43", "44", "45"],
    infor1: "Mã: N/A",
    infor2: "Loại: Sneaker, Thể thao",
    infor3: "Brand: Gucci",
    infor4:
      "Chi tiết sản phẩm: Giày Thể Thao Nam Gucci x Disney Donald Duck Ace Màu Trắng là đôi giày thời trang đến từ thương hiệu Gucci nổi tiếng. Với thiết kế tạo hình Disney độc đáo, kiểu dáng hiện đại trẻ trung, đôi giày mang đến sự trải nghiệm tuyệt vời cho khách hàng khi đi lên chân.",
  },
  {
    id: 19,
    images: [
      "image/puma.jpg",
      "image/puma(1).jpg",
      "image/puma(2).jpg",
      "image/puma(3).jpg",
      "image/puma(4).jpg",
    ],
    name: "SLIPSTREAM BBALL MEN'S SNEAKERS SHOES - WHITE",
    price: "3.100.000₫",
    colors: ["Trắng"],
    sizes: ["38", "39", "40", "41", "42"],
    infor1: "Mã: N/A",
    infor2: "Loại: Sneaker, Thể thao",
    infor3: "Brand: Puma",
    infor4:
      "Chi tiết sản phẩm: Đôi giày sneakers này là sự trở lại đáng kinh ngạc của mẫu giày bóng rổ nổi tiếng từ năm 1987. Đôi giày mang đến vẻ ngoài sang trọng với phần trên làm từ da cùng điểm nhấn màu sắc tinh tế. Tự tin tỏa sáng từ sân cỏ cho đến trên phố cùng đôi giày sneakers này!",
  },
  {
    id: 20,
    images: [
      "image/MLB.jpg",
      "image/MLB(1).jpg",
      "image/MLB(2).jpg",
      "image/MLB(3).jpg",
      "image/MLB(4).jpg",
    ],
    name: "Giày MLB Chunky Liner Mid",
    price: "4.390.000₫",
    colors: ["Hồng", "Xanh dương", "Đen", "Vàng", "Xám"],
    sizes: ["38", "39", "40", "41", "42", "43", "44", "45"],
    infor1: "Mã: N/A",
    infor2: "Loại: Sneaker, Thể thao",
    infor3: "Brand: MLB",
    infor4:
      "Chi tiết sản phẩm: Khoác lên mình thiết kế cổ thấp năng động kết hợp với đế chunky hiện đại trên nền chất liệu da tổng hợp cao cấp mang đến sự êm ái, thoải mái cho từng bước chân, đôi giày sneakers Chunky Liner Mid hứa hẹn sẽ mang đến cho bạn sự trẻ trung và thời thượng, góp phần khẳng định đẳng cấp thời trang đường phố của bạn. ",
  },
  {
    id: 21,
    images: [
      "image/Giay-Nike-Air-Force-1-What-The-LA.jpg",
      "image/Giay-Nike-Air-Force-1-What-The-LA(1).jpg",
      "image/Giay-Nike-Air-Force-1-What-The-LA(2).jpg",
      "image/Giay-Nike-Air-Force-1-What-The-LA(3).jpg",
      "image/Giay-Nike-Air-Force-1-What-The-LA(4).jpg",
    ],
    name: "Giày Nike Air Force 1 What The LA",
    price: "1.000.000₫",
    colors: ["Combo: Vàng, Trắng, Xanh", "Combo:Đỏ, Xanh, Hồng"],
    sizes: ["40", "41", "42", "43", "44"],
    infor1: "Mã: N/A",
    infor2: "Loại: Sneaker, Thể thao",
    infor3: "Brand: Nike",
    infor4:
      "Chi tiết sản phẩm: Giày Nike Air Force 1 What The LA - sự độc đáo không chỉ nằm ở việc kết hợp màu sắc độc đáo mà còn ở chi tiết thiết kế. Các yếu tố thể hiện rõ tâm huyết được đan xen với sự sáng tạo của những người thợ làm giày tại Los Angeles. Từ phần upper đến sole, mỗi đường nét đều đậm chất cá nhân, làm nổi bật đôi giày này giữa hàng ngàn lựa chọn trên thị trường.",
  },
  {
    id: 22,
    images: [
      "image/boston.jpg",
      "image/boston(1).jpg",
      "image/boston(2).jpg",
      "image/boston(3).jpg",
      "image/boston(4).jpg",
    ],
    name: "Giày MLB Boston Big Ball Chunky",
    price: "1.800.000₫",
    colors: ["Trắng"],
    sizes: ["38", "39", "40", "41", "42", "43", "44", "45"],
    infor1: "Mã: N/A",
    infor2: "Loại: Sneaker, Thể thao",
    infor3: "Brand: MLB",
    infor4:
      "Chi tiết sản phẩm: Đây là một trong những đôi giày làm nên tên tuổi của MLB ngay từ khi mới ra mắt, cách thiết kế độc đáo với phối màu trắng làm nền, cùng chữ “Boston” được in màu đỏ đơn giản nhưng nổi bật, khiến nó trở thành sản phẩm được nhiều khách hàng ưa chuộng. Đồng thời MLB cũng sử dụng ngôn ngữ thiết kế quen thuộc của dòng BigBall Chunky là bộ đế ăn gian chiều cao lên tới 6cm, khiến nó có được nhiều sự chú ý trong phụ kiện thời trang, bởi chiều cao là một yếu tố rất quan trọng. Với đôi giày MLB BigBall Chunky Boston Red sox Ivory, bộ outfit tổng thể của người dùng sẽ được hoàn thiện đáng kể.",
  },
  {
    id: 23,
    images: [
      "image/bitis3.jpg",
      "image/bitis3(1).jpg",
      "image/bitis3(2).jpg",
      "image/bitis3(3).jpg",
      "image/bitis3(4).jpg",
    ],
    name: "Giày Thể Thao Bitis Hunter X",
    price: "1.200.000₫",
    colors: ["Trắng"],
    sizes: ["38", "39", "40", "41", "42", "43", "44", "45"],
    infor1: "Mã: N/A",
    infor2: "Loại: Sneaker, Thể thao",
    infor3: "Brand: Bitis",
    infor4:
      "Chi tiết sản phẩm: Bitis Hunter X – giày thể thao nam năng động, thiết kế hiện đại, đệm êm nhẹ và bền bỉ, phù hợp cho mọi hoạt động hàng ngày.",
  },
  {
    id: 24,
    images: [
      "image/LV2.jpg",
      "image/LV2(1).jpg",
      "image/LV2(2).jpg",
      "image/LV2(3).jpg",
      "image/LV2(4).jpg",
    ],
    name: "Giày thể thao LV Trainer Black MonoGram Textile",
    price: "1.850.000₫",
    colors: ["Đen", "Đỏ", "Xanh", "Xanh lá"],
    sizes: ["38", "39", "40", "41", "42", "43", "44", "45"],
    infor1: "Mã: N/A",
    infor2: "Loại: Sneaker, Thể thao",
    infor3: "Brand: Louis Vuitton",
    infor4:
      "Chi tiết sản phẩm: LV Trainer Black Monogram Textile – đôi giày thể thao cao cấp mang phong cách hiện đại và sang trọng. Thiết kế nổi bật với tông màu đen cá tính, kết hợp họa tiết Monogram đặc trưng của Louis Vuitton trên chất liệu vải cao cấp. Phần đế êm ái, bền bỉ mang đến sự thoải mái tối đa, phù hợp cho cả phong cách đường phố lẫn thời trang cao cấp.",
  },
  {
    id: 25,
    images: [
      "image/LV3.jpg",
      "image/LV3(1).jpg",
      "image/LV3(2).jpg",
      "image/LV3(3).jpg",
      "image/LV(4).jpg",
    ],
    name: "GIÀY L’VTRAINER WHITE BLUE CANVASS 2023",
    price: "1.200.000₫",
    colors: ["Xanh lá", "Xanh dương", "Vàng", "Đen"],
    sizes: ["38", "39", "40", "41", "42", "43", "44", "45"],
    infor1: "Mã: N/A",
    infor2: "Loại: Sneaker, Thể thao",
    infor3: "Brand: Louis Vuitton",
    infor4:
      "Chi tiết sản phẩm: Chất liệu thân giày : Da lớp đầu. Chất liệu đế: Cao su bằng, chống trượt , chống mòn Chất liệu bên trong. Lưới thoáng êm chân. Lót giày: Êm ái, chống bí hơi, thoát khí",
  },
  {
    id: 26,
    images: [
      "image/nike_jordan1_3.jpg",
      "image/nike_jordan1_3(1).jpg",
      "image/nike_jordan1_3(2).jpg",
      "image/nike_jordan1_3(3).jpg",
      "image/nike_jordan1_3(4).jpg",
    ],
    name: "Giày Thể thao Nike Air Jordan 1 Retro High OG",
    price: "5.690.000₫",
    colors: ["Đen", "Trắng", "Cam", "Đỏ", "Xanh dương"],
    sizes: ["38", "39", "40", "41", "42", "43", "44", "45"],
    infor1: "Mã: N/A",
    infor2: "Loại: Sneaker, Thể thao",
    infor3: "Brand: Nike",
    infor4:
      "Chi tiết sản phẩm: Nike Air Jordan 1 Retro High OG – biểu tượng bất diệt của dòng sneaker, kết hợp thiết kế cổ điển với chất liệu cao cấp. Đôi giày mang phong cách retro đặc trưng với cổ cao, logo Swoosh và Wings huyền thoại, cùng bộ đệm êm ái mang đến sự thoải mái và hỗ trợ tối ưu. Phù hợp cho cả sân bóng rổ lẫn thời trang đường phố, Air Jordan 1 Retro High OG luôn là lựa chọn hàng đầu của những tín đồ sneaker.",
  },
  {
    id: 27,
    images: [
      "image/nike.jpg",
      "image/nike(1).jpg",
      "image/nike(2).jpg",
      "image/nike(3).jpg",
      "image/nike(4).jpg",
    ],
    name: "Giày Sneaker_Nike_Air Force 1Tear Away",
    price: "1.850.000₫",
    colors: ["Trắng", "Nhiều màu"],
    sizes: ["38", "39", "40", "41", "42", "43", "44", "45"],
    infor1: "Mã: N/A",
    infor2: "Loại: Sneaker, Thể thao",
    infor3: "Brand: Nike",
    infor4:
      "Chi tiết sản phẩm: Nike Air Force 1 Tear Away – đôi sneaker độc đáo với thiết kế lớp phủ có thể xé rách, hé lộ các màu sắc ẩn bên dưới. Giữ nguyên kiểu dáng cổ điển của Air Force 1, phiên bản này mang đến sự sáng tạo và cá nhân hóa, giúp người mang tự do thể hiện phong cách riêng. Với chất liệu cao cấp, đế giày êm ái và độ bền vượt trội, đây là lựa chọn hoàn hảo cho những ai yêu thích sự mới mẻ và đột phá.",
  },
  {
    id: 28,
    images: [
      "image/NikexLV.jpg",
      "image/NikexLV(1).jpg",
      "image/NikexLV(2).jpg",
      "image/NikexLV(3).jpg",
      "image/NikexLV(4).jpg",
    ],
    name: "Giày thể thao Nike_Air Force 1 Louis Vuitton",
    price: "1.000.000₫",
    colors: ["Trắng"],
    sizes: ["38", "39", "40", "41", "42", "43", "44", "45"],
    infor1: "Mã: N/A",
    infor2: "Loại: Sneaker, Thể thao",
    infor3: "Brand: Nike, Louis Vuitton",
    infor4:
      "Chi tiết sản phẩm: Nike Air Force 1 Louis Vuitton – sự kết hợp độc đáo giữa hai thương hiệu nổi tiếng thế giới. Đôi giày mang phong cách hiện đại, sang trọng với chất liệu da cao cấp, logo LV và Swoosh huyền thoại. Đế giày êm ái, bền bỉ mang đến sự thoải mái tối đa, phù hợp cho cả phong cách đường phố lẫn thời trang cao cấp.",
  },
];
const product = products.find((p) => p.id == productId);
if (product) {
  document.getElementById("product-detail").innerHTML = `
       <div class="flex-container">
          <div class="muahang">
            <div class="slideshow-container">
              ${product.images
                .map(
                  (img) =>
                    `<div class="mySlides fade"><img src="${img}" class="product-img" /></div>`
                )
                .join("")}
              <a class="prev" onclick="plusSlides(-1)">&#10094;</a>
              <a class="next" onclick="plusSlides(1)">&#10095;</a>
            </div>
            <div class="image-item">
              ${product.images
                .map(
                  (img, index) =>
                    `<img src="${img}" alt="" onclick="currentSlide(${
                      index + 1
                    })" />`
                )
                .join("")}
            </div>
          </div>
          <div class="muahang">
            <h3 class="product-title">${product.name}</h3>
            <span class="product-money">${product.price}</span>
            <div class="product-options">
              <div class="option-group">
                <b>Màu sắc</b>
                <div class="button-group">
                  ${product.colors
                    .map(
                      (color) =>
                        `<button class="color-button">${color}</button>`
                    )
                    .join("")}
                </div>
              </div>
              <div class="option-group">
                <b>Size</b>
                <div class="button-group">
                  ${product.sizes
                    .map(
                      (size) => `<button class="size-button">${size}</button>`
                    )
                    .join("")}
                </div>
              </div>
            </div>
            <button id="dathang">Đặt hàng</button>
            <button id="giohang" class="add-cart"><i class="far fa-shopping-cart"></i> Giỏ hàng</button>
            <p>Mô tả sản phẩm</p>
            <div class="product-infomation">
              <p>${product.infor1}</p>
              <p>${product.infor2}</p>
              <p>${product.infor3}</p>
              <p>${product.infor4}</p>
            </div>;
          </div>
        </div>`;
} else {
  document.getElementById("product-detail").innerHTML =
    "<p>Sản phẩm không tồn tại.</p>";
}

var slideIndex = 1;
showSlides(slideIndex);
function plusSlides(n) {
  showSlides((slideIndex += n));
}
function currentSlide(n) {
  showSlides((slideIndex = n));
}
function showSlides(n) {
  var slides = document.getElementsByClassName("mySlides");
  if (n > slides.length) {
    slideIndex = 1;
  }
  if (n < 1) {
    slideIndex = slides.length;
  }
  for (var i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  slides[slideIndex - 1].style.display = "block";
}
if (!localStorage.getItem('products')) {
  localStorage.setItem('products', JSON.stringify(products));
}
