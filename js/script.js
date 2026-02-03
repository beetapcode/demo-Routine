const sliderItem = document.querySelectorAll('.slider-item');
const sliderItems = document.querySelector('.slider-items');
const arrowRight = document.querySelector('.bx.bx-right-arrow-alt');
const arrowLeft = document.querySelector('.bx.bx-left-arrow-alt');
const Menubar = document.querySelector('.header-bar-icon');
const headerNav = document.querySelector('.header-nav');

// Để ảnh slider thành hàng ngang
for (let index = 0; index < sliderItem.length; index++) {
    sliderItem[index].style.left = index * 100 + "%";
}

// Click slider
let i = 0;
if (arrowRight!=null && arrowLeft !=null) {


arrowRight.addEventListener('click', () => {
    i++;
    if (i < sliderItem.length ) {
        sliderItems.style.left = -i * 100 + "vw";
    } else {
        return false;
    }
});
arrowLeft.addEventListener('click', () => {
    if (i <= 0) {
        return false;
    } else {
        i--;
        sliderItems.style.left = -i * 100 + "%";
    }
});

// Hàm tự động chạy slider
function autoSlider() {
    if (i < sliderItem.length - 1) {
        i++;
    } else {
        i = 0;
    }
    sliderItems.style.left = -i * 100 + "%";
}
}
// Tự động chạy slider mỗi giây
setInterval(autoSlider, 3000);

// Menu bar Responsive
Menubar.addEventListener('click', () => {
    headerNav.classList.toggle('active');
});

document.addEventListener("DOMContentLoaded", function () {
    const imgPosition = document.querySelectorAll(".aspect-ratio-169 img");
    const imgContainer = document.querySelector(".aspect-ratio-169");
    const dotItems = document.querySelectorAll(".dot");
    const imgNumber = imgPosition.length;
    let index = 0;

    // Đặt vị trí cho từng ảnh
    imgPosition.forEach((image, imageIndex) => {
        image.style.left = imageIndex * 100 + "%";

        // Gắn sự kiện click cho từng dot
        dotItems[imageIndex].addEventListener("click", function () {
            slider(imageIndex);
        });
    });

    // Hàm tự động chuyển slide
    function imgSlide() {
        index++;
        if (index >= imgNumber) {
            index = 0;
        }
        slider(index);
    }

    // Hàm slider để điều khiển cả slide và các dot
    function slider(index) {
        imgContainer.style.left = "-" + index * 100 + "%";

        // Loại bỏ lớp active từ tất cả các dot
        dotItems.forEach(dot => {
            dot.classList.remove("active2");
        });

        // Thêm lớp active cho dot được chọn
        dotItems[index].classList.add("active2");
    }

    // Tự động chuyển slide mỗi 5 giây
    setInterval(imgSlide, 5000);
});

// click chi tiết sản phẩm
const imageSamll =document.querySelectorAll('.product-images-items img')
const imageMain =document.querySelector('.main-image')
for (let index = 0; index < imageSamll.length; index++) {
    imageSamll[index].addEventListener('click',()=>{
        imageMain.src=imageSamll[index].src
        

    })
}

document.addEventListener("DOMContentLoaded", function () {
    updateCartTotal();

    // Tăng số lượng sản phẩm
    const incrementButtons = document.querySelectorAll('.bx-plus');
    incrementButtons.forEach(button => {
        button.addEventListener('click', function () {
            const quantityInput = this.previousElementSibling;
            let quantity = parseInt(quantityInput.value);
            quantity++;
            quantityInput.value = quantity;
            updateRowTotal(this);
            updateCartTotal();
        });
    });

    // Giảm số lượng sản phẩm
    const decrementButtons = document.querySelectorAll('.bx-minus');
    decrementButtons.forEach(button => {
        button.addEventListener('click', function () {
            const quantityInput = this.nextElementSibling;
            let quantity = parseInt(quantityInput.value);
            if (quantity > 1) {
                quantity--;
                quantityInput.value = quantity;
                updateRowTotal(this);
                updateCartTotal();
            }
        });
    });

    // Xóa sản phẩm
    const removeButtons = document.querySelectorAll('.bx-x');
    removeButtons.forEach(button => {
        button.addEventListener('click', function () {
            const row = this.closest('tr');
            row.remove();
            updateCartTotal();
        });
    });
});

// Hàm cập nhật tổng tiền của từng dòng
function updateRowTotal(button) {
    const row = button.closest('tr');
    const priceElement = row.querySelector('.hot-product-item-price p');
    const price = parseFloat(priceElement.textContent.replace(/,/g, '').replace(' đ', ''));
    const quantity = parseInt(row.querySelector('.quantity-input').value);
    const rowTotalElement = row.querySelector('.product-detail-right-tong-tien');
    const rowTotal = price * quantity;
    rowTotalElement.textContent = formatMoney(rowTotal) + ' đ';
}

// Hàm cập nhật tổng tiền giỏ hàng
function updateCartTotal() {
    let total = 0;
    const rows = document.querySelectorAll('.cart-section-left-detail tbody tr');
    rows.forEach(row => {
        const rowTotalElement = row.querySelector('.product-detail-right-tong-tien');
        const rowTotal = parseFloat(rowTotalElement.textContent.replace(/,/g, '').replace(' đ', ''));
        total += rowTotal;
    });

    const totalElement = document.querySelector('.product-detail-right-tinh-tong span');
    totalElement.textContent = formatMoney(total) + ' đ';
}

// Hàm định dạng số tiền
function formatMoney(amount) {
    return amount.toLocaleString('vi-VN');
}

// click user  vao login
document.addEventListener("DOMContentLoaded", function() {
   
    document.getElementById("userIcon").addEventListener("click", function() {
       
        window.location.href = "login.html";
    });
});

// click chuyen sanpham trang sp
var leftbtntwo = document.querySelector(".bxs-chevron-left");
var rightbtntwo = document.querySelector(".bxs-chevron-right");
var productsContent = document.querySelector(".products-collect-content");
var productItems = document.querySelectorAll(".products-content-items");
var totalPages = productItems.length; // Số lượng trang hiện có
var index = 0; 

leftbtntwo.addEventListener("click", function () {
    index = (index === 0) ? totalPages - 1 : index - 1;
    updateSlidePosition();
});

rightbtntwo.addEventListener("click", function () {
    index = (index === totalPages - 1) ? 0 : index + 1;
    updateSlidePosition();
});

function updateSlidePosition() {
    var newPosition = -index * 100 + "%";
    productsContent.style.transform = "translateX(" + newPosition + ")";
}

// click danh mục
document.getElementById("click-danhmuc").addEventListener("click", function() {
    var categories = document.querySelector(".product-categories");
    if (categories.style.display === "flex") {
        categories.style.display = "none";
    } else {
        categories.style.display = "flex";
    }
});

// Dots functionality for slider
const dots = document.querySelectorAll('.dot');

dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        // Remove active class from all dots
        dots.forEach(d => d.classList.remove('active'));
        // Add active class to the clicked dot
        dot.classList.add('active');
        // Move the slider to the corresponding slide
        sliderItems.style.transform = `translateX(-${index * 100}%)`;
    });
});

