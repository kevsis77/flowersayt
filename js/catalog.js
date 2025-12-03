/**
 * catalog.js - Функционал каталога товаров
 */

document.addEventListener('DOMContentLoaded', function () {
    // Инициализация каталога (без проверки авторизации)
    initializeCatalog();
    setupCatalogEventListeners();
    loadProducts();
});

// Массив товаров
const products = [
    {
        id: 1,
        name: 'Букет "Романтика"',
        description: 'Идеальный подарок для любимой. 25 красных роз в красивой упаковке.',
        price: 3500,
        category: 'bouquet',
        icon: 'fas fa-heart',
        rating: 4.8,
        popular: true
    },
    {
        id: 2,
        name: 'Тюльпаны в коробке',
        description: 'Яркие тюльпаны в элегантной подарочной коробке. 15 штук.',
        price: 2200,
        category: 'bouquet',
        icon: 'fas fa-tulip',
        rating: 4.5,
        popular: true
    },
    {
        id: 3,
        name: 'Орхидея Фаленопсис',
        description: 'Нежная орхидея в горшке. Цветет 3-4 месяца.',
        price: 3200,
        category: 'pot',
        icon: 'fas fa-seedling',
        rating: 4.9,
        popular: true
    },
    {
        id: 4,
        name: 'Букет полевых цветов',
        description: 'Свежие полевые цветы в деревенском стиле.',
        price: 1800,
        category: 'bouquet',
        icon: 'fas fa-spa',
        rating: 4.3,
        popular: false
    },
    {
        id: 5,
        name: 'Композиция "Нежность"',
        description: 'Элегантная композиция из роз и эустом в корзине.',
        price: 4500,
        category: 'composition',
        icon: 'fas fa-gift',
        rating: 4.7,
        popular: true
    },
    {
        id: 6,
        name: 'Кактус в горшке',
        description: 'Стильный кактус в керамическом горшке. Не требует частого полива.',
        price: 1200,
        category: 'pot',
        icon: 'fas fa-tree',
        rating: 4.2,
        popular: false
    },
    {
        id: 7,
        name: 'Букет из 101 розы',
        description: 'Роскошный букет для особого случая.',
        price: 8500,
        category: 'rose',
        icon: 'fas fa-rose',
        rating: 5.0,
        popular: true
    },
    {
        id: 8,
        name: 'Гортензии в вазе',
        description: 'Пушистые гортензии в стеклянной вазе.',
        price: 2800,
        category: 'composition',
        icon: 'fas fa-leaf',
        rating: 4.6,
        popular: false
    }
];

// Инициализация каталога
function initializeCatalog() {
    console.log("Catalog initialized");
}

// Настройка обработчиков событий
function setupCatalogEventListeners() {
    // Поиск
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', filterProducts);
    }

    // Фильтры
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function () {
            // Убираем активный класс у всех кнопок
            filterButtons.forEach(b => b.classList.remove('active'));
            // Добавляем активный класс текущей кнопке
            this.classList.add('active');
            filterProducts();
        });
    });

    // Сортировка
    const sortSelect = document.getElementById('sortSelect');
    if (sortSelect) {
        sortSelect.addEventListener('change', filterProducts);
    }
}

// Загрузка товаров
function loadProducts() {
    const catalogGrid = document.getElementById('catalogGrid');
    if (!catalogGrid) return;

    displayProducts(products);
}

// Отображение товаров
function displayProducts(productsToShow) {
    const catalogGrid = document.getElementById('catalogGrid');
    if (!catalogGrid) return;

    if (productsToShow.length === 0) {
        catalogGrid.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1;">
                <i class="fas fa-search"></i>
                <h3>Товары не найдены</h3>
                <p>Попробуйте изменить параметры поиска</p>
            </div>
        `;
        return;
    }

    let productsHTML = '';

    productsToShow.forEach(product => {
        productsHTML += `
            <div class="product-card" data-category="${product.category}">
                <div class="product-image">
                    <i class="${product.icon}"></i>
                </div>
                <div class="product-info">
                    <h3 class="product-title">${product.name}</h3>
                    <p class="product-description">${product.description}</p>
                    
                    <div class="product-meta">
                        <div class="product-price">${product.price} ₽</div>
                        <div class="product-rating">
                            <i class="fas fa-star"></i>
                            <span>${product.rating}</span>
                        </div>
                    </div>
                    
                    <div class="product-actions">
                        <button class="btn btn-outline add-to-favorite" data-id="${product.id}">
                            <i class="fas fa-heart"></i> В избранное
                        </button>
                        <button class="btn btn-primary add-to-cart" data-id="${product.id}">
                            <i class="fas fa-shopping-cart"></i> В корзину
                        </button>
                    </div>
                </div>
            </div>
        `;
    });

    catalogGrid.innerHTML = productsHTML;

    // Добавляем обработчики для кнопок
    setupProductEventListeners();
}

// Фильтрация и сортировка товаров
function filterProducts() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const activeFilter = document.querySelector('.filter-btn.active').getAttribute('data-filter');
    const sortBy = document.getElementById('sortSelect').value;

    let filteredProducts = products.filter(product => {
        // Поиск
        const matchesSearch = product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm);

        // Фильтр по категории
        const matchesFilter = activeFilter === 'all' || product.category === activeFilter;

        return matchesSearch && matchesFilter;
    });

    // Сортировка
    filteredProducts.sort((a, b) => {
        switch (sortBy) {
            case 'price-asc':
                return a.price - b.price;
            case 'price-desc':
                return b.price - a.price;
            case 'name':
                return a.name.localeCompare(b.name);
            case 'popular':
            default:
                return (b.popular ? 1 : 0) - (a.popular ? 1 : 0) || b.rating - a.rating;
        }
    });

    displayProducts(filteredProducts);
}

// Настройка обработчиков для товаров
function setupProductEventListeners() {
    // Добавление в избранное
    document.querySelectorAll('.add-to-favorite').forEach(btn => {
        btn.addEventListener('click', function () {
            const productId = parseInt(this.getAttribute('data-id'));
            const product = products.find(p => p.id === productId);

            if (product) {
                if (toggleFavorite(productId)) {
                    showNotification(`${product.name} добавлен в избранное!`, 'success');

                    // Обновляем иконку кнопки
                    const icon = this.querySelector('i');
                    icon.classList.remove('far');
                    icon.classList.add('fas');

                    // Меняем текст кнопки
                    this.innerHTML = '<i class="fas fa-heart"></i> В избранном';
                    this.disabled = true;
                }
            }
        });
    });

    // В catalog.js в функции setupProductEventListeners или аналогичной
    function setupProductEventListeners() {
        // ...

        // Добавление в корзину
        document.querySelectorAll('.add-to-cart').forEach(btn => {
            btn.addEventListener('click', function () {
                const productId = parseInt(this.getAttribute('data-id'));
                const product = products.find(p => p.id === productId);

                if (product) {
                    // Проверяем авторизацию
                    const user = getUserProfile();
                    if (!user) {
                        showNotification('Для добавления в корзину необходимо войти в систему', 'error');
                        setTimeout(() => {
                            window.location.href = 'index.html';
                        }, 1500);
                        return;
                    }

                    // Если авторизован, добавляем
                    addToCart(product);
                    showNotification(`${product.name} добавлен в корзину!`, 'success');
                }
            });
        });
    }

    // Добавление в корзину
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', function () {
            const productId = parseInt(this.getAttribute('data-id'));
            const product = products.find(p => p.id === productId);

            if (product) {
                addToCart(product);
                showNotification(`${product.name} добавлен в корзину!`, 'success');

                // Анимация кнопки
                this.innerHTML = '<i class="fas fa-check"></i> Добавлено';
                this.disabled = true;

                setTimeout(() => {
                    this.innerHTML = '<i class="fas fa-shopping-cart"></i> В корзину';
                    this.disabled = false;
                }, 2000);
            }
        });
    });
}

// Добавление товара в корзину
function addToCart(product) {
    const user = getUserProfile();
    if (!user) return;

    const cart = getCart();

    // Проверяем, есть ли товар уже в корзине
    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
        // Увеличиваем количество
        existingItem.quantity += 1;
    } else {
        // Добавляем новый товар
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1,
            icon: product.icon
        });
    }

    // Сохраняем обновленную корзину
    updateCart(cart);
}

// Получение текущих избранных товаров
function getCurrentFavorites() {
    const user = getUserProfile();
    return user ? user.favorites || [] : [];
}

// Проверка, есть ли товар в избранном
function isFavorite(productId) {
    const favorites = getCurrentFavorites();
    return favorites.includes(productId);
}

document.addEventListener('DOMContentLoaded', function () {
    // КАТАЛОГ НЕ ТРЕБУЕТ АВТОРИЗАЦИИ ДЛЯ ПРОСМОТРА
    // Только для добавления в корзину нужно войти
    initializeCatalog();
    setupCatalogEventListeners();
    loadProducts();
});

// Добавление товара в корзину
function addToCart(product) {
    const user = getUserProfile();

    // Проверяем авторизацию
    if (!user) {
        showNotification('Для добавления в корзину необходимо войти в систему', 'warning');

        // Предлагаем войти или продолжить без регистрации
        if (confirm('Хотите войти в систему для добавления товара в корзину?')) {
            window.location.href = 'index.html';
        }
        return false;
    }

    // Если пользователь авторизован, добавляем товар
    const cart = getCart();

    // Проверяем, есть ли товар уже в корзине
    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1,
            icon: product.icon
        });
    }

    // Сохраняем обновленную корзину
    updateCart(cart);

    showNotification(`"${product.name}" добавлен в корзину!`, 'success');
    updateCartCount();

    return true;
}