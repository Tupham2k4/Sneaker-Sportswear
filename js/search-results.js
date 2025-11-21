// js/search-results.js
document.addEventListener("DOMContentLoaded", function () {
  const urlParams = new URLSearchParams(window.location.search);
  const keyword = urlParams.get("q") || "";

  // Hiển thị từ khóa tìm kiếm
  document.getElementById(
    "search-result-title"
  ).textContent = `Kết quả tìm kiếm cho "${keyword}"`;

  // Kiểm tra xem products có tồn tại không
  if (typeof products === "undefined") {
    console.error("Dữ liệu products không được tải từ database.js");
    document.getElementById("search-results-container").innerHTML =
      '<div class="no-results">Lỗi: Không tải được dữ liệu sản phẩm.</div>';
    return;
  }

  // Cấu hình Fuse.js mới - chính xác hơn
  const fuseOptions = {
    keys: [
        { name: "name", weight: 0.7 },  // Tăng trọng số của tên sản phẩm
        { name: "infor1", weight: 0.1 },
        { name: "infor2", weight: 0.1 },
        { name: "infor3", weight: 0.1 },
        { name: "infor4", weight: 0.1 }
    ],
    threshold: 0.2, // Giảm ngưỡng để tìm kiếm chặt hơn
    distance: 100,  // Giảm khoảng cách để tránh kết quả không liên quan
    includeScore: true,
    minMatchCharLength: 1, // Hỗ trợ tìm kiếm từ ngắn
    shouldSort: true,
    findAllMatches: true,
    ignoreLocation: true,
    ignoreFieldNorm: true
  };
  
  const fuse = new Fuse(products, fuseOptions);

  // Tìm kiếm hoặc hiển thị mặc định
  let results = [];
    if (keyword.trim()) {
      const searchResults = fuse.search(keyword);
      results = searchResults
        .filter(item => item.score <= 0.3) // Chỉ giữ lại kết quả chính xác
        .map(item => item.item);
    } else {
      results = products.slice(0, 20);
    }


  // Hiển thị kết quả
  const container = document.getElementById("search-results-container");
  if (results.length === 0) {
    container.innerHTML = `
      <div class="no-results">
        <p>Không tìm thấy sản phẩm nào phù hợp với "${keyword}"</p>
        <p>Vui lòng thử từ khóa khác hoặc xem các sản phẩm phổ biến của chúng tôi.</p>
        <a href="sanpham.html" class="btn-view-all">Xem tất cả sản phẩm</a>
      </div>`;
  } else {
    let html = "";
    results.forEach((product) => {
      html += `
        <li>
          <div class="product-item">
            <div class="product-top">
              <a href="product-detail.html?id=${product.id}" class="product-thumb">
                <img src="${product.images[0]}" alt="${product.name}" loading="lazy" />
              </a>
              <a href="product-detail.html?id=${product.id}" class="buy-now">Mua ngay</a>
            </div>
            <div class="product-info">
              <a href="product-detail.html?id=${product.id}" class="product-name">${highlightKeyword(product.name, keyword)}</a>
              <div class="product-price">${product.price}</div>
            </div>
          </div>
        </li>
      `;
    });
    container.innerHTML = html;
  }
});

// Hàm highlight từ khóa trong kết quả tìm kiếm
function highlightKeyword(text, keyword) {
if (!keyword) return text;
const regex = new RegExp(`(${escapeRegExp(keyword)})`, 'gi');
return text.replace(regex, '<span class="highlight">$1</span>');
}

// Hàm escape ký tự đặc biệt trong regex
function escapeRegExp(string) {
return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}