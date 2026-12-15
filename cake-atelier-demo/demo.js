(() => {
  const button=document.getElementById('menuToggle');
  const menu=document.getElementById('mainNav');
  const header=document.querySelector('.site-header');
  const toast=document.getElementById('toast');
  if(button&&menu&&header){
    const close=()=>{menu.classList.remove('open');button.setAttribute('aria-expanded','false');button.setAttribute('aria-label','Open navigation');};
    button.addEventListener('click',event=>{event.preventDefault();const open=!menu.classList.contains('open');menu.classList.toggle('open',open);button.setAttribute('aria-expanded',String(open));button.setAttribute('aria-label',open?'Close navigation':'Open navigation');});
    menu.querySelectorAll('a').forEach(link=>link.addEventListener('click',close));
    document.addEventListener('click',event=>{if(!header.contains(event.target))close();});
    document.addEventListener('keydown',event=>{if(event.key==='Escape')close();});
  }
  document.querySelectorAll('[data-demo-whatsapp]').forEach(control=>control.addEventListener('click',event=>{
    event.preventDefault();
    if(toast){toast.textContent='Portfolio demo only — WhatsApp messaging is disabled.';toast.classList.add('show');window.setTimeout(()=>toast.classList.remove('show'),2600);}
  }));
  const year=document.getElementById('year');if(year)year.textContent=String(new Date().getFullYear());
})();