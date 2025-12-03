/**
 * home.js - Главная страница цветочного магазина
 */

document.addEventListener('DOMContentLoaded', function () {
    // Инициализация главной страницы
    initializeHomePage();
    setupEventListeners();
    loadProducts();
    loadCategories();
    loadHitProducts();
    updateCartCount();
    updateUserInfo();
});

// Массив товаров для главной страницы
const homeProducts = [
    {
        id: 101,
        name: 'Букет "Королевские розы"',
        description: '51 красная роза премиум-класса в элегантной упаковке',
        price: 7500,
        oldPrice: 8500,
        category: 'rose',
        occasion: ['love', 'anniversary', 'birthday'],
        rating: 4.9,
        sales: 128,
        badge: 'hit',
        popular: true,
        icon: 'fas fa-crown'
    },
    {
        id: 102,
        name: 'Тюльпаны "Весенняя свежесть"',
        description: '25 ярких тюльпанов разных цветов в корзине',
        price: 3200,
        oldPrice: 3800,
        category: 'tulip',
        occasion: ['march8', 'spring', 'congratulations'],
        rating: 4.7,
        sales: 95,
        badge: 'sale',
        popular: true,
        icon: 'fas fa-tulip'
    },
    {
        id: 103,
        name: 'Орхидея "Белая нежность"',
        description: 'Белая орхидея фаленопсис в керамическом горшке',
        price: 2800,
        category: 'orchid',
        occasion: ['home', 'anniversary', 'thanks'],
        rating: 4.8,
        sales: 76,
        badge: 'new',
        popular: true,
        icon: 'fas fa-seedling'
    },
    {
        id: 104,
        name: 'Букет "Невеста"',
        description: 'Белые розы и лилии для особенного дня',
        price: 5200,
        category: 'wedding',
        occasion: ['wedding', 'love', 'romance'],
        rating: 4.9,
        sales: 63,
        badge: null,
        popular: true,
        icon: 'fas fa-ring'
    },
    {
        id: 105,
        name: 'Композиция "Новогоднее чудо"',
        description: 'Хвойные ветки, красные розы и декоративные элементы',
        price: 4500,
        category: 'new-year',
        occasion: ['new-year', 'winter', 'congratulations'],
        rating: 4.6,
        sales: 112,
        badge: 'hit',
        popular: true,
        icon: 'fas fa-tree'
    },
    {
        id: 106,
        name: 'Букет "Для мамы"',
        description: 'Нежные пионы и розовые розы в пастельных тонах',
        price: 3800,
        oldPrice: 4200,
        category: 'mother',
        occasion: ['march8', 'mother', 'thanks'],
        rating: 4.8,
        sales: 84,
        badge: 'sale',
        popular: true,
        icon: 'fas fa-heart'
    },
    {
        id: 107,
        name: 'Цветы в шляпной коробке',
        description: 'Модная композиция в стильной коробке',
        price: 4900,
        category: 'luxury',
        occasion: ['birthday', 'anniversary', 'luxury'],
        rating: 4.7,
        sales: 57,
        badge: 'new',
        popular: false,
        icon: 'fas fa-gift'
    },
    {
        id: 108,
        name: 'Букет полевых цветов',
        description: 'Свежие полевые цветы в деревенском стиле',
        price: 2200,
        category: 'field',
        occasion: ['summer', 'friendship', 'simple'],
        rating: 4.5,
        sales: 42,
        badge: null,
        popular: false,
        icon: 'fas fa-spa'
    }
];

// Категории для главной страницы
const categories = [
    {
        id: 'birthday',
        name: 'День рождения',
        description: 'Яркие и праздничные букеты',
        icon: 'fas fa-birthday-cake',
        color: '#FF6B6B'
    },
    {
        id: 'wedding',
        name: 'Свадьба',
        description: 'Элегантные свадебные композиции',
        icon: 'fas fa-ring',
        color: '#4ECDC4'
    },
    {
        id: 'love',
        name: 'Любовь и романтика',
        description: 'Нежные букеты для любимых',
        icon: 'fas fa-heart',
        color: '#FF9F43'
    },
    {
        id: 'new-year',
        name: 'Новый год',
        description: 'Праздничные новогодние композиции',
        icon: 'fas fa-tree',
        color: '#1DD1A1'
    },
    {
        id: 'march8',
        name: '8 марта',
        description: 'Весенние букеты к празднику',
        icon: 'fas fa-female',
        color: '#FF9FF3'
    },
    {
        id: 'anniversary',
        name: 'Юбилей',
        description: 'Торжественные композиции',
        icon: 'fas fa-glass-cheers',
        color: '#54A0FF'
    }
];

// Инициализация главной страницы
function initializeHomePage() {
    console.log("Home page initialized");

    // Проверяем авторизацию (но не перенаправляем)
    const user = getUserProfile();
    if (user) {
        console.log("User is logged in:", user.name);
    } else {
        console.log("User is not logged in");
    }
}

// Настройка обработчиков событий
function setupEventListeners() {
    // Переключение категорий
    const categoriesToggle = document.getElementById('categoriesToggle');
    const categoriesDropdown = document.getElementById('categoriesDropdown');

    if (categoriesToggle && categoriesDropdown) {
        categoriesToggle.addEventListener('click', function (e) {
            e.preventDefault();
            categoriesDropdown.classList.toggle('show');
        });

        // Закрытие при клике вне меню
        document.addEventListener('click', function (e) {
            if (!categoriesToggle.contains(e.target) && !categoriesDropdown.contains(e.target)) {
                categoriesDropdown.classList.remove('show');
            }
        });
    }

    // Сортировка товаров
    const sortButtons = document.querySelectorAll('.sort-btn');
    sortButtons.forEach(btn => {
        btn.addEventListener('click', function () {
            const sortType = this.getAttribute('data-sort');

            // Убираем активный класс у всех кнопок
            sortButtons.forEach(b => b.classList.remove('active'));
            // Добавляем активный класс текущей кнопке
            this.classList.add('active');

            // Сортируем товары
            sortProducts(sortType);
        });
    });

    // Кнопка "Показать еще"
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', loadMoreProducts);
    }

    // Закрытие модального окна
    const modalClose = document.getElementById('modalClose');
    if (modalClose) {
        modalClose.addEventListener('click', closeProductModal);
    }

    // Закрытие модального окна при клике вне его
    const modal = document.getElementById('productModal');
    if (modal) {
        modal.addEventListener('click', function (e) {
            if (e.target === modal) {
                closeProductModal();
            }
        });
    }

    // Кнопка выхода
    const logoutBtn = document.querySelector('.logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function (e) {
            e.preventDefault();
            logout();
        });
    }

    // Обновление корзины при изменениях
    window.addEventListener('storage', function (e) {
        if (e.key === 'flowerShopCurrentUser') {
            updateCartCount();
            updateUserInfo();
        }
    });
}

// Обновление информации о пользователе
function updateUserInfo() {
    const user = getUserProfile();
    const userNameElement = document.getElementById('userName');
    const userActionsElement = document.getElementById('userActions');

    if (userNameElement) {
        if (user) {
            userNameElement.textContent = user.name.split(' ')[0]; // Только имя
        } else {
            userNameElement.textContent = 'Гость';
        }
    }

    if (userActionsElement) {
        if (user) {
            userActionsElement.innerHTML = `
                <a href="dashboard.html" class="btn btn-small">
                    <i class="fas fa-user"></i> Кабинет
                </a>
                <button class="btn btn-outline btn-small logout-btn">
                    <i class="fas fa-sign-out-alt"></i> Выйти
                </button>
            `;

            // Добавляем обработчик для кнопки выхода
            const logoutBtn = userActionsElement.querySelector('.logout-btn');
            if (logoutBtn) {
                logoutBtn.addEventListener('click', function (e) {
                    e.preventDefault();
                    logout();
                });
            }
        } else {
            userActionsElement.innerHTML = `
                <a href="index.html" class="btn btn-small">
                    <i class="fas fa-sign-in-alt"></i> Войти
                </a>
                <a href="index.html" class="btn btn-outline btn-small">
                    <i class="fas fa-user-plus"></i> Регистрация
                </a>
            `;
        }
    }
}

// Обновление счетчика корзины
function updateCartCount() {
    const user = getUserProfile();
    const cartCountElements = document.querySelectorAll('.cart-count');

    let totalItems = 0;

    if (user && user.cart) {
        user.cart.forEach(item => {
            totalItems += item.quantity || 1;
        });
    }

    cartCountElements.forEach(element => {
        element.textContent = totalItems;
        if (totalItems > 0) {
            element.style.display = 'flex';
        } else {
            element.style.display = 'none';
        }
    });
}

// Загрузка товаров
function loadProducts() {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;

    displayProducts(homeProducts.slice(0, 8));
}

// Отображение товаров
function displayProducts(products) {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;

    if (products.length === 0) {
        productsGrid.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1;">
                <i class="fas fa-search"></i>
                <h3>Товары не найдены</h3>
                <p>Попробуйте изменить параметры сортировки</p>
            </div>
        `;
        return;
    }

    let productsHTML = '';

    products.forEach(product => {
        let badgeHTML = '';
        if (product.badge) {
            let badgeText = '';
            let badgeClass = '';

            switch (product.badge) {
                case 'new':
                    badgeText = 'Новинка';
                    badgeClass = 'badge-new';
                    break;
                case 'hit':
                    badgeText = 'Хит';
                    badgeClass = 'badge-hit';
                    break;
                case 'sale':
                    badgeText = 'Скидка';
                    badgeClass = 'badge-sale';
                    break;
            }

            badgeHTML = `<span class="product-badge ${badgeClass}">${badgeText}</span>`;
        }

        let priceHTML = '';
        if (product.oldPrice) {
            priceHTML = `
                <div class="current-price">${product.price} ₽</div>
                <div class="old-price">${product.oldPrice} ₽</div>
            `;
        } else {
            priceHTML = `<div class="current-price">${product.price} ₽</div>`;
        }

        // Генерация звезд рейтинга
        let starsHTML = '';
        const fullStars = Math.floor(product.rating);
        const hasHalfStar = product.rating % 1 >= 0.5;

        for (let i = 1; i <= 5; i++) {
            if (i <= fullStars) {
                starsHTML += '<i class="fas fa-star"></i>';
            } else if (i === fullStars + 1 && hasHalfStar) {
                starsHTML += '<i class="fas fa-star-half-alt"></i>';
            } else {
                starsHTML += '<i class="far fa-star"></i>';
            }
        }

        productsHTML += `
            <div class="product-card-home" data-id="${product.id}" data-category="${product.category}">
                ${badgeHTML}
                <div class="product-image-home">
                    <i class="${product.icon}"></i>
                </div>
                <div class="product-info-home">
                    <div class="product-category">${getCategoryName(product.category)}</div>
                    <h3 class="product-title-home">${product.name}</h3>
                    <p class="product-description-home">${product.description}</p>
                    
                    <div class="product-meta-home">
                        <div class="product-price-home">
                            ${priceHTML}
                        </div>
                        <div class="product-rating-home">
                            ${starsHTML}
                            <span>${product.rating}</span>
                        </div>
                    </div>
                    
                    <div class="product-actions-home">
                        <button class="btn btn-outline quick-view-btn" data-id="${product.id}">
                            <i class="fas fa-eye"></i> Быстрый просмотр
                        </button>
                        <button class="btn btn-primary add-to-cart-btn" data-id="${product.id}">
                            <i class="fas fa-cart-plus"></i> В корзину
                        </button>
                    </div>
                </div>
            </div>
        `;
    });

    productsGrid.innerHTML = productsHTML;

    // Добавляем обработчики для кнопок товаров
    setupProductEventListeners();
}

// Сортировка товаров
let currentSort = 'popular';
let displayedCount = 8;

function sortProducts(sortType) {
    currentSort = sortType;
    displayedCount = 8;

    let sortedProducts = [...homeProducts];

    switch (sortType) {
        case 'cheap':
            sortedProducts.sort((a, b) => a.price - b.price);
            break;
        case 'expensive':
            sortedProducts.sort((a, b) => b.price - a.price);
            break;
        case 'new':
            sortedProducts.sort((a, b) => (b.badge === 'new' ? 1 : 0) - (a.badge === 'new' ? 1 : 0));
            break;
        case 'rating':
            sortedProducts.sort((a, b) => b.rating - a.rating);
            break;
        case 'popular':
        default:
            sortedProducts.sort((a, b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0) || b.sales - a.sales);
    }

    displayProducts(sortedProducts.slice(0, displayedCount));

    // Обновляем кнопку "Показать еще"
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
        loadMoreBtn.style.display = sortedProducts.length > displayedCount ? 'block' : 'none';
    }
}

// Загрузка дополнительных товаров
function loadMoreProducts() {
    displayedCount += 4;

    let sortedProducts = [...homeProducts];

    switch (currentSort) {
        case 'cheap':
            sortedProducts.sort((a, b) => a.price - b.price);
            break;
        case 'expensive':
            sortedProducts.sort((a, b) => b.price - a.price);
            break;
        case 'new':
            sortedProducts.sort((a, b) => (b.badge === 'new' ? 1 : 0) - (a.badge === 'new' ? 1 : 0));
            break;
        case 'rating':
            sortedProducts.sort((a, b) => b.rating - a.rating);
            break;
        case 'popular':
        default:
            sortedProducts.sort((a, b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0) || b.sales - a.sales);
    }

    displayProducts(sortedProducts.slice(0, displayedCount));

    // Скрываем кнопку, если все товары загружены
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn && displayedCount >= sortedProducts.length) {
        loadMoreBtn.style.display = 'none';
    }
}

// Загрузка категорий
function loadCategories() {
    const categoriesGrid = document.getElementById('categoriesGrid');
    if (!categoriesGrid) return;

    let categoriesHTML = '';

    categories.forEach(category => {
        categoriesHTML += `
            <a href="catalog.html?category=${category.id}" class="category-card" style="background: linear-gradient(135deg, ${category.color}, ${adjustColor(category.color, -20)})">
                <div class="category-icon">
                    <i class="${category.icon}"></i>
                </div>
                <h3>${category.name}</h3>
                <p>${category.description}</p>
            </a>
        `;
    });

    categoriesGrid.innerHTML = categoriesHTML;
}

// Загрузка хитов продаж
function loadHitProducts() {
    const hitProductsContainer = document.getElementById('hitProducts');
    if (!hitProductsContainer) return;

    // Берем топ-3 товара по продажам
    const topProducts = [...homeProducts]
        .sort((a, b) => b.sales - a.sales)
        .slice(0, 3);

    let hitProductsHTML = '';

    topProducts.forEach((product, index) => {
        hitProductsHTML += `
            <div class="hit-card">
                <div class="hit-rank">#${index + 1}</div>
                <div class="hit-info">
                    <h4>${product.name}</h4>
                    <p>${product.description}</p>
                    <div class="hit-stats">
                        <div class="hit-stat">
                            <i class="fas fa-shopping-cart"></i>
                            <span>${product.sales} продаж</span>
                        </div>
                        <div class="hit-stat">
                            <i class="fas fa-star"></i>
                            <span>${product.rating}/5</span>
                        </div>
                        <div class="hit-stat">
                            <i class="fas fa-tag"></i>
                            <span>${product.price} ₽</span>
                        </div>
                    </div>
                    <button class="btn btn-primary add-to-cart-btn" data-id="${product.id}" style="margin-top: 15px;">
                        <i class="fas fa-cart-plus"></i> Добавить в корзину
                    </button>
                </div>
            </div>
        `;
    });

    hitProductsContainer.innerHTML = hitProductsHTML;

    // Добавляем обработчики для кнопок в хитах
    document.querySelectorAll('#hitProducts .add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            const productId = parseInt(this.getAttribute('data-id'));
            addProductToCart(productId);
        });
    });
}

// Настройка обработчиков для товаров
function setupProductEventListeners() {
    // Быстрый просмотр
    document.querySelectorAll('.quick-view-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            const productId = parseInt(this.getAttribute('data-id'));
            showProductModal(productId);
        });
    });

    // Добавление в корзину
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            const productId = parseInt(this.getAttribute('data-id'));
            addProductToCart(productId);
        });
    });

    // Клик по карточке товара (кроме кнопок)
    document.querySelectorAll('.product-card-home').forEach(card => {
        card.addEventListener('click', function (e) {
            if (!e.target.closest('button')) {
                const productId = parseInt(this.getAttribute('data-id'));
                showProductModal(productId);
            }
        });
    });
}

// Показать модальное окно товара
function showProductModal(productId) {
    const product = homeProducts.find(p => p.id === productId);
    if (!product) return;

    const modal = document.getElementById('productModal');
    const modalBody = document.getElementById('modalBody');

    if (!modal || !modalBody) return;

    // Генерация звезд рейтинга
    let starsHTML = '';
    const fullStars = Math.floor(product.rating);
    const hasHalfStar = product.rating % 1 >= 0.5;

    for (let i = 1; i <= 5; i++) {
        if (i <= fullStars) {
            starsHTML += '<i class="fas fa-star"></i>';
        } else if (i === fullStars + 1 && hasHalfStar) {
            starsHTML += '<i class="fas fa-star-half-alt"></i>';
        } else {
            starsHTML += '<i class="far fa-star"></i>';
        }
    }

    let priceHTML = '';
    if (product.oldPrice) {
        const discount = Math.round((1 - product.price / product.oldPrice) * 100);
        priceHTML = `
            <div class="product-price-modal">
                <div class="current-price-large">${product.price} ₽</div>
                <div class="old-price-large">${product.oldPrice} ₽</div>
                <div class="discount-badge">-${discount}%</div>
            </div>
        `;
    } else {
        priceHTML = `<div class="current-price-large">${product.price} ₽</div>`;
    }

    // Подходящие случаи
    let occasionsHTML = '';
    if (product.occasion && product.occasion.length > 0) {
        occasionsHTML = `
            <div class="product-occasions">
                <h4>Подходит для:</h4>
                <div class="occasion-tags">
                    ${product.occasion.map(occasion => `
                        <span class="occasion-tag">${getOccasionName(occasion)}</span>
                    `).join('')}
                </div>
            </div>
        `;
    }

    modalBody.innerHTML = `
        <div class="modal-product">
            <div class="modal-product-image">
                <i class="${product.icon}"></i>
            </div>
            <div class="modal-product-info">
                <h2>${product.name}</h2>
                <div class="product-category-modal">${getCategoryName(product.category)}</div>
                
                <div class="product-rating-modal">
                    ${starsHTML}
                    <span>${product.rating} (${product.sales} продаж)</span>
                </div>
                
                <p class="product-description-modal">${product.description}</p>
                
                ${occasionsHTML}
                
                ${priceHTML}
                
                <div class="modal-actions">
                    <button class="btn btn-outline btn-large" id="closeModalBtn">
                        <i class="fas fa-times"></i> Закрыть
                    </button>
                    <button class="btn btn-primary btn-large" id="addToCartModalBtn" data-id="${product.id}">
                        <i class="fas fa-cart-plus"></i> Добавить в корзину
                    </button>
                </div>
            </div>
        </div>
    `;

    modal.classList.add('show');

    // Добавляем стили для модального окна
    const style = document.createElement('style');
    style.textContent = `
        .modal-product {
            display: grid;
            grid-template-columns: 1fr 2fr;
            gap: 40px;
        }
        
        .modal-product-image {
            background: linear-gradient(45deg, #FFE699, #FFC107);
            border-radius: 15px;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-size: 6rem;
            padding: 40px;
        }
        
        .modal-product-info h2 {
            font-size: 2rem;
            margin-bottom: 10px;
            color: var(--text-dark);
        }
        
        .product-category-modal {
            color: var(--primary-yellow);
            font-weight: 600;
            margin-bottom: 15px;
            text-transform: uppercase;
            letter-spacing: 1px;
        }
        
        .product-rating-modal {
            display: flex;
            align-items: center;
            gap: 10px;
            margin-bottom: 20px;
            color: var(--text-medium);
        }
        
        .product-rating-modal i {
            color: #FFC107;
        }
        
        .product-description-modal {
            color: var(--text-dark);
            line-height: 1.6;
            margin-bottom: 25px;
            font-size: 1.1rem;
        }
        
        .product-occasions {
            margin-bottom: 25px;
        }
        
        .product-occasions h4 {
            margin-bottom: 10px;
            color: var(--text-dark);
        }
        
        .occasion-tags {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
        }
        
        .occasion-tag {
            background-color: #FFF9E6;
            color: var(--primary-yellow);
            padding: 5px 12px;
            border-radius: 15px;
            font-size: 0.9rem;
            font-weight: 500;
        }
        
        .product-price-modal {
            display: flex;
            align-items: center;
            gap: 15px;
            margin: 25px 0;
        }
        
        .current-price-large {
            font-size: 2.5rem;
            font-weight: 700;
            color: var(--primary-yellow);
        }
        
        .old-price-large {
            font-size: 1.5rem;
            color: var(--text-light);
            text-decoration: line-through;
        }
        
        .discount-badge {
            background-color: var(--error-color);
            color: white;
            padding: 5px 10px;
            border-radius: 5px;
            font-weight: 600;
        }
        
        .modal-actions {
            display: flex;
            gap: 15px;
            margin-top: 30px;
        }
        
        @media (max-width: 768px) {
            .modal-product {
                grid-template-columns: 1fr;
            }
            
            .modal-product-image {
                font-size: 4rem;
                padding: 30px;
            }
            
            .modal-actions {
                flex-direction: column;
            }
        }
    `;

    document.head.appendChild(style);

    // Обработчики для кнопок в модальном окне
    document.getElementById('closeModalBtn').addEventListener('click', closeProductModal);
    document.getElementById('addToCartModalBtn').addEventListener('click', function () {
        const productId = parseInt(this.getAttribute('data-id'));
        addProductToCart(productId);
        closeProductModal();
    });
}

// Закрыть модальное окно
function closeProductModal() {
    const modal = document.getElementById('productModal');
    if (modal) {
        modal.classList.remove('show');
    }
}

// Добавить товар в корзину
function addProductToCart(productId) {
    const product = homeProducts.find(p => p.id === productId);
    if (!product) return;

    const user = getUserProfile();

    if (!user) {
        showNotification('Для добавления в корзину необходимо войти в систему', 'error');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
        return;
    }

    // Получаем текущую корзину пользователя
    const cart = getCart();

    // Проверяем, есть ли товар уже в корзине
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        // Увеличиваем количество
        existingItem.quantity += 1;
        showNotification(`Количество "${product.name}" увеличено в корзине`, 'success');
    } else {
        // Добавляем новый товар
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1,
            icon: product.icon,
            category: product.category
        });
        showNotification(`"${product.name}" добавлен в корзину`, 'success');
    }

    // Сохраняем обновленную корзину
    updateCart(cart);

    // Обновляем счетчик корзины
    updateCartCount();
}

// Вспомогательные функции
function getCategoryName(categoryId) {
    const categoryNames = {
        'rose': 'Розы',
        'tulip': 'Тюльпаны',
        'orchid': 'Орхидеи',
        'wedding': 'Свадебные',
        'new-year': 'Новогодние',
        'mother': 'Для мамы',
        'luxury': 'Премиум',
        'field': 'Полевые'
    };

    return categoryNames[categoryId] || categoryId;
}

function getOccasionName(occasionId) {
    const occasionNames = {
        'love': 'Любовь',
        'anniversary': 'Юбилей',
        'birthday': 'День рождения',
        'march8': '8 марта',
        'spring': 'Весна',
        'congratulations': 'Поздравления',
        'home': 'Для дома',
        'thanks': 'Благодарность',
        'wedding': 'Свадьба',
        'romance': 'Романтика',
        'winter': 'Зима',
        'mother': 'Для мамы',
        'luxury': 'Премиум',
        'summer': 'Лето',
        'friendship': 'Дружба',
        'simple': 'Простой подарок'
    };

    return occasionNames[occasionId] || occasionId;
}

function adjustColor(color, amount) {
    let usePound = false;

    if (color[0] === "#") {
        color = color.slice(1);
        usePound = true;
    }

    const num = parseInt(color, 16);
    let r = (num >> 16) + amount;
    let g = ((num >> 8) & 0x00FF) + amount;
    let b = (num & 0x0000FF) + amount;

    r = Math.min(Math.max(0, r), 255);
    g = Math.min(Math.max(0, g), 255);
    b = Math.min(Math.max(0, b), 255);

    return (usePound ? "#" : "") + (b | (g << 8) | (r << 16)).toString(16).padStart(6, '0');
}