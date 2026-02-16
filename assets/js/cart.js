// Shopping Cart Logic
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    const cartBadges = document.querySelectorAll('.cart-count');
    cartBadges.forEach(badge => badge.textContent = count);
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    const existingItem = cart.find(item => item.id === id);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    updateCartSidebar();
    openCart();

    // Optional: Show toast
    // alert(`${product.name} added to cart!`);
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    updateCartSidebar();
}

function updateQuantity(id, change) {
    const item = cart.find(item => item.id === id);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(id);
        } else {
            localStorage.setItem('cart', JSON.stringify(cart));
            updateCartCount();
            updateCartSidebar();
        }
    }
}

function updateCartSidebar() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalElement = document.getElementById('cart-total');

    if (!cartItemsContainer || !cartTotalElement) return;

    cartItemsContainer.innerHTML = '';
    let total = 0;

    cart.forEach(item => {
        const price = parseInt(item.price.replace(/,/g, ''));
        total += price * item.quantity;

        cartItemsContainer.innerHTML += `
            <div class="flex items-center gap-4 mb-4 border-b pb-4">
                <img src="${item.image}" alt="${item.name}" class="w-16 h-16 object-cover rounded-lg">
                <div class="flex-1">
                    <h4 class="font-bold text-sm line-clamp-1">${item.name}</h4>
                    <p class="text-brand-pink text-sm">LKR ${item.price}</p>
                    <div class="flex items-center gap-2 mt-1">
                        <button onclick="updateQuantity(${item.id}, -1)" class="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center text-xs hover:bg-gray-200">-</button>
                        <span class="text-sm font-medium">${item.quantity}</span>
                        <button onclick="updateQuantity(${item.id}, 1)" class="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center text-xs hover:bg-gray-200">+</button>
                    </div>
                </div>
                <button onclick="removeFromCart(${item.id})" class="text-gray-400 hover:text-red-500">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/></svg>
                </button>
            </div>
        `;
    });

    cartTotalElement.textContent = `LKR ${total.toLocaleString()}`;
}

function checkoutWhatsApp() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let message = "Hi Jessvie! I want to order the following items:%0A%0A";
    let total = 0;

    cart.forEach(item => {
        const price = parseInt(item.price.replace(/,/g, ''));
        const itemTotal = price * item.quantity;
        total += itemTotal;
        message += `- ${item.name} (x${item.quantity}): LKR ${itemTotal.toLocaleString()}%0A`;
    });

    message += `%0A*Total Order Value: LKR ${total.toLocaleString()}*`;
    message += "%0A%0APlease confirm my order. I will pay via Bank Transfer / Cash on Delivery.";

    const phoneNumber = "94778390523"; // Owner's number
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
}

// UI Sidebar Toggle
function openCart() {
    const sidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('cart-overlay');
    if (sidebar && overlay) {
        sidebar.classList.remove('translate-x-full');
        overlay.classList.remove('hidden');
    }
}

function closeCart() {
    const sidebar = document.getElementById('cart-sidebar');
    const overlay = document.getElementById('cart-overlay');
    if (sidebar && overlay) {
        sidebar.classList.add('translate-x-full');
        overlay.classList.add('hidden');
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    // Re-render sidebar if cart is open (persisted state handling if needed, usually closed on load)
    updateCartSidebar();
});
