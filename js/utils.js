// ===================== MODAL, TOAST & SMART NOTIFICATIONS =====================
let liveNotifications = [];
let unreadChatCount = 0;

function closeModal(){
document.getElementById('modalOverlay').classList.add('hidden');
document.getElementById('modalOverlay').classList.remove('flex');
}

function showToast(msg){
const toast=document.getElementById('toast');
document.getElementById('toastMsg').textContent=msg;
toast.classList.remove('-translate-y-20','opacity-0');
toast.classList.add('translate-y-0','opacity-100');
setTimeout(()=>{
toast.classList.remove('translate-y-0','opacity-100');
toast.classList.add('-translate-y-20','opacity-0');
},3000);
}

function playNotificationSound(){
try{
const AudioCtx=window.AudioContext||window.webkitAudioContext;
if(!AudioCtx)return;
const ctx=new AudioCtx();
const osc=ctx.createOscillator();
const gain=ctx.createGain();
osc.type='sine';
osc.frequency.setValueAtTime(880,ctx.currentTime);
osc.frequency.exponentialRampToValueAtTime(1174,ctx.currentTime+0.12);
gain.gain.setValueAtTime(0.08,ctx.currentTime);
gain.gain.exponentialRampToValueAtTime(0.001,ctx.currentTime+0.3);
osc.connect(gain);
gain.connect(ctx.destination);
osc.start();
osc.stop(ctx.currentTime+0.3);
}catch(e){}
}

function requestBrowserNotifications(){
if(!('Notification' in window)){
showToast('⚠️ متصفحك لا يدعم إشعارات النظام');
return;
}
Notification.requestPermission().then((perm)=>{
if(perm==='granted'){
showToast('✅ تم تفعيل إشعارات الهاتف والمتصفح بنجاح');
}else{
showToast('ℹ️ يمكنك تفعيل الإشعارات من إعدادات المتصفح');
}
});
}

function updateNotificationBadges(){
const notifBadge=document.getElementById('notifBadge');
if(notifBadge){
const total=liveNotifications.length+unreadChatCount;
if(total>0){
notifBadge.textContent=total>9?'9+':total;
notifBadge.classList.remove('hidden');
}else{
notifBadge.classList.add('hidden');
}
}
const navChat=document.getElementById('nav-chat');
if(navChat){
let dot=document.getElementById('chatUnreadDot');
if(unreadChatCount>0){
if(!dot){
dot=document.createElement('span');
dot.id='chatUnreadDot';
dot.className='absolute top-1 right-3 w-2.5 h-2.5 bg-red-500 rounded-full notif-dot';
navChat.classList.add('relative');
navChat.appendChild(dot);
}
}else if(dot){
dot.remove();
}
}
}

function triggerSmartNotification(title,body,targetScreen='home'){
liveNotifications.unshift({
title,
body,
time:new Date().toLocaleTimeString('ar-IQ',{hour:'2-digit',minute:'2-digit'}),
targetScreen
});
if(liveNotifications.length>20)liveNotifications.pop();
updateNotificationBadges();
playNotificationSound();
showToast('🔔 '+title+': '+body);

if('Notification' in window && Notification.permission==='granted'){
try{
if('serviceWorker' in navigator){
navigator.serviceWorker.ready.then((reg)=>{
reg.showNotification(title,{
body,
icon:'no.jpg',
badge:'no.jpg',
vibrate:[200,100,200]
});
}).catch(()=>{});
}else{
const n=new Notification(title,{body,icon:'no.jpg'});
n.onclick=()=>{
window.focus();
if(targetScreen&&!isAdmin&&typeof navigateTo==='function')navigateTo(targetScreen);
n.close();
};
}
}catch(e){}
}
}

// ===================== IMAGE COMPRESSION HELPER =====================
function compressImageToBase64(file,maxWidth=500,quality=0.75){
return new Promise((resolve,reject)=>{
const reader=new FileReader();
reader.onload=function(e){
const img=new Image();
img.onload=function(){
const canvas=document.createElement('canvas');
let w=img.width;
let h=img.height;
if(w>maxWidth){
h=Math.round((h*maxWidth)/w);
w=maxWidth;
}
canvas.width=w;
canvas.height=h;
const ctx=canvas.getContext('2d');
ctx.drawImage(img,0,0,w,h);
resolve(canvas.toDataURL('image/jpeg',quality));
};
img.onerror=reject;
img.src=e.target.result;
};
reader.onerror=reject;
reader.readAsDataURL(file);
});
}
