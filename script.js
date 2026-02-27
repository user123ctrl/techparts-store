/**
 * TechParts - متجر قطع غيار الكمبيوتر
 * JavaScript functionality
 */

// ==========================================
// بيانات المنتجات
// ==========================================
const products = [
    {
        id: 1,
        name: "NVIDIA RTX 4090 24GB",
        category: "gpu",
        price: 5500,
        oldPrice: 6000,
        image: "https://via.placeholder.com/300x200/0a192f/64ffda?text=RTX+4090",
        badge: "الأكثر مبيعاً"
    },
    {
        id: 2,
        name: "AMD Ryzen 9 7950X",
        category: "cpu",
        price: 2800,
        oldPrice: 3200,
        image: "https://via.placeholder.com/300x200/0a192f/64ffda?text=Ryzen+9",
        badge: "خصم"
    },
    {
        id: 3,
        name: "ASUS ROG STRIX Z790",
        category: "motherboard",
        price: 1800,
        oldPrice: null,
        image: "https://via.placeholder.com/300x200/0a192f/64ffda?text=Z790",
        badge: null
    },
    {
        id: 4,
        name: "Corsair 32GB DDR5 5600MHz",
        category: "ram",
        price: 850,
        oldPrice: 1000,
        image: "https://via.placeholder.com/300x200/0a192f/64ffda?text=DDR5+32GB",
        badge: "جديد"
    },
    {
        id: 5,
        name: "Samsung 990 Pro 2TB NVMe",
        category: "storage",
        price: 950,
        oldPrice: 1100,
        image: "https://via.placeholder.com/300x200/0a192f/64ffda?text=NVMe+2TB",
        badge: null
    },
    {
        id: 6,
        name: "Corsair RM1000x PSU",
        category: "psu",
        price: 750,
        oldPrice: null,
        image: "https://via.placeholder.com/300x200/0a192f/64ffda?text=RM1000x",
        badge: null
    },
    {
        id: 7,
        name: "AMD RX 7900 XTX 24GB",
        category: "gpu",
        price: 4200,
        oldPrice: 4800,
        image: "https://via.placeholder.com/300x200/0a192f/64ffda?text=RX+7900",
        badge: "خصم كبير"
    },
    {
        id: 8,
        name: "Intel Core i9-13900K",
        category: "cpu",
        price: 2600,
        oldPrice: 2900,
        image: "https://via.placeholder.com/300x200/0a192f/64ffda?text=i9-13900K",
        badge: null
    },
    {
        id: 9,
        name: "G.Skill Trident Z5 64GB",
        category: "ram",
        price: 1600,
        oldPrice: null,
        image: "https://via.placeholder.com/300x200/0a192f/64ffda?text=64GB+RAM",
        badge: "مميز"
    },
    {
        id: 10,
        name: "WD Black SN850X 4TB",
        category: "storage",
        price: 1800,
        oldPrice: 2000,
        image: "https://via.placeholder.com/300x200/0a192f/64ffda?text=SN850X",
        badge: null
    },
    {
        id: 11,
        name: "MSI MEG Z690 ACE",
        category: "motherboard",
        price: 2200,
        oldPrice: 2500,
        image: "https://via.placeholder.com/300x200/0a192f/64ffda?text=Z690+ACE",
        badge: "فاخر"
    },
    {
        id: 12,
        name: "be quiet! Dark Power Pro 12 1500W",
        category: "psu",
        price: 1200,
        oldPrice: null,
        image: "https://via.placeholder.com/300x200/0a192f/64ffda?text=1500W+PSU",
        badge: "طاقة عالية"
    }
];

// ==========================================
// حالة السلة
// ==========================================
let cart = JSON.parse(localStorage.getItem('techparts_cart')) || [];

// ==========================================
// عناصر DOM
// ==========================================
const productsGrid = document.getElementById('productsGrid');
const cartBtn = document.getElementById('cartBtn');
const cartModal = document.getElementById('cartModal');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const priceFilter = document.getElementById('priceFilter');
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const toast = document.getElementById('toast');
const checkoutBtn = document.getElementById('checkoutBtn');

// ==========================================
// تهيئة الصفحة
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    renderProducts(products);
    updateCartUI();
    setupEventListeners();
});

// ==========================================
// عرض المنتجات
// ==========================================
function renderProducts(productsToRender) {
    productsGrid.innerHTML = '';
    
    if (productsToRender.length === 0) {
        productsGrid.innerHTML = `
            <div class="no-results" style="grid-column: 1/-1; text-align: center; padding: 3rem;">
                <i class="fas fa-search" style="font-size: 3rem; color: var(--accent-color); margin-bottom: 1rem;"></i>
                <h3>لا توجد منتجات مطابقة</h3>
                <p>جرب البحث بكلمات مختلفة</p>
            </div>
        `;
        return;
    }
    
    productsToRender.forEach(product => {
        const card = createProductCard(product);
        productsGrid.appendChild(card);
    });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}" loading="lazy">
            ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
        </div>
        <div class="product-info">
            <div class="product-category">${getCategoryName(product.category)}</div>
            <h3 class="product-title">${product.name}</h3>
            <div class="product-price">
                ${product.oldPrice ? `<span class="old-price">${product.oldPrice} ريال</span>` : ''}
                ${product.price} ريال
            </div>
            <button class="add-to-cart" onclick="addToCart(${product.id})">
                <i class="fas fa-cart-plus"></i>
                إضافة للسلة
            </button>
        </div>
    `;
    return card;
}

function getCategoryName(category) {
    const categories = {
        gpu: 'كروت الشاشة',
        cpu: 'المعالجات',
        motherboard: 'اللوحات الأم',
        ram: 'الرامات',
        storage: 'التخزين',
        psu: 'مزودات الطاقة'
    };
    return categories[category] || category;
}

// ==========================================
// إدارة السلة
// ==========================================
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    saveCart();
    updateCartUI();
    showToast(`تم إضافة ${product.name} للسلة`);
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            updateCartUI();
        }
    }
}

function saveCart() {
    localStorage.setItem('techparts_cart', JSON.stringify(cart));
}

function updateCartUI() {
    // تحديث العدد
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // تحديث عناصر السلة
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="cart-empty">
                <i class="fas fa-shopping-cart"></i>
                <p>السلة فارغة</p>
            </div>
        `;
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">${item.price} ريال</div>
                </div>
                <div class="cart-item-quantity">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
                <button class="remove-item" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `).join('');
    }
    
    // تحديث المجموع
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = `${total} ريال`;
}

// ==========================================
// التصفية والبحث
// ==========================================
function filterProducts() {
    const searchTerm = searchInput.value.toLowerCase();
    const category = categoryFilter.value;
    const priceRange = priceFilter.value;
    
    let filtered = products.filter(product => {
        // البحث بالنص
        const matchesSearch = product.name.toLowerCase().includes(searchTerm);
        
        // تصفية القسم
        const matchesCategory = category === 'all' || product.category === category;
        
        // تصفية السعر
        let matchesPrice = true;
        if (priceRange !== 'all') {
            const [min, max] = priceRange.split('-').map(v => v === '5000+' ? 5000 : parseInt(v));
            if (priceRange === '5000+') {
                matchesPrice = product.price >= 5000;
            } else {
                matchesPrice = product.price >= min && product.price <= max;
            }
        }
        
        return matchesSearch && matchesCategory && matchesPrice;
    });
    
    renderProducts(filtered);
}

// ==========================================
// Event Listeners
// ==========================================
function setupEventListeners() {
    // فتح/إغلاق السلة
    cartBtn.addEventListener('click', () => {
        cartModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
    
    closeCart.addEventListener('click', closeCartModal);
    cartModal.addEventListener('click', (e) => {
        if (e.target === cartModal) closeCartModal();
    });
    
    // التصفية
    searchInput.addEventListener('input', filterProducts);
    categoryFilter.addEventListener('change', filterProducts);
    priceFilter.addEventListener('change', filterProducts);
    
    // القائمة المتنقلة
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
    
    // إغلاق القائمة عند النقر على رابط
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });
    
    // تصفية من الأقسام
    document.querySelectorAll('.category-card').forEach(card => {
        card.addEventListener('click', () => {
            const category = card.dataset.category;
            categoryFilter.value = category;
            filterProducts();
            document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
        });
    });
    
    // إتمام الشراء
    checkoutBtn.addEventListener('click', () => {
        if (cart.length > 0) {
            showToast('جاري تحويلك لصفحة الدفع...');
            setTimeout(() => {
                alert('شكراً لك! هذه نسخة تجريبية من المتجر.');
            }, 1000);
        } else {
            showToast('السلة فارغة!');
        }
    });
    
    // تأثير scroll على الـ navbar
    window.addEventListener('scroll', () => {
        const navbar = document.getElementById('navbar');
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.3)';
        } else {
            navbar.style.boxShadow = 'none';
        }
    });
}

function closeCartModal() {
    cartModal.classList.remove('active');
    document.body.style.overflow = '';
}

// ==========================================
// Toast Notification
// ==========================================
function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ==========================================
// تحسينات الأداء
// ==========================================
// Lazy loading للصور
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.remove('lazy');
                observer.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img').forEach(img => imageObserver.observe(img));
}
