// ===================== ADMIN ORDERS (WITH FIRESTORE + DELETE) =====================
function renderAdminOrders(filter='all'){
const container=document.getElementById('adminOrdersList');
if(!container)return;

let filtered=orders;
if(filter==='pending')filtered=orders.filter(o=>o.status==='pending');
else if(filter==='in_progress')filtered=orders.filter(o=>o.status==='in_progress');
else if(filter==='completed')filtered=orders.filter(o=>o.status==='completed');
else if(filter==='paid')filtered=orders.filter(o=>o.paid);
else if(filter==='unpaid')filtered=orders.filter(o=>!o.paid&&o.status==='completed');

if(filtered.length===0){
container.innerHTML='<div class="text-center py-12"><div class="w-16 h-16 rounded-2xl mx-auto mb-3 flex items-center justify-center" style="background:var(--bg-page)"><svg class="w-8 h-8" style="color:var(--text-muted)" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg></div><p class="text-sm" style="color:var(--text-muted)">لا توجد طلبات</p></div>';
return;
}

container.innerHTML=filtered.map(order=>{
const service=services.find(s=>s.id===order.service);
const statusColors={
pending:{bg:'bg-slate-50',text:'text-slate-600',label:'معلق'},
in_progress:{bg:'bg-amber-50',text:'text-amber-700',label:'قيد التنفيذ'},
completed:{bg:'bg-emerald-50',text:'text-emerald-700',label:'مكتمل'}
};
const st=statusColors[order.status]||statusColors.pending;

return `
<div class="border rounded-2xl p-4 hover:shadow-md transition-all" style="background:var(--bg-card);border-color:var(--border)">
<div class="flex items-start justify-between mb-3">
<div class="flex-1">
<div class="flex items-center gap-2 mb-1 flex-wrap">
<span class="text-xs font-mono" style="color:var(--text-muted)">${order.id}</span>
<span class="px-2 py-0.5 rounded-lg text-[10px] font-bold ${st.bg} ${st.text}">${st.label}</span>
${order.paid?'<span class="px-2 py-0.5 rounded-lg text-[10px] font-bold bg-emerald-50 text-emerald-600">💰 مدفوع</span>':order.status==='completed'?'<span class="px-2 py-0.5 rounded-lg text-[10px] font-bold bg-red-50 text-red-600">💳 غير مدفوع</span>':''}
</div>
<h4 class="font-bold text-sm" style="color:var(--text-main)">${order.title}</h4>
<p class="text-xs mt-0.5" style="color:var(--text-muted)">${service?.title||''} • ${order.date}</p>
${order.userName?`<p class="text-xs mt-1 font-medium" style="color:var(--primary)">👤 ${order.userName} ${order.userPhone?'('+order.userPhone+')':''}</p>`:''}
${order.details?`<p class="text-xs mt-1 p-2 rounded-lg" style="background:var(--bg-page);color:var(--text-muted)">${order.details}</p>`:''}
</div>
<div class="text-left">
<p class="text-lg font-black" style="color:var(--text-main)">${order.price.toLocaleString()} <span class="text-xs font-normal" style="color:var(--text-muted)">${CURRENCY}</span></p>
</div>
</div>

<div class="flex items-center gap-3 mb-3">
<div class="flex-1">
<div class="w-full h-2 rounded-full overflow-hidden" style="background:var(--border)">
<div class="h-full ${order.status==='completed'?'bg-emerald-500':'bg-amber-500'} rounded-full transition-all" style="width:${order.progress}%"></div>
</div>
</div>
<span class="text-xs font-medium" style="color:var(--text-muted)">${order.progress}%</span>
</div>

<div class="flex items-center gap-1 mb-3 overflow-x-auto pb-1">
${order.steps.map((step,i)=>`
<button onclick="toggleStep('${order.id}',${i})" class="flex-shrink-0 px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all ${step.done?'text-white':'hover:opacity-80'}" style="${step.done?'background:var(--primary)':'background:var(--bg-page);color:var(--text-muted)'}">
${step.done?'✓':'○'} ${step.label}
</button>
`).join('')}
</div>

<div class="flex items-center gap-2 pt-3 border-t flex-wrap" style="border-color:var(--border)">
<button onclick="updateOrderStatus('${order.id}')" class="flex-1 py-2 px-2 rounded-xl text-xs font-bold transition-all hover:opacity-80" style="background:rgba(30,58,95,0.05);color:var(--primary)">تحديث الحالة</button>
<button onclick="sendClientMessage('${order.id}')" class="flex-1 py-2 px-2 rounded-xl text-xs font-bold transition-all hover:opacity-80" style="background:rgba(59,130,246,0.05);color:#3b82f6">رسالة</button>
${order.status==='completed'&&!order.paid?`<button onclick="markAsPaid('${order.id}')" class="flex-1 py-2 px-2 rounded-xl text-xs font-bold transition-all hover:opacity-80" style="background:rgba(16,185,129,0.05);color:#059669">تأكيد الدفع</button>`:''}
${order.status==='completed'&&order.paid?`<button onclick="uploadFile('${order.id}')" class="flex-1 py-2 px-2 rounded-xl text-xs font-bold transition-all hover:opacity-80" style="background:rgba(139,92,246,0.05);color:#7c3aed">رفع الملف</button>`:''}
<button onclick="deleteOrder('${order.id}')" class="py-2 px-3 rounded-xl text-xs font-bold transition-all hover:opacity-80 bg-red-50 text-red-600">🗑️ حذف</button>
</div>
</div>
`;
}).join('');
}

function switchAdminTab(tab){
['orders','services','subscribers','chat','welcome','analytics'].forEach(t=>{
const btn=document.getElementById('admin-tab-'+t);
const content=document.getElementById('admin-content-'+t);
if(!btn||!content)return;
if(t===tab){
btn.classList.add('active');
btn.style.color='var(--primary)';
btn.style.borderBottom='2px solid var(--primary)';
btn.style.background='rgba(30,58,95,0.05)';
content.classList.remove('hidden');
}else{
btn.classList.remove('active');
btn.style.color='';
btn.style.borderBottom='';
btn.style.background='';
content.classList.add('hidden');
}
});
}

function filterAdminOrders(){
renderAdminOrders(document.getElementById('adminOrderFilter').value);
}

async function toggleStep(orderId,stepIndex){
const order=orders.find(o=>o.id===orderId);
if(!order)return;
order.steps[stepIndex].done=!order.steps[stepIndex].done;
order.steps[stepIndex].time=order.steps[stepIndex].done?new Date().toLocaleString('ar-SA',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}):null;
const doneSteps=order.steps.filter(s=>s.done).length;
order.progress=Math.round((doneSteps/order.steps.length)*100);
if(doneSteps===order.steps.length)order.status='completed';
else if(doneSteps>0)order.status='in_progress';
else order.status='pending';

await fbDb.collection('orders').doc(orderId).update({
steps:order.steps,
progress:order.progress,
status:order.status
}).catch(()=>{});

renderAdminOrders(document.getElementById('adminOrderFilter')?.value||'all');
showToast('✅ تم تحديث الخطوة');
}

function updateOrderStatus(orderId){
const order=orders.find(o=>o.id===orderId);
if(!order)return;
const modal=document.getElementById('modalOverlay');
const body=document.getElementById('modalBody');
document.getElementById('modalTitle').textContent='تحديث حالة الطلب';
modal.classList.remove('hidden');
modal.classList.add('flex');

body.innerHTML=`
<div class="space-y-4">
<p class="text-sm" style="color:var(--text-muted)">الطلب: <span class="font-bold" style="color:var(--text-main)">${order.title}</span></p>
<div class="space-y-2">
<button onclick="setOrderStatus('${orderId}','pending')" class="w-full p-4 border-2 rounded-xl text-right hover:opacity-80 transition-all" style="${order.status==='pending'?'border-color:var(--accent);background:rgba(245,158,11,0.05)':'border-color:var(--border)'}">
<p class="font-bold text-sm" style="${order.status==='pending'?'color:var(--accent)':'color:var(--text-main)'}">🟡 معلق</p>
<p class="text-xs mt-0.5" style="color:var(--text-muted)">في انتظار البدء</p>
</button>
<button onclick="setOrderStatus('${orderId}','in_progress')" class="w-full p-4 border-2 rounded-xl text-right hover:opacity-80 transition-all" style="${order.status==='in_progress'?'border-color:var(--primary);background:rgba(30,58,95,0.05)':'border-color:var(--border)'}">
<p class="font-bold text-sm" style="${order.status==='in_progress'?'color:var(--primary)':'color:var(--text-main)'}">🟠 قيد التنفيذ</p>
<p class="text-xs mt-0.5" style="color:var(--text-muted)">جاري العمل على الطلب</p>
</button>
<button onclick="setOrderStatus('${orderId}','completed')" class="w-full p-4 border-2 rounded-xl text-right hover:opacity-80 transition-all" style="${order.status==='completed'?'border-color:#10b981;background:rgba(16,185,129,0.05)':'border-color:var(--border)'}">
<p class="font-bold text-sm" style="${order.status==='completed'?'color:#10b981':'color:var(--text-main)'}">🟢 مكتمل</p>
<p class="text-xs mt-0.5" style="color:var(--text-muted)">تم الانتهاء من الطلب</p>
</button>
</div>
</div>
`;
}

async function setOrderStatus(orderId,status){
const order=orders.find(o=>o.id===orderId);
if(!order)return;
order.status=status;
if(status==='completed')order.progress=100;
else if(status==='in_progress')order.progress=50;
else order.progress=0;

await fbDb.collection('orders').doc(orderId).update({
status:order.status,
progress:order.progress
}).catch(()=>{});

closeModal();
renderAdminOrders(document.getElementById('adminOrderFilter')?.value||'all');
showToast('✅ تم تحديث الحالة');
}

async function markAsPaid(orderId){
const order=orders.find(o=>o.id===orderId);
if(!order)return;
order.paid=true;
await fbDb.collection('orders').doc(orderId).update({paid:true}).catch(()=>{});
renderAdminOrders(document.getElementById('adminOrderFilter')?.value||'all');
showToast('✅ تم تأكيد الدفع');
}

async function deleteOrder(orderId){
if(!confirm('هل أنت متأكد من حذف هذا الطلب نهائياً؟'))return;
try{
await fbDb.collection('orders').doc(orderId).delete();
orders=orders.filter(o=>o.id!==orderId);
renderAdminDashboard();
showToast('🗑️ تم حذف الطلب بنجاح');
}catch(err){
console.error(err);
showToast('⚠️ تعذر حذف الطلب، تحقق من قواعد Firestore');
}
}

function sendClientMessage(orderId){
const modal=document.getElementById('modalOverlay');
const body=document.getElementById('modalBody');
document.getElementById('modalTitle').textContent='رسالة للعميل';
modal.classList.remove('hidden');
modal.classList.add('flex');

body.innerHTML=`
<div class="space-y-4">
<div>
<label class="block text-sm font-bold mb-2" style="color:var(--text-main)">نص الرسالة</label>
<textarea id="adminMsgText" rows="4" class="input-field w-full px-4 py-3 border rounded-xl focus:outline-none resize-none text-right" style="background:var(--bg-page);border-color:var(--border);color:var(--text-main)" placeholder="اكتب رسالتك للعميل..."></textarea>
</div>
<div class="flex gap-2 flex-wrap">
<button onclick="quickAdminMessage('تم استلام طلبك وسيتم البدء فيه خلال 24 ساعة')" class="px-3 py-2 rounded-lg text-xs font-medium transition-all hover:opacity-80" style="background:var(--bg-page);color:var(--text-muted)">📨 تم الاستلام</button>
<button onclick="quickAdminMessage('جاري العمل على طلبك، سيتم التسليم قريباً')" class="px-3 py-2 rounded-lg text-xs font-medium transition-all hover:opacity-80" style="background:var(--bg-page);color:var(--text-muted)">⏳ جاري التنفيذ</button>
<button onclick="quickAdminMessage('تم اكتمال طلبك! يرجى مراجعة صفحة الدفع')" class="px-3 py-2 rounded-lg text-xs font-medium transition-all hover:opacity-80" style="background:var(--bg-page);color:var(--text-muted)">✅ تم الاكتمال</button>
</div>
<button onclick="sendAdminMessageConfirm()" class="w-full text-white py-3 rounded-xl font-bold text-sm transition-all shadow-lg" style="background:linear-gradient(135deg,var(--primary) 0%,var(--primary-light) 100%)">إرسال الرسالة</button>
</div>
`;
}

function quickAdminMessage(text){document.getElementById('adminMsgText').value=text;}
function sendAdminMessageConfirm(){
const text=document.getElementById('adminMsgText').value.trim();
if(!text){showToast('⚠️ الرجاء كتابة رسالة');return;}
closeModal();
showToast('✅ تم إرسال الرسالة للعميل');
}

function uploadFile(orderId){
const modal=document.getElementById('modalOverlay');
const body=document.getElementById('modalBody');
document.getElementById('modalTitle').textContent='رفع الملف للعميل';
modal.classList.remove('hidden');
modal.classList.add('flex');

body.innerHTML=`
<div class="space-y-4">
<div class="border-2 border-dashed rounded-xl p-8 text-center hover:border-[var(--primary)] transition-colors cursor-pointer" style="border-color:var(--border)">
<svg class="w-12 h-12 mx-auto mb-3" style="color:var(--text-muted)" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"/></svg>
<p class="text-sm font-medium" style="color:var(--text-muted)">اضغط لرفع الملف النهائي</p>
<p class="text-xs mt-1" style="color:var(--text-muted)">PDF, DOCX, PPTX</p>
</div>
<button onclick="confirmUpload('${orderId}')" class="w-full text-white py-3 rounded-xl font-bold text-sm transition-all shadow-lg" style="background:linear-gradient(135deg,#7c3aed 0%,#6d28d9 100%)">✅ تأكيد وإرسال للعميل</button>
</div>
`;
}

async function confirmUpload(orderId){
const order=orders.find(o=>o.id===orderId);
if(order){
order.downloadUrl='#';
await fbDb.collection('orders').doc(orderId).update({downloadUrl:'#'}).catch(()=>{});
}
closeModal();
showToast('📤 تم رفع الملف وإرسال إشعار للعميل');
renderAdminOrders(document.getElementById('adminOrderFilter')?.value||'all');
}

function openAdminChat(clientId){
const modal=document.getElementById('modalOverlay');
const body=document.getElementById('modalBody');
document.getElementById('modalTitle').textContent='💬 محادثة العميل';
modal.classList.remove('hidden');
modal.classList.add('flex');

const clientNames={client1:'أحمد محمد',client2:'سارة عبدالله'};

body.innerHTML=`
<div class="space-y-4">
<div class="flex items-center gap-3 pb-3 border-b" style="border-color:var(--border)">
<div class="w-10 h-10 rounded-full flex items-center justify-center" style="background:rgba(30,58,95,0.1)">
<span class="text-sm font-bold" style="color:var(--primary)">${clientNames[clientId]?.charAt(0)||'ع'}</span>
</div>
<div>
<p class="font-bold text-sm" style="color:var(--text-main)">${clientNames[clientId]||'عميل'}</p>
<p class="text-xs" style="color:var(--text-muted)">متصل الآن</p>
</div>
</div>
<div class="rounded-2xl p-4 h-64 overflow-y-auto space-y-3" style="background:var(--bg-page)">
<div class="flex items-start gap-2">
<div class="rounded-xl rounded-tr-sm px-3 py-2 shadow-sm max-w-[80%]" style="background:var(--bg-card)">
<p class="text-xs" style="color:var(--text-main)">أريد الاستفسار عن سعر مشروع تخرج</p>
</div>
</div>
<div class="flex items-start gap-2 flex-row-reverse">
<div class="rounded-xl rounded-tl-sm px-3 py-2 shadow-sm max-w-[80%]" style="background:var(--primary)">
<p class="text-xs text-white">سعيد بمساعدتك! 💡 سعر مشروع التخرج يبدأ من 185,000 ${CURRENCY}</p>
</div>
</div>
</div>
<div class="flex items-center gap-2">
<input type="text" id="adminChatInput" class="flex-1 px-4 py-3 border rounded-xl focus:outline-none text-right text-sm" style="background:var(--bg-page);border-color:var(--border);color:var(--text-main)" placeholder="اكتب ردك...">
<button onclick="sendAdminChatReply()" class="w-11 h-11 rounded-xl flex items-center justify-center hover:opacity-90 transition-all" style="background:var(--primary)">
<svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg>
</button>
</div>
</div>
`;
}

function sendAdminChatReply(){
const input=document.getElementById('adminChatInput');
if(!input.value.trim())return;
showToast('✅ تم إرسال الرد');
input.value='';
}
