document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const orderId = urlParams.get('orderId');
    
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    const order = orders.find(o => o.id == orderId);
    
    if (order) {
        displayOrderConfirmation(order);
    }
});

function displayOrderConfirmation(order) {
    const details = document.getElementById('confirmation-details');
    
    let itemsHtml = '';
    let total = 0;
    
    order.items.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        itemsHtml += `
            <p>${item.title} x${item.quantity}: ${itemTotal.toLocaleString('vi-VN')} VND</p>
        `;
    });
    
    details.innerHTML = `
        <h3>Mã Đơn Hàng: #${order.id}</h3>
        <p>Ngày Đặt: ${order.date}</p>
        <h3>Chi Tiết Đơn Hàng:</h3>
        ${itemsHtml}
        <h3>Tổng Tiền: ${total.toLocaleString('vi-VN')} VND</h3>
        <p>Trạng Thái: ${order.status}</p>
    `;
}