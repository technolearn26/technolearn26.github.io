// ===================== CONFIG =====================
const CURRENCY = 'د.ع';
const CURRENCY_LABEL = 'دينار عراقي';

// ===================== DATA =====================
let currentUser = null;
let currentScreen = 'home';
let selectedService = null;
let pendingRegData = null;
let nameEdited = false;
let currentTheme = 'calm-blue';

const EXAM_MAKER_SERVICE = {
  id: 'exam_maker',
  title: 'صمم الأسئلة الامتحانية',
  desc: 'صانع الأوراق الامتحانية لجميع المراحل',
  icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>',
  color: 'from-indigo-500 to-blue-600',
  bgLight: 'bg-indigo-50',
  textColor: 'text-indigo-600',
  price: 'مجاني',
  basePrice: 0,
  externalUrl: 'waraqati.html',
  features: ['جميع المراحل', 'تصدير PDF وصورة', 'رموز رياضية', 'فروع متعددة'],
  image: 'no.jpg'
};

const CV_MAKER_SERVICE = {
  id: 'cv_maker',
  title: 'منشئ السيرة الذاتية ATS',
  desc: 'أنشئ سيرتك الذاتية المتوافقة مع ATS مجاناً',
  icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2"/>',
  color: 'from-sky-500 to-blue-600',
  bgLight: 'bg-sky-50',
  textColor: 'text-sky-600',
  price: 'مجاني',
  basePrice: 0,
  externalUrl: 'waraqati-cv.html',
  features: ['متوافق مع ATS', 'تصدير PDF', '4 لغات', 'قوالب احترافية'],
  image: 'no.jpg'
};

const GRAD_SUPERVISOR_SERVICE = {
  id: 'grad_supervisor',
  title: 'مشرف مشروع التخرج',
  desc: 'مساعد ومشرف ذكي لإعداد وهيكلة مشاريع التخرج',
  icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"/>',
  color: 'from-purple-500 to-indigo-600',
  bgLight: 'bg-purple-50',
  textColor: 'text-purple-600',
  price: 'مجاني',
  basePrice: 0,
  externalUrl: 'technolearn.html',
  features: ['هيكلة المشروع', 'توليد البرومبتات', 'تصدير PDF', 'توجيه أكاديمي'],
  image: 'no.jpg'
};

const CERT_MAKER_SERVICE = {
  id: 'cert_maker',
  title: 'صانع الشهادات',
  desc: 'صمم شهادات التقدير والتخرج الاحترافية مجاناً',
  icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/>',
  color: 'from-amber-500 to-orange-600',
  bgLight: 'bg-amber-50',
  textColor: 'text-amber-600',
  price: 'مجاني',
  basePrice: 0,
  externalUrl: 'technolearn1-certificate-maker-v2.html',
  features: ['قوالب جاهزة', 'تعديل فوري', 'دعم العربية', 'تصدير عالي الدقة'],
  image: 'no.jpg'
};

const MOSTAMSAKAT_SERVICE = {
  id: 'mostamsakat',
  title: 'ترتيب المستمسكات',
  desc: 'تنظيم وتجهيز المستمسكات والوثائق الرسمية للطباعة',
  icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2"/>',
  color: 'from-teal-500 to-emerald-600',
  bgLight: 'bg-teal-50',
  textColor: 'text-teal-600',
  price: 'مجاني',
  basePrice: 0,
  externalUrl: 'mostamsakat.html',
  features: ['ترتيب ذكي', 'ضبط الأبعاد', 'جاهز للطباعة', 'حفظ PDF'],
  image: 'no.jpg'
};

const ELECTRONICS_STORE_SERVICE = {
  id: 'electronics_store',
  title: 'متجر القطع الإلكترونية',
  desc: 'تسوق أردوينو وحساسات ومستلزمات المشاريع',
  icon: '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"/>',
  color: 'from-emerald-500 to-teal-600',
  bgLight: 'bg-emerald-50',
  textColor: 'text-emerald-600',
  price: '🛍️ اطلب قطعك الآن',
  basePrice: 0,
  isStore: true,
  features: ['أردوينو ومتحكمات', 'حساسات متنوعة', 'توصيل سريع', 'دعم للمشاريع'],
  image: 'no.jpg'
};

let services = [
{id:'research',title:'إنشاء بحث علمي',desc:'بحوث أكاديمية احترافية بمعايير الجامعات',
icon:'<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>',
color:'from-blue-500 to-blue-600',bgLight:'bg-blue-50',textColor:'text-blue-600',
price:'يبدأ من 55,000 '+CURRENCY,basePrice:5500,features:['مقدمة وخاتمة','مراجع علمية موثقة','تنسيق APA/MLA','فحص انتحال'],
image:'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400&h=250&fit=crop'},
{id:'report',title:'تقرير احترافي',desc:'تقارير تحليلية وإحصائية متكاملة',
icon:'<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>',
color:'from-amber-500 to-amber-600',bgLight:'bg-amber-50',textColor:'text-amber-600',
price:'يبدأ من 75,000 '+CURRENCY,basePrice:7500,features:['رسوم بيانية','تحليل إحصائي','توصيات عملية','عرض تقديمي'],
image:'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=250&fit=crop'},
{id:'graduation',title:'مشروع تخرج',desc:'مشاريع تخرج كاملة مع الدفاع',
icon:'<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>',
color:'from-emerald-500 to-emerald-600',bgLight:'bg-emerald-50',textColor:'text-emerald-600',
price:'يبدأ من 185,000 '+CURRENCY,basePrice:18500,features:['كامل الأبواب','عرض PowerPoint','سكربت الدفاع','دعم حتى القبول'],
image:'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=400&h=250&fit=crop'},
{id:'plagiarism',title:'استلال وانتحال',desc:'فحص وتعديل نسبة الاستلال',
icon:'<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>',
color:'from-violet-500 to-violet-600',bgLight:'bg-violet-50',textColor:'text-violet-600',
price:'يبدأ من 18,000 '+CURRENCY,basePrice:1800,features:['فحص Turnitin','تعديل المحتوى','تقرير مطابق','ضمان القبول'],
image:'https://images.unsplash.com/photo-1456324504439-367cee3b3c32?w=400&h=250&fit=crop'},
{id:'translation',title:'ترجمة ملفات',desc:'ترجمة احترافية مع مراجعة لغوية',
icon:'<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"/>',
color:'from-rose-500 to-rose-600',bgLight:'bg-rose-50',textColor:'text-rose-600',
price:'يبدأ من 11,000 '+CURRENCY+'/صفحة',basePrice:1100,features:['ترجمة بشرية','مراجعة لغوية','تنسيق المحتوى','سرية تامة'],
image:'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400&h=250&fit=crop'},
{id:'summary',title:'تلخيص وتحليل',desc:'تلخيص كتب وأبحاث مع تحليل عميق',
icon:'<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4 6h16M4 10h16M4 14h16M4 18h16"/>',
color:'from-cyan-500 to-cyan-600',bgLight:'bg-cyan-50',textColor:'text-cyan-600',
price:'يبدأ من 30,000 '+CURRENCY,basePrice:3000,features:['تلخيص ذكي','نقاط رئيسية','خريطة ذهنية','مراجع كاملة'],
image:'https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?w=400&h=250&fit=crop'},
EXAM_MAKER_SERVICE,
CV_MAKER_SERVICE,
GRAD_SUPERVISOR_SERVICE,
CERT_MAKER_SERVICE,
MOSTAMSAKAT_SERVICE,
ELECTRONICS_STORE_SERVICE
];

let bannerEnabled = true;
let bannerImages = [];
let technoEnabled = true;
let technoPages = [
{id:'tp_1',title:'منصة TECHNO',image:'no.jpg',url:'https://technolearn26.github.io/'},
{id:'tp_2',title:'قناة التليجرام',image:'no.jpg',url:'https://t.me/technolearn892'}
];
let appLogo = '';
let headerLogo = '';

let socialLinks = {
  facebook: 'https://www.facebook.com/share/1RFmXkv8Rr/',
  instagram: 'https://www.instagram.com/technolearn.26?cnvx=eHlyenV3aDBxZ2Jl',
  whatsapp: 'https://wa.me/9647862890657',
  telegram: 'https://t.me/technolearn892'
};


function _applyLogoToContainer(root, logoSrc){
  if(!root)return;
  const targets=[];
  const explicit=root.querySelectorAll('[data-app-logo], #appLogoBox, #headerLogoBox, #authLogoBox, #splashLogoBox');
  if(explicit.length>0){
    explicit.forEach(el=>targets.push(el));
  }else{
    const candidates=root.querySelectorAll('div, span');
    candidates.forEach(el=>{
      if(el.querySelector('img[data-orig-logo]')){
        targets.push(el);
        return;
      }
      if(el.children.length<=4 && el.textContent.replace(/\s+/g,'')==='TL'){
        const hasChildTL=Array.from(el.children).some(c=>c.textContent.replace(/\s+/g,'')==='TL');
        if(!hasChildTL) targets.push(el);
      }
    });
  }
  targets.forEach(el=>{
    if(!el.dataset.origLogoHtml){
      el.dataset.origLogoHtml=el.innerHTML;
      el.dataset.origLogoOverflow=el.style.overflow||'';
      el.dataset.origLogoPadding=el.style.padding||'';
    }
    if(logoSrc){
      el.innerHTML='<img src="'+logoSrc+'" alt="TECHNOLEARN" data-orig-logo="1" style="width:100%;height:100%;object-fit:cover;border-radius:inherit;display:block;">';
      el.style.overflow='hidden';
      el.style.padding='0';
    }else if(el.dataset.origLogoHtml){
      el.innerHTML=el.dataset.origLogoHtml;
      el.style.overflow=el.dataset.origLogoOverflow||'';
      el.style.padding=el.dataset.origLogoPadding||'';
    }
  });
}

function applyAppLogos(){
  const authSrc=appLogo||headerLogo||'';
  const hdrSrc=headerLogo||appLogo||'';
  ['splashScreen','authScreen','registerScreen'].forEach(id=>{
    _applyLogoToContainer(document.getElementById(id), authSrc);
  });
  const mainApp=document.getElementById('mainApp');
  if(mainApp){
    const hdr=mainApp.querySelector('header')||mainApp.firstElementChild;
    _applyLogoToContainer(hdr, hdrSrc);
  }
}

function applySocialLinksToAuth(){
  const links=document.querySelectorAll('#authScreen a.social-link');
  const waSvg='<svg class="w-5 h-5 text-emerald-500" fill="currentColor" viewBox="0 0 24 24"><path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.375c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.531.078-1.203.109-1.938-.125-.453-.141-1.031-.328-1.766-.641-3.094-1.328-5.109-4.453-5.266-4.656-.156-.203-1.266-1.688-1.266-3.219s.797-2.281 1.078-2.594c.281-.313.609-.391.813-.391.203 0 .406 0 .578.016.188.016.438-.078.688.531.25.609.859 2.094.938 2.25.078.156.125.344.016.547-.109.203-.156.344-.313.516-.156.172-.328.391-.469.531-.156.156-.313.328-.141.641.172.313.781 1.297 1.672 2.094 1.156 1.031 2.125 1.344 2.438 1.5.313.156.5.125.688-.078.188-.203.781-.906.984-1.219.203-.313.406-.266.688-.156.281.109 1.781.844 2.094 1 .313.156.516.234.594.359.078.125.078.734-.172 1.438z"/></svg>';
  links.forEach((a)=>{
    const href=(a.getAttribute('href')||'').toLowerCase();
    const html=a.innerHTML;
    if(href.includes('facebook')){
      a.href=socialLinks.facebook||'#';
    }else if(href.includes('instagram')){
      a.href=socialLinks.instagram||'#';
    }else if(href.includes('twitter')||href.includes('x.com')||html.includes('M18.244')){
      a.href=socialLinks.whatsapp||'#';
      a.title='واتساب: 07862890657';
      a.style.background='rgba(16,185,129,0.12)';
      a.innerHTML=waSvg;
    }else if(href.includes('wa.me')||href.includes('whatsapp')){
      a.href=socialLinks.whatsapp||'#';
      a.title='واتساب: 07862890657';
    }else if(href.includes('t.me')||href.includes('telegram')){
      a.href=socialLinks.telegram||'#';
    }
  });
}


let storeCart = [];
let storeProducts = [
  {id:'prd_uno',name:'Arduino Uno R3',category:'أردوينو ومتحكمات',price:12000,desc:'لوحة أردوينو أونو R3 مع كابل USB للمشاريع والبحوث',inStock:true,image:'no.jpg'},
  {id:'prd_nano',name:'Arduino Nano V3',category:'أردوينو ومتحكمات',price:8000,desc:'لوحة أردوينو نانو صغيرة الحجم مناسبة للمشاريع المدمجة',inStock:true,image:'no.jpg'},
  {id:'prd_esp32',name:'ESP32 WiFi + Bluetooth',category:'أردوينو ومتحكمات',price:13000,desc:'متحكم ذكي مدمج بواي فاي وبلوتوث لمشاريع إنترنت الأشياء IoT',inStock:true,image:'no.jpg'},
  {id:'prd_hcsr04',name:'حساس المسافة Ultrasonic HC-SR04',category:'حساسات',price:3000,desc:'حساس قياس المسافة بالموجات فوق الصوتية بدقة عالية',inStock:true,image:'no.jpg'},
  {id:'prd_dht11',name:'حساس الحرارة والرطوبة DHT11',category:'حساسات',price:3500,desc:'حساس رقمي لقياس درجة الحرارة والرطوبة المحيطة',inStock:true,image:'no.jpg'},
  {id:'prd_pir',name:'حساس الحركة PIR HC-SR501',category:'حساسات',price:4000,desc:'حساس كشف الحركة بالأشعة تحت الحمراء لأنظمة الحماية',inStock:true,image:'no.jpg'},
  {id:'prd_ir',name:'حساس الأشعة تحت الحمراء IR',category:'حساسات',price:2500,desc:'حساس تتبع المسار وتجنب العوائق للروبوتات',inStock:true,image:'no.jpg'},
  {id:'prd_sg90',name:'محرك سيرفو Servo SG90',category:'محركات ووحدات',price:4500,desc:'محرك سيرفو دقيق بزاوية 180 درجة للروبوتات والأذرع الآلية',inStock:true,image:'no.jpg'},
  {id:'prd_l298n',name:'درايفر محركات L298N',category:'محركات ووحدات',price:5000,desc:'وحدة قيادة والتحكم بمحركين DC أو محرك خطوي',inStock:true,image:'no.jpg'},
  {id:'prd_bread',name:'لوحة تجارب Breadboard + أسلاك',category:'أسلاك ولوحات',price:6000,desc:'لوحة تجارب 830 نقطة مع حزمة أسلاك توصيل متعددة الألوان',inStock:true,image:'no.jpg'}
];

let orders = [];
let subscribers = [];

let welcomeMessages = [
{id:1,title:'ترحيب عام',content:'مرحباً بك في TECHNOLEARN! 🎉 نحن سعداء بانضمامك إلينا. نحن هنا لمساعدتك في إنجاز بحوثك ومشاريعك بأعلى جودة.',active:true},
{id:2,title:'عرض خاص',content:'أهلاً بك! استخدم كود WELCOME10 واحصل على خصم 10% على أول طلب لك! 🎁',active:false}
];

let isAdmin = false;
let adCarouselIndex = 0;
let adCarouselInterval = null;

// ===================== APP SETTINGS SYNC (FIRESTORE) =====================
async function loadAppSettings(){
try{
const doc=await fbDb.collection('settings').doc('app').get();
if(doc.exists){
const d=doc.data();
if(Array.isArray(d.services)&&d.services.length>0){
services=d.services;
if(!services.some(s=>s.id==='exam_maker'||s.externalUrl==='waraqati.html')){
services.push(EXAM_MAKER_SERVICE);
}
if(!services.some(s=>s.id==='cv_maker'||s.externalUrl==='waraqati-cv.html')){
services.push(CV_MAKER_SERVICE);
}
if(!services.some(s=>s.id==='grad_supervisor'||s.externalUrl==='technolearn.html')){
services.push(GRAD_SUPERVISOR_SERVICE);
}
if(!services.some(s=>s.id==='cert_maker'||s.externalUrl==='technolearn1-certificate-maker-v2.html')){
services.push(CERT_MAKER_SERVICE);
}
if(!services.some(s=>s.id==='mostamsakat'||s.externalUrl==='mostamsakat.html')){
services.push(MOSTAMSAKAT_SERVICE);
}
const existingStore=services.find(s=>s.id==='electronics_store'||s.isStore);
if(!existingStore){
services.push(ELECTRONICS_STORE_SERVICE);
}else if(existingStore.price==='مجاني'||existingStore.price==='تسوق الآن'){
existingStore.price='🛍️ اطلب قطعك الآن';
}
}
if(typeof d.bannerEnabled==='boolean')bannerEnabled=d.bannerEnabled;
if(Array.isArray(d.bannerImages))bannerImages=d.bannerImages;
if(typeof d.technoEnabled==='boolean')technoEnabled=d.technoEnabled;
if(Array.isArray(d.technoPages))technoPages=d.technoPages;
if(Array.isArray(d.storeProducts)&&d.storeProducts.length>0)storeProducts=d.storeProducts;
if(Array.isArray(d.welcomeMessages)&&d.welcomeMessages.length>0)welcomeMessages=d.welcomeMessages;
if(d.socialLinks&&typeof d.socialLinks==='object'){
const oldDefaults=['https://facebook.com/technolearn','https://instagram.com/technolearn','https://twitter.com/technolearn','https://t.me/technolearn','https://t.me/technolearn.26','https://wa.me/9647701234567'];
['facebook','instagram','whatsapp','telegram'].forEach(k=>{
if(d.socialLinks[k]&&!oldDefaults.includes(d.socialLinks[k]))socialLinks[k]=d.socialLinks[k];
});
}
if(typeof d.appLogo==='string')appLogo=d.appLogo;
if(typeof d.headerLogo==='string')headerLogo=d.headerLogo;
applySocialLinksToAuth();
applyAppLogos();
}
}catch(err){
console.error('loadAppSettings error:',err);
}
}

async function saveAppSettings(){
try{
await fbDb.collection('settings').doc('app').set({
services,
bannerEnabled,
bannerImages,
technoEnabled,
technoPages,
storeProducts,
welcomeMessages,
appLogo,
headerLogo,
socialLinks,
updatedAt:Date.now()
});
}catch(err){
console.error('saveAppSettings error:',err);
showToast('⚠️ تعذر حفظ الإعدادات، تحقق من قواعد Firestore');
}
}

// ===================== INIT =====================
setTimeout(()=>{
document.getElementById('splashScreen').style.display='none';
if(!fbAuth.currentUser && !isAdmin){
document.getElementById('authScreen').classList.remove('hidden');
}
},2500);

document.addEventListener('DOMContentLoaded',()=>{if(typeof applyAppLogos==='function')applyAppLogos();if(typeof applySocialLinksToAuth==='function')applySocialLinksToAuth();});
