const additionalProductSections = [
  [
    { name: "Purela Hand Wash", price: "₹499", originalPrice: "₹699", discount: "₹200 OFF", brand: "Purela", rating: "4.6★", reviews: "(1.4k)", size: "5 L / Bottle", image: "p1.jpeg" },
    { name: "Fab Liquid Detergent", price: "₹349", originalPrice: "₹499", discount: "₹150 OFF", brand: "Godrej Fab", rating: "4.5★", reviews: "(980)", size: "4 L / Bottle", image: "2effd5ea-fe2b-49cb-abac-29b3b7df32bc.jpeg" },
    { name: "High Fibre Poha", price: "₹109", originalPrice: "₹140", discount: "₹31 OFF", brand: "Tata Sampann", rating: "4.7★", reviews: "(1.1k)", size: "1 kg / Pack", image: "Tata-Sampann-High-in-Fibre-Poha.webp" },
    { name: "GTS Kolam Rice", price: "₹399", originalPrice: "₹499", discount: "₹100 OFF", brand: "GTS", rating: "4.4★", reviews: "(760)", size: "5 kg / Bag", image: "GTS-Original-Kolam-Rice.webp" },
    { name: "Daily Good Rice", price: "₹99", originalPrice: "₹130", discount: "₹31 OFF", brand: "Daily Good", rating: "4.3★", reviews: "(840)", size: "1 kg / Pack", image: "3ee4afb8-0d98-469d-9972-6a3c27ea499f.jpeg" },
    { name: "Brown Chana", price: "₹69", originalPrice: "₹90", discount: "₹21 OFF", brand: "Daily Good", rating: "4.5★", reviews: "(620)", size: "500 g / Pack", image: "f078a8dc-a9b6-41a6-9c6f-721d4892b8ee.png" },
    { name: "Nourishing Body Wash", price: "₹399", originalPrice: "₹549", discount: "₹150 OFF", brand: "Dove", rating: "4.8★", reviews: "(2.1k)", size: "1 L / Bottle", image: "Dove-Gentle-Nourishing-Body-Wash-24H-Moisture-Lock-For-Sensitive-Skin.webp" },
    { name: "Sandal Handwash", price: "₹149", originalPrice: "₹199", discount: "₹50 OFF", brand: "Medimix", rating: "4.6★", reviews: "(1.2k)", size: "Pump bottle", image: "Medimix-Sandal-Handwash-Pump-Infused-with-Sandalwood-for-Germ-Protection-Moisturized-Hands.webp" }
  ],
  [
    { name: "Floral Printed Saree", price: "₹1,499", originalPrice: "₹2,000", discount: "₹501 OFF", brand: "Traditional Collection", rating: "4.8★", reviews: "(1.2k)", size: "One size / Saree", image: "2cea59a9-78f2-4223-8cfb-15cab1cbe6a8.jpg" },
    { name: "Dubar Basmati Rice", price: "₹599", originalPrice: "₹749", discount: "₹150 OFF", brand: "India Gate", rating: "4.7★", reviews: "(890)", size: "5 kg / Bag", image: "India-Gate-Dubar-Basmati-Rice-Long-Slender-Grains.webp" },
    { name: "Sona Masoori Rice", price: "₹449", originalPrice: "₹549", discount: "₹100 OFF", brand: "Best Value", rating: "4.6★", reviews: "(640)", size: "5 kg / Bag", image: "BestValue-Sona-Masoori-Raw-Rice.webp" },
    { name: "Turmeric Powder", price: "₹65", originalPrice: "₹85", discount: "₹20 OFF", brand: "Aashirvaad", rating: "4.8★", reviews: "(720)", size: "100 g / Pack", image: "Aashirvaad-Turmeric-Powder-Haldi-Powder.webp" }
  ],
  [
    { name: "Diet Coke", price: "₹40", originalPrice: "₹50", discount: "₹10 OFF", brand: "Coca-Cola", rating: "4.5★", reviews: "(540)", size: "Can / 330 ml", image: "Diet-Coke-Can-Cola-Sparkling-Soft-Drink-The-Coca-Cola-Company.webp" },
    { name: "Red Bull Energy Drink", price: "₹125", originalPrice: "₹150", discount: "₹25 OFF", brand: "Red Bull", rating: "4.6★", reviews: "(680)", size: "Can / 250 ml", image: "Red-Bull-Energy-Drink-Ready-To-Drink-Beverage.webp" },
    { name: "Kitchen Cleaner Spray", price: "₹199", originalPrice: "₹260", discount: "₹61 OFF", brand: "Happi Planet", rating: "4.4★", reviews: "(610)", size: "Spray bottle", image: "Happi-Planet-Kitchen-Cleaner-Spray-Suitable-for-Stoves-Chimneys-Appliances-Cabinets.webp" },
    { name: "Surf Excel Matic Liquid", price: "₹399", originalPrice: "₹499", discount: "₹100 OFF", brand: "Surf Excel", rating: "4.7★", reviews: "(1.1k)", size: "2 kg / Bottle", image: "Surf-Excel-Matic-Liquid-Detergent-for-Front-Load-Removes-tough-Stains-in-1st-wash.webp" },
    { name: "Onion", price: "₹45", originalPrice: "₹55", discount: "₹10 OFF", brand: "Fresh Produce", rating: "4.3★", reviews: "(430)", size: "1 kg", image: "Onion.webp" },
    { name: "Coconut Oil", price: "₹199", originalPrice: "₹249", discount: "₹50 OFF", brand: "Parachute", rating: "4.8★", reviews: "(920)", size: "500 ml / Bottle", image: "Parachute-Coconut-Oil-Edible-.webp" },
    { name: "Chilli Chataka Kurkure", price: "₹20", originalPrice: "₹20", discount: "1 item", brand: "Kurkure", rating: "4.5★", reviews: "(750)", size: "75 g / Pack", image: "Kurkure-Namkeen-Chilli-Chataka-Crunchy-Snacks.webp" },
    { name: "Green Chutney Kurkure", price: "₹20", originalPrice: "₹20", discount: "1 item", brand: "Kurkure", rating: "4.4★", reviews: "(840)", size: "75 g / Pack", image: "Kurkure-Namkeen-Green-Chutney-Style-Crunchy-Snacks.webp" },
    { name: "White Sugar", price: "₹52", originalPrice: "₹60", discount: "₹8 OFF", brand: "Parry's", rating: "4.6★", reviews: "(390)", size: "1 kg / Pack", image: "Parry-s-White-Label-Sugar.webp" },
    { name: "Green Moong", price: "₹79", originalPrice: "₹99", discount: "₹20 OFF", brand: "Daily Good", rating: "4.5★", reviews: "(560)", size: "500 g / Pack", image: "e907fc8c-92d6-415a-84aa-6f90b6e35e41.jpg" }
  ]
];

const mainContent = document.querySelector(".content");
const newArrivalsTitle = document.createElement("h2");
newArrivalsTitle.className = "section-title";
newArrivalsTitle.textContent = "Everyday Accessories";

const newArrivals = document.createElement("div");
newArrivals.className = "products-container";
newArrivals.setAttribute("aria-label", "Everyday accessories products");
mainContent.append(newArrivalsTitle, newArrivals);

const productRows = [...document.querySelectorAll(".products-container")];
const cardImages = [
  "2cea59a9-78f2-4223-8cfb-15cab1cbe6a8.jpg",
  "2d724573-d523-4979-96b2-8673a7288757.jpeg",
  "4f56106f-af2a-4233-94a8-53b52ffdded5.jpeg",
  "f43f529c-e2bd-416e-8cd7-93b34f7b055e.jpeg",
  "f79ba39f-79d6-4ef4-82d6-3122432951ed.jpeg",
  "e42efc1d-2df9-4183-aaf2-27a7fa807469.jpeg",
  "3ee4afb8-0d98-469d-9972-6a3c27ea499f.jpeg",
  "4e5238de-adc2-4f0e-a1f7-0e9f6b9b29d4.jpeg"
];
productRows.forEach((section, index) => {
  const products = additionalProductSections[index];
  if (!products) return;
  products.forEach((product, productIndex) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <div class="card-image">
        <img src="image/${product.image}" alt="${product.name}">
        <button type="button" class="star-icon" title="Add to wishlist" aria-label="Add ${product.name} to wishlist">
          <i data-lucide="heart"></i>
        </button>
      </div>
      <div class="card-content">
        <h3>${product.name}</h3>
        <div class="price-section">
          <span class="price-sale">${product.price}</span>
          <span class="price-original">${product.originalPrice}</span>
        </div>
        <div class="discount-badge-wrapper">
          <span class="discount-badge">${product.discount}</span>
        </div>
        <span class="brand-badge">${product.brand}</span>
        <div class="rating-section">
          <span class="rating-badge">${product.rating}</span>
          <span class="review-count">${product.reviews}</span>
        </div>
        <p class="product-size">${product.size}</p>
        <div class="quantity-control">
          <button type="button" class="qty-btn qty-minus" aria-label="Decrease quantity">−</button>
          <span class="qty-display">1</span>
          <button type="button" class="qty-btn qty-plus" aria-label="Increase quantity">+</button>
        </div>
        <button type="button" class="add-to-cart">Add to cart</button>
      </div>`;
    section.append(card);
  });
});
