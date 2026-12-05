// ===================== AD CAROUSEL =====================
function startAdCarousel(){
if(adCarouselInterval)clearInterval(adCarouselInterval);
adCarouselInterval=setInterval(()=>{
adCarouselIndex++;
const track=document.getElementById('adCarouselTrack');
const dots=document.querySelectorAll('.ad-carousel-dot');
if(!track)return;
const slides=track.children;
if(adCarouselIndex>=slides.length)adCarouselIndex=0;
track.style.transform='translateX('+(-adCarouselIndex*100)+'%)';
dots.forEach((d,i)=>d.classList.toggle('active',i===adCarouselIndex));
},4000);
}
function stopAdCarousel(){if(adCarouselInterval){clearInterval(adCarouselInterval);adCarouselInterval=null;}}
function goToAdSlide(index){
adCarouselIndex=index;
const track=document.getElementById('adCarouselTrack');
const dots=document.querySelectorAll('.ad-carousel-dot');
if(track)track.style.transform='translateX('+(-index*100)+'%)';
dots.forEach((d,i)=>d.classList.toggle('active',i===index));
}

// ===================== NAVIGATION =====================
function navigateTo(screen){
currentScreen=screen;
document.querySelectorAll('.nav-item').forEach(el=>{
el.classList.remove('active','text-[var(--primary)]');
el.classList.add('text-slate-400');
});
const navId=screen==='newOrder'?'nav-new':'nav-'+screen;
const activeNav=document.getElementById(navId);
if(activeNav){
activeNav.classList.add('active');
activeNav.classList.remove('text-slate-400');
activeNav.style.color='var(--primary)';
}
const content=document.getElementById('appContent');
content.innerHTML='';
switch(screen){
case 'home':renderHome(content);break;
case 'orders':renderOrders(content);break;
case 'newOrder':renderNewOrder(content);break;
case 'chat':renderChat(content);break;
case 'profile':renderProfile(content);break;
}
}

