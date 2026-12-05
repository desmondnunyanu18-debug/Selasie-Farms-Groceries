// =====================================
// SELASIE FARMS & GROCERIES
// Shopping Cart
// =====================================

let cart = JSON.parse(localStorage.getItem("selasie-cart")) || [];

const cartDrawer = document.getElementById("cart-drawer");
const cartItems = document.getElementById("cart-items");
const cartSubtotal = document.getElementById("cart-subtotal");
const checkoutBtn = document.getElementById("checkout-btn");

function saveCart() {
    localStorage.setItem("selasie-cart", JSON.stringify(cart));
}

function updateCart() {
    if (!cartItems) return;

    const count = cart.reduce((total, item) => total + item.quantity, 0);

    document.querySelectorAll("[data-cart-count]").forEach(badge => {
        badge.textContent = count;
    });
    const productsInCart = cart.map(item => ({
        ...item,
        product: PRODUCTS.find(p => p.id === item.id)
    })).filter(item => item.product);

    cart = productsInCart.map(item => ({
        id: item.id,
        quantity: item.quantity
    }));

    const hasUnpricedProducts = productsInCart.some(
        item => item.product.price === null ||
                item.product.price === undefined
    );

    const subtotal = productsInCart.reduce((total, item) => {
        return total + (item.product.price || 0) * item.quantity;
    }, 0);

    cartSubtotal.textContent = hasUnpricedProducts
        ? "Prices unavailable"
        : formatPrice(subtotal);

    checkoutBtn.disabled = productsInCart.length === 0 || hasUnpricedProducts;

    if (productsInCart.length === 0) {
        cartItems.innerHTML = `
            <p class="empty-cart">Your cart is empty.</p>
        `;
    } else {
        cartItems.innerHTML = productsInCart.map(item => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h3>${item.product.name}</h3>
                    <p>${formatPrice(item.product.price)}</p>

                    <div class="quantity-controls">
                        <button data-qty="${item.id}" data-change="-1">−</button>
                        <span>${item.quantity}</span>
                        <button data-qty="${item.id}" data-change="1">+</button>
                    </div>
                </div>

                <button class="remove-item" data-remove="${item.id}">
                    Remove
                </button>
            </div>
        `).join("");
    }

    saveCart();
}

function addToCart(id) {
    const product = PRODUCTS.find(p => p.id === Number(id));

    if (!product) return;

    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: product.id,
            quantity: 1
        });
    }

    updateCart();
    openCart();
}

function openCart() {
    cartDrawer.classList.add("open");
    document.body.classList.add("cart-open");
}

function closeCart() {
    cartDrawer.classList.remove("open");
    document.body.classList.remove("cart-open");
}

// Open cart
document.addEventListener("click", event => {
    if (event.target.closest("[data-cart-open]")) {
        openCart();
    }

    if (event.target.closest("[data-cart-close]")) {
        closeCart();
    }
});

// Add product to cart
document.addEventListener("click", event => {
    const addButton = event.target.closest("[data-add]");

    if (addButton) {
        addToCart(addButton.dataset.add);
    }
});

// Change quantity
cartItems?.addEventListener("click", event => {
    const quantityButton = event.target.closest("[data-qty]");

    if (quantityButton) {
        const id = Number(quantityButton.dataset.qty);
        const change = Number(quantityButton.dataset.change);

        const item = cart.find(item => item.id === id);

        if (item) {
            item.quantity += change;

            if (item.quantity <= 0) {
                cart = cart.filter(item => item.id !== id);
            }
        }

        updateCart();
    }

    const removeButton = event.target.closest("[data-remove]");

    if (removeButton) {
        const id = Number(removeButton.dataset.remove);

        cart = cart.filter(item => item.id !== id);

        updateCart();
    }
});

// Close cart with Escape key
document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeCart();
    }
});

// Checkout
checkoutBtn?.addEventListener("click", () => {
    if (cart.length === 0) return;

    cart = [];
    saveCart();
    updateCart();
    closeCart();

    alert("Thank you for shopping with Selasie Farms & Groceries!");
});


// Initial cart display
updateCart();