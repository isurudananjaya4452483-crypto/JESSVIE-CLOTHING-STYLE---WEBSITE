const products = [
    {
        id: 1,
        name: "Velvet Evening Gown",
        price: "4,500",
        category: "ladies",
        image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800",
        isNew: true,
        description: "Elegant velvet for special nights."
    },
    {
        id: 2,
        name: "Floral Summer Dress",
        price: "3,200",
        category: "ladies",
        image: "https://images.unsplash.com/photo-1549896790-2c700945938f?w=600",
        isNew: true,
        description: "Light and breezy floral dress for hot summer days."
    },
    {
        id: 3,
        name: "Luxury Silk Pillow",
        price: "2,500",
        category: "home",
        image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=600",
        isNew: false,
        description: "Premium silk pillow for a restful sleep."
    },
    {
        id: 4,
        name: "Royal Blue Maxi",
        price: "5,500",
        category: "ladies",
        image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=600",
        isNew: false,
        description: "Stunning royal blue maxi dress."
    },
    {
        id: 5,
        name: "Kids Floral Frock",
        price: "2,800",
        category: "kids",
        image: "https://images.unsplash.com/photo-1518831959646-742c3a14ebf7?w=600",
        isNew: false,
        description: "Cute floral frock for little princesses."
    },
    {
        id: 6,
        name: "Baby Cotton Set",
        price: "1,800",
        category: "kids",
        image: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=600",
        isNew: false,
        isSale: true,
        description: "Soft cotton set for babies."
    },
    {
        id: 7,
        name: "Sequined Party Dress",
        price: "6,500",
        category: "ladies",
        image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800",
        isNew: true,
        description: "Shine bright like a diamond."
    },
    {
        id: 8,
        name: "Comfort Pillow Duo",
        price: "3,000",
        category: "home",
        image: "https://images.unsplash.com/photo-1616627547584-75d8803aa81e?w=800",
        isSale: true,
        description: "Two premium pillows for double comfort."
    }
];

// Function to render products
function renderProducts(containerId, filterFn = () => true, isSlider = false) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = '';

    const filteredProducts = products.filter(filterFn);

    filteredProducts.forEach(product => {
        const productHTML = createProductCard(product, isSlider);
        container.innerHTML += productHTML;
    });
}

function createProductCard(product, isSlider) {
    const slideClass = isSlider ? 'swiper-slide' : '';

    return `
        <div class="${slideClass}">
            <div class="group cursor-pointer">
                <div class="relative overflow-hidden rounded-xl aspect-[3/4] mb-4 bg-gray-100">
                    <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover hover:scale-105 transition-transform duration-500" onerror="this.src='https://placehold.co/600x400/FF6B6B/FFFFFF?text=Jessvie+Style'">
                    ${product.isNew ? '<span class="absolute top-4 left-4 bg-brand-dark text-white text-xs px-2 py-1 rounded">NEW</span>' : ''}
                    ${product.isSale ? '<span class="absolute top-4 left-4 bg-brand-pink text-white text-xs px-2 py-1 rounded">SALE</span>' : ''}
                    <button onclick="addToCart(${product.id})" class="absolute bottom-4 right-4 bg-white p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300 hover:bg-brand-pink hover:text-white">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
                    </button>
                </div>
                <h3 class="font-serif font-bold text-lg">${product.name}</h3>
                <p class="text-gray-500 text-sm">LKR ${product.price}</p>
            </div>
        </div>
    `;
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    alert(`Added to cart: ${product.name}`);
}
