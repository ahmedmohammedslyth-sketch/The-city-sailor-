// عناصر DOM
const adminMenuLinks = document.querySelectorAll('.sidebar-menu a');
const adminSections = document.querySelectorAll('.admin-section');
const logoutAdminBtn = document.getElementById('logout-admin');
const showAddAdminBtn = document.getElementById('show-add-admin');
const addAdminForm = document.getElementById('add-admin-form');
const newAdminForm = document.getElementById('new-admin-form');
const adminsList = document.getElementById('admins-list');

// فتح وإغلاق القوائم الفرعية
document.querySelectorAll('.has-submenu').forEach(item => {
    item.addEventListener('click', function(e) {
        e.preventDefault();
        const submenu = this.nextElementSibling;
        const toggle = this.querySelector('.menu-toggle');
        
        toggle.classList.toggle('rotated');
        submenu.classList.toggle('show');
    });
});

// تسجيل الخروج
if (logoutAdminBtn) {
    logoutAdminBtn.addEventListener('click', function(e) {
        e.preventDefault();
        window.location.href = 'index.html';
    });
}

// التنقل بين أقسام لوحة التحكم
function showAdminSection(section) {
    adminSections.forEach(sec => {
        sec.classList.remove('active');
    });
    document.getElementById(`${section}-section`).classList.add('active');
}

adminMenuLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        if (this.classList.contains('has-submenu')) {
            return; // تم التعامل معه مسبقاً
        }
        
        e.preventDefault();
        const section = this.getAttribute('data-section');
        
        if (!section) return;
        
        // تحديث القائمة النشطة
        adminMenuLinks.forEach(menuLink => {
            menuLink.classList.remove('active');
        });
        this.classList.add('active');
        
        // إظهار القسم المحدد
        showAdminSection(section);
    });
});

// إظهار نموذج إضافة مدير جديد
if (showAddAdminBtn) {
    showAddAdminBtn.addEventListener('click', function() {
        addAdminForm.style.display = addAdminForm.style.display === 'none' ? 'block' : 'none';
    });
}

// إضافة مدير جديد
if (newAdminForm) {
    newAdminForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('new-admin-name').value;
        const email = document.getElementById('new-admin-email').value;
        const password = document.getElementById('new-admin-password').value;
        const role = document.getElementById('new-admin-role').value;
        
        // إنشاء مدير جديد
        const newAdmin = {
            id: appData.admins.length + 1,
            name: name,
            email: email,
            password: password,
            role: role,
            lastLogin: new Date().toLocaleString('ar-YE')
        };
        
        // إضافة المدير إلى القائمة
        appData.admins.push(newAdmin);
        
        // إضافة المدير إلى الجدول
        const newRow = document.createElement('tr');
        newRow.innerHTML = `
            <td>${name}</td>
            <td>${email}</td>
            <td>${getRoleName(role)}</td>
            <td>${newAdmin.lastLogin}</td>
            <td><span class="status status-completed">نشط</span></td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-primary">تعديل</button>
                    <button class="btn btn-primary" style="background: var(--danger);">حذف</button>
                </div>
            </td>
        `;
        
        adminsList.appendChild(newRow);
        
        // إعادة تعيين النموذج
        newAdminForm.reset();
        addAdminForm.style.display = 'none';
        
        alert('تم إضافة المدير بنجاح');
    });
}

// الحصول على اسم الدور بالعربية
function getRoleName(role) {
    const roles = {
        'super_admin': 'مدير عام',
        'content_admin': 'مدير محتوى',
        'orders_admin': 'مدير الطلبات',
        'reports_admin': 'مدير التقارير'
    };
    
    return roles[role] || 'مدير';
}

// تهيئة لوحة التحكم
document.addEventListener('DOMContentLoaded', function() {
    // تعيين معلومات المدير
    if (appData.user) {
        document.getElementById('admin-name').textContent = appData.user.name;
        document.getElementById('admin-email').textContent = appData.user.email;
        document.getElementById('last-login').textContent = appData.user.lastLogin;
    }
});