// ===================== AUTH =====================
function login(){
const phone=document.getElementById('authPhone').value;
const password=document.getElementById('authPassword').value;
if(!phone||!password){showToast('⚠️ الرجاء إدخال البيانات');return;}
currentUser={name:'أحمد محمد',phone:phone,email:'ahmed@example.com',avatar:null,nameEdited:false};
document.getElementById('authScreen').classList.add('hidden');
document.getElementById('mainApp').classList.remove('hidden');
document.getElementById('bottomNav').classList.remove('hidden');
loadSavedTheme();
navigateTo('home');
showToast('🎉 مرحباً بك في TECHNOLEARN!');
}
function socialLogin(provider){
showToast('🔄 جاري تسجيل الدخول عبر '+provider+'...');
setTimeout(()=>{
currentUser={name:'مستخدم '+provider,phone:'07700000000',email:'user@'+provider+'.com',avatar:null,nameEdited:false};
document.getElementById('authScreen').classList.add('hidden');
document.getElementById('mainApp').classList.remove('hidden');
document.getElementById('bottomNav').classList.remove('hidden');
loadSavedTheme();
navigateTo('home');
showToast('🎉 تم تسجيل الدخول بنجاح!');
},1500);
}
function showRegister(){document.getElementById('authScreen').classList.add('hidden');document.getElementById('registerScreen').classList.remove('hidden');}
function showLogin(){document.getElementById('registerScreen').classList.add('hidden');document.getElementById('authScreen').classList.remove('hidden');}
function register(){
const name=document.getElementById('regName').value.trim();
const phone=document.getElementById('regPhone').value.trim();
const email=document.getElementById('regEmail').value.trim();
const password=document.getElementById('regPassword').value;
const confirmPassword=document.getElementById('regConfirmPassword').value;
if(!name||!phone||!password||!confirmPassword){showToast('⚠️ الرجاء تعبئة جميع الحقول');return;}
if(password!==confirmPassword){showToast('⚠️ كلمات المرور غير متطابقة');return;}
if(password.length<6){showToast('⚠️ كلمة المرور يجب أن تكون 6 أحرف على الأقل');return;}
pendingRegData={name,phone,email:email||'',password};
document.getElementById('otpPhoneDisplay').textContent=phone;
document.getElementById('registerScreen').classList.add('hidden');
document.getElementById('otpScreen').classList.remove('hidden');
showToast('📱 تم إرسال رمز التحقق إلى واتساب');
}

// ===================== OTP =====================
function moveOtp(el,index){
if(el.value.length===1){
const inputs=document.querySelectorAll('.otp-input');
if(index<inputs.length-1)inputs[index+1].focus();
}
}
function moveOtpBack(e,index){
if(e.key==='Backspace'&&!e.target.value){
const inputs=document.querySelectorAll('.otp-input');
if(index>0)inputs[index-1].focus();
}
}
function verifyOtp(){
const inputs=document.querySelectorAll('.otp-input');
const code=Array.from(inputs).map(i=>i.value).join('');
if(code.length!==4){showToast('⚠️ الرجاء إدخال الرمز كاملاً');return;}
currentUser={name:pendingRegData.name,phone:pendingRegData.phone,email:pendingRegData.email||'',avatar:null,nameEdited:false};
// Add new subscriber
subscribers.push({
id:subscribers.length+1,name:currentUser.name,phone:currentUser.phone,email:currentUser.email||'',
joinDate:new Date().toISOString().split('T')[0],orders:0,totalSpent:0,status:'active'
});
pendingRegData=null;
document.getElementById('otpScreen').classList.add('hidden');
document.getElementById('mainApp').classList.remove('hidden');
document.getElementById('bottomNav').classList.remove('hidden');
loadSavedTheme();
navigateTo('home');
showToast('🎉 تم إنشاء الحساب بنجاح!');
// Send welcome message
setTimeout(()=>{
const activeMsg=welcomeMessages.find(m=>m.active);
if(activeMsg)showToast('📩 '+activeMsg.content.substring(0,50)+'...');
},2000);
}
function resendOtp(){showToast('📱 تم إعادة إرسال الرمز');}
function logout(){
currentUser=null;
document.getElementById('mainApp').classList.add('hidden');
document.getElementById('bottomNav').classList.add('hidden');
document.getElementById('authScreen').classList.remove('hidden');
stopAdCarousel();
}

