// Admin Data Storage
let adminData = {
    products: [],
    orders: [],
    users: [],
    categories: []
};

let currentEditingProduct = null;
let currentEditingCategory = null;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadAdminData();
    setupMenuListeners();
    setupFormListeners();
    updateDashboard();
});

// Setup Menu Listeners
function setupMenuListeners() {
    const menuLinks = document.querySelectorAll('.menu-link');
    menuLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const section = link.getAttribute('data-section');
            showSection(section);
            
            // Update active menu
            menuLinks.forEach(m => m.classList.remove('active'));
            link.classList.add('active');
        });
    });
}

// Show Section
function showSection(sectionId) {
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => section.style.display = 'none');
    
    const activeSection = document.getElementById(sectionId);
    if (activeSection) {
        activeSection.style.display = 'block';
        
        if (sectionId === 'products') {
            loadProductsTable();
        } else if (sectionId === 'orders') {
            loadOrdersTable();
        } else if (sectionId === 'users') {
            loadUsersTable();
        } else if (sectionId === 'categories') {
            loadCategoriesTable();
        }
    }
}

// Load Admin Data
function loadAdminData() {
    // Load products from API
    fetchProducts().then(products => {
        adminData.products = products || [];
    });

    // Load orders from localStorage
    adminData.orders = JSON.parse(localStorage.getItem('orders')) || [];

    // Load users from localStorage
    adminData.users = JSON.parse(localStorage.getItem('users')) || [];

    // Load categories
    fetchCategories().then(categories => {
        adminData.categories = categories || [];
    });
}

// Update Dashboard
function updateDashboard() {
    document.getElementById('totalProducts').textContent = adminData.products.length;
    document.getElementById('totalOrders').textContent = adminData.orders.length;
    
    const totalRevenue = adminData.orders.reduce((sum, order) => {
        const orderTotal = order.items.reduce((total, item) => total + (item.price * item.quantity), 0);
        return sum + orderTotal;
    }, 0);
    document.getElementById('totalRevenue').textContent = totalRevenue.toLocaleString('vi-VN');
    document.getElementById('totalUsers').textContent = adminData.users.length;
}

// ===== PRODUCTS MANAGEMENT =====
function loadProductsTable() {
    const tbody = document.getElementById('productsTableBody');
    tbody.innerHTML = '';

    const searchValue = document.getElementById('productSearch')?.value || '';
    const filteredProducts = adminData.products.filter(p => 
        p.title.toLowerCase().includes(searchValue.toLowerCase())
    );

    filteredProducts.forEach((product, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${product.id}</td>
            <td><img src="${product.image}" alt="${product.title}" style="max-width: 50px;"></td>
            <td>${product.title}</td>
            <td>${product.price.toLocaleString('vi-VN')} VND</td>
            <td>${product.category || 'Chưa phân loại'}</td>
            <td>
                <div class="action-buttons">
                    <button class="edit-btn" onclick="editProduct(${product.id})">✏️ Sửa</button>
                    <button class="delete-btn" onclick="deleteProduct(${product.id})">🗑️ Xóa</button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });

    // Setup search
    const searchInput = document.getElementById('productSearch');
    if (searchInput) {
        searchInput.addEventListener('input', loadProductsTable);
    }
}

function openProductModal() {
    currentEditingProduct = null;
    document.getElementById('productForm').reset();
    document.getElementById('productModal').classList.add('show');
    loadCategoryOptions();
}

function closeProductModal() {
    document.getElementById('productModal').classList.remove('show');
}

function loadCategoryOptions() {
    const select = document.getElementById('productCategory');
    select.innerHTML = '<option value="">Chọn danh mục...</option>';
    
    adminData.categories.forEach(category => {
        const option = document.createElement('option');
        option.value = category;
        option.textContent = category;
        select.appendChild(option);
    });
}

function editProduct(productId) {
    const product = adminData.products.find(p => p.id === productId);
    if (product) {
        currentEditingProduct = productId;
        document.getElementById('productName').value = product.title;
        document.getElementById('productPrice').value = product.price;
        document.getElementById('productCategory').value = product.category || '';
        document.getElementById('productImage').value = product.image;
        document.getElementById('productDescription').value = product.description || '';
        document.getElementById('productModal').classList.add('show');
        loadCategoryOptions();
    }
}

function deleteProduct(productId) {
    if (confirm('Bạn chắc chắn muốn xóa sản phẩm này?')) {
        adminData.products = adminData.products.filter(p => p.id !== productId);
        localStorage.setItem('products', JSON.stringify(adminData.products));
        loadProductsTable();
        showAlert('Xóa sản phẩm thành công!', 'success');
    }
}

// Setup Form Listeners
function setupFormListeners() {
    document.getElementById('productForm').addEventListener('submit', (e) => {
        e.preventDefault();
        
        const productData = {
            id: currentEditingProduct || Date.now(),
            title: document.getElementById('productName').value,
            price: parseFloat(document.getElementById('productPrice').value),
            category: document.getElementById('productCategory').value,
            image: document.getElementById('productImage').value,
            description: document.getElementById('productDescription').value
        };

        if (currentEditingProduct) {
            const index = adminData.products.findIndex(p => p.id === currentEditingProduct);
            if (index !== -1) {
                adminData.products[index] = { ...adminData.products[index], ...productData };
            }
        } else {
            adminData.products.push(productData);
        }

        localStorage.setItem('products', JSON.stringify(adminData.products));
        closeProductModal();
        loadProductsTable();
        showAlert('Lưu sản phẩm thành công!', 'success');
    });

    document.getElementById('categoryForm').addEventListener('submit', (e) => {
        e.preventDefault();
        
        const categoryName = document.getElementById('categoryName').value;
        
        if (!adminData.categories.includes(categoryName)) {
            adminData.categories.push(categoryName);
            localStorage.setItem('categories', JSON.stringify(adminData.categories));
            closeCategoryModal();
            loadCategoriesTable();
            showAlert('Lưu danh mục thành công!', 'success');
        } else {
            showAlert('Danh mục này đã tồn tại!', 'warning');
        }
    });
}

// ===== ORDERS MANAGEMENT =====
function loadOrdersTable() {
    const tbody = document.getElementById('ordersTableBody');
    tbody.innerHTML = '';

    adminData.orders.forEach(order => {
        const orderTotal = order.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>#${order.id}</td>
            <td>${order.date}</td>
            <td>${order.items.length}</td>
            <td>${orderTotal.toLocaleString('vi-VN')} VND</td>
            <td><span style="background-color: #a8d8ff; color: #4169e1; padding: 0.4rem 0.8rem; border-radius: 4px; font-weight: bold;">${order.status}</span></td>
            <td>
                <div class="action-buttons">
                    <button class="edit-btn" onclick="viewOrder(${order.id})">👁️ Xem</button>
                    <button class="delete-btn" onclick="deleteOrder(${order.id})">🗑️ Xóa</button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function viewOrder(orderId) {
    const order = adminData.orders.find(o => o.id === orderId);
    if (order) {
        const itemsHtml = order.items.map(item => 
            `<p>${item.title} x${item.quantity}: ${(item.price * item.quantity).toLocaleString('vi-VN')} VND</p>`
        ).join('');
        
        const total = order.items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        
        alert(`
Mã Đơn Hàng: #${order.id}
Ngày Đặt: ${order.date}
Trạng Thái: ${order.status}

Chi Tiết:
${itemsHtml}
Tổng Cộng: ${total.toLocaleString('vi-VN')} VND
        `);
    }
}

function deleteOrder(orderId) {
    if (confirm('Bạn chắc chắn muốn xóa đơn hàng này?')) {
        adminData.orders = adminData.orders.filter(o => o.id !== orderId);
        localStorage.setItem('orders', JSON.stringify(adminData.orders));
        loadOrdersTable();
        updateDashboard();
        showAlert('Xóa đơn hàng thành công!', 'success');
    }
}

// ===== USERS MANAGEMENT =====
function loadUsersTable() {
    const tbody = document.getElementById('usersTableBody');
    tbody.innerHTML = '';

    // Generate mock users from localStorage
    let users = JSON.parse(localStorage.getItem('users')) || [];
    
    if (users.length === 0) {
        // Create some mock users
        users = [
            { id: 1, email: 'user1@example.com', name: 'Người Dùng 1', date: new Date().toLocaleDateString('vi-VN') },
            { id: 2, email: 'user2@example.com', name: 'Người Dùng 2', date: new Date().toLocaleDateString('vi-VN') }
        ];
        localStorage.setItem('users', JSON.stringify(users));
    }

    users.forEach((user, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${user.id || index + 1}</td>
            <td>${user.email}</td>
            <td>${user.name}</td>
            <td>${user.date || new Date().toLocaleDateString('vi-VN')}</td>
            <td>
                <div class="action-buttons">
                    <button class="delete-btn" onclick="deleteUser(${user.id || index})">🗑️ Xóa</button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function deleteUser(userId) {
    if (confirm('Bạn chắc chắn muốn xóa người dùng này?')) {
        let users = JSON.parse(localStorage.getItem('users')) || [];
        users = users.filter((u, index) => u.id !== userId && index !== userId);
        localStorage.setItem('users', JSON.stringify(users));
        loadUsersTable();
        updateDashboard();
        showAlert('Xóa người dùng thành công!', 'success');
    }
}

// ===== CATEGORIES MANAGEMENT =====
function loadCategoriesTable() {
    const tbody = document.getElementById('categoriesTableBody');
    tbody.innerHTML = '';

    adminData.categories.forEach((category, index) => {
        const productCount = adminData.products.filter(p => p.category === category).length;
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${category}</td>
            <td>${productCount}</td>
            <td>
                <div class="action-buttons">
                    <button class="delete-btn" onclick="deleteCategory('${category}')">🗑️ Xóa</button>
                </div>
            </td>
        `;
        tbody.appendChild(row);
    });
}

function openCategoryModal() {
    currentEditingCategory = null;
    document.getElementById('categoryForm').reset();
    document.getElementById('categoryModal').classList.add('show');
}

function closeCategoryModal() {
    document.getElementById('categoryModal').classList.remove('show');
}

function deleteCategory(categoryName) {
    if (confirm('Bạn chắc chắn muốn xóa danh mục này?')) {
        adminData.categories = adminData.categories.filter(c => c !== categoryName);
        localStorage.setItem('categories', JSON.stringify(adminData.categories));
        loadCategoriesTable();
        showAlert('Xóa danh mục thành công!', 'success');
    }
}

// Show Alert
function showAlert(message, type = 'success') {
    const alertContainer = document.getElementById('alertContainer');
    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.textContent = message;
    alertContainer.appendChild(alert);

    setTimeout(() => {
        alert.remove();
    }, 3000);
}

// Logout
function logout() {
    if (confirm('Bạn chắc chắn muốn đăng xuất?')) {
        window.location.href = 'index.html';
    }
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
    const productModal = document.getElementById('productModal');
    const categoryModal = document.getElementById('categoryModal');
    
    if (e.target === productModal) {
        closeProductModal();
    }
    if (e.target === categoryModal) {
        closeCategoryModal();
    }
});

// Reload data periodically
setInterval(() => {
    loadAdminData();
    updateDashboard();
}, 5000);