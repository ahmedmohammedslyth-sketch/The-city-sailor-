<?php
$servername = "localhost";
$username = "username";
$password = "password";
$dbname = "madinaalbahar";

// إنشاء الاتصال
$conn = new mysqli($servername, $username, $password, $dbname);

// التحقق من الاتصال
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// تعيين encoding إلى UTF-8
$conn->set_charset("utf8");
?>