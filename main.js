// Mock Data
const categories = [
    { id: 'all', name: 'All', icon: '✦' },
    { id: 'mobiles', name: 'Mobiles', icon: '📱' },
    { id: 'vehicles', name: 'Vehicles', icon: '🚗' },
    { id: 'property-sale', name: 'Houses', icon: '🏠' },
    { id: 'electronics', name: 'Electronics', icon: '💻' },
    { id: 'bikes', name: 'Bikes', icon: '🏍️' },
];

const mockAds = [
    {
        id: 1,
        title: 'iPhone 13 Pro Max - 256GB',
        price: 'Rs 185,000',
        location: 'Karachi',
        date: '2 days ago',
        category: 'mobiles',
        image: 'https://images.olx.com.pk/thumbnails/446294726-400x300.webp'
    },
    {
        id: 2,
        title: 'Honda Civic X 1.8 i-VTEC',
        price: 'Rs 5,450,000',
        location: 'Lahore',
        date: '5 hours ago',
        category: 'vehicles',
        image: 'https://images.olx.com.pk/thumbnails/446294726-400x300.webp'
    },
    {
        id: 3,
        title: 'Gaming PC RTX 3070',
        price: 'Rs 240,000',
        location: 'Islamabad',
        date: '1 day ago',
        category: 'electronics',
        image: 'https://images.olx.com.pk/thumbnails/446294726-400x300.webp'
    },
    {
        id: 4,
        title: 'Penthouse with Infinity Pool',
        price: 'Rs 125,000,000',
        location: 'Emaar, Karachi',
        date: '3 days ago',
        category: 'property-sale',
        image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 5,
        title: 'Vintage Rolex Submariner 1970',
        price: 'Rs 4,200,000',
        location: 'Gulberg, Lahore',
        date: 'Just Now',
        category: 'electronics',
        image: 'https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&q=80&w=800'
    },
    {
        id: 6,
        title: 'Ducati Panigale V4 S Speciale',
        price: 'Rs 8,500,000',
        location: 'F-7, Islamabad',
        date: '12 hours ago',
        category: 'bikes',
        image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&q=80&w=800'
    }
];

// App Initialization
createCustomCursor();
initCategories();
initAds(mockAds);
initEventListeners();

function initEventListeners() {
    // Floating Sell Button
    const sellBtn = document.getElementById('btn-sell-floating');
    sellBtn?.addEventListener('click', () => {
        openModal('post-ad-modal');
    });

    // Close Modals
    document.querySelectorAll('.close-modal').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const modalId = e.target.closest('.modal').id;
            closeModal(modalId);
        });
    });

    // Close modal on outside click
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            closeModal(e.target.id);
        }
    });

    // Mock Log In functionality
    const loginIcon = document.querySelector('.user-vrt');
    loginIcon?.addEventListener('click', () => {
        alert('Logging in... Welcome back, Premium User!');
        loginIcon.innerHTML = `<img src="https://i.pravatar.cc/100" style="width:30px;height:30px;border-radius:50%;border:2px solid var(--text-accent)">`;
    });

    // Mock "See More" functionality
    const seeMoreBtn = document.querySelector('.btn-premium-outline');
    seeMoreBtn?.addEventListener('click', () => {
        alert('Loading more treasures...');
        // In a real app, this would fetch the next page of ads
    });

    // Post Ad Form Submission
    const postAdForm = document.getElementById('post-ad-form');
    postAdForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        const title = e.target.querySelector('input[type="text"]').value;
        const category = e.target.querySelector('select').value;
        const price = e.target.querySelectorAll('input[type="text"]')[1].value;

        const newAd = {
            id: mockAds.length + 1,
            title,
            price,
            location: 'Just Posted',
            date: 'Just Now',
            category,
            image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800' // Default high-quality placeholder
        };

        mockAds.unshift(newAd); // Add to the beginning
        initAds(mockAds);
        closeModal('post-ad-modal');
        alert('Your treasure has been posted successfully!');
    });

    // Search Logic
    const searchInput = document.getElementById('global-search');
    searchInput?.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const filteredAds = mockAds.filter(ad =>
            ad.title.toLowerCase().includes(query) ||
            ad.location.toLowerCase().includes(query)
        );
        initAds(filteredAds);
    });
}

function createCustomCursor() {
    const dot = document.createElement('div');
    const outline = document.createElement('div');
    dot.className = 'cursor-dot';
    outline.className = 'cursor-outline';
    document.body.appendChild(dot);
    document.body.appendChild(outline);

    window.addEventListener('mousemove', (e) => {
        dot.style.left = `${e.clientX}px`;
        dot.style.top = `${e.clientY}px`;

        // Slight lag for the outline for a fluid feel
        outline.animate({
            left: `${e.clientX}px`,
            top: `${e.clientY}px`
        }, { duration: 500, fill: "forwards" });
    });

    // Hover effect on clickable elements
    document.querySelectorAll('a, button, .ad-card, .nav-item-vrt').forEach(el => {
        el.addEventListener('mouseenter', () => {
            outline.style.transform = 'translate(-50%, -50%) scale(1.5)';
            outline.style.borderColor = 'var(--text-accent)';
        });
        el.addEventListener('mouseleave', () => {
            outline.style.transform = 'translate(-50%, -50%) scale(1)';
            outline.style.borderColor = 'rgba(247, 168, 0, 0.3)';
        });
    });
}

function initCategories() {
    const vrtContainer = document.getElementById('vrt-category-list');
    if (!vrtContainer) return;

    vrtContainer.innerHTML = ''; // Clear and Re-init

    categories.forEach(cat => {
        const li = document.createElement('li');
        li.className = 'nav-item-vrt';
        if (cat.id === 'all') li.classList.add('active');
        li.innerHTML = cat.icon;
        li.title = cat.name;

        li.addEventListener('click', (e) => {
            e.stopPropagation();
            console.log('Filtering by:', cat.id);
            document.querySelectorAll('.nav-item-vrt').forEach(i => i.classList.remove('active'));
            li.classList.add('active');
            document.getElementById('active-category-name').innerText = cat.name === 'All' ? 'All Collections' : cat.name;
            filterAdsByCategory(cat.id);
        });

        vrtContainer.appendChild(li);
    });
}

function filterAdsByCategory(categoryId) {
    if (categoryId === 'all') {
        initAds(mockAds);
    } else {
        const filtered = mockAds.filter(ad => ad.category === categoryId);
        initAds(filtered);
    }
}

function initAds(ads) {
    const container = document.getElementById('ads-container');
    if (!container) return;

    container.innerHTML = '';

    ads.forEach((ad, index) => {
        const card = document.createElement('div');
        card.className = 'ad-card';
        card.onclick = () => showAdDetails(ad);

        // Editorial Stagger Logic
        if (index % 4 === 0) card.style.marginTop = '40px';
        if (index % 3 === 0) card.style.marginTop = '-40px';

        card.innerHTML = `
            <div class="ad-image">
                <img src="${ad.image}" alt="${ad.title}" onerror="this.src='https://via.placeholder.com/800x600?text=Listing'">
            </div>
            <div class="ad-info">
                <div class="ad-price">${ad.price}</div>
                <div class="ad-title">${ad.title}</div>
                <div class="ad-footer">
                    <span>${ad.location}</span>
                    <span>${ad.date}</span>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

function showAdDetails(ad) {
    const modal = document.getElementById('ad-detail-modal');
    if (!modal) return;

    modal.querySelector('.detail-title').innerText = ad.title;
    modal.querySelector('.detail-price').innerText = ad.price;
    modal.querySelector('.detail-location').innerText = ad.location;
    modal.querySelector('.detail-date').innerText = ad.date;
    modal.querySelector('.detail-image').src = ad.image;

    // Enabling Chat with Seller mock button
    const chatBtn = modal.querySelector('.btn-primary');
    if (chatBtn) {
        chatBtn.onclick = () => alert(`Opening chat with the seller of "${ad.title}"...`);
    }

    openModal('ad-detail-modal');
}

function openModal(id) {
    const modal = document.getElementById(id);
    if (modal) {
        modal.style.display = 'flex';
        // Force Reflow
        modal.offsetHeight;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(id) {
    const modal = document.getElementById(id);
    if (modal) {
        modal.classList.remove('active');
        setTimeout(() => {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }, 500); // Match CSS transition
    }
}
