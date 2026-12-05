// ===================== MODAL & TOAST =====================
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
},2500);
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
