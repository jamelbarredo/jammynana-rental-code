// Ensure a guarded namespace to avoid accidental redeclaration/state leaks when script is included twice
window._ymss = window._ymss || {};
if (!window._ymss.__initialized) {
  window._ymss.__initialized = true;
  console.debug('[ymss] initialization flag set');
} else {
  console.debug('[ymss] script already initialized (guard)');
}

function checkLogin() {
  const loggedIn = localStorage.getItem('loggedIn');
  if (!loggedIn) {
    alert('You must log in to reserve a product.');
    window.location.href = 'login.html';
  }
}

function loginUser(event) {
  event.preventDefault();
  const identifier = (document.getElementById('username') && document.getElementById('username').value || '').trim();
  const password = (document.getElementById('password') && document.getElementById('password').value || '').trim();

  // Get registered users
  const users = JSON.parse(localStorage.getItem('users')) || [];

  // Allow login by username OR email, case-insensitive on identifier
  const idLower = identifier.toLowerCase();
  const user = users.find(u => {
    try {
      const uName = (u.username || '').toString().toLowerCase();
      const uEmail = (u.email || '').toString().toLowerCase();
      return (uName === idLower || uEmail === idLower) && (u.password === password);
    } catch (e) { return false; }
  });

  if (user) {
    localStorage.setItem('loggedIn', 'true');
    localStorage.setItem('username', user.username || identifier);
    localStorage.setItem('currentUser', JSON.stringify(user));
    console.debug('[loginUser] success', { identifier, user });
    alert('Login successful!');
    window.location.href = 'index.html';
  } else {
    console.warn('[loginUser] failed login attempt', { identifier, usersCount: users.length });
    alert('Invalid username or password. Make sure you used the same username or email you registered with.');
  }
}

// Profile Image Handling
function handleProfileImageUpload() {
  const fileInput = document.getElementById('profileImageUpload');
  const preview = document.getElementById('profileImagePreview');
  const navProfileIcon = document.querySelector('.profile-icon');

  fileInput.addEventListener('change', function(e) {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = function(event) {
        const imageDataUrl = event.target.result;
        
        // Update profile page preview
        if (preview) {
          preview.src = imageDataUrl;
        }
        
        // Update navbar icon
        if (navProfileIcon) {
          navProfileIcon.src = imageDataUrl;
        }
        
        // Save to localStorage
        const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
        currentUser.profileImage = imageDataUrl;
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        
        // Update all profile icons on the page
        document.querySelectorAll('.profile-icon').forEach(icon => {
          icon.src = imageDataUrl;
        });
      };
      reader.readAsDataURL(file);
    }
  });
}

// Initialize profile image on page load
function initializeProfileImage() {
  const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
  if (currentUser.profileImage) {
    // Update all profile images on the page
    document.querySelectorAll('.profile-icon, #profileImagePreview').forEach(img => {
      img.src = currentUser.profileImage;
    });
  }
}

function registerUser(event) {
  event.preventDefault();
  
  const fullName = document.getElementById('regFullName').value.trim();
  const email = document.getElementById('regEmail').value.trim();
  const phone = document.getElementById('regPhone').value.trim();
  const username = document.getElementById('regUsername').value.trim();
  const password = document.getElementById('regPassword').value.trim();
  const confirmPassword = document.getElementById('regConfirmPassword').value.trim();

  // Validation
  if (password !== confirmPassword) {
    alert('Passwords do not match!');
    return;
  }

  if (password.length < 6) {
    alert('Password must be at least 6 characters long.');
    return;
  }

  // Check if username exists
  const users = JSON.parse(localStorage.getItem('users')) || [];
  if (users.find(u => u.username === username)) {
    alert('Username already exists!');
    return;
  }

  // Check if email exists
  if (users.find(u => u.email === email)) {
    alert('Email already registered!');
    return;
  }

  // Create new user
  const newUser = {
    fullName,
    email,
    phone,
    username,
    password,
    registeredDate: new Date().toISOString()
  };

  users.push(newUser);
  localStorage.setItem('users', JSON.stringify(users));

  // Auto-login the newly registered user for a smoother experience
  try {
    localStorage.setItem('loggedIn', 'true');
    localStorage.setItem('username', username);
    localStorage.setItem('currentUser', JSON.stringify(newUser));
  } catch (e) {
    console.warn('registerUser: auto-login failed to save localStorage keys', e);
  }

  alert('Registration successful! You are now logged in.');
  window.location.href = 'index.html';
}

function logoutUser() {
  localStorage.removeItem('loggedIn');
  localStorage.removeItem('username');
  window.location.href = 'index.html';
}

// Auto-create or reset admin user in localStorage (runs on script load)
(function seedAdminUser() {
  try {
    const adminEmail = 'jamelbarredo@gmail.com';
    const adminPassword = 'yagitmusic9782_051802';
    let users = JSON.parse(localStorage.getItem('users')) || [];

    const existingIndex = users.findIndex(u => u.email === adminEmail);

    const adminRecord = {
      fullName: 'Admin',
      email: adminEmail,
      phone: '',
      username: 'admin',
      password: adminPassword,
      registeredDate: new Date().toISOString()
    };

    if (existingIndex > -1) {
      // update existing user (reset password and basic info)
      users[existingIndex] = Object.assign({}, users[existingIndex], adminRecord);
    } else {
      users.push(adminRecord);
    }

    localStorage.setItem('users', JSON.stringify(users));
  localStorage.setItem('isAdmin', 'true');
  console.log('[seedAdminUser] Admin account created/updated for', adminEmail, 'and isAdmin flag set');
  } catch (err) {
    console.error('[seedAdminUser] Error seeding admin user:', err);
  }
})();

function reserveProduct(event) {
  event.preventDefault();
  // Defensive DOM lookups to prevent uncaught exceptions when elements are missing
  const elFullName = document.getElementById('fullName');
  const elEmail = document.getElementById('email');
  const elPhone = document.getElementById('phone');
  const elRentalDate = document.getElementById('rentalDate');
  const elNumDays = document.getElementById('numDays');
  const elProductSelect = document.getElementById('productSelect');
  const elPromo = document.getElementById('promoCode');

  if (!elFullName || !elEmail || !elPhone || !elRentalDate || !elNumDays || !elProductSelect) {
    console.warn('reserveProduct: missing form elements', { elFullName, elEmail, elPhone, elRentalDate, elNumDays, elProductSelect });
    alert('Reservation form is not available on this page. Please open the Reservation page from the Rentals section.');
    return;
  }

  const fullName = elFullName.value.trim();
  const email = elEmail.value.trim();
  const phone = elPhone.value.trim();
  const rentalDate = elRentalDate.value;
  const numDays = parseInt(elNumDays.value, 10) || 0;
  const productId = elProductSelect.value;
  const promoCode = elPromo ? elPromo.value.trim().toUpperCase() : '';

  if (fullName && email && phone && rentalDate && numDays > 0 && productId) {
    const productPrices = {
      // Lighting Equipment
      'moving-head-laser': 3500,
      'led-blinder': 2500,
      'par-can-lights': 1800,
      'cob-par-light': 2200,
      
      // DJ Equipment
      'pioneer-flx6': 4500,
      'behringer-x32': 6500,
      'dj-booth-package': 8500,
      'dj-controller': 2800,
      
      // Audio Equipment
      'line-array-speakers': 5500,
      'high-power-speakers': 3500,
      'wireless-mic-8ch': 3200,
      'mini-mic-set': 800,
      
      // Special Effects
      'fog-machine-1500w': 2800,
      
      // Accessories
      'dj-headphones': 500,
      'stage-backdrop': 1200
    };

    const productNames = {
      // Lighting Equipment
      'moving-head-laser': '10W RGB Moving Head Laser',
      'led-blinder': '4 Eyes LED Blinder Light',
      'par-can-lights': 'Professional Par Can Lights',
      'cob-par-light': 'COB Par Warm Wash Light',
      
      // DJ Equipment
      'pioneer-flx6': 'Pioneer DJ FLX6 Controller',
      'behringer-x32': 'Behringer X32 Digital Mixer',
      'dj-booth-package': 'Complete DJ Booth Package',
      'dj-controller': 'Professional DJ Controller',
      
      // Audio Equipment
      'line-array-speakers': 'Dual 10" Line Array Speakers',
      'high-power-speakers': 'High Power PA Speakers',
      'wireless-mic-8ch': '8-Channel Wireless Mic System',
      'mini-mic-set': 'Mini Wireless Mic Set',
      
      // Special Effects
      'fog-machine-1500w': '1500W DMX Fog Machine',
      
      // Accessories
      'dj-headphones': 'Professional DJ Headphones',
      'stage-backdrop': 'Rock Band Stage Backdrop'
    };

    let price = productPrices[productId] * parseInt(numDays);
    let discount = 0;

    // ---- Apply bulk day discounts first ----
    if (numDays >= 20) {
      discount = price * 0.15; // 15% off for 20+ days
    } else if (numDays >= 10) {
      discount = price * 0.10; // 10% off for 10+ days
    } else if (numDays >= 5) {
      discount = price * 0.05; // 5% off for 5+ days
    }

    // ---- Apply promo codes (on top of bulk discount if applicable) ----
    let promoDiscount = 0;
    if (promoCode === 'FIRST10') promoDiscount = (price - discount) * 0.10;
    else if (promoCode === 'WEEKEND20') promoDiscount = (price - discount) * 0.20;
    else if (promoCode === 'VIP50') promoDiscount = (price - discount) * 0.50;

    const finalPrice = price - discount - promoDiscount;

    const reservation = {
      id: 'RES' + Date.now(),
      fullName,
      email,
      phone,
      rentalDate,
      numDays,
      productId,
      productName: productNames[productId],
      price: finalPrice,
      originalPrice: price,
      discount: discount,
      promoCode: promoCode || 'None',
      status: 'Pending Payment',
      bookingDate: new Date().toISOString()
    };

    let reservations = JSON.parse(localStorage.getItem('reservations')) || [];
    reservations.push(reservation);
    localStorage.setItem('reservations', JSON.stringify(reservations));
    localStorage.setItem('pendingReservation', JSON.stringify(reservation));

  // broadcast reservations update so admin pages can refresh
  try { broadcastDataUpdate('reservations-updated', { id: reservation.id }); } catch (e) { console.warn('broadcast reservations create', e); }

    alert('Reservation created! Proceeding to payment...');
    window.location.href = 'payment.html';
  } else {
    alert('Please complete all required fields.');
  }
}

function calculatePrice(product, days) {
  let pricePerDay = product === 'party' ? 2000 : product === 'band' ? 5000 : 500;
  return pricePerDay * parseInt(days);
}

function savePayment(fullName, amount) {
  const payment = { fullName, amount, date: new Date().toLocaleDateString() };
  let payments = JSON.parse(localStorage.getItem('payments')) || [];
  payments.push(payment);
  localStorage.setItem('payments', JSON.stringify(payments));
}

function loadBookingHistory() {
  const container = document.querySelector('.login-container');
  const reservations = JSON.parse(localStorage.getItem('reservations')) || [];
  container.innerHTML += reservations.length === 0 ? `<p>No bookings yet.</p>` : `<h3>Your Bookings:</h3>`;
  reservations.forEach((r, i) => {
    container.innerHTML += `
      <div class="product">
        <h4>Reservation #${i + 1}</h4>
        <p>Name: ${r.fullName}</p>
        <p>Product: ${r.product}</p>
        <p>Date: ${r.rentalDate}</p>
        <p>Days: ${r.numDays}</p>
        <p>Price: ₱${r.price.toLocaleString()}</p>
        <p><button class="btn cancel-btn" onclick="cancelReservation('${r.id}')">Cancel</button></p>
      </div>`;
  });
}

// Cancel a reservation by id, update storage and refresh calendar if needed
function cancelReservation(id) {
  if (!id) return;
  let reservations = JSON.parse(localStorage.getItem('reservations')) || [];
  const idx = reservations.findIndex(r => r.id === id);
  if (idx === -1) { alert('Reservation not found.'); return; }

  const [removed] = reservations.splice(idx, 1);
  localStorage.setItem('reservations', JSON.stringify(reservations));
  alert('Reservation cancelled.');

  // If we are on the reservation page and the same product is selected, regenerate calendar
  try {
    const productSelect = document.getElementById('productSelect');
    if (productSelect && productSelect.value === removed.productId) {
      generateCalendar(productSelect.value);
    }
  } catch (e) { console.warn('cancelReservation refresh error', e); }

  // If booking history container exists, refresh the list
  try { document.querySelector('.login-container') && (document.querySelector('.login-container').innerHTML = '', loadBookingHistory()); } catch (e) {}

  // broadcast reservations update so other tabs (including admin) refresh
  try { broadcastDataUpdate('reservations-updated', { id: id, action: 'deleted' }); } catch (e) { console.warn('broadcast reservations delete', e); }
}

// Listen for reservations changes in other tabs and refresh calendar accordingly
window.addEventListener('storage', (e) => {
  if (e.key !== 'reservations') return;
  try {
    if (window.location.pathname.includes('reservation.html')) {
      const productSelect = document.getElementById('productSelect');
      if (productSelect && productSelect.value) generateCalendar(productSelect.value);
    }
    // If on history page, refresh booking list
    if (window.location.pathname.includes('history.html') || window.location.pathname.includes('profile.html')) {
      try { document.querySelector('.login-container') && (document.querySelector('.login-container').innerHTML = '', loadBookingHistory()); } catch(e){}
    }
  } catch (err) { console.warn('storage reservations refresh', err); }
});

function loadPaymentHistory() {
  const container = document.querySelector('.login-container');
  const payments = JSON.parse(localStorage.getItem('payments')) || [];
  container.innerHTML += payments.length === 0 ? `<p>No payments found.</p>` : `<h3>Your Payments:</h3>`;
  payments.forEach((p, i) => {
    container.innerHTML += `
      <div class="product">
        <h4>Payment #${i + 1}</h4>
        <p>Name: ${p.fullName}</p>
        <p>Amount: ₱${p.amount.toLocaleString()}</p>
        <p>Date: ${p.date}</p>
      </div>`;
  });
}

window.onload = function () {
  const loginBtn = document.getElementById('loginBtn');
  const logoutBtn = document.getElementById('logoutBtn');
  const profileLink = document.getElementById('profileLink');
  const profileName = profileLink && profileLink.querySelector('.profile-name');
  const bookHistoryBtn = document.querySelector('.button-group .btn:first-child');
  const paymentHistoryBtn = document.querySelector('.button-group .btn:nth-child(2)');
  
  // Initialize profile image upload functionality
  if (document.getElementById('profileImageUpload')) {
    handleProfileImageUpload();
  }
  
  // Initialize profile image display
  initializeProfileImage();
  // Find reservation form specifically (avoid attaching handler to every form button)
  const confirmBookingBtn = document.querySelector('form button[type="submit"]');
  // Prefer a form that explicitly references reserveProduct in its onsubmit attribute
  const reservationForm = document.querySelector('form[onsubmit*="reserveProduct"]');

  const isLoggedIn = localStorage.getItem('loggedIn');
  if (loginBtn && logoutBtn && profileLink) {
    loginBtn.style.display = isLoggedIn ? 'none' : 'inline';
    logoutBtn.style.display = isLoggedIn ? 'inline' : 'none';
    profileLink.style.display = isLoggedIn ? 'flex' : 'none';
    
    // Update profile name if logged in
    if (isLoggedIn && profileName) {
      const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
      profileName.textContent = '@' + (currentUser.username || 'User');
    }
  }

  const displayUser = document.getElementById('displayUser');
  if (displayUser) displayUser.textContent = localStorage.getItem('username') || 'User';
  if (bookHistoryBtn) bookHistoryBtn.onclick = () => window.location.href = 'history.html';
  if (paymentHistoryBtn) paymentHistoryBtn.onclick = () => window.location.href = 'payments.html';
  // Only attach the reserve handler if we found the dedicated reservation form
  if (reservationForm) {
    // Ensure the form's submit triggers the JS handler
    reservationForm.onsubmit = reserveProduct;
    // Also wire the submit button within that specific form (defensive)
    const submitBtn = reservationForm.querySelector('button[type="submit"], input[type="submit"]');
    if (submitBtn) submitBtn.onclick = function (ev) { ev.preventDefault(); reserveProduct(ev); };
  } else if (confirmBookingBtn) {
    // fallback: if there is no explicit reservation form, but a lone submit button exists on the page,
    // don't attach reserveProduct globally to avoid accidental triggers on unrelated pages.
    console.debug('No reservation form detected; reserveProduct not attached to generic submit button');
  }
  if (window.location.pathname.includes('history.html')) loadBookingHistory();
  if (window.location.pathname.includes('payments.html')) loadPaymentHistory();
};

// Product Details Modal
const productDetails = {
  // LIGHTING EQUIPMENT
  'moving-head-laser': {
    name: '10W RGB Moving Head Laser',
    price: 3500,
    image: 'moving-head-laser.jpg',
    description: 'Professional moving head laser light with full RGB color mixing, perfect for concerts, parties, and large venues.',
    features: ['10W RGB Full Color', 'DMX Control', '360° Pan/Tilt', 'Auto/Sound/DMX Modes', 'Gobo Patterns', 'Remote Control Included'],
    availability: 'Available'
  },
  'led-blinder': {
    name: '4 Eyes LED Blinder Light',
    price: 2500,
    image: 'led-blinder.jpg',
    description: 'High-intensity 4-eye LED blinder for stunning visual impact. Perfect for stage performances and concerts.',
    features: ['4x High Power LEDs', 'DMX Compatible', 'Strobe Effects', 'Adjustable Brightness', 'Low Heat Output', 'Professional Grade'],
    availability: 'Available'
  },
  'par-can-lights': {
    name: 'Professional Par Can Lights',
    price: 1800,
    image: 'par-can-lights.jpg',
    description: 'Professional-grade par can lights by Rasha. Ideal for stage lighting, venue illumination, and event ambiance.',
    features: ['LED Technology', 'RGB Color Mixing', 'DMX Control', 'Energy Efficient', 'Long Lifespan', 'Multiple Units Available'],
    availability: 'Available'
  },
  'cob-par-light': {
    name: 'COB Par Warm Wash Light',
    price: 2200,
    image: 'cob-par-light.jpg',
    description: 'Brilliant warm wash COB par light by ATIPRO. Creates beautiful warm ambiance for weddings and elegant events.',
    features: ['COB LED Technology', 'Warm White Output', 'Smooth Dimming', 'Silent Operation', 'Professional Build Quality', 'Wide Beam Angle'],
    availability: 'Available'
  },

  // DJ EQUIPMENT
  'pioneer-flx6': {
    name: 'Pioneer DJ FLX6 Controller',
    price: 4500,
    image: 'pioneer-flx6.jpg',
    description: 'The latest Pioneer DJ FLX6 4-channel controller. Professional-grade equipment for DJs who demand the best.',
    features: ['4-Channel Mixer', 'Merge FX Technology', 'Smart CFX', 'Jog Cutter', 'rekordbox & Serato Compatible', 'USB Connectivity'],
    availability: 'Available'
  },
  'behringer-x32': {
    name: 'Behringer X32 Digital Mixer',
    price: 6500,
    image: 'behringer-x32.jpg',
    description: '32-channel digital mixer with tour case and digital snake. Complete professional mixing solution for large events.',
    features: ['32 Channels', 'Digital Snake Included', 'Tour Hard Case', '40-bit Floating Point', 'Midas Preamps', 'WiFi Remote Control'],
    availability: 'Available'
  },
  'dj-booth-package': {
    name: 'Complete DJ Booth Package',
    price: 8500,
    image: 'product2.jpg',
    description: 'All-in-one DJ booth package with everything you need for professional events and parties. Includes booth, equipment, and lighting.',
    features: ['Professional DJ Booth Structure', 'DJ Controller', 'Mixer with Effects', 'Monitor Speakers', 'LED Lighting', 'Headphones Included'],
    availability: 'Available'
  },
  'dj-controller': {
    name: 'Professional DJ Controller',
    price: 2800,
    image: 'product4.jpg',
    description: 'Professional DJ controller for mixing and live performances. Perfect for mobile DJs and small to medium venues.',
    features: ['4-Channel Mixer', 'Touch-Sensitive Jog Wheels', 'Built-in Effects', 'USB & MIDI Compatible', 'Software Included', 'Portable Design'],
    availability: 'Available'
  },

  // AUDIO EQUIPMENT
  'line-array-speakers': {
    name: 'Dual 10" Line Array Speakers',
    price: 5500,
    image: 'line-array-speakers.jpg',
    description: 'TPA Kama professional line array speakers. Three-way design with dual 10" drivers for exceptional sound coverage.',
    features: ['Dual 10" Woofers', 'Three-Way Design', 'Line Array Configuration', 'High SPL Output', 'Wide Coverage', 'Professional Sound Quality'],
    availability: 'Available'
  },
  'high-power-speakers': {
    name: 'High Power PA Speakers',
    price: 3500,
    image: 'product3.jpg',
    description: 'High-quality PA speakers for outdoor events and large venues. Powerful output with crystal clear sound.',
    features: ['2000W Power Output', 'Deep Bass Response', 'Weather Resistant', 'Bluetooth Connectivity', 'Remote Control', 'Stands Included'],
    availability: 'Available'
  },
  'wireless-mic-8ch': {
    name: '8-Channel Wireless Mic System',
    price: 3200,
    image: 'wireless-mic-8ch.jpg',
    description: 'Professional 8-channel wireless microphone system. Perfect for large events, conferences, and stage performances.',
    features: ['8 Wireless Channels', 'High-Frequency Response', 'Lavalier & Handheld Options', 'Long Range (100m)', 'Rechargeable Batteries', 'Carrying Case Included'],
    availability: 'Available'
  },
  'mini-mic-set': {
    name: 'Mini Wireless Mic Set',
    price: 800,
    image: 'product1.jpg',
    description: 'Compact wireless microphone set perfect for small gatherings, karaoke sessions, and intimate events.',
    features: ['2 Wireless Microphones', 'Compact Design', 'Easy Setup', 'Battery Powered', 'Up to 8 Hours Usage', 'Portable'],
    availability: 'Available'
  },

  // SPECIAL EFFECTS
  'fog-machine-1500w': {
    name: '1500W DMX Fog Machine',
    price: 2800,
    image: 'fog-machine.jpg',
    description: 'Powerful 1500W fog machine with DMX control and RGB LED lighting. Creates atmospheric effects for any event.',
    features: ['1500W Power Output', 'DMX512 Control', '24 RGB LED Lights', 'Vertical Spray', 'Wireless Remote', 'Fast Heat-Up Time'],
    availability: 'Available'
  },

  // ACCESSORIES
  'dj-headphones': {
    name: 'Professional DJ Headphones',
    price: 500,
    image: 'dj-headphones.jpg',
    description: 'High-quality professional DJ headphones with excellent sound isolation and comfort for long sessions.',
    features: ['Studio-Quality Sound', 'Comfortable Padding', 'Swivel Design', 'Detachable Cable', 'Frequency Response: 20Hz-20kHz', 'Durable Construction'],
    availability: 'Available'
  },
  'stage-backdrop': {
    name: 'Rock Band Stage Backdrop',
    price: 1200,
    image: 'stage-backdrop.jpg',
    description: 'Professional stage backdrop with rock band design. Perfect for concerts, parties, and photo booths.',
    features: ['Polyester Material', 'No Power Required', 'Indoor/Outdoor Use', 'Easy to Hang', 'Vibrant Colors', 'Reusable'],
    availability: 'Available'
  }
};

function showProductDetails(productId) {
  const product = productDetails[productId];
  if (!product) return;

  const modal = document.getElementById('productModal');
  const modalBody = document.getElementById('modalBody');

  modalBody.innerHTML = `
    <h2>${product.name}</h2>
    <img src="${product.image}" alt="${product.name}">
    <p style="font-size: 1.5em; color: #f69; margin: 0.5em 0;">₱${product.price.toLocaleString()} per day</p>
    <p style="margin: 1em 0;">${product.description}</p>
    <div class="specs">
      <h3>Features & Specifications:</h3>
      <ul>
        ${product.features.map(f => `<li>✓ ${f}</li>`).join('')}
      </ul>
    </div>
    <p style="color: #0f0; margin: 1em 0;"><strong>Status:</strong> ${product.availability}</p>
    <button class="btn" onclick="rentProduct('${productId}')">Rent This Product</button>
  `;

  modal.style.display = 'block';
}

function closeModal() {
  const modal = document.getElementById('productModal');
  modal.style.display = 'none';
}

function rentProduct(productId) {
  const loggedIn = localStorage.getItem('loggedIn');
  if (!loggedIn) {
    alert('You must log in to reserve a product.');
    window.location.href = 'login.html';
    return;
  }
  localStorage.setItem('selectedProduct', productId);
  window.location.href = 'reservation.html';
}

// ---- Product Filter & Search Functions ----
function updatePriceDisplay() {
  const slider = document.getElementById('priceSlider');
  if (slider) {
    document.getElementById('priceDisplay2').textContent = slider.value;
  }
}

function filterProducts() {
  const searchText = (document.getElementById('searchInput')?.value || '').toLowerCase();
  const category = document.getElementById('categoryFilter')?.value || '';
  const maxPrice = parseInt(document.getElementById('priceSlider')?.value || 10000);
  
  const products = document.querySelectorAll('.product');
  let visibleCount = 0;
  
  products.forEach(product => {
    const productCategory = product.getAttribute('data-category') || '';
    const productPrice = parseInt(product.getAttribute('data-price') || 0);
    const productText = (product.textContent || '').toLowerCase();
    
    // Check category filter
    const categoryMatch = !category || productCategory === category;
    
    // Check price filter
    const priceMatch = productPrice <= maxPrice;
    
    // Check search text (searches in product name/text)
    const searchMatch = !searchText || productText.includes(searchText);
    
    const shouldShow = categoryMatch && priceMatch && searchMatch;
    product.style.display = shouldShow ? 'inline-block' : 'none';
    if (shouldShow) visibleCount++;
  });
  
  // Update results count
  const resultsEl = document.getElementById('resultsCount');
  if (resultsEl) {
    if (visibleCount === 0) {
      resultsEl.textContent = '❌ No products found. Try adjusting filters.';
    } else if (visibleCount === 1) {
      resultsEl.textContent = '✓ 1 product found';
    } else {
      resultsEl.textContent = `✓ ${visibleCount} products found`;
    }
  }
}

function resetFilters() {
  document.getElementById('searchInput').value = '';
  document.getElementById('categoryFilter').value = '';
  document.getElementById('priceSlider').value = 10000;
  updatePriceDisplay();
  filterProducts();
}

// Close modal when clicking outside
window.onclick = function(event) {
  const modal = document.getElementById('productModal');
  if (event.target == modal) {
    modal.style.display = 'none';
  }
};

// Calendar Availability System
function generateCalendar(productId) {
  const calendarDisplay = document.getElementById('calendarDisplay');
  if (!calendarDisplay) return;

  const today = new Date();
  const currentMonth = today.getMonth();
  const currentYear = today.getFullYear();
  
  // Get booked dates for this product
  const bookedDates = getBookedDates(productId);
  
  // Days of week headers
  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  let calendarHTML = '';
  
  daysOfWeek.forEach(day => {
    calendarHTML += `<div class="calendar-day calendar-header">${day}</div>`;
  });
  
  // Get first day of month and number of days
  const firstDay = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  
  // Add empty cells for days before month starts
  for (let i = 0; i < firstDay; i++) {
    calendarHTML += '<div class="calendar-day" style="visibility:hidden;"></div>';
  }
  
  // Add calendar days
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(currentYear, currentMonth, day);
    // Normalize date to midnight UTC-equivalent ISO date (yyyy-mm-dd)
    const dateString = date.toISOString().split('T')[0];
    const isPast = date < today;
    const isBooked = bookedDates.includes(dateString);

    let className = 'calendar-day';
    if (isPast) className += ' past';
    else if (isBooked) className += ' booked';
    else className += ' available';

    const dataAttr = `data-date="${dateString}"`;
    const onclick = !isPast && !isBooked ? `onclick="selectDate('${dateString}')"` : '';
    calendarHTML += `<div class="${className}" ${dataAttr} ${onclick}>${day}</div>`;
  }
  
  calendarDisplay.innerHTML = calendarHTML;
}

function getBookedDates(productId) {
  const reservations = JSON.parse(localStorage.getItem('reservations')) || [];
  const bookedDates = [];
  
  reservations.forEach(res => {
    if (res.productId === productId) {
      const startDate = new Date(res.rentalDate);
      const numDays = parseInt(res.numDays);
      
      for (let i = 0; i < numDays; i++) {
        const date = new Date(startDate);
        date.setDate(date.getDate() + i);
        bookedDates.push(date.toISOString().split('T')[0]);
      }
    }
  });
  
  return bookedDates;
}

let selectedDates = [];

function selectDate(dateString) {
  // Get the date element if a string was passed
  const dateElement = typeof dateString === 'string' 
    ? document.querySelector(`[data-date="${dateString}"]`)
    : dateString;

  // Get the date string from either the passed string or element
  const dateStr = typeof dateString === 'string' 
    ? dateString 
    : (dateElement && dateElement.getAttribute('data-date'));

  if (!dateStr) return;

  const currentDate = new Date(dateStr);
  
  // Toggle selection on click
  const index = selectedDates.indexOf(dateStr);
  if (index > -1) {
    // If clicking an already selected date, unselect it
    const wasEndDate = index === 0 || index === selectedDates.length - 1;
    selectedDates.splice(index, 1);
    
    // If we unselected an end date or it was the last date, clear everything
    if (wasEndDate || selectedDates.length === 0) {
      // Clear all selected dates and their styling
      const allDays = document.querySelectorAll('.calendar-day');
      allDays.forEach(day => {
        if (!day.classList.contains('booked') && !day.classList.contains('past') && !day.classList.contains('calendar-header')) {
          day.classList.remove('selected', 'range-start', 'range-end', 'in-range');
          day.classList.add('available');
        }
      });
      selectedDates = []; // Clear all selections
    } else {
      // If it was a middle date, just remove that one
      dateElement.classList.remove('selected', 'range-start', 'range-end', 'in-range');
      dateElement.classList.add('available');
    }
  } else {
    // Add new date to selection
    selectedDates.push(dateStr);
    // Sort selectedDates chronologically
    selectedDates.sort((a,b) => new Date(a) - new Date(b));

    // If we have multiple dates selected, select all dates in between
    if (selectedDates.length >= 2) {
      const startDate = new Date(selectedDates[0]);
      const endDate = new Date(selectedDates[selectedDates.length - 1]);
      
      // Clear existing selection
      selectedDates = [];
      
      // Add all dates between start and end (inclusive)
      for (let d = new Date(startDate); d <= endDate; d.setDate(d.getDate() + 1)) {
        const dateStr = d.toISOString().split('T')[0];
        const dayElement = document.querySelector(`[data-date="${dateStr}"]`);
        
        // Only add if the date is available (not booked or past)
        if (dayElement && !dayElement.classList.contains('booked') && !dayElement.classList.contains('past')) {
          selectedDates.push(dateStr);
        }
      }
    }
  }

  // Update visual
  updateCalendarSelection();

  // Update form if exists
  const dateInput = document.getElementById('rentalDate');
  const daysInput = document.getElementById('numDays');
  
  if (dateInput) {
    if (selectedDates.length > 0) {
      dateInput.value = selectedDates[0];
      if (daysInput) daysInput.value = selectedDates.length;
    } else {
      dateInput.value = '';
      if (daysInput) daysInput.value = '';
    }
  }
}

function updateCalendarSelection() {
  // Reset all available dates first
  document.querySelectorAll('.calendar-day').forEach(day => {
    if (!day.classList.contains('booked') && !day.classList.contains('past') && !day.classList.contains('calendar-header')) {
      day.classList.remove('selected', 'range-start', 'range-end', 'in-range');
      day.classList.add('available');
    }
  });

  // If we have selected dates, update their classes
  if (selectedDates.length > 0) {
    // Only show range styling if we have more than one date
    const showRange = selectedDates.length > 1;
    
    selectedDates.forEach((dateStr, index) => {
      const dayElement = document.querySelector(`[data-date="${dateStr}"]`);
      if (dayElement) {
        dayElement.classList.remove('available');
        dayElement.classList.add('selected');
        
        // Only add range-related classes if we have multiple dates
        if (showRange) {
          // Add special classes for start and end dates
          if (index === 0) {
            dayElement.classList.add('range-start');
          }
          if (index === selectedDates.length - 1) {
            dayElement.classList.add('range-end');
          }
          if (index > 0 && index < selectedDates.length - 1) {
            dayElement.classList.add('in-range');
          }
        }
      }
    });
  }
}

function getDateFromDayElement(element) {
  if (!element) return '';
  const attr = element.getAttribute && element.getAttribute('data-date');
  if (attr) return attr;
  // fallback: try to infer from innerText and month/year displayed
  const day = parseInt(element.textContent, 10);
  if (!day) return '';
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth();
  const inferred = new Date(year, month, day).toISOString().split('T')[0];
  return inferred;
}

// Payment Processing
function processPayment() {
  const reservation = JSON.parse(localStorage.getItem('pendingReservation'));
  if (!reservation) {
    alert('No reservation found!');
    return;
  }

  const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;
  const paymentProof = document.getElementById('paymentProof');

  // Validate payment proof for online methods
  if (['gcash', 'paymaya', 'bank'].includes(paymentMethod) && paymentProof && !paymentProof.files.length) {
    alert('Please upload payment proof!');
    return;
  }

  // Create payment record
  const payment = {
    id: 'PAY' + Date.now(),
    reservationId: reservation.id,
    amount: reservation.price,
    method: paymentMethod,
    status: paymentMethod === 'cash' ? 'Pending COD' : 'Pending Verification',
    paymentDate: new Date().toISOString(),
    customerName: reservation.fullName
  };

  // Save payment
  let payments = JSON.parse(localStorage.getItem('payments')) || [];
  payments.push(payment);
  localStorage.setItem('payments', JSON.stringify(payments));

  // Update reservation status
  let reservations = JSON.parse(localStorage.getItem('reservations')) || [];
  const resIndex = reservations.findIndex(r => r.id === reservation.id);
  if (resIndex > -1) {
    reservations[resIndex].status = paymentMethod === 'cash' ? 'Confirmed - COD' : 'Awaiting Payment Verification';
    reservations[resIndex].paymentMethod = paymentMethod;
    localStorage.setItem('reservations', JSON.stringify(reservations));
  }

  localStorage.removeItem('pendingReservation');

  // Send confirmation email (simulated)
  sendConfirmationEmail(reservation, payment);

  alert('Payment submitted successfully! You will receive a confirmation email shortly.');
  window.location.href = 'confirmation.html?id=' + reservation.id;

  // broadcast payments update so admin can refresh revenue/transactions
  try { broadcastDataUpdate('payments-updated', { id: payment.id, reservationId: reservation.id, amount: payment.amount }); } catch (e) { console.warn('broadcast payments create', e); }
}

// Email Notification System (Simulated)
function sendConfirmationEmail(reservation, payment) {
  const email = {
    to: reservation.email,
    subject: `Booking Confirmation - ${reservation.id}`,
    body: `
      Dear ${reservation.fullName},
      
      Thank you for choosing Jammynana Rentals!
      
      Your booking has been confirmed:
      - Booking ID: ${reservation.id}
      - Product: ${reservation.productName}
      - Rental Date: ${reservation.rentalDate}
      - Duration: ${reservation.numDays} day(s)
      - Total Amount: ₱${reservation.price.toLocaleString()}
      - Payment Method: ${payment.method.toUpperCase()}
      
      We will contact you shortly to confirm delivery details.
      
      Best regards,
      Jammynana Rentals Team
    `,
    sentDate: new Date().toISOString()
  };

  // Save email to localStorage (simulated sent emails)
  let emails = JSON.parse(localStorage.getItem('sentEmails')) || [];
  emails.push(email);
  localStorage.setItem('sentEmails', JSON.stringify(emails));

  console.log('Email sent:', email);
}

function sendReminderEmail(reservation) {
  const reminderDate = new Date(reservation.rentalDate);
  reminderDate.setDate(reminderDate.getDate() - 1);

  const email = {
    to: reservation.email,
    subject: `Reminder: Your Booking Tomorrow - ${reservation.id}`,
    body: `
      Dear ${reservation.fullName},
      
      This is a reminder that your equipment rental is scheduled for tomorrow:
      
      - Date: ${reservation.rentalDate}
      - Product: ${reservation.productName}
      - Duration: ${reservation.numDays} day(s)
      
      Please ensure you're available for delivery/pickup.
      Contact us if you have any questions: 09123456789
      
      Best regards,
      Jammynana Rentals Team
    `,
    scheduledDate: reminderDate.toISOString(),
    sentDate: new Date().toISOString()
  };

  let emails = JSON.parse(localStorage.getItem('sentEmails')) || [];
  emails.push(email);
  localStorage.setItem('sentEmails', JSON.stringify(emails));

  console.log('Reminder email sent:', email);
}

// Reviews and Ratings System
function loadReviews() {
  const reviews = JSON.parse(localStorage.getItem('reviews')) || [];
  const reviewsList = document.getElementById('reviewsList');
  
  if (!reviewsList) return;

  if (reviews.length === 0) {
    reviewsList.innerHTML = '<p style="text-align: center; color: #999;">No reviews yet. Be the first to review!</p>';
  } else {
    reviewsList.innerHTML = reviews.reverse().map(review => `
      <div class="review-card">
        <div class="review-header">
          <span class="reviewer-name">${review.name}</span>
          <span class="review-date">${new Date(review.date).toLocaleDateString()}</span>
        </div>
        <div class="review-rating">${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}</div>
        <p class="review-text">${review.text}</p>
      </div>
    `).join('');
  }

  // Update average rating
  updateAverageRating(reviews);
}

function updateAverageRating(reviews) {
  const avgRatingEl = document.getElementById('averageRating');
  const avgStarsEl = document.getElementById('averageStars');
  const totalReviewsEl = document.getElementById('totalReviews');

  if (!avgRatingEl) return;

  if (reviews.length === 0) {
    avgRatingEl.textContent = '5.0';
    avgStarsEl.textContent = '★★★★★';
    totalReviewsEl.textContent = '0';
    return;
  }

  const average = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
  const roundedAvg = Math.round(average * 10) / 10;
  
  avgRatingEl.textContent = roundedAvg.toFixed(1);
  avgStarsEl.textContent = '★'.repeat(Math.round(average)) + '☆'.repeat(5 - Math.round(average));
  totalReviewsEl.textContent = reviews.length;
}

// Maintain review UI state on the window object so reloading or
// accidentally including the script twice won't trigger redeclaration errors.
window._ymss = window._ymss || {};
if (typeof window._ymss.selectedRating === 'undefined') window._ymss.selectedRating = 5;

function setRating(rating) {
  window._ymss.selectedRating = rating;
  const ratingInput = document.getElementById('ratingValue');
  if (ratingInput) ratingInput.value = rating;

  const stars = document.querySelectorAll('#starRating span');
  stars.forEach((star, index) => {
    if (index < rating) {
      star.classList.add('active');
    } else {
      star.classList.remove('active');
    }
  });
}

function submitReview(event) {
  event.preventDefault();
  
  const name = document.getElementById('reviewerName').value.trim();
  const text = document.getElementById('reviewText').value.trim();
  const rating = parseInt(document.getElementById('ratingValue').value);

  if (!name || !text) {
    alert('Please fill in all fields.');
    return;
  }

  const review = {
    id: 'REV' + Date.now(),
    name,
    text,
    rating,
    date: new Date().toISOString()
  };

  let reviews = JSON.parse(localStorage.getItem('reviews')) || [];
  reviews.push(review);
  localStorage.setItem('reviews', JSON.stringify(reviews));

  alert('Thank you for your review!');
  document.getElementById('reviewerName').value = '';
  document.getElementById('reviewText').value = '';
  setRating(5);
  
  loadReviews();
}

// ----------------------
// Support / Chat Storage
// ----------------------
function getSupportMessages() {
  return JSON.parse(localStorage.getItem('supportMessages')) || [];
}

function addSupportMessage(msg) {
  const messages = getSupportMessages();
  messages.push(msg);
  localStorage.setItem('supportMessages', JSON.stringify(messages));
}

// BroadcastChannel for real-time updates across same-origin tabs
const supportChannel = (typeof BroadcastChannel !== 'undefined') ? new BroadcastChannel('ymss-support') : null;

// enhanced addSupportMessage: persist and broadcast
function addSupportMessageBroadcast(msg) {
  addSupportMessage(msg);
  try {
    if (supportChannel) supportChannel.postMessage({ type: 'new-message', message: msg });
  } catch (e) {
    console.warn('supportChannel post failed', e);
  }
}

// Helper to broadcast generic data updates (reservations/payments) so admin tabs can refresh
function broadcastDataUpdate(type, payload) {
  try {
    if (supportChannel) supportChannel.postMessage({ type, payload: payload || null });
  } catch (e) {
    console.warn('broadcastDataUpdate failed', e);
  }
}

function getConversations() {
  const msgs = getSupportMessages();
  const conv = {};
  msgs.forEach(m => {
    const id = m.conversationId || m.email || m.sender || 'guest';
    if (!conv[id]) conv[id] = [];
    conv[id].push(m);
  });
  return conv;
}

function getConversation(id) {
  const conv = getConversations();
  if (!conv[id]) return [];
  return conv[id].sort((a, b) => a.timestamp - b.timestamp);
}

function markConversationRead(id) {
  const msgs = getSupportMessages();
  let changed = false;
  const now = Date.now();
  const updated = msgs.map(m => {
    if ((m.conversationId === id || m.email === id) && !m.read) {
      changed = true;
      return Object.assign({}, m, { read: true, readAt: now });
    }
    return m;
  });
  if (changed) localStorage.setItem('supportMessages', JSON.stringify(updated));
}

// Mark all messages in a conversation as resolved/archived
function resolveConversation(id) {
  const msgs = getSupportMessages();
  let changed = false;
  const updated = msgs.map(m => {
    if (m.conversationId === id || m.email === id) {
      changed = true;
      return Object.assign({}, m, { archived: true, read: true, resolvedAt: Date.now() });
    }
    return m;
  });
  if (changed) localStorage.setItem('supportMessages', JSON.stringify(updated));
}

// Permanently delete a conversation (all messages with that conversationId)
function deleteConversation(id) {
  const msgs = getSupportMessages();
  const filtered = msgs.filter(m => !(m.conversationId === id || m.email === id));
  localStorage.setItem('supportMessages', JSON.stringify(filtered));
}

// Broadcast resolve/delete events
function broadcastConversationResolved(id) {
  try { if (supportChannel) supportChannel.postMessage({ type: 'conversation-resolved', id }); } catch (e) {}
}

function broadcastConversationDeleted(id) {
  try { if (supportChannel) supportChannel.postMessage({ type: 'conversation-deleted', id }); } catch (e) {}
}

// Wrap resolve/delete to broadcast
function resolveConversationBroadcast(id) {
  resolveConversation(id);
  broadcastConversationResolved(id);
}

function deleteConversationBroadcast(id) {
  deleteConversation(id);
  broadcastConversationDeleted(id);
}

// Centralized chat handlers: ensure chat open/close works even if page scripts fail
(function initGlobalChatHandlers() {
  function toggleChatInternal(force) {
    try {
      const chatBox = document.getElementById('chatBox');
      const chatButton = document.querySelector('.chat-button');
      if (!chatBox) return;
      const isActive = chatBox.classList.contains('active');
      if (typeof force === 'boolean') {
        if (force && !isActive) {
          chatBox.classList.add('active');
          if (chatButton) chatButton.style.display = 'none';
        }
        if (!force && isActive) {
          chatBox.classList.remove('active');
          if (chatButton) chatButton.style.display = 'flex';
        }
      } else {
        chatBox.classList.toggle('active');
        if (chatButton) chatButton.style.display = chatBox.classList.contains('active') ? 'none' : 'flex';
      }
      // ensure scroll to bottom
      const messages = document.getElementById('chatMessages');
      if (messages) messages.scrollTop = messages.scrollHeight;
    } catch (e) { console.warn('toggleChatInternal error', e); }
  }

  function attach() {
    try {
      // prevent duplicate attachment
      if (document._ymssChatHandlersAttached) return;
      document._ymssChatHandlersAttached = true;

      // delegate click on floating button(s)
      document.querySelectorAll('.chat-button').forEach(btn => {
        btn.addEventListener('click', function (ev) {
          ev.preventDefault();
          toggleChatInternal();
        });
      });

      // close button
      const close = document.getElementById('chatCloseBtn');
      if (close) close.addEventListener('click', function (ev) { ev.preventDefault(); toggleChatInternal(false); });

      // expose a safe global in case inline code expects it
      window.toggleChat = toggleChatInternal;
    } catch (e) {
      console.warn('initGlobalChatHandlers attach error', e);
    }
  }

  if (document.readyState === 'complete' || document.readyState === 'interactive') attach();
  else document.addEventListener('DOMContentLoaded', attach);
})();

