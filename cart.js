
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    // console.log('Cart saved:', cart); // Debugging line
}

function addToCart(product) {
    // console.log('Attempting to add to cart:', product); // Debugging line
    const existingProductIndex = cart.findIndex(item => item.id === product.id);

    if (existingProductIndex > -1) {
        cart[existingProductIndex].quantity += product.quantity;
    } else {
        cart.push(product);
    }
    saveCart();
    updateCartDisplay();
}

function updateCartDisplay() {
    const cartItemCount = document.getElementById('cart-item-count');
    const cartTotalPrice = document.getElementById('cart-total-price');
    if (cartItemCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartItemCount.textContent = totalItems;
    }
    if (cartTotalPrice) {
        const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotalPrice.textContent = totalPrice.toFixed(2);
    }
}

// Call updateCartDisplay on page load to show initial cart count
document.addEventListener('DOMContentLoaded', updateCartDisplay);
