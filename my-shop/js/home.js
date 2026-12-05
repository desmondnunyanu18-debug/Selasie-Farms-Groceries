document.addEventListener("DOMContentLoaded", () => {
    const featured = document.getElementById("featured-grid");

    if (featured) {
        featured.innerHTML = PRODUCTS
            .filter(p => p.featured)
            .slice(0, 4)
            .map(productCard)
            .join("");
    }

    
const cats = document.getElementById("category-grid");

if (cats) {
    const categoryImages = {
        "Flour & Mixes": "images/flour-mixes-category.jpg",
        "Spices & Condiments": "images/spices-condiments-category.png",
        "Traditional Foods": "images/traditional-foods-category.jpg",
        "Cereals & Drinks": "images/cereals-drinks-category.jpg",
        "Oils": "images/oils-category.png"
    };

    cats.innerHTML = CATEGORIES.map(cat => {
        const sample = PRODUCTS.find(p => p.category === cat);
        const count = PRODUCTS.filter(p => p.category === cat).length;
        const image = categoryImages[cat];

        return `
            <a class="category"
               href="shop.html?category=${encodeURIComponent(cat)}"
               style="--h:${sample.hue}; background-image: url('${image}')">
                <span class="category-overlay"></span>
                <span class="category-name">${cat}</span>
                <span class="category-count">${count} products</span>
            </a>
        `;
    }).join("");
}

    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }
});

// Mobile navigation
document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.querySelector(".nav-toggle");
    const links = document.querySelector(".nav-links");

    if (toggle && links) {
        toggle.addEventListener("click", () => {
            links.classList.toggle("open");
        });
    }
});