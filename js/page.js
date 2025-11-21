document.addEventListener("DOMContentLoaded", function () {
    console.log("🔍 page.js đã tải thành công!");

    if (typeof posts === "undefined") {
        console.error("⚠️ Không tìm thấy danh sách bài viết (posts)!");
        return;
    }

    const postsPerPage = 5;
    const totalPosts = posts.length;
    const totalPages = Math.ceil(totalPosts / postsPerPage);
    let currentPage = 1;

    // Lấy tất cả bài viết từ HTML (không xóa)
    const allPosts = Array.from(document.querySelectorAll(".blog-post"));
    const postsContainer = document.querySelector(".blog-posts");
    const paginationContainer = document.querySelector("#pagination-container");

    if (!postsContainer || !paginationContainer) {
        console.error("⚠️ Không tìm thấy container bài viết hoặc phân trang!");
        return;
    }

    function showPosts(page) {
        // Ẩn tất cả bài viết trước
        allPosts.forEach(post => post.style.display = "none");
        
        const startIndex = (page - 1) * postsPerPage;
        const endIndex = Math.min(startIndex + postsPerPage, totalPosts);
        
        // Hiển thị chỉ bài viết trong trang hiện tại
        for (let i = startIndex; i < endIndex; i++) {
            if (allPosts[i]) {
                allPosts[i].style.display = "block";
            }
        }
    }

    function updatePagination() {
        const pageLinks = paginationContainer.querySelectorAll("a:not(.prev):not(.next)");
        
        // Cập nhật trạng thái active
        pageLinks.forEach((link, index) => {
            if (index + 1 === currentPage) {
                link.parentElement.classList.add("active");
            } else {
                link.parentElement.classList.remove("active");
            }
        });

        // Xử lý nút prev/next
        const prevBtn = paginationContainer.querySelector(".prev");
        const nextBtn = paginationContainer.querySelector(".next");
        
        if (prevBtn) {
            prevBtn.onclick = (e) => {
                e.preventDefault();
                if (currentPage > 1) {
                    currentPage--;
                    updateDisplay();
                }
            };
        }
        
        if (nextBtn) {
            nextBtn.onclick = (e) => {
                e.preventDefault();
                if (currentPage < totalPages) {
                    currentPage++;
                    updateDisplay();
                }
            };
        }
    }

    function updateDisplay() {
        showPosts(currentPage);
        updatePagination();
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    // Gán sự kiện cho các nút trang
    paginationContainer.querySelectorAll("a").forEach(link => {
        if (!link.classList.contains("prev") && !link.classList.contains("next")) {
            link.addEventListener("click", function(e) {
                e.preventDefault();
                currentPage = parseInt(this.textContent);
                updateDisplay();
            });
        }
    });

    // Khởi tạo ban đầu
    updateDisplay();
});