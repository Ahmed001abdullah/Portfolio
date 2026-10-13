(() => {
  'use strict';
  const $ = (selector) => document.querySelector(selector);
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const navLinks = $('#navLinks');
  const menuToggle = $('#menuToggle');
  menuToggle.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menuToggle.textContent = open ? '✕' : '☰';
  });
  document.querySelectorAll('.nav-links a').forEach(link => link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open menu');
    menuToggle.textContent = '☰';
  }));
  addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open menu');
      menuToggle.textContent = '☰';
    }
  });
  const themes = ['default','aurora','ember'];
  let theme = 0;
  let saved; try { saved = localStorage.getItem('ahmed-portfolio-theme'); } catch {}
  if (themes.includes(saved)) theme = themes.indexOf(saved);
  const setTheme = () => {
    if (themes[theme] === 'default') document.body.removeAttribute('data-theme');
    else document.body.dataset.theme = themes[theme];
    $('#themeToggle').title = 'Theme: ' + themes[theme] + ' (click to change)';
    try { localStorage.setItem('ahmed-portfolio-theme',themes[theme]); } catch {}
  };
  setTheme();
  $('#themeToggle').addEventListener('click', () => { theme = (theme + 1) % themes.length;setTheme(); });
  $('#year').textContent = new Date().getFullYear();
  const updateScroll = () => {
    const max = Math.max(1,document.documentElement.scrollHeight-innerHeight);
    $('#progress').style.width = `${Math.min(100, scrollY/max*100)}%`;
    $('#siteHeader').classList.toggle('scrolled', scrollY > 40);
  };
  addEventListener('scroll',updateScroll,{passive:true});updateScroll();
  const reveal = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reducedMotion) {
    const observer = new IntersectionObserver((entries) => entries.forEach(entry => {
      if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}
    }),{threshold:.09,rootMargin:'0px 0px -35px 0px'});
    reveal.forEach(el=>observer.observe(el));
  } else reveal.forEach(el=>el.classList.add('visible'));

  document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{
    const filter = button.dataset.filter;
    document.querySelectorAll('[data-filter]').forEach(b=>{
      const active = b===button;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active));
    });
    document.querySelectorAll('[data-category]').forEach(card=>card.hidden = filter!=='all' && card.dataset.category!==filter);
  }));
  if(reducedMotion) return;
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.timeline-card').forEach(card => {
      card.addEventListener('pointermove', event => {
        if (event.pointerType === 'touch') return;
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - .5;
        const y = (event.clientY - rect.top) / rect.height - .5;
        card.style.setProperty('--tilt-x', (-y * 6) + 'deg');
        card.style.setProperty('--tilt-y', (x * 6) + 'deg');
      }, {passive:true});
      const reset = () => {
        card.style.removeProperty('--tilt-x');
        card.style.removeProperty('--tilt-y');
      };
      card.addEventListener('pointerleave', reset);
      card.addEventListener('pointercancel', reset);
    });
  }
  const glow = $('#cursorGlow');
  const orb = $('#orbScene');
  let lastMove = 0;
  addEventListener('pointermove',e=>{
    if(e.pointerType === 'touch') return;
    glow.style.left=e.clientX+'px';glow.style.top=e.clientY+'px';
    if(performance.now()-lastMove<25)return;
    lastMove=performance.now();
    if (!orb) return; const rect=orb.parentElement.getBoundingClientRect();
    if(e.clientX>=rect.left&&e.clientX<=rect.right&&e.clientY>=rect.top&&e.clientY<=rect.bottom){
      const x=(e.clientX-(rect.left+rect.width/2))/rect.width;
      const y=(e.clientY-(rect.top+rect.height/2))/rect.height;
      orb.style.transform=`rotateY(${x*19}deg) rotateX(${-y*19}deg)`;
    } else orb.style.transform='rotateY(0) rotateX(0)';
  },{passive:true});
  const canvas=$('#particles');if(!canvas)return;const ctx=canvas.getContext('2d');
  if(!ctx)return;
  let nodes=[],width=0,height=0,frame=0;
  function resize(){const rect=canvas.getBoundingClientRect();width=rect.width;height=rect.height;const dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);const count=Math.min(62,Math.floor(width*height/18000));nodes=Array.from({length:count},()=>({x:Math.random()*width,y:Math.random()*height,vx:(Math.random()-.5)*.25,vy:(Math.random()-.5)*.25,r:Math.random()*1.6+.5}));}
  const resizeObserver=new ResizeObserver(resize);resizeObserver.observe(canvas);resize();
  function animate(){if(document.hidden){requestAnimationFrame(animate);return;}ctx.clearRect(0,0,width,height);const styles=getComputedStyle(document.body);const color=styles.getPropertyValue('--a').trim() || '#8b74ff';ctx.fillStyle=color;ctx.strokeStyle=color;for(let i=0;i<nodes.length;i++){const p=nodes[i];p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>width)p.vx*=-1;if(p.y<0||p.y>height)p.vy*=-1;ctx.globalAlpha=.5;ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();for(let j=i+1;j<nodes.length;j++){const q=nodes[j],dx=p.x-q.x,dy=p.y-q.y,dist=dx*dx+dy*dy;if(dist<16000){ctx.globalAlpha=(1-Math.sqrt(dist)/127)*.16;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke();}}}ctx.globalAlpha=1;frame=requestAnimationFrame(animate);}
  animate();
})();
