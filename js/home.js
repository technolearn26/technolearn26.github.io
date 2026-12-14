function renderHomeRecentOrders(){
  if(!Array.isArray(orders)||orders.length===0)return '';
  const latest=orders.slice(0,3);
  return `
  <div class="mb-6 fade-in">
    <div class="flex items-center justify-between mb-3">
      <h3 class="font-bold text-sm flex items-center gap-2" style="color:var(--text-main)">
        <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>طلباتي الأخيرة (${orders.length})
      </h3>
      <button type="button" onclick="navigateTo('orders')" class="text-xs font-bold" style="color:var(--primary)">عرض الكل ←</button>
    </div>
    <div class="space-y-2">
      ${latest.map(o=>{
        const isDone=o.status==='completed'||o.status==='delivered';
        const isActive=o.status==='in_progress'||o.status==='processing';
        const badgeCls=isDone?'bg-emerald-50 text-emerald-700':(isActive?'bg-blue-50 text-blue-700':'bg-amber-50 text-amber-700');
        const badgeTxt=isDone?'✓ مكتمل':(isActive?'⚙️ قيد التنفيذ':'⏳ قيد الانتظار');
        return `
        <div onclick="showOrderDetails('${o.id}')" class="p-3 rounded-2xl border flex items-center justify-between gap-3 cursor-pointer hover:opacity-90 transition-all" style="background:var(--bg-card);border-color:var(--border)">
          <div class="flex-1 min-w-0">
            <p class="font-bold text-xs truncate" style="color:var(--text-main)">${o.title}</p>
            <p class="text-[11px] mt-0.5" style="color:var(--text-muted)">${o.date||''} • ${(Number(o.price)||0).toLocaleString()} ${CURRENCY}</p>
          </div>
          <span class="px-2.5 py-1 rounded-full text-[10px] font-bold whitespace-nowrap ${badgeCls}">${badgeTxt}</span>
        </div>
        `;
      }).join('')}
    </div>
  </div>
  `;
}

// ===================== HOME (COMPACT SERVICE CARDS + IMAGE UPLOAD + EXTERNAL TOOLS) =====================
function renderHome(container){
const avatarHtml=currentUser?.avatar
?`<img src="${currentUser.avatar}" class="w-14 h-14 rounded-2xl object-cover border-2 border-white/30">`
:`<div class="w-14 h-14 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center border border-white/20">
<svg class="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
</div>`;

const activeBanners=(bannerImages&&bannerImages.length>0)
?bannerImages
:services.slice(0,4).map(s=>({title:s.title,subtitle:s.desc,price:s.price,image:s.image,color:s.color,icon:s.icon}));

const bannerHtml=bannerEnabled?`
<div class="ad-carousel mb-6 shadow-xl" style="box-shadow:0 10px 40px rgba(30,58,95,0.15);">
<div class="ad-carousel-track" id="adCarouselTrack">
${activeBanners.map(b=>`
<div class="ad-carousel-slide relative">
<img src="${b.image}" class="w-full h-40 object-cover" alt="${b.title||''}">
<div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
<div class="absolute bottom-0 left-0 right-0 p-4">
${b.title?`<h3 class="text-white font-bold text-lg">${b.title}</h3>`:''}
${b.subtitle?`<p class="text-white/80 text-sm">${b.subtitle}</p>`:''}
${b.price?`<p class="text-amber-300 font-bold text-sm mt-1">${b.price}</p>`:''}
</div>
</div>
`).join('')}
</div>
</div>
<div class="ad-carousel-dots mb-6">
${activeBanners.map((_,i)=>`<div class="ad-carousel-dot ${i===0?'active':''}" onclick="goToAdSlide(${i})"></div>`).join('')}
</div>
`:'';

const technoHtml=(technoEnabled && technoPages && technoPages.length>0)?`
<div class="mb-6 fade-in" style="animation-delay:0.35s">
<div class="flex items-center justify-between mb-1">
<h3 class="text-base font-bold flex items-center gap-2" style="color:var(--text-main)">
<span class="w-1.5 h-1.5 rounded-full" style="background:var(--accent)"></span>خدمات Techno
</h3>
</div>
<p class="text-xs mb-3" style="color:var(--text-muted)">صفحات خدمية (اسحب للتمرير)</p>
<div class="flex items-start gap-4 overflow-x-auto pb-2" style="scrollbar-width:none;-webkit-overflow-scrolling:touch;">
${technoPages.map(p=>`
<a href="${p.url||'#'}" target="_blank" rel="noopener noreferrer" class="flex-shrink-0 flex flex-col items-center w-20 group text-center">
<div class="w-16 h-16 rounded-full p-0.5 shadow-md transition-transform group-hover:scale-105" style="background:linear-gradient(135deg,var(--primary),var(--accent));">
<img src="${p.image||'no.jpg'}" alt="${p.title}" class="w-full h-full rounded-full object-cover bg-white">
</div>
<span class="text-[11px] font-bold mt-2 line-clamp-2 leading-tight" style="color:var(--text-main)">${p.title}</span>
</a>
`).join('')}
</div>
</div>
`:'';

container.innerHTML=`
<div class="fade-in">
${bannerHtml}

<div class="rounded-3xl p-6 text-white mb-6 shadow-xl" style="background:linear-gradient(135deg,var(--primary) 0%,var(--primary-light) 100%);box-shadow:0 10px 40px rgba(30,58,95,0.2);">
<div class="flex items-center justify-between mb-4">
<div>
<p class="text-white/80 text-sm mb-1">مرحباً بك 👋</p>
<h2 class="text-xl font-black">${currentUser?.name||'زائر'}</h2>
</div>
${avatarHtml}
</div>
<p class="text-white/80 text-sm leading-relaxed">نحن هنا لمساعدتك في إنجاز بحوثك ومشاريعك بأعلى جودة وفي أسرع وقت</p>
<button onclick="navigateTo('newOrder')" class="mt-4 bg-white px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-blue-50 transition-all shadow-lg flex items-center gap-2" style="color:var(--primary);">
ابدأ طلب جديد
<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/></svg>
</button>
</div>

${renderHomeRecentOrders()}
<div class="grid grid-cols-3 gap-3 mb-6 fade-in" style="animation-delay:0.1s">
<div class="rounded-2xl p-4 border text-center shadow-sm" style="background:var(--bg-card);border-color:var(--border);">
<div class="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-2" style="background:rgba(59,130,246,0.1)">
<svg class="w-5 h-5 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>
</div>
<p class="text-2xl font-black" style="color:var(--text-main)">${orders.length}</p>
<p class="text-xs font-medium" style="color:var(--text-muted)">الطلبات</p>
</div>
<div class="rounded-2xl p-4 border text-center shadow-sm" style="background:var(--bg-card);border-color:var(--border);">
<div class="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-2" style="background:rgba(16,185,129,0.1)">
<svg class="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
</div>
<p class="text-2xl font-black" style="color:var(--text-main)">${orders.filter(o=>o.status==='completed').length}</p>
<p class="text-xs font-medium" style="color:var(--text-muted)">مكتملة</p>
</div>
<div class="rounded-2xl p-4 border text-center shadow-sm" style="background:var(--bg-card);border-color:var(--border);">
<div class="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-2" style="background:rgba(245,158,11,0.1)">
<svg class="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
</div>
<p class="text-2xl font-black" style="color:var(--text-main)">${orders.filter(o=>o.status==='in_progress').length}</p>
<p class="text-xs font-medium" style="color:var(--text-muted)">قيد التنفيذ</p>
</div>
</div>

<h3 class="text-base font-bold mb-3 flex items-center gap-2 fade-in" style="animation-delay:0.2s;color:var(--text-main)">
<span class="w-1.5 h-1.5 rounded-full" style="background:var(--primary)"></span>خدماتنا
</h3>
<div class="grid grid-cols-3 gap-2.5 mb-6 fade-in" style="animation-delay:0.3s">
${services.map(s=>`
<div onclick="selectService('${s.id}')" class="service-card service-card-compact rounded-2xl p-2.5 border shadow-sm flex flex-col items-center text-center justify-between" style="background:var(--bg-card);border-color:var(--border);">
<div class="w-full flex flex-col items-center">
<div class="service-card-thumb w-14 h-14 rounded-xl overflow-hidden mb-2 flex items-center justify-center relative" style="background:rgba(30,58,95,0.06);">
${s.image?`
<img src="${s.image}" alt="${s.title}" class="w-full h-full object-cover" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';">
<div class="w-full h-full bg-gradient-to-br ${s.color} items-center justify-center hidden">
<svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">${s.icon}</svg>
</div>
`:`
<div class="w-full h-full bg-gradient-to-br ${s.color} flex items-center justify-center">
<svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">${s.icon}</svg>
</div>
`}
</div>
<h4 class="font-bold text-xs leading-snug mb-1 line-clamp-2" style="color:var(--text-main)">${s.title}</h4>
</div>
<div class="w-full">
<p class="text-[10px] font-bold ${s.textColor} truncate">${(s.isStore||s.id==='electronics_store')?(s.price==='مجاني'?'🛍️ اطلب قطعك الآن':s.price):s.price}</p>
${(isAdmin && (typeof adminViewMode === 'undefined' || adminViewMode !== 'user'))?`
<button type="button" onclick="event.stopPropagation(); triggerServiceImageUpload('${s.id}')" class="mt-1.5 w-full py-1 px-1.5 rounded-lg text-[10px] font-bold border transition-all hover:opacity-80" style="background:rgba(30,58,95,0.08);border-color:var(--border);color:var(--primary)">
📷 رفع صورة
</button>
`:''}
</div>
</div>
`).join('')}
</div>

${technoHtml}

<h3 class="text-base font-bold mb-3 flex items-center gap-2 fade-in" style="animation-delay:0.4s;color:var(--text-main)">
<span class="w-1.5 h-1.5 rounded-full" style="background:var(--primary)"></span>آخر الطلبات
</h3>
<div class="space-y-3 mb-6 fade-in" style="animation-delay:0.5s">
${orders.length===0?'<p class="text-xs text-center py-6 rounded-2xl border" style="background:var(--bg-card);border-color:var(--border);color:var(--text-muted)">لا توجد طلبات حتى الآن — ابدأ طلبك الأول الآن!</p>':orders.slice(0,2).map(o=>renderOrderCard(o)).join('')}
</div>
${orders.length>2?`<button onclick="navigateTo('orders')" class="w-full text-center font-bold text-sm py-3 mb-6 rounded-xl transition-all hover:opacity-80" style="color:var(--primary)">عرض جميع الطلبات →</button>`:''}

<div class="text-center py-6 border-t" style="border-color:var(--border)">
<p class="text-xs mb-3" style="color:var(--text-muted)">تابعنا على وسائل التواصل</p>
<div class="flex items-center justify-center gap-3">
<a href="${socialLinks.facebook||'#'}" target="_blank" class="social-link w-10 h-10 rounded-xl flex items-center justify-center transition-all" style="background:rgba(59,130,246,0.1)">
<svg class="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
</a>
<a href="${socialLinks.instagram||'#'}" target="_blank" class="social-link w-10 h-10 rounded-xl flex items-center justify-center transition-all" style="background:rgba(236,72,153,0.1)">
<svg class="w-5 h-5 text-pink-500" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
</a>
<a href="${socialLinks.whatsapp||'#'}" target="_blank" title="واتساب: 07862890657" class="social-link w-10 h-10 rounded-xl flex items-center justify-center transition-all" style="background:rgba(16,185,129,0.12)">
<svg class="w-5 h-5 text-emerald-500" fill="currentColor" viewBox="0 0 24 24"><path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.531.078-1.203.109-1.938-.125-.453-.141-1.031-.328-1.766-.641-3.094-1.328-5.109-4.453-5.266-4.656-.156-.203-1.266-1.688-1.266-3.219s.797-2.281 1.078-2.594c.281-.313.609-.391.813-.391.203 0 .406 0 .578.016.188.016.438-.078.688.531.25.609.859 2.094.938 2.25.078.156.125.344.016.547-.109.203-.156.344-.313.516-.156.172-.328.391-.469.531-.156.156-.313.328-.141.641.172.313.781 1.297 1.672 2.094 1.156 1.031 2.125 1.344 2.438 1.5.313.156.5.125.688-.078.188-.203.781-.906.984-1.219.203-.313.406-.266.688-.156.281.109 1.781.844 2.094 1 .313.156.516.234.594.359.078.125.078.734-.172 1.438z"/></svg>
</a>
<a href="${socialLinks.telegram||'#'}" target="_blank" class="social-link w-10 h-10 rounded-xl flex items-center justify-center transition-all" style="background:rgba(14,165,233,0.1)">
<svg class="w-5 h-5 text-sky-400" fill="currentColor" viewBox="0 0 24 24"><path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
</a>
</div>
</div>
</div>
`;
if(bannerEnabled)startAdCarousel();else stopAdCarousel();
}

function triggerServiceImageUpload(serviceId){
if(!isAdmin){showToast('⚠️ هذه الميزة متاحة للإدارة فقط');return;}
let input=document.getElementById('serviceCardImgInput');
if(!input){
input=document.createElement('input');
input.type='file';
input.id='serviceCardImgInput';
input.accept='image/*';
input.className='hidden';
document.body.appendChild(input);
}
input.value='';
input.onchange=async function(){
if(!input.files||!input.files[0])return;
const svc=services.find(s=>s.id===serviceId);
if(!svc)return;
try{
showToast('🔄 جاري رفع وضغط الصورة...');
const compressed=await compressImageToBase64(input.files[0],320,0.8);
svc.image=compressed;
await saveAppSettings();
const content=document.getElementById('appContent');
if(content&&currentScreen==='home')renderHome(content);
showToast('✅ تم تحديث صورة الكرت بنجاح');
}catch(err){
console.error(err);
showToast('⚠️ تعذر رفع الصورة');
}
};
input.click();
}

function renderOrderCard(order){
const service=services.find(s=>s.id===order.service);
const st=order.status==='completed'
?{label:'مكتمل',bg:'bg-emerald-50',text:'text-emerald-700',dot:'bg-emerald-500',bar:'bg-emerald-500'}
:order.status==='in_progress'
?{label:'قيد التنفيذ',bg:'bg-amber-50',text:'text-amber-700',dot:'bg-amber-500',bar:'bg-amber-500'}
:{label:'معلق',bg:'bg-slate-50',text:'text-slate-600',dot:'bg-slate-400',bar:'bg-slate-400'};

return `
<div onclick="showOrderDetails('${order.id}')" class="order-card rounded-2xl p-4 border shadow-sm cursor-pointer" style="background:var(--bg-card);border-color:var(--border);">
<div class="flex items-start justify-between mb-3">
<div class="flex-1">
<div class="flex items-center gap-2 mb-1">
<span class="text-xs font-bold" style="color:var(--text-muted)">${order.id}</span>
<span class="px-2 py-0.5 rounded-lg text-[10px] font-bold ${st.bg} ${st.text} flex items-center gap-1">
<span class="w-1 h-1 rounded-full ${st.dot}"></span>${st.label}
</span>
</div>
<h4 class="font-bold text-sm" style="color:var(--text-main)">${order.title}</h4>
<p class="text-xs mt-0.5" style="color:var(--text-muted)">${service?.title||''}</p>
</div>
<div class="text-left">
<p class="text-lg font-black" style="color:var(--text-main)">${order.price.toLocaleString()} <span class="text-xs font-normal" style="color:var(--text-muted)">${CURRENCY}</span></p>
</div>
</div>
<div class="flex items-center gap-3">
<div class="flex-1">
<div class="w-full h-2 rounded-full overflow-hidden" style="background:var(--border)">
<div class="h-full ${st.bar} rounded-full transition-all" style="width:${order.progress}%"></div>
</div>
</div>
<span class="text-xs font-medium" style="color:var(--text-muted)">${order.progress}%</span>
</div>
</div>
`;
}

// ===================== NEW ORDER =====================
function renderNewOrder(container){
const orderServices=services.filter(s=>!s.externalUrl);
container.innerHTML=`
<div class="fade-in">
<h2 class="text-xl font-black mb-1" style="color:var(--text-main)">طلب جديد</h2>
<p class="text-sm mb-6" style="color:var(--text-muted)">اختر الخدمة التي تحتاجها</p>
<div class="space-y-2.5 mb-6">
${orderServices.map(s=>`
<div onclick="selectService('${s.id}')" id="svc-${s.id}" class="service-card rounded-2xl p-3.5 border-2 shadow-sm flex items-center gap-3" style="background:var(--bg-card);border-color:var(--border);">
${s.image?`<img src="${s.image}" alt="${s.title}" class="w-12 h-12 rounded-xl object-cover shadow-md flex-shrink-0">`:`
<div class="w-12 h-12 bg-gradient-to-br ${s.color} rounded-xl flex items-center justify-center shadow-md flex-shrink-0">
<svg class="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">${s.icon}</svg>
</div>`}
<div class="flex-1 min-w-0">
<h4 class="font-bold text-sm" style="color:var(--text-main)">${s.title}</h4>
<p class="text-xs mt-0.5 line-clamp-1" style="color:var(--text-muted)">${s.desc}</p>
<div class="flex items-center gap-1.5 mt-1.5 flex-wrap">
${s.features.map(f=>`<span class="px-1.5 py-0.5 rounded-md text-[10px] font-medium ${s.bgLight} ${s.textColor}">${f}</span>`).join('')}
</div>
</div>
<div class="text-left flex-shrink-0">
<p class="text-xs font-bold ${s.textColor}">${s.price}</p>
<div class="w-5 h-5 rounded-full border-2 mt-1 ml-auto flex items-center justify-center check-circle" style="border-color:var(--border)">
<svg class="w-3 h-3 text-white opacity-0 check-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7"/></svg>
</div>
</div>
</div>
`).join('')}
</div>
</div>
`;
}

function selectService(serviceId){
selectedService=services.find(s=>s.id===serviceId);
if(selectedService && (selectedService.isStore || selectedService.id==='electronics_store')){
openElectronicsStore();
return;
}
if(selectedService && selectedService.externalUrl){
window.location.href=selectedService.externalUrl;
return;
}
document.querySelectorAll('.service-card').forEach(card=>{
card.classList.remove('selected');
const check=card.querySelector('.check-circle');
const icon=card.querySelector('.check-icon');
if(check){check.style.background='';check.style.borderColor='';}
if(icon)icon.style.opacity='0';
});
const selectedCard=document.getElementById('svc-'+serviceId);
if(selectedCard){
selectedCard.classList.add('selected');
const check=selectedCard.querySelector('.check-circle');
const icon=selectedCard.querySelector('.check-icon');
if(check){check.style.background='var(--primary)';check.style.borderColor='var(--primary)';}
if(icon)icon.style.opacity='1';
}
setTimeout(()=>showOrderForm(),300);
}

function showOrderForm(){
const modal=document.getElementById('modalOverlay');
const body=document.getElementById('modalBody');
document.getElementById('modalTitle').textContent=selectedService.title;
modal.classList.remove('hidden');
modal.classList.add('flex');

body.innerHTML=`
<div class="space-y-5">
<div class="rounded-2xl p-4 border" style="background:rgba(30,58,95,0.05);border-color:rgba(30,58,95,0.1)">
<div class="flex items-center gap-3">
<div class="w-10 h-10 bg-gradient-to-br ${selectedService.color} rounded-xl flex items-center justify-center">
<svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">${selectedService.icon}</svg>
</div>
<div>
<p class="font-bold text-sm" style="color:var(--text-main)">${selectedService.title}</p>
<p class="text-xs font-bold" style="color:var(--primary)">${selectedService.price}</p>
</div>
</div>
</div>
<div>
<label class="block text-sm font-bold mb-2" style="color:var(--text-main)">عنوان الطلب *</label>
<input type="text" id="formTitle" class="input-field w-full px-4 py-3 border rounded-xl focus:outline-none transition-all text-right" style="background:var(--bg-page);border-color:var(--border);color:var(--text-main)" placeholder="مثال: بحث في الذكاء الاصطناعي">
</div>
<div>
<label class="block text-sm font-bold mb-2" style="color:var(--text-main)">تفاصيل الطلب *</label>
<textarea id="formDetails" rows="4" class="input-field w-full px-4 py-3 border rounded-xl focus:outline-none transition-all resize-none text-right" style="background:var(--bg-page);border-color:var(--border);color:var(--text-main)" placeholder="اشرح تفاصيل طلبك بالكامل..."></textarea>
</div>
<div class="grid grid-cols-2 gap-3">
<div>
<label class="block text-sm font-bold mb-2" style="color:var(--text-main)">عدد الصفحات</label>
<select id="formPages" class="input-field w-full px-4 py-3 border rounded-xl focus:outline-none cursor-pointer" style="background:var(--bg-card);border-color:var(--border);color:var(--text-main)">
<option value="10">10 صفحات</option><option value="20">20 صفحة</option><option value="30">30 صفحة</option><option value="50">50 صفحة</option><option value="100">100 صفحة</option>
</select>
</div>
<div>
<label class="block text-sm font-bold mb-2" style="color:var(--text-main)">الموعد النهائي</label>
<input type="date" id="formDeadline" class="input-field w-full px-4 py-3 border rounded-xl focus:outline-none text-right" style="background:var(--bg-card);border-color:var(--border);color:var(--text-main)">
</div>
</div>
<button onclick="submitOrder()" class="w-full text-white py-4 rounded-2xl font-bold text-base transition-all shadow-lg hover:shadow-xl active:scale-[0.98]" style="background:linear-gradient(135deg,var(--primary) 0%,var(--primary-light) 100%)">إرسال الطلب</button>
</div>
`;
}

async function submitOrder(){
const title=document.getElementById('formTitle').value.trim();
const details=document.getElementById('formDetails').value.trim();
if(!title||!details){showToast('⚠️ الرجاء تعبئة جميع الحقول الإلزامية');return;}
const pages=document.getElementById('formPages')?.value||'10';
const deadline=document.getElementById('formDeadline')?.value||'';
const price=selectedService.basePrice*parseInt(pages);
const orderId='ORD-'+new Date().getFullYear()+'-'+String(Math.floor(1000+Math.random()*9000));
const newOrder={
id:orderId,
userId:currentUser?.uid||'',
userName:currentUser?.name||'مستخدم',
userPhone:currentUser?.phone||'',
userEmail:currentUser?.email||'',
service:selectedService.id,
title:title,
details:details,
pages:parseInt(pages),
deadline:deadline,
status:'pending',
progress:0,
price:price,
date:new Date().toISOString().split('T')[0],
createdAt:Date.now(),
steps:[
{label:'استلام الطلب',done:true,time:new Date().toLocaleString('ar-SA',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})},
{label:'تنفيذ البحث',done:false,time:null},
{label:'المراجعة',done:false,time:null},
{label:'التسليم',done:false,time:null}
],
paid:false,
downloadUrl:null
};

try{
showToast('🔄 جاري إرسال الطلب للإدارة...');
await fbDb.collection('orders').doc(orderId).set(newOrder);
if(currentUser?.uid){
await fbDb.collection('users').doc(currentUser.uid).update({
orders:firebase.firestore.FieldValue.increment(1)
}).catch(()=>{});
}
orders.unshift(newOrder);
closeModal();
showToast('✅ تم إرسال طلبك للإدارة بنجاح!');
document.getElementById('notifBadge').classList.remove('hidden');
setTimeout(()=>{navigateTo('orders');},800);
}catch(err){
console.error(err);
showToast('⚠️ تعذر إرسال الطلب، تأكد من تحديث قواعد Firestore');
}
}

// ===================== ELECTRONICS STORE =====================
let activeStoreCategory = 'الكل';
let storeSearchQuery = '';

function openElectronicsStore(){
  activeStoreCategory = 'الكل';
  storeSearchQuery = '';
  renderElectronicsStore();
}

function renderElectronicsStore(){
  const content = document.getElementById('appContent');
  if(!content) return;
  const cats = ['الكل', ...Array.from(new Set(storeProducts.map(p => p.category || 'أخرى')))];
  const q = storeSearchQuery.trim().toLowerCase();
  const filtered = storeProducts.filter(p => {
    const matchCat = activeStoreCategory === 'الكل' || p.category === activeStoreCategory;
    const matchQ = !q || p.name.toLowerCase().includes(q) || (p.desc || '').toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  const totalQty = storeCart.reduce((s, i) => s + i.qty, 0);
  const totalPrice = storeCart.reduce((s, i) => s + (i.price * i.qty), 0);

  content.innerHTML = `
  <div class="fade-in pb-24">
    <div class="flex items-center justify-between mb-4">
      <button type="button" onclick="navigateTo('home')" class="px-3 py-2 rounded-xl text-xs font-bold border flex items-center gap-1.5" style="background:var(--bg-card);border-color:var(--border);color:var(--text-main)">
        <span>→</span> رجوع للرئيسية
      </button>
      <button type="button" onclick="showStoreCartModal()" class="px-3.5 py-2 rounded-xl text-xs font-bold text-white shadow flex items-center gap-1.5" style="background:linear-gradient(135deg,#059669,#0d9488)">
        <span>🛒 السلة</span>
        <span class="px-1.5 py-0.5 rounded-full text-[10px] bg-white text-emerald-700 font-black">${totalQty}</span>
      </button>
    </div>

    <div class="rounded-2xl p-4 text-white mb-4 shadow-md" style="background:linear-gradient(135deg,#065f46 0%,#0d9488 100%)">
      <h2 class="text-base font-black">🔌 متجر القطع الإلكترونية</h2>
      <p class="text-xs text-white/85 mt-1">أردوينو، حساسات، محركات، ومستلزمات مشاريع التخرج</p>
    </div>

    <div class="mb-3">
      <input type="text" value="${storeSearchQuery}" oninput="storeSearchQuery=this.value;renderElectronicsStore()" placeholder="🔍 ابحث عن قطعة (مثل: Arduino, Ultrasonic, DHT11)..." class="input-field w-full px-4 py-2.5 border rounded-xl text-xs focus:outline-none text-right" style="background:var(--bg-card);border-color:var(--border);color:var(--text-main)">
    </div>

    <div class="flex gap-2 overflow-x-auto pb-2 mb-4 no-scrollbar">
      ${cats.map(c => `
        <button type="button" onclick="activeStoreCategory='${c}';renderElectronicsStore()" class="px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border transition-all ${activeStoreCategory===c?'text-white border-transparent shadow-sm':''}" style="${activeStoreCategory===c?'background:var(--primary);':'background:var(--bg-card);border-color:var(--border);color:var(--text-muted)'}">
          ${c}
        </button>
      `).join('')}
    </div>

    ${filtered.length===0 ? `
      <div class="text-center py-12 rounded-2xl border" style="background:var(--bg-card);border-color:var(--border)">
        <p class="text-2xl mb-2">🔍</p>
        <p class="text-sm font-bold" style="color:var(--text-main)">لا توجد منتجات مطابقة</p>
      </div>
    ` : `
      <div class="grid grid-cols-2 gap-3">
        ${filtered.map(p => {
          const inCart = storeCart.find(i => i.id === p.id);
          return `
          <div class="store-product-card rounded-2xl border p-3 flex flex-col justify-between shadow-sm" style="background:var(--bg-card);border-color:var(--border)">
            <div>
              <div class="w-full h-24 rounded-xl overflow-hidden mb-2.5 flex items-center justify-center relative" style="background:rgba(16,185,129,0.08)">
                <img src="${p.image||'no.jpg'}" alt="${p.name}" class="w-full h-full object-cover" onerror="this.style.display='none';this.nextElementSibling.style.display='flex';">
                <div class="w-full h-full items-center justify-center text-2xl hidden">🔌</div>
                ${!p.inStock?`<span class="absolute top-1.5 right-1.5 px-2 py-0.5 rounded-md text-[10px] font-bold bg-red-600 text-white">نفد</span>`:''}
              </div>
              <span class="inline-block text-[10px] font-bold px-2 py-0.5 rounded-md mb-1" style="background:rgba(16,185,129,0.1);color:#059669">${p.category||'عام'}</span>
              <h4 class="font-bold text-xs leading-snug line-clamp-2" style="color:var(--text-main)">${p.name}</h4>
              <p class="text-[11px] mt-1 line-clamp-2" style="color:var(--text-muted)">${p.desc||''}</p>
            </div>
            <div class="mt-3 pt-2 border-t" style="border-color:var(--border)">
              <p class="font-black text-xs mb-2" style="color:var(--primary)">${Number(p.price).toLocaleString()} ${CURRENCY}</p>
              ${!p.inStock ? `
                <button disabled class="w-full py-1.5 rounded-xl text-[11px] font-bold bg-slate-100 text-slate-400 cursor-not-allowed">غير متوفر</button>
              ` : inCart ? `
                <div class="flex items-center justify-between rounded-xl px-2 py-1" style="background:rgba(16,185,129,0.12)">
                  <button type="button" onclick="updateStoreCartQty('${p.id}',1)" class="w-6 h-6 rounded-lg bg-emerald-600 text-white font-bold text-xs flex items-center justify-center">+</button>
                  <span class="font-black text-xs text-emerald-700">${inCart.qty}</span>
                  <button type="button" onclick="updateStoreCartQty('${p.id}',-1)" class="w-6 h-6 rounded-lg bg-white text-emerald-700 font-bold text-xs flex items-center justify-center border">-</button>
                </div>
              ` : `
                <button type="button" onclick="addToStoreCart('${p.id}')" class="w-full py-1.5 rounded-xl text-[11px] font-bold text-white shadow-sm active:scale-95 transition-all" style="background:linear-gradient(135deg,#059669,#0d9488)">+ أضف للسلة</button>
              `}
            </div>
          </div>
          `;
        }).join('')}
      </div>
    `}

    ${totalQty > 0 ? `
      <div class="fixed bottom-20 left-4 right-4 max-w-md mx-auto z-30">
        <button type="button" onclick="showStoreCartModal()" class="w-full py-3.5 px-4 rounded-2xl text-white font-bold text-xs shadow-xl flex items-center justify-between" style="background:linear-gradient(135deg,#065f46,#059669)">
          <span>🛒 إتمام الطلب (${totalQty} قطعة)</span>
          <span class="font-black text-sm">${totalPrice.toLocaleString()} ${CURRENCY}</span>
        </button>
      </div>
    ` : ''}
  </div>
  `;
}

function addToStoreCart(productId){
  const p = storeProducts.find(x => x.id === productId);
  if(!p || !p.inStock) return;
  const existing = storeCart.find(i => i.id === productId);
  if(existing){ existing.qty++; }
  else { storeCart.push({id:p.id, name:p.name, price:Number(p.price), qty:1}); }
  showToast('✅ تمت إضافة ' + p.name + ' للسلة');
  renderElectronicsStore();
}

function updateStoreCartQty(productId, delta){
  const idx = storeCart.findIndex(i => i.id === productId);
  if(idx === -1) return;
  storeCart[idx].qty += delta;
  if(storeCart[idx].qty <= 0) storeCart.splice(idx, 1);
  renderElectronicsStore();
  if(!document.getElementById('modalOverlay').classList.contains('hidden') && document.getElementById('storeCheckoutAddress')){
    showStoreCartModal();
  }
}

function showStoreCartModal(){
  const modal = document.getElementById('modalOverlay');
  const body = document.getElementById('modalBody');
  document.getElementById('modalTitle').textContent = '🛒 سلة المشتريات';
  modal.classList.remove('hidden');
  modal.classList.add('flex');

  if(storeCart.length === 0){
    body.innerHTML = `
      <div class="text-center py-8 space-y-3">
        <p class="text-4xl">🛒</p>
        <p class="text-sm font-bold" style="color:var(--text-main)">السلة فارغة حالياً</p>
        <button type="button" onclick="closeModal()" class="px-5 py-2.5 rounded-xl text-xs font-bold text-white" style="background:var(--primary)">تصفح القطع</button>
      </div>
    `;
    return;
  }

  const total = storeCart.reduce((s, i) => s + (i.price * i.qty), 0);
  body.innerHTML = `
  <div class="space-y-4">
    <div class="space-y-2 max-h-56 overflow-y-auto">
      ${storeCart.map(item => `
        <div class="flex items-center justify-between gap-2 p-2.5 rounded-xl border" style="background:var(--bg-page);border-color:var(--border)">
          <div class="flex-1 min-w-0">
            <p class="font-bold text-xs truncate" style="color:var(--text-main)">${item.name}</p>
            <p class="text-[11px] font-bold" style="color:var(--primary)">${(item.price * item.qty).toLocaleString()} ${CURRENCY}</p>
          </div>
          <div class="flex items-center gap-1.5">
            <button type="button" onclick="updateStoreCartQty('${item.id}',1)" class="w-6 h-6 rounded-lg bg-emerald-600 text-white font-bold text-xs">+</button>
            <span class="font-bold text-xs w-5 text-center" style="color:var(--text-main)">${item.qty}</span>
            <button type="button" onclick="updateStoreCartQty('${item.id}',-1)" class="w-6 h-6 rounded-lg bg-red-50 text-red-600 font-bold text-xs border">-</button>
          </div>
        </div>
      `).join('')}
    </div>

    <div class="p-3 rounded-xl flex items-center justify-between font-black text-sm" style="background:rgba(16,185,129,0.1);color:#065f46">
      <span>المجموع الكلي:</span>
      <span>${total.toLocaleString()} ${CURRENCY}</span>
    </div>

    <div>
      <label class="block text-xs font-bold mb-1" style="color:var(--text-main)">رقم الهاتف للتواصل *</label>
      <input type="tel" id="storeCheckoutPhone" value="${currentUser?.phone||''}" class="input-field w-full px-3 py-2.5 border rounded-xl text-right text-xs" style="background:var(--bg-page);border-color:var(--border);color:var(--text-main)" placeholder="07XXXXXXXXX">
    </div>
    <div>
      <label class="block text-xs font-bold mb-1" style="color:var(--text-main)">عنوان التوصيل *</label>
      <input type="text" id="storeCheckoutAddress" class="input-field w-full px-3 py-2.5 border rounded-xl text-right text-xs" style="background:var(--bg-page);border-color:var(--border);color:var(--text-main)" placeholder="المحافظة - المنطقة - أقرب نقطة دالة">
    </div>
    <div>
      <label class="block text-xs font-bold mb-1" style="color:var(--text-main)">ملاحظات إضافية (اختياري)</label>
      <textarea id="storeCheckoutNotes" rows="2" class="input-field w-full px-3 py-2 border rounded-xl text-right text-xs resize-none" style="background:var(--bg-page);border-color:var(--border);color:var(--text-main)" placeholder="أي تفاصيل إضافية..."></textarea>
    </div>

    <button type="button" onclick="submitStoreOrder()" class="w-full py-3.5 rounded-2xl text-white font-bold text-sm shadow-lg" style="background:linear-gradient(135deg,#059669,#0d9488)">
      ✅ تأكيد وإرسال الطلب
    </button>
  </div>
  `;
}

async function submitStoreOrder(){
  if(storeCart.length === 0) return;
  const phone = document.getElementById('storeCheckoutPhone')?.value.trim() || '';
  const address = document.getElementById('storeCheckoutAddress')?.value.trim() || '';
  const notes = document.getElementById('storeCheckoutNotes')?.value.trim() || '';
  if(!phone || !address){
    showToast('⚠️ الرجاء إدخال رقم الهاتف وعنوان التوصيل');
    return;
  }

  const totalQty = storeCart.reduce((s, i) => s + i.qty, 0);
  const totalPrice = storeCart.reduce((s, i) => s + (i.price * i.qty), 0);
  const itemsText = storeCart.map(i => `• ${i.name} × ${i.qty} = ${(i.price * i.qty).toLocaleString()} ${CURRENCY}`).join('\n');
  const fullDetails = `القطع المطلوبة:\n${itemsText}\n\nرقم الهاتف: ${phone}\nالعنوان: ${address}${notes ? '\nملاحظات: ' + notes : ''}`;

  const orderId = 'STR-' + new Date().getFullYear() + '-' + String(Math.floor(1000 + Math.random() * 9000));
  const newOrder = {
    id: orderId,
    userId: currentUser?.uid || '',
    userName: currentUser?.name || 'مستخدم',
    userPhone: phone,
    userEmail: currentUser?.email || '',
    service: 'electronics_store',
    title: `طلب قطع إلكترونية (${totalQty} قطعة)`,
    details: fullDetails,
    pages: totalQty,
    deadline: '',
    status: 'pending',
    progress: 0,
    price: totalPrice,
    date: new Date().toISOString().split('T')[0],
    createdAt: Date.now(),
    steps: [
      {label:'استلام الطلب',done:true,time:new Date().toLocaleString('ar-SA',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})},
      {label:'تجهيز القطع',done:false,time:null},
      {label:'التوصيل',done:false,time:null},
      {label:'التسليم',done:false,time:null}
    ],
    paid: false,
    downloadUrl: null
  };

  try{
    showToast('🔄 جاري إرسال طلب القطع...');
    await fbDb.collection('orders').doc(orderId).set(newOrder);
    if(currentUser?.uid){
      await fbDb.collection('users').doc(currentUser.uid).update({
        orders: firebase.firestore.FieldValue.increment(1)
      }).catch(()=>{});
    }
    orders.unshift(newOrder);
    storeCart = [];
    closeModal();
    showToast('✅ تم إرسال طلب القطع الإلكترونية بنجاح!');
    const badge = document.getElementById('notifBadge');
    if(badge) badge.classList.remove('hidden');
    setTimeout(() => navigateTo('orders'), 700);
  }catch(err){
    console.error(err);
    showToast('⚠️ تعذر إرسال الطلب، تحقق من الاتصال');
  }
}


// ===================== CARD HOVER / TOUCH ZOOM + SCROLL RESET =====================
(function initCardZoomOnScroll(){
  if(window._tlCardZoomInit)return;
  window._tlCardZoomInit=true;
  const clearAll=()=>document.querySelectorAll('.card-zoomed').forEach(el=>el.classList.remove('card-zoomed'));
  document.addEventListener('pointerover',(e)=>{
    const card=e.target.closest('.service-card, .store-product-card');
    clearAll();
    if(card)card.classList.add('card-zoomed');
  },{passive:true});
  document.addEventListener('pointerout',(e)=>{
    const card=e.target.closest('.service-card, .store-product-card');
    if(card && !card.contains(e.relatedTarget))card.classList.remove('card-zoomed');
  },{passive:true});
  document.addEventListener('touchstart',(e)=>{
    const card=e.target.closest('.service-card, .store-product-card');
    clearAll();
    if(card)card.classList.add('card-zoomed');
  },{passive:true});
  window.addEventListener('scroll', clearAll, {passive:true, capture:true});
})();
