const urlParams = new URLSearchParams(window.location.search);
const productId = urlParams.get('product');

let html = '';
let product = products[productId-1];
let originPrice = product.originPrice;
let discountPrice = Math.round(product.originPrice*product.discount/10);

html += `
    <div class="product-block">
        <img class="product-image" src="${product.img}" />
        <div class="product-information">
            <h1 class="product-name">${product.name}</h1>
            <div class="product-rating">
                <p class="rating-count">4.5</p>
                <img class="rating-stars" src="images/ratings/rating_45.png">
                <p class="comment-num">87 則評論</p>
            </div>
            <div class="sell-information">
                <p class="product-discount">${product.discount}</p>
                <p class="sell-num">已出售 278</p>
            </div>
            <div class="product-price">
                <p class="origin-price">${product.discount ? "$"+ originPrice : ""}</p>
                <p class="discount-price">$${product.discount ? discountPrice : originPrice}</p>
            </div>
            
            <div class="buy-num-row">
                <p class="num-p">數量</p>
                <select class="buy-num">
                    <option selected value="1">1</option>
                    <option value="2">2</option>
                    <option value="3">3</option>
                    <option value="4">4</option>
                    <option value="5">5</option>
                    <option value="6">6</option>
                    <option value="7">7</option>
                    <option value="8">8</option>
                    <option value="9">9</option>
                    <option value="10">10</option>
                </select>
            </div>
            <button class="add-to-cart" id="add-to-cart">加入購物車</button>
            <div class="add-success hidden-element">
                <img class="check-icon" src="images/icons/check.png">
                <p class="add-success-p">加入購物車</p>
            </div>
        </div>
    </div>
    <div class="description-block">
        <p class="description-p">商品描述</p>
        <p class="product-description">
            ${product.description}
        </p>
    </div>
`

document.querySelector(".js-product-info").innerHTML = html;



function addToCart(productId, quantity) {
    const existingItem = cart.find(item => item.productId === productId);
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({ productId, quantity });
    }
    saveCart();
}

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

const button = document.getElementById('add-to-cart');

button.addEventListener('click', () => {
    const selectedValue = parseInt(document.querySelector('.buy-num').value);
    addToCart(productId, selectedValue);
    alert(`加入購物車！目前選擇的數量是：${selectedValue}`);
    saveCart();
    updateCartCount()
    console.log(cart);
});

function updateCartCount() {
    const cartNumElement = document.querySelector('.cart-num');
    cartNumElement.textContent = cart.length;
}



