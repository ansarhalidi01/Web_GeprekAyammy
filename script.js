let cart = [];

function addToCart(item) {
    cart.push(item);
    updateCart();
    alert(item + ' ditambahkan ke keranjang!');
}

function updateCart() {
    const cartItems = document.getElementById('cart-items');
    cartItems.innerHTML = '';
    cart.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        cartItems.appendChild(li);
    });
}

function clearCart() {
    cart = [];
    updateCart();
    alert('Keranjang dikosongkan!');
}

function scrollToProducts() {
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}