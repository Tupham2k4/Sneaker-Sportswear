// OPEN & CLOSE CART
const cartIcon = document.querySelector("#header .shopping");
const cart = document.querySelector(".cart");
const closeCart = document.querySelector("#cart-close");

cartIcon.addEventListener("click", () => {
  cart.classList.add("active");
});

closeCart.addEventListener("click", () => {
  cart.classList.remove("active");
});

// Start when the document is ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", start);
} else {
  start();
}

// =============== START ====================
function start() {
  loadCartFromLocalStorage();
  addEvents();
}

function loadCartFromLocalStorage() {
  const savedCartItems = localStorage.getItem("cartItems");
  if (savedCartItems) {
    itemsAdded = JSON.parse(savedCartItems);
    itemsAdded.forEach((item) => {
      const qty = item.quantity || 1;
      let cartBoxElement = CartBoxComponent(
        item.title,
        item.price,
        item.imgSrc,
        item.color,
        item.size,
        qty
      );
      let newNode = document.createElement("div");
      newNode.innerHTML = cartBoxElement;
      const cartContent = cart.querySelector(".cart-content");
      cartContent.appendChild(newNode);
    });
    update();
  }
}

// ============= UPDATE & RERENDER ===========
function update() {
  addEvents();
  updateTotal();
  localStorage.setItem("cartItems", JSON.stringify(itemsAdded));
}

// =============== ADD EVENTS ===============
function addEvents() {
  // Remove items from cart
  let cartRemove_btns = document.querySelectorAll(".cart-remove");
  cartRemove_btns.forEach((btn) => {
    btn.addEventListener("click", handle_removeCartItem);
  });

  // Change item quantity
  let cartQuantity_inputs = document.querySelectorAll(".cart-quantity");
  cartQuantity_inputs.forEach((input) => {
    input.addEventListener("change", handle_changeItemQuantity);
  });

  // Add item to cart
  let addCart_btns = document.querySelectorAll(".add-cart");
  addCart_btns.forEach((btn) => {
    btn.addEventListener("click", handle_addCartItem);
  });

  // Select color and size
  let colorButtons = document.querySelectorAll(".color-button");
  colorButtons.forEach((btn) => {
    btn.addEventListener("click", handle_selectColor);
  });

  let sizeButtons = document.querySelectorAll(".size-button");
  sizeButtons.forEach((btn) => {
    btn.addEventListener("click", handle_selectSize);
  });

  // Buy Order
  const buy_btn = document.querySelector(".btn-buy");
  if (buy_btn) {
    buy_btn.addEventListener("click", handle_buyOrder);
  }
}

// ============= HANDLE EVENTS FUNCTIONS =============
let itemsAdded = [];
let selectedColor = null;
let selectedSize = null;

function handle_selectColor() {
  selectedColor = this.innerText;
  document.querySelectorAll(".color-button").forEach((btn) => {
    btn.classList.remove("active");
  });
  this.classList.add("active");
}

function handle_selectSize() {
  selectedSize = this.innerText;
  document.querySelectorAll(".size-button").forEach((btn) => {
    btn.classList.remove("active");
  });
  this.classList.add("active");
}

function handle_addCartItem() {
  let product = this.closest(".muahang");
  if (!product) {
    alert("Không tìm thấy thông tin sản phẩm.");
    return;
  }

  let title = product.querySelector(".product-title")?.innerText;
  let price = product.querySelector(".product-money")?.innerText;
  let imgSrc = document.querySelector(".slideshow-container .product-img")?.src;

  if (!title || !price || !imgSrc) {
    alert("Thông tin sản phẩm không đầy đủ.");
    return;
  }

  if (!selectedColor || !selectedSize) {
    alert("Vui lòng chọn màu sắc và kích thước trước khi thêm vào giỏ hàng.");
    return;
  }

  let newToAdd = {
    title,
    price,
    imgSrc,
    color: selectedColor,
    size: selectedSize,
    quantity: 1,
  };

  // Kiểm tra xem sản phẩm đã tồn tại trong giỏ hàng chưa
  if (
    itemsAdded.find(
      (el) =>
        el.title === newToAdd.title &&
        el.color === newToAdd.color &&
        el.size === newToAdd.size
    )
  ) {
    alert("Sản phẩm này đã có trong giỏ hàng!");
    return;
  }

  itemsAdded.push(newToAdd);

  // Lưu vào localStorage
  localStorage.setItem("cartItems", JSON.stringify(itemsAdded));

  // Thêm sản phẩm vào giỏ hàng
  let cartBoxElement = CartBoxComponent(
    title,
    price,
    imgSrc,
    selectedColor,
    selectedSize
  );
  let newNode = document.createElement("div");
  newNode.innerHTML = cartBoxElement;
  const cartContent = cart.querySelector(".cart-content");
  cartContent.appendChild(newNode);

  update();
}

function handle_removeCartItem() {
  let cartBox = this.closest(".cart-box");
  let title = cartBox.querySelector(".cart-product-title").innerText;
  let color = cartBox
    .querySelector(".cart-color")
    .innerText.replace("Màu: ", "");
  let size = cartBox
    .querySelector(".cart-size")
    .innerText.replace("Size giày: ", "");

  itemsAdded = itemsAdded.filter(
    (el) => el.title !== title || el.color !== color || el.size !== size
  );

  cartBox.remove();
  localStorage.setItem("cartItems", JSON.stringify(itemsAdded));
  update();
}

function handle_changeItemQuantity() {
  if (isNaN(this.value) || this.value < 1) {
    this.value = 1;
  }
  this.value = Math.floor(this.value); // Đảm bảo giá trị là số nguyên
  // Update itemsAdded and persist
  const cartBox = this.closest(".cart-box");
  const title = cartBox.querySelector(".cart-product-title").innerText;
  const color = cartBox
    .querySelector(".cart-color")
    .innerText.replace("Màu: ", "");
  const size = cartBox
    .querySelector(".cart-size")
    .innerText.replace("Size giày: ", "");
  const qty = parseInt(this.value) || 1;

  const found = itemsAdded.find(
    (el) =>
      el.title === title &&
      el.color === color &&
      String(el.size) === String(size)
  );
  if (found) {
    found.quantity = qty;
    localStorage.setItem("cartItems", JSON.stringify(itemsAdded));
  }

  update();
}

function handle_buyOrder() {
  if (itemsAdded.length <= 0) {
    alert(
      "Đơn hàng của bạn chưa có sản phẩm nào! \nVui lòng chọn sản phẩm trước."
    );
    return;
  }

  // Lưu thông tin giỏ hàng vào localStorage
  localStorage.setItem("cartItems", JSON.stringify(itemsAdded));

  // Chuyển hướng đến trang thanh toán
  window.location.href = "thanhtoan.html";
}

// =========== UPDATE & RERENDER FUNCTIONS =========
function updateTotal() {
  let cartBoxes = document.querySelectorAll(".cart-box");
  const totalElement = document.querySelector(".total-price");
  let total = 0;

  cartBoxes.forEach((cartBox) => {
    let priceElement = cartBox
      .querySelector(".cart-price")
      .innerText.replace(/[^\d]/g, "");
    let quantity = cartBox.querySelector(".cart-quantity").value;

    total += parseInt(priceElement) * parseInt(quantity);
  });

  totalElement.innerText = total.toLocaleString("vi-VN", {
    style: "currency",
    currency: "VND",
  });
}

// ============= HTML COMPONENTS =============
function CartBoxComponent(title, price, imgSrc, color, size) {
  return `
    <div class="cart-box">
        <img src="${imgSrc}" alt="" class="cart-img">
        <div class="detail-box">
            <div class="cart-product-title">${title}</div>
            <div class="cart-price">${price}</div>
            <div class="cart-color">Màu: ${color}</div>
            <div class="cart-size">Size giày: ${size}</div>
            <div class="cart-quantity-group">
                <span>Số lượng:</span>
                <input type="number" value="1" class="cart-quantity">
            </div>
        </div>
        <i class="fas fa-trash-alt cart-remove"></i>
    </div>`;
}
