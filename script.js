
/* =====================================
   DEW & BLOOM - E-COMMERCE WEBSITE
   Complete JavaScript
===================================== */


/* 1. PRODUCT DATA */

const products = [
    {
        id: 1,
        name: "Hydrating Face Serum",
        price: 499,
        category: "Serum",
        description: "A lightweight serum for everyday skincare.",
        image: "images/serum.jpg"
    },

    {
        id: 2,
        name: "Gentle Face Cleanser",
        price: 299,
        category: "Cleanser",
        description: "A gentle daily facial cleansing product.",
        image: "images/cleanser.jpg"
    },

    {
        id: 3,
        name: "Daily Moisturizer",
        price: 399,
        category: "Moisturizer",
        description: "A moisturizing cream for daily care.",
        image: "images/moisturizer.jpg"
    },

    {
        id: 4,
        name: "Vitamin C Serum",
        price: 599,
        category: "Serum",
        description: "A brightening-inspired skincare serum.",
        image: "images/vitamin-c.jpg"
    },

    {
        id: 5,
        name: "Night Repair Cream",
        price: 449,
        category: "Cream",
        description: "A rich cream for your evening routine.",
        image: "images/night-cream.jpg"
    },

    {
        id: 6,
        name: "Rose Face Mist",
        price: 249,
        category: "Mist",
        description: "A refreshing facial mist for daily use.",
        image: "images/mist.jpg"
    },


{
    id: 7,
    name: "Hydrating Rose Toner",
    price: 349,
    category: "Toner",
    description: "A refreshing toner for hydrated skin.",
    image: "images/toner.jpg"
},

{
    id: 8,
    name: "Daily Sunscreen SPF 50",
    price: 549,
    category: "Sunscreen",
    description: "Lightweight daily sun protection.",
    image: "images/sunscreen.jpg"
},

{
    id: 9,
    name: "Nourishing Face Oil",
    price: 399,
    category: "Face Oil",
    description: "A nourishing facial oil for your skincare routine.",
    image: "images/face-oil.webp"
},

{
    id: 10,
    name: "Overnight Sleeping Mask",
    price: 499,
    category: "Mask",
    description: "A creamy overnight skincare mask.",
    image: "images/sleeping-mask.jpg"
},


{
    id: 11,
    name: "Aloe Vera Gel",
    price: 199,
    category: "Moisturizer",
    description: "A lightweight aloe-inspired gel.",
    image: "images/aloe-gel.jpg"
},

{
    id: 12,
    name: "Under Eye Cream",
    price: 299,
    category: "Cream",
    description: "A gentle cream for your under-eye routine.",
    image: "images/eye-cream.png"
}


];


/* 2. CART DATA */

let cart = [];


/* 3. GET HTML ELEMENTS */

const productContainer =
    document.getElementById("productContainer");

const searchInput =
    document.getElementById("searchInput");

const categoryFilter =
    document.getElementById("categoryFilter");

const sortProducts =
    document.getElementById("sortProducts");

const cartCount =
    document.getElementById("cartCount");

const cartButton =
    document.querySelector(".cart-button")||
    document.querySelector(".cart-btn");


/* 4. DISPLAY PRODUCTS */

function displayProducts() {

    const searchText =
        searchInput.value.toLowerCase().trim();

    const selectedCategory =
        categoryFilter.value;

    const sortValue =
        sortProducts.value;


    // SEARCH AND FILTER

    let filteredProducts = products.filter(product => {

        const matchesSearch =
            product.name.toLowerCase().includes(searchText) ||
            product.description.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;

    });


    // SORT PRODUCTS

    if (sortValue === "low") {

        filteredProducts.sort(
            (a, b) => a.price - b.price
        );

    }

    else if (sortValue === "high") {

        filteredProducts.sort(
            (a, b) => b.price - a.price
        );

    }

    else if (sortValue === "name") {

        filteredProducts.sort(
            (a, b) => a.name.localeCompare(b.name)
        );

    }


    // CLEAR OLD PRODUCTS

    productContainer.innerHTML = "";


    // NO PRODUCTS FOUND

    if (filteredProducts.length === 0) {

        productContainer.innerHTML = `
            <p class="no-products">
                No products found.
                Try another search!
            </p>
        `;

        return;

    }


    // CREATE PRODUCT CARDS

    filteredProducts.forEach(product => {

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `

            <img
                src="${product.image}"
                alt="${product.name}"
            >

            <div class="product-info">

                <h3>${product.name}</h3>

                <p>${product.description}</p>

                <span class="product-price">
                    ₹${product.price}
                </span>

                <div class="product-actions">

                    <button
                        class="add-btn"
                        data-id="${product.id}">
                        Add to Cart
                    </button>

                    <button
                        class="details-btn"
                        data-id="${product.id}">
                        View Details
                    </button>

                </div>

            </div>

        `;

        productContainer.appendChild(card);

    });

}


/* 5. SEARCH AND FILTER EVENTS */

searchInput.addEventListener(
    "input",
    displayProducts
);

categoryFilter.addEventListener(
    "change",
    displayProducts
);

sortProducts.addEventListener(
    "change",
    displayProducts
);


/* 6. ADD TO CART */

function addToCart(id) {

    const product = products.find(
        item => item.id === id
    );

    if (!product) return;

    const existingItem = cart.find(
        item => item.id === id
    );

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            ...product,
            quantity: 1
        });

    }

    updateCartCount();

    alert(product.name + " added to your cart!");

}


/* 7. UPDATE CART COUNT */

function updateCartCount() {

    const count = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    cartCount.textContent = count;

}


/* 8. PRODUCT BUTTON EVENTS */

productContainer.addEventListener(
    "click",
    function(event) {

        const button = event.target.closest("button");

        if (!button) return;

        const id = Number(button.dataset.id);

        if (button.classList.contains("add-btn")) {

            addToCart(id);

        }

        else if (button.classList.contains("details-btn")) {

            showProductDetails(id);

        }

    }
);


/* 9. PRODUCT DETAILS POPUP */

function showProductDetails(id) {

    const product = products.find(
        item => item.id === id
    );

    if (!product) return;

    const modal = document.createElement("div");

    modal.className = "modal-overlay";

    modal.innerHTML = `

        <div class="modal-content">

            <button class="close-btn">
                Close ✕
            </button>

            <img
                src="${product.image}"
                alt="${product.name}"
            >

            <h2>${product.name}</h2>

            <p>${product.description}</p>

            <p>Category: ${product.category}</p>

            <h3>₹${product.price}</h3>

            <br>

            <button class="add-btn detail-add">
                Add to Cart
            </button>

        </div>

    `;

    document.body.appendChild(modal);

    modal.querySelector(".close-btn").onclick = () => {
        modal.remove();
    };

    modal.querySelector(".detail-add").onclick = () => {

        addToCart(id);

        modal.remove();

    };

    modal.addEventListener("click", event => {

        if (event.target === modal) {
            modal.remove();
        }

    });

}


/* 10. OPEN SHOPPING CART */

cartButton.addEventListener(
    "click",
    showCart
);


/* 11. DISPLAY SHOPPING CART */

function showCart() {

    const modal = document.createElement("div");

    modal.className = "modal-overlay";

    document.body.appendChild(modal);


    function renderCart() {

        const total = cart.reduce(
            (sum, item) =>
                sum + item.price * item.quantity,
            0
        );

        modal.innerHTML = `

            <div class="modal-content">

                <button class="close-btn">
                    Close ✕
                </button>

                <h2>Your Shopping Cart</h2>

                <div class="cart-items">

                    ${
                        cart.length === 0

                        ? "<p>Your cart is empty.</p>"

                        : cart.map(item => `

                            <div class="cart-item">

                                <div>

                                    <strong>${item.name}</strong>

                                    <p>
                                        ₹${item.price}
                                        × ${item.quantity}
                                    </p>

                                </div>

                                <div>

                                    <button
                                        data-action="decrease"
                                        data-id="${item.id}">
                                        −
                                    </button>

                                    <button
                                        data-action="increase"
                                        data-id="${item.id}">
                                        +
                                    </button>

                                    <button
                                        data-action="remove"
                                        data-id="${item.id}">
                                        Remove
                                    </button>

                                </div>

                            </div>

                        `).join("")

                    }

                </div>

                <p class="cart-total">
                    Total: ₹${total}
                </p>

            </div>

        `;

    }


    renderCart();


    /* CART BUTTON EVENTS */

    modal.addEventListener(
        "click",
        function(event) {

            if (event.target.classList.contains("close-btn")) {

                modal.remove();

                return;

            }

            if (event.target === modal) {

                modal.remove();

                return;

            }


            const action = event.target.dataset.action;

            const id = Number(event.target.dataset.id);

            if (!action) return;


            const item = cart.find(
                product => product.id === id
            );

            if (!item) return;


            // INCREASE QUANTITY

            if (action === "increase") {

                item.quantity++;

            }


            // DECREASE QUANTITY

            else if (action === "decrease") {

                item.quantity--;

                if (item.quantity <= 0) {

                    cart = cart.filter(
                        product => product.id !== id
                    );

                }

            }


            // REMOVE PRODUCT

            else if (action === "remove") {

                cart = cart.filter(
                    product => product.id !== id
                );

            }


            updateCartCount();

            renderCart();

        }
    );

}


/* 12. INITIALIZE WEBSITE */

displayProducts();

updateCartCount();

console.log("Dew & Bloom website loaded successfully!");
