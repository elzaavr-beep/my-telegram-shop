const cart = [];

function addToCart(productName, price) {
    cart.push({ name: productName, price });
    renderCart();
}

function renderCart() {
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');

    if (!cartItems || !cartTotal) return;

    if (cart.length === 0) {
        cartItems.innerHTML = '<li>Корзина пуста</li>';
        cartTotal.textContent = 'Итого: 0 сом';
        return;
    }

    const grouped = {};

    cart.forEach((item) => {
        if (!grouped[item.name]) {
            grouped[item.name] = { name: item.name, quantity: 0, price: item.price };
        }
        grouped[item.name].quantity += 1;
    });

    const items = Object.values(grouped);
    const total = cart.reduce((sum, item) => sum + item.price, 0);

    cartItems.innerHTML = items
        .map(
            (item) => `<li>${item.name} × ${item.quantity} — ${item.quantity * item.price} сом</li>`
        )
        .join('');

    cartTotal.textContent = `Итого: ${total} сом`;
}

function checkout() {
    if (cart.length === 0) {
        alert('Корзина пуста. Добавьте товар сначала.');
        return;
    }

    const total = cart.reduce((sum, item) => sum + item.price, 0);
    const productList = [...new Set(cart.map((item) => item.name))].join(', ');

    alert(`Заказ оформлен! Товары: ${productList}. Итого: ${total} сом.`);
    cart.length = 0;
    renderCart();
}

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.buy-btn').forEach((button) => {
        button.addEventListener('click', () => {
            addToCart(button.dataset.name, Number(button.dataset.price));
        });
    });

    const checkoutButton = document.getElementById('checkout-btn');
    if (checkoutButton) {
        checkoutButton.addEventListener('click', checkout);
    }
});