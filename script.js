// بيانات التطبيق
const appData = {
    user: null,
    isLoggedIn: false,
    isAdmin: false,
    currentPage: 'main',
    currentSection: 'main',
    menuItems: [
        {
            id: 1,
            name: "سمك مشوي",
            description: "سمك طازج مشوي على الفحم مع الأرز البحري",
            price: 35,
            category: "seafood",
            image: "assets/fish-grilled.jpg"
        },
        {
            id: 2,
            name: "سمك مقلي",
            description: "سمك طازج مقلي مع البطاطس والسلطة",
            price: 30,
            category: "seafood",
            image: "assets/fish-fried.jpg"
        },
        {
            id: 3,
            name: "فلافل عائلية",
            description: "20 قطعة فلافل مع الخبز والسلطات",
            price: 25,
            category: "falafel",
            image: "assets/falafel-family.jpg"
        },
        {
            id: 4,
            name: "فلافل صغيرة",
            description: "10 قطع فلافل مع الخبز والسلطات",
            price: 15,
            category: "falafel",
            image: "assets/falafel-small.jpg"
        },
        {
            id: 5,
            name: "برجر بحري",
            description: "برجر سمك مع الخضار والصلصة الخاصة",
            price: 20,
            category: "cafeteria",
            image: "assets/seafood-burger.jpg"
        },
        {
            id: 6,
            name: "ساندوتش فلافل",
            description: "ساندوتش فلافل مع الطحينة والسلطة",
            price: 8,
            category: "cafeteria",
            image: "assets/falafel-sandwich.jpg"
        }
    ],
    orders: [
        {
            id: 1001,
            items: [
                { name: "سمك مشوي", quantity: 1, price: 35 },
                { name: "أرز بحري", quantity: 1, price: 10 }
            ],
            total: 45,
            status: "completed",
            date: "2023-10-15",
            address: "صنعاء - حدة"
        },
        {
            id: 1002,
            items: [
                { name: "فلافل عائلية", quantity: 1, price: 25 },
                { name: "شبس", quantity: 2, price: 8 }
            ],
            total: 41,
            status: "processing",
            date: "2023-10-16",
            address: "صنعاء - التحرير"
        },
        {
            id: 1003,
            items: [
                { name: "برجر بحري", quantity: 2, price: 20 },
                { name: "بطاطس", quantity: 1, price: 7 }
            ],
            total: 47,
            status: "delivering",
            date: "2023-10-17",
            address: "صنعاء - السبعين"
        }
    ],
    admins: [
        {
            id: 1,
            name: "مدير النظام",
            email: "admin@ahmed.com",
            password: "1234",
            role: "super_admin",
            lastLogin: "2023-10-20 15:30:25"
        },
        {
            id: 2,
            name: "بسام",
            email: "bassam@a.com",
            password: "123",
            role: "content_admin",
            lastLogin: "2023-10-19 10:15:42"
        },
        {
            id: 3,
            name: "يحيى",
            email: "yahya@y.com",
            password: "123",
            role: "orders_admin",
            lastLogin: "2023-10-18 14:20:35"
        }
    ]
};

// عناصر DOM
const loginContainer = document.getElementById('login-container');
const registerContainer = document.getElementById('register-container');
const userApp = document.getElementById('user-app');
const showRegisterBtn = document.getElementById('show-register');
const showLoginBtn = document.getElementById('show-login');
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const passwordToggles = document.querySelectorAll('.toggle-icon');
const navItems = document.querySelectorAll('.nav-item');
const contentSections = document.querySelectorAll('.content-section');
const logoutUserBtn = document.getElementById('logout-user');
const logoutAccountBtn = document.getElementById('logout-account');
const showPaymentBtn = document.getElementById('show-payment');
const chargeAccountBtn = document.getElementById('charge-account');
const paymentForm = document.getElementById('payment-form');
const categoryTabs = document.querySelectorAll('.category-tab');
const menuItemsContainer = document.querySelector('.menu-items');
const orderListContainer = document.querySelector('.order-list');

// التبديل بين تسجيل الدخول والتسجيل
showRegisterBtn.addEventListener('click', function(e) {
    e.preventDefault();
    loginContainer.style.display = 'none';
    registerContainer.style.display = 'block';
});

showLoginBtn.addEventListener('click', function(e) {
    e.preventDefault();
    registerContainer.style.display = 'none';
    loginContainer.style.display = 'block';
});

// إظهار/إخفاء كلمة المرور
passwordToggles.forEach(toggle => {
    toggle.addEventListener('click', function() {
        const input = this.parentElement.querySelector('input');
        if (input.type === 'password') {
            input.type = 'text';
            this.innerHTML = '<i class="far fa-eye-slash"></i>';
        } else {
            input.type = 'password';
            this.innerHTML = '<i class="far fa-eye"></i>';
        }
    });
});

// تسجيل الدخول
loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    
    // التحقق من بيانات المدير
    const admin = appData.admins.find(admin => admin.email === email && admin.password === password);
    
    if (admin) {
        // تسجيل دخول المدير
        appData.isLoggedIn = true;
        appData.isAdmin = true;
        appData.user = admin;
        
        // تحديث وقت الدخول
        admin.lastLogin = new Date().toLocaleString('ar-YE');
        
        // الانتقال إلى لوحة التحكم
        window.location.href = 'admin.html';
    } else {
        // محاكاة تسجيل دخول المستخدم العادي
        appData.isLoggedIn = true;
        appData.isAdmin = false;
        appData.user = { 
            name: 'أحمد', 
            email: email,
            phone: '0551234567',
            balance: 45
        };
        
        loginContainer.style.display = 'none';
        userApp.style.display = 'block';
        
        // تحديث واجهة المستخدم
        updateUserUI();
    }
});

// إنشاء حساب
registerForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('register-name').value;
    const email = document.getElementById('register-email').value;
    const phone = document.getElementById('register-phone').value;
    const password = document.getElementById('register-password').value;
    
    // محاكاة عملية التسجيل
    appData.isLoggedIn = true;
    appData.isAdmin = false;
    appData.user = { 
        name: name, 
        email: email,
        phone: phone,
        balance: 0
    };
    
    registerContainer.style.display = 'none';
    userApp.style.display = 'block';
    
    // تحديث واجهة المستخدم
    updateUserUI();
});

// تسجيل الخروج
function logout() {
    appData.isLoggedIn = false;
    appData.isAdmin = false;
    appData.user = null;
    
    userApp.style.display = 'none';
    loginContainer.style.display = 'block';
    
    // إعادة تعيين حقول التسجيل
    document.getElementById('login-email').value = '';
    document.getElementById('login-password').value = '';
}

if (logoutUserBtn) logoutUserBtn.addEventListener('click', logout);
if (logoutAccountBtn) logoutAccountBtn.addEventListener('click', logout);

// تحديث واجهة المستخدم
function updateUserUI() {
    if (appData.user) {
        document.getElementById('user-display-name').textContent = appData.user.name;
        document.getElementById('user-full-name').textContent = appData.user.name;
        document.getElementById('account-name').textContent = appData.user.name;
        document.getElementById('account-email').textContent = appData.user.email;
        document.getElementById('account-phone').textContent = appData.user.phone;
        document.getElementById('user-balance').textContent = appData.user.balance;
        document.getElementById('account-balance').textContent = appData.user.balance;
        
        updateGreeting();
        loadMenuItems('all');
        loadOrders();
    }
}

// تحديث التحية حسب الوقت
function updateGreeting() {
    const hour = new Date().getHours();
    const greetingElement = document.getElementById('greeting-text');
    
    if (hour >= 5 && hour < 12) {
        greetingElement.innerHTML = '<i class="fas fa-sun"></i> صباح الخير';
    } else if (hour >= 12 && hour < 18) {
        greetingElement.innerHTML = '<i class="fas fa-sun"></i> مساء الخير';
    } else {
        greetingElement.innerHTML = '<i class="fas fa-moon"></i> مساء الخير';
    }
}

// التنقل بين الأقسام
function showSection(section) {
    contentSections.forEach(sec => {
        sec.classList.remove('active');
    });
    document.getElementById(`${section}-section`).classList.add('active');
    appData.currentSection = section;
}

// إضافة أحداث النقر لعناصر التنقل
navItems.forEach(item => {
    item.addEventListener('click', function() {
        const page = this.getAttribute('data-page');
        
        // تحديث القائمة النشطة
        navItems.forEach(navItem => {
            navItem.classList.remove('active');
        });
        this.classList.add('active');
        
        // إظهار القسم المحدد
        showSection(page);
    });
});

// تحميل عناصر القائمة
function loadMenuItems(category) {
    if (!menuItemsContainer) return;
    
    menuItemsContainer.innerHTML = '';
    
    const filteredItems = category === 'all' 
        ? appData.menuItems 
        : appData.menuItems.filter(item => item.category === category);
    
    filteredItems.forEach(item => {
        const menuItemElement = document.createElement('div');
        menuItemElement.className = 'menu-item';
        menuItemElement.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <div class="menu-item-content">
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <div class="menu-item-price">
                    <span class="price">${item.price} ريال</span>
                    <button class="add-to-cart" data-id="${item.id}">إضافة</button>
                </div>
            </div>
        `;
        menuItemsContainer.appendChild(menuItemElement);
    });
    
    // إضافة أحداث النقر لأزرار الإضافة
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', function() {
            const itemId = parseInt(this.getAttribute('data-id'));
            addToCart(itemId);
        });
    });
}

// تحميل الطلبات
function loadOrders() {
    if (!orderListContainer) return;
    
    orderListContainer.innerHTML = '';
    
    appData.orders.forEach(order => {
        const orderItemElement = document.createElement('div');
        orderItemElement.className = 'order-item';
        
        const itemsList = order.items.map(item => 
            `${item.name} (${item.quantity})`
        ).join('، ');
        
        orderItemElement.innerHTML = `
            <div class="order-info">
                <h3>طلب #${order.id}</h3>
                <p>${itemsList}</p>
                <p>${order.date} - ${order.address}</p>
                <p><strong>الإجمالي:</strong> ${order.total} ريال</p>
            </div>
            <span class="order-status status-${order.status}">
                ${getStatusText(order.status)}
            </span>
        `;
        orderListContainer.appendChild(orderItemElement);
    });
}

// الحصول على نص الحالة
function getStatusText(status) {
    const statuses = {
        'new': 'جديد',
        'processing': 'قيد التجهيز',
        'delivering': 'قيد التوصيل',
        'completed': 'مكتمل',
        'cancelled': 'ملغى'
    };
    return statuses[status] || status;
}

// إضافة إلى السلة
function addToCart(itemId) {
    const item = appData.menuItems.find(i => i.id === itemId);
    if (item) {
        alert(`تم إضافة ${item.name} إلى السلة`);
        // هنا يمكنك إضافة منطق إدارة السلة
    }
}

// أحداث تبويب الفئات
if (categoryTabs) {
    categoryTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            categoryTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            const category = this.getAttribute('data-category');
            loadMenuItems(category);
        });
    });
}

// عرض قسم الدفع
if (showPaymentBtn) {
    showPaymentBtn.addEventListener('click', function() {
        showSection('payment');
    });
}

if (chargeAccountBtn) {
    chargeAccountBtn.addEventListener('click', function() {
        showSection('payment');
    });
}

// معالجة دفع الرصيد
if (paymentForm) {
    paymentForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const amount = parseInt(document.getElementById('payment-amount').value);
        const method = document.getElementById('payment-method').value;
        const walletNumber = document.getElementById('wallet-number').value;
        const transactionCode = document.getElementById('transaction-code').value;
        
        if (amount < 1000) {
            alert('الحد الأدنى للشحن هو 1000 ريال');
            return;
        }
        
        // محاكاة عملية الشحن
        appData.user.balance += amount;
        
        // تحديث الواجهة
        document.getElementById('user-balance').textContent = appData.user.balance;
        document.getElementById('account-balance').textContent = appData.user.balance;
        
        alert(`تم شحن ${amount} ريال إلى حسابك بنجاح`);
        showSection('account');
        
        // إعادة تعيين النموذج
        paymentForm.reset();
    });
}

// تهيئة التطبيق
document.addEventListener('DOMContentLoaded', function() {
    updateGreeting();
    
    // إضافة رقم التواصل في واجهة تسجيل الدخول
    const contactInfo = document.createElement('div');
    contactInfo.className = 'auth-switch';
    contactInfo.innerHTML = `للتواصل مع العملاء: <a href="tel:775545633" style="color: var(--primary); font-weight: bold;">775545633</a>`;
    loginForm.appendChild(contactInfo);
});