// ...existing code...
document.addEventListener("DOMContentLoaded", function () {
  // ...existing code...
  renderAnalytics();
  document
    .getElementById("revenuePeriod")
    .addEventListener("change", renderAnalytics);
});

// ...existing code...
function renderAnalytics() {
  const orders = JSON.parse(localStorage.getItem("orders")) || [];
  const products = JSON.parse(localStorage.getItem("products")) || [];
  const period = document.getElementById("revenuePeriod").value;

  // 1. Doanh thu theo ngày/tuần/tháng/năm
  const revenueData = getRevenueData(orders, period);
  drawRevenueChart(revenueData);

  // 2. Top sản phẩm bán chạy (bảng)
  const topProducts = getTopProducts(orders, 5, products);
  // Thay thế phần tableHTML bằng:
  let tableHTML = `
  <table style="width:100%;border-collapse:collapse;">
    <thead>
      <tr>
        <th>STT</th>
        <th>Hình ảnh</th>
        <th>Tên sản phẩm</th>
        <th>Đã bán</th>
        <th>Giá</th>
      </tr>
    </thead>
    <tbody>
`;

  topProducts.forEach((p, idx) => {
    tableHTML += `
    <tr>
      <td style="text-align:center;">${idx + 1}</td>
      <td style="text-align:center;">
        <img src="${p.image}" alt="${p.name}" 
             style="width:50px;height:50px;object-fit:cover;border-radius:4px;">
      </td>
      <td>${p.name}</td>
      <td style="text-align:center;">${p.sold}</td>
      <td>${p.price.toLocaleString("vi-VN", {
        style: "currency",
        currency: "VND",
      })}</td>
    </tr>
  `;
  });
  tableHTML += `
      </tbody>
    </table>
  `;
  document.getElementById("topProducts").innerHTML = tableHTML;

  // 3. Khung giờ mua sắm nhiều nhất
  const peakHour = getPeakHour(orders);
  document.getElementById("peakHours").innerText = peakHour
    ? `${peakHour}:00 - ${peakHour + 1}:00`
    : "Chưa có dữ liệu";

  // 4. Tỷ lệ đơn thành công / hủy
  const { success, cancelled } = getOrderRate(orders);
  document.getElementById(
    "orderRate"
  ).innerText = `Thành công: ${success} | Hủy: ${cancelled} | Tỷ lệ: ${(
    (success / (success + cancelled)) * 100 || 0
  ).toFixed(1)}%`;

  // 5. Doanh thu theo phương thức thanh toán
  const paymentRevenue = getPaymentRevenue(orders);
  document.getElementById("paymentRevenue").innerHTML = Object.entries(
    paymentRevenue
  )
    .map(
      ([method, total]) =>
        `<div>${method}: ${total.toLocaleString("vi-VN", {
          style: "currency",
          currency: "VND",
        })}</div>`
    )
    .join("");
}

// Sửa lại getTopProducts để trả về đủ thông tin sản phẩm
function getTopProducts(orders, topN, products) {
  const productSales = {};

  orders.forEach((order) => {
    if (Array.isArray(order.items)) {
      order.items.forEach((item) => {
        if (item.productId) {
          productSales[item.productId] =
            (productSales[item.productId] || 0) + (item.quantity || 1);
        }
      });
    }
  });

  // Ghép thông tin sản phẩm với debug
  const result = Object.entries(productSales)
    .map(([id, sold]) => {
      // Tìm sản phẩm với nhiều cách so sánh ID
      const prod = products.find((p) => {
        return (
          String(p.id) === String(id) ||
          p.id == id ||
          (p._id && String(p._id) === String(id))
        );
      });

      console.log(`Product ID: ${id}, Found:`, prod); // Debug log

      return {
        id: id,
        name: prod ? prod.name : `Sản phẩm ${id}`,
        image: getProductImage(prod),
        price: prod ? prod.price || 0 : 0,
        sold: sold,
      };
    })
    .sort((a, b) => b.sold - a.sold)
    .slice(0, topN);

  console.log("Top products result:", result); // Debug log
  return result;
}

// Hàm hỗ trợ lấy ảnh sản phẩm
function getProductImage(product) {
  if (!product) return "../image/default-avatar.jpg";

  if (product.images && product.images.length > 0) {
    const img = product.images[0];
    return img.startsWith("../") ? img : "../" + img;
  }

  if (product.image) {
    return product.image.startsWith("../")
      ? product.image
      : "../" + product.image;
  }

  return "../image/default-avatar.jpg";
}

// --- Hàm xử lý dữ liệu ---
function getRevenueData(orders, period) {
  const data = {};
  orders.forEach((order) => {
    if (!order.date || !order.total) return;
    const d = new Date(order.date);
    let key = "";
    if (period === "day") key = d.toLocaleDateString("vi-VN");
    else if (period === "week")
      key = `${d.getFullYear()}-Tuần${getWeekNumber(d)}`;
    else if (period === "month") key = `${d.getFullYear()}-${d.getMonth() + 1}`;
    else key = `${d.getFullYear()}`;
    data[key] = (data[key] || 0) + order.total;
  });
  // Sắp xếp key tăng dần
  const labels = Object.keys(data).sort();
  const values = labels.map((l) => data[l]);
  return { labels, values };
}
function getWeekNumber(d) {
  d = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil(((d - yearStart) / 86400000 + 1) / 7);
}
function drawRevenueChart({ labels, values }) {
  if (window.revenueChartObj) window.revenueChartObj.destroy();
  const ctx = document.getElementById("revenueChart").getContext("2d");
  window.revenueChartObj = new Chart(ctx, {
    type: "bar",
    data: {
      labels: labels,
      datasets: [
        {
          label: "Doanh thu",
          data: values,
          backgroundColor: "#4e73df",
        },
      ],
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
    },
  });
}
function getPeakHour(orders) {
  const hourCount = {};
  orders.forEach((order) => {
    if (!order.date) return;
    const hour = new Date(order.date).getHours();
    hourCount[hour] = (hourCount[hour] || 0) + 1;
  });
  let max = 0,
    peak = null;
  Object.entries(hourCount).forEach(([h, cnt]) => {
    if (cnt > max) {
      max = cnt;
      peak = Number(h);
    }
  });
  return peak;
}
function getOrderRate(orders) {
  let success = 0,
    cancelled = 0;
  orders.forEach((order) => {
    if (order.status === "completed") success++;
    if (order.status === "cancelled") cancelled++;
  });
  return { success, cancelled };
}
function getPaymentRevenue(orders) {
  const paymentMap = {};
  orders.forEach((order) => {
    if (!order.payment || !order.total) return;
    paymentMap[order.payment] = (paymentMap[order.payment] || 0) + order.total;
  });
  return paymentMap;
}
