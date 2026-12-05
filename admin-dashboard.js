// ===================== ADMIN DASHBOARD =====================
function renderAdminDashboard(){
const content=document.getElementById('appContent');
content.innerHTML='';

const topBar=document.querySelector('#mainApp > div:first-child');
if(topBar){
topBar.innerHTML=`
<div class="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
<div class="flex items-center gap-3">
<div class="w-10 h-10 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center">
<svg class="w-6 h-6 text-white" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M55 65 L55 85 L75 85 L75 145 L95 145 L95 85 L115 85 L115 65 Z" fill="white"/>
<path d="M125 65 L125 125 L145 125 L145 145 L105 145 L105 65 Z" fill="#fbbf24"/>
</svg>
</div>
<div>
<h1 class="text-sm font-bold text-white">TECHNOLEARN</h1>
<p class="text-[10px] text-blue-100 opacity-80">لوحة تحكم الإدارة</p>
</div>
</div>
<div class="flex items-center gap-2">
<span class="px-3 py-1 bg-white/20 rounded-lg text-xs font-bold text-white">مسؤول</span>
<button onclick="adminLogout()" class="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center hover:bg-white/20 transition-all">
<svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"/></svg>
</button>
</div>
</div>
`;
}

content.className='max-w-6xl mx-auto px-4 pt-4';

content.innerHTML=`
<div class="fade-in">
<div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
<div class="rounded-2xl p-4 border shadow-sm" style="background:var(--bg-card);border-color:var(--border)">
<div class="flex items-center justify-between">
<div>
<p class="text-xs font-medium" style="color:var(--text-muted)">إجمالي الطلبات</p>
<p class="text-2xl font-black mt-1" style="color:var(--text-main)">${orders.length}</p>
</div>
<div class="w-12 h-12 rounded-xl flex items-center justify-center" style="background:rgba(59,130,246,0.1)">
<svg class="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>
</div>
</div>
</div>
<div class="rounded-2xl p-4 border shadow-sm" style="background:var(--bg-card);border-color:var(--border)">
<div class="flex items-center justify-between">
<div>
<p class="text-xs font-medium" style="color:var(--text-muted)">قيد التنفيذ</p>
<p class="text-2xl font-black mt-1" style="color:var(--text-main)">${orders.filter(o=>o.status==='in_progress').length}</p>
</div>
<div class="w-12 h-12 rounded-xl flex items-center justify-center" style="background:rgba(245,158,11,0.1)">
<svg class="w-6 h-6 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
</div>
</div>
</div>
<div class="rounded-2xl p-4 border shadow-sm" style="background:var(--bg-card);border-color:var(--border)">
<div class="flex items-center justify-between">
<div>
<p class="text-xs font-medium" style="color:var(--text-muted)">مكتملة</p>
<p class="text-2xl font-black mt-1" style="color:var(--text-main)">${orders.filter(o=>o.status==='completed').length}</p>
</div>
<div class="w-12 h-12 rounded-xl flex items-center justify-center" style="background:rgba(16,185,129,0.1)">
<svg class="w-6 h-6 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
</div>
</div>
</div>
<div class="rounded-2xl p-4 border shadow-sm" style="background:var(--bg-card);border-color:var(--border)">
<div class="flex items-center justify-between">
<div>
<p class="text-xs font-medium" style="color:var(--text-muted)">الإيرادات</p>
<p class="text-2xl font-black mt-1" style="color:var(--text-main)">${orders.filter(o=>o.paid).reduce((a,o)=>a+o.price,0).toLocaleString()} <span class="text-xs font-normal" style="color:var(--text-muted)">${CURRENCY}</span></p>
</div>
<div class="w-12 h-12 rounded-xl flex items-center justify-center" style="background:rgba(139,92,246,0.1)">
<svg class="w-6 h-6 text-violet-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
</div>
</div>
</div>
</div>

<div class="rounded-2xl shadow-sm border overflow-hidden mb-6" style="background:var(--bg-card);border-color:var(--border)">
<div class="flex border-b" style="border-color:var(--border)">
<button onclick="switchAdminTab('orders')" id="admin-tab-orders" class="admin-tab active flex-1 py-4 text-center font-bold text-sm transition-all">📋 الطلبات</button>
<button onclick="switchAdminTab('services')" id="admin-tab-services" class="admin-tab flex-1 py-4 text-center font-bold text-sm transition-all" style="color:var(--text-muted)">⚙️ الأقسام</button>
<button onclick="switchAdminTab('subscribers')" id="admin-tab-subscribers" class="admin-tab flex-1 py-4 text-center font-bold text-sm transition-all" style="color:var(--text-muted)">👥 المشتركين</button>
<button onclick="switchAdminTab('chat')" id="admin-tab-chat" class="admin-tab flex-1 py-4 text-center font-bold text-sm transition-all" style="color:var(--text-muted)">💬 رسائل</button>
<button onclick="switchAdminTab('welcome')" id="admin-tab-welcome" class="admin-tab flex-1 py-4 text-center font-bold text-sm transition-all" style="color:var(--text-muted)">📩 ترحيب</button>
<button onclick="switchAdminTab('analytics')" id="admin-tab-analytics" class="admin-tab flex-1 py-4 text-center font-bold text-sm transition-all" style="color:var(--text-muted)">📊 تحليلات</button>
</div>

<div id="admin-content-orders" class="p-5">
<div class="flex items-center justify-between mb-4">
<h3 class="font-bold" style="color:var(--text-main)">قائمة الطلبات</h3>
<select id="adminOrderFilter" onchange="filterAdminOrders()" class="px-3 py-2 border rounded-xl text-sm cursor-pointer outline-none" style="background:var(--bg-card);border-color:var(--border);color:var(--text-main)">
<option value="all">جميع الطلبات</option>
<option value="pending">🟡 معلقة</option>
<option value="in_progress">🟠 قيد التنفيذ</option>
<option value="completed">🟢 مكتملة</option>
<option value="paid">💰 مدفوعة</option>
<option value="unpaid">💳 غير مدفوعة</option>
</select>
</div>
<div id="adminOrdersList" class="space-y-3"></div>
</div>

<div id="admin-content-services" class="p-5 hidden">
<div class="flex items-center justify-between mb-4">
<h3 class="font-bold" style="color:var(--text-main)">إدارة الأقسام</h3>
<button onclick="showAddServiceForm()" class="text-white px-4 py-2 rounded-xl text-sm font-bold hover:opacity-90 transition-all" style="background:var(--primary)">+ قسم جديد</button>
</div>
<div id="adminServicesList" class="space-y-3"></div>
</div>

<div id="admin-content-subscribers" class="p-5 hidden">
<div class="flex items-center justify-between mb-4">
<h3 class="font-bold" style="color:var(--text-main)">المشتركين</h3>
<span class="text-sm px-3 py-1 rounded-lg" style="background:var(--bg-page);color:var(--text-muted)">${subscribers.length} مشترك</span>
</div>
<div id="adminSubscribersList" class="space-y-3"></div>
</div>

<div id="admin-content-chat" class="p-5 hidden">
<h3 class="font-bold mb-4" style="color:var(--text-main)">رسائل العملاء</h3>
<div class="space-y-3">
<div class="border rounded-2xl p-4 flex items-start gap-3 cursor-pointer hover:opacity-80 transition-all" style="background:var(--bg-card);border-color:var(--border)" onclick="openAdminChat('client1')">
<div class="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style="background:rgba(30,58,95,0.1)"><span class="text-sm font-bold" style="color:var(--primary)">أ</span></div>
<div class="flex-1 min-w-0">
<div class="flex items-center justify-between"><p class="font-bold text-sm" style="color:var(--text-main)">أحمد محمد</p><span class="text-[10px]" style="color:var(--text-muted)">منذ 5 دقائق</span></div>
<p class="text-xs truncate mt-0.5" style="color:var(--text-muted)">أريد الاستفسار عن سعر مشروع تخرج...</p>
<span class="inline-block w-2 h-2 bg-red-500 rounded-full mt-1"></span>
</div>
</div>
<div class="border rounded-2xl p-4 flex items-start gap-3 cursor-pointer hover:opacity-80 transition-all" style="background:var(--bg-card);border-color:var(--border)" onclick="openAdminChat('client2')">
<div class="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style="background:rgba(59,130,246,0.1)"><span class="text-sm font-bold text-blue-700">س</span></div>
<div class="flex-1 min-w-0">
<div class="flex items-center justify-between"><p class="font-bold text-sm" style="color:var(--text-main)">سارة عبدالله</p><span class="text-[10px]" style="color:var(--text-muted)">منذ ساعة</span></div>
<p class="text-xs truncate mt-0.5" style="color:var(--text-muted)">متى سيكون جاهز البحث؟</p>
</div>
</div>
</div>
</div>

<div id="admin-content-welcome" class="p-5 hidden">
<div class="flex items-center justify-between mb-4">
<h3 class="font-bold" style="color:var(--text-main)">📩 رسائل الترحيب</h3>
<button onclick="showAddWelcomeMessage()" class="text-white px-4 py-2 rounded-xl text-sm font-bold hover:opacity-90 transition-all" style="background:var(--primary)">+ رسالة جديدة</button>
</div>
<div id="adminWelcomeList" class="space-y-3"></div>
</div>

<div id="admin-content-analytics" class="p-5 hidden">
<h3 class="font-bold mb-4" style="color:var(--text-main)">📊 إحصائيات المنصة</h3>
<div class="grid grid-cols-2 gap-3 mb-4">
<div class="rounded-2xl p-5 text-white" style="background:linear-gradient(135deg,#3b82f6 0%,#2563eb 100%)"><p class="text-blue-100 text-xs">البحوث</p><p class="text-3xl font-black mt-1">${orders.filter(o=>o.service==='research').length}</p></div>
<div class="rounded-2xl p-5 text-white" style="background:linear-gradient(135deg,#f59e0b 0%,#d97706 100%)"><p class="text-amber-100 text-xs">التقارير</p><p class="text-3xl font-black mt-1">${orders.filter(o=>o.service==='report').length}</p></div>
<div class="rounded-2xl p-5 text-white" style="background:linear-gradient(135deg,#10b981 0%,#059669 100%)"><p class="text-emerald-100 text-xs">مشاريع التخرج</p><p class="text-3xl font-black mt-1">${orders.filter(o=>o.service==='graduation').length}</p></div>
<div class="rounded-2xl p-5 text-white" style="background:linear-gradient(135deg,#8b5cf6 0%,#7c3aed 100%)"><p class="text-violet-100 text-xs">الترجمة</p><p class="text-3xl font-black mt-1">${orders.filter(o=>o.service==='translation').length}</p></div>
</div>
<div class="rounded-2xl p-5 border" style="background:var(--bg-page);border-color:var(--border)">
<h4 class="font-bold text-sm mb-3" style="color:var(--text-main)">أداء المنصة</h4>
<div class="space-y-3">
<div>
<div class="flex justify-between text-xs mb-1"><span style="color:var(--text-muted)">معدل إكمال الطلبات</span><span class="font-bold" style="color:var(--text-main)">${orders.length?Math.round((orders.filter(o=>o.status==='completed').length/orders.length)*100):0}%</span></div>
<div class="w-full h-2 rounded-full overflow-hidden" style="background:var(--border)"><div class="h-full rounded-full" style="width:${orders.length?Math.round((orders.filter(o=>o.status==='completed').length/orders.length)*100):0}%;background:var(--primary)"></div></div>
</div>
<div>
<div class="flex justify-between text-xs mb-1"><span style="color:var(--text-muted)">معدل الدفع</span><span class="font-bold" style="color:var(--text-main)">${orders.filter(o=>o.status==='completed').length?Math.round((orders.filter(o=>o.paid).length/orders.filter(o=>o.status==='completed').length)*100):0}%</span></div>
<div class="w-full h-2 rounded-full overflow-hidden" style="background:var(--border)"><div class="h-full rounded-full" style="width:${orders.filter(o=>o.status==='completed').length?Math.round((orders.filter(o=>o.paid).length/orders.filter(o=>o.status==='completed').length)*100):0}%;background:var(--success)"></div></div>
</div>
</div>
</div>
</div>
</div>
</div>
`;

renderAdminOrders();
renderAdminServices();
renderAdminSubscribers();
renderAdminWelcomeMessages();
}


