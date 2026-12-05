// ===================== AUTH WITH FIREBASE (USER + ADMIN + FIRESTORE SYNC) =====================
const ADMIN_EMAIL = 'admin@techno.com'; // البريد الخاص بدخول الإدارة

async function loadUserOrders(uid) {
  try {
    const snap = await fbDb.collection('orders').where('userId', '==', uid).get();
    orders = snap.docs.map(d => ({ ...d.data(), id: d.id }));
    orders.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  } catch (err) {
    console.error('Error loading user orders:', err);
    orders = [];
  }
}

async function loadAdminData() {
  try {
    const [ordersSnap, usersSnap] = await Promise.all([
      fbDb.collection('orders').get(),
      fbDb.collection('users').get()
    ]);
    orders = ordersSnap.docs.map(d => ({ ...d.data(), id: d.id }));
    orders.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));

    subscribers = usersSnap.docs.map(d => ({ ...d.data(), id: d.id }));
  } catch (err) {
    console.error('Error loading admin data:', err);
  }
}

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
    avatar: user.photoURL || null,
    nameEdited: data.nameEdited || false
  };
  await loadUserOrders(user.uid);
  document.getElementById('splashScreen').style.display = 'none';
  document.getElementById('authScreen').classList.add('hidden');
  document.getElementById('registerScreen').classList.add('hidden');
  document.getElementById('otpScreen').classList.add('hidden');
  document.getElementById('mainApp').classList.remove('hidden');
  document.getElementById('bottomNav').classList.remove('hidden');
  loadSavedTheme();
  navigateTo('home');
}

function showEmailVerificationScreen(email) {
  document.getElementById('splashScreen').style.display = 'none';
  document.getElementById('authScreen').classList.add('hidden');
  document.getElementById('registerScreen').classList.add('hidden');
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
        افتح رسالة التفعيل في بريدك (أو مجلد Spam) واضغط على الرابط، ثم اضغط زر التحقق أدناه.
      </p>
      <button onclick="checkEmailVerification()" class="w-full bg-gradient-to-l from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-white py-3.5 rounded-xl font-bold text-base transition-all shadow-lg">لقد فعّلت بريدي — تحقق الآن</button>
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
    if (updatedUser && updatedUser.emailVerified) {
      let data = {};
      try {
        const doc = await fbDb.collection('users').doc(updatedUser.uid).get();
        if (doc.exists) data = doc.data();
      } catch (e) {}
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

fbAuth.onAuthStateChanged(async (user) => {
  if (!user) return;

  // التحقق إذا كان الحساب المسجل هو حساب الإدارة
  if (user.email && user.email.toLowerCase() === ADMIN_EMAIL.toLowerCase()) {
    isAdmin = true;
    await loadAdminData();
    document.getElementById('splashScreen').style.display = 'none';
    document.getElementById('authScreen').classList.add('hidden');
    document.getElementById('registerScreen').classList.add('hidden');
    document.getElementById('otpScreen').classList.add('hidden');
    document.getElementById('mainApp').classList.remove('hidden');
    document.getElementById('bottomNav').classList.add('hidden');
    loadSavedTheme();
    renderAdminDashboard();
    return;
  }

  // التحقق من تفعيل البريد الإلكتروني للمستخدم العادي
  isAdmin = false;
  if (!user.emailVerified) {
    showEmailVerificationScreen(user.email);
    return;
  }

  let data = {};
  try {
    const doc = await fbDb.collection('users').doc(user.uid).get();
    if (doc.exists) data = doc.data();
  } catch (err) {
    console.error('Firestore read error:', err);
  }
  await enterUserApp(user, data);
});

async function login() {
  const email = document.getElementById('authPhone').value.trim();
  const password = document.getElementById('authPassword').value;
  if (!email || !password) {
    showToast('⚠️ الرجاء إدخال البريد الإلكتروني وكلمة المرور');
    return;
  }
  try {
    showToast('🔄 جاري تسجيل الدخول...');
    const cred = await fbAuth.signInWithEmailAndPassword(email, password);
    if (email.toLowerCase() === ADMIN_EMAIL.toLowerCase()) {
      showToast('✅ تم تسجيل الدخول كمسؤول');
    } else if (!cred.user.emailVerified) {
      showEmailVerificationScreen(cred.user.email);
      showToast('📧 يرجى تفعيل بريدك الإلكتروني أولاً');
    } else {
      showToast('🎉 مرحباً بك في TECHNOLEARN!');
    }
  } catch (err) {
    showToast('⚠️ البريد الإلكتروني أو كلمة المرور غير صحيحة');
  }
}

async function socialLogin(providerName) {
  if (providerName !== 'google') {
    showToast('⚠️ يرجى استخدام Google أو البريد الإلكتروني حالياً');
    return;
  }
  try {
    const provider = new firebase.auth.GoogleAuthProvider();
    const res = await fbAuth.signInWithPopup(provider);
    const user = res.user;
    const userRef = fbDb.collection('users').doc(user.uid);
    const snap = await userRef.get();
    if (!snap.exists) {
      await userRef.set({
        name: user.displayName || 'مستخدم Google',
        phone: '',
        email: user.email || '',
        joinDate: new Date().toISOString().split('T')[0],
        orders: 0,
        totalSpent: 0,
        status: 'active',
        nameEdited: false
      });
    }
    showToast('🎉 تم تسجيل الدخول عبر Google بنجاح!');
  } catch (err) {
    showToast('⚠️ تعذر تسجيل الدخول عبر Google');
  }
}

function showRegister() {
  document.getElementById('authScreen').classList.add('hidden');
  document.getElementById('registerScreen').classList.remove('hidden');
}

function showLogin() {
  document.getElementById('registerScreen').classList.add('hidden');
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
  if (email.toLowerCase() === ADMIN_EMAIL.toLowerCase()) {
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

  try {
    showToast('🔄 جاري إنشاء الحساب...');
    const cred = await fbAuth.createUserWithEmailAndPassword(email, password);
    const userData = {
      name,
      phone,
      email,
      joinDate: new Date().toISOString().split('T')[0],
      orders: 0,
      totalSpent: 0,
      status: 'active',
      nameEdited: false
    };
    try {
      await fbDb.collection('users').doc(cred.user.uid).set(userData);
    } catch (dbErr) {
      console.error('Firestore write error:', dbErr);
    }
    try {
      await cred.user.sendEmailVerification();
    } catch (mailErr) {
      console.error('Verification email error:', mailErr);
    }
    showEmailVerificationScreen(email);
    showToast('📧 تم إرسال رابط التفعيل إلى بريدك الإلكتروني');
  } catch (err) {
    if (err.code === 'auth/email-already-in-use') {
      showToast('⚠️ هذا البريد الإلكتروني مسجل مسبقاً');
    } else {
      showToast('⚠️ تعذر إنشاء الحساب، تأكد من صحة البريد الإلكتروني');
    }
  }
}

async function logout() {
  await fbAuth.signOut();
  isAdmin = false;
  currentUser = null;
  orders = [];
  subscribers = [];
  document.getElementById('mainApp').classList.add('hidden');
  document.getElementById('bottomNav').classList.add('hidden');
  document.getElementById('otpScreen').classList.add('hidden');
  document.getElementById('registerScreen').classList.add('hidden');
  document.getElementById('authScreen').classList.remove('hidden');
  stopAdCarousel();
}
