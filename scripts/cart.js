document.addEventListener('DOMContentLoaded', () => {
    displayCart();
});

function displayCart() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartItems = document.getElementById('cart-items');
    cartItems.innerHTML = '';
    
    let total = 0;
    
    cart.forEach((item, index) => {
        const row = document.createElement('tr');
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        row.innerHTML = `
            <td>${item.title}</td>
            <td>${item.price.toLocaleString('vi-VN')} VND</td>
            <td>
                <input type="number" min="1" value="${item.quantity}" 
                    onchange="updateQuantity(${index}, this.value)">
            </td>
            <td>${itemTotal.toLocaleString('vi-VN')} VND</td>
            <td><button onclick="removeFromCart(${index})">Xóa</button></td>
        `;
        cartItems.appendChild(row);
    });
    
    document.getElementById('total-price').textContent = total.toLocaleString('vi-VN');
}

function updateQuantity(index, quantity) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart[index].quantity = parseInt(quantity);
    localStorage.setItem('cart', JSON.stringify(cart));
    displayCart();
}

function removeFromCart(index) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    displayCart();
}

function checkout() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart.length === 0) {
        alert('Giỏ hàng trống!');
        return;
    }
    window.location.href = 'checkout.html';
}