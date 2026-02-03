function signup(event) {
    event.preventDefault();

    const username = document.getElementById('username').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();
    const confirmPassword = document.getElementById('confirmPassword').value.trim();

    // Kiểm tra nếu có trường nào bị bỏ trống
    if (!username || !email || !password || !confirmPassword) {
        alert("Vui lòng điền đầy đủ thông tin.");
        return;
    }

    // Kiểm tra điều kiện tài khoản (8-15 ký tự, bao gồm chữ cái và số)
    const usernameRegex = /^[a-zA-Z0-9]{8,15}$/;
    if (!usernameRegex.test(username)) {
        alert("Tên đăng nhập phải từ 8-15 ký tự và bao gồm chữ cái và số.");
        return;
    }

    // Kiểm tra điều kiện mật khẩu (ít nhất 1 chữ cái, 1 ký tự đặc biệt, 1 số)
    const passwordRegex = /^(?=.*[a-zA-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (!passwordRegex.test(password)) {
        alert("Mật khẩu phải có ít nhất 8 ký tự, bao gồm ít nhất 1 chữ cái, 1 ký tự đặc biệt và 1 số.");
        return;
    }

    // Kiểm tra xác nhận mật khẩu
    if (password !== confirmPassword) {
        alert("Mật khẩu xác nhận không khớp.");
        return;
    }

    // Lưu thông tin tài khoản vào localStorage
    const userData = {
        username: username,
        email: email,
        password: password
    };

    localStorage.setItem(username, JSON.stringify(userData));
    alert("Đăng ký thành công!");
    window.location.href = "login.html"; // Chuyển hướng đến trang đăng nhập
}


// Thêm tài khoản admin vào localStorage
function addAdminAccount() {
    var admin = {
        username: "admin",
        password: "admin123", 
    };
    var json = JSON.stringify(admin);
    localStorage.setItem("admin", json);
}

// Biến lưu trữ số lần đăng nhập sai và thời gian khóa
let loginAttempts = 0;
let lockTime = 0;

function login(event) {
    event.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    // Kiểm tra xem người dùng đã nhập đầy đủ thông tin đăng nhập chưa
    if (!username || !password) {
        alert("Vui lòng nhập đầy đủ thông tin đăng nhập");
        return;
    }

    // Kiểm tra nếu tài khoản đang bị khóa
    const currentTime = Date.now();
    if (lockTime > currentTime) {
        const remainingTime = Math.ceil((lockTime - currentTime) / 1000);
        alert(`Tài khoản đang bị khóa. Vui lòng thử lại sau ${remainingTime} giây.`);
        return;
    }

    // Kiểm tra nếu người dùng là admin
    if (username === "admin" && password === "admin123") {
        alert("Đăng nhập thành công với tài khoản admin");
        window.location.href = "admin.html"; // Chuyển hướng đến trang admin.html
        return;
    }

    const userData = localStorage.getItem(username);

    if (userData === null) {
        alert("Tài khoản không tồn tại");
    } else {
        const data = JSON.parse(userData);
        if (username === data.username && password === data.password) {
            alert("Đăng nhập thành công");
            loginAttempts = 0; // Reset số lần đăng nhập sai
            window.location.href = "index.html"; // Chuyển hướng đến trang index.html
        } else {
            loginAttempts++;
            alert("Thông tin đăng nhập không đúng");

            // Kiểm tra số lần đăng nhập sai
            if (loginAttempts >= 3) {
                const lockDuration = Math.pow(2, loginAttempts - 3) * 60 * 1000; // Tăng thời gian khóa theo cấp số nhân
                lockTime = Date.now() + lockDuration;
                const lockMinutes = Math.ceil(lockDuration / 60000);
                alert(`Bạn đã nhập sai quá 3 lần. Tài khoản sẽ bị khóa trong ${lockMinutes} phút.`);
            }
        }
    }
}

// Thêm tài khoản admin khi tài khoản chưa tồn tại
if (localStorage.getItem("admin") === null) {
    addAdminAccount();
}

document.addEventListener("DOMContentLoaded", function () {
    // Xử lý nút Facebook
    const facebookButton = document.querySelector('.auth-form__socials--facebook');
    facebookButton.addEventListener('click', function (event) {
        event.preventDefault(); // Ngăn chặn hành động mặc định
        alert('Chức năng kết nối với Facebook đang được phát triển!');
        // Hoặc chuyển hướng đến trang đăng nhập Facebook
        // window.location.href = 'https://www.facebook.com/';
    });

    // Xử lý nút Google
    const googleButton = document.querySelector('.auth-form__socials--google');
    googleButton.addEventListener('click', function (event) {
        event.preventDefault(); // Ngăn chặn hành động mặc định
        alert('Chức năng kết nối với Google đang được phát triển!');
        // Hoặc chuyển hướng đến trang đăng nhập Google
        // window.location.href = 'https://accounts.google.com/';
    });
});
