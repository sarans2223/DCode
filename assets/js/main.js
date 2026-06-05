document.addEventListener('DOMContentLoaded',function(){
  // Nav toggle
  const toggle = document.querySelectorAll('.nav-toggle');
  const nav = document.getElementById('primaryNav') || document.querySelector('.nav');
  toggle.forEach(t=>t.addEventListener('click',()=>{nav.classList.toggle('show')}));

  // Auto-set active nav link based on current page
  try{
    const path = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(a=>{
      const href = a.getAttribute('href') || '';
      const file = href.split('/').pop();
      if(file === path || (path === '' && (file === 'index.html' || file === ''))){
        a.classList.add('active');
      } else {
        a.classList.remove('active');
      }
    });
  }catch(e){/* ignore for non-browser env */}

  // Expandable project cards
  document.querySelectorAll('.card[data-expandable]').forEach(card=>{
    card.addEventListener('click', function(e){
      // if clicking a link inside card, ignore
      if(e.target.tagName.toLowerCase()==='a') return;
      const expanded = card.classList.toggle('expanded');
      card.setAttribute('aria-expanded', expanded? 'true':'false');
    });
    card.addEventListener('keydown', function(e){ if(e.key==='Enter' || e.key===' '){ e.preventDefault(); card.click(); } });
  });

  // Reveal highlighted headings on scroll
  const hlObserver = new IntersectionObserver((entries)=>{
    entries.forEach(en=>{ if(en.isIntersecting) en.target.classList.add('revealed'); })
  },{threshold:0.2});
  document.querySelectorAll('.highlighted').forEach(h=>hlObserver.observe(h));

  // Sticky header blur handled by CSS; add active class on scroll for small effect
  const header = document.getElementById('siteHeader') || document.querySelector('.site-header');
  window.addEventListener('scroll',()=>{
    if(window.scrollY>20) header.classList.add('scrolled'); else header.classList.remove('scrolled');
  });

  // IntersectionObserver for reveal
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(e=>{ if(e.isIntersecting) e.target.classList.add('reveal'); })
  },{threshold:0.15});
  document.querySelectorAll('.section, h2, .card, .why-item').forEach(el=>io.observe(el));

  // Stat counters
  const statEl = document.getElementById('homeStats');
  if(statEl){
    const observer = new IntersectionObserver((entries,ob)=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          const els = entry.target.querySelectorAll('.stat-value');
          els.forEach(el=>{
            const target = +el.dataset.target || 0; let current=0; const step=Math.max(1,Math.floor(target/40));
            const iv=setInterval(()=>{current+=step; el.textContent = current; if(current>=target){el.textContent=target; clearInterval(iv);}},20);
          });
          ob.disconnect();
        }
      });
    },{threshold:0.3});
    observer.observe(statEl);
  }

  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();document.querySelector(a.getAttribute('href'))?.scrollIntoView({behavior:'smooth'});}));

  // Contact form handling
  const form = document.getElementById('contactForm');
  if(form){
    form.addEventListener('submit',function(e){
      e.preventDefault();
      const name = form.name.value || 'Friend';
      form.reset();
      const msg = document.createElement('div'); msg.className='card'; msg.textContent = `Thanks ${name}! We received your message and will respond within 24 hours.`;
      form.parentNode.insertBefore(msg, form);
      setTimeout(()=>msg.remove(),6000);
    });
  }
});
