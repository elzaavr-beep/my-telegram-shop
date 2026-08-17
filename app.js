const products = [
    { id: 1, name: 'Гав', price: 35, desc: 'Цифровой товар' },
    { id: 2, name: 'Кря', price: 40, desc: 'Цифровой товар' },
    { id: 3, name: 'Мяу', price: 60, desc: 'Цифровой товар' }
];

const cart = [];

const productsEl = document.getElementById('products');
const cartItemsEl = document.getElementById('cart-items');
const totalEl = document.getElementById('total');
const checkoutBtn = document.getElementById('checkout');

function renderProducts() {
    productsEl.innerHTML = products.map(product => `
        <div class="card">
            <div class="product-top">
                <h2>${product.name}</h2>
                <span>$${product.price}</span>
            </div>
            <p>${product.desc}</p>
            <button data-id="${product.id}">Купить</button>
        </div>
    `).join('');
}

function renderCart() {
    if (cart.length === 0) {
        cartItemsEl.innerHTML = '<li>Корзина пуста</li>';
        totalEl.textContent = '$0';
        return;
    }

    const grouped = {};
    cart.forEach(item => {
        if (!grouped[item.id]) {
            grouped[item.id] = { ...item, qty: 0 };
        }
        grouped[item.id].qty += 1;
    });

    const items = Object.values(grouped);
    cartItemsEl.innerHTML = items.map(item => `
        <li>${item.name} × ${item.qty} — $${item.price * item.qty}</li>
    `).join('');

    const total = cart.reduce((sum, item) => sum + item.price, 0);
    totalEl.textContent = `$${total}`;
}

productsEl.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;

    const productId = Number(button.dataset.id);
    const product = products.find(item => item.id === productId);
    if (!product) return;

    cart.push(product);
    renderCart();
});

checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        alert('Корзина пуста');
        return;
    }

    const order = {
        items: cart.map(item => item.name),
        total: cart.reduce((sum, item) => sum + item.price, 0)
    };

    if (window.Telegram && window.Telegram.WebApp) {
        window.Telegram.WebApp.sendData(JSON.stringify(order));
    } else {
        alert('Заказ: ' + JSON.stringify(order));
    }

    cart.length = 0;
    renderCart();
});

renderProducts();
renderCart();