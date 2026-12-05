// ===================== CHAT =====================
function renderChat(container){
container.innerHTML=`
<div class="fade-in h-[calc(100vh-200px)] flex flex-col">
<h2 class="text-xl font-black mb-1" style="color:var(--text-main)">الدعم الفني</h2>
<p class="text-sm mb-4" style="color:var(--text-muted)">تواصل مع فريقنا مباشرة</p>
<div class="flex-1 rounded-2xl border overflow-hidden flex flex-col" style="background:var(--bg-card);border-color:var(--border)">
<div class="flex-1 overflow-y-auto p-4 space-y-4" id="chatMessages">
<div class="flex items-start gap-3">
<div class="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style="background:linear-gradient(135deg,var(--primary) 0%,var(--primary-light) 100%)">
<svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
</div>
<div class="rounded-2xl rounded-tr-sm px-4 py-3 max-w-[80%]" style="background:var(--bg-page)">
<p class="text-sm" style="color:var(--text-main)">مرحباً! 👋 أنا مساعد TECHNOLEARN. كيف يمكنني مساعدتك اليوم؟</p>
</div>
</div>
<div class="flex items-start gap-3 flex-row-reverse">
<div class="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style="background:var(--border)">
<svg class="w-4 h-4" style="color:var(--text-muted)" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
</div>
<div class="rounded-2xl rounded-tl-sm px-4 py-3 max-w-[80%]" style="background:var(--primary)">
<p class="text-sm text-white">أريد الاستفسار عن سعر مشروع تخرج</p>
</div>
</div>
<div class="flex items-start gap-3">
<div class="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style="background:linear-gradient(135deg,var(--primary) 0%,var(--primary-light) 100%)">
<svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
</div>
<div class="rounded-2xl rounded-tr-sm px-4 py-3 max-w-[80%]" style="background:var(--bg-page)">
<p class="text-sm" style="color:var(--text-main)">سعيد بمساعدتك! 💡 سعر مشروع التخرج يبدأ من <strong>185,000 ${CURRENCY}</strong></p>
</div>
</div>
</div>
<div class="p-3 border-t" style="border-color:var(--border)">
<div class="flex items-center gap-2">
<input type="text" id="chatInput" class="flex-1 px-4 py-3 border rounded-xl focus:outline-none text-right text-sm" style="background:var(--bg-page);border-color:var(--border);color:var(--text-main)" placeholder="اكتب رسالتك...">
<button onclick="sendMessage()" class="w-11 h-11 rounded-xl flex items-center justify-center hover:opacity-90 transition-all" style="background:var(--primary)">
<svg class="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/></svg>
</button>
</div>
</div>
</div>
</div>
`;
}

function sendMessage(){
const input=document.getElementById('chatInput');
const msg=input.value.trim();
if(!msg)return;
const container=document.getElementById('chatMessages');
container.innerHTML+=`
<div class="flex items-start gap-3 flex-row-reverse fade-in">
<div class="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style="background:var(--border)">
<svg class="w-4 h-4" style="color:var(--text-muted)" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
</div>
<div class="rounded-2xl rounded-tl-sm px-4 py-3 max-w-[80%]" style="background:var(--primary)">
<p class="text-sm text-white">${msg}</p>
</div>
</div>
`;
input.value='';
container.scrollTop=container.scrollHeight;
setTimeout(()=>{
container.innerHTML+=`
<div class="flex items-start gap-3 fade-in">
<div class="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0" style="background:linear-gradient(135deg,var(--primary) 0%,var(--primary-light) 100%)">
<svg class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"/></svg>
</div>
<div class="rounded-2xl rounded-tr-sm px-4 py-3 max-w-[80%]" style="background:var(--bg-page)">
<p class="text-sm" style="color:var(--text-main)">شكراً لتواصلك! 💬 سيتم الرد عليك من قبل أحد المختصين قريباً.</p>
</div>
</div>
`;
container.scrollTop=container.scrollHeight;
},1500);
}


