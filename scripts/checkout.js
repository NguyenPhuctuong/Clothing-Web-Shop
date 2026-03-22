document.addEventListener('DOMContentLoaded', () => {
    displayOrderSummary();
    document.getElementById('checkout-form').addEventListener('submit', handleCheckout);
});

function displayOrderSummary() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const orderItems = document.getElementById('order-items');
    const orderTotal = document.getElementById('order-total');
    
    orderItems.innerHTML = '';
    let total = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        const itemDiv = document.createElement('div');
        itemDiv.className = 'order-item';
        itemDiv.innerHTML = `
            <span>${item.title}</span>
            <span>x${item.quantity}</span>
            <span>${itemTotal.toLocaleString('vi-VN')} VND</span>
        `;
        orderItems.appendChild(itemDiv);
    });
    
    orderTotal.textContent = total.toLocaleString('vi-VN');
}

function handleCheckout(e) {
    e.preventDefault();
    
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart.length === 0) {
        alert('Giỏ hàng trống!');
        return;
    }
    
    const order = {
        id: Date.now(),
        items: cart,
        date: new Date().toLocaleString('vi-VN'),
        status: 'Đang xử lý'
    };
    
    let orders = JSON.parse(localStorage.getItem('orders')) || [];
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));
    localStorage.removeItem('cart');
    
    window.location.href = `confirm.html?orderId=${order.id}`;
}