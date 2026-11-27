const CART_KEY = "sjs_cart";

// جلب السلة من localStorage
function getCart() {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
}

// حفظ السلة في localStorage وإعادة عرضها
function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    renderCart();
}

// عرض محتويات السلة مرتبة تحت بعض
function renderCart() {
    const container = document.getElementById("cart-items-container");
    const totalEl = document.getElementById("cart-total");
    const cart = getCart();

    container.innerHTML = "";

    if (cart.length === 0) {
        container.innerHTML = "<p>سلة المشتريات فارغة حالياً.</p>";
        totalEl.textContent = "0 شيكل";
        return;
    }

    let total = 0;

    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        const itemDiv = document.createElement("div");
        itemDiv.className = "cart-item";
        itemDiv.innerHTML = `
            <img src="${item.image}" alt="${item.name}" style="width: 70px; height: 70px; object-fit: cover;">
            <div class="cart-item-info">
                <h3>${item.name}</h3>
                <p>الحجم: ${item.size} | السعر: ${item.price} ₪</p>
                <p>الكمية: ${item.quantity} (المجموع: ${itemTotal} ₪)</p>
            </div>
            <div class="cart-item-actions">
                <button onclick="changeQuantity(${index}, 1)">+</button>
                <button onclick="changeQuantity(${index}, -1)">-</button>
                <button onclick="removeItem(${index})">حذف</button>
            </div>
        `;
        container.appendChild(itemDiv);
    });

    totalEl.textContent = total + " شيكل";
}

// تغيير الكمية (+1 أو -1)
function changeQuantity(index, delta) {
    const cart = getCart();
    if (!cart[index]) return;

    cart[index].quantity += delta;
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    saveCart(cart);
}

// حذف عنصر معين من السلة
function removeItem(index) {
    const cart = getCart();
    cart.splice(index, 1);
    saveCart(cart);
}

// إفراغ السلة بالكامل (مربوطة بزر onclick="clearCart()" عند سجى)
function clearCart() {
    localStorage.removeItem(CART_KEY);
    renderCart();
}

// تشغيل العرض تلقائياً عند فتح الصفحة
renderCart();