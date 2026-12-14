// ===================== ADMIN LOGIN (FIREBASE PRIVATE) =====================
// يعتمد على ADMIN_EMAILS (أو ADMIN_EMAIL) المعرّف في js/auth.js لتجنب التكرار

function isAuthorizedAdminEmail(email) {
  if (!email) return false;
  const normalized = email.trim().toLowerCase();
  if (typeof ADMIN_EMAILS !== 'undefined' && Array.isArray(ADMIN_EMAILS)) {
    return ADMIN_EMAILS.some(e => typeof e === 'string' && e.trim().toLowerCase() === normalized);
  }
  if (typeof ADMIN_EMAIL !== 'undefined' && typeof ADMIN_EMAIL === 'string') {
    return normalized === ADMIN_EMAIL.trim().toLowerCase();
  }
  return false;
}

function showAdminLogin() {
  const modal = document.getElementById('modalOverlay');
  const body = document.getElementById('modalBody');
  document.getElementById('modalTitle').textContent = '🔐 دخول الإدارة';
  modal.classList.remove('hidden');
  modal.classList.add('flex');

  body.innerHTML = `
  <div class="space-y-5">
    <div class="text-center">
      <div class="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-lg" style="background:linear-gradient(135deg,var(--primary-dark) 0%,var(--primary) 100%)">
        <svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
      </div>
      <h3 class="text-lg font-bold" style="color:var(--text-main)">لوحة تحكم الإدارة</h3>
      <p class="text-sm mt-1" style="color:var(--text-muted)">TECHNOLEARN Admin Panel</p>
    </div>
    <div>
      <label class="block text-sm font-bold mb-2" style="color:var(--text-main)">البريد الإلكتروني للإدارة</label>
      <input type="email" id="adminUser" class="input-field w-full px-4 py-3 border rounded-xl focus:outline-none text-right" style="background:var(--bg-page);border-color:var(--border);color:var(--text-main)" placeholder="admin@techno.com">
    </div>
    <div>
      <label class="block text-sm font-bold mb-2" style="color:var(--text-main)">كلمة المرور</label>
      <input type="password" id="adminPass" class="input-field w-full px-4 py-3 border rounded-xl focus:outline-none text-right" style="background:var(--bg-page);border-color:var(--border);color:var(--text-main)" placeholder="••••••••">
    </div>
    <button onclick="adminLogin()" class="w-full text-white py-4 rounded-2xl font-bold text-base transition-all shadow-lg hover:shadow-xl active:scale-[0.98]" style="background:linear-gradient(135deg,var(--primary-dark) 0%,var(--primary) 100%)">دخول لوحة التحكم</button>
  </div>
  `;
}

async function adminLogin() {
  const email = document.getElementById('adminUser').value.trim();
  const pass = document.getElementById('adminPass').value;

  if (!email || !pass) {
    showToast('⚠️ الرجاء إدخال البريد الإلكتروني وكلمة المرور');
    return;
  }
  if (!isAuthorizedAdminEmail(email)) {
    showToast('⚠️ هذا الحساب غير مصرح له بدخول الإدارة');
    return;
  }

  try {
    showToast('🔄 جاري التحقق...');
    isAdmin = true;
    if (typeof adminViewMode !== 'undefined') adminViewMode = 'admin';
    await fbAuth.signInWithEmailAndPassword(email, pass);
    if (typeof loadAdminData === 'function') await loadAdminData();
    closeModal();
    document.getElementById('authScreen').classList.add('hidden');
    document.getElementById('mainApp').classList.remove('hidden');
    document.getElementById('bottomNav').classList.add('hidden');
    if (typeof wrapAdminDashboardRenderer === 'function') wrapAdminDashboardRenderer();
    renderAdminDashboard();
    if (typeof ensureAdminModeToggleBtn === 'function') ensureAdminModeToggleBtn();
    if (typeof applyAppLogos === 'function') applyAppLogos();
    showToast('✅ تم تسجيل الدخول كمسؤول');
  } catch (err) {
    isAdmin = false;
    showToast('⚠️ بيانات الدخول غير صحيحة');
  }
}

async function adminLogout() {
  await fbAuth.signOut();
  isAdmin = false;
  document.getElementById('mainApp').classList.add('hidden');
  document.getElementById('authScreen').classList.remove('hidden');
  showToast('👋 تم تسجيل الخروج');
}

// فتح نافذة الإدارة تلقائياً عند الدخول عبر الرابط الخاص: technolearn26.github.io/#admin
if (window.location.hash === '#admin') {
  setTimeout(() => showAdminLogin(), 2600);
}
