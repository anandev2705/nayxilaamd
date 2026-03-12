const SESSION_KEY = 'anan_admin_logged_in';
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
    { id: 1, title: 'Produk Terjual', value: '1.240+', icon: 'fa-solid fa-box-open' },
    { id: 2, title: 'Pelanggan Aktif', value: '980+', icon: 'fa-solid fa-users' },
    { id: 3, title: 'Kategori Produk', value: '12+', icon: 'fa-solid fa-layer-group' },
    { id: 4, title: 'Pesanan Bulanan', value: '320+', icon: 'fa-solid fa-cart-shopping' },
    { id: 5, title: 'Respon Admin', value: '< 5 Menit', icon: 'fa-solid fa-bolt' },
    { id: 6, title: 'Rating Toko', value: '4.9/5', icon: 'fa-solid fa-star' }
];

if (sessionStorage.getItem(SESSION_KEY) !== 'true') {
    window.location.href = 'admin-login.html';
}

function ensureData() {
    if (!localStorage.getItem(STORAGE_KEYS.products)) {
        localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(defaultProducts));
    }
    if (!localStorage.getItem(STORAGE_KEYS.stats)) {
        localStorage.setItem(STORAGE_KEYS.stats, JSON.stringify(defaultStats));
    }
    if (!localStorage.getItem(STORAGE_KEYS.wa)) {
        localStorage.setItem(STORAGE_KEYS.wa, '6281234567890');
    }
}

ensureData();

let products = JSON.parse(localStorage.getItem(STORAGE_KEYS.products)) || [];
let stats = JSON.parse(localStorage.getItem(STORAGE_KEYS.stats)) || [];
let waNumber = localStorage.getItem(STORAGE_KEYS.wa) || '6281234567890';

const overview = document.getElementById('overview');
const productTable = document.getElementById('productTable');
const statList = document.getElementById('statList');
const productForm = document.getElementById('productForm');
const statForm = document.getElementById('statForm');
const settingForm = document.getElementById('settingForm');
const waInput = document.getElementById('waNumber');
waInput.value = waNumber;

function saveProducts() {
    localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(products));
}

function saveStats() {
    localStorage.setItem(STORAGE_KEYS.stats, JSON.stringify(stats));
}

function renderOverview() {
    const categories = new Set(products.map(item => item.category));
    const cards = [
        { title: 'Total Produk', value: products.length, icon: 'fa-solid fa-box' },
        { title: 'Total Kategori', value: categories.size, icon: 'fa-solid fa-layer-group' },
        { title: 'Total Statistik', value: stats.length, icon: 'fa-solid fa-chart-simple' },
        { title: 'WhatsApp Aktif', value: waNumber || '-', icon: 'fa-brands fa-whatsapp' }
    ];

    overview.innerHTML = cards.map(card => `
        <div class="metric-card">
            <span><i class="${card.icon}"></i> ${card.title}</span>
            <strong>${card.value}</strong>
        </div>
    `).join('');
}

function renderProductsAdmin() {
    if (!products.length) {
        productTable.innerHTML = '<div class="empty-admin-state">Belum ada produk. Tambahkan produk baru dari form di atas.</div>';
        return;
    }

    productTable.innerHTML = products.map(product => `
        <article class="data-item">
            <img src="${product.img}" alt="${product.name}">
            <div>
                <h3>${product.name}</h3>
                <p class="data-subtitle"><strong>${product.category}</strong> • ${product.price}</p>
                <p class="data-subtitle">${product.desc}</p>
            </div>
            <div class="data-actions">
                <button class="action-btn edit" onclick="editProduct(${product.id})">Edit</button>
                <button class="action-btn delete" onclick="deleteProduct(${product.id})">Hapus</button>
            </div>
        </article>
    `).join('');
}

function renderStatsAdmin() {
    if (!stats.length) {
        statList.innerHTML = '<div class="empty-admin-state">Belum ada statistik. Tambahkan statistik dari form di atas.</div>';
        return;
    }

    statList.innerHTML = stats.map(stat => `
        <article class="data-item">
            <div style="width:92px;height:92px;border-radius:18px;background:#eef0ff;color:#5b5cf0;display:grid;place-items:center;font-size:30px;">
                <i class="${stat.icon || 'fa-solid fa-chart-column'}"></i>
            </div>
            <div>
                <h3>${stat.title}</h3>
                <p class="data-subtitle">Nilai tampil: ${stat.value}</p>
                <p class="data-subtitle">Icon: ${stat.icon || 'fa-solid fa-chart-column'}</p>
            </div>
            <div class="data-actions">
                <button class="action-btn edit" onclick="editStat(${stat.id})">Edit</button>
                <button class="action-btn delete" onclick="deleteStat(${stat.id})">Hapus</button>
            </div>
        </article>
    `).join('');
}

window.editProduct = function(id) {
    const product = products.find(item => item.id === id);
    if (!product) return;
    document.getElementById('productId').value = product.id;
    document.getElementById('pName').value = product.name;
    document.getElementById('pCategory').value = product.category;
    document.getElementById('pPrice').value = product.price;
    document.getElementById('pImg').value = product.img;
    document.getElementById('pDesc').value = product.desc;
    document.getElementById('submitProductBtn').textContent = 'Update Produk';
    window.scrollTo({ top: document.getElementById('produk-admin').offsetTop - 30, behavior: 'smooth' });
};

window.deleteProduct = function(id) {
    products = products.filter(item => item.id !== id);
    saveProducts();
    resetProductForm();
    renderAll();
};

window.editStat = function(id) {
    const stat = stats.find(item => item.id === id);
    if (!stat) return;
    document.getElementById('statId').value = stat.id;
    document.getElementById('sTitle').value = stat.title;
    document.getElementById('sValue').value = stat.value;
    document.getElementById('sIcon').value = stat.icon || '';
    document.getElementById('submitStatBtn').textContent = 'Update Statistik';
    window.scrollTo({ top: document.getElementById('statistik-admin').offsetTop - 30, behavior: 'smooth' });
};

window.deleteStat = function(id) {
    stats = stats.filter(item => item.id !== id);
    saveStats();
    resetStatForm();
    renderAll();
};

productForm.addEventListener('submit', function(event) {
    event.preventDefault();
    const id = Number(document.getElementById('productId').value);
    const payload = {
        id: id || Date.now(),
        name: document.getElementById('pName').value.trim(),
        category: document.getElementById('pCategory').value.trim(),
        price: document.getElementById('pPrice').value.trim(),
        img: document.getElementById('pImg').value.trim(),
        desc: document.getElementById('pDesc').value.trim()
    };

    if (id) {
        products = products.map(item => item.id === id ? payload : item);
    } else {
        products.unshift(payload);
    }

    saveProducts();
    resetProductForm();
    renderAll();
});

statForm.addEventListener('submit', function(event) {
    event.preventDefault();
    const id = Number(document.getElementById('statId').value);
    const payload = {
        id: id || Date.now(),
        title: document.getElementById('sTitle').value.trim(),
        value: document.getElementById('sValue').value.trim(),
        icon: document.getElementById('sIcon').value.trim() || 'fa-solid fa-chart-column'
    };

    if (id) {
        stats = stats.map(item => item.id === id ? payload : item);
    } else {
        stats.unshift(payload);
    }

    saveStats();
    resetStatForm();
    renderAll();
});

settingForm.addEventListener('submit', function(event) {
    event.preventDefault();
    waNumber = waInput.value.trim();
    localStorage.setItem(STORAGE_KEYS.wa, waNumber);
    renderOverview();
    alert('Nomor WhatsApp berhasil diperbarui.');
});

function resetProductForm() {
    productForm.reset();
    document.getElementById('productId').value = '';
    document.getElementById('submitProductBtn').textContent = 'Simpan Produk';
}

function resetStatForm() {
    statForm.reset();
    document.getElementById('statId').value = '';
    document.getElementById('submitStatBtn').textContent = 'Simpan Statistik';
}

document.getElementById('cancelEditBtn').addEventListener('click', resetProductForm);
document.getElementById('cancelStatEditBtn').addEventListener('click', resetStatForm);
document.getElementById('logoutBtn').addEventListener('click', () => {
    sessionStorage.removeItem(SESSION_KEY);
    window.location.href = 'admin-login.html';
});

function renderAll() {
    renderOverview();
    renderProductsAdmin();
    renderStatsAdmin();
}

renderAll();
