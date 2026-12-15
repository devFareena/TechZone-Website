// ========================================
// TECHZONE - PRODUCT DATA
// ========================================

// ========================================
// FIREBASE CONNECTION
// ========================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import {
    getFirestore,
    collection,
    getDocs,
    doc,
    setDoc
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyB6_UGHa7gezb_RwpU5MXV-FfrN6Y_Jzdw",
    authDomain: "techzone-9ce33.firebaseapp.com",
    projectId: "techzone-9ce33",
    storageBucket: "techzone-9ce33.firebasestorage.app",
    messagingSenderId: "656112504888",
    appId: "1:656112504888:web:3943eaf092582f959e56cd"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Load Products from Firestore
async function loadProductsFromFirestore() {
    try {
        const snapshot = await getDocs(collection(db, "products"));

        products = snapshot.docs
    .filter((document) => /^product([1-9]|1[0-5])$/.test(document.id))
    .map((document) => document.data());

        console.log("Products Loaded from Firestore:", products.length);

        applyFilters();

    } catch (error) {
        console.error("Error Loading Products:", error);
    }
}

// Test Firestore Database Connection
async function testFirestore() {
    try {
        const snapshot = await getDocs(collection(db, "products"));

        console.log("Firestore Connected Successfully!");
        console.log("Total Products in Database:", snapshot.size);

    } catch (error) {
        console.error("Firestore Error:", error);
    }
}

testFirestore();
console.log("Firebase Connected Successfully!");

let products = [
    // MOBILES
    {
        id: 1,
        name: "iPhone 16",
        brand: "Apple",
        category: "Mobiles",
        price: 249999,
        rating: 4.8,
        badge: "Popular",
        image: "1.jpeg",
        description: "Premium smartphone with a powerful camera.",
        specs: "128GB Storage | OLED Display"
    },
    {
        id: 2,
        name: "Galaxy S24",
        brand: "Samsung",
        category: "Mobiles",
        price: 189999,
        rating: 4.7,
        badge: "Trending",
        image: "2.png",
        description: "A sleek Samsung smartphone for everyday use.",
        specs: "256GB Storage | AMOLED Display"
    },
    {
        id: 3,
        name: "Google Pixel 9",
        brand: "Google",
        category: "Mobiles",
        price: 219999,
        rating: 4.6,
        badge: "New",
        image: "3.png",
        description: "Smartphone with advanced photography features.",
        specs: "128GB Storage | OLED Display"
    },

    // LAPTOPS
    {
        id: 4,
        name: "MacBook Air",
        brand: "Apple",
        category: "Laptops",
        price: 299999,
        rating: 4.9,
        badge: "Top Rated",
        image: "4.png", 
        description: "Lightweight laptop for work and study.",
        specs: "8GB RAM | SSD Storage"
    },
    {
        id: 5,
        name: "Dell XPS",
        brand: "Dell",
        category: "Laptops",
        price: 279999,
        rating: 4.6,
        badge: "Premium",
        image: "5.png",
        description: "A stylish laptop for productivity.",
        specs: "16GB RAM | SSD Storage"
    },
    {
        id: 6,
        name: "HP Pavilion",
        brand: "HP",
        category: "Laptops",
        price: 159999,
        rating: 4.5,
        badge: "Value Pick",
        image: "6.png",
        description: "A versatile laptop for students and daily tasks.",
        specs: "8GB RAM | SSD Storage"
    },

    // HEADPHONES
    {
        id: 7,
        name: "Sony Headphones",
        brand: "Sony",
        category: "Headphones",
        price: 24999,
        rating: 4.8,
        badge: "Bestseller",
        image: "7.png",
        description: "Enjoy immersive sound and music.",
        specs: "Wireless | Over-ear"
    },
    {
        id: 8,
        name: "Apple Headphones",
        brand: "Apple",
        category: "Headphones",
        price: 54999,
        rating: 4.7,
        badge: "Featured",
        image: "8.png",
        description: "Comfortable headphones with modern styling.",
        specs: "Wireless | Over-ear"
    },
    {
        id: 9,
        name: "JBL Tune",
        brand: "JBL",
        category: "Headphones",
        price: 14999,
        rating: 4.5,
        badge: "Trending",
        image: "9.png",
        description: "Wireless headphones for music and entertainment.",
        specs: "Wireless | Lightweight Design"
    },

    // KEYBOARDS
    {
        id: 10,
        name: "Logitech Keyboard",
        brand: "Logitech",
        category: "Keyboards",
        price: 8999,
        rating: 4.5,
        badge: "Popular",
        image: "10.png",
        description: "A comfortable keyboard for daily typing.",
        specs: "USB | Full-size Keyboard"
    },
    {
        id: 11,
        name: "Mechanical RGB Keyboard",
        brand: "Redragon",
        category: "Keyboards",
        price: 12999,
        rating: 4.6,
        badge: "Gaming",
        image: "11.png",
        description: "A gaming keyboard with mechanical-style keys.",
        specs: "RGB Lighting | Gaming Design"
    },
    {
        id: 12,
        name: "Wireless Keyboard",
        brand: "Logitech",
        category: "Keyboards",
        price: 6999,
        rating: 4.4,
        badge: "Wireless",
        image: "12.png",
        description: "A wireless keyboard for a tidy workspace.",
        specs: "Wireless | Compact Design"
    },

    // ACCESSORIES
    {
        id: 13,
        name: "Sony Earbuds",
        brand: "Sony",
        category: "Accessories",
        price: 12999,
        rating: 4.4,
        badge: "New",
        image: "13.png",
        description: "Compact earbuds for music on the go.",
        specs: "Wireless | Compact Design"
    },
    {
        id: 14,
        name: "Wireless Mouse",
        brand: "Logitech",
        category: "Accessories",
        price: 4999,
        rating: 4.5,
        badge: "Essential",
        image: "14.png",
        description: "A comfortable mouse for everyday computer use.",
        specs: "Wireless | Ergonomic Design"
    },
    {
        id: 15,
        name: "USB-C Fast Charger",
        brand: "Anker",
        category: "Accessories",
        price: 5999,
        rating: 4.6,
        badge: "Useful",
        image: "15.png",
        description: "A compact charging accessory for compatible devices.",
        specs: "USB-C | Compact Design"
    }
];

// One-time sync of website products to Firestore
async function syncProductsToFirestore() {
    try {
        for (const product of products) {
            await setDoc(
                doc(db, "products", `product${product.id}`),
                product
            );
        }

        console.log("All 15 products updated in Firestore!");

    } catch (error) {
        console.error("Product sync failed:", error);
    }
}
//syncProductsToFirestore();
// ========================================
// IMAGE FALLBACK
// Agar koi bhi image load na ho (products, wishlist,
// cart, modal) to "No Image" placeholder dikhega
// ========================================

const PLACEHOLDER_IMAGE =
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300">' +
        '<rect width="300" height="300" fill="#F0ECFF"/>' +
        '<text x="50%" y="50%" text-anchor="middle" fill="#6C4CF1" ' +
        'font-family="Arial" font-size="20">No Image</text></svg>'
    );

document.addEventListener(
    "error",
    function (event) {
        const img = event.target;

        if (img.tagName === "IMG" && !img.dataset.fallbackApplied) {
            img.dataset.fallbackApplied = "true";
            img.src = PLACEHOLDER_IMAGE;
        }
    },
    true
);

// ========================================
// HTML ELEMENTS
// ========================================

const productGrid = document.getElementById("productGrid");
const categoryCards = document.querySelectorAll(".category-card");

const productSearch = document.getElementById("productSearch");
const headerSearch = document.getElementById("searchInput");
const headerSearchBtn = document.getElementById("searchBtn");

const brandFilter = document.getElementById("brandFilter");
const maxPrice = document.getElementById("maxPrice");
const priceValue = document.getElementById("priceValue");
const sortProducts = document.getElementById("sortProducts");
const resetFilters = document.getElementById("resetFilters");

const wishlistNavBtn = document.getElementById("wishlistNavBtn");
const wishlistCount = document.getElementById("wishlistCount");
const wishlistHeadingCount = document.getElementById("wishlistHeadingCount");
const wishlistSection = document.getElementById("wishlistSection");
const wishlistGrid = document.getElementById("wishlistGrid");
const emptyWishlist = document.getElementById("emptyWishlist");
const closeWishlist = document.getElementById("closeWishlist");

const productsSection = document.getElementById("products");

// ========================================
// SELECTED CATEGORY
// ========================================

let selectedCategory = "all";

// ========================================
// WISHLIST DATA
// ========================================

let wishlist = [];

try {
    const savedWishlist = JSON.parse(
        localStorage.getItem("techzoneWishlist") || "[]"
    );

    wishlist = Array.isArray(savedWishlist)
        ? savedWishlist
            .filter(id => products.some(product => product.id === Number(id)))
            .map(Number)
        : [];
} catch (error) {
    wishlist = [];
}

// Save wishlist
function saveWishlist() {
    localStorage.setItem(
        "techzoneWishlist",
        JSON.stringify(wishlist)
    );

    updateWishlist();
}

// Check wishlist
function isWishlisted(productId) {
    return wishlist.includes(Number(productId));
}

// Add or remove wishlist item
function toggleWishlist(productId) {
    productId = Number(productId);

    if (isWishlisted(productId)) {
        wishlist = wishlist.filter(id => id !== productId);
    } else {
        wishlist.push(productId);
    }

    saveWishlist();
    applyFilters();
}

// ========================================
// DISPLAY WISHLIST
// ========================================

function updateWishlist() {
    wishlistCount.textContent = wishlist.length;
    wishlistHeadingCount.textContent = `(${wishlist.length})`;

    wishlistGrid.innerHTML = "";

    const savedProducts = products.filter(product =>
        isWishlisted(product.id)
    );

    emptyWishlist.hidden = savedProducts.length > 0;

    savedProducts.forEach(product => {
        const card = document.createElement("article");
        card.className = "product-card";

        card.innerHTML = `
            <div class="product-image">
                <span class="product-badge">${product.badge}</span>
                <img src="${product.image}" alt="${product.name}">
            </div>

            <div class="product-info">
                <span class="product-brand">${product.brand}</span>

                <h3>${product.name}</h3>

                <p class="product-rating">
                    ⭐ ${product.rating} / 5
                </p>

                <p class="product-price">
                    PKR ${product.price.toLocaleString("en-PK")}
                </p>

                <p>${product.specs}</p>

                <div class="wishlist-card-actions">
                    <button
                        class="add-cart-btn"
                        data-id="${product.id}"
                        type="button">
                        Add to Cart
                    </button>

                    <button
                        class="wishlist-remove-btn"
                        data-wishlist-remove="${product.id}"
                        type="button">
                        ♥ Remove
                    </button>
                </div>
            </div>
        `;

        wishlistGrid.appendChild(card);
    });
}

// ========================================
// DISPLAY PRODUCTS
// ========================================

function renderProducts(productList) {
    productGrid.innerHTML = "";

    productList.forEach(function (product) {
        const card = document.createElement("article");
        card.className = "product-card";

        card.innerHTML = `
            <div class="product-image">
                <span class="product-badge">${product.badge}</span>

                <img
                    src="${product.image}"
                    alt="${product.name}">
            </div>

            <div class="product-info">
                <span class="product-brand">${product.brand}</span>

                <h3>${product.name}</h3>

                <p class="product-rating">
                    ⭐ ${product.rating} / 5
                </p>

                <p class="product-price">
                    PKR ${product.price.toLocaleString("en-PK")}
                </p>

                <div class="product-actions">
                    <button
                        class="add-cart-btn"
                        data-id="${product.id}"
                        type="button">
                        Add to Cart
                    </button>

                    <button
                        class="details-btn"
                        data-id="${product.id}"
                        type="button">
                        Details
                    </button>

                    <button
                        class="wishlist-btn ${isWishlisted(product.id) ? "is-saved" : ""}"
                        data-wishlist-id="${product.id}"
                        type="button">
                        ${isWishlisted(product.id) ? "♥ Saved" : "♡ Wishlist"}
                    </button>
                </div>
            </div>
        `;

        productGrid.appendChild(card);
    });

    document.getElementById("resultsCount").textContent =
        `Showing ${productList.length} products`;

    document.getElementById("emptyMessage").hidden =
        productList.length !== 0;
}

// ========================================
// APPLY SEARCH AND FILTERS
// ========================================

function applyFilters() {
    const searchTerm = productSearch.value.toLowerCase().trim();
    const selectedBrand = brandFilter.value;
    const selectedPrice = Number(maxPrice.value);
    const selectedSort = sortProducts.value;

    let filteredProducts = products.filter(function (product) {
        const matchesCategory =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        const matchesSearch =
            product.name.toLowerCase().includes(searchTerm) ||
            product.brand.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm);

        const matchesBrand =
            selectedBrand === "all" ||
            product.brand === selectedBrand;

        const matchesPrice =
            product.price <= selectedPrice;

        return (
            matchesCategory &&
            matchesSearch &&
            matchesBrand &&
            matchesPrice
        );
    });

    // Sorting
    if (selectedSort === "low-high") {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (selectedSort === "high-low") {
        filteredProducts.sort((a, b) => b.price - a.price);
    } else if (selectedSort === "rating") {
        filteredProducts.sort((a, b) => b.rating - a.rating);
    }

    priceValue.textContent =
        selectedPrice.toLocaleString("en-PK");

    renderProducts(filteredProducts);
}

// ========================================
// NAVIGATION: HOME, CATEGORIES, PRODUCTS
// ========================================

// Home / Logo -> page ke bilkul top par
document.querySelectorAll('a[href="#home"], .logo').forEach(function (link) {
    link.addEventListener("click", function (event) {
        event.preventDefault();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
});

// Products / Shop Now -> saare products aur filters wapas
document.querySelectorAll('a[href="#products"]').forEach(function (link) {
    link.addEventListener("click", function () {
        selectedCategory = "all";
        productsSection.classList.remove("category-view");
        applyFilters();
    });
});

// ========================================
// CATEGORY BUTTONS
// Sirf us category ke products dikhayein
// (Our Collection heading aur filters hidden)
// ========================================

categoryCards.forEach(function (card) {
    card.addEventListener("click", function () {
        selectedCategory = card.dataset.category;

        // Purane filters clear karein (category view me hidden hote hain)
        productSearch.value = "";

        if (headerSearch) {
            headerSearch.value = "";
        }

        brandFilter.value = "all";
        maxPrice.value = maxPrice.max;
        sortProducts.value = "default";

        productsSection.classList.add("category-view");
        applyFilters();

        productsSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });
});

// ========================================
// SEARCH
// ========================================

// Product search
productSearch.addEventListener("input", function () {
    if (headerSearch) {
        headerSearch.value = productSearch.value;
    }

    applyFilters();
});

// Header search
if (headerSearch) {
    headerSearch.addEventListener("input", function () {
        productSearch.value = headerSearch.value;
        applyFilters();
    });
}

// Header search button
if (headerSearchBtn) {
    headerSearchBtn.addEventListener("click", function () {
        productSearch.value = headerSearch.value;

        // Search results ke liye all categories show karna
        selectedCategory = "all";
        productsSection.classList.remove("category-view");

        applyFilters();

        productsSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    });
}

// ========================================
// FILTER EVENTS
// ========================================

brandFilter.addEventListener("change", applyFilters);
maxPrice.addEventListener("input", applyFilters);
sortProducts.addEventListener("change", applyFilters);

// ========================================
// RESET FILTERS
// ========================================

resetFilters.addEventListener("click", function () {
    selectedCategory = "all";

    productSearch.value = "";

    if (headerSearch) {
        headerSearch.value = "";
    }

    brandFilter.value = "all";

    maxPrice.value = maxPrice.max;

    sortProducts.value = "default";

    // Products heading aur filters wapas show honge
    productsSection.classList.remove("category-view");

    applyFilters();
});

// ========================================
// INITIAL DISPLAY
// ========================================

loadProductsFromFirestore();

// ========================================
// PRODUCT DETAILS MODAL
// ========================================

const productModal = document.getElementById("productModal");
const closeModal = document.getElementById("closeModal");

const modalProductImage = document.getElementById("modalProductImage");
const modalProductBrand = document.getElementById("modalProductBrand");
const modalProductName = document.getElementById("modalProductName");
const modalProductRating = document.getElementById("modalProductRating");
const modalProductPrice = document.getElementById("modalProductPrice");
const modalProductDescription = document.getElementById("modalProductDescription");
const modalProductSpecs = document.getElementById("modalProductSpecs");

// Open product details and handle wishlist clicks
productGrid.addEventListener("click", function (event) {
    const wishlistButton = event.target.closest("[data-wishlist-id]");

    if (wishlistButton) {
        toggleWishlist(Number(wishlistButton.dataset.wishlistId));
        return;
    }

    const detailsButton = event.target.closest(".details-btn");

    if (!detailsButton) {
        return;
    }

    const productId = Number(detailsButton.dataset.id);

    const selectedProduct = products.find(function (product) {
        return product.id === productId;
    });

    if (!selectedProduct) {
        return;
    }

    // Pichli image ka fallback flag reset karein
    delete modalProductImage.dataset.fallbackApplied;

    modalProductImage.src = selectedProduct.image;
    modalProductImage.alt = selectedProduct.name;

    modalProductBrand.textContent = selectedProduct.brand;
    modalProductName.textContent = selectedProduct.name;

    modalProductRating.textContent =
        `⭐ ${selectedProduct.rating} / 5`;

    modalProductPrice.textContent =
        `PKR ${selectedProduct.price.toLocaleString("en-PK")}`;

    modalProductDescription.textContent =
        selectedProduct.description;

    modalProductSpecs.textContent =
        selectedProduct.specs;

    productModal.hidden = false;
});

// Close product details
closeModal.addEventListener("click", function () {
    productModal.hidden = true;
});

// Close details modal by clicking outside
productModal.addEventListener("click", function (event) {
    if (event.target === productModal) {
        productModal.hidden = true;
    }
});

// ========================================
// WISHLIST CONTROLS
// ========================================

wishlistNavBtn.addEventListener("click", function () {
    wishlistSection.hidden = false;

    wishlistSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

    updateWishlist();
});

closeWishlist.addEventListener("click", function () {
    wishlistSection.hidden = true;

    productsSection.scrollIntoView({
        behavior: "smooth"
    });
});

// Remove item from wishlist
wishlistGrid.addEventListener("click", function (event) {
    const removeButton = event.target.closest("[data-wishlist-remove]");

    if (removeButton) {
        toggleWishlist(
            Number(removeButton.dataset.wishlistRemove)
        );
    }
});

// ========================================
// SHOPPING CART
// ========================================

let cart = [];

const cartCount = document.getElementById("cartCount");
const cartBtn = document.getElementById("cartBtn");
const cartOverlay = document.getElementById("cartOverlay");
const closeCart = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");
const checkoutBtn = document.getElementById("checkoutBtn");

// Add product to cart
function addProductToCart(productId) {
    const selectedProduct = products.find(
        product => product.id === Number(productId)
    );

    if (!selectedProduct) {
        return;
    }

    const existingItem = cart.find(
        item => item.id === selectedProduct.id
    );

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            ...selectedProduct,
            quantity: 1
        });
    }

    updateCart();
}

// Handle Add to Cart button
function handleAddToCartClick(event) {
    const addButton = event.target.closest(".add-cart-btn");

    if (!addButton) {
        return;
    }

    addProductToCart(Number(addButton.dataset.id));

    addButton.textContent = "Added ✓";

    setTimeout(function () {
        if (addButton.isConnected) {
            addButton.textContent = "Add to Cart";
        }
    }, 1000);
}

productGrid.addEventListener("click", handleAddToCartClick);
wishlistGrid.addEventListener("click", handleAddToCartClick);

// ========================================
// UPDATE CART
// ========================================

function updateCart() {
    const totalItems = cart.reduce(function (total, item) {
        return total + item.quantity;
    }, 0);

    cartCount.textContent = totalItems;
    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML =
            '<p class="empty-cart">Your cart is empty 🛒</p>';
    } else {
        cart.forEach(function (item) {
            const cartItem = document.createElement("div");
            cartItem.className = "cart-item";

            cartItem.innerHTML = `
                <img src="${item.image}" alt="${item.name}">

                <div class="cart-item-info">
                    <h4>${item.name}</h4>

                    <p>
                        PKR ${item.price.toLocaleString("en-PK")}
                    </p>

                    <div class="quantity-controls">
                        <button
                            class="quantity-btn"
                            data-id="${item.id}"
                            data-action="decrease"
                            aria-label="Decrease quantity">
                            −
                        </button>

                        <span>${item.quantity}</span>

                        <button
                            class="quantity-btn"
                            data-id="${item.id}"
                            data-action="increase"
                            aria-label="Increase quantity">
                            +
                        </button>
                    </div>

                    <button
                        class="remove-item"
                        data-id="${item.id}"
                        type="button">
                        Remove
                    </button>
                </div>
            `;

            cartItems.appendChild(cartItem);
        });
    }

    const totalPrice = cart.reduce(function (total, item) {
        return total + item.price * item.quantity;
    }, 0);

    cartTotal.textContent =
        `PKR ${totalPrice.toLocaleString("en-PK")}`;
}

// Open cart
cartBtn.addEventListener("click", function () {
    cartOverlay.hidden = false;
    updateCart();
});

// Close cart
closeCart.addEventListener("click", function () {
    cartOverlay.hidden = true;
});

// Close cart by clicking outside
cartOverlay.addEventListener("click", function (event) {
    if (event.target === cartOverlay) {
        cartOverlay.hidden = true;
        productModal.hidden = true;
    }
});

// ========================================
// CART QUANTITY AND REMOVE CONTROLS
// ========================================

cartItems.addEventListener("click", function (event) {
    const button = event.target.closest("button");

    if (!button) {
        return;
    }

    const productId = Number(button.dataset.id);

    const item = cart.find(function (product) {
        return product.id === productId;
    });

    if (!item) {
        return;
    }

    if (button.classList.contains("quantity-btn")) {
        if (button.dataset.action === "increase") {
            item.quantity++;
        } else if (button.dataset.action === "decrease") {
            item.quantity--;

            if (item.quantity <= 0) {
                cart = cart.filter(function (product) {
                    return product.id !== productId;
                });
            }
        }
    } else if (button.classList.contains("remove-item")) {
        cart = cart.filter(function (product) {
            return product.id !== productId;
        });
    }

    updateCart();
});

// ========================================
// CLOSE MODALS WITH ESCAPE
// ========================================

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
        productModal.hidden = true;
        cartOverlay.hidden = true;
    }
});

// ========================================
// CHECKOUT
// ========================================

const checkoutSection = document.getElementById("checkoutSection");
const checkoutForm = document.getElementById("checkoutForm");
const checkoutItems = document.getElementById("checkoutItems");
const checkoutTotal = document.getElementById("checkoutTotal");
const backToShopping = document.getElementById("backToShopping");
const orderConfirmation = document.getElementById("orderConfirmation");
const confirmationMessage = document.getElementById("confirmationMessage");
const continueShopping = document.getElementById("continueShopping");

// Display checkout summary
function renderCheckoutSummary() {
    checkoutItems.innerHTML = "";

    cart.forEach(item => {
        const row = document.createElement("div");
        row.className = "checkout-item";

        row.innerHTML = `
            <span>${item.name} × ${item.quantity}</span>
            <strong>
                PKR ${(item.price * item.quantity).toLocaleString("en-PK")}
            </strong>
        `;

        checkoutItems.appendChild(row);
    });

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    checkoutTotal.textContent =
        `PKR ${total.toLocaleString("en-PK")}`;
}

// Checkout button
checkoutBtn.addEventListener("click", function () {
    if (cart.length === 0) {
        alert("Your cart is empty. Please add a product first.");
        return;
    }

    cartOverlay.hidden = true;
    checkoutSection.hidden = false;
    checkoutForm.hidden = false;
    orderConfirmation.hidden = true;

    renderCheckoutSummary();

    checkoutSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});

// Back to shopping
backToShopping.addEventListener("click", function () {
    checkoutSection.hidden = true;

    productsSection.scrollIntoView({
        behavior: "smooth"
    });
});

// Submit checkout form
checkoutForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty. Please add products before checkout.");
        checkoutSection.hidden = true;
        return;
    }

    const customerName =
        document.getElementById("customerName").value.trim();

    const orderId =
        "TZ" + Date.now().toString().slice(-8);

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    confirmationMessage.textContent =
        `Thank you, ${customerName}! Your demo order ${orderId} has been placed. Total: PKR ${total.toLocaleString("en-PK")}. Payment: Cash on Delivery.`;

    checkoutForm.hidden = true;
    orderConfirmation.hidden = false;

    cart = [];

    updateCart();
    renderCheckoutSummary();
});

// Continue shopping
continueShopping.addEventListener("click", function () {
    checkoutSection.hidden = true;

    checkoutForm.reset();
    checkoutForm.hidden = false;
    orderConfirmation.hidden = true;

    productsSection.scrollIntoView({
        behavior: "smooth"
    });
});

// ========================================
// INITIALIZE CART AND WISHLIST
// ========================================

updateCart();
updateWishlist();