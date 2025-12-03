/**
 * cart.js - Функционал корзины покупок
 */

document.addEventListener('DOMContentLoaded', function () {
    // Проверяем авторизацию
    if (!checkAuth()) return;

    // Инициализация корзины
    initializeCart();
    setupCartEventListeners();
    updateCartDisplay();
});

// Инициализация корзины
function initializeCart() {
    console.log("Cart initialized");
}

// Настройка обработчиков событий
function setupCartEventListeners() {
    // Кнопка оформления заказа
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', handleCheckout);
    }

    // Опции доставки
    const deliveryOptions = document.querySelectorAll('input[name="delivery"]');
    deliveryOptions.forEach(option => {
        option.addEventListener('change', updateOrderSummary);
    });

    // Кнопка выхода
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            if (confirm('Вы уверены, что хотите выйти?')) {
                logout();
            }
        });
    }
}

// Обновление отображения корзины
function updateCartDisplay() {
    const cart = getCart();
    const cartItemsContainer = document.getElementById('cartItems');

    if (!cartItemsContainer) return;

    if (cart.length === 0) {
        // Показываем состояние пустой корзины
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <h2>Ваша корзина пуста</h2>
                <p>Добавьте товары из каталога</p>
                <a href="catalog.html" class="btn btn-primary">Перейти в каталог</a>
            </div>
        `;

        // Деактивируем кнопку оформления заказа
        const checkoutBtn = document.getElementById('checkoutBtn');
        if (checkoutBtn) {
            checkoutBtn.disabled = true;
        }

        updateOrderSummary();
        return;
    }

    // Отображаем товары в корзине
    let cartHTML = '';
    let itemsTotal = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        itemsTotal += itemTotal;

        cartHTML += `
            <div class="cart-item-card" data-id="${item.id}">
                <div class="cart-item-image">
                    <i class="${item.icon || 'fas fa-spa'}"></i>
                </div>
                <div class="cart-item-details">
                    <h4 class="cart-item-title">${item.name}</h4>
                    <div class="cart-item-price">${item.price} ₽</div>
                </div>
                <div class="cart-item-controls">
                    <div class="quantity-control">
                        <button class="quantity-btn minus" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="quantity-btn plus" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                    <button class="remove-item" onclick="removeFromCart(${item.id})">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
    });

    cartItemsContainer.innerHTML = cartHTML;

    // Активируем кнопку оформления заказа
    const checkoutBtn = document.getElementById('checkoutBtn');
    if (checkoutBtn) {
        checkoutBtn.disabled = false;
    }

    updateOrderSummary(itemsTotal);
}

// Обновление итоговой суммы
function updateOrderSummary(itemsTotal = 0) {
    // Рассчитываем стоимость доставки
    const deliveryOption = document.querySelector('input[name="delivery"]:checked');
    let deliveryCost = 0;

    if (deliveryOption && deliveryOption.value === 'courier') {
        deliveryCost = 300;
    }

    // Рассчитываем общую сумму
    const orderTotal = itemsTotal + deliveryCost;

    // Обновляем элементы DOM
    const itemsCount = getCart().length;

    document.getElementById('itemsTotal').textContent = `${itemsTotal} ₽`;
    document.getElementById('deliveryCost').textContent = `${deliveryCost} ₽`;
    document.getElementById('orderTotal').textContent = `${orderTotal} ₽`;

    // Обновляем количество товаров в итоге
    const itemsTotalElement = document.querySelector('.summary-row:nth-child(1) span:first-child');
    if (itemsTotalElement) {
        itemsTotalElement.textContent = `Товары (${itemsCount})`;
    }
}

// Обновление количества товара
function updateQuantity(productId, change) {
    const cart = getCart();
    const itemIndex = cart.findIndex(item => item.id === productId);

    if (itemIndex === -1) return;

    const newQuantity = cart[itemIndex].quantity + change;

    if (newQuantity < 1) {
        // Удаляем товар, если количество стало 0
        cart.splice(itemIndex, 1);
        showNotification('Товар удален из корзины', 'success');
    } else {
        // Обновляем количество
        cart[itemIndex].quantity = newQuantity;
        showNotification('Количество товара изменено', 'success');
    }

    // Сохраняем обновленную корзину
    updateCart(cart);

    // Обновляем отображение
    updateCartDisplay();
}

// Удаление товара из корзины
function removeFromCart(productId) {
    if (!confirm('Удалить товар из корзины?')) return;

    const cart = getCart();
    const updatedCart = cart.filter(item => item.id !== productId);

    updateCart(updatedCart);
    showNotification('Товар удален из корзины', 'success');
    updateCartDisplay();
}

// Оформление заказа
function handleCheckout() {
    const cart = getCart();

    if (cart.length === 0) {
        showNotification('Добавьте товары в корзину', 'error');
        return;
    }

    // Получаем данные для заказа
    const deliveryOption = document.querySelector('input[name="delivery"]:checked');
    const deliveryMethod = deliveryOption.value;
    const deliveryText = deliveryMethod === 'courier' ? 'Курьерская доставка' : 'Самовывоз';

    // Рассчитываем итоговую сумму
    let itemsTotal = 0;
    cart.forEach(item => {
        itemsTotal += item.price * item.quantity;
    });

    const deliveryCost = deliveryMethod === 'courier' ? 300 : 0;
    const orderTotal = itemsTotal + deliveryCost;

    // Создаем заказ
    const order = {
        id: Date.now(),
        date: new Date().toISOString(),
        items: cart,
        delivery: deliveryText,
        itemsTotal: itemsTotal,
        deliveryCost: deliveryCost,
        total: orderTotal,
        status: 'processing'
    };

    // Добавляем заказ в историю
    if (addOrder(order)) {
        // Очищаем корзину
        updateCart([]);

        // Показываем подтверждение
        showNotification('Заказ успешно оформлен!', 'success');

        // Перенаправляем в личный кабинет
        setTimeout(() => {
            window.location.href = 'dashboard.html';
        }, 2000);
    } else {
        showNotification('Ошибка при оформлении заказа', 'error');
    }
}

document.addEventListener('DOMContentLoaded', function () {
    // Проверяем авторизацию - теперь перенаправляет на home.html
    if (!checkAuth()) return;

    // Остальной код...
});