/**
 * dashboard.js - Функционал личного кабинета
 */

document.addEventListener('DOMContentLoaded', function () {
    // Проверяем авторизацию
    if (!checkAuth()) return;

    // Инициализация
    initializeDashboard();
    setupEventListeners();
    loadUserData();
});

// Инициализация дашборда
function initializeDashboard() {
    console.log("Dashboard initialized");

    // Загружаем данные пользователя
    const user = getUserProfile();
    if (user) {
        // Отображаем информацию о пользователе
        document.querySelectorAll('.user-name').forEach(el => {
            el.textContent = user.name;
        });

        document.querySelectorAll('.user-email').forEach(el => {
            el.textContent = user.email;
        });

        // Форматируем дату регистрации
        const memberSince = document.getElementById('memberSince');
        if (memberSince && user.createdAt) {
            const date = new Date(user.createdAt);
            memberSince.textContent = date.toLocaleDateString('ru-RU');
        }

        // Заполняем форму профиля
        fillProfileForm(user);
    }
}

// Настройка обработчиков событий
function setupEventListeners() {
    // Навигация по разделам
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const section = item.getAttribute('data-section');
            switchSection(section);

            // Обновляем активный элемент
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');
        });
    });

    // Сохранение профиля
    const profileForm = document.getElementById('profileForm');
    if (profileForm) {
        profileForm.addEventListener('submit', handleProfileSave);
    }

    // Выход из аккаунта
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            if (confirm('Вы уверены, что хотите выйти?')) {
                logout();
            }
        });
    }

    // Удаление аккаунта
    const deleteAccountBtn = document.getElementById('deleteAccountBtn');
    if (deleteAccountBtn) {
        deleteAccountBtn.addEventListener('click', handleDeleteAccount);
    }
}

// Переключение разделов
function switchSection(sectionId) {
    // Скрываем все разделы
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => {
        section.classList.remove('active');
    });

    // Показываем выбранный раздел
    const activeSection = document.getElementById(`${sectionId}Section`);
    if (activeSection) {
        activeSection.classList.add('active');

        // Загружаем данные для раздела
        switch (sectionId) {
            case 'orders':
                loadOrders();
                break;
            case 'favorites':
                loadFavorites();
                break;
            case 'cart':
                loadCart();
                break;
            case 'settings':
                loadSettings();
                break;
        }
    }
}

// Заполнение формы профиля
function fillProfileForm(user) {
    document.getElementById('profileName').value = user.name || '';
    document.getElementById('profileEmail').value = user.email || '';
    document.getElementById('profilePhone').value = user.phone || '';
    document.getElementById('profileAddress').value = user.address || '';
}

// Сохранение профиля
function handleProfileSave(e) {
    e.preventDefault();

    const updates = {
        name: document.getElementById('profileName').value.trim(),
        email: document.getElementById('profileEmail').value.trim(),
        phone: document.getElementById('profilePhone').value.trim(),
        address: document.getElementById('profileAddress').value.trim()
    };

    // Проверяем email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(updates.email)) {
        showNotification('Введите корректный email', 'error');
        return;
    }

    // Обновляем профиль
    const updatedUser = updateProfile(updates);
    if (updatedUser) {
        // Обновляем отображаемые данные
        document.querySelectorAll('.user-name').forEach(el => {
            el.textContent = updatedUser.name;
        });

        document.querySelectorAll('.user-email').forEach(el => {
            el.textContent = updatedUser.email;
        });

        showNotification('Профиль успешно обновлен!', 'success');
    } else {
        showNotification('Ошибка при обновлении профиля', 'error');
    }
}

// Загрузка заказов
function loadOrders() {
    const ordersList = document.getElementById('ordersList');
    if (!ordersList) return;

    const orders = getOrderHistory();

    if (orders.length === 0) {
        // Показываем состояние "пусто"
        return;
    }

    // Создаем HTML для заказов
    let ordersHTML = '';
    orders.forEach(order => {
        let itemsHTML = '';
        order.items?.forEach(item => {
            itemsHTML += `
                <div class="order-item">
                    <span>${item.name}</span>
                    <span>${item.quantity} × ${item.price} ₽</span>
                </div>
            `;
        });

        const statusClass = getStatusClass(order.status);
        const formattedDate = new Date(order.date).toLocaleDateString('ru-RU');

        ordersHTML += `
            <div class="order-card">
                <div class="order-header">
                    <div>
                        <span class="order-id">Заказ #${order.id}</span>
                        <span class="order-date"> от ${formattedDate}</span>
                    </div>
                    <span class="order-status ${statusClass}">${getStatusText(order.status)}</span>
                </div>
                <div class="order-items">
                    ${itemsHTML}
                </div>
                <div class="order-total">
                    Итого: ${order.total} ₽
                </div>
            </div>
        `;
    });

    ordersList.innerHTML = ordersHTML;
}

// Загрузка избранного
function loadFavorites() {
    const favoritesList = document.getElementById('favoritesList');
    if (!favoritesList) return;

    const favorites = getFavorites();

    if (favorites.length === 0) {
        // Показываем состояние "пусто"
        return;
    }

    // В реальном приложении здесь будет загрузка данных товаров
    // Для демо создаем заглушки
    const sampleProducts = [
        { id: 1, name: 'Букет роз', price: 2500, icon: 'fas fa-rose' },
        { id: 2, name: 'Композиция из тюльпанов', price: 1800, icon: 'fas fa-tulip' },
        { id: 3, name: 'Орхидея в горшке', price: 3200, icon: 'fas fa-seedling' }
    ];

    let favoritesHTML = '';
    sampleProducts.forEach(product => {
        favoritesHTML += `
            <div class="favorite-card">
                <i class="${product.icon}"></i>
                <h4>${product.name}</h4>
                <p>${product.price} ₽</p>
                <button class="remove-favorite" data-id="${product.id}">
                    <i class="fas fa-trash"></i> Удалить
                </button>
            </div>
        `;
    });

    favoritesList.innerHTML = favoritesHTML;

    // Добавляем обработчики удаления
    document.querySelectorAll('.remove-favorite').forEach(btn => {
        btn.addEventListener('click', function () {
            const productId = this.getAttribute('data-id');
            if (toggleFavorite(productId)) {
                loadFavorites();
                showNotification('Товар удален из избранного', 'success');
            }
        });
    });
}

// Загрузка корзины
function loadCart() {
    const cartContainer = document.getElementById('cartContainer');
    if (!cartContainer) return;

    const cart = getCart();

    if (cart.length === 0) {
        // Показываем состояние "пусто"
        return;
    }

    // В реальном приложении здесь будет загрузка данных товаров
    // Для демо создаем заглушки
    const sampleCart = [
        { id: 1, name: 'Букет "Романтика"', price: 3500, quantity: 1, icon: 'fas fa-heart' },
        { id: 2, name: 'Цветы в коробке', price: 4200, quantity: 2, icon: 'fas fa-gift' }
    ];

    let cartHTML = '';
    let total = 0;

    sampleCart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        cartHTML += `
            <div class="cart-item">
                <div class="cart-item-image">
                    <i class="${item.icon}"></i>
                </div>
                <div class="cart-item-info">
                    <h4 class="cart-item-name">${item.name}</h4>
                    <p class="cart-item-price">${item.price} ₽</p>
                </div>
                <div class="cart-item-actions">
                    <div class="quantity-control">
                        <button class="quantity-btn minus" data-id="${item.id}">-</button>
                        <span class="quantity">${item.quantity}</span>
                        <button class="quantity-btn plus" data-id="${item.id}">+</button>
                    </div>
                    <button class="remove-item" data-id="${item.id}">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
    });

    cartHTML += `
        <div class="cart-total">
            <h3>Итого: ${total} ₽</h3>
            <button class="btn btn-primary" style="margin-top: 15px;">
                <i class="fas fa-credit-card"></i> Оформить заказ
            </button>
        </div>
    `;

    cartContainer.innerHTML = cartHTML;

    // Добавляем обработчики для корзины
    setupCartEventListeners();
}

// Настройка обработчиков для корзины
function setupCartEventListeners() {
    // Удаление товара
    document.querySelectorAll('.remove-item').forEach(btn => {
        btn.addEventListener('click', function () {
            const productId = this.getAttribute('data-id');
            // В реальном приложении здесь будет удаление из корзины
            showNotification('Товар удален из корзины', 'success');
            setTimeout(() => loadCart(), 500);
        });
    });

    // Изменение количества
    document.querySelectorAll('.quantity-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            const productId = this.getAttribute('data-id');
            const isPlus = this.classList.contains('plus');
            // В реальном приложении здесь будет обновление количества
            showNotification('Количество изменено', 'success');
            setTimeout(() => loadCart(), 500);
        });
    });
}

// Загрузка настроек
function loadSettings() {
    // В реальном приложении здесь будет загрузка сохраненных настроек
    // Для демо просто инициализируем значения по умолчанию
}

// Удаление аккаунта
function handleDeleteAccount() {
    if (confirm('Вы уверены, что хотите удалить аккаунт? Это действие нельзя отменить.')) {
        const user = getUserProfile();
        if (!user) return;

        // Удаляем пользователя из хранилища
        const users = JSON.parse(localStorage.getItem('flowerShopUsers')) || [];
        const updatedUsers = users.filter(u => u.id !== user.id);
        localStorage.setItem('flowerShopUsers', JSON.stringify(updatedUsers));

        // Очищаем текущую сессию
        logout();

        showNotification('Аккаунт успешно удален', 'success');
    }
}

// Вспомогательные функции
function getStatusClass(status) {
    switch (status) {
        case 'processing': return 'status-processing';
        case 'delivered': return 'status-delivered';
        case 'cancelled': return 'status-cancelled';
        default: return 'status-processing';
    }
}

function getStatusText(status) {
    switch (status) {
        case 'processing': return 'В обработке';
        case 'delivered': return 'Доставлен';
        case 'cancelled': return 'Отменен';
        default: return 'В обработке';
    }
}

document.addEventListener('DOMContentLoaded', function () {
    // Проверяем авторизацию - теперь перенаправляет на home.html
    if (!checkAuth()) return;

    // Остальной код...
});