/* ==========================================
   IA#2 - E-COMMERCE WEBSITE JAVASCRIPT
   EcoWear Co. & More - Sustainable Fashion Accessories
   Name: Krystal Stewart
   ID: 2202619
   IA # 2
   ========================================== */

// ==========================================
// IA#2 Q2d - PRODUCT DATA (Array of Objects)
// Product inventory with details
// ==========================================
const products = [
    {
        id: 1,
        name: "Organic Cotton Tote Bag",
        category: "bags",
        price: 24.99,
        rating: 4.5,
        description: "Handmade from 100% organic cotton. Perfect for daily shopping.",
        image: "Assets2/tote.png"
    },
    {
        id: 2,
        name: "Bamboo Sunglasses",
        category: "accessories",
        price: 25.00,
        rating: 5,
        description: "Eco-friendly bamboo frames with UV protection lenses.",
        image: "Assets2/glasses.png"
    },
    {
        id: 3,
        name: "Recycled Canvas Wallet",
        category: "accessories",
        price: 18.50,
        rating: 4,
        description: "Durable wallet made from recycled canvas materials.",
        image: "Assets2/wallet.png"
    },
    {
        id: 4,
        name: "Stainless Steel Water Bottle",
        category: "bottles",
        price: 32.00,
        rating: 4.8,
        description: "Insulated bottle keeps drinks cold for 24 hours.",
        image: "Assets2/bottle.png"
    },
    {
        id: 5,
        name: "Mini Hemp Crossbody Bag",
        category: "bags",
        price: 38.99,
        rating: 4.3,
        description: "Stylish and sustainable hemp fiber crossbody bag.",
        image: "Assets2/hemp bag.png"
    },
    {
        id: 6,
        name: "Cork Phone Case",
        category: "accessories",
        price: 15.99,
        rating: 4.6,
        description: "Natural cork case for electronic devices.",
        image: "Assets2/case.png"
    },
    {
        id: 7,
        name: "Jute Shopping Bag",
        category: "bags",
        price: 22.50,
        rating: 4,
        description: "Large capacity jute bag for groceries and shopping.",
        image: "Assets2/jute bag.png"
    },
    {
        id: 8,
        name: "Bamboo Travel Mug",
        category: "bottles",
        price: 28.00,
        rating: 4.5,
        description: "Reusable bamboo travel mug with silicone lid.",
        image: "Assets2/mug.png"
    },
    {
        id: 9,
        name: "Pack of 2 Beaded Bracelet Set",
        category: "accessories",
        price: 15.00,
        rating: 4.5,
        description: "A versatile accessory crafted from an array of renewable materials.",
        image: "Assets2/bracelets.png"
    },
    {
        id: 10,
        name: "Small Handmade Straw Baskets",
        category: "home",
        price: 20.00,
        rating: 3,
        description: "Small containers made of woven straw and other materials. Perfect for storage.",
        image: "Assets2/Handmade baskets.png"
    },
    {
        id: 11,
        name: "Bamboo Laundry Basket",
        category: "home",
        price: 35.00,
        rating: 4.5,
        description: "Durable and lightweight laundry basket to keep your clothes organized.",
        image: "Assets2/bathroom.png"
    },
    {
        id: 12,
        name: "Natural Cork Wristlet",
        category: "bags",
        price: 25.00,
        rating: 4,
        description: "Compact and stylish wristlet made from sustainable cork material.",
        image: "Assets2/cork bag.png"
    },
    {
        id: 13,
        name: "Large Wooden Hairbrush",
        category: "accessories",
        price: 10.00,
        rating: 4.3,
        description: "Eco-friendly wooden hairbrush with natural bristles. Suitable for all hair types.",
        image: "Assets2/wooden hair brush.png"
    },
    {
        id: 14,
        name: "Exfoliating Soap Saver Pouch",
        category: "bags",
        price: 15.00,
        rating: 4.7,
        description: "Keeps soap dry and extends its life while providing gentle exfoliation.",
        image: "Assets2/soap saver bag.png"
    },
    {
        id: 15,
        name: "Wooden Soap Holder",
        category: "home",
        price: 20.00,
        rating: 3.5,
        description: "Eco-friendly wooden soap holder that keeps your soap dry and lasts longer.",
        image: "Assets2/wooden soap dish.png"
    },
    {
        id: 16,
        name: "Wooden Soap Dispenser",
        category: "home",
        price: 14.99,
        rating: 3.7,
        description: "Stylish wooden soap dispenser with a pump for liquid soap or lotion.",
        image: "Assets2/soap dispenser.png"
    },
    {
        id: 17,
        name: "Bamboo Cotton Swabs",
        category: "home",
        price: 12.00,
        rating: 4,
        description: "Eco-friendly cotton swabs with bamboo sticks and biodegradable cotton tips.",
        image: "Assets2/Bamboo cotton swabs.png"
    },
    {
        id: 18,
        name: "Organic Lip Balm",
        category: "accessories",
        price: 9.99,
        rating: 4.5,
        description: "Moisturizing lip balm made from organic ingredients in a sustainable container.",
        image: "Assets2/lip balm.png"
    },
    {
        id: 19,
        name: "Round Wicker Basket with Handle",
        category: "home",
        price: 30.00,
        rating: 3,
        description: "Versatile wicker basket perfect for storage or as a decorative piece.",
        image: "Assets2/Round Wicker basket with handle.png"
    },
    {
        id: 20,
        name: "Wooden Bristle Nail Brush",
        category: "home",
        price: 8.50,
        rating: 2.5,
        description: "Durable nail brush with wooden handle and natural bristles for effective cleaning.",
        image: "Assets2/Wooden Bristle Nailbrush.png"
    },
    {
        id: 21,
        name: "Natural Toothbrush Holder with Wooden Base",
        category: "home",
        price: 16.00,
        rating: 3.5,
        description: "Wooden toothbrush holder with a natural finish and sturdy base.",
        image: "Assets2/natural-toothbrush-holder-with-wooden-base.png"
    },
    {
        id: 22,
        name: "Wooden Toothbrush",
        category: "home",
        price: 6.00,
        rating: 3.8,
        description: "Eco-friendly toothbrush with a wooden handle and biodegradable bristles.",
        image: "Assets2/wooden toothbrush.png"
    },
    {
        id: 23,
        name: "Waist Beads Set",
        category: "accessories",
        price: 15.00,
        rating: 5,
        description: "A set of colorful waist beads made from sustainable materials.",
        image: "Assets2/waist beads.png"
    },
    {
        id: 24,
        name: "Beaded Necklace",
        category: "accessories",
        price: 12.00,
        rating: 4,
        description: "Elegant beaded necklace crafted from eco-friendly materials.",
        image: "Assets2/necklace.png"
    },
    {
        id: 25,
        name: "Beaded Anklet",
        category: "accessories",
        price: 10.00,
        rating: 3.5,
        description: "Stylish beaded anklet made from sustainable beads and threads.",
        image: "Assets2/anklet.png"
    },
    {
        id: 26,
        name: "Wooden Hair Beads",
        category: "accessories",
        price: 9.99,
        rating: 4.4,
        description: "Decorative wooden hair beads for braiding and styling.",
        image: "Assets2/hair beads.png"
    },
    {
        id: 27,
        name: "Wooden Square Bracelet",
        category: "accessories",
        price: 14.00,
        rating: 4.2,
        description: "Unique wooden bracelet with square design, perfect for any outfit.",
        image: "Assets2/wood armband.png"
    },
    {
        id: 28,
        name: "Wooden Earrings",
        category: "accessories",
        price: 6.50,
        rating: 4.5,
        description: "Lightweight stylish wooden earrings crafted from sustainable wood.",
        image: "Assets2/earrings.png"
    },
    {
        id: 29,
        name: "Eco-friendly Hair Clips",
        category: "accessories",
        price: 5.00,
        rating: 3.6,
        description: "Stylish hair clips made from sustainable materials.",
        image: "Assets2/hair clip.png"
    },
    {
        id: 30,
        name: "Wooden Applicator Brush",
        category: "accessories",
        price: 7.50,
        rating: 3.9,
        description: "Eco-friendly wooden applicator brush for makeup or skincare.",
        image: "Assets2/applicator-brush.png"
    },
    {
        id: 31,
        name: "Wooden Mask Bowl & Bamboo Applicator Brush Set",
        category: "accessories",
        price: 18.00,
        rating: 4.1,
        description: "Complete set for mixing and applying face masks, made from sustainable materials.",
        image: "Assets2/Wooden Mask Bowl & Bamboo Applicator Brush Set.png"
    },
    {
        id: 32,
        name: "Loofah Sponge",
        category: "home",
        price: 6.00,
        rating: 4.3,
        description: "Eco-friendly wooden applicator brush for makeup or skincare.",
        image: "Assets2/loofah-sponge.png"
    },
    {
        id: 33,
        name: "Stainless Steel Straw Set",
        category: "home",
        price: 12.00,
        rating: 4.7,
        description: "Reusable stainless steel straws with cleaning brush and pounch included. Perfect for everyday use.",
        image: "Assets2/stainless steel straws.png"
    },
    {
        id: 34,
        name: "Stainless Steel Ring",
        category: "accessories",
        price: 15.00,
        rating: 4.6,
        description: "Elegant stainless steel ring with a polished finish. Durable, hypoallergenic, and perfect for everyday wear.",
        image: "Assets2/ring.png"
    },
    {
        id: 35,
        name: "Stainless Steel Chain",
        category: "accessories",
        price: 20.00,
        rating: 4.5,
        description: "Classic stainless steel chain with a sleek, polished finish. Durable, hypoallergenic, and ideal for everyday wear or layering with other accessories.",
        image: "Assets2/stainless steel chain.png"
    },
    {
        id: 36,
        name: "Men's Stainless Steel Bracelet",
        category: "accessories",
        price: 25.00,
        rating: 4.3,
        description: "Durable men's bracelet made from high-quality stainless steel. Modern design, hypoallergenic, and perfect for everyday wear.",
        image: "Assets2/mens bracelet.png"
    },
    {
        id: 37,
        name: "Women's Stainless Steel Bracelet",
        category: "accessories",
        price: 22.00,
        rating: 4.2,
        description: "Elegant women's bracelet crafted from high-quality stainless steel. Features a sleek, modern design that is hypoallergenic and perfect for everyday wear or special occasions.",
        image: "Assets2/stainless steel bracelets.png"
    },
    {
        id: 38,
        name: "Ecofriendly Cork Case Passport",
        category: "accessories",
        price: 12.00,
        rating: 3.4,
        description: "Protect your passport with this eco-friendly cork case. Lightweight, durable, and made from sustainable cork material, it's perfect for travel and everyday use.",
        image: "Assets2/passport.png"
    },
    {
        id: 39,
        name: "Straw Clutch Purse",
        category: "bags",
        price: 17.00,
        rating: 4.8,
        description: "Handwoven straw clutch purse, perfect for summer outings and eco-friendly fashion.",
        image: "Assets2/brunch bag.png"
    },
    {
        id: 40,
        name: "Unisex Straw Hat",
        category: "accessories",
        price: 9.00,
        rating: 4.1,
        description: "Classic unisex straw hat made from sustainable straw material. Lightweight, breathable, and perfect for sunny days.",
        image: "Assets2/unisex straw hat.png"
    },
    {
        id: 41,
        name: "Women's Solid Boho Straw Hat",
        category: "accessories",
        price: 8.50,
        rating: 4.3,
        description: "Boho-inspired straw hat for women, lightweight and perfect for summer festivals or beach days.",
        image: "Assets2/womens straw hat.png"
    },
    {
        id: 42,
        name: "Straw Sun Visor",
        category: "accessories",
        price: 10.00,
        rating: 4,
        description: "Eco-friendly straw sun visor, lightweight and perfect for sunny days at the beach or outdoors.",
        image: "Assets2/straw sun visor.png"
    },
    {
        id: 43,
        name: "Bamboo Beach Tote Bag",
        category: "bags",
        price: 15.50,
        rating: 4.2,
        description: "Spacious and lightweight beach tote bag made from sustainable bamboo material. Perfect for carrying your essentials to the beach or pool.",
        image: "Assets2/bamboo beach tote.png"
    },
    {
        id: 44,
        name: "Straw Bucket Hat",
        category: "accessories",
        price: 7.50,
        rating: 4.7,
        description: "Handcrafted straw bucket hat, lightweight and breathable. Perfect for sunny days and eco-friendly style.",
        image: "Assets2/straw bucket hat.png"
    },
    {
        id: 45,
        name: "Wooden Toilet Paper Holder",
        category: "home",
        price: 11.99,
        rating: 3.1,
        description: "Eco-friendly wooden toilet paper holder with a minimalist design, perfect for sustainable bathrooms.",
        image: "Assets2/toilet holder.png"
    },
    {
        id: 46,
        name: "Bamboo Piggy Bank",
        category: "home",
        price: 14.50,
        rating: 3.5,
        description: "Eco-friendly bamboo piggy bank for saving coins. Sustainable, durable, and a fun way to encourage saving.",
        image: "Assets2/bamboo piggy bank.png"
    },
    {
        id: 47,
        name: "Wooden Shoe Rack",
        category: "home",
        price: 25.75,
        rating: 4.3,
        description: "Eco-friendly wooden shoe rack for organizing your footwear. Durable, stylish, and perfect for sustainable homes.",
        image: "Assets2/shoe rack.png"
    },
    {
        id: 48,
        name: "Wooden Utensils Set",
        category: "home",
        price: 35.00,
        rating: 4.5,
        description: "A complete set of eco-friendly wooden utensils, perfect for sustainable kitchens. Includes spoons, forks, knives, and serving tools made from durable, natural wood.",
        image: "Assets2/utensils.png"
    },
];

/* -------------------------
   Cart & Pagination State
   ------------------------- */
const CART_KEY = 'cartItems';
let cart = []; // will be loaded from storage
let currentPage = 1;
const itemsPerPage = 12;
let filteredProductsList = [...products];

/* -------------------------
   Persistence Utilities
   ------------------------- */
function loadCartFromStorage() {
    try {
        const raw = localStorage.getItem(CART_KEY);
        if (!raw) return [];
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
        console.error('Failed to load cart from storage', e);
        return [];
    }
}

function saveCartToStorage() {
    try {
        localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch (e) {
        console.error('Failed to save cart to storage', e);
    }
}

/* -------------------------
   Cart Badge 
   ------------------------- */
function updateCartCount() {
    const cartCountElements = document.querySelectorAll('.cart-count');
    const totalItems = cart.reduce((sum, it) => sum + (it.quantity || 0), 0);
    cartCountElements.forEach(el => el.textContent = totalItems);
    // update aria-label for accessibility
    document.querySelectorAll('.cart-icon').forEach(a => {
        a.setAttribute('aria-label', `Shopping cart with ${totalItems} items`);
    });
}

/* -------------------------
   Notifications
   ------------------------- */
function showNotification(message, duration = 2500) {
    const n = document.createElement('div');
    n.className = 'notification';
    n.textContent = message;
    n.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background: #2f855a;
        color: white;
        padding: 0.6rem 1rem;
        border-radius: 8px;
        z-index: 9999;
        box-shadow: 0 6px 16px rgba(0,0,0,0.15);
    `;
    document.body.appendChild(n);
    setTimeout(() => {
        n.style.opacity = '0';
        setTimeout(() => n.remove(), 300);
    }, duration);
}

/* -------------------------
   Product Card Rendering
   ------------------------- */
function generateStars(rating) {
    let result = '';
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5;
    for (let i = 0; i < full; i++) result += '<i class="fas fa-star" aria-hidden="true"></i>';
    if (half) result += '<i class="fas fa-star-half-alt" aria-hidden="true"></i>';
    while ((result.match(/fa-star/g) || []).length < 5) result += '<i class="far fa-star" aria-hidden="true"></i>';
    return `<div class="star-rating" aria-hidden="true">${result}</div>`;
}

function displayProducts(productsToDisplay, containerId = 'productsGrid') {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = '';

    if (!Array.isArray(productsToDisplay) || productsToDisplay.length === 0) {
        container.innerHTML = '<p style="text-align:center; padding:2rem; color:#666;">No products found.</p>';
        return;
    }

    productsToDisplay.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card fade-in';
        card.innerHTML = `
            <a class="product-link" href="product-detail.html?id=${product.id}" title="View ${product.name}">
                <img src="${product.image}" alt="${product.name}" class="product-image">
            </a>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                ${generateStars(product.rating)}
                <p class="product-description">${product.description}</p>
                <p class="product-price">$${product.price.toFixed(2)}</p>
                <div class="product-actions">
                    <button class="btn btn-primary add-to-cart-btn" data-id="${product.id}">
                        <i class="fas fa-cart-plus" aria-hidden="true"></i> Add to Cart
                    </button>
                    <a class="btn btn-secondary" href="product-detail.html?id=${product.id}">View Details</a>
                </div>
            </div>
        `;
        container.appendChild(card);
    });

    // attach click handlers for the add-to-cart buttons
    container.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', function (e) {
            const id = Number(this.dataset.id);
            addToCart(id, 1);
        });
    });
}

/* -------------------------
   Add / Update / Remove Cart
   ------------------------- */
function findProductById(id) {
    return products.find(p => p.id === Number(id)) || null;
}

function addToCart(productId, qty = 1) {
    const product = findProductById(productId);
    if (!product) {
        console.error('Attempted to add unknown product id', productId);
        showNotification('Product not found', 2000);
        return;
    }

    const existing = cart.find(i => i.id === product.id);
    if (existing) {
        existing.quantity = (existing.quantity || 0) + qty;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: qty
        });
    }

    saveCartToStorage();
    updateCartCount();
    showNotification(`${product.name} added to cart`);
}

function updateQuantity(productId, change) {
    productId = Number(productId);
    for (let i = 0; i < cart.length; i++) {
        if (cart[i].id === productId) {
            cart[i].quantity = (cart[i].quantity || 0) + change;
            if (cart[i].quantity <= 0) {
                cart.splice(i, 1);
            }
            break;
        }
    }
    saveCartToStorage();
    updateCartCount();
    displayCart(); // refresh if on cart page
}

function removeFromCart(productId) {
    productId = Number(productId);
    cart = cart.filter(i => i.id !== productId);
    saveCartToStorage();
    updateCartCount();
    displayCart();
    showNotification('Item removed from cart');
}

function clearCart() {
    if (!confirm('Clear all items from your cart?')) return;
    cart = [];
    saveCartToStorage();
    updateCartCount();
    displayCart();
    showNotification('Cart cleared');
}

/* -------------------------
   Cart Totals & Display
   ------------------------- */
function calculateCartTotals() {
    const subtotal = cart.reduce((s, it) => s + (it.price * (it.quantity || 0)), 0);
    const discount = subtotal * 0.10;
    const afterDiscount = subtotal - discount;
    const tax = afterDiscount * 0.15;
    const shipping = cart.length > 0 ? 5.00 : 0;
    const total = afterDiscount + tax + shipping;
    return {
        subtotal: subtotal.toFixed(2),
        discount: discount.toFixed(2),
        tax: tax.toFixed(2),
        shipping: shipping.toFixed(2),
        total: total.toFixed(2)
    };
}

function updateCartSummaryElements(totals) {
    const subtotalEl = document.getElementById('subtotal');
    const discountEl = document.getElementById('discount');
    const taxEl = document.getElementById('tax');
    const shippingEl = document.getElementById('shipping');
    const totalEl = document.getElementById('total');

    if (subtotalEl) subtotalEl.textContent = `$${totals.subtotal}`;
    if (discountEl) discountEl.textContent = `-$${totals.discount}`;
    if (taxEl) taxEl.textContent = `$${totals.tax}`;
    if (shippingEl) shippingEl.textContent = `$${totals.shipping}`;
    if (totalEl) totalEl.textContent = `$${totals.total}`;
}

function displayCart() {
    const container = document.getElementById('cartItemsContainer');
    const emptyPanel = document.getElementById('emptyCart'); 

    if (!container) return;

    // Show empty panel if cart is empty
    if (!cart || cart.length === 0) {
        if (emptyPanel) {
            emptyPanel.style.display = 'block';  // Show empty cart message
        }
        container.innerHTML = ''; // clear any existing items
        updateCartSummaryElements(calculateCartTotals());
        return;
    } else {
        if (emptyPanel) {
            emptyPanel.style.display = 'none';  // Hide empty cart message when items exist
        }
    }

    container.innerHTML = ''; // rebuild list

    cart.forEach(item => {
        const div = document.createElement('div');
        div.className = 'cart-item fade-in';
        div.innerHTML = `
            <img src="${item.image}" alt="${item.name}" class="cart-item-image">
            <div class="cart-item-details">
                <h3 class="cart-item-name">${item.name}</h3>
                <p class="cart-item-price">$${item.price.toFixed(2)}</p>
                <div class="cart-item-quantity">
                    <button class="quantity-btn" data-id="${item.id}" data-change="-1" aria-label="Decrease">-</button>
                    <input type="number" class="quantity-input" value="${item.quantity}" min="1" readonly aria-label="Quantity">
                    <button class="quantity-btn" data-id="${item.id}" data-change="1" aria-label="Increase">+</button>
                </div>
                <p><strong>Subtotal:</strong> $${(item.price * item.quantity).toFixed(2)}</p>
            </div>
            <button class="cart-item-remove" data-id="${item.id}" aria-label="Remove item"><i class="fas fa-trash"></i></button>
        `;
        container.appendChild(div);
    });

    // Attach handlers for quantity and remove buttons
    container.querySelectorAll('.quantity-btn').forEach(btn => {
        btn.addEventListener('click', function () {
            const id = Number(this.dataset.id);
            const change = Number(this.dataset.change);
            updateQuantity(id, change);
        });
    });

    container.querySelectorAll('.cart-item-remove').forEach(btn => {
        btn.addEventListener('click', function () {
            const id = Number(this.dataset.id);
            removeFromCart(id);
        });
    });

    // Update totals
    updateCartSummaryElements(calculateCartTotals());
}

/* -------------------------
   Pagination Helpers
   ------------------------- */
function updatePaginationUI() {
    const totalPages = Math.max(1, Math.ceil(filteredProductsList.length / itemsPerPage));
    const pageInfo = document.getElementById('pageInfo');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    if (pageInfo) pageInfo.textContent = `Page ${currentPage} of ${totalPages}`;
    if (prevBtn) {
        prevBtn.disabled = currentPage <= 1;
        prevBtn.style.opacity = currentPage <= 1 ? '0.5' : '1';
    }
    if (nextBtn) {
        nextBtn.disabled = currentPage >= totalPages;
        nextBtn.style.opacity = currentPage >= totalPages ? '0.5' : '1';
    }
}

function displayProductsWithPagination(productsToDisplay, containerId = 'productsGrid') {
    filteredProductsList = Array.isArray(productsToDisplay) ? productsToDisplay : [...products];
    // ensure currentPage is within bounds
    const totalPages = Math.max(1, Math.ceil(filteredProductsList.length / itemsPerPage));
    if (currentPage > totalPages) currentPage = totalPages;
    if (currentPage < 1) currentPage = 1;
    displayCurrentPage(containerId);
    updatePaginationUI();
}

function displayCurrentPage(containerId = 'productsGrid') {
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const pageItems = filteredProductsList.slice(start, end);
    displayProducts(pageItems, containerId);
    // scroll to products section
    const productsSection = document.querySelector('.products-container');
    if (productsSection) productsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function goToNextPage() {
    const totalPages = Math.max(1, Math.ceil(filteredProductsList.length / itemsPerPage));
    if (currentPage < totalPages) {
        currentPage++;
        displayCurrentPage();
        updatePaginationUI();
    }
}

function goToPreviousPage() {
    if (currentPage > 1) {
        currentPage--;
        displayCurrentPage();
        updatePaginationUI();
    }
}

/* -------------------------
   Search / Filter / Sort
   ------------------------- */
function searchProducts() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return filterAndSortProducts();
    const q = searchInput.value.toLowerCase().trim();
    if (!q) return filterAndSortProducts();
    const results = products.filter(p =>
        p.name.toLowerCase().includes(q) ||
        (p.description || '').toLowerCase().includes(q) ||
        (p.category || '').toLowerCase().includes(q)
    );
    currentPage = 1;
    displayProductsWithPagination(results);
}

function filterAndSortProducts() {
    const categoryFilter = document.getElementById('categoryFilter');
    const sortFilter = document.getElementById('sortFilter');
    const searchInput = document.getElementById('searchInput');

    let list = [...products];

    // search
    if (searchInput && searchInput.value.trim() !== '') {
        const q = searchInput.value.toLowerCase().trim();
        list = list.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
    }

    // category
    if (categoryFilter && categoryFilter.value && categoryFilter.value !== 'all') {
        list = list.filter(p => p.category === categoryFilter.value);
    }

    // sort
    if (sortFilter) {
        const v = sortFilter.value;
        if (v === 'price-low') list.sort((a, b) => a.price - b.price);
        else if (v === 'price-high') list.sort((a, b) => b.price - a.price);
        else if (v === 'name') list.sort((a, b) => a.name.localeCompare(b.name));
    }

    currentPage = 1;
    displayProductsWithPagination(list);
}

/* -------------------------
   Product Detail Page Loader
   ------------------------- */
function loadProductDetail() {
    const container = document.getElementById('productDetailGrid');
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    if (!id) {
        container.innerHTML = '<p>Product ID missing.</p>';
        return;
    }

    const product = findProductById(id);
    if (!product) {
        container.innerHTML = '<p>Product not found.</p>';
        return;
    }

    container.innerHTML = `
        <div class="product-detail-image-wrapper">
            <img src="${product.image}" alt="${product.name}" class="product-detail-image">
        </div>
        <div class="product-detail-info">
            <h1>${product.name}</h1>
            <div class="product-detail-price">$${product.price.toFixed(2)}</div>
            ${generateStars(product.rating)}
            <p class="product-detail-description">${product.description}</p>
            <div class="product-detail-actions">
                <label class="quantity-selector">
                    <span>Quantity:</span>
                    <input type="number" id="detailQty" min="1" value="1" style="width:60px; margin-left:8px;">
                </label>
                <button id="detailAddBtn" class="btn btn-primary">Add to Cart</button>
            </div>
        </div>
    `;

    const addBtn = document.getElementById('detailAddBtn');
    if (addBtn) {
        addBtn.addEventListener('click', function () {
            const qtyInput = document.getElementById('detailQty');
            const qty = Math.max(1, Number(qtyInput.value) || 1);
            addToCart(product.id, qty);
        });
    }
}

/* -------------------------
   Checkout display
   ------------------------- */
function displayCheckout() {
    const orderItems = document.getElementById('orderItems');
    if (!orderItems) return;
    orderItems.innerHTML = '';
    cart.forEach(item => {
        const el = document.createElement('div');
        el.style.cssText = 'display:flex;justify-content:space-between;padding:0.5rem 0;border-bottom:1px solid #eee';
        el.innerHTML = `<span>${item.name} (x${item.quantity})</span><span>$${(item.price * item.quantity).toFixed(2)}</span>`;
        orderItems.appendChild(el);
    });

    const totals = calculateCartTotals();
    if (document.getElementById('checkoutSubtotal')) document.getElementById('checkoutSubtotal').textContent = `$${totals.subtotal}`;
    if (document.getElementById('checkoutTotal')) document.getElementById('checkoutTotal').textContent = `$${totals.total}`;
}

/* ================================
   Testimonial Carousel Logic
   ================================ */
document.addEventListener("DOMContentLoaded", () => {
    const track = document.querySelector(".carousel-track");
    const items = Array.from(document.querySelectorAll(".carousel-item"));
    const prevBtn = document.querySelector(".prev-btn");
    const nextBtn = document.querySelector(".next-btn");

    if (!track) return; // If carousel isn't on this page

    let index = 0;
    const total = items.length;

    function updateCarousel() {
        track.style.transform = `translateX(-${index * 100}%)`;
    }

    nextBtn.addEventListener("click", () => {
        index = (index + 1) % total;
        updateCarousel();
    });

    prevBtn.addEventListener("click", () => {
        index = (index - 1 + total) % total;
        updateCarousel();
    });

    // Auto-slide every 5 seconds
    setInterval(() => {
        index = (index + 1) % total;
        updateCarousel();
    }, 5000);
});


/* -------------------------
   Initialization on load
   ------------------------- */
document.addEventListener('DOMContentLoaded', function () {
    // load cart from storage
    cart = loadCartFromStorage();
    updateCartCount();

    // Homepage featured products 
    if (document.getElementById('featuredProducts')) {
        // show first 8 as featured
        displayProducts(products.slice(0, 8), 'featuredProducts');
    }

    // Products page (grid + filters)
    if (document.getElementById('productsGrid') && !document.getElementById('featuredProducts')) {
        currentPage = 1;
        displayProductsWithPagination(products);

        const categoryFilter = document.getElementById('categoryFilter');
        const sortFilter = document.getElementById('sortFilter');
        const searchInput = document.getElementById('searchInput');
        const searchBtn = document.getElementById('searchBtn');
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');

        if (categoryFilter) categoryFilter.addEventListener('change', filterAndSortProducts);
        if (sortFilter) sortFilter.addEventListener('change', filterAndSortProducts);
        if (searchInput) {
            searchInput.addEventListener('input', function (e) {
                
                if (searchInput.value.trim() === '') {
                    filterAndSortProducts();
                } else {
                    searchProducts();
                }
            });
            searchInput.addEventListener('keypress', function (e) {
                if (e.key === 'Enter') searchProducts();
            });
        }
        if (searchBtn) searchBtn.addEventListener('click', searchProducts);
        if (prevBtn) prevBtn.addEventListener('click', goToPreviousPage);
        if (nextBtn) nextBtn.addEventListener('click', goToNextPage);
    }

    // Cart page
    if (document.getElementById('cartItemsContainer')) {
        displayCart();
        const clearCartBtn = document.getElementById('clearCartBtn');
        if (clearCartBtn) clearCartBtn.addEventListener('click', clearCart);
    }

    // Product detail page
    if (document.getElementById('productDetailGrid')) {
        loadProductDetail();
    }

    // Checkout page
    if (document.getElementById('checkoutForm')) {
        displayCheckout();
        const checkoutForm = document.getElementById('checkoutForm');
        if (checkoutForm) checkoutForm.addEventListener('submit', function (e) {
            e.preventDefault();
            alert('Checkout simulation - order placed');
            cart = [];
            saveCartToStorage();
            updateCartCount();
            window.location.href = 'index.html';
        });
    }

    // Login/Register forms 
    const loginForm = document.getElementById('loginForm');
    if (loginForm) loginForm.addEventListener('submit', function (e) { e.preventDefault(); });

    // Mobile menu toggle
    const bar = document.getElementById('bar');
    const close = document.getElementById('close');
    const navbar = document.getElementById('navbar');
    if (bar && navbar) bar.addEventListener('click', () => navbar.classList.add('active'));
    if (close && navbar) close.addEventListener('click', () => navbar.classList.remove('active'));
});


/* ===================
   END OF JAVASCRIPT
   =================== */

