function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
};

function loadCart() {
    const savedCart = localStorage.getItem("cart");
    cart = savedCart ? JSON.parse(savedCart) : [];
}

window.addEventListener('DOMContentLoaded', () => {
    loadCart();         // 載入 localStorage 中的購物車
    updateCartCount();  // 顯示正確的數量
});

function updateCartCount() {
    const cartNumElement = document.querySelector('.cart-num');
    cartNumElement.textContent = cart.length;
}

function handleSearch(e) {
    e.preventDefault(); // 防止表單預設送出
    const keyword = document.querySelector('.search-input').value.trim();
    if (keyword) {
        // 跳轉到 search.html 並帶上關鍵字參數
        window.location.href = `search.html?keyword=${encodeURIComponent(keyword)}`;
    }
}

window.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const keyword = params.get('keyword');
    if (keyword) {
        const productGrid = document.querySelector('.product-grid');
        let html = '';
        const matched = products.filter(p =>
            p.name.includes(keyword) || p.description.includes(keyword)
        );
        matched.forEach(p => {
            const originPrice = p.originPrice;
            const discountPrice = p.discount ? originPrice * p.discount / 10 : originPrice;
            html += `
                <div class="product-block">
                <a href="product.html?product=${p.id}">
                    <div class="product-image-row">
                    <img class="product-image" src="${p.img}">
                    <p class="product-discount">${p.discount ? p.discount + '折' : ""}</p>
                    </div>
                    <div class="product-information">
                    <div class="product-text">
                        <p class="product-name">${p.name}</p>
                        <div class="add-success hidden-element">
                        <img class="check-icon" src="images/icons/check.png">
                        <p class="add-success-p">加入購物車</p>
                        </div>
                        <div class="product-price-row">
                        <div class="product-price">
                            <p class="discount-price">$${p.discount ? discountPrice : originPrice}</p>
                            <p class="origin-price">${p.discount ? "$" + originPrice : ""}</p>
                        </div>
                        <img class="add-to-cart" src="images/icons/cart.png">
                        </div>
                    </div>
                    </div>
                </a>
                </div>
            `;
        });
        productGrid.innerHTML = html;
        if (matched.length === 0) {
            productGrid.innerHTML = `<p class="no-result">找不到符合「${keyword}」的商品</p>`;
        }
    }
});
