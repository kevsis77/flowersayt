/**
 * user.js - Работа с пользовательскими данными
 * Управление профилем, заказами, избранным
 */

// Получение данных текущего пользователя
function getUserProfile() {
    const user = JSON.parse(sessionStorage.getItem('flowerShopCurrentUser')) ||
        JSON.parse(localStorage.getItem('flowerShopCurrentUser'));
    return user;
}

// Обновление профиля пользователя
function updateProfile(updates) {
    const user = getUserProfile();
    if (!user) return null;

    // Обновляем данные пользователя
    const users = JSON.parse(localStorage.getItem('flowerShopUsers')) || [];
    const updatedUsers = users.map(u => {
        if (u.id === user.id) {
            return { ...u, ...updates };
        }
        return u;
    });

    // Сохраняем обновленных пользователей
    localStorage.setItem('flowerShopUsers', JSON.stringify(updatedUsers));

    // Обновляем текущего пользователя
    const updatedUser = { ...user, ...updates };
    sessionStorage.setItem('flowerShopCurrentUser', JSON.stringify(updatedUser));
    if (localStorage.getItem('flowerShopCurrentUser')) {
        localStorage.setItem('flowerShopCurrentUser', JSON.stringify(updatedUser));
    }

    return updatedUser;
}

// Получение истории заказов
function getOrderHistory() {
    const user = getUserProfile();
    return user ? user.orders || [] : [];
}

// Добавление заказа
function addOrder(order) {
    const user = getUserProfile();
    if (!user) return false;

    const users = JSON.parse(localStorage.getItem('flowerShopUsers')) || [];
    const updatedUsers = users.map(u => {
        if (u.id === user.id) {
            const newOrder = {
                ...order,
                id: Date.now(),
                date: new Date().toISOString(),
                status: 'processing'
            };
            return {
                ...u,
                orders: [...(u.orders || []), newOrder]
            };
        }
        return u;
    });

    localStorage.setItem('flowerShopUsers', JSON.stringify(updatedUsers));

    // Обновляем текущего пользователя
    const currentUser = updatedUsers.find(u => u.id === user.id);
    sessionStorage.setItem('flowerShopCurrentUser', JSON.stringify(currentUser));
    if (localStorage.getItem('flowerShopCurrentUser')) {
        localStorage.setItem('flowerShopCurrentUser', JSON.stringify(currentUser));
    }

    return true;
}

// Работа с избранным
function getFavorites() {
    const user = getUserProfile();
    return user ? user.favorites || [] : [];
}

function toggleFavorite(productId) {
    const user = getUserProfile();
    if (!user) return false;

    const users = JSON.parse(localStorage.getItem('flowerShopUsers')) || [];
    const updatedUsers = users.map(u => {
        if (u.id === user.id) {
            const favorites = u.favorites || [];
            const index = favorites.indexOf(productId);

            if (index > -1) {
                // Удаляем из избранного
                favorites.splice(index, 1);
            } else {
                // Добавляем в избранное
                favorites.push(productId);
            }

            return { ...u, favorites };
        }
        return u;
    });

    localStorage.setItem('flowerShopUsers', JSON.stringify(updatedUsers));

    // Обновляем текущего пользователя
    const currentUser = updatedUsers.find(u => u.id === user.id);
    sessionStorage.setItem('flowerShopCurrentUser', JSON.stringify(currentUser));
    if (localStorage.getItem('flowerShopCurrentUser')) {
        localStorageStorage.setItem('flowerShopCurrentUser', JSON.stringify(currentUser));
    }

    return true;
}

// Работа с корзиной
function getCart() {
    const user = getUserProfile();
    return user ? user.cart || [] : [];
}

function updateCart(cartItems) {
    const user = getUserProfile();
    if (!user) return false;

    const users = JSON.parse(localStorage.getItem('flowerShopUsers')) || [];
    const updatedUsers = users.map(u => {
        if (u.id === user.id) {
            return { ...u, cart: cartItems };
        }
        return u;
    });

    localStorage.setItem('flowerShopUsers', JSON.stringify(updatedUsers));

    // Обновляем текущего пользователя
    const currentUser = updatedUsers.find(u => u.id === user.id);
    sessionStorage.setItem('flowerShopCurrentUser', JSON.stringify(currentUser));
    if (localStorage.getItem('flowerShopCurrentUser')) {
        localStorage.setItem('flowerShopCurrentUser', JSON.stringify(currentUser));
    }

    return true;
}

// Проверка авторизации на других страницах
function checkAuth() {
    const user = getUserProfile();
    const currentPage = window.location.pathname.split('/').pop();

    // Определяем, какие страницы требуют авторизации
    const protectedPages = ['dashboard.html', 'cart.html'];

    // Если пользователь не авторизован и пытается получить доступ к защищенной странице
    if (!user && protectedPages.includes(currentPage)) {
        // Показываем уведомление
        if (typeof showNotification === 'function') {
            showNotification('Для доступа к этой странице необходимо войти в систему', 'warning');
        } else {
            alert('Для доступа к этой странице необходимо войти в систему');
        }

        // ПЕРЕНАПРАВЛЯЕМ НА ГЛАВНУЮ СТРАНИЦУ
        setTimeout(() => {
            window.location.href = 'home.html';
        }, 2000);
        return false;
    }

    return true;
}

// Отображение информации о пользователе в шапке
function displayUserInfo() {
    const user = getUserProfile();
    if (!user) return;

    // Находим элементы для отображения пользователя
    const userElements = document.querySelectorAll('.user-info, .user-name, .user-email');

    userElements.forEach(element => {
        if (element.classList.contains('user-name')) {
            element.textContent = user.name;
        } else if (element.classList.contains('user-email')) {
            element.textContent = user.email;
        }
    });
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function () {
    if (window.location.pathname.includes('dashboard.html') ||
        window.location.pathname.includes('catalog.html') ||
        window.location.pathname.includes('cart.html')) {

        if (!checkAuth()) return;
        displayUserInfo();
    }
});

// Экспорт функций
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        getUserProfile,
        updateProfile,
        getOrderHistory,
        addOrder,
        getFavorites,
        toggleFavorite,
        getCart,
        updateCart,
        checkAuth
    };
}