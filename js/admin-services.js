// ===================== ADMIN SERVICES, BANNER & TECHNO PAGES =====================
let uploadedServiceImg = '';
let uploadedBannerImg = '';
let uploadedTechnoImg = '';

function renderAdminServices(){
const container=document.getElementById('adminServicesList');
if(!container)return;

const servicesHtml=services.map((s,index)=>`
<div class="border rounded-2xl p-3.5 flex flex-col gap-3" style="background:var(--bg-card);border-color:var(--border)">
<div class="flex items-start gap-3">
<div class="relative flex-shrink-0">
<img src="${s.image||'no.jpg'}" class="w-14 h-14 rounded-xl object-cover border" style="border-color:var(--border)">
<button type="button" onclick="quickUploadServiceImage(${index})" title="رفع صورة للكرت" class="absolute -bottom-1 -left-1 w-6 h-6 rounded-full text-[11px] flex items-center justify-center shadow border bg-white" style="border-color:var(--border)">📷</button>
</div>
<div class="flex-1 min-w-0">
<h4 class="font-bold text-sm leading-snug" style="color:var(--text-main)">${s.title}</h4>
<p class="text-xs mt-1 leading-relaxed line-clamp-2" style="color:var(--text-muted)">${s.desc}</p>
<div class="flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-1.5">
<span class="text-xs font-bold ${s.textColor}">${s.price}</span>
${s.externalUrl?`<span class="text-[11px] truncate" dir="ltr" style="color:var(--text-muted)">🔗 ${s.externalUrl}</span>`:''}
</div>
</div>
</div>
<div class="flex items-center justify-between pt-2.5 border-t" style="border-color:var(--border)">
<div class="flex items-center gap-1.5">
<button onclick="moveService(${index},-1)" ${index===0?'disabled':''} title="تحريك للأعلى" class="w-8 h-8 rounded-xl flex items-center justify-center transition-all ${index===0?'opacity-30 cursor-not-allowed':'hover:opacity-80'}" style="background:rgba(30,58,95,0.08)">
<span class="text-xs font-bold" style="color:var(--primary)">⬆️</span>
</button>
<button onclick="moveService(${index},1)" ${index===services.length-1?'disabled':''} title="تحريك للأسفل" class="w-8 h-8 rounded-xl flex items-center justify-center transition-all ${index===services.length-1?'opacity-30 cursor-not-allowed':'hover:opacity-80'}" style="background:rgba(30,58,95,0.08)">
<span class="text-xs font-bold" style="color:var(--primary)">⬇️</span>
</button>
</div>
<div class="flex items-center gap-1.5">
<button onclick="quickUploadServiceImage(${index})" title="رفع صورة الكرت" class="w-8 h-8 rounded-xl flex items-center justify-center transition-all hover:opacity-80" style="background:rgba(245,158,11,0.12)">
<span class="text-sm">📷</span>
</button>
<button onclick="editService(${index})" title="تعديل" class="w-8 h-8 rounded-xl flex items-center justify-center transition-all hover:opacity-80" style="background:rgba(59,130,246,0.1)">
<svg class="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
</button>
<button onclick="deleteService(${index})" title="حذف" class="w-8 h-8 rounded-xl flex items-center justify-center transition-all hover:opacity-80" style="background:rgba(220,38,38,0.1)">
<svg class="w-4 h-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
</button>
</div>
</div>
</div>
`).join('');

const bannerHtml=`
<div class="mt-6 pt-5 border-t" style="border-color:var(--border)">
<div class="flex items-center justify-between mb-3 flex-wrap gap-2">
<div>
<h4 class="font-bold text-sm" style="color:var(--text-main)">🖼️ إدارة البنر الإعلاني</h4>
<p class="text-[11px]" style="color:var(--text-muted)">إظهار أو إخفاء البنر ورفع صور مخصصة</p>
</div>
<div class="flex items-center gap-2">
<button onclick="toggleBannerVisibility()" class="px-3 py-1.5 rounded-xl text-xs font-bold ${bannerEnabled?'bg-emerald-50 text-emerald-700':'bg-slate-100 text-slate-600'}">${bannerEnabled?'👁️ ظاهر':'🚫 مخفي'}</button>
<button onclick="showAddBannerForm()" class="px-3 py-1.5 rounded-xl text-xs font-bold text-white" style="background:var(--primary)">+ رفع بنر</button>
</div>
</div>
<div class="space-y-2">
${bannerImages.length===0?'<p class="text-xs py-3 text-center rounded-xl" style="background:var(--bg-page);color:var(--text-muted)">لا توجد صور بنر مخصصة (يتم عرض صور الأقسام تلقائياً)</p>':bannerImages.map((b,i)=>`
<div class="flex items-center gap-3 p-2.5 rounded-xl border" style="background:var(--bg-card);border-color:var(--border)">
<img src="${b.image}" class="w-16 h-10 rounded-lg object-cover">
<div class="flex-1 min-w-0">
<p class="font-bold text-xs truncate" style="color:var(--text-main)">${b.title||'بنر إعلاني'}</p>
<p class="text-[10px] truncate" style="color:var(--text-muted)">${b.subtitle||''}</p>
</div>
<button onclick="deleteBannerImage(${i})" class="px-2.5 py-1.5 rounded-lg text-xs font-bold bg-red-50 text-red-600">🗑️ حذف</button>
</div>
`).join('')}
</div>
</div>
`;

const technoHtml=`
<div class="mt-6 pt-5 border-t" style="border-color:var(--border)">
<div class="flex items-center justify-between mb-3 flex-wrap gap-2">
<div>
<h4 class="font-bold text-sm" style="color:var(--text-main)">🌐 خدمات Techno (صفحات خدمية دائرية)</h4>
<p class="text-[11px]" style="color:var(--text-muted)">تظهر أسفل خدماتنا بتمرير أفقي باليد</p>
</div>
<div class="flex items-center gap-2">
<button onclick="toggleTechnoVisibility()" class="px-3 py-1.5 rounded-xl text-xs font-bold ${technoEnabled?'bg-emerald-50 text-emerald-700':'bg-slate-100 text-slate-600'}">${technoEnabled?'👁️ ظاهر':'🚫 مخفي'}</button>
<button onclick="showAddTechnoPageForm()" class="px-3 py-1.5 rounded-xl text-xs font-bold text-white" style="background:var(--primary)">+ إضافة صفحة</button>
</div>
</div>
<div class="space-y-2">
${technoPages.length===0?'<p class="text-xs py-3 text-center rounded-xl" style="background:var(--bg-page);color:var(--text-muted)">لا توجد صفحات خدمية</p>':technoPages.map((p,i)=>`
<div class="flex items-center gap-3 p-2.5 rounded-xl border" style="background:var(--bg-card);border-color:var(--border)">
<img src="${p.image||'no.jpg'}" class="w-10 h-10 rounded-full object-cover border" style="border-color:var(--border)">
<div class="flex-1 min-w-0">
<p class="font-bold text-xs truncate" style="color:var(--text-main)">${p.title}</p>
<p class="text-[10px] truncate" dir="ltr" style="color:var(--text-muted)">${p.url}</p>
</div>
<button onclick="editTechnoPage(${i})" class="px-2.5 py-1.5 rounded-lg text-xs font-bold bg-blue-50 text-blue-600">✏️</button>
<button onclick="deleteTechnoPage(${i})" class="px-2.5 py-1.5 rounded-lg text-xs font-bold bg-red-50 text-red-600">🗑️</button>
</div>
`).join('')}
</div>
</div>
`;


const socialHtml=`
<div class="mt-6 pt-5 border-t" style="border-color:var(--border)">
<div class="mb-3">
<h4 class="font-bold text-sm" style="color:var(--text-main)">🔗 روابط أيقونات التواصل الاجتماعي</h4>
<p class="text-[11px]" style="color:var(--text-muted)">تحديث روابط الأيقونات في أسفل التطبيق وشاشة الدخول</p>
</div>
<div class="space-y-2.5">
<div>
<label class="block text-xs font-bold mb-1" style="color:var(--text-main)">فيسبوك (Facebook)</label>
<input type="url" id="soc_facebook" dir="ltr" value="${(socialLinks&&socialLinks.facebook)||''}" class="input-field w-full px-3 py-2 border rounded-xl text-left text-xs" style="background:var(--bg-page);border-color:var(--border);color:var(--text-main)" placeholder="https://facebook.com/...">
</div>
<div>
<label class="block text-xs font-bold mb-1" style="color:var(--text-main)">انستغرام (Instagram)</label>
<input type="url" id="soc_instagram" dir="ltr" value="${(socialLinks&&socialLinks.instagram)||''}" class="input-field w-full px-3 py-2 border rounded-xl text-left text-xs" style="background:var(--bg-page);border-color:var(--border);color:var(--text-main)" placeholder="https://instagram.com/...">
</div>

<div>
<label class="block text-xs font-bold mb-1" style="color:var(--text-main)">تيليجرام (Telegram)</label>
<input type="url" id="soc_telegram" dir="ltr" value="${(socialLinks&&socialLinks.telegram)||''}" class="input-field w-full px-3 py-2 border rounded-xl text-left text-xs" style="background:var(--bg-page);border-color:var(--border);color:var(--text-main)" placeholder="https://t.me/...">
</div>
<div>
<label class="block text-xs font-bold mb-1" style="color:var(--text-main)">واتساب (WhatsApp)</label>
<input type="url" id="soc_whatsapp" dir="ltr" value="${(socialLinks&&socialLinks.whatsapp)||''}" class="input-field w-full px-3 py-2 border rounded-xl text-left text-xs" style="background:var(--bg-page);border-color:var(--border);color:var(--text-main)" placeholder="https://wa.me/964...">
</div>
<button onclick="saveSocialLinksFromAdmin()" class="w-full text-white py-2.5 rounded-xl font-bold text-xs shadow transition-all hover:opacity-90" style="background:linear-gradient(135deg,var(--primary) 0%,var(--primary-light) 100%)">💾 حفظ روابط التواصل</button>
</div>
</div>
`;


const effectiveAuthLogo=(typeof appLogo!=='undefined'&&appLogo)?appLogo:((typeof headerLogo!=='undefined'&&headerLogo)?headerLogo:'');
const effectiveHeaderLogo=(typeof headerLogo!=='undefined'&&headerLogo)?headerLogo:((typeof appLogo!=='undefined'&&appLogo)?appLogo:'');
const logoHtml=`
<div class="mt-2 mb-6 pt-2">
<div class="flex items-center justify-between mb-3">
<h3 class="font-bold text-sm" style="color:var(--text-main)">🎨 شعار التطبيق (شاشة الدخول وأعلى الواجهة)</h3>
<button type="button" onclick="uploadAppLogo('both')" class="px-3 py-1.5 rounded-xl text-xs font-bold text-white shadow-sm" style="background:linear-gradient(135deg,var(--primary),var(--primary-light))">📷 رفع موحد للاثنين</button>
</div>
<div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
<div class="p-3.5 rounded-2xl border flex items-center gap-3" style="background:var(--bg-card);border-color:var(--border)">
<div class="w-12 h-12 rounded-2xl flex items-center justify-center overflow-hidden flex-shrink-0 border font-black text-base" style="background:#1e3a5f;border-color:var(--border);color:#fff;">
${effectiveAuthLogo?`<img src="${effectiveAuthLogo}" class="w-full h-full object-cover">`:`<span>T<span style="color:#fbbf24">L</span></span>`}
</div>
<div class="flex-1 min-w-0">
<p class="font-bold text-xs" style="color:var(--text-main)">شعار شاشة الدخول</p>
<p class="text-[10px] mt-0.5" style="color:var(--text-muted)">يظهر في الدخول وشاشة الترحيب</p>
<div class="flex gap-1.5 mt-2">
<button type="button" onclick="uploadAppLogo('auth')" class="px-2.5 py-1 rounded-lg text-[11px] font-bold" style="background:rgba(30,58,95,0.1);color:var(--primary)">📷 رفع صورة</button>
${(typeof appLogo!=='undefined'&&appLogo)?`<button type="button" onclick="resetAppLogo('auth')" class="px-2 py-1 rounded-lg text-[11px] font-bold bg-red-50 text-red-600">↺ افتراضي</button>`:''}
</div>
</div>
</div>
<div class="p-3.5 rounded-2xl border flex items-center gap-3" style="background:var(--bg-card);border-color:var(--border)">
<div class="w-12 h-12 rounded-2xl flex items-center justify-center overflow-hidden flex-shrink-0 border font-black text-base" style="background:#1e3a5f;border-color:var(--border);color:#fff;">
${effectiveHeaderLogo?`<img src="${effectiveHeaderLogo}" class="w-full h-full object-cover">`:`<span>T<span style="color:#fbbf24">L</span></span>`}
</div>
<div class="flex-1 min-w-0">
<p class="font-bold text-xs" style="color:var(--text-main)">شعار أعلى الواجهة</p>
<p class="text-[10px] mt-0.5" style="color:var(--text-muted)">يظهر في الشريط العلوي للتطبيق</p>
<div class="flex gap-1.5 mt-2">
<button type="button" onclick="uploadAppLogo('header')" class="px-2.5 py-1 rounded-lg text-[11px] font-bold" style="background:rgba(30,58,95,0.1);color:var(--primary)">📷 رفع صورة</button>
${(typeof headerLogo!=='undefined'&&headerLogo)?`<button type="button" onclick="resetAppLogo('header')" class="px-2 py-1 rounded-lg text-[11px] font-bold bg-red-50 text-red-600">↺ افتراضي</button>`:''}
</div>
</div>
</div>
</div>
</div>
`;



container.innerHTML=logoHtml+servicesHtml+bannerHtml+technoHtml+socialHtml;
}


async function moveService(index,direction){
const targetIndex=index+direction;
if(targetIndex<0||targetIndex>=services.length)return;
const temp=services[index];
services[index]=services[targetIndex];
services[targetIndex]=temp;
await saveAppSettings();
renderAdminServices();
showToast('✅ تم تغيير ترتيب الكرت وحفظه');
}

function quickUploadServiceImage(index){
let input=document.getElementById('quickServiceImgInput');
if(!input){
input=document.createElement('input');
input.type='file';
input.id='quickServiceImgInput';
input.accept='image/*';
input.className='hidden';
document.body.appendChild(input);
}
input.value='';
input.onchange=async function(){
if(!input.files||!input.files[0])return;
try{
showToast('🔄 جاري رفع الصورة...');
services[index].image=await compressImageToBase64(input.files[0],320,0.8);
await saveAppSettings();
renderAdminServices();
showToast('✅ تم تحديث صورة القسم بنجاح');
}catch(err){
console.error(err);
showToast('⚠️ تعذر رفع الصورة');
}
};
input.click();
}

async function handleServiceImgUpload(input){
if(input.files&&input.files[0]){
uploadedServiceImg=await compressImageToBase64(input.files[0],500,0.75);
const prev=document.getElementById('serviceImgPreview');
if(prev){prev.src=uploadedServiceImg;prev.classList.remove('hidden');}
}
}

function showAddServiceForm(){
uploadedServiceImg='';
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
<label class="block text-sm font-bold mb-2" style="color:var(--text-main)">السعر الأساسي (0 إذا كانت مجانية)</label>
<input type="number" id="newServicePrice" class="input-field w-full px-4 py-3 border rounded-xl focus:outline-none text-right" style="background:var(--bg-page);border-color:var(--border);color:var(--text-main)" placeholder="5500">
</div>
<div>
<label class="block text-sm font-bold mb-2" style="color:var(--text-main)">رابط مباشر عند الضغط (اختياري)</label>
<input type="text" id="newServiceUrl" dir="ltr" class="input-field w-full px-4 py-3 border rounded-xl focus:outline-none text-left" style="background:var(--bg-page);border-color:var(--border);color:var(--text-main)" placeholder="waraqati.html">
</div>
<div>
<label class="block text-sm font-bold mb-2" style="color:var(--text-main)">صورة القسم</label>
<input type="file" accept="image/*" onchange="handleServiceImgUpload(this)" class="w-full text-xs p-2 border rounded-xl" style="border-color:var(--border)">
<img id="serviceImgPreview" class="hidden w-full h-32 object-cover rounded-xl mt-2">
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

async function addService(){
const title=document.getElementById('newServiceTitle').value.trim();
const desc=document.getElementById('newServiceDesc').value.trim();
const rawPrice=document.getElementById('newServicePrice').value;
const price=rawPrice===''?0:parseInt(rawPrice);
const externalUrl=document.getElementById('newServiceUrl').value.trim();
const color=document.getElementById('newServiceColor').value;
if(!title||!desc||isNaN(price)){showToast('⚠️ الرجاء تعبئة الاسم والوصف والسعر');return;}

const colorMap={
blue:{color:'from-blue-500 to-blue-600',bgLight:'bg-blue-50',textColor:'text-blue-600'},
amber:{color:'from-amber-500 to-amber-600',bgLight:'bg-amber-50',textColor:'text-amber-600'},
emerald:{color:'from-emerald-500 to-emerald-600',bgLight:'bg-emerald-50',textColor:'text-emerald-600'},
violet:{color:'from-violet-500 to-violet-600',bgLight:'bg-violet-50',textColor:'text-violet-600'},
rose:{color:'from-rose-500 to-rose-600',bgLight:'bg-rose-50',textColor:'text-rose-600'},
cyan:{color:'from-cyan-500 to-cyan-600',bgLight:'bg-cyan-50',textColor:'text-cyan-600'}
};

const c=colorMap[color];
const item={
id:'service_'+Date.now(),title,desc,
icon:'<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>',
color:c.color,bgLight:c.bgLight,textColor:c.textColor,
price:price===0?'مجاني':'يبدأ من '+price.toLocaleString()+' '+CURRENCY,basePrice:price,
features:['خدمة مخصصة','جودة عالية','دعم فني','تسليم سريع'],
image:uploadedServiceImg||'no.jpg'
};
if(externalUrl)item.externalUrl=externalUrl;
services.push(item);

await saveAppSettings();
closeModal();
renderAdminServices();
showToast('✅ تم إضافة القسم وحفظه');
}

function editService(index){
const s=services[index];
uploadedServiceImg=s.image||'';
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
<label class="block text-sm font-bold mb-2" style="color:var(--text-main)">السعر الأساسي (0 إذا كانت مجانية)</label>
<input type="number" id="editServicePrice" value="${s.basePrice}" class="input-field w-full px-4 py-3 border rounded-xl focus:outline-none text-right" style="background:var(--bg-page);border-color:var(--border);color:var(--text-main)">
</div>
<div>
<label class="block text-sm font-bold mb-2" style="color:var(--text-main)">رابط مباشر عند الضغط (اختياري)</label>
<input type="text" id="editServiceUrl" dir="ltr" value="${s.externalUrl||''}" class="input-field w-full px-4 py-3 border rounded-xl focus:outline-none text-left" style="background:var(--bg-page);border-color:var(--border);color:var(--text-main)" placeholder="waraqati.html">
</div>
<div>
<label class="block text-sm font-bold mb-2" style="color:var(--text-main)">تغيير صورة القسم</label>
<input type="file" accept="image/*" onchange="handleServiceImgUpload(this)" class="w-full text-xs p-2 border rounded-xl" style="border-color:var(--border)">
<img id="serviceImgPreview" src="${s.image||''}" class="${s.image?'':'hidden'} w-full h-32 object-cover rounded-xl mt-2">
</div>
<button onclick="saveServiceEdit(${index})" class="w-full text-white py-3 rounded-xl font-bold text-base transition-all shadow-lg" style="background:linear-gradient(135deg,var(--primary) 0%,var(--primary-light) 100%)">حفظ التغييرات</button>
</div>
`;
}

async function saveServiceEdit(index){
const title=document.getElementById('editServiceTitle').value.trim();
const desc=document.getElementById('editServiceDesc').value.trim();
const rawPrice=document.getElementById('editServicePrice').value;
const price=rawPrice===''?0:parseInt(rawPrice);
const externalUrl=document.getElementById('editServiceUrl').value.trim();
if(!title||!desc||isNaN(price)){showToast('⚠️ الرجاء تعبئة الاسم والوصف والسعر');return;}
services[index].title=title;
services[index].desc=desc;
services[index].basePrice=price;
services[index].price=(services[index].isStore||services[index].id==='electronics_store')?'🛍️ اطلب قطعك الآن':(price===0?'مجاني':'يبدأ من '+price.toLocaleString()+' '+CURRENCY);
if(externalUrl)services[index].externalUrl=externalUrl;
else delete services[index].externalUrl;
if(uploadedServiceImg)services[index].image=uploadedServiceImg;
await saveAppSettings();
closeModal();
renderAdminServices();
showToast('✅ تم تحديث القسم');
}

async function deleteService(index){
if(!confirm('هل أنت متأكد من حذف هذا القسم؟'))return;
services.splice(index,1);
await saveAppSettings();
renderAdminServices();
showToast('🗑️ تم حذف القسم');
}

// ===================== BANNER CONTROLS =====================
async function toggleBannerVisibility(){
bannerEnabled=!bannerEnabled;
await saveAppSettings();
renderAdminServices();
showToast(bannerEnabled?'👁️ تم إظهار البنر':'🚫 تم إخفاء البنر');
}

async function handleBannerImgUpload(input){
if(input.files&&input.files[0]){
uploadedBannerImg=await compressImageToBase64(input.files[0],700,0.75);
const prev=document.getElementById('bannerImgPreview');
if(prev){prev.src=uploadedBannerImg;prev.classList.remove('hidden');}
}
}

function showAddBannerForm(){
uploadedBannerImg='';
const modal=document.getElementById('modalOverlay');
const body=document.getElementById('modalBody');
document.getElementById('modalTitle').textContent='🖼️ رفع صورة بنر';
modal.classList.remove('hidden');
modal.classList.add('flex');

body.innerHTML=`
<div class="space-y-4">
<div>
<label class="block text-sm font-bold mb-2" style="color:var(--text-main)">صورة البنر *</label>
<input type="file" accept="image/*" onchange="handleBannerImgUpload(this)" class="w-full text-xs p-2 border rounded-xl" style="border-color:var(--border)">
<img id="bannerImgPreview" class="hidden w-full h-36 object-cover rounded-xl mt-2">
</div>
<div>
<label class="block text-sm font-bold mb-2" style="color:var(--text-main)">عنوان البنر (اختياري)</label>
<input type="text" id="bannerTitleInput" class="input-field w-full px-4 py-3 border rounded-xl text-right" style="background:var(--bg-page);border-color:var(--border);color:var(--text-main)" placeholder="مثال: خصم 20% على مشاريع التخرج">
</div>
<div>
<label class="block text-sm font-bold mb-2" style="color:var(--text-main)">وصف مختصر (اختياري)</label>
<input type="text" id="bannerSubInput" class="input-field w-full px-4 py-3 border rounded-xl text-right" style="background:var(--bg-page);border-color:var(--border);color:var(--text-main)" placeholder="لفترة محدودة">
</div>
<button onclick="addBannerImage()" class="w-full text-white py-3 rounded-xl font-bold text-base shadow-lg" style="background:linear-gradient(135deg,var(--primary) 0%,var(--primary-light) 100%)">حفظ البنر</button>
</div>
`;
}

async function addBannerImage(){
if(!uploadedBannerImg){showToast('⚠️ الرجاء اختيار صورة للبنر');return;}
bannerImages.push({
id:'bn_'+Date.now(),
image:uploadedBannerImg,
title:document.getElementById('bannerTitleInput').value.trim(),
subtitle:document.getElementById('bannerSubInput').value.trim()
});
await saveAppSettings();
closeModal();
renderAdminServices();
showToast('✅ تم رفع صورة البنر');
}

async function deleteBannerImage(index){
if(!confirm('حذف صورة البنر؟'))return;
bannerImages.splice(index,1);
await saveAppSettings();
renderAdminServices();
showToast('🗑️ تم حذف البنر');
}

// ===================== TECHNO PAGES CONTROLS =====================
async function toggleTechnoVisibility(){
technoEnabled=!technoEnabled;
await saveAppSettings();
renderAdminServices();
showToast(technoEnabled?'👁️ تم إظهار صفحات Techno':'🚫 تم إخفاء صفحات Techno');
}

async function handleTechnoImgUpload(input){
if(input.files&&input.files[0]){
uploadedTechnoImg=await compressImageToBase64(input.files[0],220,0.8);
const prev=document.getElementById('technoImgPreview');
if(prev){prev.src=uploadedTechnoImg;prev.classList.remove('hidden');}
}
}

function showAddTechnoPageForm(){
uploadedTechnoImg='';
const modal=document.getElementById('modalOverlay');
const body=document.getElementById('modalBody');
document.getElementById('modalTitle').textContent='🌐 إضافة صفحة خدمية';
modal.classList.remove('hidden');
modal.classList.add('flex');

body.innerHTML=`
<div class="space-y-4">
<div>
<label class="block text-sm font-bold mb-2" style="color:var(--text-main)">اسم الصفحة *</label>
<input type="text" id="technoTitleInput" class="input-field w-full px-4 py-3 border rounded-xl text-right" style="background:var(--bg-page);border-color:var(--border);color:var(--text-main)" placeholder="مثال: مكتبة البحوث">
</div>
<div>
<label class="block text-sm font-bold mb-2" style="color:var(--text-main)">الرابط (URL) *</label>
<input type="url" id="technoUrlInput" dir="ltr" class="input-field w-full px-4 py-3 border rounded-xl text-left" style="background:var(--bg-page);border-color:var(--border);color:var(--text-main)" placeholder="https://example.com">
</div>
<div>
<label class="block text-sm font-bold mb-2" style="color:var(--text-main)">صورة الكرت الدائري</label>
<input type="file" accept="image/*" onchange="handleTechnoImgUpload(this)" class="w-full text-xs p-2 border rounded-xl" style="border-color:var(--border)">
<img id="technoImgPreview" class="hidden w-20 h-20 rounded-full object-cover mx-auto mt-2">
</div>
<button onclick="addTechnoPage()" class="w-full text-white py-3 rounded-xl font-bold text-base shadow-lg" style="background:linear-gradient(135deg,var(--primary) 0%,var(--primary-light) 100%)">إضافة الصفحة</button>
</div>
`;
}

async function addTechnoPage(){
const title=document.getElementById('technoTitleInput').value.trim();
const url=document.getElementById('technoUrlInput').value.trim();
if(!title||!url){showToast('⚠️ أدخل اسم الصفحة والرابط');return;}
technoPages.push({
id:'tp_'+Date.now(),
title,
url,
image:uploadedTechnoImg||'no.jpg'
});
await saveAppSettings();
closeModal();
renderAdminServices();
showToast('✅ تم إضافة الصفحة الخدمية');
}

function editTechnoPage(index){
const p=technoPages[index];
uploadedTechnoImg=p.image||'';
const modal=document.getElementById('modalOverlay');
const body=document.getElementById('modalBody');
document.getElementById('modalTitle').textContent='✏️ تعديل صفحة خدمية';
modal.classList.remove('hidden');
modal.classList.add('flex');

body.innerHTML=`
<div class="space-y-4">
<div>
<label class="block text-sm font-bold mb-2" style="color:var(--text-main)">اسم الصفحة</label>
<input type="text" id="editTechnoTitle" value="${p.title}" class="input-field w-full px-4 py-3 border rounded-xl text-right" style="background:var(--bg-page);border-color:var(--border);color:var(--text-main)">
</div>
<div>
<label class="block text-sm font-bold mb-2" style="color:var(--text-main)">الرابط (URL)</label>
<input type="url" id="editTechnoUrl" dir="ltr" value="${p.url}" class="input-field w-full px-4 py-3 border rounded-xl text-left" style="background:var(--bg-page);border-color:var(--border);color:var(--text-main)">
</div>
<div>
<label class="block text-sm font-bold mb-2" style="color:var(--text-main)">تغيير الصورة</label>
<input type="file" accept="image/*" onchange="handleTechnoImgUpload(this)" class="w-full text-xs p-2 border rounded-xl" style="border-color:var(--border)">
<img id="technoImgPreview" src="${p.image||''}" class="${p.image?'':'hidden'} w-20 h-20 rounded-full object-cover mx-auto mt-2">
</div>
<button onclick="saveTechnoPageEdit(${index})" class="w-full text-white py-3 rounded-xl font-bold text-base shadow-lg" style="background:linear-gradient(135deg,var(--primary) 0%,var(--primary-light) 100%)">حفظ التغييرات</button>
</div>
`;
}

async function saveTechnoPageEdit(index){
const title=document.getElementById('editTechnoTitle').value.trim();
const url=document.getElementById('editTechnoUrl').value.trim();
if(!title||!url){showToast('⚠️ أدخل اسم الصفحة والرابط');return;}
technoPages[index].title=title;
technoPages[index].url=url;
if(uploadedTechnoImg)technoPages[index].image=uploadedTechnoImg;
await saveAppSettings();
closeModal();
renderAdminServices();
showToast('✅ تم تحديث الصفحة');
}

async function deleteTechnoPage(index){
if(!confirm('حذف هذه الصفحة الخدمية؟'))return;
technoPages.splice(index,1);
await saveAppSettings();
renderAdminServices();
showToast('🗑️ تم حذف الصفحة');
}
async function saveSocialLinksFromAdmin(){
socialLinks={
facebook:document.getElementById('soc_facebook')?.value.trim()||'',
instagram:document.getElementById('soc_instagram')?.value.trim()||'',
twitter:document.getElementById('soc_twitter')?.value.trim()||'',
telegram:document.getElementById('soc_telegram')?.value.trim()||'',
whatsapp:document.getElementById('soc_whatsapp')?.value.trim()||''
};
await saveAppSettings();
if(typeof applySocialLinksToAuth==='function')applySocialLinksToAuth();
showToast('✅ تم حفظ روابط التواصل الاجتماعي');
}

function uploadAppLogo(target){
let input=document.getElementById('appLogoFileInput');
if(!input){
input=document.createElement('input');
input.type='file';
input.id='appLogoFileInput';
input.accept='image/*';
input.className='hidden';
document.body.appendChild(input);
}
input.value='';
input.onchange=async function(){
if(!input.files||!input.files[0])return;
try{
showToast('🔄 جاري رفع الشعار...');
const b64=await compressImageToBase64(input.files[0],320,0.85);
if(target==='auth'){appLogo=b64;}
else if(target==='header'){headerLogo=b64;}
else{appLogo=b64;headerLogo=b64;}
if(typeof applyAppLogos==='function')applyAppLogos();
await saveAppSettings();
renderAdminServices();
showToast('✅ تم تحديث الشعار بنجاح');
}catch(err){
console.error(err);
showToast('⚠️ تعذر رفع الشعار');
}
};
input.click();
}

async function resetAppLogo(target){
if(target==='auth'){appLogo='';}
else if(target==='header'){headerLogo='';}
else{appLogo='';headerLogo='';}
if(typeof applyAppLogos==='function')applyAppLogos();
await saveAppSettings();
renderAdminServices();
showToast('↺ تم استعادة الشعار الافتراضي');
}


// ===================== STORE PRODUCTS ADMIN =====================
let uploadedStoreProductImg = '';

function quickUploadStoreProductImage(index){
  let input=document.getElementById('quickStoreImgInput');
  if(!input){
    input=document.createElement('input');
    input.type='file';
    input.id='quickStoreImgInput';
    input.accept='image/*';
    input.className='hidden';
    document.body.appendChild(input);
  }
  input.value='';
  input.onchange=async function(){
    if(!input.files||!input.files[0])return;
    try{
      showToast('🔄 جاري رفع صورة القطعة...');
      storeProducts[index].image=await compressImageToBase64(input.files[0],320,0.8);
      await saveAppSettings();
      if(typeof renderAdminStoreProducts==='function')renderAdminStoreProducts();
      showToast('✅ تم تحديث صورة القطعة');
    }catch(err){
      console.error(err);
      showToast('⚠️ تعذر رفع الصورة');
    }
  };
  input.click();
}

async function toggleStoreProductStock(index){
  storeProducts[index].inStock = !storeProducts[index].inStock;
  await saveAppSettings();
  if(typeof renderAdminStoreProducts==='function')renderAdminStoreProducts();
  showToast(storeProducts[index].inStock ? '✅ تم تفعيل توفر القطعة' : '⚠️ تم تحديد القطعة كغير متوفرة');
}

async function deleteStoreProduct(index){
  if(!confirm('هل تريد حذف "' + storeProducts[index].name + '" من المتجر؟')) return;
  storeProducts.splice(index, 1);
  await saveAppSettings();
  if(typeof renderAdminStoreProducts==='function')renderAdminStoreProducts();
  showToast('🗑️ تم حذف القطعة');
}

function showAddStoreProductForm(){
  uploadedStoreProductImg='';
  const modal=document.getElementById('modalOverlay');
  const body=document.getElementById('modalBody');
  document.getElementById('modalTitle').textContent='🔌 إضافة قطعة إلكترونية';
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  body.innerHTML=`
  <div class="space-y-3.5">
    <div>
      <label class="block text-xs font-bold mb-1" style="color:var(--text-main)">اسم القطعة *</label>
      <input type="text" id="newPrdName" class="input-field w-full px-3 py-2.5 border rounded-xl text-right text-xs" style="background:var(--bg-page);border-color:var(--border);color:var(--text-main)" placeholder="مثال: Arduino Mega 2560">
    </div>
    <div>
      <label class="block text-xs font-bold mb-1" style="color:var(--text-main)">القسم *</label>
      <select id="newPrdCat" class="input-field w-full px-3 py-2.5 border rounded-xl text-xs" style="background:var(--bg-card);border-color:var(--border);color:var(--text-main)">
        <option value="أردوينو ومتحكمات">أردوينو ومتحكمات</option>
        <option value="حساسات">حساسات</option>
        <option value="محركات ووحدات">محركات ووحدات</option>
        <option value="أسلاك ولوحات">أسلاك ولوحات</option>
      </select>
    </div>
    <div>
      <label class="block text-xs font-bold mb-1" style="color:var(--text-main)">السعر (${CURRENCY}) *</label>
      <input type="number" id="newPrdPrice" class="input-field w-full px-3 py-2.5 border rounded-xl text-right text-xs" style="background:var(--bg-page);border-color:var(--border);color:var(--text-main)" placeholder="10000">
    </div>
    <div>
      <label class="block text-xs font-bold mb-1" style="color:var(--text-main)">وصف مختصر</label>
      <input type="text" id="newPrdDesc" class="input-field w-full px-3 py-2.5 border rounded-xl text-right text-xs" style="background:var(--bg-page);border-color:var(--border);color:var(--text-main)" placeholder="مواصفات القطعة">
    </div>
    <div>
      <label class="block text-xs font-bold mb-1" style="color:var(--text-main)">صورة القطعة (اختياري)</label>
      <input type="file" accept="image/*" onchange="handleStoreProductImgUpload(this)" class="w-full text-xs">
    </div>
    <button type="button" onclick="addStoreProduct()" class="w-full py-3 rounded-xl text-white font-bold text-xs" style="background:linear-gradient(135deg,#059669,#0d9488)">إضافة للمتجر</button>
  </div>
  `;
}

async function handleStoreProductImgUpload(input){
  if(input.files&&input.files[0]){
    uploadedStoreProductImg=await compressImageToBase64(input.files[0],320,0.8);
  }
}

async function addStoreProduct(){
  const name=document.getElementById('newPrdName').value.trim();
  const category=document.getElementById('newPrdCat').value;
  const price=parseInt(document.getElementById('newPrdPrice').value);
  const desc=document.getElementById('newPrdDesc').value.trim();
  if(!name||isNaN(price)){showToast('⚠️ أدخل اسم القطعة والسعر');return;}
  storeProducts.push({
    id:'prd_'+Date.now(),
    name,
    category,
    price,
    desc,
    inStock:true,
    image:uploadedStoreProductImg||'no.jpg'
  });
  await saveAppSettings();
  closeModal();
  if(typeof renderAdminStoreProducts==='function')renderAdminStoreProducts();
  showToast('✅ تمت إضافة القطعة للمتجر');
}

function editStoreProduct(index){
  uploadedStoreProductImg='';
  const p=storeProducts[index];
  const modal=document.getElementById('modalOverlay');
  const body=document.getElementById('modalBody');
  document.getElementById('modalTitle').textContent='✏️ تعديل قطعة';
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  body.innerHTML=`
  <div class="space-y-3.5">
    <div>
      <label class="block text-xs font-bold mb-1" style="color:var(--text-main)">اسم القطعة</label>
      <input type="text" id="editPrdName" value="${p.name}" class="input-field w-full px-3 py-2.5 border rounded-xl text-right text-xs" style="background:var(--bg-page);border-color:var(--border);color:var(--text-main)">
    </div>
    <div>
      <label class="block text-xs font-bold mb-1" style="color:var(--text-main)">القسم</label>
      <select id="editPrdCat" class="input-field w-full px-3 py-2.5 border rounded-xl text-xs" style="background:var(--bg-card);border-color:var(--border);color:var(--text-main)">
        ${['أردوينو ومتحكمات','حساسات','محركات ووحدات','أسلاك ولوحات'].map(c=>`<option value="${c}" ${p.category===c?'selected':''}>${c}</option>`).join('')}
      </select>
    </div>
    <div>
      <label class="block text-xs font-bold mb-1" style="color:var(--text-main)">السعر (${CURRENCY})</label>
      <input type="number" id="editPrdPrice" value="${p.price}" class="input-field w-full px-3 py-2.5 border rounded-xl text-right text-xs" style="background:var(--bg-page);border-color:var(--border);color:var(--text-main)">
    </div>
    <div>
      <label class="block text-xs font-bold mb-1" style="color:var(--text-main)">وصف مختصر</label>
      <input type="text" id="editPrdDesc" value="${p.desc||''}" class="input-field w-full px-3 py-2.5 border rounded-xl text-right text-xs" style="background:var(--bg-page);border-color:var(--border);color:var(--text-main)">
    </div>
    <div>
      <label class="block text-xs font-bold mb-1" style="color:var(--text-main)">تغيير الصورة (اختياري)</label>
      <input type="file" accept="image/*" onchange="handleStoreProductImgUpload(this)" class="w-full text-xs">
    </div>
    <button type="button" onclick="saveStoreProductEdit(${index})" class="w-full py-3 rounded-xl text-white font-bold text-xs" style="background:var(--primary)">حفظ التغييرات</button>
  </div>
  `;
}

async function saveStoreProductEdit(index){
  const name=document.getElementById('editPrdName').value.trim();
  const category=document.getElementById('editPrdCat').value;
  const price=parseInt(document.getElementById('editPrdPrice').value);
  const desc=document.getElementById('editPrdDesc').value.trim();
  if(!name||isNaN(price)){showToast('⚠️ أدخل الاسم والسعر');return;}
  storeProducts[index].name=name;
  storeProducts[index].category=category;
  storeProducts[index].price=price;
  storeProducts[index].desc=desc;
  if(uploadedStoreProductImg) storeProducts[index].image=uploadedStoreProductImg;
  await saveAppSettings();
  closeModal();
  if(typeof renderAdminStoreProducts==='function')renderAdminStoreProducts();
  showToast('✅ تم تحديث القطعة');
}


// ===================== ANALYTICS & INDEPENDENT PRODUCTS TAB =====================
function wrapAdminDashboardRenderer(){
  if(typeof window.renderAdminDashboard==='function' && !window.renderAdminDashboard._tlEnhanced){
    const origRender=window.renderAdminDashboard;
    window.renderAdminDashboard=function(...args){
      const res=origRender.apply(this,args);
      setTimeout(injectAdminAnalyticsAndProductsTabs,0);
      return res;
    };
    window.renderAdminDashboard._tlEnhanced=true;
  }
}

document.addEventListener('DOMContentLoaded', wrapAdminDashboardRenderer);

function _getAdminTabButtons(appContent){
  const allBtns=Array.from(appContent.querySelectorAll('button'));
  const ordersBtn=allBtns.find(b=>b.textContent.includes('الطلبات'));
  if(!ordersBtn||!ordersBtn.parentElement)return {tabBar:null,ordersBtn:null,buttons:[]};
  const tabBar=ordersBtn.parentElement;
  const buttons=Array.from(tabBar.querySelectorAll('button'));
  return {tabBar,ordersBtn,buttons};
}

function _hideCustomAdminPanels(){
  const a=document.getElementById('adminAnalyticsPanel');
  const p=document.getElementById('adminStoreProductsPanel');
  if(a)a.classList.add('hidden');
  if(p)p.classList.add('hidden');
  document.querySelectorAll('[data-tl-hidden-by-custom="1"]').forEach(el=>{
    el.classList.remove('hidden');
    delete el.dataset.tlHiddenByCustom;
  });
  ['adminTabAnalytics','adminTabProducts'].forEach(id=>{
    const b=document.getElementById(id);
    if(b){
      b.style.background='var(--bg-card)';
      b.style.color='var(--text-muted)';
      b.style.border='1px solid var(--border)';
    }
  });
}

function _markHiddenByCustom(el){
  if(!el || el.id==='adminAnalyticsPanel' || el.id==='adminStoreProductsPanel')return;
  if(!el.classList.contains('hidden')){
    el.classList.add('hidden');
    el.dataset.tlHiddenByCustom='1';
  }
}

function _showCustomAdminPanel(panelId, btnId){
  const appContent=document.getElementById('appContent');
  if(!appContent)return;
  const {tabBar,buttons}=_getAdminTabButtons(appContent);

  buttons.forEach(b=>{
    if(b.id!=='adminTabAnalytics'&&b.id!=='adminTabProducts'){
      b.classList.remove('active','text-white');
      b.style.background='var(--bg-card)';
      b.style.color='var(--text-muted)';
    }
  });

  // Walk up from tabBar to appContent and hide ALL siblings after tabBar/ancestor at every level
  let curr=tabBar;
  while(curr && curr!==appContent.parentElement){
    const parent=curr.parentElement;
    if(parent){
      let passed=false;
      Array.from(parent.children).forEach(ch=>{
        if(ch===curr){passed=true;return;}
        if(passed)_markHiddenByCustom(ch);
      });
    }
    if(curr===appContent)break;
    curr=parent;
  }

  // Also explicitly hide known admin content containers if they sit elsewhere
  ['adminServicesList','adminOrdersList','adminSubscribersList','adminMessagesList','adminChatsList','adminOrderFilter'].forEach(id=>{
    const el=document.getElementById(id);
    if(el && (!tabBar || !el.contains(tabBar))){
      _markHiddenByCustom(el);
    }
  });

  ['adminAnalyticsPanel','adminStoreProductsPanel'].forEach(id=>{
    const el=document.getElementById(id);
    if(el)el.classList.toggle('hidden', id!==panelId);
  });

  ['adminTabAnalytics','adminTabProducts'].forEach(id=>{
    const b=document.getElementById(id);
    if(!b)return;
    if(id===btnId){
      b.style.background='var(--primary)';
      b.style.color='#fff';
      b.style.border='1px solid transparent';
    }else{
      b.style.background='var(--bg-card)';
      b.style.color='var(--text-muted)';
      b.style.border='1px solid var(--border)';
    }
  });
}

function injectAdminAnalyticsAndProductsTabs(){
  const appContent=document.getElementById('appContent');
  if(!appContent)return;
  const {tabBar,ordersBtn,buttons}=_getAdminTabButtons(appContent);
  if(!tabBar||!ordersBtn)return;

  if(document.getElementById('adminTabAnalytics'))return;

  // Bind cleanup when any original tab button is clicked
  buttons.forEach(b=>{
    b.addEventListener('click', ()=>{
      _hideCustomAdminPanels();
    });
  });

  const baseCls=ordersBtn.className.replace(/active|text-white/g,'').trim();

  // 1. Analytics Tab BEFORE Orders
  const analyticsBtn=document.createElement('button');
  analyticsBtn.type='button';
  analyticsBtn.id='adminTabAnalytics';
  analyticsBtn.className=baseCls||'px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all';
  analyticsBtn.style.cssText='background:var(--bg-card);color:var(--text-muted);border:1px solid var(--border);';
  analyticsBtn.textContent='📊 تحليلات';
  analyticsBtn.onclick=()=>{
    _showCustomAdminPanel('adminAnalyticsPanel','adminTabAnalytics');
    renderAdminAnalytics();
  };
  tabBar.insertBefore(analyticsBtn, ordersBtn);

  // 2. Independent Products Tab (after Services/الأقسام or at end of tabBar)
  const servicesTabBtn=buttons.find(b=>b.textContent.includes('الأقسام')||b.textContent.includes('الخدمات'));
  const productsBtn=document.createElement('button');
  productsBtn.type='button';
  productsBtn.id='adminTabProducts';
  productsBtn.className=baseCls||'px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all';
  productsBtn.style.cssText='background:var(--bg-card);color:var(--text-muted);border:1px solid var(--border);';
  productsBtn.textContent='🔌 المنتجات';
  productsBtn.onclick=()=>{
    _showCustomAdminPanel('adminStoreProductsPanel','adminTabProducts');
    renderAdminStoreProducts();
  };
  if(servicesTabBtn && servicesTabBtn.nextSibling){
    tabBar.insertBefore(productsBtn, servicesTabBtn.nextSibling);
  }else{
    tabBar.appendChild(productsBtn);
  }

  // Create panels
  const analyticsPanel=document.createElement('div');
  analyticsPanel.id='adminAnalyticsPanel';
  analyticsPanel.className='hidden mt-4 fade-in';
  appContent.appendChild(analyticsPanel);

  const productsPanel=document.createElement('div');
  productsPanel.id='adminStoreProductsPanel';
  productsPanel.className='hidden mt-4 fade-in';
  appContent.appendChild(productsPanel);
}

function renderAdminAnalytics(){
  const panel=document.getElementById('adminAnalyticsPanel');
  if(!panel)return;

  const totalOrders=orders.length;
  const pendingOrders=orders.filter(o=>o.status==='pending').length;
  const activeOrders=orders.filter(o=>o.status==='in_progress'||o.status==='processing').length;
  const doneOrders=orders.filter(o=>o.status==='completed'||o.status==='delivered').length;
  const storeOrdersCount=orders.filter(o=>o.service==='electronics_store').length;
  const serviceOrdersCount=totalOrders-storeOrdersCount;
  const totalRevenue=orders.reduce((sum,o)=>sum+(Number(o.price)||0),0);
  const completedRevenue=orders.filter(o=>o.status==='completed'||o.status==='delivered').reduce((sum,o)=>sum+(Number(o.price)||0),0);
  const totalSubs=Array.isArray(subscribers)?subscribers.length:0;
  const totalProducts=typeof storeProducts!=='undefined'?storeProducts.length:0;
  const inStockProducts=typeof storeProducts!=='undefined'?storeProducts.filter(p=>p.inStock).length:0;

  // Top services breakdown
  const countsMap={};
  orders.forEach(o=>{
    const key=o.service||'other';
    countsMap[key]=(countsMap[key]||0)+1;
  });
  const topList=Object.entries(countsMap).sort((a,b)=>b[1]-a[1]).slice(0,5);

  panel.innerHTML=`
  <div class="space-y-4">
    <div class="grid grid-cols-2 gap-3">
      <div class="p-4 rounded-2xl border shadow-sm" style="background:var(--bg-card);border-color:var(--border)">
        <p class="text-[11px] font-bold" style="color:var(--text-muted)">💰 إجمالي قيمة الطلبات</p>
        <p class="text-lg font-black mt-1" style="color:var(--primary)">${totalRevenue.toLocaleString()} <span class="text-xs">${CURRENCY}</span></p>
        <p class="text-[10px] mt-1 text-emerald-600 font-bold">المكتمل: ${completedRevenue.toLocaleString()} ${CURRENCY}</p>
      </div>
      <div class="p-4 rounded-2xl border shadow-sm" style="background:var(--bg-card);border-color:var(--border)">
        <p class="text-[11px] font-bold" style="color:var(--text-muted)">📦 إجمالي الطلبات</p>
        <p class="text-lg font-black mt-1" style="color:var(--text-main)">${totalOrders}</p>
        <p class="text-[10px] mt-1" style="color:var(--text-muted)">خدمات: ${serviceOrdersCount} • متجر: ${storeOrdersCount}</p>
      </div>
      <div class="p-4 rounded-2xl border shadow-sm" style="background:var(--bg-card);border-color:var(--border)">
        <p class="text-[11px] font-bold" style="color:var(--text-muted)">👥 المشتركين</p>
        <p class="text-lg font-black mt-1" style="color:var(--text-main)">${totalSubs}</p>
        <p class="text-[10px] mt-1 text-blue-600 font-bold">مسجلين بالتطبيق</p>
      </div>
      <div class="p-4 rounded-2xl border shadow-sm" style="background:var(--bg-card);border-color:var(--border)">
        <p class="text-[11px] font-bold" style="color:var(--text-muted)">🔌 منتجات المتجر</p>
        <p class="text-lg font-black mt-1" style="color:#059669">${totalProducts}</p>
        <p class="text-[10px] mt-1" style="color:var(--text-muted)">متوفر: ${inStockProducts} • نفد: ${totalProducts-inStockProducts}</p>
      </div>
    </div>

    <div class="p-4 rounded-2xl border shadow-sm" style="background:var(--bg-card);border-color:var(--border)">
      <h4 class="font-bold text-sm mb-3" style="color:var(--text-main)">📈 حالة الطلبات</h4>
      <div class="grid grid-cols-3 gap-2 text-center">
        <div class="p-2.5 rounded-xl bg-amber-50 text-amber-700">
          <p class="text-base font-black">${pendingOrders}</p>
          <p class="text-[11px] font-bold">قيد الانتظار</p>
        </div>
        <div class="p-2.5 rounded-xl bg-blue-50 text-blue-700">
          <p class="text-base font-black">${activeOrders}</p>
          <p class="text-[11px] font-bold">قيد التنفيذ</p>
        </div>
        <div class="p-2.5 rounded-xl bg-emerald-50 text-emerald-700">
          <p class="text-base font-black">${doneOrders}</p>
          <p class="text-[11px] font-bold">مكتمل</p>
        </div>
      </div>
    </div>

    <div class="p-4 rounded-2xl border shadow-sm" style="background:var(--bg-card);border-color:var(--border)">
      <h4 class="font-bold text-sm mb-3" style="color:var(--text-main)">🏆 الأكثر طلباً</h4>
      ${topList.length===0?'<p class="text-xs text-center py-4" style="color:var(--text-muted)">لا توجد طلبات مسجلة بعد</p>':topList.map(([svcId,cnt])=>{
        const svc=services.find(s=>s.id===svcId);
        const name=svc?svc.title:(svcId==='electronics_store'?'متجر القطع الإلكترونية':svcId);
        const pct=totalOrders?Math.round((cnt/totalOrders)*100):0;
        return `
        <div class="mb-2.5 last:mb-0">
          <div class="flex justify-between text-xs font-bold mb-1">
            <span style="color:var(--text-main)">${name}</span>
            <span style="color:var(--primary)">${cnt} (${pct}%)</span>
          </div>
          <div class="w-full h-2 rounded-full overflow-hidden" style="background:var(--bg-page)">
            <div class="h-full rounded-full" style="width:${pct}%;background:var(--primary)"></div>
          </div>
        </div>
        `;
      }).join('')}
    </div>

    <div class="p-4 rounded-2xl border shadow-sm" style="background:var(--bg-card);border-color:var(--border)">
      <div class="flex items-center justify-between mb-3">
        <h4 class="font-bold text-sm" style="color:var(--text-main)">📦 أحدث الطلبات الواردة</h4>
        <button type="button" onclick="const ob=Array.from(document.querySelectorAll('#appContent button')).find(b=>b.id!=='adminTabAnalytics'&&b.textContent.includes('الطلبات'));if(ob)ob.click();" class="text-xs font-bold" style="color:var(--primary)">إدارة الطلبات ←</button>
      </div>
      ${orders.length===0?'<p class="text-xs text-center py-3" style="color:var(--text-muted)">لا توجد طلبات حالياً</p>':orders.slice(0,5).map(o=>{
        const isDone=o.status==='completed'||o.status==='delivered';
        const badgeCls=isDone?'bg-emerald-50 text-emerald-700':'bg-amber-50 text-amber-700';
        const badgeTxt=isDone?'مكتمل':'قيد التنفيذ';
        return `
        <div class="flex items-center justify-between gap-2 py-2 border-b last:border-b-0" style="border-color:var(--border)">
          <div class="flex-1 min-w-0">
            <p class="font-bold text-xs truncate" style="color:var(--text-main)">${o.title}</p>
            <p class="text-[10px]" style="color:var(--text-muted)">${o.userName||'عميل'} • ${(Number(o.price)||0).toLocaleString()} ${CURRENCY}</p>
          </div>
          <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${badgeCls}">${badgeTxt}</span>
        </div>
        `;
      }).join('')}
    </div>
  </div>
  `;
}

function renderAdminStoreProducts(){
  const panel=document.getElementById('adminStoreProductsPanel');
  if(!panel)return;
  const list=typeof storeProducts!=='undefined'?storeProducts:[];
  panel.innerHTML=`
  <div class="space-y-3">
    <div class="flex items-center justify-between flex-wrap gap-2">
      <div>
        <h3 class="font-bold text-sm" style="color:var(--text-main)">🔌 إدارة المنتجات (المتجر الإلكتروني)</h3>
        <p class="text-[11px]" style="color:var(--text-muted)">إدارة مستقلة للأردوينو والحساسات والأسعار والمخزون</p>
      </div>
      <button type="button" onclick="showAddStoreProductForm()" class="px-3.5 py-2 rounded-xl text-xs font-bold text-white shadow-sm" style="background:linear-gradient(135deg,#059669,#0d9488)">+ إضافة منتج</button>
    </div>
    <div class="space-y-2.5">
      ${list.length===0?'<p class="text-xs text-center py-8 rounded-2xl border" style="background:var(--bg-card);border-color:var(--border);color:var(--text-muted)">لا توجد منتجات حالياً</p>':list.map((p,idx)=>`
      <div class="p-3.5 rounded-2xl border flex flex-col gap-2.5" style="background:var(--bg-card);border-color:var(--border)">
        <div class="flex items-start gap-3">
          <div class="relative flex-shrink-0">
            <img src="${p.image||'no.jpg'}" class="w-14 h-14 rounded-xl object-cover border" style="border-color:var(--border)">
            <button type="button" onclick="quickUploadStoreProductImage(${idx})" title="رفع صورة المنتج" class="absolute -bottom-1 -left-1 w-6 h-6 rounded-full text-[11px] flex items-center justify-center shadow border bg-white">📷</button>
          </div>
          <div class="flex-1 min-w-0">
            <h5 class="font-bold text-sm leading-snug" style="color:var(--text-main)">${p.name}</h5>
            <p class="text-xs mt-0.5 line-clamp-2" style="color:var(--text-muted)">${p.desc||''}</p>
            <div class="flex items-center gap-2 mt-1">
              <span class="text-xs font-black" style="color:var(--primary)">${Number(p.price).toLocaleString()} ${CURRENCY}</span>
              <span class="text-[10px] px-2 py-0.5 rounded-md font-bold" style="background:rgba(16,185,129,0.1);color:#059669">${p.category||'عام'}</span>
            </div>
          </div>
        </div>
        <div class="flex items-center justify-between pt-2 border-t" style="border-color:var(--border)">
          <button type="button" onclick="toggleStoreProductStock(${idx})" class="px-3 py-1 rounded-xl text-xs font-bold ${p.inStock?'bg-emerald-50 text-emerald-700':'bg-red-50 text-red-600'}">${p.inStock?'✅ متوفر':'🚫 نفد'}</button>
          <div class="flex items-center gap-1.5">
            <button type="button" onclick="quickUploadStoreProductImage(${idx})" class="w-8 h-8 rounded-xl flex items-center justify-center bg-amber-50 text-sm">📷</button>
            <button type="button" onclick="editStoreProduct(${idx})" class="w-8 h-8 rounded-xl flex items-center justify-center bg-blue-50 text-blue-600 text-sm">✏️</button>
            <button type="button" onclick="deleteStoreProduct(${idx})" class="w-8 h-8 rounded-xl flex items-center justify-center bg-red-50 text-red-600 text-sm">🗑️</button>
          </div>
        </div>
      </div>
      `).join('')}
    </div>
  </div>
  `;
}
