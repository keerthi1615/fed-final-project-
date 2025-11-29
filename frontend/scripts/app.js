// ===========================
// PRODUCT DATA (INDIAN ITEMS)
// ===========================

const productData = [
    {
        id: 1,
        name: "Organic Basmati Rice",
        farmer: "Punjab Agro Farms",
        price: 120,
        category: "Processed Foods",
        region: "North",
        image: "../assets/rice.jpg"
    },
    {
        id: 2,
        name: "Fresh Red Tomatoes",
        farmer: "Himachal Growers",
        price: 40,
        category: "Fresh Produce",
        region: "North",
        image: "../assets/tomato.jpg"
    },
    {
        id: 3,
        name: "Homemade Chilli Flakes",
        farmer: "Andhra Spice House",
        price: 60,
        category: "Processed Foods",
        region: "South",
        image: "../assets/chilliflakes.jpg"
    },
    {
        id: 4,
        name: "Organic Turmeric Powder",
        farmer: "Tamil Nadu Herbal Farms",
        price: 90,
        category: "Processed Foods",
        region: "South",
        image: "../assets/turmeric.jpg"
    },
    {
        id: 5,
        name: "Sweet Corn Pack",
        farmer: "Karnataka Greenfields",
        price: 35,
        category: "Fresh Produce",
        region: "South",
        image: "../assets/corn.jpg"
    },
    {
        id: 6,
        name: "Handmade Bamboo Basket",
        farmer: "Assam Rural Handicrafts",
        price: 250,
        category: "Handmade Goods",
        region: "East",
        image: "../assets/basket.jpg"
    },
    {
        id: 7,
        name: "Groundnut Oil (Cold-pressed)",
        farmer: "Gujarat Organic Oils",
        price: 180,
        category: "Processed Foods",
        region: "West",
        image: "../assets/oil.jpg"
    }
];


// ===========================
// PRICE RANGE DISPLAY
// ===========================

const priceRange = document.getElementById("price-range");
const maxPriceDisplay = document.getElementById("max-price-display");

if (priceRange) {
    priceRange.addEventListener("input", () => {
        maxPriceDisplay.textContent = `₹${priceRange.value}`;
    });
}


// ===========================
// RENDER PRODUCTS
// ===========================

function renderProducts(list) {
    const productGrid = document.getElementById("productGrid");

    if (!productGrid) return;

    productGrid.innerHTML = ""; // Clear old content

    list.forEach(product => {
        productGrid.innerHTML += `
            <div class="product-card">

                <div class="product-image-placeholder">
                    <img src="${product.image}" 
                         alt="${product.name}" 
                         style="width: 100%; height: 200px; object-fit: cover; border-radius: 8px;">
                </div>

                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p>Farmer: ${product.farmer}</p>
                    <p class="product-price">₹${product.price}</p>
                    <button class="btn-cart">Add to Cart</button>
                </div>
            </div>
        `;
    });
}

// Initial render
renderProducts(productData);


// ===========================
// APPLY FILTERS
// ===========================

const applyFiltersBtn = document.getElementById("apply-filters-btn");

if (applyFiltersBtn) {
    applyFiltersBtn.addEventListener("click", () => {
        
        const selectedCategories = Array.from(
            document.querySelectorAll("input[name='category']:checked")
        ).map(c => c.value);

        const maxPrice = parseInt(priceRange.value);


        // FILTER LOGIC
        const filtered = productData.filter(product =>
            selectedCategories.includes(product.category) &&
            product.price <= maxPrice
        );

        renderProducts(filtered);
    });
}
