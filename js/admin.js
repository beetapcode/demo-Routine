document.addEventListener("DOMContentLoaded", function () {
    // Tạo tài khoản admin mặc định
    const adminAccount = {
        id: 0,
        username: "admin",
        email: "admin@example.com",
        password: "admin123" // Mật khẩu mặc định
    };

    // Lưu tài khoản admin vào localStorage nếu chưa tồn tại
    if (!localStorage.getItem("admin")) {
        localStorage.setItem("admin", JSON.stringify(adminAccount));
    }

    // Dữ liệu mẫu
    const users = [
        { id: 1, username: "user1", email: "user1@example.com", status: "Hoạt động" },
        { id: 2, username: "user2", email: "user2@example.com", status: "Hoạt động" },
    ];

    const orders = [
        { id: 1, customer: "user1", total: "500,000 đ", status: "Đang xử lý" },
        { id: 2, customer: "user2", total: "1,200,000 đ", status: "Hoàn thành" },
    ];

    const products = [
        { id: 1, name: "Áo Thun Nam", price: "150,000 đ", quantity: 50 },
        { id: 2, name: "Quần Jean", price: "300,000 đ", quantity: 30 },
    ];

    // Hiển thị danh sách tài khoản
    const userTable = document.getElementById("userTable");
    users.forEach(user => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${user.id}</td>
            <td>${user.username}</td>
            <td>${user.email}</td>
            <td class="user-status">${user.status}</td>
            <td>
                <button onclick="lockUser(${user.id})" class="btn-lock">Khóa</button>
                <button onclick="deleteUser(${user.id})" class="btn-delete">Xóa</button>
            </td>
        `;
        userTable.appendChild(row);
    });

    // Hiển thị danh sách đơn hàng
    const orderTable = document.getElementById("orderTable");
    orders.forEach(order => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${order.id}</td>
            <td>${order.customer}</td>
            <td>${order.total}</td>
            <td>${order.status}</td>
            <td><button onclick="deleteOrder(${order.id})">Xóa</button></td>
        `;
        orderTable.appendChild(row);
    });

    // Hiển thị danh sách sản phẩm
    const productTable = document.getElementById("productTable");
    products.forEach(product => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${product.id}</td>
            <td>${product.name}</td>
            <td>${product.price}</td>
            <td>${product.quantity}</td>
            <td><button onclick="deleteProduct(${product.id})">Xóa</button></td>
        `;
        productTable.appendChild(row);
    });

    // Xử lý khóa tài khoản
    window.lockUser = function (id) {
        const row = [...userTable.rows].find(row => row.cells[0].textContent == id);
        const statusCell = row.querySelector(".user-status");
        if (statusCell.textContent === "Hoạt động") {
            statusCell.textContent = "Bị khóa";
            alert(`Tài khoản ID ${id} đã bị khóa.`);
        } else {
            statusCell.textContent = "Hoạt động";
            alert(`Tài khoản ID ${id} đã được mở khóa.`);
        }
    };

    // Xử lý xóa tài khoản
    window.deleteUser = function (id) {
        const row = [...userTable.rows].find(row => row.cells[0].textContent == id);
        if (confirm(`Bạn có chắc chắn muốn xóa tài khoản ID ${id}?`)) {
            row.remove();
            alert(`Tài khoản ID ${id} đã bị xóa.`);
        }
    };
});

// Xử lý xóa đơn hàng
function deleteOrder(id) {
    alert(`Xóa đơn hàng với ID: ${id}`);
}

// Xử lý xóa sản phẩm
function deleteProduct(id) {
    alert(`Xóa sản phẩm với ID: ${id}`);
}


