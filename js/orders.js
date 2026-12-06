// ===================== ORDERS (PREVIEW IMAGE + REAL CHUNKED FILE DOWNLOAD) =====================
function renderOrders(container){
container.innerHTML=`
<div class="fade-in">
<h2 class="text-xl font-black mb-1" style="color:var(--text-main)">طلباتي</h2>
<p class="text-sm mb-6" style="color:var(--text-muted)">متابعة حالة طلباتك خطوة بخطوة</p>
${orders.length===0?`
<div class="text-center py-16">
<div class="w-20 h-20 rounded-2xl mx-auto mb-4 flex items-center justify-center" style="background:var(--border)">
<svg class="w-10 h-10" style="color:var(--text-muted)" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>
</div>
<p class="font-medium" style="color:var(--text-muted)">لا توجد طلبات حالياً</p>
<button onclick="navigateTo('newOrder')" class="mt-4 text-white px-6 py-2.5 rounded-xl font-bold text-sm" style="background:var(--primary)">طلب جديد</button>
</div>
`:`<div class="space-y-4">${orders.map(o=>renderOrderCard(o)).join('')}</div>`}
</div>
`;
}

function showOrderDetails(orderId){
const order=orders.find(o=>o.id===orderId);
if(!order)return;
const service=services.find(s=>s.id===order.service);
const modal=document.getElementById('modalOverlay');
const body=document.getElementById('modalBody');
document.getElementById('modalTitle').textContent='تفاصيل الطلب';
modal.classList.remove('hidden');
modal.classList.add('flex');

const isCompleted=order.status==='completed';
const isPaid=order.paid;

body.innerHTML=`
<div class="space-y-5">
<div class="rounded-2xl p-5 text-white" style="background:linear-gradient(135deg,var(--primary-dark) 0%,var(--primary) 100%)">
<div class="flex items-center justify-between mb-3">
<span class="text-xs font-mono" style="color:rgba(255,255,255,0.6)">${order.id}</span>
<span class="px-3 py-1 rounded-full text-xs font-bold ${isCompleted?'bg-emerald-500/20 text-emerald-300':'bg-amber-500/20 text-amber-300'}">
${isCompleted?'✓ مكتمل':'⏳ قيد التنفيذ'}
</span>
</div>
<h3 class="text-lg font-bold mb-1">${order.title}</h3>
<p class="text-sm" style="color:rgba(255,255,255,0.6)">${service?.title||''}</p>
</div>

<div>
<h4 class="font-bold text-sm mb-4" style="color:var(--text-main)">حالة الطلب</h4>
<div class="relative">
${order.steps.map((step,i)=>{
const isDone=step.done;
const isActive=!isDone&&(i===0||order.steps[i-1].done);
return `
<div class="flex items-start gap-4 ${i<order.steps.length-1?'pb-6':''}">
<div class="flex flex-col items-center">
<div class="step-circle w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${isDone?'completed':isActive?'active bg-white border-2':'bg-slate-100 border-2'}" style="${isDone||isActive?'':('border-color:var(--border);color:var(--text-muted)')}">
${isDone?'✓':i+1}
</div>
${i<order.steps.length-1?`<div class="w-0.5 h-full mt-1 ${isDone?'bg-[var(--primary)]':'bg-slate-200'}"></div>`:''}
</div>
<div class="pt-1.5 flex-1">
<p class="font-bold text-sm ${isDone?'text-slate-800':isActive?'text-[var(--primary)]':'text-slate-400'}">${step.label}</p>
${step.time?`<p class="text-xs mt-0.5" style="color:var(--text-muted)">${step.time}</p>`:''}
</div>
</div>
`;
}).join('')}
</div>
</div>

${order.previewImage?`
<div class="rounded-2xl p-4 border" style="background:rgba(59,130,246,0.05);border-color:rgba(59,130,246,0.18)">
<p class="font-bold text-sm mb-2" style="color:var(--primary)">📸 صورة للاطمئنان من الإدارة</p>
<img src="${order.previewImage}" class="w-full max-h-64 object-contain rounded-xl border bg-white" style="border-color:var(--border)">
<p class="text-[11px] mt-2" style="color:var(--text-muted)">تم إنجاز عملك — أكمل دفع المبلغ لتحميل الملف النهائي كاملاً.</p>
</div>
`:''}

<div class="rounded-2xl p-5 border" style="background:var(--bg-page);border-color:var(--border)">
<div class="flex items-center justify-between mb-3">
<span class="text-sm" style="color:var(--text-muted)">المبلغ الإجمالي</span>
<span class="text-2xl font-black" style="color:var(--text-main)">${order.price.toLocaleString()} <span class="text-sm font-normal" style="color:var(--text-muted)">${CURRENCY}</span></span>
</div>
<div class="w-full h-2 rounded-full overflow-hidden mb-4" style="background:var(--border)">
<div class="h-full ${isCompleted?'bg-emerald-500':'bg-amber-500'} rounded-full transition-all" style="width:${order.progress}%"></div>
</div>
<p class="text-xs text-center" style="color:var(--text-muted)">${order.progress}% مكتمل</p>
</div>

${isCompleted&&!isPaid?`
<div class="rounded-2xl p-5 border" style="background:rgba(245,158,11,0.05);border-color:rgba(245,158,11,0.15)">
<div class="flex items-center gap-3 mb-3">
<div class="w-10 h-10 rounded-xl flex items-center justify-center" style="background:rgba(245,158,11,0.1)">
<svg class="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"/></svg>
</div>
<div>
<p class="font-bold text-amber-800 text-sm">في انتظار الدفع</p>
<p class="text-xs text-amber-600">يرجى تسديد المبلغ لتحميل الملف</p>
</div>
</div>
<button onclick="showPayment('${order.id}')" class="w-full text-white py-3 rounded-xl font-bold text-sm transition-all shadow-lg" style="background:var(--accent)">💳 تسديد المبلغ ${order.price.toLocaleString()} ${CURRENCY}</button>
</div>
`:''}

${isCompleted&&isPaid?`
<div class="rounded-2xl p-5 border" style="background:rgba(16,185,129,0.05);border-color:rgba(16,185,129,0.15)">
<div class="flex items-center gap-3 mb-4">
<div class="w-10 h-10 rounded-xl flex items-center justify-center" style="background:rgba(16,185,129,0.1)">
<svg class="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
</div>
<div>
<p class="font-bold text-emerald-800 text-sm">تم الدفع بنجاح!</p>
<p class="text-xs text-emerald-600">${order.fileName?'الملف جاهز: '+order.fileName:'بانتظار رفع الملف النهائي من الإدارة'}</p>
</div>
</div>
${order.fileName?`
<button onclick="downloadFile('${order.id}')" class="download-btn w-full text-white py-4 rounded-2xl font-bold text-base transition-all flex items-center justify-center gap-3">
<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>
تحميل الملف الآن
</button>
`:'<p class="text-xs text-center text-slate-500">سيظهر زر التحميل فور رفع الإدارة للملف النهائي</p>'}
</div>
`:''}
</div>
`;
}

// ===================== PAYMENT =====================
function showPayment(orderId){
const order=orders.find(o=>o.id===orderId);
const modal=document.getElementById('modalOverlay');
const body=document.getElementById('modalBody');
document.getElementById('modalTitle').textContent='تسديد المبلغ';
modal.classList.remove('hidden');
modal.classList.add('flex');

body.innerHTML=`
<div class="space-y-5">
<div class="text-center">
<div class="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-3" style="background:rgba(245,158,11,0.1)">
<svg class="w-8 h-8 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"/></svg>
</div>
<h3 class="text-lg font-bold" style="color:var(--text-main)">تفاصيل الدفع</h3>
<p class="text-sm mt-1" style="color:var(--text-muted)">${order.title}</p>
</div>

<div class="rounded-2xl p-5 border" style="background:var(--bg-page);border-color:var(--border)">
<div class="flex items-center justify-between mb-2">
<span class="text-sm" style="color:var(--text-muted)">المبلغ</span>
<span class="text-2xl font-black" style="color:var(--text-main)">${order.price.toLocaleString()} <span class="text-sm font-normal" style="color:var(--text-muted)">${CURRENCY}</span></span>
</div>
<div class="flex items-center justify-between text-sm">
<span style="color:var(--text-muted)">رسوم الخدمة</span>
<span style="color:var(--text-main)">0 ${CURRENCY}</span>
</div>
<div class="border-t my-3" style="border-color:var(--border)"></div>
<div class="flex items-center justify-between">
<span class="font-bold" style="color:var(--text-main)">الإجمالي</span>
<span class="text-xl font-black" style="color:var(--primary)">${order.price.toLocaleString()} ${CURRENCY}</span>
</div>
</div>

<div>
<p class="text-sm font-bold mb-3" style="color:var(--text-main)">اختر طريقة الدفع</p>
<div class="space-y-2">
<label class="flex items-center gap-3 p-4 border-2 rounded-xl cursor-pointer" style="border-color:var(--primary);background:rgba(30,58,95,0.05)">
<input type="radio" name="payment" value="card" checked class="w-5 h-5" style="accent-color:var(--primary)">
<div class="flex-1">
<p class="font-bold text-sm" style="color:var(--text-main)">بطاقة ائتمانية</p>
<p class="text-xs" style="color:var(--text-muted)">Visa / MasterCard</p>
</div>
<div class="flex gap-1"><div class="w-8 h-5 bg-blue-600 rounded"></div><div class="w-8 h-5 bg-red-500 rounded"></div></div>
</label>
<label class="flex items-center gap-3 p-4 border-2 rounded-xl cursor-pointer hover:border-[var(--primary)] transition-all" style="border-color:var(--border)">
<input type="radio" name="payment" value="zaincash" class="w-5 h-5" style="accent-color:var(--primary)">
<div class="flex-1">
<p class="font-bold text-sm" style="color:var(--text-main)">ZainCash</p>
<p class="text-xs" style="color:var(--text-muted)">دفع إلكتروني عراقي</p>
</div>
</label>
<label class="flex items-center gap-3 p-4 border-2 rounded-xl cursor-pointer hover:border-[var(--primary)] transition-all" style="border-color:var(--border)">
<input type="radio" name="payment" value="fastpay" class="w-5 h-5" style="accent-color:var(--primary)">
<div class="flex-1">
<p class="font-bold text-sm" style="color:var(--text-main)">FastPay</p>
<p class="text-xs" style="color:var(--text-muted)">محفظة إلكترونية</p>
</div>
</label>
</div>
</div>

<div>
<label class="block text-sm font-bold mb-2" style="color:var(--text-main)">رقم البطاقة / الحساب</label>
<input type="text" class="input-field w-full px-4 py-3 border rounded-xl focus:outline-none text-right font-mono" style="background:var(--bg-page);border-color:var(--border);color:var(--text-main)" placeholder="xxxx xxxx xxxx xxxx">
</div>

<button onclick="processPayment('${order.id}')" class="w-full text-white py-4 rounded-2xl font-bold text-base transition-all shadow-lg hover:shadow-xl active:scale-[0.98]" style="background:linear-gradient(135deg,var(--primary) 0%,var(--primary-light) 100%)">
تأكيد الدفع ${order.price.toLocaleString()} ${CURRENCY}
</button>
</div>
`;
}

function processPayment(orderId){
const order=orders.find(o=>o.id===orderId);
if(!order)return;
const btn=document.querySelector('button[onclick^="processPayment"]');
if(btn){
btn.innerHTML='<svg class="animate-spin w-5 h-5 mx-auto" fill="none" viewBox="0 0 24 24"><circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle><path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path></svg>';
btn.disabled=true;
}
setTimeout(async ()=>{
order.paid=true;
await fbDb.collection('orders').doc(orderId).update({paid:true}).catch(()=>{});
if(currentUser?.uid){
await fbDb.collection('users').doc(currentUser.uid).update({
totalSpent:firebase.firestore.FieldValue.increment(order.price)
}).catch(()=>{});
}
closeModal();
showToast('✅ تم الدفع بنجاح!');
setTimeout(()=>{showCompletionNotification(orderId);},500);
},1500);
}

function showCompletionNotification(orderId){
const order=orders.find(o=>o.id===orderId);
const modal=document.getElementById('modalOverlay');
const body=document.getElementById('modalBody');
document.getElementById('modalTitle').textContent='🎉 تم الدفع بنجاح!';
modal.classList.remove('hidden');
modal.classList.add('flex');

for(let i=0;i<30;i++){
setTimeout(()=>{
const confetti=document.createElement('div');
confetti.className='confetti';
confetti.style.left=Math.random()*100+'vw';
confetti.style.background=['#1e3a5f','#f59e0b','#3b82f6','#8b5cf6','#10b981'][Math.floor(Math.random()*5)];
confetti.style.borderRadius=Math.random()>0.5?'50%':'0';
confetti.style.animationDelay=Math.random()*2+'s';
document.body.appendChild(confetti);
setTimeout(()=>confetti.remove(),3000);
},i*50);
}

body.innerHTML=`
<div class="space-y-6 text-center py-4">
<div class="w-24 h-24 mx-auto">
<svg class="checkmark-circle w-24 h-24" viewBox="0 0 52 52">
<circle class="checkmark-circle" cx="26" cy="26" r="25" fill="none"/>
<path class="checkmark-check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8"/>
</svg>
</div>
<div>
<h3 class="text-2xl font-black mb-2" style="color:var(--text-main)">تم تسديد المبلغ بنجاح!</h3>
<p style="color:var(--text-muted)">${order?.fileName?'الملف النهائي جاهز للتحميل الآن.':'سيتم رفع الملف النهائي لك من الإدارة خلال لحظات.'}</p>
</div>
${order?.fileName?`
<button onclick="downloadFile('${orderId}')" class="download-btn w-full text-white py-4 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-3">
<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>
تحميل الملف الآن
</button>
`:''}
<button onclick="closeModal();navigateTo('orders');" class="text-sm font-medium hover:opacity-80" style="color:var(--text-muted)">العودة للطلبات</button>
</div>
`;
}

async function downloadFile(orderId){
const order=orders.find(o=>o.id===orderId);
if(!order||!order.fileName){
showToast('⚠️ لم يتم رفع الملف بعد من الإدارة');
return;
}
showToast('📥 جاري تجهيز وتحميل الملف...');
try{
const snap=await fbDb.collection('orders').doc(orderId).collection('chunks').orderBy('index','asc').get();
if(snap.empty){
showToast('⚠️ تعذر العثور على أجزاء الملف');
return;
}
const fullDataUrl=snap.docs.map(d=>d.data().data).join('');
const a=document.createElement('a');
a.href=fullDataUrl;
a.download=order.fileName;
document.body.appendChild(a);
a.click();
a.remove();
showToast('✅ تم تحميل الملف بنجاح!');
}catch(err){
console.error(err);
showToast('⚠️ حدث خطأ أثناء التحميل');
}
}
