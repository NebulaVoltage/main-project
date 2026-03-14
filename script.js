document.addEventListener('DOMContentLoaded', () => {
    // Note: Mobile menu is handled by Bootstrap's collapse JS automatically.

    // Highlight active nav link based on current page
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navItems = document.querySelectorAll('.navbar-nav .nav-link');

    navItems.forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref && linkHref === currentPage) {
            link.classList.add('active');
        }
    });
});

// --- Cart Functionality (localStorage-based) ---
const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');
const cartCountElements = document.querySelectorAll('.cart-count');

// Sync cart count from localStorage on every page load
function syncCartCount() {
    const cart = JSON.parse(localStorage.getItem('epochCart') || '[]');
    cartCountElements.forEach(el => {
        el.textContent = cart.length;
    });
}
syncCartCount();

addToCartBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        const productName = btn.getAttribute('data-product') || 'Watch';
        const cart = JSON.parse(localStorage.getItem('epochCart') || '[]');
        cart.push(productName);
        localStorage.setItem('epochCart', JSON.stringify(cart));

        // Update all cart count elements in the DOM
        cartCountElements.forEach(el => {
            el.textContent = cart.length;
        });

        alert(`${productName} has been added to your cart.\n\nCart total: ${cart.length} item(s).`);
    });
});
