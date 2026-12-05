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
