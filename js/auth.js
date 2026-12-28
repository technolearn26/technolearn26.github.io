// ===================== AUTH WITH FIREBASE + FAST LOADING + INSTALL GUIDE =====================
const ADMIN_EMAILS = ['admin@techno.com', 'admin2@techno.com'];
const ADMIN_EMAIL = ADMIN_EMAILS[0];

function isAdminEmail(email) {
  return !!email && ADMIN_EMAILS.some(e => e.toLowerCase() === email.trim().toLowerCase());
}

let unsubscribeUserOrdersLive = null;
let unsubscribeUserChatSummary = null;
let adminViewMode = 'admin';
let welcomeShownThisLoad = false;
let unsubscribeAdminOrdersLive = null;
let unsubscribeAdminUsersLive = null;

function stopAllRealtimeListeners() {
  if (unsubscribeUserOrdersLive) { unsubscribeUserOrdersLive(); unsubscribeUserOrdersLive = null; }
  if (unsubscribeUserChatSummary) { unsubscribeUserChatSummary(); unsubscribeUserChatSummary = null; }
  if (unsubscribeAdminOrdersLive) { unsubscribeAdminOrdersLive(); unsubscribeAdminOrdersLive = null; }
  if (unsubscribeAdminUsersLive) { unsubscribeAdminUsersLive(); unsubscribeAdminUsersLive = null; }
  if (typeof unsubscribeUserChat === 'function' && unsubscribeUserChat) { unsubscribeUserChat(); unsubscribeUserChat = null; }
  if (typeof unsubscribeAdminChatsList === 'function' && unsubscribeAdminChatsList) { unsubscribeAdminChatsList(); unsubscribeAdminChatsList = null; }
  if (typeof unsubscribeAdminChatModal === 'function' && unsubscribeAdminChatModal) { unsubscribeAdminChatModal(); unsubscribeAdminChatModal = null; }
}

function hideAllAuthScreens() {
  const splash = document.getElementById('splashScreen');
  if (splash) splash.style.display = 'none';
  document.getElementById('authScreen')?.classList.add('hidden');
  document.getElementById('installGuideScreen')?.classList.add('hidden');
  document.getElementById('registerScreen')?.classList.add('hidden');
  document.getElementById('otpScreen')?.classList.add('hidden');
}

function switchInstallTab(type) {
  const tabAndroid = document.getElementById('tabAndroid');
  const tabIos = document.getElementById('tabIos');
  const androidSteps = document.getElementById('installAndroidSteps');
  const iosSteps = document.getElementById('installIosSteps');
  if (!tabAndroid || !tabIos || !androidSteps || !iosSteps) return;

  if (type === 'ios') {
    tabIos.className = 'py-2 rounded-lg text-xs font-bold transition-all bg-amber-500 text-white shadow';
    tabAndroid.className = 'py-2 rounded-lg text-xs font-bold transition-all text-white/70 hover:text-white';
    iosSteps.classList.remove('hidden');
    androidSteps.classList.add('hidden');
  } else {
    tabAndroid.className = 'py-2 rounded-lg text-xs font-bold transition-all bg-amber-500 text-white shadow';
    tabIos.className = 'py-2 rounded-lg text-xs font-bold transition-all text-white/70 hover:text-white';
    androidSteps.classList.remove('hidden');
    iosSteps.classList.add('hidden');
  }
}

function showInstallGuide(fromButton = false) {
  if (typeof applyAppLogos === 'function') applyAppLogos();
  hideAllAuthScreens();
  const screen = document.getElementById('installGuideScreen');
  if (!screen) {
    showRegister();
    return;
  }
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
  switchInstallTab(isIOS ? 'ios' : 'android');
  const continueBtn = document.getElementById('continueToRegisterBtn');
  if (continueBtn) {
    continueBtn.textContent = fromButton ? 'الانتقال إلى إنشاء الحساب ←' : 'متابعة إلى إنشاء الحساب ←';
  }
  screen.classList.remove('hidden');
}

function togglePassword(inputId, btn) {
  const input = document.getElementById(inputId);
  if (!input) return;
  const isHidden = input.type === 'password';
  input.type = isHidden ? 'text' : 'password';
  if (btn) {
    btn.innerHTML = isHidden
      ? '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"/></svg>'
      : '<svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>';
  }
}

function forgotPassword() {
  const prefill = document.getElementById('authPhone')?.value.trim() || '';
  const modal = document.getElementById('modalOverlay');
  const body = document.getElementById('modalBody');
  document.getElementById('modalTitle').textContent = '🔑 استعادة كلمة المرور';
  modal.classList.remove('hidden');
  modal.classList.add('flex');

  body.innerHTML = `
  <div class="space-y-4">
    <p class="text-sm" style="color:var(--text-muted)">أدخل بريدك الإلكتروني المسجل وسنرسل لك رابطاً لإعادة تعيين كلمة المرور:</p>
    <input type="email" id="resetEmailInput" value="${prefill}" class="input-field w-full px-4 py-3 border rounded-xl text-right" style="background:var(--bg-page);border-color:var(--border);color:var(--text-main)" placeholder="email@example.com">
    <button onclick="sendPasswordReset()" class="w-full text-white py-3 rounded-xl font-bold text-sm shadow-lg" style="background:linear-gradient(135deg,var(--primary),var(--primary-light))">إرسال رابط الاستعادة</button>
  </div>
  `;
}

async function sendPasswordReset() {
  const email = document.getElementById('resetEmailInput')?.value.trim();
  if (!email) {
    showToast('⚠️ أدخل البريد الإلكتروني أولاً');
    return;
  }
  try {
    await fbAuth.sendPasswordResetEmail(email);
    closeModal();
    showToast('📧 تم إرسال رابط تغيير كلمة المرور إلى بريدك');
  } catch (err) {
    showToast('⚠️ تعذر الإرسال، تأكد من صحة البريد الإلكتروني');
  }
}

function startUserRealtimeListeners(uid) {
  if (unsubscribeUserOrdersLive) unsubscribeUserOrdersLive();
  if (unsubscribeUserChatSummary) unsubscribeUserChatSummary();

  let firstOrdersLoad = true;
  const prevOrderState = {};

  unsubscribeUserOrdersLive = fbDb.collection('orders')
    .where('userId', '==', uid)
    .onSnapshot((snap) => {
      orders = snap.docs.map(d => ({ ...d.data(), id: d.id }));
      orders.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));

      orders.forEach(o => {
        const key = o.status + '_' + o.progress + '_' + o.paid + '_' + (o.downloadUrl || '');
        if (!firstOrdersLoad && prevOrderState[o.id] && prevOrderState[o.id] !== key) {
          const stText = o.status === 'completed' ? 'اكتمل طلبك!' : 'تحديث جديد (' + o.progress + '%)';
          triggerSmartNotification('تحديث الطلب: ' + o.title, stText, 'orders');
        }
        prevOrderState[o.id] = key;
      });
      firstOrdersLoad = false;

      if (currentScreen === 'orders' || currentScreen === 'home') {
        const content = document.getElementById('appContent');
        if (content) {
          if (currentScreen === 'orders') renderOrders(content);
          else if (currentScreen === 'home') renderHome(content);
        }
      }
    });

  let firstChatLoad = true;
  let lastSeenTime = 0;
  unsubscribeUserChatSummary = fbDb.collection('chats').doc(uid).onSnapshot((doc) => {
    if (!doc.exists) { firstChatLoad = false; return; }
    const d = doc.data();
    if (d.unreadByUser && currentScreen !== 'chat') {
      unreadChatCount = 1;
      updateNotificationBadges();
      if (firstChatLoad) {
        showToast('💬 لديك رسالة غير مقروءة من الإدارة');
      } else if (d.lastTime && d.lastTime !== lastSeenTime) {
        triggerSmartNotification('رسالة جديدة من الإدارة', d.lastMessage || 'رد جديد', 'chat');
      }
    } else if (!d.unreadByUser) {
      unreadChatCount = 0;
      updateNotificationBadges();
    }
    lastSeenTime = d.lastTime || 0;
    firstChatLoad = false;
  });
}

function startAdminRealtimeListeners() {
  if (unsubscribeAdminOrdersLive) unsubscribeAdminOrdersLive();
  let firstLoad = true;
  const knownIds = new Set();

  unsubscribeAdminOrdersLive = fbDb.collection('orders').onSnapshot((snap) => {
    orders = snap.docs.map(d => ({ ...d.data(), id: d.id }));
    orders.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));

    orders.forEach(o => {
      if (!firstLoad && !knownIds.has(o.id)) {
        triggerSmartNotification('طلب جديد', (o.userName || 'عميل') + ': ' + o.title);
      }
      knownIds.add(o.id);
    });
    firstLoad = false;

    if (isAdmin && adminViewMode === 'admin' && typeof renderAdminOrders === 'function') {
      renderAdminOrders(document.getElementById('adminOrderFilter')?.value || 'all');
    }
  });

  if (unsubscribeAdminUsersLive) unsubscribeAdminUsersLive();
  unsubscribeAdminUsersLive = fbDb.collection('users').onSnapshot((snap) => {
    subscribers = snap.docs.map(d => ({ ...d.data(), id: d.id }));
    if (isAdmin && adminViewMode === 'admin' && typeof renderAdminSubscribers === 'function') {
      const el = document.getElementById('adminSubscribersList');
      if (el) renderAdminSubscribers();
    }
  }, (err) => {
    console.warn('Users snapshot permission/read error:', err.code || err.message);
  });
}

function ensureAdminModeToggleBtn() {
  const existing = document.getElementById('adminViewToggleBtn');
  if (!isAdmin) {
    if (existing) existing.remove();
    return;
  }
  const mainApp = document.getElementById('mainApp');
  if (!mainApp) return;
  const header = mainApp.querySelector('header') || mainApp.firstElementChild;
  if (!header) return;

  let btn = existing;
  if (!btn) {
    btn = document.createElement('button');
    btn.id = 'adminViewToggleBtn';
    btn.type = 'button';
    btn.className = 'px-3 py-1.5 rounded-full text-xs font-bold transition-all active:scale-95 shadow-sm';
    btn.style.cssText = 'background:rgba(255,255,255,0.2);color:#fff;border:1px solid rgba(255,255,255,0.3);backdrop-filter:blur(6px);cursor:pointer;';

    const badge = Array.from(header.querySelectorAll('span, div, button')).find(
      el => el.children.length === 0 && el.textContent.trim() === 'مسؤول'
    );
    if (badge && badge.parentElement) {
      badge.parentElement.insertBefore(btn, badge);
    } else {
      header.appendChild(btn);
    }
  }

  if (adminViewMode === 'user') {
    btn.textContent = '🛡️ لوحة الإدارة';
    btn.onclick = () => switchToAdminView();
  } else {
    btn.textContent = '👤 واجهة المستخدم';
    btn.onclick = () => switchToUserView();
  }
}

async function switchToUserView() {
  if (!isAdmin) return;
  adminViewMode = 'user';
  const user = fbAuth.currentUser;
  currentUser = {
    uid: user ? user.uid : 'admin',
    name: (user && user.displayName) ? user.displayName : 'المسؤول (معاينة)',
    phone: '',
    email: user ? user.email : ADMIN_EMAIL,
    avatar: (user && user.photoURL) ? user.photoURL : null,
    nameEdited: false
  };
  liveNotifications = [];
  unreadChatCount = 0;
  if (user) startUserRealtimeListeners(user.uid);
  document.getElementById('bottomNav').classList.remove('hidden');
  loadSavedTheme();
  navigateTo('home');
  ensureAdminModeToggleBtn();
  if (typeof applyAppLogos === 'function') applyAppLogos();
  const activeMsg = welcomeMessages.find(m => m.active);
  if (activeMsg) {
    setTimeout(() => showWelcomePopup(activeMsg), 350);
  }
  showToast('👤 تم التبديل إلى واجهة المستخدم');
}

async function switchToAdminView() {
  if (!isAdmin) return;
  adminViewMode = 'admin';
  document.getElementById('bottomNav').classList.add('hidden');
  loadSavedTheme();
  if (typeof wrapAdminDashboardRenderer === 'function') wrapAdminDashboardRenderer();
  renderAdminDashboard();
  ensureAdminModeToggleBtn();
  if (typeof applyAppLogos === 'function') applyAppLogos();
  // جلب البيانات في الخلفية بدون تجميد الواجهة
  loadAdminData().then(() => {
    startAdminRealtimeListeners();
    if (typeof renderAdminOrders === 'function') {
      renderAdminOrders(document.getElementById('adminOrderFilter')?.value || 'all');
    }
  });
  showToast('🛡️ تم الرجوع إلى لوحة الإدارة');
}

// تحسين جوهري: جلب الإعدادات والطلبات والمشتركين بالتوازي (Promise.allSettled)
async function loadAdminData() {
  const results = await Promise.allSettled([
    typeof loadAppSettings === 'function' ? loadAppSettings() : Promise.resolve(),
    fbDb.collection('orders').get(),
    fbDb.collection('users').get()
  ]);

  if (results[1].status === 'fulfilled') {
    orders = results[1].value.docs.map(d => ({ ...d.data(), id: d.id }));
    orders.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  } else {
    console.error('Error loading orders:', results[1].reason);
  }

  if (results[2].status === 'fulfilled') {
    subscribers = results[2].value.docs.map(d => ({ ...d.data(), id: d.id }));
  } else {
    console.error('Error loading subscribers:', results[2].reason);
    if (results[2].reason?.code === 'permission-denied') {
      showToast('⚠️ تعذر جلب المشتركين: أضف بريد الأدمن الثاني في قواعد Firestore Rules');
    }
  }
}

function showWelcomePopup(msg) {
  const modal = document.getElementById('modalOverlay');
  const body = document.getElementById('modalBody');
  document.getElementById('modalTitle').textContent = '👋 ' + (msg.title || 'مرحباً بك');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  body.innerHTML = `
  <div class="text-center space-y-4 py-2">
    <div class="w-16 h-16 rounded-2xl mx-auto flex items-center justify-center text-3xl" style="background:rgba(30,58,95,0.1)">🎉</div>
    <p class="text-sm leading-relaxed" style="color:var(--text-main)">${msg.content}</p>
    <button onclick="closeModal()" class="w-full text-white py-3 rounded-xl font-bold text-sm" style="background:linear-gradient(135deg,var(--primary) 0%,var(--primary-light) 100%)">ابدأ الآن</button>
  </div>
  `;
}

// تحسين جوهري: فتح الواجهة فوراً ثم جلب الإعدادات والترحيب في الخلفية
async function enterUserApp(user, data = {}) {
  if (data.status === 'inactive') {
    showToast('🚫 تم تعليق حسابك، تواصل مع الإدارة');
    await fbAuth.signOut();
    return;
  }

  currentUser = {
    uid: user.uid,
    name: data.name || user.displayName || 'مستخدم',
    phone: data.phone || '',
    email: user.email || data.email || '',
    avatar: data.avatar || user.photoURL || null,
    nameEdited: data.nameEdited || false
  };
  liveNotifications = [];
  unreadChatCount = 0;

  // إظهار الواجهة فوراً بدون انتظار Firestore
  hideAllAuthScreens();
  document.getElementById('mainApp').classList.remove('hidden');
  document.getElementById('bottomNav').classList.remove('hidden');
  loadSavedTheme();
  navigateTo('home');
  startUserRealtimeListeners(user.uid);
  if (typeof applyAppLogos === 'function') applyAppLogos();
  if (typeof ensureAdminModeToggleBtn === 'function') ensureAdminModeToggleBtn();

  // تحميل الإعدادات والرسالة الترحيبية في الخلفية
  if (typeof loadAppSettings === 'function') {
    loadAppSettings().then(() => {
      if (!welcomeShownThisLoad) {
        const activeMsg = (Array.isArray(welcomeMessages) && (welcomeMessages.find(m => m.active) || welcomeMessages[0])) || null;
        if (activeMsg) {
          welcomeShownThisLoad = true;
          setTimeout(() => showWelcomePopup(activeMsg), 350);
        }
      }
      if (currentScreen === 'home') {
        const content = document.getElementById('appContent');
        if (content) renderHome(content);
      }
    }).catch(() => {});
  }
}

function showEmailVerificationScreen(email) {
  hideAllAuthScreens();
  document.getElementById('mainApp').classList.add('hidden');
  document.getElementById('bottomNav').classList.add('hidden');

  const otpScreen = document.getElementById('otpScreen');
  otpScreen.innerHTML = `
  <div class="w-full max-w-sm">
    <div class="text-center mb-6">
      <div class="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-white/20">
        <svg class="w-8 h-8 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
        </svg>
      </div>
      <h2 class="text-xl font-black text-white mb-1">تفعيل البريد الإلكتروني</h2>
      <p class="text-blue-200/80 text-sm">أرسلنا رابط التفعيل إلى بريدك الإلكتروني</p>
      <p class="text-amber-300 text-sm font-bold mt-2" dir="ltr">${email || ''}</p>
    </div>
    <div class="bg-white/10 backdrop-blur-lg rounded-3xl p-6 border border-white/10 shadow-2xl space-y-3">
      <p class="text-white/80 text-xs leading-relaxed text-center mb-2">
        افتح رسالة التفعيل في بريدك (أو مجلد Spam) واضغط على الرابط، ثم اضغط زر التحقق أدناه، أو اطلب من الإدارة تنشيط حسابك.
      </p>
      <button onclick="checkEmailVerification()" class="w-full bg-gradient-to-l from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-white py-3.5 rounded-xl font-bold text-base transition-all shadow-lg">تحقق الآن</button>
      <button onclick="resendVerificationEmail()" class="w-full bg-white/10 hover:bg-white/20 text-amber-300 py-3 rounded-xl font-bold text-sm transition-all border border-white/15">إعادة إرسال رابط التفعيل</button>
      <div class="pt-2 text-center">
        <button onclick="logout()" class="text-white/60 hover:text-white text-xs font-medium">تسجيل الخروج / استخدام حساب آخر</button>
      </div>
    </div>
  </div>
  `;
  otpScreen.classList.remove('hidden');
}

async function checkEmailVerification() {
  const user = fbAuth.currentUser;
  if (!user) return;
  try {
    showToast('🔄 جاري التحقق من التفعيل...');
    await user.reload();
    const updatedUser = fbAuth.currentUser;
    let data = {};
    try {
      const doc = await fbDb.collection('users').doc(updatedUser.uid).get();
      if (doc.exists) data = doc.data();
    } catch (e) {}

    if (updatedUser && (updatedUser.emailVerified || data.manualVerified === true)) {
      await enterUserApp(updatedUser, data);
      showToast('🎉 تم تفعيل حسابك بنجاح!');
    } else {
      showToast('⚠️ لم يتم التفعيل بعد، افتح رابط التفعيل في بريدك أولاً');
    }
  } catch (err) {
    showToast('⚠️ تعذر التحقق، حاول مرة أخرى');
  }
}

async function resendVerificationEmail() {
  const user = fbAuth.currentUser;
  if (!user) return;
  try {
    await user.sendEmailVerification();
    showToast('📧 تم إعادة إرسال رابط التفعيل إلى بريدك');
  } catch (err) {
    if (err.code === 'auth/too-many-requests') {
      showToast('⏳ انتظر قليلاً قبل إعادة الإرسال');
    } else {
      showToast('⚠️ تعذر إرسال الرابط حالياً');
    }
  }
}

// تشغيل مستمع الدخول بعد تهيئة Firebase بأمان
function initAuthListener() {
  if (typeof fbAuth === 'undefined' || !fbAuth) {
    setTimeout(initAuthListener, 50);
    return;
  }

  fbAuth.onAuthStateChanged(async (user) => {
    if (!user) {
      stopAllRealtimeListeners();
      hideAllAuthScreens();
      document.getElementById('authScreen')?.classList.remove('hidden');
      return;
    }

    // دخول الأدمن: فتح لوحة الإدارة فوراً ثم جلب البيانات بالخلفية
    if (user.email && isAdminEmail(user.email)) {
      isAdmin = true;
      adminViewMode = 'admin';
      hideAllAuthScreens();
      document.getElementById('mainApp').classList.remove('hidden');
      document.getElementById('bottomNav').classList.add('hidden');
      loadSavedTheme();
      if (typeof wrapAdminDashboardRenderer === 'function') wrapAdminDashboardRenderer();
      renderAdminDashboard();
      ensureAdminModeToggleBtn();
      if (typeof applyAppLogos === 'function') applyAppLogos();

      // جلب بيانات الأدمن بالخلفية بدون تعطيل الواجهة
      loadAdminData().then(() => {
        startAdminRealtimeListeners();
        if (typeof renderAdminOrders === 'function') {
          renderAdminOrders(document.getElementById('adminOrderFilter')?.value || 'all');
        }
      });
      return;
    }

    // دخول المستخدم
    isAdmin = false;
    let data = {};
    try {
      const doc = await fbDb.collection('users').doc(user.uid).get();
      if (doc.exists) data = doc.data();
    } catch (err) {
      console.error('Firestore read error:', err);
    }

    if (!user.emailVerified && data.manualVerified !== true) {
      showEmailVerificationScreen(user.email);
      return;
    }

    await enterUserApp(user, data);
  });
}

window.addEventListener('DOMContentLoaded', initAuthListener);

async function login() {
  const email = document.getElementById('authPhone').value.trim();
  const password = document.getElementById('authPassword').value;
  if (!email || !password) {
    showToast('⚠️ الرجاء إدخال البريد الإلكتروني وكلمة المرور');
    return;
  }
  const btn = document.getElementById('loginBtn');
  if (btn) { btn.disabled = true; btn.textContent = 'جاري الدخول...'; }
  try {
    await fbAuth.signInWithEmailAndPassword(email, password);
    if (isAdminEmail(email)) {
      showToast('✅ تم تسجيل الدخول كمسؤول');
    }
  } catch (err) {
    showToast('⚠️ البريد الإلكتروني أو كلمة المرور غير صحيحة');
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = 'تسجيل الدخول'; }
  }
}

function showRegister() {
  if (typeof applyAppLogos === 'function') applyAppLogos();
  hideAllAuthScreens();
  document.getElementById('registerScreen').classList.remove('hidden');
}

function showLogin() {
  if (typeof applyAppLogos === 'function') applyAppLogos();
  hideAllAuthScreens();
  document.getElementById('authScreen').classList.remove('hidden');
}

async function register() {
  const name = document.getElementById('regName').value.trim();
  const phone = document.getElementById('regPhone').value.trim();
  const email = document.getElementById('regEmail').value.trim();
  const password = document.getElementById('regPassword').value;
  const confirmPassword = document.getElementById('regConfirmPassword').value;

  if (!name || !phone || !email || !password || !confirmPassword) {
    showToast('⚠️ الرجاء تعبئة جميع الحقول بما فيها البريد الإلكتروني');
    return;
  }
  if (isAdminEmail(email)) {
    showToast('⚠️ لا يمكن التسجيل بهذا البريد الإلكتروني');
    return;
  }
  if (password !== confirmPassword) {
    showToast('⚠️ كلمات المرور غير متطابقة');
    return;
  }
  if (password.length < 6) {
    showToast('⚠️ كلمة المرور يجب أن تكون 6 أحرف على الأقل');
    return;
  }

  const phoneKey = phone.replace(/\s+/g, '');
  const nameKey = encodeURIComponent(name.toLowerCase().replace(/\s+/g, ' ').trim());

  try {
    showToast('🔄 جاري التحقق من البيانات...');
    const [phoneDoc, nameDoc] = await Promise.all([
      fbDb.collection('checks').doc('phone_' + phoneKey).get(),
      fbDb.collection('checks').doc('name_' + nameKey).get()
    ]);
    if (phoneDoc.exists) {
      showToast('⚠️ رقم الهاتف مسجل بحساب آخر مسبقاً');
      return;
    }
    if (nameDoc.exists) {
      showToast('⚠️ هذا الاسم مستخدم مسبقاً، اختر اسماً آخر');
      return;
    }

    const cred = await fbAuth.createUserWithEmailAndPassword(email, password);
    const userData = {
      name,
      phone: phoneKey,
      email,
      avatar: null,
      joinDate: new Date().toISOString().split('T')[0],
      orders: 0,
      totalSpent: 0,
      status: 'active',
      manualVerified: false,
      nameEdited: false,
      welcomeShown: false
    };

    await Promise.all([
      fbDb.collection('users').doc(cred.user.uid).set(userData),
      fbDb.collection('checks').doc('phone_' + phoneKey).set({ uid: cred.user.uid }),
      fbDb.collection('checks').doc('name_' + nameKey).set({ uid: cred.user.uid })
    ]).catch((dbErr) => console.error('Firestore write error:', dbErr));

    await cred.user.sendEmailVerification().catch((e) => console.error(e));
    showEmailVerificationScreen(email);
    showToast('📧 تم إرسال رابط التفعيل إلى بريدك الإلكتروني');
  } catch (err) {
    if (err.code === 'auth/email-already-in-use') {
      showToast('⚠️ هذا البريد الإلكتروني مسجل مسبقاً');
    } else {
      showToast('⚠️ تعذر إنشاء الحساب، تأكد من صحة البيانات');
    }
  }
}

async function logout() {
  welcomeShownThisLoad = false;
  adminViewMode = 'admin';
  if (typeof ensureAdminModeToggleBtn === 'function') ensureAdminModeToggleBtn();
  stopAllRealtimeListeners();
  await fbAuth.signOut();
  isAdmin = false;
  currentUser = null;
  orders = [];
  subscribers = [];
  liveNotifications = [];
  unreadChatCount = 0;
  document.getElementById('mainApp').classList.add('hidden');
  document.getElementById('bottomNav').classList.add('hidden');
  hideAllAuthScreens();
  document.getElementById('authScreen').classList.remove('hidden');
  stopAdCarousel();
  if (typeof applyAppLogos === 'function') applyAppLogos();
}
