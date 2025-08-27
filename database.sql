CREATE DATABASE madinaalbahar;
USE madinaalbahar;

-- جدول المديرين
CREATE TABLE admins (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('super_admin', 'content_admin', 'orders_admin', 'reports_admin') DEFAULT 'orders_admin',
    last_login DATETIME,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- جدول المستخدمين
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(20) NOT NULL,
    password VARCHAR(255) NOT NULL,
    balance DECIMAL(10,2) DEFAULT 0.00,
    last_login DATETIME,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- جدول عناصر القائمة
CREATE TABLE menu_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    category ENUM('seafood', 'falafel', 'cafeteria') NOT NULL,
    image VARCHAR(255),
    available BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- جدول الطلبات
CREATE TABLE orders (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    items JSON NOT NULL,
    total DECIMAL(10,2) NOT NULL,
    status ENUM('new', 'processing', 'delivering', 'completed', 'cancelled') DEFAULT 'new',
    address TEXT NOT NULL,
    notes TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- جدول المعاملات
CREATE TABLE transactions (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    amount DECIMAL(10,2) NOT NULL,
    type ENUM('charge', 'purchase', 'refund') NOT NULL,
    method VARCHAR(50),
    transaction_code VARCHAR(100),
    status ENUM('pending', 'completed', 'failed') DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- جدول العروض
CREATE TABLE offers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(100) NOT NULL,
    description TEXT,
    discount_type ENUM('percentage', 'fixed', 'buy_get') NOT NULL,
    discount_value DECIMAL(10,2) NOT NULL,
    category ENUM('all', 'seafood', 'falafel', 'cafeteria') DEFAULT 'all',
    start_date DATE,
    end_date DATE,
    active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- إدخال بيانات المديرين
INSERT INTO admins (name, email, password, role) VALUES 
('مدير النظام', 'admin@madinaalbahar.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'super_admin'),
('بسام', 'bassam@madinaalbahar.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'content_admin'),
('يحيى', 'yahya@madinaalbahar.com', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'orders_admin');

-- إدخال بيانات عناصر القائمة
INSERT INTO menu_items (name, description, price, category, image) VALUES 
('سمك مشوي', 'سمك طازج مشوي على الفحم مع الأرز البحري', 35.00, 'seafood', 'assets/fish-grilled.jpg'),
('سمك مقلي', 'سمك طازج مقلي مع البطاطس والسلطة', 30.00, 'seafood', 'assets/fish-fried.jpg'),
('فلافل عائلية', '20 قطعة فلافل مع الخبز والسلطات', 25.00, 'falafel', 'assets/falafel-family.jpg'),
('فلافل صغيرة', '10 قطع فلافل مع الخبز والسلطات', 15.00, 'falafel', 'assets/falafel-small.jpg'),
('برجر بحري', 'برجر سمك مع الخضار والصلصة الخاصة', 20.00, 'cafeteria', 'assets/seafood-burger.jpg'),
('ساندوتش فلافل', 'ساندوتش فلافل مع الطحينة والسلطة', 8.00, 'cafeteria', 'assets/falafel-sandwich.jpg');