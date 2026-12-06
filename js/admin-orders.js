// ===================== ADMIN ORDERS (PREVIEW IMAGE + LARGE FILE UPLOAD + LIVE CHATS + DELETE CHAT) =====================
let unsubscribeAdminChatsList = null;
let unsubscribeAdminChatModal = null;
let selectedFinalFile = null;
let selectedPreviewImgData = '';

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
${order.previewImage?'<span class="px-2 py-0.5 rounded-lg text-[10px] font-bold bg-blue-50 text-blue-600">📸 أُرسلت صورة</span>':''}
${order.fileName?`<span class="px-2 py-0.5 rounded-lg text-[10px] font-bold bg-violet-50 text-violet-600">📎 ${order.fileName}</span>`:''}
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
<button onclick="openAdminChat('${order.userId}')" class="flex-1 py-2 px-2 rounded-xl text-xs font-bold transition-all hover:opacity-80" style="background:rgba(59,130,246,0.05);color:#3b82f6">مراسلة العميل</button>
${order.status==='completed'?`<button onclick="showPreviewUploadModal('${order.id}')" class="flex-1 py-2 px-2 rounded-xl text-xs font-bold transition-all hover:opacity-80 bg-amber-50 text-amber-700">📸 صورة للاطمئنان</button>`:''}
${order.status==='completed'&&!order.paid?`<button onclick="markAsPaid('${order.id}')" class="flex-1 py-2 px-2 rounded-xl text-xs font-bold transition-all hover:opacity-80" style="background:rgba(16,185,129,0.05);color:#059669">تأكيد الدفع</button>`:''}
${order.status==='completed'&&order.paid?`<button onclick="uploadFile('${order.id}')" class="flex-1 py-2 px-2 rounded-xl text-xs font-bold transition-all hover:opacity-80" style="background:rgba(139,92,246,0.1);color:#7c3aed">📎 رفع الملف</button>`:''}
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

if(stepIndex===order.steps.length-1 && order.steps[stepIndex].done && !order.previewImage){
setTimeout(()=>showPreviewUploadModal(orderId),400);
}
}

// ===================== PREVIEW IMAGE FOR CUSTOMER REASSURANCE =====================
async function handlePreviewImgSelect(input){
if(input.files&&input.files[0]){
selectedPreviewImgData=await compressImageToBase64(input.files[0],800,0.8);
const prev=document.getElementById('orderPreviewImgEl');
if(prev){prev.src=selectedPreviewImgData;prev.classList.remove('hidden');}
}
}

function showPreviewUploadModal(orderId){
const order=orders.find(o=>o.id===orderId);
selectedPreviewImgData=order?.previewImage||'';
const modal=document.getElementById('modalOverlay');
const body=document.getElementById('modalBody');
document.getElementById('modalTitle').textContent='📸 إرسال صورة للاطمئنان للزبون';
modal.classList.remove('hidden');
modal.classList.add('flex');

body.innerHTML=`
<div class="space-y-4">
<p class="text-xs leading-relaxed" style="color:var(--text-muted)">ارفع لقطة شاشة من العمل المنجز لتظهر للزبون قبل تسديد كامل المبلغ:</p>
<label class="block border-2 border-dashed rounded-xl p-6 text-center hover:border-[var(--primary)] transition-colors cursor-pointer" style="border-color:var(--border)">
<input type="file" accept="image/*" class="hidden" onchange="handlePreviewImgSelect(this)">
<svg class="w-10 h-10 mx-auto mb-2" style="color:var(--text-muted)" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
<p class="text-sm font-bold" style="color:var(--text-main)">اضغط لاختيار صورة المعاينة</p>
</label>
<img id="orderPreviewImgEl" src="${selectedPreviewImgData}" class="${selectedPreviewImgData?'':'hidden'} w-full max-h-56 object-contain rounded-xl border" style="border-color:var(--border)">
<button onclick="confirmPreviewUpload('${orderId}')" class="w-full text-white py-3 rounded-xl font-bold text-sm shadow-lg" style="background:linear-gradient(135deg,var(--primary),var(--primary-light))">✅ إرسال الصورة للزبون</button>
</div>
`;
}

async function confirmPreviewUpload(orderId){
if(!selectedPreviewImgData){showToast('⚠️ اختر صورة أولاً');return;}
const order=orders.find(o=>o.id===orderId);
if(order)order.previewImage=selectedPreviewImgData;
try{
await fbDb.collection('orders').doc(orderId).update({previewImage:selectedPreviewImgData});
closeModal();
renderAdminOrders(document.getElementById('adminOrderFilter')?.value||'all');
showToast('📸 تم إرسال صورة الاطمئنان للزبون');
}catch(err){
console.error(err);
showToast('⚠️ تعذر إرسال الصورة');
}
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

// ===================== REAL LARGE FILE UPLOAD (PDF, DOCX, PPTX, IMAGES) =====================
function handleFinalFileSelect(input){
if(input.files&&input.files[0]){
selectedFinalFile=input.files[0];
const info=document.getElementById('selectedFileInfo');
if(info){
const sizeMB=(selectedFinalFile.size/(1024*1024)).toFixed(2);
info.textContent=`✅ ${selectedFinalFile.name} (${sizeMB} MB)`;
info.classList.remove('hidden');
}
}
}

function uploadFile(orderId){
selectedFinalFile=null;
const modal=document.getElementById('modalOverlay');
const body=document.getElementById('modalBody');
document.getElementById('modalTitle').textContent='رفع الملف النهائي للعميل';
modal.classList.remove('hidden');
modal.classList.add('flex');

body.innerHTML=`
<div class="space-y-4">
<label class="block border-2 border-dashed rounded-xl p-8 text-center hover:border-[var(--primary)] transition-colors cursor-pointer" style="border-color:var(--border)">
<input type="file" id="finalOrderFileInput" accept=".pdf,.doc,.docx,.ppt,.pptx,.zip,.rar,image/*" class="hidden" onchange="handleFinalFileSelect(this)">
<svg class="w-12 h-12 mx-auto mb-3" style="color:var(--text-muted)" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"/></svg>
<p class="text-sm font-bold" style="color:var(--text-main)">اضغط لاختيار الملف النهائي</p>
<p class="text-xs mt-1" style="color:var(--text-muted)">PDF, Word (DOCX), PowerPoint (PPTX), صور، ملفات كبيرة</p>
<p id="selectedFileInfo" class="hidden text-xs font-bold text-emerald-600 mt-3"></p>
</label>
<div id="uploadProgressWrap" class="hidden">
<div class="w-full h-2.5 rounded-full overflow-hidden" style="background:var(--border)">
<div id="uploadProgressBar" class="h-full bg-violet-600 transition-all" style="width:0%"></div>
</div>
<p id="uploadProgressText" class="text-xs text-center mt-1" style="color:var(--text-muted)">0%</p>
</div>
<button id="confirmUploadBtn" onclick="confirmUpload('${orderId}')" class="w-full text-white py-3.5 rounded-xl font-bold text-sm transition-all shadow-lg" style="background:linear-gradient(135deg,#7c3aed 0%,#6d28d9 100%)">✅ تأكيد ورفع الملف للعميل</button>
</div>
`;
}

async function confirmUpload(orderId){
if(!selectedFinalFile){showToast('⚠️ الرجاء اختيار ملف أولاً');return;}
const btn=document.getElementById('confirmUploadBtn');
const progWrap=document.getElementById('uploadProgressWrap');
const progBar=document.getElementById('uploadProgressBar');
const progText=document.getElementById('uploadProgressText');
if(btn){btn.disabled=true;btn.textContent='جاري الرفع...';}
if(progWrap)progWrap.classList.remove('hidden');

try{
const dataUrl=await new Promise((resolve,reject)=>{
const reader=new FileReader();
reader.onload=()=>resolve(reader.result);
reader.onerror=reject;
reader.readAsDataURL(selectedFinalFile);
});

const CHUNK_SIZE=500000;
const totalChunks=Math.ceil(dataUrl.length/CHUNK_SIZE);
const chunksCol=fbDb.collection('orders').doc(orderId).collection('chunks');

for(let i=0;i<totalChunks;i++){
const part=dataUrl.slice(i*CHUNK_SIZE,(i+1)*CHUNK_SIZE);
await chunksCol.doc(String(i).padStart(5,'0')).set({index:i,data:part});
const pct=Math.round(((i+1)/totalChunks)*100);
if(progBar)progBar.style.width=pct+'%';
if(progText)progText.textContent=pct+'%';
}

await fbDb.collection('orders').doc(orderId).update({
fileName:selectedFinalFile.name,
fileType:selectedFinalFile.type||'application/octet-stream',
fileSize:selectedFinalFile.size,
totalChunks:totalChunks,
downloadUrl:'firestore_chunks'
});

const order=orders.find(o=>o.id===orderId);
if(order){
order.fileName=selectedFinalFile.name;
order.totalChunks=totalChunks;
order.downloadUrl='firestore_chunks';
}

closeModal();
showToast('📤 تم رفع الملف بنجاح وإتاحته للعميل!');
renderAdminOrders(document.getElementById('adminOrderFilter')?.value||'all');
}catch(err){
console.error(err);
if(btn){btn.disabled=false;btn.textContent='✅ تأكيد ورفع الملف للعميل';}
showToast('⚠️ تعذر رفع الملف، تأكد من تحديث قواعد Firestore');
}
}

// ===================== LIVE ADMIN CHATS + DELETE CHAT =====================
function renderAdminChats(){
if(unsubscribeAdminChatsList){unsubscribeAdminChatsList();unsubscribeAdminChatsList=null;}
const container=document.getElementById('adminChatsList');
if(!container)return;

let firstChatsLoad=true;
const lastChatTimes={};

unsubscribeAdminChatsList=fbDb.collection('chats').orderBy('lastTime','desc').onSnapshot((snap)=>{
const box=document.getElementById('adminChatsList');
const chatTab=document.getElementById('admin-tab-chat');

let unreadTotal=0;
snap.docs.forEach(doc=>{
const c=doc.data();
if(c.unreadByAdmin)unreadTotal++;
if(!firstChatsLoad && c.unreadByAdmin && c.lastTime && lastChatTimes[doc.id]!==c.lastTime){
triggerSmartNotification('رسالة جديدة من '+(c.userName||'عميل'),c.lastMessage||'');
}
lastChatTimes[doc.id]=c.lastTime||0;
});
firstChatsLoad=false;

if(chatTab){
chatTab.innerHTML=unreadTotal>0?`💬 رسائل <span class="px-1.5 py-0.5 bg-red-500 text-white rounded-full text-[10px]">${unreadTotal}</span>`:'💬 رسائل';
}

if(!box)return;
if(snap.empty){
box.innerHTML='<p class="text-sm text-center py-8" style="color:var(--text-muted)">لا توجد رسائل من العملاء حتى الآن</p>';
return;
}
box.innerHTML=snap.docs.map(doc=>{
const c=doc.data();
const avatarEl=c.userAvatar
?`<img src="${c.userAvatar}" class="w-10 h-10 rounded-full object-cover flex-shrink-0">`
:`<div class="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style="background:rgba(30,58,95,0.1)"><span class="text-sm font-bold" style="color:var(--primary)">${(c.userName||'ع').charAt(0)}</span></div>`;
const timeStr=c.lastTime?new Date(c.lastTime).toLocaleTimeString('ar-IQ',{hour:'2-digit',minute:'2-digit'}):'';
return `
<div class="border rounded-2xl p-4 flex items-center gap-3 cursor-pointer hover:opacity-90 transition-all" style="background:var(--bg-card);border-color:var(--border)" onclick="openAdminChat('${doc.id}')">
${avatarEl}
<div class="flex-1 min-w-0">
<div class="flex items-center justify-between">
<p class="font-bold text-sm" style="color:var(--text-main)">${c.userName||'مستخدم'}</p>
<span class="text-[10px]" style="color:var(--text-muted)">${timeStr}</span>
</div>
<p class="text-xs truncate mt-0.5" style="color:var(--text-muted)">${c.lastMessage||''}</p>
${c.unreadByAdmin?'<span class="inline-block w-2 h-2 bg-red-500 rounded-full mt-1"></span>':''}
</div>
<button onclick="event.stopPropagation();deleteAdminChat('${doc.id}')" class="px-3 py-2 rounded-xl text-xs font-bold bg-red-50 text-red-600 hover:bg-red-100 flex-shrink-0">🗑️ حذف</button>
</div>
`;
}).join('');
},(err)=>{
console.error('Admin chats error:',err);
});
}

async function deleteAdminChat(userId){
if(!confirm('هل أنت متأكد من حذف هذه المحادثة وجميع رسائلها نهائياً؟'))return;
try{
const chatRef=fbDb.collection('chats').doc(userId);
const msgsSnap=await chatRef.collection('messages').get();
const deletes=msgsSnap.docs.map(d=>d.ref.delete());
await Promise.all(deletes);
await chatRef.delete();
showToast('🗑️ تم حذف المحادثة بنجاح');
}catch(err){
console.error(err);
showToast('⚠️ تعذر حذف المحادثة');
}
}

function openAdminChat(userId){
if(!userId){showToast('⚠️ لا يوجد معرف مستخدم');return;}
if(unsubscribeAdminChatModal){unsubscribeAdminChatModal();unsubscribeAdminChatModal=null;}

const sub=subscribers.find(s=>s.id===userId);
const modal=document.getElementById('modalOverlay');
const body=document.getElementById('modalBody');
document.getElementById('modalTitle').textContent='💬 محادثة '+(sub?.name||'العميل');
modal.classList.remove('hidden');
modal.classList.add('flex');

fbDb.collection('chats').doc(userId).update({unreadByAdmin:false}).catch(()=>{});

body.innerHTML=`
<div class="space-y-4">
<div id="adminChatThread" class="rounded-2xl p-4 h-72 overflow-y-auto space-y-3" style="background:var(--bg-page)">
<p class="text-xs text-center py-8" style="color:var(--text-muted)">جاري تحميل الرسائل...</p>
</div>
<div class="flex items-center gap-2">
<input type="text" id="adminChatInput" onkeydown="if(event.key==='Enter')sendAdminChatReply('${userId}')" class="flex-1 px-4 py-3 border rounded-xl focus:outline-none text-right text-sm" style="background:var(--bg-page);border-color:var(--border);color:var(--text-main)" placeholder="اكتب ردك للعميل...">
<button onclick="sendAdminChatReply('${userId}')" class="w-11 h-11 rounded-xl flex items-center justify-center hover:opacity-90 transition-all" style="background:var(--primary)">
<svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg>
</button>
</div>
</div>
`;

unsubscribeAdminChatModal=fbDb.collection('chats').doc(userId)
.collection('messages')
.orderBy('createdAt','asc')
.onSnapshot((snap)=>{
const thread=document.getElementById('adminChatThread');
if(!thread)return;
if(snap.empty){
thread.innerHTML='<p class="text-xs text-center py-8" style="color:var(--text-muted)">لا توجد رسائل بعد. ابدأ المحادثة مع العميل.</p>';
return;
}
thread.innerHTML=snap.docs.map(doc=>{
const m=doc.data();
const isAdminMsg=m.sender==='admin';
return `
<div class="flex flex-col ${isAdminMsg?'items-start':'items-end'}">
<div class="rounded-xl px-3 py-2 shadow-sm max-w-[80%]" style="${isAdminMsg?'background:var(--primary);color:white':'background:var(--bg-card);color:var(--text-main)'}">
<p class="text-xs">${m.text}</p>
</div>
<span class="text-[10px] mt-0.5" style="color:var(--text-muted)">${isAdminMsg?'أنت (الإدارة)':'العميل'} • ${m.timeLabel||''}</span>
</div>
`;
}).join('');
thread.scrollTop=thread.scrollHeight;
});
}

async function sendAdminChatReply(userId){
const input=document.getElementById('adminChatInput');
if(!input)return;
const text=input.value.trim();
if(!text)return;
input.value='';

const now=Date.now();
const timeLabel=new Date(now).toLocaleTimeString('ar-IQ',{hour:'2-digit',minute:'2-digit'});
const sub=subscribers.find(s=>s.id===userId);

try{
const chatRef=fbDb.collection('chats').doc(userId);
await chatRef.set({
userId,
userName:sub?.name||'عميل',
userPhone:sub?.phone||'',
userAvatar:sub?.avatar||null,
lastMessage:text,
lastTime:now,
unreadByAdmin:false,
unreadByUser:true
},{merge:true});

await chatRef.collection('messages').add({
sender:'admin',
text,
createdAt:now,
timeLabel
});
}catch(err){
console.error(err);
showToast('⚠️ تعذر إرسال الرد، تحقق من قواعد Firestore');
}
}
