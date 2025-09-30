let html = '';
let productId = 0;
let product = [];
let originPrice = 0;
let discountPrice = 0;

// localStorage.removeItem('cart');

loadCart();

for (let i=0; i<cart.length; i++){
    productId = cart[i].productId;
    product = products[productId-1];
    originPrice = product.originPrice;
    discountPrice = Math.round(product.originPrice*product.discount/10);
    html += `
        <div class="product-row">
            <img class="product-image" src="${product.img}" />
            <div class="product-information">
                <p class="product-name">${product.name}</p>
                <div class="product-detail">
                    <div class="product-detail-left">
                        <div class="product-price">
                            <p class="origin-price">${product.discount ? "$"+ originPrice : ""}</p>
                            <p class="discount-price">$${product.discount ? discountPrice : originPrice}</p>
                        </div>
                        <div class="buy-num-row">
                            <p class="num-p">數量</p>
                            <p class="buy-num"">${cart[i].quantity}</p>
                        </div>
                    </div>
                    <div class="product-detail-right">
                        <button class="delete-from-cart">刪除</button>
                    </div>
                </div>
                <hr class="product-information-hr">
                <div class="delivery-options">
                    <p class="delivery-option-p">運送方式</p>
                    <div class="delivery-option">
                        <input type="radio" checked class="delivery-option-input" name="delivery-option-${i}">
                        <p class="delivery-option-name">自行取貨</p>
                        <p class="delivery-option-price">$0</p>
                    </div>
                    <div class="delivery-option">
                        <input type="radio"class="delivery-option-input" name="delivery-option-${i}">
                        <p class="delivery-option-name">超商取貨</p>
                        <p class="delivery-option-price">$60</p>
                    </div>
                    <div class="delivery-option">
                        <input type="radio" class="delivery-option-input" name="delivery-option-${i}">
                        <p class="delivery-option-name">宅配到家</p>
                        <p class="delivery-option-price">$120</p>
                    </div>
                </div>             
            </div>
        </div>
    `

}
document.querySelector(".checkout-left").innerHTML = html;

let deliveryPrice = 0;
let totaldeliveryPrice = 0;
let itemsPrice = 0;
let totalPrice = 0;

for (let i=0; i<cart.length; i++){
    const radios = document.querySelectorAll('input[name="delivery-option-'+i+'"]');

    // 監聽選項改變
    radios.forEach(radio => {
        radio.addEventListener('change', () => {
            reportCurrent(i); 
        });
    });
}

for (let i=0; i<cart.length; i++){
    let originP = products[cart[i].productId-1].originPrice;
    let discountP = products[cart[i].productId-1].discount ? originP*products[cart[i].productId-1].discount/10 : originP;
    itemsPrice += Math.round(discountP*cart[i].quantity);
}

function checkoutSummary(){
    totalPrice = itemsPrice + totaldeliveryPrice;
    document.querySelector('.checkout-items').textContent = '總共' + cart.length + '樣商品';
    document.querySelector('.items-price-value').textContent = '$'+itemsPrice;
    document.querySelector('.delivery-price-value').textContent = '$'+totaldeliveryPrice;
    document.querySelector('.total-price-value').textContent = '$'+totalPrice;    
}
checkoutSummary();

function reportCurrent(i) {
    const checked = document.querySelector(`input[name="delivery-option-${i}"]:checked`);
    const container = checked.closest('.delivery-option');
    const price = container.querySelector('.delivery-option-price').textContent;
    deliveryPrice = parseInt(price.replace('$',''));
    totaldeliveryPrice = 0;
    itemsPrice = 0;
    for (let j=0; j<cart.length; j++){
        const current = document.querySelector(`input[name="delivery-option-${j}"]:checked`);
        const optionEl = current.closest('.delivery-option');
        const price = optionEl.querySelector('.delivery-option-price').textContent;
        totaldeliveryPrice += parseInt(price.replace('$',''));

        const originP = products[cart[j].productId-1].originPrice;
        const discountP = products[cart[j].productId-1].discount ? originP*products[cart[j].productId-1].discount/10 : originP;
        itemsPrice += Math.round(discountP*cart[j].quantity);
    }
    checkoutSummary();
}

function deleteFromCart(index) {
    cart.splice(index, 1);
    saveCart();
    updateCartCount();
    location.reload();
}

const buttons = document.querySelectorAll('.delete-from-cart');
buttons.forEach((button, index) => {
    button.addEventListener('click', () => {
        deleteFromCart(index);
    });
});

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

buttons.forEach((button, index) => {
   console.log(button, index);
});
