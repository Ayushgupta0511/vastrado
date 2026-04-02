/* ═══════════════════════════════════════════════
   VASTRADO — Main Application Logic
   Products, Filters, Sell Flow, Modal, Negotiate, Cart
═══════════════════════════════════════════════ */

// ── PRODUCT DATA ──────────────────────────────────────────────────────────────
const PRODUCTS = [
  {
    id: 1, title: 'Sambalpuri Silk Saree', category: 'Sarees',
    size: 'Free Size', condition: 'Excellent', price: 850, originalPrice: 3500,
    seller: 'Priya Mohanty', location: 'Delhi', worn: '2 times',
    image: 'img/saree.png',
    images: ['img/saree.png', 'img/saree2.png', 'img/saree3.png', 'img/hero_saree.png'],
    description: 'Beautiful handloom Sambalpuri silk saree with ikat weave. Worn only twice to family functions. No stains, colour is vibrant and intact.',
    timestamp: Date.now() - 1000 * 60 * 30
  },
  {
    id: 2, title: 'Floral Print Anarkali Kurti', category: 'Kurtis',
    size: 'M', condition: 'Good', price: 320, originalPrice: 1100,
    seller: 'Sonali Das', location: 'Cuttack', worn: '3 times',
    image: 'img/kurti.png',
    images: ['img/kurti.png', 'img/kurti2.png', 'img/hero_suit.png', 'img/hero_ethnic.png'],
    description: 'Pretty peach and white floral print anarkali kurti. Soft cotton fabric, perfect for summer. Worn three times, gently washed.',
    timestamp: Date.now() - 1000 * 60 * 90
  },
  {
    id: 3, title: 'Formal White Cotton Shirt', category: 'Men',
    size: 'L', condition: 'Excellent', price: 280, originalPrice: 1200,
    seller: 'Ramesh Nayak', location: 'Mumbai', worn: '2 times',
    image: 'img/shirt.png',
    images: ['img/shirt.png', 'img/kurta.png', 'img/hero_jeans.png', 'img/hero_ethnic.png'],
    description: 'Premium cotton formal shirt, barely worn. Perfect for office or college. Ironing crease preserved, no yellowing.',
    timestamp: Date.now() - 1000 * 60 * 120
  },
  {
    id: 4, title: 'Slim-Fit Blue Denim Jeans', category: 'Jeans',
    size: '32', condition: 'Good', price: 450, originalPrice: 1800,
    seller: 'Bikash Panda', location: 'Rourkela', worn: '3 times',
    image: 'img/jeans.png',
    images: ['img/jeans.png', 'img/jeans2.png', 'img/hero_jeans.png', 'img/hero_dresses.png'],
    description: 'Dark wash slim-fit denim. Trendy cut, comfortable stretch. No fading or damage. Only lightly worn.',
    timestamp: Date.now() - 1000 * 60 * 200
  },
  {
    id: 5, title: 'Mirror-Work Dupatta', category: 'Accessories',
    size: 'Free Size', condition: 'Excellent', price: 180, originalPrice: 650,
    seller: 'Lipsa Sahoo', location: 'Puri', worn: '1 time',
    image: 'img/dupatta.png',
    images: ['img/dupatta.png', 'img/hero_ethnic.png', 'img/hero_saree.png', 'img/saree2.png'],
    description: 'Gorgeous pink and yellow dupatta with mirror work embroidery. Only worn once to a wedding function. Looks brand new.',
    timestamp: Date.now() - 1000 * 60 * 10
  },
  {
    id: 6, title: 'Men\'s Off-White Kurta Set', category: 'Men',
    size: 'L', condition: 'Good', price: 380, originalPrice: 1400,
    seller: 'Suresh Pattnaik', location: 'Sambalpur', worn: '2 times',
    image: 'img/kurta.png',
    images: ['img/kurta.png', 'img/shirt.png', 'img/hero_suit.png', 'img/hero_ethnic.png'],
    description: 'Elegant off-white cotton kurta with subtle embroidery at collar and placket, comes with matching pyjama. Two wears only.',
    timestamp: Date.now() - 1000 * 60 * 45
  },
  {
    id: 7, title: 'Red Bandhani Cotton Saree', category: 'Sarees',
    size: 'Free Size', condition: 'Fair', price: 300, originalPrice: 900,
    seller: 'Geeta Jena', location: 'Berhampur', worn: '4-5 times',
    image: 'img/saree.png',
    images: ['img/saree.png', 'img/saree3.png', 'img/saree2.png', 'img/hero_saree.png'],
    description: 'Bright red bandhani saree in cotton. Colour is good but shows minor wear at folded sections. Great for casual festive use.',
    timestamp: Date.now() - 1000 * 60 * 60 * 3
  },
  {
    id: 8, title: 'Embroidered Green Kurti', category: 'Kurtis',
    size: 'S', condition: 'Excellent', price: 250, originalPrice: 900,
    seller: 'Arpita Das', location: 'Cuttack', worn: '1 time',
    image: 'img/kurti.png',
    images: ['img/kurti.png', 'img/kurti2.png', 'img/hero_suit.png', 'img/hero_ethnic.png'],
    description: 'Forest green kurti with delicate embroidery at neckline. Bought for a function, worn once. XS/S size, fits 32–34 chest.',
    timestamp: Date.now() - 1000 * 60 * 5
  },
  {
    id: 9, title: 'Navy Formal Trouser', category: 'Jeans',
    size: '34', condition: 'Good', price: 350, originalPrice: 1300,
    seller: 'Ajay Behera', location: 'Bengaluru', worn: '3 times',
    image: 'img/jeans.png',
    images: ['img/jeans.png', 'img/jeans2.png', 'img/hero_jeans.png', 'img/hero_dresses.png'],
    description: 'Classic navy flat-front formal trouser. Office-ready, slight crease but no damage. Dry-cleaned condition.',
    timestamp: Date.now() - 1000 * 60 * 60 * 2
  },
  {
    id: 10, title: 'Handloom Cotton Dupatta', category: 'Accessories',
    size: 'Free Size', condition: 'Fair', price: 120, originalPrice: 400,
    seller: 'Mitali Routray', location: 'Balasore', worn: '6+ times',
    image: 'img/dupatta.png',
    images: ['img/dupatta.png', 'img/hero_ethnic.png', 'img/saree2.png', 'img/hero_saree.png'],
    description: 'Traditional handloom cotton dupatta with block print. Regularly washed and maintained. Minor thread pull on one edge.',
    timestamp: Date.now() - 1000 * 60 * 60 * 8
  }
];

// ── STATE ──────────────────────────────────────────────────────────────────────
let allProducts = [...PRODUCTS];
let activeCategory = 'All';
let currentProductId = null;
let negotiateProduct = null;
let negotiateRound = 0;
let negotiateActive = false;
let cart = [];
let isMenuOpen = false;
let uploadedFile = null;
let detectedCondition = null;
let detectedImageSrc = null;

// ── RENDER PRODUCTS ────────────────────────────────────────────────────────────
function renderProducts(list) {
  const grid = document.getElementById('product-grid');
  const empty = document.getElementById('empty-state');
  grid.innerHTML = '';
  if (list.length === 0) { empty.classList.remove('hidden'); return; }
  empty.classList.add('hidden');
  list.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.style.animationDelay = `${i * 60}ms`;
    const savings = p.originalPrice - p.price;
    const savingsPct = Math.round((savings / p.originalPrice) * 100);
    card.innerHTML = `
      <div class="card-img-wrap">
        <img src="${p.image}" alt="${p.title}" loading="lazy" />
        <span class="card-condition cond-${p.condition.toLowerCase()}">${condEmoji(p.condition)} ${p.condition}</span>
        <button class="card-wishlist" title="Wishlist" onclick="event.stopPropagation(); toggleWishlist(${p.id}, this)">♡</button>
      </div>
      <div class="card-body" onclick="openModal(${p.id})">
        <div class="card-title">${p.title}</div>
        <div class="card-meta">
          <span>${p.size}</span><span class="card-dot"></span>
          <span>${p.location}</span><span class="card-dot"></span>
          <span>${p.worn}</span>
        </div>
        <div class="card-footer">
          <div>
            <div class="card-price">₹${p.price.toLocaleString('en-IN')}</div>
            <div class="card-orig-price">₹${p.originalPrice.toLocaleString('en-IN')} · Save ${savingsPct}%</div>
          </div>
          <div class="card-actions">
            <button class="card-btn card-btn-buy" onclick="event.stopPropagation(); addToCart(${p.id})">Buy</button>
            <button class="card-btn card-btn-neg" onclick="event.stopPropagation(); openNegotiate(${p.id})">💬</button>
          </div>
        </div>
      </div>`;
    grid.appendChild(card);
  });
}

function condEmoji(condition) {
  return { Excellent: '✨', Good: '👍', Fair: '📦', Poor: '🔖' }[condition] || '';
}

// ── FILTERS ────────────────────────────────────────────────────────────────────
function filterProducts() {
  const query = document.getElementById('search-input').value.toLowerCase();
  const conditionFilter = document.getElementById('condition-filter').value;
  const sort = document.getElementById('sort-filter').value;

  let filtered = allProducts.filter(p => {
    const matchCat = activeCategory === 'All' || p.category === activeCategory;
    const matchQuery = p.title.toLowerCase().includes(query) || p.description.toLowerCase().includes(query) || p.location.toLowerCase().includes(query);
    const matchCond = !conditionFilter || p.condition === conditionFilter;
    return matchCat && matchQuery && matchCond;
  });

  if (sort === 'price-low') filtered.sort((a, b) => a.price - b.price);
  else if (sort === 'price-high') filtered.sort((a, b) => b.price - a.price);
  else filtered.sort((a, b) => b.timestamp - a.timestamp);

  renderProducts(filtered);
}

function setCategory(cat, el) {
  activeCategory = cat;
  document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  filterProducts();
}

// ── PRODUCT MODAL ──────────────────────────────────────────────────────────────
function openModal(id) {
  const p = allProducts.find(x => x.id === id);
  if (!p) return;
  currentProductId = id;
  const savings = p.originalPrice - p.price;
  const savingsPct = Math.round((savings / p.originalPrice) * 100);
  const images = p.images && p.images.length > 1 ? p.images : [p.image];

  // Build thumbs HTML
  const thumbsHTML = images.map((src, i) =>
    `<img src="${src}" alt="View ${i+1}" class="gallery-thumb ${i===0?'active':''}" 
       onclick="switchGalleryImg(this, '${src}')" loading="lazy" />`
  ).join('');

  document.getElementById('modal-inner').innerHTML = `
    <div class="modal-img-side">
      <div class="modal-gallery-main">
        <img src="${images[0]}" alt="${p.title}" id="gallery-main-img" />
        <div class="modal-img-badge"><span class="card-condition cond-${p.condition.toLowerCase()}">${condEmoji(p.condition)} ${p.condition}</span></div>
      </div>
      <div class="modal-gallery-thumbs">${thumbsHTML}</div>
    </div>
    <div class="modal-info-side">
      <div>
        <h2 class="modal-title">${p.title}</h2>
        <div class="modal-price-row">
          <span class="modal-price">₹${p.price.toLocaleString('en-IN')}</span>
          <span class="modal-orig-price">₹${p.originalPrice.toLocaleString('en-IN')}</span>
          <span class="modal-savings">Save ${savingsPct}%</span>
        </div>
      </div>
      <div class="modal-meta-grid">
        <div class="meta-item"><div class="meta-label">Category</div><div class="meta-value">${p.category}</div></div>
        <div class="meta-item"><div class="meta-label">Size</div><div class="meta-value">${p.size}</div></div>
        <div class="meta-item"><div class="meta-label">Condition</div><div class="meta-value">${condEmoji(p.condition)} ${p.condition}</div></div>
        <div class="meta-item"><div class="meta-label">Times Worn</div><div class="meta-value">${p.worn}</div></div>
      </div>
      <p class="modal-desc">${p.description}</p>
      <div class="modal-seller-row">
        <div class="seller-avatar">${p.seller[0]}</div>
        <div>
          <div class="seller-name">${p.seller}</div>
          <div class="seller-location">📍 ${p.location}</div>
        </div>
      </div>
      <div class="modal-ctas">
        <button class="btn-primary" onclick="addToCart(${p.id}); closeModal()">🛒 Buy Now — ₹${p.price}</button>
        <button class="btn-outline" onclick="closeModal(); openNegotiate(${p.id})">💬 Negotiate</button>
      </div>
    </div>`;
  document.getElementById('modal-backdrop').classList.add('open');
  document.getElementById('product-modal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function switchGalleryImg(thumbEl, src) {
  const mainImg = document.getElementById('gallery-main-img');
  if (!mainImg) return;
  mainImg.style.opacity = '0';
  mainImg.style.transform = 'scale(0.97)';
  setTimeout(() => {
    mainImg.src = src;
    mainImg.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
    mainImg.style.opacity = '1';
    mainImg.style.transform = 'scale(1)';
  }, 200);
  document.querySelectorAll('.gallery-thumb').forEach(t => t.classList.remove('active'));
  thumbEl.classList.add('active');
}

function closeModal() {
  document.getElementById('modal-backdrop').classList.remove('open');
  document.getElementById('product-modal').classList.remove('open');
  document.body.style.overflow = '';
}

// ── NEGOTIATE DRAWER ───────────────────────────────────────────────────────────
function openNegotiate(id) {
  const p = allProducts.find(x => x.id === id);
  if (!p) return;
  negotiateProduct = p;
  negotiateRound = 0;
  negotiateActive = true;

  document.getElementById('drawer-title').textContent = `Negotiate: ${p.title}`;
  document.getElementById('drawer-subtitle').textContent = `Asking price: ₹${p.price.toLocaleString('en-IN')} · ${p.seller}`;

  const chatWindow = document.getElementById('chat-window');
  chatWindow.innerHTML = '';
  addChatMsg('seller', `Hi! I'm selling this ${p.title} for ₹${p.price}. Feel free to make an offer! 😊`, true);

  document.getElementById('offer-input').value = '';
  document.getElementById('chat-input-area').classList.remove('hidden');
  document.getElementById('deal-done-area').classList.add('hidden');
  document.getElementById('deal-done-area').innerHTML = '';

  document.getElementById('drawer-backdrop').classList.add('open');
  document.getElementById('negotiate-drawer').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeNegotiate() {
  document.getElementById('drawer-backdrop').classList.remove('open');
  document.getElementById('negotiate-drawer').classList.remove('open');
  document.body.style.overflow = '';
  negotiateActive = false;
}

function addChatMsg(role, text, instant = false) {
  const chatWindow = document.getElementById('chat-window');
  const msg = document.createElement('div');
  msg.className = `chat-msg ${role}`;
  const time = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });
  msg.innerHTML = `<div class="chat-bubble">${text}</div><div class="chat-time">${time}</div>`;
  if (instant) {
    chatWindow.appendChild(msg);
  } else {
    chatWindow.appendChild(msg);
    msg.style.opacity = '0';
    msg.style.transform = 'translateY(10px)';
    requestAnimationFrame(() => {
      msg.style.transition = 'all 0.3s ease';
      msg.style.opacity = '1';
      msg.style.transform = 'translateY(0)';
    });
  }
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function showTyping() {
  const chatWindow = document.getElementById('chat-window');
  const typing = document.createElement('div');
  typing.className = 'chat-msg seller';
  typing.id = 'typing-indicator';
  typing.innerHTML = `<div class="typing-indicator"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div>`;
  chatWindow.appendChild(typing);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function hideTyping() {
  const t = document.getElementById('typing-indicator');
  if (t) t.remove();
}

function sendOffer() {
  if (!negotiateActive || !negotiateProduct) return;
  const offerVal = parseInt(document.getElementById('offer-input').value);
  if (!offerVal || offerVal < 10) { showToast('Please enter a valid offer amount', 'error'); return; }

  const askingPrice = negotiateProduct.price;
  negotiateRound++;
  document.getElementById('offer-input').value = '';

  addChatMsg('buyer', `My offer: ₹${offerVal.toLocaleString('en-IN')}`);

  const ratio = offerVal / askingPrice;

  setTimeout(() => {
    showTyping();
    setTimeout(() => {
      hideTyping();
      if (ratio >= 0.95) {
        // Accept
        addChatMsg('seller', `Deal! ₹${offerVal.toLocaleString('en-IN')} it is. 🤝 I'll ship it right away!`);
        finalizeNegotiate('accept', offerVal);
      } else if (ratio >= 0.82) {
        // Accept with enthusiasm
        addChatMsg('seller', `Hmm, that's fair! I'll accept ₹${offerVal.toLocaleString('en-IN')}. You got a great deal! 😊`);
        finalizeNegotiate('accept', offerVal);
      } else if (ratio >= 0.65 && negotiateRound < 3) {
        const counter = Math.round(askingPrice * (0.90 + Math.random() * 0.05));
        addChatMsg('seller', `That's a bit low for me. How about ₹${counter.toLocaleString('en-IN')}? It's almost new condition!`);
      } else if (ratio >= 0.50 && negotiateRound < 3) {
        const counter = Math.round(askingPrice * 0.88);
        addChatMsg('seller', `I can do ₹${counter.toLocaleString('en-IN')} as my final offer. This cloth has barely been used!`);
      } else if (negotiateRound >= 3) {
        addChatMsg('seller', `Sorry, that's too far from my asking price. The minimum I can accept is ₹${Math.round(askingPrice * 0.80).toLocaleString('en-IN')}. I hope you understand! 🙏`);
        finalizeNegotiate('decline', offerVal);
      } else {
        const counter = Math.round(askingPrice * 0.92);
        addChatMsg('seller', `Oh my, that's really low! Can you offer at least ₹${counter.toLocaleString('en-IN')}? That's my cost price 😅`);
      }

      if (negotiateRound >= 3 && negotiateActive) {
        setTimeout(() => {
          if (negotiateActive) {
            addChatMsg('seller', 'This is the last round of negotiation. Please make your final decision!');
            finalizeNegotiate('decline', offerVal);
          }
        }, 1500);
      }
    }, 1600 + Math.random() * 800);
  }, 400);
}

function finalizeNegotiate(result, finalPrice) {
  negotiateActive = false;
  document.getElementById('chat-input-area').classList.add('hidden');
  const doneArea = document.getElementById('deal-done-area');
  doneArea.classList.remove('hidden');

  if (result === 'accept') {
    doneArea.innerHTML = `
      <div class="deal-accept">
        <div class="deal-icon">🎉</div>
        <h3>Deal Done at ₹${finalPrice.toLocaleString('en-IN')}!</h3>
        <p>${negotiateProduct.seller} has accepted your offer. Adding to cart now.</p>
        <br/>
        <button class="btn-primary btn-full" onclick="addToCartAtPrice(${negotiateProduct.id}, ${finalPrice}); closeNegotiate()">✅ Confirm & Add to Cart</button>
      </div>`;
  } else {
    doneArea.innerHTML = `
      <div class="deal-decline">
        <div class="deal-icon">😔</div>
        <h3>Negotiation Ended</h3>
        <p>The seller couldn't accept your offer. You can still buy at the original price of ₹${negotiateProduct.price.toLocaleString('en-IN')}.</p>
        <br/>
        <button class="btn-primary btn-full" onclick="addToCart(${negotiateProduct.id}); closeNegotiate()">Buy at ₹${negotiateProduct.price}</button>
      </div>`;
  }
}

// ── CART ─────────────────────────────────────────────────────────────────────────
function addToCart(id) {
  const p = allProducts.find(x => x.id === id);
  if (!p) return;
  addToCartAtPrice(id, p.price);
}

function addToCartAtPrice(id, price) {
  const p = allProducts.find(x => x.id === id);
  if (!p) return;
  if (cart.find(c => c.id === id)) {
    showToast('Already in cart!', 'error');
    return;
  }
  cart.push({ ...p, finalPrice: price });
  updateCartUI();
  showToast(`Added "${p.title}" to cart ✓`, 'success');
  document.getElementById('cart-count').textContent = cart.length;
}

function updateCartUI() {
  const cartItems = document.getElementById('cart-items');
  const cartFooter = document.getElementById('cart-footer');
  const cartEmpty = document.getElementById('cart-empty');
  const totalEl = document.getElementById('cart-total-price');
  document.getElementById('cart-count').textContent = cart.length;

  if (cart.length === 0) {
    cartEmpty.style.display = 'flex';
    cartFooter.classList.add('hidden');
    return;
  }
  cartEmpty.style.display = 'none';
  cartFooter.classList.remove('hidden');

  const items = cartItems;
  while (items.firstChild) items.removeChild(items.firstChild);
  items.appendChild(cartEmpty);

  let total = 0;
  cart.forEach(item => {
    total += item.finalPrice;
    const card = document.createElement('div');
    card.className = 'cart-item-card';
    card.innerHTML = `
      <img class="cart-item-img" src="${item.image}" alt="${item.title}" />
      <div class="cart-item-info">
        <div class="cart-item-title">${item.title}</div>
        <div class="cart-item-price">₹${item.finalPrice.toLocaleString('en-IN')}</div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${item.id})" title="Remove">✕</button>`;
    items.appendChild(card);
  });
  totalEl.textContent = `₹${total.toLocaleString('en-IN')}`;
}

function removeFromCart(id) {
  cart = cart.filter(c => c.id !== id);
  updateCartUI();
}

function openCart() {
  document.getElementById('cart-backdrop').classList.add('open');
  document.getElementById('cart-drawer').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCart() {
  document.getElementById('cart-backdrop').classList.remove('open');
  document.getElementById('cart-drawer').classList.remove('open');
  document.body.style.overflow = '';
}

// ── CHECKOUT FLOW ────────────────────────────────────────────────────────────────
let savedAddress = null;

function checkout() {
  if (cart.length === 0) return;
  closeCart();
  // Reset to address step
  showCheckoutPanel('address');
  document.getElementById('address-form').reset();
  savedAddress = null;
  document.getElementById('checkout-backdrop').classList.add('open');
  document.getElementById('checkout-modal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCheckout() {
  document.getElementById('checkout-backdrop').classList.remove('open');
  document.getElementById('checkout-modal').classList.remove('open');
  document.body.style.overflow = '';
}

function showCheckoutPanel(name) {
  document.querySelectorAll('.checkout-panel').forEach(p => p.classList.remove('active'));
  document.getElementById(`checkout-panel-${name}`).classList.add('active');
}

function submitAddress(e) {
  e.preventDefault();
  const name    = document.getElementById('addr-name').value.trim();
  const phone   = document.getElementById('addr-phone').value.trim();
  const line1   = document.getElementById('addr-line1').value.trim();
  const line2   = document.getElementById('addr-line2').value.trim();
  const city    = document.getElementById('addr-city').value.trim();
  const state   = document.getElementById('addr-state').value;
  const pin     = document.getElementById('addr-pin').value.trim();
  const type    = document.getElementById('addr-type').value;

  if (!/^[0-9]{10}$/.test(phone)) { showToast('Enter a valid 10-digit mobile number', 'error'); return; }
  if (!/^[0-9]{6}$/.test(pin))   { showToast('Enter a valid 6-digit PIN code', 'error'); return; }

  savedAddress = { name, phone, line1, line2, city, state, pin, type };
  buildReceipt();
  showCheckoutPanel('receipt');
}

function backToAddress() {
  showCheckoutPanel('address');
}

function buildReceipt() {
  const addr = savedAddress;
  // Price breakdown
  const subtotal   = cart.reduce((s, i) => s + i.finalPrice, 0);
  const origTotal  = cart.reduce((s, i) => s + i.originalPrice, 0);
  const youSaved   = origTotal - subtotal;
  const freeShip   = subtotal >= 500;
  const shipping   = freeShip ? 0 : 49;
  const vastDisc   = subtotal >= 1000 ? Math.round(subtotal * 0.05) : 0; // 5% Vastrado loyalty discount on orders ≥ ₹1000
  const grandTotal = subtotal - vastDisc + shipping;

  // Estimated delivery: 3-5 business days from today
  const today = new Date();
  const minDel = new Date(today); minDel.setDate(today.getDate() + 3);
  const maxDel = new Date(today); maxDel.setDate(today.getDate() + 5);
  const fmt = d => d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });
  const deliveryWindow = `${fmt(minDel)} – ${fmt(maxDel)}`;

  // Items HTML
  const itemsHTML = cart.map(item => `
    <div class="receipt-item">
      <img src="${item.image}" alt="${item.title}" class="receipt-item-img" />
      <div class="receipt-item-info">
        <div class="receipt-item-title">${item.title}</div>
        <div class="receipt-item-meta">${item.condition} · ${item.size} · ${item.seller}</div>
        ${ item.finalPrice < item.price
          ? `<div class="receipt-item-nego">🤝 Negotiated from ₹${item.price.toLocaleString('en-IN')}</div>`
          : '' }
      </div>
      <div class="receipt-item-price">₹${item.finalPrice.toLocaleString('en-IN')}</div>
    </div>`).join('');

  // Address HTML
  const addrFull = [addr.line1, addr.line2, addr.city, addr.state, addr.pin].filter(Boolean).join(', ');

  document.getElementById('receipt-content').innerHTML = `
    <div class="receipt-block">
      <div class="receipt-section-label">📍 Delivering To</div>
      <div class="receipt-address-card">
        <div class="receipt-addr-name">${addr.name} &nbsp;<span class="addr-type-tag">${addr.type}</span></div>
        <div class="receipt-addr-line">${addrFull}</div>
        <div class="receipt-addr-phone">📞 ${addr.phone}</div>
      </div>
    </div>
    <div class="receipt-block">
      <div class="receipt-section-label">🛍️ Items (${cart.length})</div>
      <div class="receipt-items-list">${itemsHTML}</div>
    </div>
    <div class="receipt-block">
      <div class="receipt-section-label">💰 Price Breakdown</div>
      <div class="price-breakdown">
        <div class="price-row"><span>Items Subtotal</span><span>₹${subtotal.toLocaleString('en-IN')}</span></div>
        <div class="price-row saving"><span>You Saved on Listings</span><span>–₹${youSaved.toLocaleString('en-IN')}</span></div>
        ${vastDisc > 0 ? `<div class="price-row saving"><span>🎁 Vastrado Loyalty Discount (5%)</span><span>–₹${vastDisc.toLocaleString('en-IN')}</span></div>` : ''}
        <div class="price-row"><span>Delivery Charges</span><span>${freeShip ? '<span class="free-ship">FREE</span>' : '₹' + shipping}</span></div>
        <div class="price-row grand-total"><span>Grand Total</span><span>₹${grandTotal.toLocaleString('en-IN')}</span></div>
      </div>
    </div>
    <div class="receipt-block delivery-eta-block">
      <div class="delivery-eta">
        <span class="eta-truck">🚚</span>
        <div>
          <div class="eta-label">Estimated Delivery</div>
          <div class="eta-date">${deliveryWindow}</div>
          <div class="eta-note">3–5 business days · Free returns within 7 days</div>
        </div>
      </div>
    </div>`;
}

function confirmOrder() {
  const orderId = 'VAS-' + Date.now().toString().slice(-8).toUpperCase();
  const addr = savedAddress;
  const subtotal  = cart.reduce((s, i) => s + i.finalPrice, 0);
  const origTotal = cart.reduce((s, i) => s + i.originalPrice, 0);
  const youSaved  = origTotal - subtotal;
  const freeShip  = subtotal >= 500;
  const shipping  = freeShip ? 0 : 49;
  const vastDisc  = subtotal >= 1000 ? Math.round(subtotal * 0.05) : 0;
  const grandTotal = subtotal - vastDisc + shipping;

  const today = new Date();
  const maxDel = new Date(today); maxDel.setDate(today.getDate() + 5);
  const fmt = d => d.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' });

  document.getElementById('confirmed-order-id').textContent = `Order ID: ${orderId}`;
  document.getElementById('confirmed-delivery-box').innerHTML = `
    <div class="confirmed-detail-row"><span>📍 Delivering to</span><span>${addr.city}, ${addr.state}</span></div>
    <div class="confirmed-detail-row"><span>🚚 Expected by</span><span>${fmt(maxDel)}</span></div>
    <div class="confirmed-detail-row"><span>💳 Amount Paid</span><span>₹${grandTotal.toLocaleString('en-IN')}</span></div>
    ${ youSaved + vastDisc > 0 ? `<div class="confirmed-detail-row saving"><span>🎉 Total Saved</span><span>₹${(youSaved + vastDisc).toLocaleString('en-IN')}</span></div>` : '' }`;

  showCheckoutPanel('confirm');
  cart = [];
  updateCartUI();
}

// ── WISHLIST ───────────────────────────────────────────────────────────────────
function toggleWishlist(id, btn) {
  btn.textContent = btn.textContent === '♡' ? '❤️' : '♡';
  btn.style.transform = 'scale(1.3)';
  setTimeout(() => btn.style.transform = '', 200);
}

// ── SELL FLOW ──────────────────────────────────────────────────────────────────
function handleFileSelect(event) {
  const file = event.target.files[0];
  if (!file) return;
  uploadedFile = file;
  const reader = new FileReader();
  reader.onload = (e) => {
    detectedImageSrc = e.target.result;
    document.getElementById('preview-img').src = e.target.result;
    document.getElementById('upload-preview').classList.remove('hidden');
    document.getElementById('upload-placeholder').classList.add('hidden');
    document.getElementById('scan-btn').disabled = false;
    document.getElementById('upload-area').style.borderColor = 'var(--saffron)';
  };
  reader.readAsDataURL(file);
}

function handleDrop(event) {
  event.preventDefault();
  document.getElementById('upload-area').classList.remove('drag-over');
  const file = event.dataTransfer.files[0];
  if (file && file.type.startsWith('image/')) {
    const dt = new DataTransfer();
    dt.items.add(file);
    document.getElementById('photo-input').files = dt.files;
    handleFileSelect({ target: { files: [file] } });
  }
}

function handleDragOver(event) {
  event.preventDefault();
  document.getElementById('upload-area').classList.add('drag-over');
}

function handleDragLeave() {
  document.getElementById('upload-area').classList.remove('drag-over');
}

async function startAIScan() {
  if (!detectedImageSrc) return;
  goToPanel(2);
  setStepActive(2);

  document.getElementById('scan-preview-img').src = detectedImageSrc;
  document.getElementById('scan-overlay').style.display = 'flex';
  document.getElementById('condition-reveal').classList.add('hidden');
  document.getElementById('scan-progress-fill').style.width = '0%';

  const imgEl = document.getElementById('scan-preview-img');

  try {
    const condition = await VastradoAI.analyzeImage(imgEl, (progress) => {
      document.getElementById('scan-progress-fill').style.width = progress + '%';
      const texts = ['Analysing fabric texture…', 'Detecting colour saturation…', 'Checking for wear patterns…', 'Assessing overall condition…'];
      document.getElementById('scan-status-text').textContent = texts[Math.floor(progress / 25)] || texts[3];
    });

    detectedCondition = condition;
    const priceRange = VastradoAI.suggestPriceRange(condition);

    document.getElementById('scan-overlay').style.display = 'none';
    document.getElementById('scan-status-text').textContent = 'Analysis complete!';

    const badgeEl = document.getElementById('condition-badge');
    badgeEl.className = `condition-badge badge-${condition.label.toLowerCase()}`;
    badgeEl.textContent = `${condition.emoji} ${condition.label} Condition`;

    document.getElementById('condition-confidence').textContent = condition.confidence;
    document.getElementById('condition-price-range').textContent = priceRange;
    document.getElementById('condition-reveal').classList.remove('hidden');
  } catch (e) {
    showToast('AI scan failed. Please try again.', 'error');
    goToPanel(1);
    setStepActive(1);
  }
}

function goToSellForm() {
  goToPanel(3);
  setStepActive(3);
  if (detectedCondition) {
    const strip = document.getElementById('detected-condition-strip');
    const colors = { Excellent: '#E8FAF0', Good: '#EBF5FB', Fair: '#FEF9E7', Poor: '#FDEDEC' };
    const textColors = { Excellent: '#1a9e55', Good: '#1a6fa0', Fair: '#b7770d', Poor: '#c0392b' };
    const lbl = detectedCondition.label;
    strip.style.background = colors[lbl] || '#f0f0f0';
    strip.style.color = textColors[lbl] || '#444';
    strip.style.borderLeft = `4px solid ${textColors[lbl] || '#aaa'}`;
    strip.textContent = `${detectedCondition.emoji} AI Detected: ${lbl} Condition (${detectedCondition.confidence} confidence)`;
  }
}

function submitListing(e) {
  e.preventDefault();
  const title = document.getElementById('item-title').value.trim();
  const category = document.getElementById('item-category').value;
  const size = document.getElementById('item-size').value;
  const worn = document.getElementById('item-worn').value;
  const price = parseInt(document.getElementById('item-price').value);
  const location = document.getElementById('seller-location').value;
  const desc = document.getElementById('item-desc').value.trim();
  const seller = document.getElementById('seller-name').value.trim();

  if (!title || !category || !price || !seller) {
    showToast('Please fill all required fields', 'error');
    return;
  }

  const newProduct = {
    id: Date.now(), title, category, size,
    condition: detectedCondition ? detectedCondition.label : 'Good',
    price, originalPrice: Math.round(price * 2.8),
    seller, location, worn,
    image: detectedImageSrc || 'img/kurti.png',
    description: desc || `${title} in ${detectedCondition ? detectedCondition.label : 'good'} condition.`,
    timestamp: Date.now()
  };

  allProducts = [newProduct, ...allProducts];

  goToPanel(4);
  setStepActive(4);
  filterProducts();
  showToast('Your item is now live! 🎉', 'success');
}

function resetSellForm() {
  uploadedFile = null;
  detectedCondition = null;
  detectedImageSrc = null;
  document.getElementById('photo-input').value = '';
  document.getElementById('preview-img').src = '';
  document.getElementById('upload-preview').classList.add('hidden');
  document.getElementById('upload-placeholder').classList.remove('hidden');
  document.getElementById('scan-btn').disabled = true;
  document.getElementById('upload-area').style.borderColor = '';
  document.getElementById('sell-form').reset();
  goToPanel(1);
  setStepActive(1);
}

function goToPanel(n) {
  document.querySelectorAll('.sell-step-panel').forEach(p => p.classList.remove('active'));
  document.getElementById(`sell-panel-${n}`).classList.add('active');
}

function setStepActive(n) {
  document.querySelectorAll('.step').forEach((s, i) => {
    s.classList.remove('active', 'completed');
    if (i + 1 < n) s.classList.add('completed');
    if (i + 1 === n) s.classList.add('active');
  });
  if (n === 4) {
    document.querySelectorAll('.step').forEach(s => {
      s.classList.remove('active');
      s.classList.add('completed');
    });
    document.getElementById('step-4-indicator').classList.add('active');
  }
}

// ── MOBILE MENU ────────────────────────────────────────────────────────────────
function toggleMenu() {
  isMenuOpen = !isMenuOpen;
  document.getElementById('mobile-menu').classList.toggle('open', isMenuOpen);
}

// ── NAV SCROLL ─────────────────────────────────────────────────────────────────
window.addEventListener('scroll', () => {
  const nav = document.getElementById('main-nav');
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

// ── FADE-UP ON SCROLL ──────────────────────────────────────────────────────────
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

// ── TOAST ──────────────────────────────────────────────────────────────────────
function showToast(msg, type = '') {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.className = `toast ${type}`;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3200);
}

// ── SMOOTH SCROLL FOR BUTTONS ─────────────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      isMenuOpen = false;
      document.getElementById('mobile-menu').classList.remove('open');
    }
  });
});

// ── INIT ───────────────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderProducts(allProducts);
  updateCartUI();

  // Animate hero badge on load
  setTimeout(() => {
    document.querySelectorAll('.fade-up').forEach(el => {
      if (el.getBoundingClientRect().top < window.innerHeight) {
        el.classList.add('visible');
      }
    });
  }, 200);
});

// ── KEYBOARD SHORTCUTS ──────────────────────────────────────────────────────────
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeModal();
    closeNegotiate();
    closeCart();
    closeCheckout();
    isMenuOpen = false;
    document.getElementById('mobile-menu').classList.remove('open');
  }
});

// ── HERO CAROUSEL ──────────────────────────────────────────────────────────────
const CAROUSEL_LABELS = [
  '👗 Silk Sarees',
  '✨ Elegant Suits',
  '👕 Trendy Dresses',
  '👖 Denim & Jeans',
  '🪡 Ethnic Wear'
];

let currentSlide = 0;
let carouselTimer = null;
const CAROUSEL_INTERVAL = 4000;

function goToSlide(index) {
  const slides = document.querySelectorAll('.carousel-slide');
  const dots = document.querySelectorAll('.carousel-dot');
  const labelEl = document.getElementById('carousel-label-tag');
  if (!slides.length) return;

  slides[currentSlide].classList.remove('active');
  dots[currentSlide].classList.remove('active');

  currentSlide = ((index % slides.length) + slides.length) % slides.length;

  slides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');

  if (labelEl) {
    labelEl.style.opacity = '0';
    labelEl.style.transform = 'translateY(6px)';
    setTimeout(() => {
      labelEl.textContent = CAROUSEL_LABELS[currentSlide];
      labelEl.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      labelEl.style.opacity = '1';
      labelEl.style.transform = 'translateY(0)';
    }, 200);
  }
  resetCarouselTimer();
}

function carouselNext() { goToSlide(currentSlide + 1); }
function carouselPrev() { goToSlide(currentSlide - 1); }

function resetCarouselTimer() {
  if (carouselTimer) clearInterval(carouselTimer);
  carouselTimer = setInterval(carouselNext, CAROUSEL_INTERVAL);
}

// Init carousel
(function initCarousel() {
  const hero = document.getElementById('hero-carousel');
  if (hero) {
    hero.addEventListener('mouseenter', () => { if (carouselTimer) clearInterval(carouselTimer); });
    hero.addEventListener('mouseleave', () => resetCarouselTimer());
  }
  resetCarouselTimer();
})();
