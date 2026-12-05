// ===================== THEME =====================
function applyTheme(themeName){
currentTheme=themeName;
document.body.setAttribute('data-theme',themeName);
try{localStorage.setItem('technolearn-theme',themeName);}catch(e){}
showToast('🎨 تم تغيير المظهر');
}
function loadSavedTheme(){
try{
const saved=localStorage.getItem('technolearn-theme');
if(saved){currentTheme=saved;document.body.setAttribute('data-theme',saved);}
}catch(e){}
}

