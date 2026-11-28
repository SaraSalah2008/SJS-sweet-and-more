const CART_KEY = "sjs_cart";
const DELIVERY_FEE = 20;

const subtotalEl = document.getElementById("subtotal");
const deliveryEl = document.getElementById("delivery");
const grandTotalEl = document.getElementById("grand-total");
const checkoutForm = document.getElementById("checkout-form");

function updateOrderSummary() {
    const cart = JSON.parse(localStorage.getItem(CART_KEY)) || [];

    let subtotal = 0;
    cart.forEach(item => {
        subtotal += Number(item.price) * Number(item.quantity);
    });

    const grandTotal = cart.length > 0 ? subtotal + DELIVERY_FEE : 0;

    if (subtotalEl) subtotalEl.textContent = `${subtotal} ₪`;
    if (deliveryEl) deliveryEl.textContent = `${DELIVERY_FEE} ₪`;
    if (grandTotalEl) grandTotalEl.textContent = `${grandTotal} ₪`;

    return { cart, subtotal, grandTotal };
}

updateOrderSummary();

if (checkoutForm) {
    checkoutForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const { cart, grandTotal } = updateOrderSummary();

        if (cart.length === 0) {
            alert("سلة المشتريات فارغة! يرجى إضافة منتجات قبل تأكيد الطلب.");
            return;
        }

        const fullname = document.getElementById("fullname").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const city = document.getElementById("city").value.trim();
        const locationDesc = document.getElementById("location-desc").value.trim();

        if (!fullname || !phone || !city || !locationDesc) {    // مهم 
            alert("يرجى تعبئة جميع بيانات الزبون والعنوان.");
            return;
        }

        alert(
            `تم تأكيد طلبك بنجاح! \n` +
            `الاسم: ${fullname}\n` +
            `العنوان: ${city} - ${locationDesc}\n` +
            `المجموع الكلي (شامل التوصيل): ${grandTotal} ₪`
        );

        localStorage.removeItem(CART_KEY);
        checkoutForm.reset();
        updateOrderSummary();
    });
}