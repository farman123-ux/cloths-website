
document.addEventListener('DOMContentLoaded', () => {

    const products = [
        { 
            id: 1, 
            title: "Wool Tailored Blazer", 
            category: "suits", 
            filterTag: ["all", "new", "suits", "outerwear"], 
            price: 14999, 
            oldPrice: 19999, 
            rating: 4.9, 
            img: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?q=80&w=800&auto=format&fit=crop", 
            colors: ["#1c212a", "#332d29"], 
            sizes: ["S", "M", "L", "XL"], 
            description: "Tailored wool blazer with structured shoulders and soft inner lining." 
        },
        { 
            id: 2, 
            title: "Heavyweight Streetwear Hoodie", 
            category: "streetwear", 
            filterTag: ["all", "bestseller", "streetwear"], 
            price: 8950, 
            oldPrice: 11000, 
            rating: 4.9, 
            img: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?q=80&w=800&auto=format&fit=crop", 
            colors: ["#2b2b2b", "#e06d53"], 
            sizes: ["M", "L", "XL"], 
            description: "480GSM organic cotton hoodie with drop-shoulder fit." 
        },
        { 
            id: 3, 
            title: "Italian Leather Biker Jacket", 
            category: "outerwear", 
            filterTag: ["all", "new", "outerwear"], 
            price: 21000, 
            oldPrice: 28000, 
            rating: 4.9, 
            img: "https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=800&auto=format&fit=crop", 
            colors: ["#0f1115", "#3a2618"], 
            sizes: ["S", "M", "L", "XL"], 
            description: "Full-grain Italian leather motorcycle jacket with zip details." 
        },
        { 
            id: 4, 
            title: "Vintage Denim Trucker Jacket", 
            category: "outerwear", 
            filterTag: ["all", "bestseller", "outerwear"], 
            price: 10500, 
            oldPrice: 14000, 
            rating: 5.0, 
            img: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?q=80&w=800&auto=format&fit=crop", 
            colors: ["#4a6b82", "#28343e"], 
            sizes: ["S", "M", "L", "XL"], 
            description: "Heavy wash rigid cotton denim jacket with fleece collar." 
        },
        { 
            id: 5, 
            title: "French Linen Resort Shirt", 
            category: "casual", 
            filterTag: ["all", "casual"], 
            price: 6800, 
            oldPrice: null, 
            rating: 4.7, 
            img: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=800&auto=format&fit=crop", 
            colors: ["#f5f2eb", "#a8c0d0"], 
            sizes: ["S", "M", "L", "XL"], 
            description: "Breathable Normandy linen shirt with camp collar." 
        },
        { 
            id: 6, 
            title: "Urban Parachute Cargo Pants", 
            category: "streetwear", 
            filterTag: ["all", "streetwear", "bestseller"], 
            price: 9500, 
            oldPrice: 12000, 
            rating: 4.9, 
            img: "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=800&auto=format&fit=crop", 
            colors: ["#32373b", "#4b5344"], 
            sizes: ["S", "M", "L", "XL"], 
            description: "Lightweight nylon cargo pants with toggle cuffs." 
        },
        { 
            id: 7, 
            title: "Cashmere Crewneck Knit Sweater", 
            category: "casual", 
            filterTag: ["all", "new", "casual"], 
            price: 13500, 
            oldPrice: 17500, 
            rating: 4.8, 
            img: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=800&auto=format&fit=crop", 
            colors: ["#ded5c6", "#3e3b39"], 
            sizes: ["S", "M", "L", "XL"], 
            description: "Soft Mongolian cashmere blend ribbed knit sweater." 
        },
        { 
            id: 8, 
            title: "Double-Breasted Trench Coat", 
            category: "outerwear", 
            filterTag: ["all", "outerwear", "bestseller"], 
            price: 18900, 
            oldPrice: 27000, 
            rating: 4.9, 
            img: "https://images.unsplash.com/photo-1548883354-7622d03aca27?q=80&w=800&auto=format&fit=crop", 
            colors: ["#cbbb9d", "#1f2329"], 
            sizes: ["S", "M", "L", "XL"], 
            description: "Water-resistant gabardine trench coat with waist belt." 
        }
    ];

    let cart = [];
    let currentFilter = 'all';

    const productGrid = document.getElementById('product-grid');
    const searchInput = document.getElementById('search-input');
    const cartDrawer = document.getElementById('cart-drawer');
    const cartOverlay = document.getElementById('cart-overlay');
    const quickViewModal = document.getElementById('quick-view-modal');
    const modalOverlay = document.getElementById('modal-overlay');

    function formatPKR(amount) {
        return `Rs. ${amount.toLocaleString('en-PK')}`;
    }

    function renderProducts(filter = 'all', query = '') {
        productGrid.innerHTML = '';
        const filtered = products.filter(p => 
            (filter === 'all' || p.filterTag.includes(filter)) &&
            (query === '' || p.title.toLowerCase().includes(query.toLowerCase()))
        );

        if (filtered.length === 0) {
            productGrid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:40px;color:#6b7280;">No clothes found matching your search.</div>`;
            return;
        }

        filtered.forEach(p => {
            const card = document.createElement('article');
            card.className = 'product-card';
            card.innerHTML = `
                <div class="product-img-wrapper">
                    ${p.oldPrice ? `<span class="product-badge badge-sale">SALE</span>` : `<span class="product-badge badge-new">NEW</span>`}
                    <img src="${p.img}" alt="${p.title}" class="product-img" loading="lazy">
                </div>
                <div class="product-content">
                    <span class="product-category">${p.category}</span>
                    <h3 class="product-title">${p.title}</h3>
                    <div class="product-rating"><i class="fa-solid fa-star"></i> <span>${p.rating}</span></div>
                    <div class="product-bottom">
                        <div class="product-price">
                            <span class="current-price">${formatPKR(p.price)}</span>
                            ${p.oldPrice ? `<span class="old-price">${formatPKR(p.oldPrice)}</span>` : ''}
                        </div>
                        <span class="card-detail-btn"><span>Details</span> <i class="fa-solid fa-arrow-right"></i></span>
                    </div>
                </div>
            `;

            card.addEventListener('click', () => openModal(p.id));
            productGrid.appendChild(card);
        });
    }

    function openModal(id) {
        const p = products.find(item => item.id === id);
        if (!p) return;

        let selectedSize = p.sizes[0];
        let selectedColor = p.colors[0];

        document.getElementById('modal-body').innerHTML = `
            <div class="modal-grid">
                <div class="modal-gallery"><img src="${p.img}" alt="${p.title}"></div>
                <div class="modal-details">
                    <span class="product-category">${p.category}</span>
                    <h2>${p.title}</h2>
                    <div class="product-price"><span class="current-price" style="font-size:1.6rem;">${formatPKR(p.price)}</span></div>
                    <p class="modal-description">${p.description}</p>
                    <div class="option-group">
                        <label>Select Size:</label>
                        <div class="size-selector">
                            ${p.sizes.map((s, i) => `<button class="size-btn ${i === 0 ? 'active' : ''}" data-size="${s}">${s}</button>`).join('')}
                        </div>
                    </div>
                    <div class="modal-actions" style="margin-top:24px;">
                        <button class="btn btn-primary" id="add-to-cart-btn"><i class="fa-solid fa-bag-shopping"></i> Add to Bag</button>
                    </div>
                </div>
            </div>
        `;

        document.querySelectorAll('.size-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.size-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                selectedSize = btn.dataset.size;
            });
        });

        document.getElementById('add-to-cart-btn').addEventListener('click', () => {
            addToCart(p, selectedSize, selectedColor);
            closeModal();
        });

        quickViewModal.classList.add('active');
        modalOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        quickViewModal.classList.remove('active');
        modalOverlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    function addToCart(product, size, color) {
        const existing = cart.find(item => item.id === product.id && item.size === size);
        if (existing) {
            existing.qty += 1;
        } else {
            cart.push({ ...product, size, color, qty: 1 });
        }
        updateCart();
        toggleCart(true);
        showToast(`Added "${product.title}" (${size}) to cart!`);
    }

    function updateCart() {
        const cartItemsContainer = document.getElementById('cart-items');
        const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);

        document.getElementById('cart-count').textContent = totalItems;
        document.getElementById('cart-drawer-count').textContent = totalItems;
        document.getElementById('cart-subtotal-price').textContent = formatPKR(subtotal);

        const targetShipping = 8000;
        const shippingProgress = document.getElementById('shipping-progress');
        const shippingMsg = document.getElementById('shipping-msg');
        if (subtotal >= targetShipping) {
            shippingProgress.style.width = '100%';
            shippingMsg.innerHTML = `🎉 You unlocked <strong>FREE Express Shipping!</strong>`;
        } else {
            shippingProgress.style.width = `${Math.min((subtotal / targetShipping) * 100, 100)}%`;
            shippingMsg.innerHTML = `Add <strong>${formatPKR(targetShipping - subtotal)}</strong> more for FREE shipping!`;
        }

        cartItemsContainer.innerHTML = cart.length === 0 ? `<div class="cart-empty"><p>Your cart is empty.</p></div>` : '';
        cart.forEach((item, index) => {
            const el = document.createElement('div');
            el.className = 'cart-item';
            el.innerHTML = `
                <img src="${item.img}" class="cart-item-img">
                <div class="cart-item-details">
                    <h4 class="cart-item-title">${item.title}</h4>
                    <div class="cart-item-meta">Size: ${item.size}</div>
                    <div class="cart-item-bottom">
                        <span class="cart-item-price">${formatPKR(item.price * item.qty)}</span>
                        <button class="remove-item" data-index="${index}"><i class="fa-regular fa-trash-can"></i></button>
                    </div>
                </div>
            `;
            cartItemsContainer.appendChild(el);
        });

        document.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', () => {
                cart.splice(parseInt(btn.dataset.index), 1);
                updateCart();
            });
        });
    }

    function toggleCart(show) {
        cartDrawer.classList.toggle('active', show);
        cartOverlay.classList.toggle('active', show);
        document.body.style.overflow = show ? 'hidden' : '';
    }

    function showToast(msg) {
        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = `<i class="fa-solid fa-circle-check"></i> <span>${msg}</span>`;
        document.getElementById('toast-container').appendChild(toast);
        setTimeout(() => toast.remove(), 2500);
    }

    document.querySelectorAll('.filter-btn, .filter-trigger').forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter;
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.toggle('active', b.dataset.filter === filter));
            currentFilter = filter;
            renderProducts(currentFilter, searchInput.value);
        });
    });

    searchInput.addEventListener('input', (e) => renderProducts(currentFilter, e.target.value));
    document.getElementById('cart-trigger').addEventListener('click', () => toggleCart(true));
    document.getElementById('close-cart').addEventListener('click', () => toggleCart(false));
    cartOverlay.addEventListener('click', () => toggleCart(false));
    document.getElementById('close-modal').addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', closeModal);

    document.getElementById('checkout-btn').addEventListener('click', () => {
        if (cart.length === 0) return showToast('Your cart is empty!');
        const total = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
        alert(`Thank you! Your order of ${formatPKR(total)} has been placed.`);
        cart = [];
        updateCart();
        toggleCart(false);
    });

    let secondsLeft = 14 * 3600 + 42 * 60;
    setInterval(() => {
        if (secondsLeft > 0) {
            secondsLeft--;
            document.getElementById('hours').textContent = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
            document.getElementById('minutes').textContent = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
            document.getElementById('seconds').textContent = String(secondsLeft % 60).padStart(2, '0');
        }
    }, 1000);

    document.getElementById('copy-code-btn')?.addEventListener('click', () => showToast('Code "AURA2026" copied!'));
    document.getElementById('newsletter-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Subscribed to VIP Club!');
        e.target.reset();
    });

    document.getElementById('mobile-toggle')?.addEventListener('click', () => {
        document.getElementById('nav-links')?.classList.toggle('active');
    });

    renderProducts();
});
