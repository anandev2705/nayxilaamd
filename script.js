const STORAGE_KEYS = {
    products: 'anan_products',
    stats: 'anan_stats',
    wa: 'anan_whatsapp'
};

const defaultProducts = [
    {
        id: 1,
        name: 'Jam Tangan Premium',
        category: 'Aksesoris',
        price: 'Rp 1.500.000',
        desc: 'Jam tangan elegan dengan material premium, cocok untuk penampilan formal dan kasual.',
        img: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=80'
    },
    {
        id: 2,
        name: 'Tas Kulit Modern',
        category: 'Fashion',
        price: 'Rp 2.100.000',
        desc: 'Tas kulit modern dengan ruang penyimpanan luas dan tampilan eksklusif.',
        img: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?auto=format&fit=crop&w=900&q=80'
    },
    {
        id: 3,
        name: 'Headset Wireless',
        category: 'Elektronik',
        price: 'Rp 850.000',
        desc: 'Audio jernih, desain ergonomis, dan daya tahan baterai untuk penggunaan harian.',
        img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80'
    },
    {
        id: 4,
        name: 'Sepatu Active Street',
        category: 'Fashion',
        price: 'Rp 975.000',
        desc: 'Sepatu nyaman untuk aktivitas harian dengan desain stylish dan ringan.',
        img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80'
    }
];

const defaultStats = [
    { title: 'Produk Terjual', value: '1.240+', icon: 'fa-solid fa-box-open' },
    { title: 'Pelanggan Aktif', value: '980+', icon: 'fa-solid fa-users' },
    { title: 'Kategori Produk', value: '12+', icon: 'fa-solid fa-layer-group' },
    { title: 'Pesanan Bulanan', value: '320+', icon: 'fa-solid fa-cart-shopping' },
    { title: 'Respon Admin', value: '< 5 Menit', icon: 'fa-solid fa-bolt' },
    { title: 'Rating Toko', value: '4.9/5', icon: 'fa-solid fa-star' }
];

const defaultWhatsapp = '6281234567890';

let products = JSON.parse(localStorage.getItem(STORAGE_KEYS.products)) || defaultProducts;
let stats = JSON.parse(localStorage.getItem(STORAGE_KEYS.stats)) || defaultStats;
let whatsappNumber = localStorage.getItem(STORAGE_KEYS.wa) || defaultWhatsapp;
let activeCategory = 'Semua';

const productGrid = document.getElementById('productGrid');
const categoryFilter = document.getElementById('kategoriFilter');
const searchInput = document.getElementById('searchInput');
const modal = document.getElementById('productModal');

function ensureInitialData() {
    if (!localStorage.getItem(STORAGE_KEYS.products)) {
        localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(defaultProducts));
    }
    if (!localStorage.getItem(STORAGE_KEYS.stats)) {
        localStorage.setItem(STORAGE_KEYS.stats, JSON.stringify(defaultStats));
    }
    if (!localStorage.getItem(STORAGE_KEYS.wa)) {
        localStorage.setItem(STORAGE_KEYS.wa, defaultWhatsapp);
    }
}

function getCategories() {
    const unique = [...new Set(products.map(item => item.category).filter(Boolean))].sort((a, b) => a.localeCompare(b));
    return ['Semua', ...unique];
}

function renderCategoryFilter() {
    const categories = getCategories();
    categoryFilter.innerHTML = categories.map(cat => `
        <button class="category-chip ${cat === activeCategory ? 'active' : ''}" data-category="${cat}">${cat}</button>
    `).join('');

    categoryFilter.querySelectorAll('.category-chip').forEach(btn => {
        btn.addEventListener('click', () => {
            activeCategory = btn.dataset.category;
            renderCategoryFilter();
            renderProducts(filterProducts());
        });
    });

    document.getElementById('heroCategoryCount').textContent = categories.length - 1;
}

function filterProducts() {
    const keyword = (searchInput.value || '').trim().toLowerCase();
    return products.filter(product => {
        const matchCategory = activeCategory === 'Semua' || product.category === activeCategory;
        const matchKeyword = !keyword || product.name.toLowerCase().includes(keyword) || product.category.toLowerCase().includes(keyword);
        return matchCategory && matchKeyword;
    });
}

function renderProducts(data) {
    document.getElementById('productCountLabel').textContent = `${data.length} produk`;
    document.getElementById('heroProductCount').textContent = products.length;

    if (!data.length) {
        productGrid.innerHTML = '<div class="empty-state">Produk tidak ditemukan pada kategori atau kata kunci ini.</div>';
        return;
    }

    productGrid.innerHTML = data.map(product => {
        const shortDesc = product.desc.length > 88 ? `${product.desc.slice(0, 88)}...` : product.desc;
        const waText = encodeURIComponent(`Halo Admin AnanOFC, saya ingin order produk: ${product.name}`);
        return `
            <article class="product-card">
                <img src="${product.img}" alt="${product.name}" class="product-img">
                <div class="product-content">
                    <span class="product-category">${product.category}</span>
                    <div class="product-head">
                        <h3>${product.name}</h3>
                        <span class="product-price">${product.price}</span>
                    </div>
                    <p class="product-desc">${shortDesc}</p>
                    <div class="product-actions">
                        <button class="detail-btn" onclick="showDesc(${product.id})"><i class="fa-regular fa-circle-question"></i>&nbsp; Detail</button>
                        <a class="wa-btn" href="https://wa.me/${whatsappNumber}?text=${waText}" target="_blank"><i class="fa-brands fa-whatsapp"></i>&nbsp; Pesan</a>
                    </div>
                </div>
            </article>
        `;
    }).join('');
}

function renderStats() {
    const statsContainer = document.getElementById('statsContainer');
    statsContainer.innerHTML = stats.map(stat => `
        <div class="stat-box">
            <div class="stat-icon"><i class="${stat.icon || 'fa-solid fa-chart-column'}"></i></div>
            <h3>${stat.value}</h3>
            <p>${stat.title}</p>
        </div>
    `).join('');
}

window.showDesc = function(productId) {
    const item = products.find(product => product.id === productId);
    if (!item) return;
    document.getElementById('modalTitle').textContent = item.name;
    document.getElementById('modalDesc').textContent = item.desc;
    modal.style.display = 'block';
};

function openSection(sectionId) {
    document.querySelectorAll('.content-section').forEach(section => section.classList.remove('active-section'));
    document.getElementById(sectionId).classList.add('active-section');
    document.getElementById('sidebar').classList.remove('active');
}

searchInput.addEventListener('input', () => {
    openSection('produk');
    renderProducts(filterProducts());
});

document.getElementById('hamburgerBtn').addEventListener('click', () => {
    document.getElementById('sidebar').classList.toggle('active');
});

document.getElementById('searchBtn').addEventListener('click', () => {
    document.getElementById('searchOverlay').classList.add('active');
    searchInput.focus();
});

document.getElementById('closeSearch').addEventListener('click', () => {
    document.getElementById('searchOverlay').classList.remove('active');
    searchInput.value = '';
    renderProducts(filterProducts());
});

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', event => {
        event.preventDefault();
        openSection(link.dataset.target);
    });
});

document.querySelector('.close-modal').addEventListener('click', () => {
    modal.style.display = 'none';
});

window.addEventListener('click', event => {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
    if (event.target === document.getElementById('searchOverlay')) {
        document.getElementById('searchOverlay').classList.remove('active');
    }
});

ensureInitialData();
renderCategoryFilter();
renderProducts(filterProducts());
renderStats();
