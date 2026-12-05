// ===================== ADMIN SUBSCRIBERS =====================
function renderAdminSubscribers(){
const container=document.getElementById('adminSubscribersList');
if(!container)return;

if(subscribers.length===0){
container.innerHTML='<div class="text-center py-12"><p class="text-sm" style="color:var(--text-muted)">لا يوجد مشتركين</p></div>';
return;
}

container.innerHTML=subscribers.map(sub=>`
<div class="border rounded-2xl p-4 hover:shadow-md transition-all" style="background:var(--bg-card);border-color:var(--border)">
<div class="flex items-start justify-between mb-3">
<div class="flex items-center gap-3">
<div class="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style="background:linear-gradient(135deg,var(--primary) 0%,var(--primary-light) 100%)">
<span class="text-sm font-bold text-white">${sub.name.charAt(0)}</span>
</div>
<div>
<h4 class="font-bold text-sm" style="color:var(--text-main)">${sub.name}</h4>
<p class="text-xs" style="color:var(--text-muted)">${sub.phone} • ${sub.email}</p>
<p class="text-[10px] mt-0.5" style="color:var(--text-muted)">انضم: ${sub.joinDate}</p>
</div>
</div>
<span class="px-2 py-0.5 rounded-lg text-[10px] font-bold ${sub.status==='active'?'bg-emerald-50 text-emerald-600':'bg-red-50 text-red-600'}">${sub.status==='active'?'✓ نشط':'✗ معطل'}</span>
</div>
<div class="flex items-center gap-4 text-xs mb-3">
<span style="color:var(--text-muted)"><strong style="color:var(--text-main)">${sub.orders}</strong> طلب</span>
<span style="color:var(--text-muted)"><strong style="color:var(--text-main)">${sub.totalSpent.toLocaleString()}</strong> ${CURRENCY}</span>
</div>
<div class="flex items-center gap-2 pt-3 border-t" style="border-color:var(--border)">
<button onclick="editSubscriber(${sub.id})" class="flex-1 py-2 rounded-xl text-xs font-bold transition-all hover:opacity-80" style="background:rgba(30,58,95,0.05);color:var(--primary)">تعديل</button>
<button onclick="sendSubscriberMessage(${sub.id})" class="flex-1 py-2 rounded-xl text-xs font-bold transition-all hover:opacity-80" style="background:rgba(59,130,246,0.05);color:#3b82f6">رسالة</button>
<button onclick="toggleSubscriberStatus(${sub.id})" class="flex-1 py-2 rounded-xl text-xs font-bold transition-all hover:opacity-80 ${sub.status==='active'?'bg-red-50 text-red-600':'bg-emerald-50 text-emerald-600'}">${sub.status==='active'?'حظر':'تفعيل'}</button>
</div>
</div>
`).join('');
}

function editSubscriber(id){
const sub=subscribers.find(s=>s.id===id);
if(!sub)return;
const modal=document.getElementById('modalOverlay');
const body=document.getElementById('modalBody');
document.getElementById('modalTitle').textContent='✏️ تعديل مشترك';
modal.classList.remove('hidden');
modal.classList.add('flex');

body.innerHTML=`
<div class="space-y-4">
<div>
<label class="block text-sm font-bold mb-2" style="color:var(--text-main)">الاسم</label>
<input type="text" id="editSubName" value="${sub.name}" class="input-field w-full px-4 py-3 border rounded-xl focus:outline-none text-right" style="background:var(--bg-page);border-color:var(--border);color:var(--text-main)">
</div>
<div>
<label class="block text-sm font-bold mb-2" style="color:var(--text-main)">رقم الهاتف</label>
<input type="tel" id="editSubPhone" value="${sub.phone}" class="input-field w-full px-4 py-3 border rounded-xl focus:outline-none text-right" style="background:var(--bg-page);border-color:var(--border);color:var(--text-main)">
</div>
<div>
<label class="block text-sm font-bold mb-2" style="color:var(--text-main)">البريد الإلكتروني</label>
<input type="email" id="editSubEmail" value="${sub.email}" class="input-field w-full px-4 py-3 border rounded-xl focus:outline-none text-right" style="background:var(--bg-page);border-color:var(--border);color:var(--text-main)">
</div>
<button onclick="saveSubscriberEdit(${id})" class="w-full text-white py-3 rounded-xl font-bold text-base transition-all shadow-lg" style="background:linear-gradient(135deg,var(--primary) 0%,var(--primary-light) 100%)">حفظ التغييرات</button>
</div>
`;
}

function saveSubscriberEdit(id){
const sub=subscribers.find(s=>s.id===id);
if(!sub)return;
sub.name=document.getElementById('editSubName').value.trim();
sub.phone=document.getElementById('editSubPhone').value.trim();
sub.email=document.getElementById('editSubEmail').value.trim();
closeModal();
renderAdminSubscribers();
showToast('✅ تم تحديث بيانات المشترك');
}

function sendSubscriberMessage(id){
const sub=subscribers.find(s=>s.id===id);
if(!sub)return;
const modal=document.getElementById('modalOverlay');
const body=document.getElementById('modalBody');
document.getElementById('modalTitle').textContent='📩 رسالة لـ '+sub.name;
modal.classList.remove('hidden');
modal.classList.add('flex');

body.innerHTML=`
<div class="space-y-4">
<div class="flex items-center gap-3 pb-3 border-b" style="border-color:var(--border)">
<div class="w-10 h-10 rounded-full flex items-center justify-center" style="background:linear-gradient(135deg,var(--primary) 0%,var(--primary-light) 100%)">
<span class="text-sm font-bold text-white">${sub.name.charAt(0)}</span>
</div>
<div>
<p class="font-bold text-sm" style="color:var(--text-main)">${sub.name}</p>
<p class="text-xs" style="color:var(--text-muted)">${sub.phone}</p>
</div>
</div>
<div>
<label class="block text-sm font-bold mb-2" style="color:var(--text-main)">نص الرسالة</label>
<textarea id="subMsgText" rows="4" class="input-field w-full px-4 py-3 border rounded-xl focus:outline-none resize-none text-right" style="background:var(--bg-page);border-color:var(--border);color:var(--text-main)" placeholder="اكتب رسالتك..."></textarea>
</div>
<div class="flex gap-2 flex-wrap">
<button onclick="quickSubMessage('مرحباً! شكراً لثقتك بـ TECHNOLEARN')" class="px-3 py-2 rounded-lg text-xs font-medium transition-all hover:opacity-80" style="background:var(--bg-page);color:var(--text-muted)">👋 ترحيب</button>
<button onclick="quickSubMessage('طلبك قيد التنفيذ وسيتم التسليم قريباً')" class="px-3 py-2 rounded-lg text-xs font-medium transition-all hover:opacity-80" style="background:var(--bg-page);color:var(--text-muted)">⏳ تحديث</button>
<button onclick="quickSubMessage('تم اكتمال طلبك! يرجى مراجعة صفحة الدفع')" class="px-3 py-2 rounded-lg text-xs font-medium transition-all hover:opacity-80" style="background:var(--bg-page);color:var(--text-muted)">✅ اكتمال</button>
</div>
<button onclick="sendSubMessageConfirm(${id})" class="w-full text-white py-3 rounded-xl font-bold text-sm transition-all shadow-lg" style="background:linear-gradient(135deg,var(--primary) 0%,var(--primary-light) 100%)">إرسال الرسالة</button>
</div>
`;
}

function quickSubMessage(text){document.getElementById('subMsgText').value=text;}
function sendSubMessageConfirm(id){
const text=document.getElementById('subMsgText').value.trim();
if(!text){showToast('⚠️ الرجاء كتابة رسالة');return;}
closeModal();
showToast('✅ تم إرسال الرسالة للمشترك');
}

function toggleSubscriberStatus(id){
const sub=subscribers.find(s=>s.id===id);
if(!sub)return;
sub.status=sub.status==='active'?'inactive':'active';
renderAdminSubscribers();
showToast(sub.status==='active'?'✅ تم تفعيل المشترك':'🚫 تم حظر المشترك');
}

