(() => {
  const order = ['screen-home', 'screen-chat', 'screen-profile'];
  const nav = document.getElementById('bottom-nav');
  const setActive = id => {
    document.querySelectorAll('.nav-item').forEach(button => button.classList.toggle('active', button.dataset.screen === id));
    document.querySelectorAll('.screen').forEach(screen => screen.classList.remove('screen-enter-left','screen-enter-right'));
  };
  const originalShow = window.showScreen;
  if (typeof originalShow === 'function') {
    window.showScreen = function(id) { originalShow(id); setActive(id); };
  }
  nav?.querySelectorAll('.nav-item').forEach(button => button.addEventListener('click', () => {
    const target = button.dataset.screen;
    const current = document.querySelector('.screen.active')?.id;
    if (!target || target === current) return;
    const from = order.indexOf(current), to = order.indexOf(target);
    const screen = document.getElementById(target);
    window.showScreen(target);
    screen?.classList.add(to >= from ? 'screen-enter-right' : 'screen-enter-left');
  }));
  document.getElementById('btn-instagram-connect')?.addEventListener('click', () => {
    alert('Instagram connection needs an approved Meta app and OAuth configuration. Password sign-in is not supported here.');
  });
  // Swipe and long-press + drag between top-level tabs. Ignore chat controls and message gestures.
  let startX=0,startY=0,startAt=0,dragged=false,longPress=false,timer=null;
  const area=document.querySelector('.wrap');
  area?.addEventListener('pointerdown', e => {
    if (e.target.closest('input,textarea,button,form,.chat-messages,.image-viewer,.theme-menu')) return;
    startX=e.clientX; startY=e.clientY; startAt=Date.now(); dragged=false; longPress=false;
    timer=setTimeout(()=>{longPress=true; area.classList.add('is-gesturing');},360);
  });
  area?.addEventListener('pointermove', e => {
    if (!startAt) return;
    const dx=e.clientX-startX,dy=e.clientY-startY;
    if (Math.abs(dx)>12 || Math.abs(dy)>12) { dragged=true; if (!longPress) clearTimeout(timer); }
    if (longPress && Math.abs(dx)>18 && Math.abs(dx)>Math.abs(dy)) area.style.setProperty('--gesture-shift', `${Math.max(-90,Math.min(90,dx*.18))}px`);
  });
  const finish = e => {
    if (!startAt) return;
    clearTimeout(timer); area.classList.remove('is-gesturing'); area.style.removeProperty('--gesture-shift');
    const dx=e.clientX-startX,dy=e.clientY-startY;
    if (Math.abs(dx)>65 && Math.abs(dx)>Math.abs(dy)*1.25) {
      const current=document.querySelector('.screen.active')?.id; const index=order.indexOf(current);
      const next=order[index+(dx<0?1:-1)];
      if (next) window.showScreen(next);
    }
    startAt=0;
  };
  area?.addEventListener('pointerup',finish); area?.addEventListener('pointercancel',finish);
})();
