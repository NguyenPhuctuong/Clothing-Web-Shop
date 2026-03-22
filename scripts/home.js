document.addEventListener('DOMContentLoaded', async () => {
    await loadFeaturedProducts();
    updateCartCount();
});

async function loadFeaturedProducts() {
    const products = await fetchProducts();
    const featuredProducts = products.slice(0, 8);
    const container = document.getElementById('featured-products');
    
    featuredProducts.forEach(product => {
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
            <p class="price">${product.price.toLocaleString('vi-VN')} VND</p>
            <button onclick="viewProduct(${product.id})">Xem Chi Tiết</button>
            <button onclick="addToCart(${product.id}, '${product.title}', ${product.price})">Thêm Vào Giỏ</button>
        </div>
    `;
    return card;
}

function viewProduct(id) {
    window.location.href = `product.html?id=${id}`;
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
    updateCartCount();
    alert('Đã thêm vào giỏ hàng!');
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('cart-count').textContent = totalItems;
}