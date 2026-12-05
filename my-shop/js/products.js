
// =====================================
// SELASIE FARMS & GROCERIES
// Product Catalogue
// =====================================

const PRODUCTS = [
  {
    id: 1,
    name: "Banku Mix",
    category: "Flour & Mixes",
    price: 40,
    hue: 35,
    featured: true,
    image: "images/banku-mix.jpg",
    description: "Quality banku mix, conveniently prepared for easy cooking."
  },
  {
    id: 2,
    name: "Plantain Fufu",
    category: "Flour & Mixes",
    price: 50,
    hue: 90,
    featured: true,
    image: "images/plantain-fufu.jpg",
    description: "Plantain fufu mix for preparing delicious traditional meals."
  },
  {
    id: 3,
    name: "Garri (1 kg)",
    category: "Flour & Mixes",
    price: 25,
    hue: 40,
    featured: false,
    image: "images/garri.jpg",
    description: "Quality garri in a convenient 1 kg pack."
  },
  {
    id: 4,
    name: "Garri (2 kg)",
    category: "Flour & Mixes",
    price: 50,
    hue: 40,
    featured: false,
    image: "images/garri.jpg",
    description: "Quality garri in a convenient 2 kg pack."
  },
  {
    id: 5,
    name: "Powdered Pepper",
    category: "Spices & Condiments",
    price: 20,
    hue: 5,
    featured: false,
    image: "images/powdered-pepper.jpg",
    description: "Powdered pepper for adding flavour and heat to your meals."
  },
  {
    id: 6,
    name: "Acheke",
    category: "Traditional Foods",
    price: 35,
    hue: 45,
    featured: true,
    image: "images/acheke.jpg",
    description: "A traditional food product, ready to complement your meals."
  },
  {
    id: 7,
    name: "Kokonte (1 kg)",
    category: "Flour & Mixes",
    price: 25,
    hue: 25,
    featured: false,
    image: "images/kokonte.jpg",
    description: "Kokonte flour in a convenient 1 kg pack."
  },
  {
    id: 8,
    name: "Kokonte (2 kg)",
    category: "Flour & Mixes",
    price: 50,
    hue: 25,
    featured: false,
    image: "images/kokonte.jpg",
    description: "Kokonte flour in a convenient 2 kg pack."
  },
  {
    id: 9,
    name: "Weani Mix (Tombrown)",
    category: "Cereals & Drinks",
    price: 35,
    hue: 30,
    featured: true,
    image: "images/weani-mix.jpg",
    description: "Weani mix, also known as Tombrown."
  },
  {
    id: 10,
    name: "Special Zomi (1 Litre)",
    category: "Oils",
    price: 50,
    hue: 50,
    featured: false,
    image: "images/special-zomi.jpg",
    description: "Special Zomi in a 1 litre bottle."
  },
  {
    id: 11,
    name: "Special Zomi (2 Litres)",
    category: "Oils",
    price: 90,
    hue: 50,
    featured: false,
    image: "images/special-zomi.jpg",
    description: "Special Zomi in a 2 litre bottle."
  },
  {
    id: 12,
    name: "Hausa Koko",
    category: "Cereals & Drinks",
    price: 35,
    hue: 20,
    featured: false,
    image: "images/hausa-koko.jpg",
    description: "Traditional Hausa koko product."
  },
  {
    id: 13,
    name: "Special Cereal Mix",
    category: "Cereals & Drinks",
    price: 35,
    hue: 35,
    featured: false,
    image: "images/special-cereal-mix.jpg",
    description: "Special cereal mix for your everyday enjoyment."
  }
];

// Automatically generate product categories
const CATEGORIES = [...new Set(PRODUCTS.map(p => p.category))];

// Format prices in Ghana cedis
function formatPrice(n) {
    return "GH₵" + n.toFixed(2);
}

// Display product image or placeholder
function productMedia(p) {
  if (p.image) {
    return `<img src="${p.image}" alt="${p.name}" loading="lazy">`;
  }

  return `<div class="placeholder" style="--h:${p.hue}" aria-hidden="true">
    ${p.name.charAt(0)}
  </div>`;
}

// Generate product cards
function productCard(p) {
  return `
    <article class="card">

      <div class="card-media">
        ${productMedia(p)}
      </div>

      <div class="card-body">

        <p class="card-cat">${p.category}</p>

        <h3 class="card-title">${p.name}</h3>

        <p class="card-desc">${p.description}</p>

        <div class="card-foot">

          <span class="price">${formatPrice(p.price)}</span>

          <button class="btn btn-small" data-add="${p.id}">
            Add to cart
          </button>

        </div>

      </div>

    </article>
  `;
}
