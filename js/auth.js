/* ========================================================
   VNS Association — Authentication & Role-Based Access
   Roles: devotee, poojari, admin
   Data stored in localStorage
   ======================================================== */

(function () {
  var USERS_KEY = 'vns_users';
  var SESSION_KEY = 'vns_session';

  // ─── Seed default admin & poojari accounts on first load ──
  function seedDefaults() {
    var users = getUsers();
    var hasAdmin = users.some(function (u) { return u.role === 'admin'; });
    var hasPoojari = users.some(function (u) { return u.role === 'poojari'; });

    if (!hasAdmin) {
      users.push({
        id: 1,
        name: 'Temple Admin',
        email: 'admin@vnstrust.org',
        phone: '9945284214',
        password: 'admin123',
        role: 'admin',
        createdAt: new Date().toISOString()
      });
    }
    if (!hasPoojari) {
      users.push({
        id: 2,
        name: 'Sri Poojari',
        email: 'poojari@vnstrust.org',
        phone: '9945284215',
        password: 'poojari123',
        role: 'poojari',
        createdAt: new Date().toISOString()
      });
    }
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  function getUsers() {
    try { return JSON.parse(localStorage.getItem(USERS_KEY)) || []; }
    catch (e) { return []; }
  }

  function saveUsers(users) {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }

  // ─── Registration (devotees only) ──────────────────────
  window.registerUser = function (name, email, phone, password) {
    if (!name || !email || !phone || !password) return { ok: false, msg: 'All fields are required' };
    if (password.length < 6) return { ok: false, msg: 'Password must be at least 6 characters' };

    var users = getUsers();
    var exists = users.some(function (u) { return u.email.toLowerCase() === email.toLowerCase(); });
    if (exists) return { ok: false, msg: 'An account with this email already exists' };

    var user = {
      id: Date.now(),
      name: name,
      email: email,
      phone: phone,
      password: password,
      role: 'devotee',
      createdAt: new Date().toISOString()
    };
    users.push(user);
    saveUsers(users);

    // Auto login after registration
    var session = { id: user.id, name: user.name, email: user.email, role: user.role };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    return { ok: true, user: session };
  };

  // ─── Login ─────────────────────────────────────────────
  window.loginUser = function (email, password) {
    if (!email || !password) return { ok: false, msg: 'Email and password are required' };

    var users = getUsers();
    var user = null;
    for (var i = 0; i < users.length; i++) {
      if (users[i].email.toLowerCase() === email.toLowerCase() && users[i].password === password) {
        user = users[i];
        break;
      }
    }
    if (!user) return { ok: false, msg: 'Invalid email or password' };

    var session = { id: user.id, name: user.name, email: user.email, role: user.role };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    return { ok: true, user: session };
  };

  // ─── Logout ────────────────────────────────────────────
  window.logoutUser = function () {
    localStorage.removeItem(SESSION_KEY);
    window.location.href = 'index.html';
  };

  // ─── Session ───────────────────────────────────────────
  window.getCurrentUser = function () {
    try { return JSON.parse(localStorage.getItem(SESSION_KEY)); }
    catch (e) { return null; }
  };

  window.isLoggedIn = function () {
    return !!getCurrentUser();
  };

  window.hasRole = function (role) {
    var u = getCurrentUser();
    return u && u.role === role;
  };

  // ─── Update nav bar based on auth state ────────────────
  window.updateAuthNav = function () {
    var desktopSlot = document.getElementById('auth-nav-desktop');
    var mobileSlot = document.getElementById('auth-nav-mobile');
    if (!desktopSlot) return;

    var user = getCurrentUser();
    var isKn = typeof currentLang !== 'undefined' && currentLang === 'kn';

    if (user) {
      var label = user.name.split(' ')[0];
      var dashLabel = isKn ? 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್' : 'Dashboard';
      var logoutLabel = isKn ? 'ಲಾಗ್ ಔಟ್' : 'Logout';
      var roleBadge = user.role === 'admin' ? '🛡️' : user.role === 'poojari' ? '🙏' : '👤';

      var desktopHtml =
        '<a href="dashboard.html" class="px-3 py-2 text-sm font-medium text-gray-700 hover:text-saffron-600 hover:bg-saffron-50 rounded-lg transition-all">' + roleBadge + ' ' + label + '</a>' +
        '<a href="dashboard.html" class="px-3 py-2 text-sm font-medium text-gray-700 hover:text-saffron-600 hover:bg-saffron-50 rounded-lg transition-all">' + dashLabel + '</a>' +
        '<button onclick="logoutUser()" class="px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-all">' + logoutLabel + '</button>';
      desktopSlot.innerHTML = desktopHtml;

      if (mobileSlot) {
        mobileSlot.innerHTML =
          '<a href="dashboard.html" class="px-4 py-3 text-sm font-medium text-saffron-600 bg-saffron-50 rounded-lg">' + roleBadge + ' ' + label + ' — ' + dashLabel + '</a>' +
          '<button onclick="logoutUser()" class="px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg text-left">' + logoutLabel + '</button>';
      }
    } else {
      var loginLabel = isKn ? 'ಲಾಗಿನ್' : 'Login';
      var registerLabel = isKn ? 'ನೋಂದಣಿ' : 'Register';

      desktopSlot.innerHTML =
        '<a href="login.html" class="px-3 py-2 text-sm font-medium text-gray-700 hover:text-saffron-600 hover:bg-saffron-50 rounded-lg transition-all">' + loginLabel + '</a>' +
        '<a href="register.html" class="px-3 py-2 text-sm font-semibold text-white bg-temple-red hover:bg-red-800 rounded-lg transition-all">' + registerLabel + '</a>';

      if (mobileSlot) {
        mobileSlot.innerHTML =
          '<a href="login.html" class="px-4 py-3 text-sm font-medium text-gray-700 hover:text-saffron-600 hover:bg-saffron-50 rounded-lg">' + loginLabel + '</a>' +
          '<a href="register.html" class="px-4 py-3 text-sm font-semibold text-white bg-temple-red hover:bg-red-800 rounded-lg text-center">' + registerLabel + '</a>';
      }
    }
  };

  // ─── Admin helpers ─────────────────────────────────────
  window.getAllUsers = function () { return getUsers(); };

  window.deleteUser = function (userId) {
    var users = getUsers().filter(function (u) { return u.id !== userId; });
    saveUsers(users);
  };

  window.updateUserRole = function (userId, newRole) {
    var users = getUsers();
    for (var i = 0; i < users.length; i++) {
      if (users[i].id === userId) { users[i].role = newRole; break; }
    }
    saveUsers(users);
  };

  // Seed on load
  seedDefaults();
})();
