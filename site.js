{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;

// reveal on scroll
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
$$('.rv').forEach(el=>io.observe(el));

// counters
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;co.unobserve(e.target);const el=e.target,to=+el.dataset.n,suf=el.dataset.s||'',t0=performance.now(),d=RM?0:1800;
 const step=t=>{const k=d?Math.min(1,(t-t0)/d):1,v=Math.round(to*(1-Math.pow(1-k,3)));el.textContent=v+suf;if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)}),{threshold:.4});
$$('[data-n]').forEach(el=>co.observe(el));

// toolkit bars
const to=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const f=e.target.querySelector('.fill');f.style.transform=`scaleX(${e.target.dataset.p/100})`;to.unobserve(e.target)}}),{threshold:.3});
$$('.tc').forEach(el=>{el.querySelector('.fill').style.transform='scaleX(0)';to.observe(el)});

// mobile nav
const mn=$('.mnav');if(mn){$('.mbtn').onclick=()=>mn.classList.add('open');mn.querySelector('button').onclick=()=>mn.classList.remove('open');mn.querySelectorAll('a').forEach(a=>a.onclick=()=>mn.classList.remove('open'))}

// parallax bleeds
const bl=$$('.bleed img');
if(bl.length&&!RM){let tick=false;const par=()=>{tick=false;const h=innerHeight;bl.forEach(im=>{const r=im.parentNode.getBoundingClientRect();if(r.bottom<0||r.top>h)return;const p=(r.top+r.height/2-h/2)/(h+r.height);im.style.transform=`translateY(${p*-18}%)`})};addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(par)}},{passive:true});par()}

// lanyard: pendulum you can drag
const lan=$('.lan');
if(lan){const rig=lan.querySelector('.rig');let a=RM?0:.22,v=0,drag=false,last=0;
 const piv=()=>{const r=lan.getBoundingClientRect();return{x:r.left+r.width/2,y:r.top}};
 rig.addEventListener('pointerdown',e=>{drag=true;rig.setPointerCapture(e.pointerId)});
 rig.addEventListener('pointermove',e=>{if(!drag)return;const p=piv();const na=Math.atan2(e.clientX-p.x,e.clientY-p.y);const t=performance.now();v=(na-a)/Math.max(16,t-last)*16;last=t;a=Math.max(-.9,Math.min(.9,na))});
 const up=()=>{drag=false};rig.addEventListener('pointerup',up);rig.addEventListener('pointercancel',up);
 let vis=true;new IntersectionObserver(([e])=>vis=e.isIntersecting).observe(lan);
 (function f(){requestAnimationFrame(f);if(!vis)return;if(!drag){v+=-a*.012;v*=.985;a+=v}rig.style.transform=`rotate(${-a}rad)`})();}

// 3d curved carousel
const ring=$('.ring');
if(ring){const it=[...ring.children],n=it.length,stage=ring.parentNode;let R,ang=0,vis=true;
 const lay=()=>{const w=it[0].offsetWidth;R=Math.round((w+28)/2/Math.tan(Math.PI/n));it.forEach((el,i)=>el.style.transform=`rotateY(${i*360/n}deg) translateZ(${-R}px)`)};lay();addEventListener('resize',lay);
 new IntersectionObserver(([e])=>vis=e.isIntersecting).observe(stage);
 let dx=0,down=false,px=0;stage.addEventListener('pointerdown',e=>{down=true;px=e.clientX});addEventListener('pointerup',()=>down=false);
 stage.addEventListener('pointermove',e=>{if(down){dx+=(e.clientX-px)*.15;px=e.clientX}});
 (function f(){requestAnimationFrame(f);if(!vis)return;ang+=(RM?0:-.06)+dx*.1;dx*=.9;ring.style.transform=`translateZ(${R}px) rotateY(${ang}deg)`})();}

// sliders
$$('.slider').forEach(s=>{const t=s.querySelector('.sl-t');s.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>t.scrollBy({left:+b.dataset.d*t.clientWidth,behavior:'smooth'}))});

// work filters
const fl=$('.flt');
if(fl){fl.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;fl.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));const k=b.dataset.k;$$('#wg .wc').forEach(c=>c.classList.toggle('hide',k!=='all'&&!c.dataset.c.split(' ').includes(k)))})}

// contact form: opens the visitor's email app with the message filled in
$$('form.fm').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(f),n=d.get('name')||'',m=d.get('message')||'',em=d.get('email')||'';
 const href=`mailto:h.elwehedi43@gmail.com?subject=${encodeURIComponent('Project enquiry from '+n)}&body=${encodeURIComponent(m+'\n\n'+n+' · '+em)}`;
 f.querySelector('.ok').textContent='Opening your email app… If nothing opens, write to h.elwehedi43@gmail.com';location.href=href}));

const y=$('#yr');if(y)y.textContent=Math.max(2027,new Date().getFullYear());
}
