// ===================== PROFILE =====================
function renderProfile(container){
const avatarHtml=currentUser?.avatar
?`<img src="${currentUser.avatar}" class="profile-avatar mx-auto mb-3">`
:`<div class="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-3" style="background:linear-gradient(135deg,var(--primary) 0%,var(--primary-light) 100%)">
<span class="text-2xl font-black text-white">${currentUser?.name?.charAt(0)||'م'}</span>
</div>`;

container.innerHTML=`
<div class="fade-in">
<h2 class="text-xl font-black mb-6" style="color:var(--text-main)">حسابي</h2>

<div class="rounded-3xl p-6 text-white mb-6 shadow-xl text-center" style="background:linear-gradient(135deg,var(--primary) 0%,var(--primary-light) 100%);box-shadow:0 10px 40px rgba(30,58,95,0.2);">
<div class="relative inline-block">
${avatarHtml}
<button onclick="changeAvatar()" class="absolute bottom-0 left-1/2 translate-x-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg">
<svg class="w-4 h-4" style="color:var(--primary)" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
</button>
<input type="file" id="avatarInput" class="hidden" accept="image/*" onchange="handleAvatarChange(this)">
</div>
<h3 class="text-xl font-black">${currentUser?.name||'المستخدم'}</h3>
<p class="text-white/80 text-sm mt-1">${currentUser?.phone||''}</p>
<p class="text-white/60 text-xs mt-0.5">${currentUser?.email||''}</p>
</div>

<div class="space-y-3 mb-6">
<div class="rounded-2xl p-4 border shadow-sm flex items-center justify-between" style="background:var(--bg-card);border-color:var(--border)">
<div class="flex items-center gap-3">
<div class="w-10 h-10 rounded-xl flex items-center justify-center" style="background:rgba(59,130,246,0.1)">
<svg class="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>
</div>
<div>
<p class="font-bold text-sm" style="color:var(--text-main)">إجمالي الطلبات</p>
<p class="text-xs" style="color:var(--text-muted)">${orders.length} طلب</p>
</div>
</div>
<span class="text-lg font-black" style="color:var(--text-main)">${orders.length}</span>
</div>
<div class="rounded-2xl p-4 border shadow-sm flex items-center justify-between" style="background:var(--bg-card);border-color:var(--border)">
<div class="flex items-center gap-3">
<div class="w-10 h-10 rounded-xl flex items-center justify-center" style="background:rgba(16,185,129,0.1)">
<svg class="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
</div>
<div>
<p class="font-bold text-sm" style="color:var(--text-main)">الطلبات المكتملة</p>
<p class="text-xs" style="color:var(--text-muted)">${orders.filter(o=>o.status==='completed').length} طلب</p>
</div>
</div>
<span class="text-lg font-black text-emerald-600">${orders.filter(o=>o.status==='completed').length}</span>
</div>
<div class="rounded-2xl p-4 border shadow-sm flex items-center justify-between" style="background:var(--bg-card);border-color:var(--border)">
<div class="flex items-center gap-3">
<div class="w-10 h-10 rounded-xl flex items-center justify-center" style="background:rgba(245,158,11,0.1)">
<svg class="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
</div>
<div>
<p class="font-bold text-sm" style="color:var(--text-main)">إجمالي المصروفات</p>
<p class="text-xs" style="color:var(--text-muted)">منذ الانضمام</p>
</div>
</div>
<span class="text-lg font-black text-amber-600">${orders.reduce((a,o)=>a+o.price,0).toLocaleString()} <span class="text-xs">${CURRENCY}</span></span>
</div>
</div>

<div class="space-y-2">
<button onclick="editProfile()" class="w-full rounded-2xl p-4 border shadow-sm flex items-center gap-3 hover:opacity-80 transition-all text-right" style="background:var(--bg-card);border-color:var(--border)">
<div class="w-10 h-10 rounded-xl flex items-center justify-center" style="background:rgba(30,58,95,0.1)">
<svg class="w-5 h-5" style="color:var(--primary)" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
</div>
<div class="flex-1">
<p class="font-bold text-sm" style="color:var(--text-main)">تعديل الملف الشخصي</p>
<p class="text-xs" style="color:var(--text-muted)">تغيير الاسم والصورة والبريد</p>
</div>
<svg class="w-5 h-5" style="color:var(--text-muted)" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
</button>
<button onclick="showSettings()" class="w-full rounded-2xl p-4 border shadow-sm flex items-center gap-3 hover:opacity-80 transition-all text-right" style="background:var(--bg-card);border-color:var(--border)">
<div class="w-10 h-10 rounded-xl flex items-center justify-center" style="background:rgba(30,58,95,0.1)">
<svg class="w-5 h-5" style="color:var(--primary)" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
</div>
<div class="flex-1">
<p class="font-bold text-sm" style="color:var(--text-main)">الإعدادات</p>
<p class="text-xs" style="color:var(--text-muted)">المظهر والإشعارات والخصوصية</p>
</div>
<svg class="w-5 h-5" style="color:var(--text-muted)" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
</button>
<button onclick="logout()" class="w-full rounded-2xl p-4 border shadow-sm flex items-center gap-3 hover:opacity-80 transition-all text-right" style="background:rgba(220,38,38,0.05);border-color:rgba(220,38,38,0.15)">
<div class="w-10 h-10 rounded-xl flex items-center justify-center" style="background:rgba(220,38,38,0.1)">
<svg class="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/></svg>
</div>
<div class="flex-1">
<p class="font-bold text-red-600 text-sm">تسجيل الخروج</p>
</div>
</button>
</div>

<div class="text-center mt-8 mb-4">
<p class="text-xs" style="color:var(--text-muted)">TECHNOLEARN v2.0</p>
<p class="text-[10px] mt-1" style="color:var(--text-muted)">جميع الحقوق محفوظة © 2026</p>
</div>
</div>
`;
}

function changeAvatar(){document.getElementById('avatarInput').click();}
function handleAvatarChange(input){
if(input.files&&input.files[0]){
const reader=new FileReader();
reader.onload=function(e){
currentUser.avatar=e.target.result;
navigateTo('profile');
showToast('✅ تم تغيير الصورة');
};
reader.readAsDataURL(input.files[0]);
}
}

function editProfile(){
const modal=document.getElementById('modalOverlay');
const body=document.getElementById('modalBody');
document.getElementById('modalTitle').textContent='تعديل الملف الشخصي';
modal.classList.remove('hidden');
modal.classList.add('flex');

const nameDisabled=currentUser.nameEdited?'disabled':'';
const nameHint=currentUser.nameEdited?'<p class="text-xs text-amber-600 mt-1">⚠️ تم تعديل الاسم مسبقاً ولا يمكن التعديل مرة أخرى</p>':'<p class="text-xs mt-1" style="color:var(--text-muted)">يمكنك تعديل الاسم لمرة واحدة فقط</p>';

body.innerHTML=`
<div class="space-y-5">
<div class="text-center">
${currentUser?.avatar?`<img src="${currentUser.avatar}" class="profile-avatar mx-auto mb-3">`:`<div class="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-3" style="background:linear-gradient(135deg,var(--primary) 0%,var(--primary-light) 100%)"><span class="text-2xl font-black text-white">${currentUser?.name?.charAt(0)||'م'}</span></div>`}
<button onclick="changeAvatarFromModal()" class="text-sm font-bold hover:opacity-80" style="color:var(--primary)">تغيير الصورة</button>
<input type="file" id="modalAvatarInput" class="hidden" accept="image/*" onchange="handleModalAvatarChange(this)">
</div>
<div>
<label class="block text-sm font-bold mb-2" style="color:var(--text-main)">الاسم الكامل</label>
<input type="text" id="editName" value="${currentUser?.name||''}" ${nameDisabled} class="input-field w-full px-4 py-3 border rounded-xl focus:outline-none text-right ${currentUser.nameEdited?'opacity-60':''}" style="background:var(--bg-page);border-color:var(--border);color:var(--text-main)">
${nameHint}
</div>
<div>
<label class="block text-sm font-bold mb-2" style="color:var(--text-main)">البريد الإلكتروني</label>
<input type="email" id="editEmail" value="${currentUser?.email||''}" class="input-field w-full px-4 py-3 border rounded-xl focus:outline-none text-right" style="background:var(--bg-page);border-color:var(--border);color:var(--text-main)">
</div>
<div>
<label class="block text-sm font-bold mb-2" style="color:var(--text-main)">رقم الهاتف</label>
<input type="tel" value="${currentUser?.phone||''}" disabled class="w-full px-4 py-3 border rounded-xl text-right font-mono opacity-60" style="background:var(--bg-page);border-color:var(--border);color:var(--text-muted)">
<p class="text-xs mt-1" style="color:var(--text-muted)">لا يمكن تغيير رقم الهاتف</p>
</div>
<button onclick="saveProfileChanges()" class="w-full text-white py-3 rounded-xl font-bold text-base transition-all shadow-lg" style="background:linear-gradient(135deg,var(--primary) 0%,var(--primary-light) 100%)">حفظ التغييرات</button>
</div>
`;
}

function changeAvatarFromModal(){document.getElementById('modalAvatarInput').click();}
function handleModalAvatarChange(input){
if(input.files&&input.files[0]){
const reader=new FileReader();
reader.onload=function(e){
currentUser.avatar=e.target.result;
editProfile();
showToast('✅ تم تغيير الصورة');
};
reader.readAsDataURL(input.files[0]);
}
}

function saveProfileChanges(){
const newName=document.getElementById('editName').value.trim();
const newEmail=document.getElementById('editEmail').value.trim();
if(!newName){showToast('⚠️ الاسم لا يمكن أن يكون فارغاً');return;}
if(!currentUser.nameEdited){
currentUser.name=newName;
currentUser.nameEdited=true;
}
currentUser.email=newEmail;
closeModal();
navigateTo('profile');
showToast('✅ تم حفظ التغييرات');
}


// ===================== SETTINGS =====================
function showSettings(){
const modal=document.getElementById('modalOverlay');
const body=document.getElementById('modalBody');
document.getElementById('modalTitle').textContent='⚙️ الإعدادات';
modal.classList.remove('hidden');
modal.classList.add('flex');

const themes=[
{id:'calm-blue',name:'أزرق هادئ',colors:'from-blue-600 to-blue-800',preview:'#1e3a5f'},
{id:'warm-sand',name:'رملي دافئ',colors:'from-amber-600 to-amber-800',preview:'#92400e'},
{id:'forest-green',name:'أخضر غابات',colors:'from-emerald-600 to-emerald-800',preview:'#14532d'},
{id:'lavender',name:'لافندر',colors:'from-violet-600 to-violet-800',preview:'#581c87'},
{id:'midnight',name:'منتصف الليل',colors:'from-slate-700 to-slate-900',preview:'#1e293b'}
];

body.innerHTML=`
<div class="space-y-6">
<div>
<h4 class="font-bold text-sm mb-3" style="color:var(--text-main)">🎨 المظهر</h4>
<div class="grid grid-cols-5 gap-2">
${themes.map(t=>`
<div onclick="applyTheme('${t.id}')" class="theme-option rounded-xl p-2 text-center ${currentTheme===t.id?'selected':''}">
<div class="w-10 h-10 rounded-lg bg-gradient-to-br ${t.colors} mx-auto mb-1"></div>
<p class="text-[10px] font-bold" style="color:var(--text-main)">${t.name}</p>
</div>
`).join('')}
</div>
<p class="text-xs mt-2" style="color:var(--text-muted)">اختر المظهر الذي يناسبك - جميع الألوان هادئة ومريحة للعين</p>
</div>

<div>
<h4 class="font-bold text-sm mb-3" style="color:var(--text-main)">🔔 الإشعارات</h4>
<div class="space-y-2">
<label class="flex items-center justify-between p-3 rounded-xl border cursor-pointer" style="background:var(--bg-card);border-color:var(--border)">
<div class="flex items-center gap-3">
<div class="w-8 h-8 rounded-lg flex items-center justify-center" style="background:rgba(30,58,95,0.1)">
<svg class="w-4 h-4" style="color:var(--primary)" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>
</div>
<div>
<p class="font-bold text-sm" style="color:var(--text-main)">إشعارات الطلبات</p>
<p class="text-xs" style="color:var(--text-muted)">تنبيه عند تحديث حالة الطلب</p>
</div>
</div>
<input type="checkbox" checked class="w-5 h-5" style="accent-color:var(--primary)">
</label>
<label class="flex items-center justify-between p-3 rounded-xl border cursor-pointer" style="background:var(--bg-card);border-color:var(--border)">
<div class="flex items-center gap-3">
<div class="w-8 h-8 rounded-lg flex items-center justify-center" style="background:rgba(30,58,95,0.1)">
<svg class="w-4 h-4" style="color:var(--primary)" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/></svg>
</div>
<div>
<p class="font-bold text-sm" style="color:var(--text-main)">رسائل الدعم</p>
<p class="text-xs" style="color:var(--text-muted)">تنبيه عند وصول رسالة جديدة</p>
</div>
</div>
<input type="checkbox" checked class="w-5 h-5" style="accent-color:var(--primary)">
</label>
<label class="flex items-center justify-between p-3 rounded-xl border cursor-pointer" style="background:var(--bg-card);border-color:var(--border)">
<div class="flex items-center gap-3">
<div class="w-8 h-8 rounded-lg flex items-center justify-center" style="background:rgba(30,58,95,0.1)">
<svg class="w-4 h-4" style="color:var(--primary)" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
</div>
<div>
<p class="font-bold text-sm" style="color:var(--text-main)">عروض وخصومات</p>
<p class="text-xs" style="color:var(--text-muted)">تنبيه بالعروض الجديدة</p>
</div>
</div>
<input type="checkbox" class="w-5 h-5" style="accent-color:var(--primary)">
</label>
</div>
</div>

<div>
<h4 class="font-bold text-sm mb-3" style="color:var(--text-main)">🔒 الخصوصية</h4>
<div class="space-y-2">
<label class="flex items-center justify-between p-3 rounded-xl border cursor-pointer" style="background:var(--bg-card);border-color:var(--border)">
<div class="flex items-center gap-3">
<div class="w-8 h-8 rounded-lg flex items-center justify-center" style="background:rgba(30,58,95,0.1)">
<svg class="w-4 h-4" style="color:var(--primary)" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
</div>
<div>
<p class="font-bold text-sm" style="color:var(--text-main)">الظهور متصل</p>
<p class="text-xs" style="color:var(--text-muted)">السماح للآخرين برؤية حالتك</p>
</div>
</div>
<input type="checkbox" checked class="w-5 h-5" style="accent-color:var(--primary)">
</label>
</div>
</div>

<div>
<h4 class="font-bold text-sm mb-3" style="color:var(--text-main)">🌐 اللغة</h4>
<select class="w-full px-4 py-3 border rounded-xl text-right" style="background:var(--bg-card);border-color:var(--border);color:var(--text-main)">
<option value="ar" selected>العربية</option>
<option value="en">English</option>
</select>
</div>

<button onclick="closeModal();showToast('✅ تم حفظ الإعدادات');" class="w-full text-white py-3 rounded-xl font-bold text-base transition-all shadow-lg" style="background:linear-gradient(135deg,var(--primary) 0%,var(--primary-light) 100%)">حفظ الإعدادات</button>
</div>
`;
}

// ===================== NOTIFICATIONS =====================
function showNotifications(){
const modal=document.getElementById('modalOverlay');
const body=document.getElementById('modalBody');
document.getElementById('modalTitle').textContent='🔔 الإشعارات';
modal.classList.remove('hidden');
modal.classList.add('flex');
document.getElementById('notifBadge').classList.add('hidden');

body.innerHTML=`
<div class="space-y-3">
<div class="rounded-2xl p-4 border flex items-start gap-3" style="background:rgba(16,185,129,0.05);border-color:rgba(16,185,129,0.15)">
<div class="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style="background:rgba(16,185,129,0.1)">
<svg class="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
</div>
<div class="flex-1">
<p class="font-bold text-sm" style="color:var(--text-main)">تم اكتمال طلبك</p>
<p class="text-xs mt-0.5" style="color:var(--text-muted)">طلب "بحث في الذكاء الاصطناعي" جاهز للتحميل</p>
<p class="text-[10px] mt-1" style="color:var(--text-muted)">منذ ساعتين</p>
</div>
</div>
<div class="rounded-2xl p-4 border flex items-start gap-3" style="background:rgba(59,130,246,0.05);border-color:rgba(59,130,246,0.15)">
<div class="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style="background:rgba(59,130,246,0.1)">
<svg class="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
</div>
<div class="flex-1">
<p class="font-bold text-sm" style="color:var(--text-main)">تحديث حالة الطلب</p>
<p class="text-xs mt-0.5" style="color:var(--text-muted)">مشروع تخرج هندسة برمجيات: تم الانتهاء من البحث</p>
<p class="text-[10px] mt-1" style="color:var(--text-muted)">منذ 5 ساعات</p>
</div>
</div>
<div class="rounded-2xl p-4 border flex items-start gap-3" style="background:rgba(245,158,11,0.05);border-color:rgba(245,158,11,0.15)">
<div class="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style="background:rgba(245,158,11,0.1)">
<svg class="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
</div>
<div class="flex-1">
<p class="font-bold text-sm" style="color:var(--text-main)">تذكير</p>
<p class="text-xs mt-0.5" style="color:var(--text-muted)">يرجى مراجعة طلبك المعلق وتأكيد التفاصيل</p>
<p class="text-[10px] mt-1" style="color:var(--text-muted)">منذ يوم</p>
</div>
</div>
</div>
`;
}


