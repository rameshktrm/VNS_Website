/* ========================================================
   VNS Trust — Language Switcher (English ↔ Kannada)
   ======================================================== */

var currentLang = localStorage.getItem('vns_lang') || 'en';

// Kannada translations keyed by i18n key
var KN = {
  // --- Navbar ---
  'nav.home': 'ಮುಖಪುಟ',
  'nav.about': 'ನಮ್ಮ ಬಗ್ಗೆ',
  'nav.poojas': 'ಪೂಜೆ ಮತ್ತು ಸೇವೆಗಳು',
  'nav.events': 'ಕಾರ್ಯಕ್ರಮಗಳು',
  'nav.donations': 'ದಾನ',
  'nav.gallery': 'ಗ್ಯಾಲರಿ',
  'nav.contact': 'ಸಂಪರ್ಕ',
  'nav.bookPooja': 'ಪೂಜೆ ಕಾಯ್ದಿರಿಸಿ',
  'site.name': 'ವಿ.ಎನ್.ಎಸ್ ಟ್ರಸ್ಟ್',
  'site.subtitle': 'ಶ್ರೀ ವಿನಾಯಕ ದೇವಾಲಯ',

  // --- Footer ---
  'footer.quickLinks': 'ತ್ವರಿತ ಲಿಂಕ್‌ಗಳು',
  'footer.aboutTemple': 'ದೇವಾಲಯದ ಬಗ್ಗೆ',
  'footer.ourSevas': 'ನಮ್ಮ ಸೇವೆಗಳು',
  'footer.visitUs': 'ನಮ್ಮನ್ನು ಭೇಟಿ ಮಾಡಿ',
  'footer.dedicated': 'ಶ್ರೀ ವಿನಾಯಕನಿಗೆ ಸಮರ್ಪಿತ, ವಿಘ್ನ ನಿವಾರಕ. ಎಲ್ಲಾ ಭಕ್ತರನ್ನು ಸ್ವಾಗತಿಸುತ್ತೇವೆ.',
  'footer.rights': '© 2026 ವಿ.ಎನ್.ಎಸ್ ಟ್ರಸ್ಟ್. ಎಲ್ಲಾ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.',
  'footer.madeWith': 'ಶ್ರೀ ವಿನಾಯಕನ ಭಕ್ತಿಯಿಂದ 🙏',
  'footer.timings': 'ಪ್ರತಿದಿನ: ಬೆ 6:30 – 9:00 & ಸಂ 6:30 – 9:00',
  'footer.address': 'ಅಭಯ ಗಣಪತಿ ದೇವಾಲಯ,\nವಿನಾಯಕ ನಗರ, ಮೇದಹಳ್ಳಿ,\nಕೆ.ಆರ್. ಪುರಂ, ಬೆಂಗಳೂರು – 560049',

  // --- Home Page ---
  'home.hero.sloka': '|| ಶ್ರೀ ವಿನಾಯಕ ದೇವರ ಕೃಪೆ ||',
  'home.hero.desc': 'ಶ್ರೀ ವಿನಾಯಕನ ದಿವ್ಯ ಆಶೀರ್ವಾದ ಪಡೆಯಿರಿ — ವಿಘ್ನ ನಿವಾರಕ, ಆರಂಭದ ದೇವರು, ಕಲೆ ಮತ್ತು ವಿಜ್ಞಾನದ ಒಡೆಯ.',
  'home.hero.bookPooja': 'ಪೂಜೆ ಕಾಯ್ದಿರಿಸಿ',
  'home.hero.makeDonation': 'ದಾನ ಮಾಡಿ',
  'home.poojaTimings': 'ದೈನಂದಿನ ಪೂಜಾ ಸಮಯ',
  'home.poojaTimingsDesc': 'ದೈನಂದಿನ ಪೂಜಾ ಸೇವೆಗಳಲ್ಲಿ ಸೇರಿ. ದೇವಾಲಯ ಬೆಳಿಗ್ಗೆ 6:30 ರಿಂದ 9:00 ರವರೆಗೆ ಮತ್ತು ಸಂಜೆ 6:30 ರಿಂದ 9:00 ರವರೆಗೆ ತೆರೆದಿರುತ್ತದೆ.',
  'home.specialSevas': 'ವಿಶೇಷ ಸೇವೆಗಳು & ಪೂಜೆಗಳು',
  'home.specialSevasDesc': 'ನಿಮಗಾಗಿ ಮತ್ತು ನಿಮ್ಮ ಕುಟುಂಬಕ್ಕಾಗಿ ವಿಶೇಷ ಪೂಜೆಗಳನ್ನು ಕಾಯ್ದಿರಿಸಿ. ಪ್ರತಿ ಸೇವೆಯನ್ನು ಸಾಂಪ್ರದಾಯಿಕ ವೈದಿಕ ಆಚರಣೆಗಳಿಂದ ನೆರವೇರಿಸಲಾಗುತ್ತದೆ.',
  'home.viewAllSevas': 'ಎಲ್ಲಾ ಸೇವೆಗಳನ್ನು ನೋಡಿ',
  'home.upcomingEvents': 'ಮುಂಬರುವ ಕಾರ್ಯಕ್ರಮಗಳು',
  'home.viewAllEvents': 'ಎಲ್ಲಾ ಕಾರ್ಯಕ್ರಮಗಳನ್ನು ನೋಡಿ',
  'home.supportTemple': 'ನಮ್ಮ ದೇವಾಲಯಕ್ಕೆ ಸಹಾಯ ಮಾಡಿ',
  'home.supportDesc': 'ನಿಮ್ಮ ಉದಾರ ದಾನವು ದೇವಾಲಯ ನಿರ್ವಹಣೆ, ದೈನಂದಿನ ಪೂಜೆ, ಅನ್ನದಾನ ಮತ್ತು ಸಮುದಾಯ ಸೇವೆಗೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ. ಎಲ್ಲಾ ದಾನಗಳು ಸೆಕ್ಷನ್ 80G ಅಡಿಯಲ್ಲಿ ತೆರಿಗೆ ವಿನಾಯಿತಿಗೆ ಅರ್ಹವಾಗಿವೆ.',
  'home.donateNow': 'ಈಗ ದಾನ ಮಾಡಿ',
  'home.learnMore': 'ಹೆಚ್ಚು ತಿಳಿಯಿರಿ',
  'home.templeTimings': 'ದೇವಾಲಯ ಸಮಯ',
  'home.templeTimingsVal': 'ಬೆಳಿಗ್ಗೆ: 6:30 – 9:00<br/>ಸಂಜೆ: 6:30 – 9:00',
  'home.location': 'ಸ್ಥಳ',
  'home.locationVal': 'ಅಭಯ ಗಣಪತಿ ದೇವಾಲಯ,\nವಿನಾಯಕ ನಗರ, ಮೇದಹಳ್ಳಿ,\nಕೆ.ಆರ್. ಪುರಂ, ಬೆಂಗಳೂರು – 560049',
  'home.contactUs': 'ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ',
  'home.bookNow': 'ಈಗ ಕಾಯ್ದಿರಿಸಿ →',

  // --- About Page ---
  'about.title': 'ವಿ.ಎನ್.ಎಸ್ ಟ್ರಸ್ಟ್ ಬಗ್ಗೆ',
  'about.subtitle': '1985 ರಿಂದ ಭಕ್ತಿ, ಸೇವೆ ಮತ್ತು ಸಮುದಾಯದ ಪರಂಪರೆ',
  'about.lordTitle': 'ಶ್ರೀ ವಿನಾಯಕ — ವಿಘ್ನ ನಿವಾರಕ',
  'about.lordP1': 'ಶ್ರೀ ವಿನಾಯಕ, ಗಣೇಶ, ಗಣಪತಿ ಮತ್ತು ಪಿಳ್ಳಯಾರ್ ಎಂದೂ ಕರೆಯಲ್ಪಡುತ್ತಾರೆ, ಹಿಂದೂ ಧರ್ಮದಲ್ಲಿ ಅತ್ಯಂತ ಪೂಜಿಸಲ್ಪಡುವ ದೇವರುಗಳಲ್ಲಿ ಒಬ್ಬರು. ಅವರು ಆರಂಭದ ದೇವರು, ವಿಘ್ನ ನಿವಾರಕ, ಮತ್ತು ಕಲೆ, ವಿಜ್ಞಾನ ಮತ್ತು ಬುದ್ಧಿಯ ಒಡೆಯ ಎಂದು ಪೂಜಿಸಲಾಗುತ್ತದೆ.',
  'about.lordP2': 'ಜ್ಞಾನವನ್ನು ಸಂಕೇತಿಸುವ ಆನೆ ಮುಖ ಮತ್ತು ಗಮನವಾಗಿ ಕೇಳುವುದನ್ನು ಪ್ರತಿನಿಧಿಸುವ ದೊಡ್ಡ ಕಿವಿಗಳೊಂದಿಗೆ, ಶ್ರೀ ವಿನಾಯಕ ನಮ್ರತೆ, ಪರಿಶ್ರಮ ಮತ್ತು ಭಕ್ತಿಯ ಮೌಲ್ಯಗಳನ್ನು ಕಲಿಸುತ್ತಾರೆ.',
  'about.lordP3': 'ಭಕ್ತರು ಹೊಸ ಉದ್ಯಮ — ವ್ಯಾಪಾರ, ಮನೆ ನಿರ್ಮಾಣ, ಶಿಕ್ಷಣ ಅಥವಾ ಯಾವುದೇ ಮಹತ್ವದ ಕಾರ್ಯವನ್ನು ಆರಂಭಿಸುವ ಮೊದಲು ಶ್ರೀ ವಿನಾಯಕನನ್ನು ಪ್ರಾರ್ಥಿಸುತ್ತಾರೆ.',
  'about.sloka': '"ವಕ್ರ ತುಂಡ ಮಹಾಕಾಯ\nಸೂರ್ಯ ಕೋಟಿ ಸಮಪ್ರಭ\nನಿರ್ವಿಘ್ನಂ ಕುರು ಮೇ ದೇವ\nಸರ್ವ ಕಾರ್ಯೇಷು ಸರ್ವದಾ"',
  'about.slokaDesc': '— ವಿನಾಯಕ ಶ್ಲೋಕ (ವಿಘ್ನ ನಿವಾರಣೆಗಾಗಿ ಪ್ರಾರ್ಥನೆ)',
  'about.mission': 'ನಮ್ಮ ಧ್ಯೇಯ',
  'about.spiritual': 'ಆಧ್ಯಾತ್ಮಿಕ ಸೇವೆ',
  'about.spiritualDesc': 'ದೈನಂದಿನ ಪೂಜೆ, ಹಬ್ಬ ಮತ್ತು ಆಚರಣೆಗಳನ್ನು ಅಧಿಕೃತತೆ ಮತ್ತು ಭಕ್ತಿಯಿಂದ ನಡೆಸುವುದು.',
  'about.community': 'ಸಮುದಾಯ ಕಲ್ಯಾಣ',
  'about.communityDesc': 'ಅನ್ನದಾನ, ಶೈಕ್ಷಣಿಕ ಬೆಂಬಲ, ಸಾಂಸ್ಕೃತಿಕ ಕಾರ್ಯಕ್ರಮಗಳ ಮೂಲಕ ಸಮುದಾಯ ಸೇವೆ.',
  'about.cultural': 'ಸಾಂಸ್ಕೃತಿಕ ಸಂರಕ್ಷಣೆ',
  'about.culturalDesc': 'ಹಿಂದೂ ಸಂಸ್ಕೃತಿ, ಕಲೆ, ಸಂಗೀತ ಮತ್ತು ವೈದಿಕ ಜ್ಞಾನವನ್ನು ಉತ್ತೇಜಿಸುವುದು.',
  'about.journey': 'ನಮ್ಮ ಪಯಣ',
  'about.trustMembers': 'ಟ್ರಸ್ಟ್ ಸದಸ್ಯರು',
  'about.trustDesc': 'ನಮ್ಮ ಸಮರ್ಪಿತ ಟ್ರಸ್ಟಿಗಳು ದೇವಾಲಯ ಕಾರ್ಯಾಚರಣೆ ನಿರ್ವಹಣೆಗಾಗಿ ತಮ್ಮ ಸಮಯ ಮತ್ತು ಪರಿಣತಿಯನ್ನು ಸ್ವಯಂಸೇವೆ ನೀಡುತ್ತಾರೆ.',
  'about.chairman': 'ಅಧ್ಯಕ್ಷರು',
  'about.secretary': 'ಕಾರ್ಯದರ್ಶಿ',
  'about.treasurer': 'ಖಜಾಂಚಿ',
  'about.jointSecretary': 'ಜಂಟಿ ಕಾರ್ಯದರ್ಶಿ',

  // --- Services Page ---
  'services.title': 'ಪೂಜೆಗಳು & ಸೇವೆಗಳು',
  'services.subtitle': 'ನಿಮಗೆ ಮತ್ತು ನಿಮ್ಮ ಕುಟುಂಬಕ್ಕೆ ವಿಶೇಷ ಪೂಜೆ ಮತ್ತು ಸೇವೆಗಳನ್ನು ಕಾಯ್ದಿರಿಸಿ.',
  'services.selectPooja': 'ಪೂಜೆ ಆಯ್ಕೆ ಮಾಡಿ',
  'services.selectDesc': 'ಕೆಳಗಿನ ಯಾವುದೇ ಸೇವೆಯ ಮೇಲೆ ಕ್ಲಿಕ್ ಮಾಡಿ ಕಾಯ್ದಿರಿಸಲು',
  'services.fullName': 'ಪೂರ್ಣ ಹೆಸರು',
  'services.email': 'ಇಮೇಲ್',
  'services.phone': 'ಫೋನ್',
  'services.date': 'ಆದ್ಯತೆ ದಿನಾಂಕ',
  'services.nakshatram': 'ನಕ್ಷತ್ರ',
  'services.gothram': 'ಗೋತ್ರ',

  // --- Events Page ---
  'events.title': 'ಕಾರ್ಯಕ್ರಮಗಳು & ಹಬ್ಬಗಳು',
  'events.subtitle': 'ನಮ್ಮ ಆಧ್ಯಾತ್ಮಿಕ ಆಚರಣೆಗಳು, ಹಬ್ಬಗಳು ಮತ್ತು ಸಮುದಾಯ ಕಾರ್ಯಕ್ರಮಗಳಲ್ಲಿ ಸೇರಿ.',
  'events.upcoming': 'ಮುಂಬರುವ ಕಾರ್ಯಕ್ರಮಗಳು',
  'events.monthly': 'ಮಾಸಿಕ ಮರುಕಳಿಸುವ ಕಾರ್ಯಕ್ರಮಗಳು',

  // --- Donations Page ---
  'donations.title': 'ದಾನ ಮಾಡಿ',
  'donations.subtitle': 'ನಿಮ್ಮ ಉದಾರ ಕೊಡುಗೆ ದೇವಾಲಯ ನಿರ್ವಹಣೆ ಮತ್ತು ಸಮುದಾಯ ಸೇವೆಗೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ.',
  'donations.selectCause': 'ಒಂದು ಕಾರಣ ಆಯ್ಕೆ ಮಾಡಿ',
  'donations.amount': 'ಮೊತ್ತ ಆಯ್ಕೆ ಮಾಡಿ',
  'donations.customAmount': 'ಬೇರೆ ಮೊತ್ತ',
  'donations.yourDetails': 'ನಿಮ್ಮ ವಿವರಗಳು',
  'donations.taxBadge': '80G ತೆರಿಗೆ ವಿನಾಯಿತಿ ಅನ್ವಯ',
  'donations.message': 'ಸಂದೇಶ (ಐಚ್ಛಿಕ)',

  // --- Gallery Page ---
  'gallery.title': 'ಗ್ಯಾಲರಿ',
  'gallery.subtitle': 'ದಿವ್ಯ ಆಚರಣೆಗಳು, ದೇವಾಲಯ ವಾಸ್ತುಶಿಲ್ಪ ಮತ್ತು ಸಮುದಾಯ ಸೇವೆಯ ನೋಟಗಳು.',
  'gallery.architecture': 'ದೇವಾಲಯ ವಾಸ್ತುಶಿಲ್ಪ',
  'gallery.chaturthi': 'ವಿನಾಯಕ ಚತುರ್ಥಿ 2025',
  'gallery.dailyPoojas': 'ದೈನಂದಿನ ಪೂಜೆ & ಸೇವೆಗಳು',
  'gallery.shareTitle': 'ನಿಮ್ಮ ನೆನಪುಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಿ',
  'gallery.shareDesc': 'ದೇವಾಲಯ ಭೇಟಿ ಅಥವಾ ಹಬ್ಬಗಳ ಫೋಟೋಗಳಿವೆಯೇ? ನಮ್ಮ ಗ್ಯಾಲರಿಯಲ್ಲಿ ಪ್ರದರ್ಶಿಸಲು ನಾವು ಇಷ್ಟಪಡುತ್ತೇವೆ.',
  'gallery.submitPhotos': 'ಫೋಟೋ ಸಲ್ಲಿಸಿ',
  'gallery.photoSoon': 'ಫೋಟೋ ಶೀಘ್ರದಲ್ಲಿ ಬರಲಿದೆ',

  // --- Contact Page ---
  'contact.title': 'ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ',
  'contact.subtitle': 'ದೇವಾಲಯ ಸೇವೆಗಳು, ಕಾರ್ಯಕ್ರಮಗಳು ಅಥವಾ ಸ್ವಯಂಸೇವಕ ಬಗ್ಗೆ ಪ್ರಶ್ನೆಗಳಿಗಾಗಿ ಸಂಪರ್ಕಿಸಿ.',
  'contact.getInTouch': 'ಸಂಪರ್ಕದಲ್ಲಿರಿ',
  'contact.getInTouchDesc': 'ಪೂಜೆ ಬಗ್ಗೆ ಪ್ರಶ್ನೆ, ವಿಶೇಷ ಕಾರ್ಯಕ್ರಮ ಯೋಜನೆ ಅಥವಾ ದೇವಾಲಯಕ್ಕೆ ದಾರಿ — ನಮ್ಮ ತಂಡ ಸಹಾಯ ಮಾಡಲು ಸಿದ್ಧವಿದೆ.',
  'contact.templeAddress': 'ದೇವಾಲಯ ವಿಳಾಸ',
  'contact.addressVal': 'ಅಭಯ ಗಣಪತಿ ದೇವಾಲಯ,\nವಿನಾಯಕ ನಗರ, ಮೇದಹಳ್ಳಿ,\nಕೆ.ಆರ್. ಪುರಂ, ಬೆಂಗಳೂರು – 560049',
  'contact.phone': 'ಫೋನ್',
  'contact.email': 'ಇಮೇಲ್',
  'contact.templeTimings': 'ದೇವಾಲಯ ಸಮಯ',
  'contact.morning': 'ಬೆಳಿಗ್ಗೆ',
  'contact.evening': 'ಸಂಜೆ',
  'contact.festivalDays': 'ಹಬ್ಬಗಳ ದಿನ',
  'contact.sendMessage': 'ಸಂದೇಶ ಕಳುಹಿಸಿ',
  'contact.formDesc': 'ಕೆಳಗಿನ ಫಾರ್ಮ್ ಭರ್ತಿ ಮಾಡಿ, 24 ಗಂಟೆಯೊಳಗೆ ಉತ್ತರಿಸುತ್ತೇವೆ.',
  'contact.fullName': 'ಪೂರ್ಣ ಹೆಸರು',
  'contact.subject': 'ವಿಷಯ',
  'contact.message': 'ಸಂದೇಶ',
  'contact.sendBtn': 'ಸಂದೇಶ ಕಳುಹಿಸಿ',
  'contact.findUs': 'ನಮ್ಮನ್ನು ಹುಡುಕಿ',
  'contact.mapPlaceholder': 'ನಕ್ಷೆ ಇಲ್ಲಿ ಎಂಬೆಡ್ ಆಗುತ್ತದೆ',
  'contact.mapSoon': 'ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್ ಶೀಘ್ರದಲ್ಲಿ',
  'contact.selectTopic': 'ವಿಷಯ ಆಯ್ಕೆ ಮಾಡಿ',
  'contact.generalInquiry': 'ಸಾಮಾನ್ಯ ವಿಚಾರಣೆ',
  'contact.poojaBooking': 'ಪೂಜೆ ಕಾಯ್ದಿರಿಸುವಿಕೆ',
  'contact.eventInfo': 'ಕಾರ್ಯಕ್ರಮ ಮಾಹಿತಿ',
  'contact.donationQuery': 'ದಾನ ವಿಚಾರಣೆ',
  'contact.volunteer': 'ಸ್ವಯಂಸೇವಕ ಅವಕಾಶಗಳು',
  'contact.feedback': 'ಪ್ರತಿಕ್ರಿಯೆ',
  'contact.other': 'ಇತರ',

  // --- Auth ---
  'auth.loginTitle': 'ಸ್ವಾಗತ',
  'auth.loginSubtitle': 'ನಿಮ್ಮ VNS ಟ್ರಸ್ಟ್ ಖಾತೆಗೆ ಲಾಗಿನ್ ಮಾಡಿ',
  'auth.registerTitle': 'VNS ಟ್ರಸ್ಟ್‌ಗೆ ಸೇರಿ',
  'auth.registerSubtitle': 'ನಿಮ್ಮ ಭಕ್ತ ಖಾತೆ ರಚಿಸಿ',
  'auth.email': 'ಇಮೇಲ್ ವಿಳಾಸ',
  'auth.password': 'ಪಾಸ್‌ವರ್ಡ್',
  'auth.confirmPassword': 'ಪಾಸ್‌ವರ್ಡ್ ದೃಢೀಕರಿಸಿ',
  'auth.fullName': 'ಪೂರ್ಣ ಹೆಸರು',
  'auth.phone': 'ಫೋನ್ ಸಂಖ್ಯೆ',
  'auth.loginBtn': 'ಲಾಗಿನ್',
  'auth.registerBtn': 'ಖಾತೆ ರಚಿಸಿ',
  'auth.noAccount': 'ಖಾತೆ ಇಲ್ಲವೇ?',
  'auth.registerLink': 'ನೋಂದಣಿ ಮಾಡಿ',
  'auth.hasAccount': 'ಈಗಾಗಲೇ ಖಾತೆ ಇದೆಯೇ?',
  'auth.loginLink': 'ಲಾಗಿನ್ ಮಾಡಿ',
};

// English originals (stored from DOM on first load)
var EN = {};

function initLanguage() {
  // Store English originals from DOM
  document.querySelectorAll('[data-i18n]').forEach(function(el) {
    var key = el.getAttribute('data-i18n');
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT') {
      EN[key] = el.getAttribute('placeholder') || '';
    } else {
      EN[key] = el.innerHTML;
    }
  });

  // Apply saved language
  if (currentLang === 'kn') {
    applyLanguage('kn');
  }
  updateToggleBtn();
}

function applyLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('vns_lang', lang);
  var dict = lang === 'kn' ? KN : EN;

  document.querySelectorAll('[data-i18n]').forEach(function(el) {
    var key = el.getAttribute('data-i18n');
    var text = dict[key];
    if (text === undefined) return;
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
      el.setAttribute('placeholder', text);
    } else if (el.tagName === 'SELECT') {
      // Only translate first option
      if (el.options[0]) el.options[0].text = text;
    } else {
      el.innerHTML = text;
    }
  });

  // Set font class on body
  if (lang === 'kn') {
    document.body.classList.add('font-kannada');
  } else {
    document.body.classList.remove('font-kannada');
  }

  // Re-render dynamic content if render functions exist
  if (typeof renderHomePage === 'function' && document.getElementById('pooja-timings')) renderHomePage();
  if (typeof renderEventsPage === 'function' && document.getElementById('events-list')) renderEventsPage();
  if (typeof renderServicesPage === 'function' && document.getElementById('pooja-grid')) renderServicesPage();
  if (typeof renderDonationsPage === 'function' && document.getElementById('purpose-grid')) renderDonationsPage();

  // Update auth navigation on language switch
  if (typeof updateAuthNav === 'function') updateAuthNav();

  updateToggleBtn();
}

function toggleLanguage() {
  applyLanguage(currentLang === 'en' ? 'kn' : 'en');
}

function updateToggleBtn() {
  var btn = document.getElementById('lang-toggle');
  if (btn) {
    btn.textContent = currentLang === 'en' ? 'ಕನ್ನಡ' : 'English';
  }
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', function() {
  initLanguage();
});
