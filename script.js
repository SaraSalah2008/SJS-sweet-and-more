let welcomeMessage = "اختار/ي مشروبك المفضل واستمتع/ي بلحظات منعشة";
document.querySelector("p#intro").innerText = welcomeMessage;

const CART_KEY = "sjs_cart";
const cartCountEl = document.querySelector(".cart-count");

// تحديث عداد السلة في الهيدر
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem(CART_KEY)) || [];
    let totalQty = 0;
    cart.forEach(item => {
        totalQty += item.quantity;
    });
    if (cartCountEl) {
        cartCountEl.textContent = totalQty;
    }
}

updateCartCount();

// عند الضغط على زر "أضف إلى سلة المشتريات"
const addButtons = document.querySelectorAll(".add-to-cart");

addButtons.forEach(button => {
    button.addEventListener("click", function () {
        const card = this.closest(".drink-card");
        const selectedRadio = card.querySelector('input[type="radio"]:checked');

        if (!selectedRadio) {
            alert("الرجاء اختيار حجم المشروب (Small / Medium / Large) أولاً");
            return;
        }

        const name = card.querySelector("h2").textContent.trim();
        const size = selectedRadio.value;
        const price = Number(selectedRadio.dataset.price);
        const image = card.querySelector("img").getAttribute("src");

        let cart = JSON.parse(localStorage.getItem(CART_KEY)) || [];
        const existingItem = cart.find(item => item.name === name && item.size === size);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                name: name,
                size: size,
                price: price,
                image: image,
                quantity: 1
            });
        }

        localStorage.setItem(CART_KEY, JSON.stringify(cart));
        updateCartCount();
    });
});