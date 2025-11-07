// scripts/app.js

// =========================================================
// 1. SIMULATED PRODUCT DATA
// =========================================================
const productData = [
    {
        id: 1,
        name: "Artisan Lavender Honey",
        farmer: "Sweet Clover Apiaries",
        price: 12.50,
        category: "Processed Foods",
        region: "North",
        image: "Honey Image"
    },
    {
        id: 2,
        name: "Hand-Dried Chili Flakes",
        farmer: "Spicy Harvest Farms",
        price: 4.99,
        category: "Processed Foods",
        region: "South",
        image: "Spice Image"
    },
    {
        id: 3,
        name: "Woven Palm Baskets",
        farmer: "Rural Craft Collective",
        price: 25.00,
        category: "Handmade Goods",
        region: "East",
        image: "Craft Image"
    },
    {
        id: 4,
        name: "Organic Coffee Beans",
        farmer: "Highland Growers",
        price: 15.75,
        category: "Processed Foods",
        region: "North",
        image: "Coffee Image"
    },
    {
        id: 5,
        name: "Aged Goat Cheese",
        farmer: "Meadow Dairy",
        price: 18.00,
        category: "Processed Foods",
        region: "West",
        image: "Cheese Image"
    }
];

// Variable to store the currently active products for display (used for initial load)
let activeProducts = [...productData]; 


// =========================================================
// 2. RENDERING LOGIC (Converts JS objects to HTML cards)
// =========================================================
function renderProducts(products) {
    // Check for the product grid element (ensures this only runs on the product page)
    const grid = document.querySelector('.product-grid');
    if (!grid) return; 

    grid.innerHTML = ''; // Clear previous products

    if (products.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1 / -1; text-align: center; color: #777;">No products found matching your filters.</p>';
        return;
    }

    products.forEach(product => {
        const productCard = `
            <div class="product-card" data-category="${product.category}">
                <div class="product-image-placeholder">
                    <p>${product.image}</p>
                </div>
                <div class="product-info">
                    <h3 class="product-name">${product.name}</h3>
                    <p class="farmer-info">Farmer: ${product.farmer}</p>
                    <p class="product-price">$${product.price.toFixed(2)}</p>
                    <button class="btn-cart">Add to Cart</button>
                </div>
            </div>
        `;
        grid.innerHTML += productCard;
    });
}
// Function to render the farmer's inventory table
function renderInventory() {
    const inventoryBody = document.getElementById('inventory-list');
    if (!inventoryBody) return; // Exit if not on the dashboard

    inventoryBody.innerHTML = '';

    // We'll use the same productData array for inventory simulation
    productData.forEach(product => {
        const row = `
            <tr>
                <td>${product.name}</td>
                <td>${product.category}</td>
                <td>$${product.price.toFixed(2)}</td>
                <td>${Math.floor(Math.random() * 100) + 1}</td> <td>
                    <button class="action-btn edit-btn">Edit</button>
                    <button class="action-btn delete-btn">Delete</button>
                </td>
            </tr>
        `;
        inventoryBody.innerHTML += row;
    });
}

// Initial call to render inventory when the dashboard loads
if (document.getElementById('inventory-list')) {
    renderInventory();
}


// =========================================================
// 3. FILTERING LOGIC
// =========================================================

// Get DOM elements (must be done outside the function for event listeners)
const applyBtn = document.getElementById('apply-filters-btn');
const priceRangeInput = document.getElementById('price-range');
const maxPriceDisplay = document.getElementById('max-price-display');


function applyFilters() {
    // 1. Start with the full, original product data array
    let filteredProducts = productData;

    // --- FILTER BY CATEGORY (CHECKBOXES) ---
    const categoryCheckboxes = document.querySelectorAll('input[name="category"]:checked');
    const selectedCategories = Array.from(categoryCheckboxes).map(cb => cb.value);

    // Filter products: If categories are selected, restrict the list
    if (selectedCategories.length > 0) {
        filteredProducts = filteredProducts.filter(product => 
            selectedCategories.includes(product.category)
        );
    }
    
    // --- FILTER BY PRICE RANGE (SLIDER) ---
    const maxPrice = priceRangeInput ? parseFloat(priceRangeInput.value) : Infinity;

    // Filter the products based on the maximum price
    if (isFinite(maxPrice)) {
        filteredProducts = filteredProducts.filter(product => 
            product.price <= maxPrice
        );
    }

    // Update the display with the final filtered list
    renderProducts(filteredProducts);
}


// =========================================================
// 4. EVENT LISTENERS AND INITIAL CALL
// =========================================================

// Event listener for the Price Range Slider display
if (priceRangeInput) {
    priceRangeInput.addEventListener('input', (e) => {
        // Update the displayed price value as the user slides
        maxPriceDisplay.textContent = `$${e.target.value}`;
    });
}

// Add event listener to the "Apply Filters" button
if (applyBtn) {
    applyBtn.addEventListener('click', applyFilters);
}

// Initial call: Display all products when the script loads on the product page
if (document.querySelector('.product-grid')) {
    renderProducts(activeProducts);
}// =========================================================
// 5. FARMER DASHBOARD LOGIC
// =========================================================

const dashboardNavLinks = document.querySelectorAll('.dashboard-nav a');
const dashboardSections = document.querySelectorAll('.dashboard-section');

// Function to handle switching between dashboard sections
function switchDashboardView(e) {
    // Prevent the default jump action of the anchor tag
    e.preventDefault(); 
    
    // Get the ID of the target section (e.g., '#add-product')
    const targetId = e.target.getAttribute('href'); 

    // 1. Update Active Link Styling
    dashboardNavLinks.forEach(link => link.classList.remove('active'));
    e.target.classList.add('active');

    // 2. Switch Visibility of Content Sections
    dashboardSections.forEach(section => {
        section.classList.remove('active-view');
        section.classList.add('hidden-view');

        if ('#' + section.id === targetId) {
            section.classList.add('active-view');
            section.classList.remove('hidden-view');
        }
    });
}

// Attach the event listener to all navigation links
if (dashboardNavLinks.length > 0) {
    dashboardNavLinks.forEach(link => {
        link.addEventListener('click', switchDashboardView);
    });
}// Function to handle the form submission
const addProductForm = document.getElementById('add-product-form');

function handleAddProduct(e) {
    e.preventDefault(); // Stop the default browser form submission

    const formData = new FormData(addProductForm);
    const newProduct = {};
    
    // Loop through form data and build a clean product object
    for (const [key, value] of formData.entries()) {
        if (key !== 'image') { // Skip the file input for simplicity
            newProduct[key] = value;
        }
    }
    
    // Log the new product (Simulating saving to a database)
    console.log("New Product Listed (Simulated Save):", newProduct);
    
    // Provide user feedback
    alert(`Success! Product "${newProduct.name}" has been listed on the marketplace.`);
    
    // Clear the form and switch back to the Inventory view
    addProductForm.reset();
    
    // Optional: Switch view back to 'My Products'
    document.querySelector('.dashboard-nav a[href="#my-products"]').click();
}

// Attach the event listener to the form
if (addProductForm) {
    addProductForm.addEventListener('submit', handleAddProduct);
}