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
CV_MAKER_SERVICE
];

let bannerEnabled = true;
let bannerImages = [];
let technoEnabled = true;
let technoPages = [
{id:'tp_1',title:'منصة TECHNO',image:'no.jpg',url:'https://technolearn26.github.io/'},
{id:'tp_2',title:'قناة التليجرام',image:'no.jpg',url:'https://t.me/technolearn'}
];
let socialLinks = {
  facebook: 'https://facebook.com/technolearn',
  instagram: 'https://instagram.com/technolearn',
  twitter: 'https://twitter.com/technolearn',
  telegram: 'https://t.me/technolearn',
  whatsapp: 'https://wa.me/9647701234567'
};

function applySocialLinksToAuth(){
  const links=document.querySelectorAll('#authScreen a.social-link');
  const keys=['facebook','instagram','twitter','telegram','whatsapp'];
  links.forEach((a,i)=>{
    const k=keys[i];
    if(k&&socialLinks[k])a.href=socialLinks[k];
  });
}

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
}
if(typeof d.bannerEnabled==='boolean')bannerEnabled=d.bannerEnabled;
if(Array.isArray(d.bannerImages))bannerImages=d.bannerImages;
if(typeof d.technoEnabled==='boolean')technoEnabled=d.technoEnabled;
if(Array.isArray(d.technoPages))technoPages=d.technoPages;
if(Array.isArray(d.welcomeMessages)&&d.welcomeMessages.length>0)welcomeMessages=d.welcomeMessages;
if(d.socialLinks&&typeof d.socialLinks==='object'){socialLinks={...socialLinks,...d.socialLinks};}
applySocialLinksToAuth();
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
welcomeMessages,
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
