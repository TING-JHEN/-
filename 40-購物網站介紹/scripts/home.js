let html = '';
let originPrice = 0;
let discountPrice = 0;
let product = [];

for (let productId = 1; productId <= products.length; productId++) {
    product = products[productId-1]
    originPrice = product.originPrice;
    discountPrice = Math.round(product.originPrice*product.discount/10);
    html += `
    <div class="product-block">
        <a href="product.html?product=${product.id}">
            <div class="product-image-row">
                <img class="product-image" src="${product.img}">
                <p class="product-discount">${product.discount ? product.discount+'折' : ""}</p>
            </div>
            <div class="product-information">
                <div class="product-text">
                    <p class="product-name">${product.name}</p>
                    <div class="add-success hidden-element">
                        <img class="check-icon" src="images/icons/check.png">
                        <p class="add-success-p">加入購物車</p>
                    </div>
                    <div class="product-price-row">
                        <div class="product-price">
                            <p class="discount-price">$${product.discount ? discountPrice : originPrice}</p>
                            <p class="origin-price">${product.discount ? "$"+originPrice : ""}</p>
                        </div>
                        <img class="add-to-cart" src="images/icons/cart.png">
                    </div>
                </div>
            </div>
        </a>
    </div>
    `
}

document.querySelector(".product-grid").innerHTML = html;

function loadCart() {
    const savedCart = localStorage.getItem("cart");
    cart = savedCart ? JSON.parse(savedCart) : [];
}

function updateCartCount() {
    const cartNumElement = document.querySelector('.cart-num');
    cartNumElement.textContent = cart.length;
}

window.addEventListener('DOMContentLoaded', () => {
    loadCart();         // 載入 localStorage 中的購物車
    updateCartCount();  // 顯示正確的數量
});



// const A = [{name: "A"}, {name: "B"}, {name: "C"}];
// A.forEach((p, i) => {
//   console.log(`第${i + 1}項：${p.name}`);
// });

// console.log("開始");
// setTimeout(() => {
//   console.log("2秒後執行");
// }, 5000);
// console.log("結束");

// let count = 0;
// const timer = setInterval(() => {
//   console.log(`第 ${++count} 次執行`);
//   if (count >= 5) clearInterval(timer);
// }, 1000);

// const timer = {
//   seconds: 0,
//   intervalId: null, // 儲存 setInterval 的 ID
//   start() {
//     this.intervalId = setInterval(() => {
//       this.seconds++;
//       console.log(this.seconds);
//     }, 1000);
//   },
//   stop() {
//     clearInterval(this.intervalId); // 正確停止定時器
//     this.intervalId = null;
//   },
//   reset() {
//     this.stop();
//     this.seconds = 0;
//   }
// };

// timer.start();

const timer = {
seconds: 0,
intervalId: null,
isRunning: false,

start() {
    if (this.isRunning) return; // 防止重複啟動
    this.isRunning = true;

    this.intervalId = setInterval(() => {
        this.seconds++;
        console.log(this.seconds);

    // 範例：自動停止在 10 秒
        if (this.seconds >= 10) {
            this.stop();
            console.log("⏹️ 自動停止");
        }
    }, 1000);
    return '⏯️ 已啟動';
},

stop() {
    if (!this.isRunning) return;
    clearInterval(this.intervalId);
    this.intervalId = null;
    this.isRunning = false;
},

reset() {
    this.stop();
    this.seconds = 0;
    console.log("🔄 已重設");
}
};
