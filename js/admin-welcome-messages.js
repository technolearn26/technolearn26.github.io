// ===================== ADMIN WELCOME MESSAGES (SYNCED WITH FIRESTORE) =====================
function renderAdminWelcomeMessages(){
const container=document.getElementById('adminWelcomeList');
if(!container)return;

container.innerHTML=welcomeMessages.map((msg,i)=>`
<div class="border rounded-2xl p-4" style="background:var(--bg-card);border-color:var(--border)">
<div class="flex items-start justify-between mb-2">
<div class="flex items-center gap-2">
<h4 class="font-bold text-sm" style="color:var(--text-main)">${msg.title}</h4>
${msg.active?'<span class="px-2 py-0.5 rounded-lg text-[10px] font-bold bg-emerald-50 text-emerald-600">نشط</span>':'<span class="px-2 py-0.5 rounded-lg text-[10px] font-bold bg-slate-100 text-slate-500">معطل</span>'}
</div>
<div class="flex gap-1">
<button onclick="editWelcomeMessage(${i})" class="w-8 h-8 rounded-lg flex items-center justify-center hover:opacity-80 transition-all" style="background:rgba(30,58,95,0.05)">
<svg class="w-4 h-4" style="color:var(--primary)" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
</button>
<button onclick="toggleWelcomeMessage(${i})" class="w-8 h-8 rounded-lg flex items-center justify-center hover:opacity-80 transition-all ${msg.active?'bg-emerald-50':'bg-slate-100'}">
<svg class="w-4 h-4 ${msg.active?'text-emerald-600':'text-slate-400'}" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
</button>
<button onclick="deleteWelcomeMessage(${i})" class="w-8 h-8 rounded-lg flex items-center justify-center hover:opacity-80 transition-all" style="background:rgba(220,38,38,0.05)">
<svg class="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
</button>
</div>
</div>
<p class="text-xs leading-relaxed" style="color:var(--text-muted)">${msg.content}</p>
</div>
`).join('');
}

function showAddWelcomeMessage(){
const modal=document.getElementById('modalOverlay');
const body=document.getElementById('modalBody');
document.getElementById('modalTitle').textContent='➕ رسالة ترحيب جديدة';
modal.classList.remove('hidden');
modal.classList.add('flex');

body.innerHTML=`
<div class="space-y-4">
<div>
<label class="block text-sm font-bold mb-2" style="color:var(--text-main)">عنوان الرسالة</label>
<input type="text" id="newWelcomeTitle" class="input-field w-full px-4 py-3 border rounded-xl focus:outline-none text-right" style="background:var(--bg-page);border-color:var(--border);color:var(--text-main)" placeholder="مثال: ترحيب عام">
</div>
<div>
<label class="block text-sm font-bold mb-2" style="color:var(--text-main)">نص الرسالة</label>
<textarea id="newWelcomeContent" rows="4" class="input-field w-full px-4 py-3 border rounded-xl focus:outline-none resize-none text-right" style="background:var(--bg-page);border-color:var(--border);color:var(--text-main)" placeholder="اكتب نص رسالة الترحيب..."></textarea>
</div>
<label class="flex items-center gap-2 cursor-pointer">
<input type="checkbox" id="newWelcomeActive" class="w-5 h-5" style="accent-color:var(--primary)" checked>
<span class="text-sm" style="color:var(--text-main)">تفعيل الرسالة مباشرة</span>
</label>
<button onclick="addWelcomeMessage()" class="w-full text-white py-3 rounded-xl font-bold text-base transition-all shadow-lg" style="background:linear-gradient(135deg,var(--primary) 0%,var(--primary-light) 100%)">إضافة الرسالة</button>
</div>
`;
}

async function addWelcomeMessage(){
const title=document.getElementById('newWelcomeTitle').value.trim();
const content=document.getElementById('newWelcomeContent').value.trim();
const active=document.getElementById('newWelcomeActive').checked;
if(!title||!content){showToast('⚠️ الرجاء تعبئة جميع الحقول');return;}
welcomeMessages.push({id:Date.now(),title,content,active});
await saveAppSettings();
closeModal();
renderAdminWelcomeMessages();
showToast('✅ تم إضافة رسالة الترحيب');
}

function editWelcomeMessage(index){
const msg=welcomeMessages[index];
const modal=document.getElementById('modalOverlay');
const body=document.getElementById('modalBody');
document.getElementById('modalTitle').textContent='✏️ تعديل رسالة';
modal.classList.remove('hidden');
modal.classList.add('flex');

body.innerHTML=`
<div class="space-y-4">
<div>
<label class="block text-sm font-bold mb-2" style="color:var(--text-main)">عنوان الرسالة</label>
<input type="text" id="editWelcomeTitle" value="${msg.title}" class="input-field w-full px-4 py-3 border rounded-xl focus:outline-none text-right" style="background:var(--bg-page);border-color:var(--border);color:var(--text-main)">
</div>
<div>
<label class="block text-sm font-bold mb-2" style="color:var(--text-main)">نص الرسالة</label>
<textarea id="editWelcomeContent" rows="4" class="input-field w-full px-4 py-3 border rounded-xl focus:outline-none resize-none text-right" style="background:var(--bg-page);border-color:var(--border);color:var(--text-main)">${msg.content}</textarea>
</div>
<button onclick="saveWelcomeEdit(${index})" class="w-full text-white py-3 rounded-xl font-bold text-base transition-all shadow-lg" style="background:linear-gradient(135deg,var(--primary) 0%,var(--primary-light) 100%)">حفظ التغييرات</button>
</div>
`;
}

async function saveWelcomeEdit(index){
welcomeMessages[index].title=document.getElementById('editWelcomeTitle').value.trim();
welcomeMessages[index].content=document.getElementById('editWelcomeContent').value.trim();
await saveAppSettings();
closeModal();
renderAdminWelcomeMessages();
showToast('✅ تم تحديث الرسالة');
}

async function toggleWelcomeMessage(index){
welcomeMessages[index].active=!welcomeMessages[index].active;
await saveAppSettings();
renderAdminWelcomeMessages();
showToast(welcomeMessages[index].active?'✅ تم تفعيل الرسالة':'🚫 تم تعطيل الرسالة');
}

async function deleteWelcomeMessage(index){
if(!confirm('هل أنت متأكد من حذف هذه الرسالة؟'))return;
welcomeMessages.splice(index,1);
await saveAppSettings();
renderAdminWelcomeMessages();
showToast('🗑️ تم حذف الرسالة');
}
