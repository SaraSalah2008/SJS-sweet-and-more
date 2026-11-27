const CART_KEY = "sjs_cart";

function updateCartCount() {
    const cartCountEl = document.querySelector(".cart-count");
    if (!cartCountEl) return;

    const cart = JSON.parse(localStorage.getItem(CART_KEY)) || [];
    let totalQty = 0;

    cart.forEach(item => {
        totalQty += item.quantity;
    });

    cartCountEl.textContent = totalQty;
}

updateCartCount();