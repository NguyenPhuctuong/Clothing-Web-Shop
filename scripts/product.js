let allProducts = [];

document.addEventListener('DOMContentLoaded', async () => {
    await loadCategories();
    await loadProducts();
});

async function loadCategories() {
    const categories = await fetchCategories();
    const categoriesContainer = document.getElementById('categories');
    
    const allOption = document.createElement('button');
    allOption.textContent = 'Tất Cả';
    allOption.className = 'category-btn active';
    allOption.onclick = () => loadProducts();
    categoriesContainer.appendChild(allOption);
    
    categories.forEach(category => {
        const btn = document.createElement('button');
        btn.textContent = category.charAt(0).toUpperCase() + category.slice(1);
        btn.className = 'category-btn';
        btn.onclick = () => loadProductsByCategory(category);
        categoriesContainer.appendChild(btn);
    });
}

async function loadProducts() {
    allProducts = await fetchProducts();
    displayProducts(allProducts);
}

async function loadProductsByCategory(category) {
    allProducts = await fetchProductsByCategory(category);
    displayProducts(allProducts);
}

function displayProducts(products) {
    const container = document.getElementById('products-list');
    container.innerHTML = '';
    
    products.forEach(product => {
        const productCard = createProductCard(product);
        container.appendChild(productCard);
    });
}

function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.title}">
        </div>
        <div class="product-info">
            <h4>${product.title}</h4>
            <p class="category">${product.category}</p>
            <p class="price">${product.price.toLocaleString('vi-VN')} VND</p>
            <p class="rating">⭐ ${product.rating?.rate || 'N/A'} (${product.rating?.count || 0} đánh giá)</p>
            <button onclick="viewProductDetail(${product.id})">Xem Chi Tiết</button>
            <button onclick="addToCart(${product.id}, '${product.title.replace(/'/g, "\\'")}', ${product.price})">Thêm Vào Giỏ</button>
        </div>
    `;
    return card;
}

function viewProductDetail(id) {
    window.location.href = `checkout.html?id=${id}`;
}

function addToCart(id, title, price) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    const existingProduct = cart.find(item => item.id === id);
    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            id: id,
            title: title,
            price: price,
            quantity: 1
        });
    }
    
    localStorage.setItem('cart', JSON.stringify(cart));
    alert('Đã thêm vào giỏ hàng!');
}