/* ========================================================
   VNS Association — Sri Vinayaka Temple — App Logic
   Data is stored in localStorage (browser)
   ======================================================== */

// ─── Banner Carousel ──────────────────────────────────

const BANNER_IMAGES = [
  { src: 'img/ganesha-deity.jpeg', alt: 'Sri Abhaya Ganapathi deity', caption: 'ಶ್ರೀ ಅಭಯ ಗಣಪತಿ', captionEn: 'Sri Abhaya Ganapathi' },
];

var bannerIndex = 0;
var bannerTimer = null;

function initBannerCarousel() {
  var container = document.getElementById('banner-slides');
  var dotsContainer = document.getElementById('banner-dots');
  if (!container || !dotsContainer) return;

  container.innerHTML = BANNER_IMAGES.map(function(img, i) {
    return '<div class="banner-slide' + (i === 0 ? ' active' : '') + '">' +
      '<img src="' + img.src + '" alt="' + img.alt + '" loading="' + (i === 0 ? 'eager' : 'lazy') + '"/>' +
      '</div>';
  }).join('');

  dotsContainer.innerHTML = BANNER_IMAGES.map(function(_, i) {
    return '<button class="banner-dot' + (i === 0 ? ' active' : '') + '" onclick="goToSlide(' + i + ')" aria-label="Slide ' + (i + 1) + '"></button>';
  }).join('');

  startBannerAutoplay();
}

function goToSlide(index) {
  var slides = document.querySelectorAll('.banner-slide');
  var dots = document.querySelectorAll('.banner-dot');
  if (!slides.length) return;

  slides[bannerIndex].classList.remove('active');
  dots[bannerIndex].classList.remove('active');

  bannerIndex = index;
  if (bannerIndex >= slides.length) bannerIndex = 0;
  if (bannerIndex < 0) bannerIndex = slides.length - 1;

  slides[bannerIndex].classList.add('active');
  dots[bannerIndex].classList.add('active');

  // Update caption
  var captionEl = document.getElementById('banner-caption');
  if (captionEl) {
    var img = BANNER_IMAGES[bannerIndex];
    captionEl.textContent = (typeof currentLang !== 'undefined' && currentLang === 'kn') ? img.caption : img.captionEn;
  }

  resetBannerAutoplay();
}

function nextSlide() { goToSlide(bannerIndex + 1); }
function prevSlide() { goToSlide(bannerIndex - 1); }

function startBannerAutoplay() {
  bannerTimer = setInterval(nextSlide, 4500);
}

function resetBannerAutoplay() {
  clearInterval(bannerTimer);
  startBannerAutoplay();
}

// ─── Data Constants ───────────────────────────────────

const DAILY_POOJAS = [
  { time: '6:30 AM', name: 'Suprabhatam & Abhishekam', nameKn: 'ಸುಪ್ರಭಾತಂ & ಅಭಿಷೇಕಂ', desc: 'Morning awakening and holy bath ritual', descKn: 'ಬೆಳಗಿನ ಜಾಗೃತಿ ಮತ್ತು ಪವಿತ್ರ ಸ್ನಾನ ಆಚರಣೆ' },
  { time: '7:00 AM', name: 'Ganapathi Pooja', nameKn: 'ಗಣಪತಿ ಪೂಜೆ', desc: 'Daily worship with flowers and offerings', descKn: 'ಹೂವುಗಳು ಮತ್ತು ನೈವೇದ್ಯಗಳೊಂದಿಗೆ ದೈನಂದಿನ ಪೂಜೆ' },
  { time: '7:30 AM', name: 'Archana', nameKn: 'ಅರ್ಚನೆ', desc: 'Recitation of sacred names', descKn: 'ಪವಿತ್ರ ನಾಮಗಳ ಪಠಣ' },
  { time: '8:30 AM', name: 'Naivedya & Mangala Aarathi', nameKn: 'ನೈವೇದ್ಯ & ಮಂಗಳ ಆರತಿ', desc: 'Morning offering and closing aarathi', descKn: 'ಬೆಳಗಿನ ನೈವೇದ್ಯ ಮತ್ತು ಮಂಗಳ ಆರತಿ' },
  { time: '6:30 PM', name: 'Sandhya Deepa Pooja', nameKn: 'ಸಂಧ್ಯಾ ದೀಪ ಪೂಜೆ', desc: 'Evening lamp lighting ceremony', descKn: 'ಸಂಜೆ ದೀಪ ಹಚ್ಚುವ ಆಚರಣೆ' },
  { time: '8:30 PM', name: 'Sayana Pooja', nameKn: 'ಶಯನ ಪೂಜೆ', desc: 'Night worship and temple closing', descKn: 'ರಾತ್ರಿ ಪೂಜೆ ಮತ್ತು ದೇವಾಲಯ ಮುಚ್ಚುವಿಕೆ' },
];

const SPECIAL_SEVAS = [
  { id: 'abhishekam', name: 'Ganapathi Abhishekam', nameKn: 'ಗಣಪತಿ ಅಭಿಷೇಕಂ', price: 501, duration: '30 mins', icon: '🪷', desc: 'Sacred bath with milk, honey, and holy water', descKn: 'ಹಾಲು, ಜೇನು ಮತ್ತು ಪವಿತ್ರ ನೀರಿನಿಂದ ಅಭಿಷೇಕ' },
  { id: 'homam', name: 'Ganapathi Homam', nameKn: 'ಗಣಪತಿ ಹೋಮ', price: 1001, duration: '1 hour', icon: '🔥', desc: 'Fire ritual for prosperity and removing obstacles', descKn: 'ಸಮೃದ್ಧಿ ಮತ್ತು ವಿಘ್ನ ನಿವಾರಣೆಗಾಗಿ ಅಗ್ನಿ ಆಚರಣೆ' },
  { id: 'modaka', name: 'Modaka Offering', nameKn: 'ಮೋದಕ ನೈವೇದ್ಯ', price: 251, duration: '20 mins', icon: '🍡', desc: 'Special sweet offering beloved by Lord Vinayaka', descKn: 'ಶ್ರೀ ವಿನಾಯಕನಿಗೆ ಪ್ರಿಯವಾದ ವಿಶೇಷ ಸಿಹಿ ನೈವೇದ್ಯ' },
  { id: 'archana', name: 'Archana', nameKn: 'ಅರ್ಚನೆ', price: 101, duration: '15 mins', icon: '🌸', desc: 'Recitation of 108 names with flowers', descKn: 'ಹೂವುಗಳೊಂದಿಗೆ 108 ನಾಮಗಳ ಪಠಣ' },
  { id: 'sankatahara', name: 'Sankatahara Pooja', nameKn: 'ಸಂಕಟಹರ ಪೂಜೆ', price: 301, duration: '45 mins', icon: '🙏', desc: 'Monthly pooja for removal of difficulties', descKn: 'ಕಷ್ಟಗಳ ನಿವಾರಣೆಗಾಗಿ ಮಾಸಿಕ ಪೂಜೆ' },
  { id: 'annadhanam', name: 'Annadhanam Sponsorship', nameKn: 'ಅನ್ನದಾನ ಪ್ರಾಯೋಜಕತ್ವ', price: 2001, duration: 'Full Day', icon: '🍚', desc: 'Sponsor meals for devotees in the temple', descKn: 'ದೇವಾಲಯದಲ್ಲಿ ಭಕ್ತರಿಗೆ ಊಟದ ಪ್ರಾಯೋಜಕತ್ವ' },
];

const ALL_POOJAS = [
  ...SPECIAL_SEVAS,
  { id: 'vazhipadu', name: 'Special Vazhipadu', nameKn: 'ವಿಶೇಷ ವಳಿಪಾಡು', price: 151, duration: '20 mins', icon: '🪔', desc: 'Lamp lighting with ghee and special prayers for family well-being', descKn: 'ತುಪ್ಪದ ದೀಪ ಮತ್ತು ಕುಟುಂಬ ಕ್ಷೇಮಕ್ಕಾಗಿ ವಿಶೇಷ ಪ್ರಾರ್ಥನೆ' },
  { id: 'theneer', name: 'Coconut Breaking', nameKn: 'ತೆಂಗಿನಕಾಯಿ ಒಡೆಯುವಿಕೆ', price: 51, duration: '10 mins', icon: '🥥', desc: 'Offering coconut to Lord Vinayaka symbolizing surrender of ego', descKn: 'ಅಹಂಕಾರದ ಸಮರ್ಪಣೆಯ ಸಂಕೇತವಾಗಿ ವಿನಾಯಕನಿಗೆ ತೆಂಗಿನಕಾಯಿ ಅರ್ಪಣೆ' },
];

const DEFAULT_EVENTS = [
  { title: 'Annadhanam – Free Meals', titleKn: 'ಅನ್ನದಾನ – ಉಚಿತ ಊಟ', desc: 'Monthly free meal service for all devotees', descKn: 'ಎಲ್ಲಾ ಭಕ್ತರಿಗಾಗಿ ಮಾಸಿಕ ಉಚಿತ ಊಟ ಸೇವೆ', date: '2026-05-01', time: '12:00 PM – 2:00 PM', venue: 'Temple Dining Hall', venueKn: 'ದೇವಾಲಯ ಭೋಜನ ಶಾಲೆ', category: 'Community Service' },
  { title: 'Bhajan Sandhya', titleKn: 'ಭಜನ ಸಂಧ್ಯಾ', desc: 'Evening of devotional songs and bhajans', descKn: 'ಭಕ್ತಿಗೀತೆ ಮತ್ತು ಭಜನೆಗಳ ಸಂಜೆ', date: '2026-05-10', time: '6:00 PM – 8:00 PM', venue: 'Community Hall', venueKn: 'ಸಮುದಾಯ ಭವನ', category: 'Cultural Program' },
  { title: 'Sankatahara Chaturthi', titleKn: 'ಸಂಕಟಹರ ಚತುರ್ಥಿ', desc: 'Monthly special pooja with prasadam', descKn: 'ಪ್ರಸಾದದೊಂದಿಗೆ ಮಾಸಿಕ ವಿಶೇಷ ಪೂಜೆ', date: '2026-05-15', time: '6:00 PM – 8:30 PM', venue: 'Main Temple', venueKn: 'ಮುಖ್ಯ ದೇವಾಲಯ', category: 'Special Pooja' },
  { title: 'Ganapathi Homam', titleKn: 'ಗಣಪತಿ ಹೋಮ', desc: 'Special fire ritual — advance booking recommended', descKn: 'ವಿಶೇಷ ಅಗ್ನಿ ಆಚರಣೆ — ಮುಂಗಡ ಕಾಯ್ದಿರಿಸುವಿಕೆ ಶಿಫಾರಸು', date: '2026-05-20', time: '8:00 AM – 10:00 AM', venue: 'Homam Hall', venueKn: 'ಹೋಮ ಶಾಲೆ', category: 'Special Pooja' },
  { title: 'Sankatahara Chaturthi', titleKn: 'ಸಂಕಟಹರ ಚತುರ್ಥಿ', desc: 'Monthly Chaturthi with special prasadam at moonrise', descKn: 'ಚಂದ್ರೋದಯದಲ್ಲಿ ವಿಶೇಷ ಪ್ರಸಾದದೊಂದಿಗೆ ಮಾಸಿಕ ಚತುರ್ಥಿ', date: '2026-06-14', time: '6:00 PM – 8:30 PM', venue: 'Main Temple', venueKn: 'ಮುಖ್ಯ ದೇವಾಲಯ', category: 'Special Pooja' },
  { title: 'Independence Day', titleKn: 'ಸ್ವಾತಂತ್ರ್ಯ ದಿನ', desc: 'Special pooja for the nation with cultural programs', descKn: 'ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮಗಳೊಂದಿಗೆ ರಾಷ್ಟ್ರಕ್ಕಾಗಿ ವಿಶೇಷ ಪೂಜೆ', date: '2026-08-15', time: '8:00 AM – 12:00 PM', venue: 'Temple Grounds', venueKn: 'ದೇವಾಲಯ ಆವರಣ', category: 'Cultural Program' },
  { title: 'Vinayaka Chaturthi', titleKn: 'ವಿನಾಯಕ ಚತುರ್ಥಿ', desc: 'Grand annual celebrations with special events', descKn: 'ವಿಶೇಷ ಕಾರ್ಯಕ್ರಮಗಳೊಂದಿಗೆ ಭವ್ಯ ವಾರ್ಷಿಕ ಆಚರಣೆ', date: '2026-09-06', time: '5:00 AM – 10:00 PM', venue: 'Entire Temple Complex', venueKn: 'ಸಂಪೂರ್ಣ ದೇವಾಲಯ ಸಂಕೀರ್ಣ', category: 'Major Festival' },
  { title: 'Deepavali Celebrations', titleKn: 'ದೀಪಾವಳಿ ಆಚರಣೆ', desc: 'Festival of lights with Lakshmi-Ganesha pooja', descKn: 'ಲಕ್ಷ್ಮಿ-ಗಣೇಶ ಪೂಜೆಯೊಂದಿಗೆ ಬೆಳಕಿನ ಹಬ್ಬ', date: '2026-11-14', time: '5:00 AM – 9:00 PM', venue: 'Temple Complex', venueKn: 'ದೇವಾಲಯ ಸಂಕೀರ್ಣ', category: 'Major Festival' },
];

// Seed events into localStorage on first load
function seedEvents() {
  if (!localStorage.getItem('vns_events')) {
    var seeded = DEFAULT_EVENTS.map(function(e, i) {
      e.id = Date.now() + i;
      e.createdAt = new Date().toISOString();
      return e;
    });
    localStorage.setItem('vns_events', JSON.stringify(seeded));
  }
}
seedEvents();

function getAllEvents() {
  return getStore('events').sort(function(a, b) { return (a.date || '').localeCompare(b.date || ''); });
}

function getUpcomingEvents() {
  var today = new Date().toISOString().split('T')[0];
  return getAllEvents().filter(function(e) { return e.date >= today; });
}

function deleteEvent(id) {
  var all = getStore('events');
  all = all.filter(function(e) { return e.id !== id; });
  localStorage.setItem('vns_events', JSON.stringify(all));
}

function formatEventDate(dateStr) {
  if (!dateStr) return { day: '??', month: '???' };
  var d = new Date(dateStr + 'T00:00:00');
  var months = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
  return { day: String(d.getDate()).padStart(2, '0'), month: months[d.getMonth()] };
}

const NAKSHATRAMS = [
  'Ashwini','Bharani','Krittika','Rohini','Mrigashira','Ardra',
  'Punarvasu','Pushya','Ashlesha','Magha','Purva Phalguni','Uttara Phalguni',
  'Hasta','Chitra','Swati','Vishakha','Anuradha','Jyeshtha',
  'Mula','Purva Ashadha','Uttara Ashadha','Shravana','Dhanishta','Shatabhisha',
  'Purva Bhadrapada','Uttara Bhadrapada','Revati',
];

const DONATION_PURPOSES = [
  { id: 'general', title: 'General Donation', titleKn: 'ಸಾಮಾನ್ಯ ದಾನ', icon: '🙏', desc: 'Support overall temple maintenance, daily poojas, and operations.', descKn: 'ದೇವಾಲಯ ನಿರ್ವಹಣೆ, ದೈನಂದಿನ ಪೂಜೆ ಮತ್ತು ಕಾರ್ಯಾಚರಣೆಗಳಿಗೆ ಬೆಂಬಲ.' },
  { id: 'annadhanam', title: 'Annadhanam (Free Meals)', titleKn: 'ಅನ್ನದಾನ (ಉಚಿತ ಊಟ)', icon: '🍚', desc: 'Sponsor free meals for devotees. ₹2,001 sponsors meals for one day.', descKn: 'ಭಕ್ತರಿಗೆ ಉಚಿತ ಊಟದ ಪ್ರಾಯೋಜಕತ್ವ. ₹2,001 ಒಂದು ದಿನದ ಊಟಕ್ಕೆ.' },
  { id: 'education', title: 'Education Fund', titleKn: 'ಶಿಕ್ಷಣ ನಿಧಿ', icon: '📚', desc: 'Support underprivileged students with scholarships and educational materials.', descKn: 'ವಿದ್ಯಾರ್ಥಿವೇತನ ಮತ್ತು ಶೈಕ್ಷಣಿಕ ಸಾಮಗ್ರಿಗಳೊಂದಿಗೆ ಬಡ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಬೆಂಬಲ.' },
  { id: 'renovation', title: 'Temple Renovation', titleKn: 'ದೇವಾಲಯ ನವೀಕರಣ', icon: '🛕', desc: 'Contribute to ongoing temple renovation and beautification projects.', descKn: 'ನಡೆಯುತ್ತಿರುವ ದೇವಾಲಯ ನವೀಕರಣ ಮತ್ತು ಸುಂದರೀಕರಣ ಯೋಜನೆಗಳಿಗೆ ಕೊಡುಗೆ.' },
  { id: 'festival', title: 'Festival Fund', titleKn: 'ಹಬ್ಬದ ನಿಧಿ', icon: '🎪', desc: 'Support grand celebrations during Vinayaka Chaturthi and other festivals.', descKn: 'ವಿನಾಯಕ ಚತುರ್ಥಿ ಮತ್ತು ಇತರ ಹಬ್ಬಗಳ ಭವ್ಯ ಆಚರಣೆಗಳಿಗೆ ಬೆಂಬಲ.' },
  { id: 'charity', title: 'Community Charity', titleKn: 'ಸಮುದಾಯ ದತ್ತಿ', icon: '❤️', desc: 'Help the underprivileged through medical aid, clothing, and supplies.', descKn: 'ವೈದ್ಯಕೀಯ ಸಹಾಯ, ಬಟ್ಟೆ ಮತ್ತು ಸಾಮಗ್ರಿಗಳ ಮೂಲಕ ಬಡವರಿಗೆ ಸಹಾಯ.' },
];

const CATEGORY_COLORS = {
  'Special Pooja': 'bg-orange-100 text-orange-700',
  'Major Festival': 'bg-red-100 text-red-700',
  'Cultural Program': 'bg-purple-100 text-purple-700',
  'Community Service': 'bg-green-100 text-green-700',
};

// ─── LocalStorage Helpers ─────────────────────────────

function getStore(key) {
  try {
    return JSON.parse(localStorage.getItem('vns_' + key)) || [];
  } catch { return []; }
}

function addToStore(key, record) {
  const data = getStore(key);
  record.id = Date.now();
  record.createdAt = new Date().toISOString();
  data.push(record);
  localStorage.setItem('vns_' + key, JSON.stringify(data));
  return record;
}

// ─── UI Helpers ───────────────────────────────────────

// Get localized text from data object
function t(obj, field) {
  if (typeof currentLang !== 'undefined' && currentLang === 'kn' && obj[field + 'Kn']) {
    return obj[field + 'Kn'];
  }
  return obj[field];
}

function toggleMobileMenu() {
  var menu = document.getElementById('mobile-menu');
  if (menu) menu.classList.toggle('hidden');
}

function showToast(message, type) {
  var existing = document.querySelector('.toast');
  if (existing) existing.remove();

  var toast = document.createElement('div');
  toast.className = 'toast ' + type;
  toast.textContent = message;
  document.body.appendChild(toast);

  setTimeout(function() { toast.classList.add('show'); }, 50);
  setTimeout(function() {
    toast.classList.remove('show');
    setTimeout(function() { toast.remove(); }, 300);
  }, 4000);
}

// ─── Home Page Rendering ──────────────────────────────

function renderHomePage() {
  // Pooja timings
  var container = document.getElementById('pooja-timings');
  if (container) {
    container.innerHTML = DAILY_POOJAS.map(function(p) {
      return '<div class="bg-white rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow border border-orange-100">' +
        '<div class="flex items-center space-x-4">' +
        '<div class="w-16 h-16 bg-orange-50 rounded-lg flex items-center justify-center flex-shrink-0">' +
        '<span class="text-orange-600 font-bold text-sm">' + p.time + '</span></div>' +
        '<div><h3 class="font-semibold text-gray-800">' + t(p,'name') + '</h3>' +
        '<p class="text-sm text-gray-500">' + t(p,'desc') + '</p></div></div></div>';
    }).join('');
  }

  // Special sevas
  var sevasContainer = document.getElementById('special-sevas');
  if (sevasContainer) {
    sevasContainer.innerHTML = SPECIAL_SEVAS.map(function(s) {
      return '<div class="card-hover bg-gradient-to-br from-white to-orange-50 rounded-xl p-6 shadow-sm border border-orange-100">' +
        '<div class="text-4xl mb-4">' + s.icon + '</div>' +
        '<h3 class="text-lg font-bold text-gray-800 mb-2" style="font-family:Georgia,serif">' + t(s,'name') + '</h3>' +
        '<p class="text-sm text-gray-600 mb-4">' + t(s,'desc') + '</p>' +
        '<div class="flex items-center justify-between">' +
        '<span class="text-xl font-bold text-orange-600">₹' + s.price.toLocaleString() + '</span>' +
        '<a href="services.html" class="text-sm font-medium text-red-800 hover:text-orange-600 transition-colors" data-i18n="home.bookNow">' + (typeof currentLang !== 'undefined' && currentLang === 'kn' ? 'ಈಗ ಕಾಯ್ದಿರಿಸಿ →' : 'Book Now →') + '</a>' +
        '</div></div>';
    }).join('');
  }

  // Events (from localStorage)
  var eventsContainer = document.getElementById('upcoming-events');
  if (eventsContainer) {
    var upcoming = getUpcomingEvents().slice(0, 4);
    eventsContainer.innerHTML = upcoming.map(function(e) {
      var ed = formatEventDate(e.date);
      return '<div class="card-hover bg-white rounded-xl overflow-hidden shadow-sm border border-orange-100">' +
        '<div class="bg-gradient-to-r from-red-800 to-orange-500 py-3 px-4">' +
        '<span class="text-white font-bold text-lg">' + ed.month + ' ' + ed.day + '</span></div>' +
        '<div class="p-5"><h3 class="font-bold text-gray-800 mb-2" style="font-family:Georgia,serif">' + t(e,'title') + '</h3>' +
        '<p class="text-sm text-gray-600">' + t(e,'desc') + '</p></div></div>';
    }).join('');
  }
}

// ─── Events Page Rendering ────────────────────────────

function renderEventsPage() {
  var container = document.getElementById('events-list');
  if (!container) return;

  var events = getAllEvents();
  if (events.length === 0) {
    container.innerHTML = '<div class="text-center py-16"><div class="text-5xl mb-4">📭</div><p class="text-gray-500 text-lg">No events scheduled yet</p></div>';
    return;
  }

  container.innerHTML = events.map(function(e) {
    var ed = formatEventDate(e.date);
    var catColor = CATEGORY_COLORS[e.category] || 'bg-gray-100 text-gray-700';
    return '<div class="card-hover bg-white rounded-xl overflow-hidden shadow-sm border border-orange-100 flex flex-col md:flex-row">' +
      '<div class="md:w-32 bg-gradient-to-br from-red-800 to-orange-500 text-white flex flex-col items-center justify-center p-4 md:p-6">' +
      '<span class="text-3xl font-bold">' + ed.day + '</span>' +
      '<span class="text-sm font-medium tracking-wider">' + ed.month + '</span></div>' +
      '<div class="flex-grow p-6">' +
      '<div class="flex flex-wrap items-start justify-between gap-2 mb-2">' +
      '<h3 class="text-xl font-bold text-gray-800" style="font-family:Georgia,serif">' + t(e,'title') + '</h3>' +
      '<span class="text-xs font-medium px-3 py-1 rounded-full ' + catColor + '">' + e.category + '</span></div>' +
      '<p class="text-gray-600 mb-4">' + t(e,'desc') + '</p>' +
      '<div class="flex flex-wrap gap-4 text-sm text-gray-500">' +
      '<span>🕐 ' + e.time + '</span>' +
      '<span>📍 ' + t(e,'venue') + '</span></div></div></div>';
  }).join('');
}

// ─── Services Page ────────────────────────────────────

var selectedPooja = null;

function renderServicesPage() {
  var container = document.getElementById('pooja-grid');
  if (!container) return;

  container.innerHTML = ALL_POOJAS.map(function(p) {
    return '<button onclick="selectPooja(\'' + p.id + '\')" id="pooja-' + p.id + '" ' +
      'class="text-left card-hover rounded-xl p-5 border-2 border-gray-200 bg-white hover:border-orange-300 transition-all duration-300">' +
      '<div class="text-3xl mb-3">' + p.icon + '</div>' +
      '<h3 class="font-bold text-gray-800 mb-1" style="font-family:Georgia,serif">' + t(p,'name') + '</h3>' +
      '<p class="text-sm text-gray-500 mb-3 line-clamp-2">' + t(p,'desc') + '</p>' +
      '<div class="flex items-center justify-between">' +
      '<span class="text-lg font-bold text-orange-600">₹' + p.price.toLocaleString() + '</span>' +
      '<span class="text-xs text-gray-400">' + p.duration + '</span></div></button>';
  }).join('');

  // Populate nakshatram dropdown
  var nak = document.getElementById('nakshatram');
  if (nak) {
    nak.innerHTML = '<option value="">Select Nakshatram</option>' +
      NAKSHATRAMS.map(function(n) { return '<option value="' + n + '">' + n + '</option>'; }).join('');
  }

  // Set min date to tomorrow
  var dateInput = document.getElementById('booking-date');
  if (dateInput) {
    var tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    dateInput.min = tomorrow.toISOString().split('T')[0];
  }
}

function selectPooja(id) {
  selectedPooja = ALL_POOJAS.find(function(p) { return p.id === id; });
  if (!selectedPooja) return;

  // Update visual selection
  ALL_POOJAS.forEach(function(p) {
    var el = document.getElementById('pooja-' + p.id);
    if (el) {
      el.className = el.className.replace(' ring-selected', '');
      if (p.id === id) el.className += ' ring-selected';
    }
  });

  // Show & update booking form
  var form = document.getElementById('booking-section');
  if (form) {
    form.classList.remove('hidden');
    form.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  var title = document.getElementById('booking-title');
  var price = document.getElementById('booking-price');
  var icon = document.getElementById('booking-icon');
  var btn = document.getElementById('booking-btn');
  if (title) title.textContent = (typeof currentLang !== 'undefined' && currentLang === 'kn' ? 'ಕಾಯ್ದಿರಿಸಿ ' : 'Book ') + t(selectedPooja,'name');
  if (price) price.textContent = '₹' + selectedPooja.price.toLocaleString();
  if (icon) icon.textContent = selectedPooja.icon;
  if (btn) btn.textContent = (typeof currentLang !== 'undefined' && currentLang === 'kn' ? 'ಈಗ ಕಾಯ್ದಿರಿಸಿ — ₹' : 'Book Now — ₹') + selectedPooja.price.toLocaleString();

  // Auto-fill logged-in user details
  var user = typeof getCurrentUser === 'function' ? getCurrentUser() : null;
  if (user) {
    var nameInput = document.getElementById('b-name');
    var emailInput = document.getElementById('b-email');
    if (nameInput && !nameInput.value) nameInput.value = user.name;
    if (emailInput) { emailInput.value = user.email; emailInput.readOnly = true; }
  }
}

function submitBooking(e) {
  e.preventDefault();
  if (!selectedPooja) { showToast(typeof currentLang !== 'undefined' && currentLang === 'kn' ? 'ದಯವಿಟ್ಟು ಮೊದಲು ಪೂಜೆ ಆಯ್ಕೆ ಮಾಡಿ' : 'Please select a pooja first', 'error'); return; }

  // Require login
  if (typeof isLoggedIn === 'function' && !isLoggedIn()) {
    showToast(typeof currentLang !== 'undefined' && currentLang === 'kn' ? 'ದಯವಿಟ್ಟು ಮೊದಲು ಲಾಗಿನ್ ಮಾಡಿ' : 'Please login first to book a pooja', 'error');
    setTimeout(function() { window.location.href = 'login.html'; }, 1500);
    return;
  }

  var user = typeof getCurrentUser === 'function' ? getCurrentUser() : null;
  var form = e.target;
  var record = {
    name: form.name.value,
    email: user ? user.email : form.email.value,
    phone: form.phone.value,
    date: form.date.value,
    nakshatram: form.nakshatram.value,
    gothram: form.gothram.value,
    poojaType: selectedPooja.name,
    amount: selectedPooja.price,
    userId: user ? user.id : null,
    status: 'pending'
  };

  addToStore('bookings', record);
  showToast(typeof currentLang !== 'undefined' && currentLang === 'kn' ? 'ಪೂಜೆ ಯಶಸ್ವಿಯಾಗಿ ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ! ದೃಢೀಕರಣ ವಿವರಗಳೊಂದಿಗೆ ನಿಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸುತ್ತೇವೆ.' : 'Pooja booked successfully! We will contact you with confirmation details.', 'success');
  form.reset();
  selectedPooja = null;
  document.getElementById('booking-section').classList.add('hidden');
  ALL_POOJAS.forEach(function(p) {
    var el = document.getElementById('pooja-' + p.id);
    if (el) el.className = el.className.replace(' ring-selected', '');
  });
}

// ─── Donations Page ───────────────────────────────────

var selectedPurpose = null;
var donationAmount = '';

function renderDonationsPage() {
  var container = document.getElementById('purpose-grid');
  if (!container) return;

  container.innerHTML = DONATION_PURPOSES.map(function(p) {
    return '<button onclick="selectPurpose(\'' + p.id + '\')" id="purpose-' + p.id + '" ' +
      'class="text-left card-hover rounded-xl p-6 border-2 border-gray-200 bg-white hover:border-orange-300 transition-all duration-300">' +
      '<div class="text-3xl mb-3">' + p.icon + '</div>' +
      '<h3 class="font-bold text-gray-800 mb-2" style="font-family:Georgia,serif">' + t(p,'title') + '</h3>' +
      '<p class="text-sm text-gray-600">' + t(p,'desc') + '</p></button>';
  }).join('');
}

function selectPurpose(id) {
  selectedPurpose = DONATION_PURPOSES.find(function(p) { return p.id === id; });
  if (!selectedPurpose) return;

  DONATION_PURPOSES.forEach(function(p) {
    var el = document.getElementById('purpose-' + p.id);
    if (el) {
      el.className = el.className.replace(' ring-selected', '');
      if (p.id === id) el.className += ' ring-selected';
    }
  });

  var form = document.getElementById('donation-section');
  if (form) {
    form.classList.remove('hidden');
    form.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  var title = document.getElementById('donation-title');
  var icon = document.getElementById('donation-icon');
  if (title) title.textContent = t(selectedPurpose,'title');
  if (icon) icon.textContent = selectedPurpose.icon;
}

function selectAmount(amt) {
  donationAmount = amt;
  var input = document.getElementById('custom-amount');
  if (input) input.value = amt;
  updateDonateBtn();

  document.querySelectorAll('.amt-btn').forEach(function(btn) {
    btn.className = btn.className.replace(/bg-orange-500 text-white shadow-md/g, 'bg-orange-50 text-orange-700 border border-orange-200');
    if (btn.dataset.amt === String(amt)) {
      btn.className = btn.className.replace(/bg-orange-50 text-orange-700 border border-orange-200/g, 'bg-orange-500 text-white shadow-md');
    }
  });
}

function updateDonateBtn() {
  var input = document.getElementById('custom-amount');
  var btn = document.getElementById('donate-btn');
  donationAmount = input ? input.value : '';
  if (btn) {
    var isKn = typeof currentLang !== 'undefined' && currentLang === 'kn';
    btn.textContent = donationAmount ? (isKn ? 'ದಾನ ₹' : 'Donate ₹') + parseInt(donationAmount).toLocaleString() : (isKn ? 'ಮೊತ್ತ ಆಯ್ಕೆ ಮಾಡಿ' : 'Select an amount');
    btn.disabled = !donationAmount;
  }
}

function submitDonation(e) {
  e.preventDefault();
  if (!selectedPurpose) { showToast(typeof currentLang !== 'undefined' && currentLang === 'kn' ? 'ದಯವಿಟ್ಟು ಮೊದಲು ಒಂದು ಕಾರಣ ಆಯ್ಕೆ ಮಾಡಿ' : 'Please select a cause first', 'error'); return; }
  if (!donationAmount) { showToast(typeof currentLang !== 'undefined' && currentLang === 'kn' ? 'ದಯವಿಟ್ಟು ಮೊತ್ತ ನಮೂದಿಸಿ' : 'Please enter an amount', 'error'); return; }

  var user = typeof getCurrentUser === 'function' ? getCurrentUser() : null;
  var form = e.target;
  var record = {
    name: form.name.value,
    email: user ? user.email : form.email.value,
    phone: form.phone.value,
    message: form.message.value,
    purpose: selectedPurpose.title,
    amount: parseFloat(donationAmount),
    userId: user ? user.id : null,
    status: 'pending'
  };

  addToStore('donations', record);
  showToast(typeof currentLang !== 'undefined' && currentLang === 'kn' ? 'ನಿಮ್ಮ ಉದಾರ ದಾನಕ್ಕೆ ಧನ್ಯವಾದಗಳು! ರಸೀದಿಯನ್ನು ಇಮೇಲ್ ಮಾಡಲಾಗುವುದು.' : 'Thank you for your generous donation! A receipt will be emailed to you.', 'success');
  form.reset();
  donationAmount = '';
  selectedPurpose = null;
  document.getElementById('donation-section').classList.add('hidden');
  DONATION_PURPOSES.forEach(function(p) {
    var el = document.getElementById('purpose-' + p.id);
    if (el) el.className = el.className.replace(' ring-selected', '');
  });
}

// ─── Contact Page ─────────────────────────────────────

function submitContact(e) {
  e.preventDefault();
  var form = e.target;
  var record = {
    name: form.name.value,
    email: form.email.value,
    phone: form.phone.value,
    subject: form.subject.value,
    message: form.message.value,
    status: 'unread'
  };

  addToStore('contacts', record);
  showToast(typeof currentLang !== 'undefined' && currentLang === 'kn' ? 'ನಿಮ್ಮ ಸಂದೇಶಕ್ಕೆ ಧನ್ಯವಾದಗಳು! ಶೀಘ್ರದಲ್ಲಿ ಉತ್ತರಿಸುತ್ತೇವೆ.' : 'Thank you for your message! We will get back to you shortly.', 'success');
  form.reset();
}
