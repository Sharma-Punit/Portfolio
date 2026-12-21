const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');
function navigation(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.querySelector('path').setAttribute('d',open?'M5 5l14 14M5 19 19 5':'M3 8h18M3 16h18');
}
menu.addEventListener('click',()=>navigation(!nav.classList.contains('open')));
document.addEventListener('click',event=>{if(!menu.contains(event.target))navigation(false)});
document.addEventListener('keydown',event=>{
  if(event.key==='Escape' && nav.classList.contains('open')){
    navigation(false);
    menu.focus();
  }
});
document.addEventListener('focusin',event=>{
  if(!nav.contains(event.target)&&!menu.contains(event.target))navigation(false);
});

