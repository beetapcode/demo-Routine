document.addEventListener("DOMContentLoaded", function () {
    const cartItems = JSON.parse(localStorage.getItem("cart")) || [];
    const isLoggedIn = localStorage.getItem("isLoggedIn") === "true"; // Kiểm tra trạng thái đăng nhập

    const cartTable = document.getElementById("cartTable");
    const emptyCartMessage = document.getElementById("emptyCartMessage");
    const cartTotal = document.getElementById("cartTotal");
    const cartItemsContainer = document.getElementById("cartItems");
    const totalPriceElement = document.getElementById("totalPrice");
    const historyButton = document.getElementById("historyButton");

    // Hiển thị giỏ hàng
    function renderCart() {
        if (cartItems.length === 0) {
            emptyCartMessage.style.display = "block";
            cartTable.style.display = "none";
            cartTotal.style.display = "none";
            historyButton.style.display = "none";
        } else {
            emptyCartMessage.style.display = "none";
            cartTable.style.display = "table";
            cartTotal.style.display = "block";
            historyButton.style.display = "inline-block";

            cartItemsContainer.innerHTML = "";
            let total = 0;

            cartItems.forEach((item, index) => {
                const row = document.createElement("tr");
                row.innerHTML = `
                    <td><img style="width: 70px;" src="${item.image}" alt="${item.name}"></td>
                    <td>
                        <div class="product-detail-right-infor">
                            <h1>${item.name}</h1>  
                            <div class="hot-product-item-price">
                                <p>${item.price} đ</p>
                            </div>
                        </div>
                    </td>
                    <td>
                        <p class="product-detail-right-tong-tien">${item.price} đ</p>
                    </td>
                    <td><i class='bx bx-x' onclick="removeItem(${index})"></i></td>
                `;
                cartItemsContainer.appendChild(row);
                total += parseInt(item.price.replace(/,/g, ""));
            });

            totalPriceElement.textContent = total.toLocaleString("vi-VN") + " đ";
        }
    }

    // Xóa sản phẩm khỏi giỏ hàng
    window.removeItem = function (index) {
        cartItems.splice(index, 1);
        localStorage.setItem("cart", JSON.stringify(cartItems));
        renderCart();
    };

    // Kiểm tra trạng thái đăng nhập trước khi đặt hàng
    const orderButton = document.querySelector(".main-btn");
    orderButton.addEventListener("click", function (event) {
        if (!isLoggedIn) {
            event.preventDefault();
            alert("Vui lòng đăng nhập để đặt hàng.");
            window.location.href = "./login.html";
        }
    });

    renderCart();
});