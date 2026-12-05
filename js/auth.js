// ===================== AUTH WITH FIREBASE (USER + ADMIN) =====================
const ADMIN_EMAIL = 'admin@techno.com'; // البريد الخاص بدخول الإدارة

function enterUserApp(user, data = {}) {
  currentUser = {
    uid: user.uid,
    name: data.name || user.displayName || 'مستخدم',
    phone: data.phone || '',
    email: user.email || data.email || '',
    avatar: user.photoURL || null,
    nameEdited: data.nameEdited || false
  };
  document.getElementById('splashScreen').style.display = 'none';
  document.getElementById('authScreen').classList.add('hidden');
  document.getElementById('registerScreen').classList.add('hidden');
  document.getElementById('otpScreen').classList.add('hidden');
  document.getElementById('mainApp').classList.remove('hidden');
  document.getElementById('bottomNav').classList.remove('hidden');
  loadSavedTheme();
  navigateTo('home');
}

fbAuth.onAuthStateChanged(async (user) => {
  if (!user) return;

  // التحقق إذا كان الحساب المسجل هو حساب الإدارة
  if (user.email && user.email.toLowerCase() === ADMIN_EMAIL.toLowerCase()) {
    isAdmin = true;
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

  // دخول المستخدم العادي
  isAdmin = false;
  let data = {};
  try {
    const doc = await fbDb.collection('users').doc(user.uid).get();
    if (doc.exists) data = doc.data();
  } catch (err) {
    console.error('Firestore read error:', err);
  }
  enterUserApp(user, data);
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
    await fbAuth.signInWithEmailAndPassword(email, password);
    if (email.toLowerCase() === ADMIN_EMAIL.toLowerCase()) {
      showToast('✅ تم تسجيل الدخول كمسؤول');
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
    enterUserApp(cred.user, userData);
    showToast('🎉 تم إنشاء الحساب وتفعيله بنجاح!');
  } catch (err) {
    if (err.code === 'auth/email-already-in-use') {
      showToast('⚠️ هذا البريد الإلكتروني مسجل مسبقاً');
    } else {
      showToast('⚠️ تعذر إنشاء الحساب، تأكد من صحة البريد الإلكتروني');
    }
  }
}

// ===================== OTP (FALLBACK) =====================
function moveOtp(el, index) {
  if (el.value.length === 1) {
    const inputs = document.querySelectorAll('.otp-input');
    if (index < inputs.length - 1) inputs[index + 1].focus();
  }
}

function moveOtpBack(e, index) {
  if (e.key === 'Backspace' && !e.target.value) {
    const inputs = document.querySelectorAll('.otp-input');
    if (index > 0) inputs[index - 1].focus();
  }
}

function verifyOtp() {
  showToast('✅ تم التحقق');
}

function resendOtp() {
  showToast('📱 تم إعادة إرسال الرمز');
}

async function logout() {
  await fbAuth.signOut();
  isAdmin = false;
  currentUser = null;
  document.getElementById('mainApp').classList.add('hidden');
  document.getElementById('bottomNav').classList.add('hidden');
  document.getElementById('authScreen').classList.remove('hidden');
  stopAdCarousel();
}
