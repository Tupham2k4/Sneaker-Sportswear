$(document).ready(function () {
    // Hiển thị/ẩn mật khẩu
    $('#eye').click(function () {
        $(this).toggleClass('open');
        $(this).children('i').toggleClass('fa-eye-slash fa-eye')
        if ($(this).hasClass('open')) {
            $(this).prev().attr('type', 'text');
        } else {
            $(this).prev().attr('type', 'password');
        }
    });
    
    // Kiểm tra trạng thái đăng nhập khi trang tải
    checkLoginStatus();
    
    // Cập nhật giao diện header nếu user đã đăng nhập
    updateHeaderForLoggedInUser();
});

function checkLoginStatus() {
    const isUserLoggedIn = localStorage.getItem('isUserLoggedIn');
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    if (isUserLoggedIn === 'true' && currentUser) {
        console.log(`User đã đăng nhập: ${currentUser.fullname}`);
    }
}

function updateHeaderForLoggedInUser() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    const isUserLoggedIn = localStorage.getItem('isUserLoggedIn');
    
    if (isUserLoggedIn === 'true' && currentUser) {
        // Tạo dropdown user
        const userDropdown = `
            <div class="user-dropdown">
                <div class="user-avatar">
                    <img src="${currentUser.avatar}" alt="${currentUser.fullname}">
                </div>
                <div class="dropdown-content">
                    <div class="user-info">
                        <img src="${currentUser.avatar}" alt="${currentUser.fullname}">
                        <span>${currentUser.fullname}</span>
                    </div>
                    <a href="user-profile.html"><i class="fas fa-user"></i> Trang cá nhân</a>
                    <a href="user-orders.html"><i class="fas fa-shopping-bag"></i> Đơn hàng của tôi</a>
                    <a href="#" onclick="logoutUser()"><i class="fas fa-sign-out-alt"></i> Đăng xuất</a>
                </div>
            </div>
        `;
        
        // Thay thế nút user bằng dropdown
        $('.user').html(userDropdown);
    }
}

function logoutUser() {
    localStorage.removeItem('isUserLoggedIn');
    localStorage.removeItem('currentUser');
    window.location.href = "trangchu.html";
}