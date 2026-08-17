const cart = [];

function addToCart(productName, price) {
    cart.push({ name: productName, price });
    renderCart();
}

function removeFromCart(productName) {
    const index = cart.findIndex((item) => item.name === productName);
    if (index !== -1) {
        cart.splice(index, 1);
    }
    renderCart();
}

function clearCart() {
    cart.length = 0;
    renderCart();
}

function buildOrderText() {
    if (cart.length === 0) return '';

    const grouped = {};

    cart.forEach((item) => {
        if (!grouped[item.name]) {
            grouped[item.name] = { name: item.name, quantity: 0, price: item.price };
        }
        grouped[item.name].quantity += 1;
    });

    const lines = Object.values(grouped).map(
        (item) => `${item.name} — ${item.quantity} шт. (${item.quantity * item.price} сом)`
    );

    const total = cart.reduce((sum, item) => sum + item.price, 0);

    return `Новый заказ:\n${lines.join('\n')}\n\nИтого: ${total} сом`;
}

function renderCart() {
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    const cartCount = document.getElementById('cart-count');

    if (!cartItems || !cartTotal || !cartCount) return;

    if (cart.length === 0) {
        cartItems.innerHTML = '<li class="empty-cart">Пока пусто</li>';
        cartTotal.textContent = '0 сом';
        cartCount.textContent = '0';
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

    cartCount.textContent = String(cart.length);

    cartItems.innerHTML = items
        .map(
            (item) => `
                <li class="cart-item">
                    <span>${item.name} × ${item.quantity}</span>
                    <div class="cart-item-right">
                        <strong>${item.quantity * item.price} сом</strong>
                        <button class="remove-btn" data-name="${item.name}">×</button>
                    </div>
                </li>
            `
        )
        .join('');

    cartTotal.textContent = `${total} сом`;
}

function checkout() {
    if (cart.length === 0) {
        alert('Корзина пуста. Добавьте товар сначала.');
        return;
    }

    const orderText = encodeURIComponent(buildOrderText());
    const telegramUsername = 'durgerkingbot';
    const telegramLink = `https://t.me/${telegramUsername}?text=${orderText}`;

    window.open(telegramLink, '_blank');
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

    const clearCartButton = document.getElementById('clear-cart-btn');
    if (clearCartButton) {
        clearCartButton.addEventListener('click', clearCart);
    }

    document.getElementById('cart-items')?.addEventListener('click', (event) => {
        const target = event.target.closest('.remove-btn');
        if (!target) return;
        removeFromCart(target.dataset.name);
    });
});