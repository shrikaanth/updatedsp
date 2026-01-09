
gsap.registerPlugin(ScrollTrigger);

document.querySelectorAll('.reveal-up').forEach(el=>{
  gsap.from(el,{y:30,opacity:0,duration:.8,ease:'power2.out',
    scrollTrigger:{trigger:el,start:'top 85%'}})
});

document.querySelectorAll('.sec-heading').forEach(el=>{
  gsap.from(el,{y:40,opacity:0,duration:.7,ease:'power3.out',
    scrollTrigger:{trigger:el,start:'top 80%'}})
});

document.querySelectorAll('.pill').forEach((el,i)=>{
  gsap.from(el,{y:20,opacity:0,duration:.6,delay:i*0.05,
    scrollTrigger:{trigger:el,start:'top 90%'}})
});

const heroSection = document.querySelector('.hero');

const splitLinesWords = (el)=>{
  const text = el.textContent.trim();
  el.textContent = '';
  const words = text.split(' ');
  words.forEach((w,i)=>{
    const span = document.createElement('span');
    span.className = 'word';
    span.style.display = 'inline-block';
    span.style.whiteSpace = 'pre';
    span.textContent = (i ? ' ' : '') + w;
    el.appendChild(span);
  });
  return el.querySelectorAll('.word');
};

const splitChars = (el)=>{
  const html = el.innerHTML;
  el.innerHTML = '';
  const parts = html.split('<br>');
  parts.forEach((part, index)=>{
    if (index > 0){
      el.appendChild(document.createElement('br'));
    }
    part.split('').forEach(ch=>{
      const span = document.createElement('span');
      span.className = 'char';
      span.style.display = 'inline-block';
      span.style.willChange = 'transform, opacity';
      span.textContent = ch;
      if (ch === ' '){
        span.style.width = '0.25em';
        span.style.display = 'inline';
      }
      el.appendChild(span);
    });
  });
  return el.querySelectorAll('.char');
};

if (heroSection){
  const heroHeading = heroSection.querySelector('.h1');
  const heroSub = heroSection.querySelector('.sub');
  if (heroHeading && heroSub){
    const chars = splitChars(heroHeading);
    const words = splitLinesWords(heroSub);
    gsap.set([chars, words], {opacity:0, y:28});
    const heroButtons = heroSection.querySelectorAll('.hero-cta .btn');
    gsap.timeline({defaults:{duration:.7, ease:'power3.out'}})
      .to(chars,{opacity:1,y:0,stagger:.06},0)
      .to(words,{opacity:1,y:0,stagger:.06},0.3)
      .from(heroButtons,{y:20,opacity:0,stagger:.08},0.8);
  }

  const canvas = heroSection.querySelector('#bgCanvas');
  if (canvas){
    const ctx = canvas.getContext('2d');
    if (ctx){
      let w, h, dpr;
      const particles = [];
      const COUNT = 80;
      const resize = ()=>{
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        w = canvas.width = window.innerWidth * dpr;
        h = canvas.height = window.innerHeight * dpr;
        canvas.style.width = window.innerWidth + 'px';
        canvas.style.height = window.innerHeight + 'px';
      };
      window.addEventListener('resize', resize);
      resize();

      for (let i = 0; i < COUNT; i++){
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          r: Math.random() * 1.8 + 0.6
        });
      }

      const mouse = {x: w / 2, y: h / 2};
      window.addEventListener('mousemove', e=>{
        const rect = canvas.getBoundingClientRect();
        mouse.x = (e.clientX - rect.left) * dpr;
        mouse.y = (e.clientY - rect.top) * dpr;
      });

      const step = ()=>{
        ctx.clearRect(0,0,w,h);
        const grad = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 600 * dpr);
        grad.addColorStop(0,'rgba(242,210,75,0.15)');
        grad.addColorStop(1,'rgba(0,0,0,0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0,0,w,h);

        particles.forEach(p=>{
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < 0 || p.y > h) p.vy *= -1;
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 120 * dpr){
            p.vx += dx / dist * 0.05;
            p.vy += dy / dist * 0.05;
          }
        });

        for (let i = 0; i < particles.length; i++){
          for (let j = i + 1; j < particles.length; j++){
            const a = particles[i];
            const b = particles[j];
            const dx = a.x - b.x;
            const dy = a.y - b.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 120 * dpr){
              const alpha = 1 - dist / (120 * dpr);
              ctx.strokeStyle = `rgba(201,205,211,${alpha * 0.25})`;
              ctx.lineWidth = 0.8 * dpr;
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.stroke();
            }
          }
        }

        particles.forEach(p=>{
          ctx.fillStyle = 'rgba(255,255,255,.8)';
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * dpr, 0, Math.PI * 2);
          ctx.fill();
        });

        requestAnimationFrame(step);
      };

      step();
    }
  }
}
