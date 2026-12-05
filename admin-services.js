// ===================== ADMIN SERVICES =====================
function renderAdminServices(){
const container=document.getElementById('adminServicesList');
if(!container)return;

container.innerHTML=services.map((s,index)=>`
<div class="border rounded-2xl p-4 flex items-center gap-4" style="background:var(--bg-card);border-color:var(--border)">
<div class="w-12 h-12 bg-gradient-to-br ${s.color} rounded-xl flex items-center justify-center shadow-lg flex-shrink-0">
<svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">${s.icon}</svg>
</div>
<div class="flex-1 min-w-0">
<h4 class="font-bold text-sm" style="color:var(--text-main)">${s.title}</h4>
<p class="text-xs mt-0.5" style="color:var(--text-muted)">${s.desc}</p>
<p class="text-xs font-bold mt-1 ${s.textColor}">${s.price}</p>
</div>
<div class="flex gap-2">
<button onclick="editService(${index})" class="w-9 h-9 rounded-xl flex items-center justify-center transition-all hover:opacity-80" style="background:rgba(59,130,246,0.1)">
<svg class="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
</button>
<button onclick="deleteService(${index})" class="w-9 h-9 rounded-xl flex items-center justify-center transition-all hover:opacity-80" style="background:rgba(220,38,38,0.1)">
<svg class="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
</button>
</div>
</div>
`).join('');
}

function showAddServiceForm(){
const modal=document.getElementById('modalOverlay');
const body=document.getElementById('modalBody');
document.getElementById('modalTitle').textContent='➕ قسم جديد';
modal.classList.remove('hidden');
modal.classList.add('flex');

body.innerHTML=`
<div class="space-y-4">
<div>
<label class="block text-sm font-bold mb-2" style="color:var(--text-main)">اسم القسم</label>
<input type="text" id="newServiceTitle" class="input-field w-full px-4 py-3 border rounded-xl focus:outline-none text-right" style="background:var(--bg-page);border-color:var(--border);color:var(--text-main)" placeholder="مثال: بحث علمي">
</div>
<div>
<label class="block text-sm font-bold mb-2" style="color:var(--text-main)">الوصف</label>
<input type="text" id="newServiceDesc" class="input-field w-full px-4 py-3 border rounded-xl focus:outline-none text-right" style="background:var(--bg-page);border-color:var(--border);color:var(--text-main)" placeholder="وصف مختصر للخدمة">
</div>
<div>
<label class="block text-sm font-bold mb-2" style="color:var(--text-main)">السعر الأساسي (لكل صفحة)</label>
<input type="number" id="newServicePrice" class="input-field w-full px-4 py-3 border rounded-xl focus:outline-none text-right" style="background:var(--bg-page);border-color:var(--border);color:var(--text-main)" placeholder="5500">
</div>
<div>
<label class="block text-sm font-bold mb-2" style="color:var(--text-main)">رابط صورة الإعلان</label>
<input type="text" id="newServiceImage" class="input-field w-full px-4 py-3 border rounded-xl focus:outline-none text-right" style="background:var(--bg-page);border-color:var(--border);color:var(--text-main)" placeholder="https://example.com/image.jpg">
</div>
<div>
<label class="block text-sm font-bold mb-2" style="color:var(--text-main)">اللون</label>
<select id="newServiceColor" class="input-field w-full px-4 py-3 border rounded-xl focus:outline-none cursor-pointer" style="background:var(--bg-card);border-color:var(--border);color:var(--text-main)">
<option value="blue">أزرق</option><option value="amber">برتقالي</option><option value="emerald">أخضر</option>
<option value="violet">بنفسجي</option><option value="rose">وردي</option><option value="cyan">سماوي</option>
</select>
</div>
<button onclick="addService()" class="w-full text-white py-3 rounded-xl font-bold text-base transition-all shadow-lg" style="background:linear-gradient(135deg,var(--primary) 0%,var(--primary-light) 100%)">إضافة القسم</button>
</div>
`;
}

function addService(){
const title=document.getElementById('newServiceTitle').value.trim();
const desc=document.getElementById('newServiceDesc').value.trim();
const price=parseInt(document.getElementById('newServicePrice').value);
const image=document.getElementById('newServiceImage').value.trim();
const color=document.getElementById('newServiceColor').value;
if(!title||!desc||!price){showToast('⚠️ الرجاء تعبئة جميع الحقول');return;}

const colorMap={
blue:{color:'from-blue-500 to-blue-600',bgLight:'bg-blue-50',textColor:'text-blue-600'},
amber:{color:'from-amber-500 to-amber-600',bgLight:'bg-amber-50',textColor:'text-amber-600'},
emerald:{color:'from-emerald-500 to-emerald-600',bgLight:'bg-emerald-50',textColor:'text-emerald-600'},
violet:{color:'from-violet-500 to-violet-600',bgLight:'bg-violet-50',textColor:'text-violet-600'},
rose:{color:'from-rose-500 to-rose-600',bgLight:'bg-rose-50',textColor:'text-rose-600'},
cyan:{color:'from-cyan-500 to-cyan-600',bgLight:'bg-cyan-50',textColor:'text-cyan-600'}
};

const c=colorMap[color];
const newService={
id:'service_'+Date.now(),title,desc,
icon:'<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>',
color:c.color,bgLight:c.bgLight,textColor:c.textColor,
price:'يبدأ من '+price.toLocaleString()+' '+CURRENCY,basePrice:price,
features:['خدمة مخصصة','جودة عالية','دعم فني','تسليم سريع'],
image:image||'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400&h=250&fit=crop'
};

services.push(newService);
closeModal();
renderAdminServices();
showToast('✅ تم إضافة القسم بنجاح');
}

function editService(index){
const s=services[index];
const modal=document.getElementById('modalOverlay');
const body=document.getElementById('modalBody');
document.getElementById('modalTitle').textContent='✏️ تعديل قسم';
modal.classList.remove('hidden');
modal.classList.add('flex');

body.innerHTML=`
<div class="space-y-4">
<div>
<label class="block text-sm font-bold mb-2" style="color:var(--text-main)">اسم القسم</label>
<input type="text" id="editServiceTitle" value="${s.title}" class="input-field w-full px-4 py-3 border rounded-xl focus:outline-none text-right" style="background:var(--bg-page);border-color:var(--border);color:var(--text-main)">
</div>
<div>
<label class="block text-sm font-bold mb-2" style="color:var(--text-main)">الوصف</label>
<input type="text" id="editServiceDesc" value="${s.desc}" class="input-field w-full px-4 py-3 border rounded-xl focus:outline-none text-right" style="background:var(--bg-page);border-color:var(--border);color:var(--text-main)">
</div>
<div>
<label class="block text-sm font-bold mb-2" style="color:var(--text-main)">السعر الأساسي</label>
<input type="number" id="editServicePrice" value="${s.basePrice}" class="input-field w-full px-4 py-3 border rounded-xl focus:outline-none text-right" style="background:var(--bg-page);border-color:var(--border);color:var(--text-main)">
</div>
<div>
<label class="block text-sm font-bold mb-2" style="color:var(--text-main)">رابط صورة الإعلان</label>
<input type="text" id="editServiceImage" value="${s.image||''}" class="input-field w-full px-4 py-3 border rounded-xl focus:outline-none text-right" style="background:var(--bg-page);border-color:var(--border);color:var(--text-main)" placeholder="https://example.com/image.jpg">
</div>
<button onclick="saveServiceEdit(${index})" class="w-full text-white py-3 rounded-xl font-bold text-base transition-all shadow-lg" style="background:linear-gradient(135deg,var(--primary) 0%,var(--primary-light) 100%)">حفظ التغييرات</button>
</div>
`;
}

function saveServiceEdit(index){
const title=document.getElementById('editServiceTitle').value.trim();
const desc=document.getElementById('editServiceDesc').value.trim();
const price=parseInt(document.getElementById('editServicePrice').value);
const image=document.getElementById('editServiceImage').value.trim();
if(!title||!desc||!price){showToast('⚠️ الرجاء تعبئة جميع الحقول');return;}
services[index].title=title;
services[index].desc=desc;
services[index].basePrice=price;
services[index].price='يبدأ من '+price.toLocaleString()+' '+CURRENCY;
if(image)services[index].image=image;
closeModal();
renderAdminServices();
showToast('✅ تم تحديث القسم');
}

function deleteService(index){
if(!confirm('هل أنت متأكد من حذف هذا القسم؟'))return;
services.splice(index,1);
renderAdminServices();
showToast('🗑️ تم حذف القسم');
}

