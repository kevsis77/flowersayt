/**
 * auth.js - Авторизация и регистрация пользователей
 * Сохранение данных в localStorage
 */

// Инициализация хранилища при загрузке страницы
document.addEventListener('DOMContentLoaded', function () {
    initializeStorage();
    checkCurrentUser();
    setupEventListeners();
    console.log("Auth system initialized");
});

// Константы
const STORAGE_KEYS = {
    USERS: 'flowerShopUsers',
    CURRENT_USER: 'flowerShopCurrentUser',
    REMEMBER_ME: 'flowerShopRememberMe'
};

// Инициализация хранилища
function initializeStorage() {
    if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
        const initialUsers = [
            {
                id: 1,
                name: "Демо Пользователь",
                email: "demo@flowershop.com",
                username: "demo",
                password: "demo123", // В реальном приложении пароли должны быть хешированы!
                phone: "+7 (999) 123-45-67",
                address: "г. Москва, ул. Цветочная, д. 1",
                createdAt: new Date().toISOString(),
                lastLogin: null,
                orders: [],
                favorites: [],
                cart: []
            }
        ];
        localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(initialUsers));
        console.log("Initialized storage with demo user");
    }
}

// Проверка текущего пользователя
// Проверка текущего пользователя
function checkCurrentUser() {
    const currentUser = getCurrentUser();
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';

    // Если пользователь не авторизован и пытается получить доступ к защищенным страницам
    const protectedPages = ['dashboard.html', 'cart.html'];

    // Если пользователь не авторизован и пытается получить доступ к защищенной странице
    if (!currentUser && protectedPages.includes(currentPage)) {
        showNotification('Для доступа к этой странице необходимо войти в систему', 'warning');

        // ПЕРЕНАПРАВЛЯЕМ НА ГЛАВНУЮ, А НЕ НА ВХОД
        setTimeout(() => {
            window.location.href = 'home.html';
        }, 1500);
        return false;
    }

    // Если пользователь авторизован и находится на странице входа
    if (currentUser && currentPage === 'index.html') {
        // Перенаправляем на главную страницу
        setTimeout(() => {
            window.location.href = 'home.html';
        }, 500);
        return true;
    }

    return !!currentUser;
}

// Получение текущего пользователя
function getCurrentUser() {
    // Проверяем sessionStorage (для текущей сессии)
    let user = sessionStorage.getItem(STORAGE_KEYS.CURRENT_USER);

    // Если нет в sessionStorage, проверяем localStorage (запомнить меня)
    if (!user) {
        const rememberMe = localStorage.getItem(STORAGE_KEYS.REMEMBER_ME);
        if (rememberMe === 'true') {
            user = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
        }
    }

    return user ? JSON.parse(user) : null;
}

// Сохранение текущего пользователя
function setCurrentUser(user, remember = false) {
    const userData = JSON.stringify(user);
    sessionStorage.setItem(STORAGE_KEYS.CURRENT_USER, userData);

    if (remember) {
        localStorage.setItem(STORAGE_KEYS.CURRENT_USER, userData);
        localStorage.setItem(STORAGE_KEYS.REMEMBER_ME, 'true');
    } else {
        localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
        localStorage.setItem(STORAGE_KEYS.REMEMBER_ME, 'false');
    }
}

// Выход пользователя
function logout() {
    sessionStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    localStorage.removeItem(STORAGE_KEYS.REMEMBER_ME);
    window.location.href = 'index.html';
}

// Получение всех пользователей
function getUsers() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS)) || [];
}

// Сохранение пользователей
function saveUsers(users) {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
}

// Поиск пользователя по email или username
function findUser(identifier) {
    const users = getUsers();
    return users.find(user =>
        user.email === identifier || user.username === identifier
    );
}

// Проверка email
function emailExists(email) {
    const users = getUsers();
    return users.some(user => user.email === email);
}

// Проверка username
function usernameExists(username) {
    const users = getUsers();
    return users.some(user => user.username === username);
}

// Добавление нового пользователя
function addUser(userData) {
    const users = getUsers();
    const newUser = {
        id: Date.now(),
        ...userData,
        phone: '',
        address: '',
        createdAt: new Date().toISOString(),
        lastLogin: null,
        orders: [],
        favorites: [],
        cart: []
    };
    users.push(newUser);
    saveUsers(users);
    return newUser;
}

// Обновление данных пользователя
function updateUser(userId, updates) {
    const users = getUsers();
    const updatedUsers = users.map(user => {
        if (user.id === userId) {
            return { ...user, ...updates };
        }
        return user;
    });
    saveUsers(updatedUsers);

    // Обновляем текущего пользователя в sessionStorage если он активен
    const currentUser = getCurrentUser();
    if (currentUser && currentUser.id === userId) {
        const updatedUser = { ...currentUser, ...updates };
        setCurrentUser(updatedUser, localStorage.getItem(STORAGE_KEYS.REMEMBER_ME) === 'true');
    }
}

// Обновление времени последнего входа
function updateLastLogin(userId) {
    updateUser(userId, { lastLogin: new Date().toISOString() });
}

// Отображение уведомлений
function showNotification(message, type = 'success') {
    const notification = document.getElementById('notification');
    if (!notification) return;

    notification.textContent = message;
    notification.className = `notification ${type} show`;

    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Проверка силы пароля
function checkPasswordStrength(password) {
    let strength = 0;
    const bar = document.getElementById('passwordStrengthBar');
    if (!bar) return 0;

    if (password.length >= 6) strength += 25;
    if (password.length >= 8) strength += 25;
    if (/[A-Z]/.test(password)) strength += 25;
    if (/[0-9]/.test(password)) strength += 25;

    // Обновляем индикатор
    bar.style.width = `${strength}%`;

    if (strength < 50) {
        bar.style.backgroundColor = '#ff4444';
    } else if (strength < 75) {
        bar.style.backgroundColor = '#FFC107';
    } else {
        bar.style.backgroundColor = '#4CAF50';
    }

    return strength;
}

// Валидация формы входа
function validateLoginForm() {
    let isValid = true;
    const username = document.getElementById('loginUsername').value.trim();
    const password = document.getElementById('loginPassword').value.trim();

    // Сброс ошибок
    const errorElements = document.querySelectorAll('#loginForm .error-message');
    errorElements.forEach(el => {
        el.textContent = '';
        el.style.display = 'none';
    });

    const inputs = document.querySelectorAll('#loginForm input');
    inputs.forEach(input => input.classList.remove('error'));

    // Проверка имени пользователя/email
    if (!username) {
        document.getElementById('loginUsernameError').textContent = 'Введите email или имя пользователя';
        document.getElementById('loginUsernameError').style.display = 'block';
        document.getElementById('loginUsername').classList.add('error');
        isValid = false;
    }

    // Проверка пароля
    if (!password) {
        document.getElementById('loginPasswordError').textContent = 'Введите пароль';
        document.getElementById('loginPasswordError').style.display = 'block';
        document.getElementById('loginPassword').classList.add('error');
        isValid = false;
    }

    return isValid;
}

// Валидация формы регистрации
function validateRegisterForm() {
    let isValid = true;
    const name = document.getElementById('registerName').value.trim();
    const email = document.getElementById('registerEmail').value.trim();
    const username = document.getElementById('registerUsername').value.trim();
    const password = document.getElementById('registerPassword').value.trim();
    const confirmPassword = document.getElementById('registerConfirmPassword').value.trim();
    const agreeTerms = document.getElementById('agreeTerms').checked;

    // Сброс ошибок
    const errorElements = document.querySelectorAll('#registerForm .error-message');
    errorElements.forEach(el => {
        el.textContent = '';
        el.style.display = 'none';
    });

    const inputs = document.querySelectorAll('#registerForm input');
    inputs.forEach(input => input.classList.remove('error'));

    // Проверка имени
    if (!name) {
        document.getElementById('registerNameError').textContent = 'Введите ФИО';
        document.getElementById('registerNameError').style.display = 'block';
        document.getElementById('registerName').classList.add('error');
        isValid = false;
    }

    // Проверка email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
        document.getElementById('registerEmailError').textContent = 'Введите email';
        document.getElementById('registerEmailError').style.display = 'block';
        document.getElementById('registerEmail').classList.add('error');
        isValid = false;
    } else if (!emailRegex.test(email)) {
        document.getElementById('registerEmailError').textContent = 'Введите корректный email';
        document.getElementById('registerEmailError').style.display = 'block';
        document.getElementById('registerEmail').classList.add('error');
        isValid = false;
    } else if (emailExists(email)) {
        document.getElementById('registerEmailError').textContent = 'Email уже зарегистрирован';
        document.getElementById('registerEmailError').style.display = 'block';
        document.getElementById('registerEmail').classList.add('error');
        isValid = false;
    }

    // Проверка имени пользователя
    if (!username) {
        document.getElementById('registerUsernameError').textContent = 'Введите имя пользователя';
        document.getElementById('registerUsernameError').style.display = 'block';
        document.getElementById('registerUsername').classList.add('error');
        isValid = false;
    } else if (usernameExists(username)) {
        document.getElementById('registerUsernameError').textContent = 'Имя пользователя занято';
        document.getElementById('registerUsernameError').style.display = 'block';
        document.getElementById('registerUsername').classList.add('error');
        isValid = false;
    }

    // Проверка пароля
    if (!password) {
        document.getElementById('registerPasswordError').textContent = 'Введите пароль';
        document.getElementById('registerPasswordError').style.display = 'block';
        document.getElementById('registerPassword').classList.add('error');
        isValid = false;
    } else if (password.length < 6) {
        document.getElementById('registerPasswordError').textContent = 'Пароль должен содержать минимум 6 символов';
        document.getElementById('registerPasswordError').style.display = 'block';
        document.getElementById('registerPassword').classList.add('error');
        isValid = false;
    }

    // Проверка подтверждения пароля
    if (!confirmPassword) {
        document.getElementById('registerConfirmPasswordError').textContent = 'Подтвердите пароль';
        document.getElementById('registerConfirmPasswordError').style.display = 'block';
        document.getElementById('registerConfirmPassword').classList.add('error');
        isValid = false;
    } else if (password !== confirmPassword) {
        document.getElementById('registerConfirmPasswordError').textContent = 'Пароли не совпадают';
        document.getElementById('registerConfirmPasswordError').style.display = 'block';
        document.getElementById('registerConfirmPassword').classList.add('error');
        isValid = false;
    }

    // Проверка согласия с условиями
    if (!agreeTerms) {
        showNotification('Необходимо согласиться с условиями использования', 'error');
        isValid = false;
    }

    return isValid;
}

// Настройка обработчиков событий
function setupEventListeners() {
    // Элементы DOM
    const loginTab = document.getElementById('loginTab');
    const registerTab = document.getElementById('registerTab');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const toggleLink = document.getElementById('toggleLink');
    const forgotPasswordLink = document.getElementById('forgotPasswordLink');
    const registerPasswordInput = document.getElementById('registerPassword');
    const socialButtons = document.querySelectorAll('.social-btn');

    // Переключение табов
    if (loginTab && registerTab) {
        loginTab.addEventListener('click', () => switchToLogin());
        registerTab.addEventListener('click', () => switchToRegister());
    }

    // Переключение форм
    if (toggleLink) {
        toggleLink.addEventListener('click', (e) => {
            e.preventDefault();
            if (loginTab.classList.contains('active')) {
                switchToRegister();
            } else {
                switchToLogin();
            }
        });
    }

    // Восстановление пароля
    if (forgotPasswordLink) {
        forgotPasswordLink.addEventListener('click', (e) => {
            e.preventDefault();
            handleForgotPassword();
        });
    }

    // Проверка силы пароля
    if (registerPasswordInput) {
        registerPasswordInput.addEventListener('input', function () {
            checkPasswordStrength(this.value);
        });
    }

    // Отправка формы входа
    if (loginForm) {
        loginForm.addEventListener('submit', handleLoginSubmit);
    }

    // Отправка формы регистрации
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegisterSubmit);
    }

    // Социальные кнопки
    socialButtons.forEach(btn => {
        btn.addEventListener('click', handleSocialLogin);
    });
}

// Переключение на форму входа
function switchToLogin() {
    const loginTab = document.getElementById('loginTab');
    const registerTab = document.getElementById('registerTab');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const toggleText = document.getElementById('toggleText');

    if (!loginTab || !registerTab || !loginForm || !registerForm || !toggleText) return;

    loginTab.classList.add('active');
    registerTab.classList.remove('active');
    loginForm.style.display = 'block';
    registerForm.style.display = 'none';
    toggleText.innerHTML = 'Нет аккаунта? <a href="#" id="toggleLink">Зарегистрируйтесь</a>';

    // Обновляем обработчик
    const link = document.getElementById('toggleLink');
    if (link) {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            switchToRegister();
        });
    }
}

// Переключение на форму регистрации
function switchToRegister() {
    const loginTab = document.getElementById('loginTab');
    const registerTab = document.getElementById('registerTab');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const toggleText = document.getElementById('toggleText');

    if (!loginTab || !registerTab || !loginForm || !registerForm || !toggleText) return;

    registerTab.classList.add('active');
    loginTab.classList.remove('active');
    loginForm.style.display = 'none';
    registerForm.style.display = 'block';
    toggleText.innerHTML = 'Уже есть аккаунт? <a href="#" id="toggleLink">Войдите</a>';

    // Обновляем обработчик
    const link = document.getElementById('toggleLink');
    if (link) {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            switchToLogin();
        });
    }
}

// Обработка входа
function handleLoginSubmit(e) {
    e.preventDefault();

    if (!validateLoginForm()) {
        return;
    }

    const identifier = document.getElementById('loginUsername').value.trim();
    const password = document.getElementById('loginPassword').value.trim();
    const rememberMe = document.getElementById('rememberMe').checked;

    // Поиск пользователя
    const user = findUser(identifier);

    if (!user) {
        showNotification('Пользователь не найден. Проверьте email/имя пользователя.', 'error');
        document.getElementById('loginUsername').classList.add('error');
        return;
    }

    if (user.password !== password) {
        showNotification('Неверный пароль. Попробуйте снова.', 'error');
        document.getElementById('loginPassword').classList.add('error');
        return;
    }

    // Обновляем время последнего входа
    updateLastLogin(user.id);

    // Сохраняем пользователя
    setCurrentUser(user, rememberMe);

    // Показываем успешное сообщение
    showNotification(`Добро пожаловать, ${user.name}!`, 'success');

    // Перенаправляем в личный кабинет
    setTimeout(() => {
        window.location.href = 'dashboard.html';
    }, 1500);
}

// Обработка регистрации
function handleRegisterSubmit(e) {
    e.preventDefault();

    if (!validateRegisterForm()) {
        return;
    }

    const name = document.getElementById('registerName').value.trim();
    const email = document.getElementById('registerEmail').value.trim();
    const username = document.getElementById('registerUsername').value.trim();
    const password = document.getElementById('registerPassword').value.trim();

    // Создаем нового пользователя
    const newUser = addUser({
        name,
        email,
        username,
        password // В реальном приложении пароль должен быть хеширован!
    });

    // Сохраняем пользователя и авторизуем
    setCurrentUser(newUser, false);

    // Показываем успешное сообщение
    showNotification(`Аккаунт создан! Добро пожаловать, ${name}!`, 'success');

    // Перенаправляем в личный кабинет
    setTimeout(() => {
        window.location.href = 'dashboard.html';
    }, 1500);
}

// Восстановление пароля
function handleForgotPassword() {
    const email = prompt('Введите ваш email для восстановления пароля:');
    if (email) {
        const user = findUser(email);
        if (user) {
            // В реальном приложении здесь будет отправка email
            showNotification(`Ссылка для восстановления пароля отправлена на ${email}`, 'warning');
        } else {
            showNotification('Пользователь с таким email не найден', 'error');
        }
    }
}

// Социальный вход
function handleSocialLogin(e) {
    const platform = e.currentTarget.classList.contains('google') ? 'Google' : 'Facebook';
    showNotification(`Вход через ${platform} в разработке`, 'warning');
}

// Экспорт функций для использования в других файлах
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        getCurrentUser,
        setCurrentUser,
        logout,
        updateUser,
        getUsers
    };
}
