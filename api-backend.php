<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE');
header('Access-Control-Allow-Headers: Content-Type');

require_once 'config.php';

$action = $_GET['action'] ?? '';

switch ($action) {
    case 'login':
        login();
        break;
    case 'register':
        register();
        break;
    case 'getMenuItems':
        getMenuItems();
        break;
    case 'placeOrder':
        placeOrder();
        break;
    case 'getOrders':
        getOrders();
        break;
    case 'chargeWallet':
        chargeWallet();
        break;
    case 'getUserInfo':
        getUserInfo();
        break;
    case 'updateProfile':
        updateProfile();
        break;
    default:
        echo json_encode(['success' => false, 'message' => 'Action not found']);
        break;
}

function login() {
    global $conn;
    
    $data = json_decode(file_get_contents('php://input'), true);
    $email = $data['email'] ?? '';
    $password = $data['password'] ?? '';
    
    if (empty($email) || empty($password)) {
        echo json_encode(['success' => false, 'message' => 'Email and password are required']);
        return;
    }
    
    // البحث في جدول المديرين أولاً
    $stmt = $conn->prepare("SELECT * FROM admins WHERE email = ?");
    $stmt->bind_param("s", $email);
    $stmt->execute();
    $result = $stmt->get_result();
    
    if ($result->num_rows > 0) {
        $admin = $result->fetch_assoc();
        if (password_verify($password, $admin['password'])) {
            // تحديث وقت الدخول
            $updateStmt = $conn->prepare("UPDATE admins SET last_login = NOW() WHERE id = ?");
            $updateStmt->bind_param("i", $admin['id']);
            $updateStmt->execute();
            
            echo json_encode([
                'success' => true, 
                'isAdmin' => true,
                'user' => [
                    'id' => $admin['id'],
                    'name' => $admin['name'],
                    'email' => $admin['email'],
                    'role' => $admin['role'],
                    'lastLogin' => $admin['last_login']
                ]
            ]);
            return;
        }
    }
    
    // إذا لم يكن مديراً، البحث في جدول المستخدمين
    $stmt = $conn->prepare("SELECT * FROM users WHERE email = ?");
    $stmt->bind_param("s", $email);
    $stmt->execute();
    $result = $stmt->get_result();
    
    if ($result->num_rows > 0) {
        $user = $result->fetch_assoc();
        if (password_verify($password, $user['password'])) {
            // تحديث وقت الدخول
            $updateStmt = $conn->prepare("UPDATE users SET last_login = NOW() WHERE id = ?");
            $updateStmt->bind_param("i", $user['id']);
            $updateStmt->execute();
            
            echo json_encode([
                'success' => true, 
                'isAdmin' => false,
                'user' => [
                    'id' => $user['id'],
                    'name' => $user['name'],
                    'email' => $user['email'],
                    'phone' => $user['phone'],
                    'balance' => $user['balance'],
                    'lastLogin' => $user['last_login']
                ]
            ]);
            return;
        }
    }
    
    echo json_encode(['success' => false, 'message' => 'Invalid email or password']);
}

function register() {
    global $conn;
    
    $data = json_decode(file_get_contents('php://input'), true);
    $name = $data['name'] ?? '';
    $email = $data['email'] ?? '';
    $phone = $data['phone'] ?? '';
    $password = $data['password'] ?? '';
    
    if (empty($name) || empty($email) || empty($phone) || empty($password)) {
        echo json_encode(['success' => false, 'message' => 'All fields are required']);
        return;
    }
    
    // التحقق من وجود البريد الإلكتروني مسبقاً
    $stmt = $conn->prepare("SELECT id FROM users WHERE email = ?");
    $stmt->bind_param("s", $email);
    $stmt->execute();
    $result = $stmt->get_result();
    
    if ($result->num_rows > 0) {
        echo json_encode(['success' => false, 'message' => 'Email already exists']);
        return;
    }
    
    // تسجيل المستخدم الجديد
    $hashedPassword = password_hash($password, PASSWORD_DEFAULT);
    $stmt = $conn->prepare("INSERT INTO users (name, email, phone, password, balance, created_at) VALUES (?, ?, ?, ?, 0, NOW())");
    $stmt->bind_param("ssss", $name, $email, $phone, $hashedPassword);
    
    if ($stmt->execute()) {
        echo json_encode(['success' => true, 'message' => 'Registration successful']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Registration failed']);
    }
}

function getMenuItems() {
    global $conn;
    
    $category = $_GET['category'] ?? '';
    
    if ($category && $category !== 'all') {
        $stmt = $conn->prepare("SELECT * FROM menu_items WHERE category = ? AND available = 1 ORDER BY name");
        $stmt->bind_param("s", $category);
    } else {
        $stmt = $conn->prepare("SELECT * FROM menu_items WHERE available = 1 ORDER BY name");
    }
    
    $stmt->execute();
    $result = $stmt->get_result();
    
    $items = [];
    while ($row = $result->fetch_assoc()) {
        $items[] = $row;
    }
    
    echo json_encode(['success' => true, 'items' => $items]);
}

// باقي دوال ال API سيتم تنفيذها بنفس النمط

echo json_encode(['success' => false, 'message' => 'Invalid action']);
?>