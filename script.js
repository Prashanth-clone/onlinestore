const products = [
    {
        id: 1,
        name: "Classic Blue Denim Jacket",
        category: "men",
        price: 1999,
        img: "https://source.unsplash.com/featured/300x400?denim,jacket"
    },
    {
        id: 2,
        name: "Floral Summer Dress",
        category: "women",
        price: 1499,
        img: "https://source.unsplash.com/featured/300x400?summer,dress"
    },
    {
        id: 3,
        name: "Kids Graphic Tee",
        category: "kids",
        price: 799,
        img: "https://source.unsplash.com/featured/300x400?kids,tee"
    },
    {
        id: 4,
        name: "Leather Biker Jacket",
        category: "men",
        price: 3499,
        img: "https://source.unsplash.com/featured/300x400?leather,jacket"
    },
    {
        id: 5,
        name: "Elegant Evening Gown",
        category: "women",
        price: 4999,
        img: "https://source.unsplash.com/featured/300x400?evening,gown"
    },
    {
        id: 6,
        name: "Sports Sneakers",
        category: "men",
        price: 2599,
        img: "https://source.unsplash.com/featured/300x400?sneakers"
    },
    {
        id: 7,
        name: "Silk Scarf",
        category: "women",
        price: 1199,
        img: "https://source.unsplash.com/featured/300x400?silk,scarf"
    },
    {
        id: 8,
        name: "Kids Denim Shorts",
        category: "kids",
        price: 899,
        img: "https://source.unsplash.com/featured/300x400?kids,shorts"
    }
];

let cart = [];

const productGrid = document.getElementById('productGrid');
const cartCount = document.getElementById('cartCount');
const cartBtn = document.getElementById('cartBtn');
const cartModal = document.getElementById('cartModal');
const cartItems = document.getElementById('cartItems');
const cartTotal = document.getElementById('cartTotal');
const closeCartBtn = document.getElementById('closeCartBtn');
const checkoutBtn = document.getElementById('checkoutBtn');
const categoryFilter = document.getElementById('categoryFilter');
const priceFilter = document.getElementById('priceFilter');
const priceValue = document.getElementById('priceValue');

function renderProducts() {
    const selectedCat = categoryFilter.value;
    const maxPrice = parseInt(priceFilter.value, 10);
    const filtered = products.filter(p => {
        const catMatch = selectedCat === 'all' || p.category === selectedCat;
        const priceMatch = p.price <= maxPrice;
        return catMatch && priceMatch;
    });

    productGrid.innerHTML = '';
    filtered.forEach(p => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${p.img}" alt="${p.name}">
            <div class="product-info">
                <h3>${p.name}</h3>
                <div class="price">₹${p.price}</div>
                <button data-id="${p.id}">Add to Cart</button>
            </div>
        `;
        productGrid.appendChild(card);
    });
}

function updateCartUI() {
    cartCount.textContent = cart.length;
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;
    cart.push(product);
    updateCartUI();
}

function openCart() {
    renderCartItems();
    cartModal.style.display = 'flex';
}

function closeCart() {
    cartModal.style.display = 'none';
}

function renderCartItems() {
    cartItems.innerHTML = '';
    let total = 0;
    cart.forEach((item, idx) => {
        total += item.price;
        const li = document.createElement('li');
        li.innerHTML = `
            <span>${item.name}</span>
            <span>₹${item.price}</span>
            <button data-index="${idx}" style="background:none;border:none;color:#f44336;cursor:pointer;">✕</button>
        `;
        cartItems.appendChild(li);
    });
    cartTotal.textContent = total;
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
    renderCartItems();
}

productGrid.addEventListener('click', e => {
    if (e.target.tagName === 'BUTTON' && e.target.dataset.id) {
        addToCart(parseInt(e.target.dataset.id, 10));
    }
});

cartBtn.addEventListener('click', openCart);
closeCartBtn.addEventListener('click', closeCart);
checkoutBtn.addEventListener('click', () => {
    alert('Proceeding to checkout...');
    cart = [];
    updateCartUI();
    closeCart();
});

cartItems.addEventListener('click', e => {
    if (e.target.tagName === 'BUTTON' && e.target.dataset.index) {
        removeFromCart(parseInt(e.target.dataset.index, 10));
    }
});

categoryFilter.addEventListener('change', renderProducts);
priceFilter.addEventListener('input', () => {
    priceValue.textContent = `₹${priceFilter.value}`;
    renderProducts();
});

renderProducts();
updateCartUI();