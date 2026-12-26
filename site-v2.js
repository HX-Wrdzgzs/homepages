
(() => {
  const sidebar=document.querySelector('#site-menu');
  const toggle=document.querySelector('.menu-toggle');
  const scrim=document.querySelector('.scrim');
  const mobile=matchMedia('(max-width: 900px)');
  let menuOpen=false;
  function setMenu(open,restoreFocus=true) {
    menuOpen=mobile.matches&&open;
    sidebar.classList.toggle('is-open',menuOpen);
    sidebar.inert=mobile.matches&&!menuOpen;
    scrim.hidden=!menuOpen;
    toggle.setAttribute('aria-expanded',String(menuOpen));
    toggle.setAttribute('aria-label',menuOpen?'关闭导航':'打开导航');
    if(menuOpen){
      document.body.style.overflow='hidden';
      sidebar.querySelector('[aria-current], a').focus();
    }else{
      if(!document.querySelector('.modal-backdrop.is-open'))document.body.style.overflow='';
      if(restoreFocus&&mobile.matches)toggle.focus();
    }
  }
  toggle.addEventListener('click',()=>setMenu(!menuOpen));
  scrim.addEventListener('click',()=>setMenu(false));
  sidebar.addEventListener('click',e=>{if(menuOpen&&e.target.closest('a'))setMenu(false,false)});
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&menuOpen){e.preventDefault();setMenu(false);}
    if(e.key==='Tab'&&menuOpen){
      const links=[...sidebar.querySelectorAll('a[href]')];
      if(e.shiftKey&&document.activeElement===links[0]){e.preventDefault();links.at(-1).focus();}
      else if(!e.shiftKey&&document.activeElement===links.at(-1)){e.preventDefault();links[0].focus();}
    }
  });
  mobile.addEventListener('change',()=>setMenu(false,false));
  setMenu(false,false);
  const clock=document.querySelector('[data-clock]');
  const formatter=new Intl.DateTimeFormat('zh-CN',{timeZone:'Asia/Shanghai',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
  function updateTime(){const now=new Date();clock.textContent=formatter.format(now)+' UTC+8';clock.dateTime=now.toISOString();document.querySelectorAll('[data-year]').forEach(el=>{el.textContent=String(new Intl.DateTimeFormat('en',{timeZone:'Asia/Shanghai',year:'numeric'}).format(now));});}
  updateTime();
  setInterval(updateTime,15000);
  if(location.pathname==='/'||/\/index\.html$/.test(location.pathname)){
    if(['#projects','#work'].includes(location.hash))location.replace('./projects.html');
    if(location.hash==='#about')location.replace('./about.html');
  }
})();
