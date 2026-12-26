'use strict';
const base=new URL('./',window.location.href).href;
const buttons=[...document.querySelectorAll('[data-device]')];
function select(device, focus=false){
  for(const button of buttons){
    const active=button.dataset.device===device;
    button.setAttribute('aria-selected',String(active));button.tabIndex=active?0:-1;
    document.getElementById('panel-'+button.dataset.device).hidden=!active;
    if(active && focus)button.focus();
  }
}
buttons.forEach((button,index)=>{
  button.addEventListener('click',()=>select(button.dataset.device));
  button.addEventListener('keydown',e=>{let i=index;if(e.key==='ArrowRight')i=(index+1)%buttons.length;else if(e.key==='ArrowLeft')i=(index+buttons.length-1)%buttons.length;else if(e.key==='Home')i=0;else if(e.key==='End')i=buttons.length-1;else return;e.preventDefault();select(buttons[i].dataset.device,true);});
});
const ua=navigator.userAgent;
select(/Android/i.test(ua)?'android':(/iPhone|iPad|iPod/i.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1))?'ios':'pc');
const copy=document.getElementById('copy'),status=document.getElementById('copyStatus'),copyLabel=copy.querySelector('span');
copy.addEventListener('click',async()=>{
  try{
    if(navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(base)}
    else {const input=document.createElement('textarea');input.value=base;document.body.appendChild(input);input.select();let ok=document.execCommand('copy');input.remove();if(!ok)throw Error('copy');}
    copyLabel.textContent='Скопировано';status.textContent='Ссылка скопирована';setTimeout(()=>copyLabel.textContent='Копировать ссылку',2300);
  }catch{window.prompt('Скопируй ссылку на игру',base);}
});
const dialog=document.getElementById('lightbox'),large=document.getElementById('large'),caption=document.getElementById('caption'),featured=document.getElementById('featured'),featuredCaption=document.getElementById('featuredCaption');
const thumbs=[...document.querySelectorAll('.thumb')];for(const thumb of thumbs)thumb.addEventListener('click',()=>{for(const t of thumbs)t.setAttribute('aria-pressed',String(t===thumb));featured.src=''+thumb.dataset.image+'.webp';featured.alt=thumb.dataset.title;featuredCaption.textContent=thumb.dataset.title;});
document.getElementById('mainShot').addEventListener('click',()=>{large.src=featured.src;large.alt=featured.alt;caption.textContent=featured.alt;dialog.showModal()});
document.getElementById('close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});

if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(console.warn);
