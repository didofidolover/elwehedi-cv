{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
// fixed layers must live outside the transformed hero
$$('.redbar,.mnav').forEach(el=>document.body.appendChild(el));

// letter-by-letter blur titles (Framer text effect)
$$('.split').forEach(h=>{let i=0;const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){f.append(' ');return}const ws=document.createElement('span');ws.className='w';[...w].forEach(ch=>{const s=document.createElement('span');s.className='ch';s.textContent=ch;s.style.animationDelay=(.25+i++*.035)+'s';ws.append(s)});f.append(ws)});c.replaceWith(f)}else if(c.nodeType===1){if(c.classList.contains('ast')){c.classList.add('ch');c.style.animationDelay=(.25+i++*.035)+'s'}else walk(c)}})};h.setAttribute('aria-label',h.textContent);walk(h)});

// ID card drops in with a 3D tilt when it reaches the viewport
const lc=$('.home-hero~.over .lan');if(lc){new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){setTimeout(()=>lc.classList.add('go'),scrollY<50?1900:0);o.disconnect()}}),{threshold:.25}).observe(lc)}

// home intro: shutter rows leave in a staggered order
const shut=$('.shut');
if(shut){const d=[.18,.02,.3,.1,.24,0,.36,.14,.06,.28];shut.querySelectorAll('i').forEach((r,k)=>r.style.setProperty('--d',d[k]+'s'));setTimeout(()=>shut.remove(),1200)}

// Unicorn Studio "Liquid" layer over the hero portrait (same scene as the Framer site)
const us=$('.us');
if(us&&!RM&&innerWidth>700){const go=()=>{try{UnicornStudio.init()}catch(e){}};const sc=document.createElement('script');sc.src='https://cdn.unicorn.studio/v1.2.3/unicornStudio.umd.js';sc.onload=go;document.head.appendChild(sc)}

// each pinned photo is grouped with the section that slides over it
$$('.over>.bleed').forEach(bl=>{const nx=bl.nextElementSibling,w=document.createElement('div');w.className='pin';bl.before(w);w.append(bl);if(nx&&!nx.classList.contains('bleed'))w.append(nx)});

// curtain: pinned hero drifts up; pinned photos darken as content slides over; stepped white columns rise
const hero=$('.hero');
const pins=[hero,...$$('.pin>.bleed')].filter(Boolean);
pins.forEach(pin=>{if(pin.classList.contains('bleed')&&!pin.querySelector('.shade')){const sh=document.createElement('i');sh.className='shade';pin.prepend(sh)}
 const nx=pin===hero?$('.over')&&$('.over').firstElementChild:pin.nextElementSibling;if(!nx||nx.classList.contains('bleed'))return;
 const od=document.createElement('div');od.className='odet';od.setAttribute('aria-hidden','true');const bg=nx.classList.contains('soft')?'var(--soft)':'var(--bg)';
 for(let k=0;k<5;k++){const c=document.createElement('i');c.style.background=bg;od.append(c)}nx.prepend(od);nx._od=od});
const F=[.096,.132,.216,.12,.06];
if(!RM){let tick=false;const cur=()=>{tick=false;const h=innerHeight,y=scrollY;
 if(hero&&y<hero.offsetHeight*1.5)hero.style.transform=`translateY(${-y*.2}px)`;
 pins.forEach(pin=>{const nx=pin===hero?$('.over').firstElementChild:pin.nextElementSibling;if(!nx)return;const r=nx.getBoundingClientRect();
  if(nx._od){const p=Math.max(0,Math.min(y,h-r.top));if(r.top<h*1.6&&r.bottom>-200)nx._od.querySelectorAll('i').forEach((c,k)=>c.style.transform=`translateY(${-p*F[k]}px)`)}
  const sh=pin.querySelector&&pin.querySelector('.shade');if(sh){const k=Math.min(1,Math.max(0,1-r.top/h));sh.style.opacity=(k*.55).toFixed(3)}})};
 addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(cur)}},{passive:true});addEventListener('resize',cur);cur()}

// stacking project cards (rows pin under the header and the next row slides over)
const stackTop=()=>$$('.grid2.stack').forEach(g=>{const cols=getComputedStyle(g).gridTemplateColumns.split(' ').length;[...g.querySelectorAll('.wc:not(.hide)')].forEach((c,i)=>c.style.top=(70+(Math.floor(i/cols)%2)*40)+'px')});
$$('.grid2').forEach(g=>{if(g.querySelectorAll('.wc').length>2)g.classList.add('stack')});stackTop();addEventListener('resize',stackTop);

// custom cursor: red dot, grows into an arrow over projects
const cu=$('.cur');
if(cu&&matchMedia('(hover:hover) and (pointer:fine)').matches&&!RM){let x=-99,y=-99,cx=-99,cy=-99;
 addEventListener('pointermove',e=>{x=e.clientX;y=e.clientY;cu.classList.add('on');cu.classList.toggle('big',!!e.target.closest('.wc,.uc,.row3 a,.mfilm,.nextc'))},{passive:true});
 document.addEventListener('pointerleave',()=>cu.classList.remove('on'));
 addEventListener('scroll',()=>{const el=document.elementFromPoint(x,y);cu.classList.toggle('big',!!(el&&el.closest('.wc,.uc,.row3 a,.mfilm,.nextc')))},{passive:true});
 (function f(){requestAnimationFrame(f);cx+=(x-cx)*.22;cy+=(y-cy)*.22;cu.style.transform=`translate(${cx}px,${cy}px)`})()}

// reveal on scroll
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
$$('.rv').forEach(el=>io.observe(el));

// counters
const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;co.unobserve(e.target);const el=e.target,to=+el.dataset.n,suf=el.dataset.s||'',t0=performance.now(),d=RM?0:1800;
 const step=t=>{const k=d?Math.min(1,(t-t0)/d):1,v=Math.round(to*(1-Math.pow(1-k,3)));el.textContent=v+suf;if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)}),{threshold:.4});
$$('[data-n]').forEach(el=>co.observe(el));

// toolkit bars
const to=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const f=e.target.querySelector('.fill');f.style.transform=`scaleX(${e.target.dataset.p/100})`;to.unobserve(e.target)}}),{threshold:.3});
$$('.tc').forEach(el=>{const f=el.querySelector('.fill');if(!f)return;f.style.transform='scaleX(0)';to.observe(el)});

// mobile nav
const mn=$('.mnav'),mb=$('.mbtn');
if(mn&&mb){mn.setAttribute('role','dialog');mn.setAttribute('aria-modal','true');mn.inert=true;mb.setAttribute('aria-expanded','false');
 const open=()=>{mn.classList.add('open');mn.inert=false;mb.setAttribute('aria-expanded','true');mn.querySelector('a').focus()};
 const close=()=>{mn.classList.remove('open');mn.inert=true;mb.setAttribute('aria-expanded','false');mb.focus()};
 mb.onclick=open;mn.querySelector('button').onclick=close;mn.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{mn.classList.remove('open');mn.inert=true}));
 addEventListener('keydown',e=>{if(!mn.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='Tab'){const f=[...mn.querySelectorAll('a,button')],a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}})}

// parallax for photos that are not pinned (case studies)
const bl=$$('.bleed img').filter(im=>!im.closest('.pin'));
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
 let moved=0;stage.addEventListener('pointerdown',()=>moved=0);stage.addEventListener('pointermove',e=>{if(down){dx+=(e.clientX-px)*.15;moved+=Math.abs(e.clientX-px);px=e.clientX}});stage.addEventListener('click',e=>{if(moved>6){e.preventDefault();e.stopPropagation()}},true);
 (function f(){requestAnimationFrame(f);if(!vis)return;ang+=(RM?0:-.06)+dx*.1;dx*=.9;ring.style.transform=`translateZ(${R}px) rotateY(${ang}deg)`})();}

// sliders
$$('.slider').forEach(s=>{const t=s.querySelector('.sl-t');s.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>t.scrollBy({left:+b.dataset.d*t.clientWidth,behavior:'smooth'}))});

// work filters
const fl=$('.flt');
const fcount=$('.fcount');
const applyF=(k,push)=>{const b=fl.querySelector(`button[data-k="${k}"]`)||fl.querySelector('button[data-k="all"]');k=b.dataset.k;fl.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));let n=0;$$('#wg .wc').forEach(c=>{const on=k==='all'||c.dataset.c.split(' ').includes(k);c.classList.toggle('hide',!on);if(on)n++});if(fcount)fcount.textContent=k==='all'?`${n} projects`:`${n} projects in ${b.textContent}`;if(push)history.replaceState(null,'',k==='all'?location.pathname:'#'+k);stackTop()};
if(fl){addEventListener('hashchange',()=>{applyF(location.hash.slice(1));$('#wg').scrollIntoView({behavior:RM?'auto':'smooth',block:'start'})});
 requestAnimationFrame(()=>{applyF(location.hash.slice(1));if(location.hash.length>1)setTimeout(()=>{const y=fl.getBoundingClientRect().top+scrollY-110;scrollTo({top:y,behavior:'auto'})},300)});
 fl.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;applyF(b.dataset.k,true)})}

// contact form: opens the visitor's email app with the message filled in
$$('form.fm').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();
 const chk=[['f-n','Please add your name.'],['f-e','Please add a valid email address.'],['f-m','Please add a short message.']];let bad=null;
 chk.forEach(([id,msg])=>{const el=f.querySelector('#'+id);if(!el)return;const ok=el.checkValidity()&&el.value.trim();el.setAttribute('aria-invalid',ok?'false':'true');const er=f.querySelector('#e-'+id.slice(2));if(er)er.textContent=ok?'':msg;if(!ok&&!bad)bad=el});
 if(bad){bad.focus();return}
 const d=new FormData(f),n=d.get('name')||'',m=d.get('message')||'',em=d.get('email')||'';
 const href=`mailto:h.elwehedi43@gmail.com?subject=${encodeURIComponent('Project enquiry from '+n)}&body=${encodeURIComponent(m+'\n\n'+n+' · '+em)}`;
 f.querySelector('.ok').textContent='Opening your email app… If nothing opens, write to h.elwehedi43@gmail.com';location.href=href}));

const y=$('#yr');if(y)y.textContent=new Date().getFullYear();

// work dropdown (desktop) and accordion (mobile)
$$('.dd').forEach(d=>{const b=d.querySelector('.ddb');
 const set=o=>{d.classList.toggle('open',o);d.classList.toggle('shut',!o&&d.contains(document.activeElement));b.setAttribute('aria-expanded',o)};
 b.addEventListener('click',()=>set(b.getAttribute('aria-expanded')!=='true'));
 d.addEventListener('keydown',e=>{if(e.key==='Escape'){set(false);b.focus()}});
 d.addEventListener('focusout',e=>{if(!d.contains(e.relatedTarget)){d.classList.remove('open','shut');b.setAttribute('aria-expanded','false')}});
 d.addEventListener('mouseleave',()=>{d.classList.remove('shut')});
 d.querySelectorAll('.ddm a').forEach(a=>a.addEventListener('click',()=>{set(false);d.classList.add('shut');setTimeout(()=>d.classList.remove('shut'),400)}))});
$$('.macb').forEach(b=>{const p=b.nextElementSibling;b.addEventListener('click',()=>{const o=b.getAttribute('aria-expanded')!=='true';b.setAttribute('aria-expanded',o);p.hidden=!o})});


// lightbox for gallery and certificate images
const zs=$$('.gal figure img, .rec figure img, .rec .sl-t img, .certg .th img');
if(zs.length){const lb=document.createElement('div');lb.className='lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.setAttribute('aria-label','Image viewer');
 lb.innerHTML='<img alt=""><p></p><button type="button" class="x" aria-label="Close">✕</button><button type="button" class="pv" aria-label="Previous image">←</button><button type="button" class="nx" aria-label="Next image">→</button>';document.body.appendChild(lb);
 const im=lb.querySelector('img'),cap=lb.querySelector('p');let cur=0,last=null;
 const show=i=>{cur=(i+zs.length)%zs.length;const s=zs[cur];im.src=s.currentSrc||s.src;im.alt=s.alt;const fc=s.closest('figure')?.querySelector('figcaption');cap.textContent=fc?fc.textContent:s.alt};
 const open=i=>{last=document.activeElement;show(i);lb.classList.add('open');document.documentElement.style.overflow='hidden';lb.querySelector('.x').focus()};
 const close=()=>{lb.classList.remove('open');document.documentElement.style.overflow='';last&&last.focus()};
 zs.forEach((z,i)=>{z.classList.add('zoomable');z.tabIndex=0;z.setAttribute('role','button');z.addEventListener('click',()=>open(i));z.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open(i)}})});
 lb.querySelector('.x').onclick=close;lb.querySelector('.pv').onclick=()=>show(cur-1);lb.querySelector('.nx').onclick=()=>show(cur+1);
 lb.addEventListener('click',e=>{if(e.target===lb)close()});
 addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1);if(e.key==='Tab'){const b=[...lb.querySelectorAll('button')],i=b.indexOf(document.activeElement);e.preventDefault();b[(i+(e.shiftKey?-1:1)+b.length)%b.length].focus()}})}

// sticky header (U1): a slim copy of the header slides in after the hero
const hdr=$('.hdr'),heroEl=$('.hero');
if(hdr&&heroEl){const sb=hdr.cloneNode(true);sb.classList.add('sbar');sb.setAttribute('aria-label','Sticky navigation');
 sb.querySelectorAll('[id]').forEach(el=>{el.id=el.id+'-s'});sb.querySelectorAll('[aria-controls]').forEach(el=>el.setAttribute('aria-controls',el.getAttribute('aria-controls')+'-s'));
 const mb=sb.querySelector('.mbtn');if(mb)mb.addEventListener('click',()=>{const m=hdr.querySelector('.mbtn');m&&m.click()});
 document.body.appendChild(sb);
 sb.querySelectorAll('.dd').forEach(d=>{const b=d.querySelector('.ddb');b.addEventListener('click',()=>{const o=b.getAttribute('aria-expanded')!=='true';d.classList.toggle('open',o);b.setAttribute('aria-expanded',o)});d.addEventListener('focusout',e=>{if(!d.contains(e.relatedTarget)){d.classList.remove('open');b.setAttribute('aria-expanded','false')}})});
 let shown=false;const chk=()=>{const s=scrollY>heroEl.offsetHeight*.85;if(s!==shown){shown=s;sb.classList.toggle('show',s);sb.inert=!s}};chk();addEventListener('scroll',chk,{passive:true})}

// selected work index: floating preview that follows the pointer
const wi=$('.windex');
if(wi&&matchMedia('(hover:hover) and (pointer:fine)').matches){const pv=document.createElement('div');pv.className='wprev';pv.innerHTML='<img alt="">';document.body.appendChild(pv);const pim=pv.querySelector('img');let tx=0,ty=0,cx=0,cy=0,run=false;
 const loop=()=>{cx+=(tx-cx)*.18;cy+=(ty-cy)*.18;pv.style.transform=`translate(${cx+24}px,${cy-120}px) scale(${pv.classList.contains('on')?1:.85})`;if(run)requestAnimationFrame(loop)};
 wi.querySelectorAll('a').forEach(a=>{a.addEventListener('pointerenter',()=>{pim.src=a.dataset.img;pv.classList.add('on');if(!run){run=true;loop()}});a.addEventListener('pointerleave',()=>{pv.classList.remove('on')})});
 wi.addEventListener('pointermove',e=>{tx=e.clientX;ty=e.clientY},{passive:true});wi.addEventListener('pointerleave',()=>{pv.classList.remove('on');setTimeout(()=>{if(!pv.classList.contains('on'))run=false},400)})}

// copy email
$$('.copy').forEach(b=>b.addEventListener('click',async()=>{const v=b.dataset.copy;let ok=false;try{await navigator.clipboard.writeText(v);ok=true}catch(e){}
 if(!ok){location.href='mailto:'+v;return}const cp=b.querySelector('.cp');const t=cp?cp.textContent:'';b.classList.add('done');if(cp)cp.textContent='Copied';b.setAttribute('aria-label','Email copied');setTimeout(()=>{b.classList.remove('done');if(cp)cp.textContent=t;b.setAttribute('aria-label','Copy email address')},1800)}));

// Dubai local time in the footer
const dx=$('#dxb');if(dx){const t=()=>{dx.textContent=new Intl.DateTimeFormat('en-GB',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Dubai'}).format(new Date())};t();setInterval(t,30000)}

// videos: pause off-screen, respect reduced motion
$$('video[autoplay]').forEach(v=>{if(RM){v.removeAttribute('autoplay');v.pause();v.controls=true;return}new IntersectionObserver(([e])=>{e.isIntersecting?v.play().catch(()=>{}):v.pause()}).observe(v)});

// cursor: grows over index rows and films too

// event tracking: each tap loads a tiny /e-<event> page in a hidden frame, so it shows up in Cloudflare Web Analytics under that path
const track=ev=>{try{const f=document.createElement('iframe');f.src='/e-'+ev;f.title='';f.setAttribute('aria-hidden','true');f.tabIndex=-1;f.style.cssText='position:absolute;width:1px;height:1px;border:0;left:-9999px;top:-9999px';document.body.appendChild(f);setTimeout(()=>f.remove(),8000)}catch(e){}};
document.addEventListener('click',e=>{const a=e.target.closest('a,button');if(!a)return;const h=a.getAttribute('href')||'';
 if(/Hamdi-Elwehedi-CV\.pdf/.test(h))track('cv');else if(h.startsWith('tel:'))track('call');else if(/wa\.me/.test(h))track('whatsapp');else if(h.startsWith('mailto:'))track('email');else if(a.classList.contains('copy'))track('email-copy');else if(/youtu/.test(h))track('film')},true);
$$('form.fm').forEach(f=>f.addEventListener('submit',()=>{if(f.querySelector('[aria-invalid="true"]'))return;track('form')}));

// recognition / courses tabs
$$('.tabs[role=tablist]').forEach(tl=>{const tabs=[...tl.querySelectorAll('[role=tab]')];const sel=t=>{tabs.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;const pn=document.getElementById(x.getAttribute('aria-controls'));if(pn){pn.hidden=!on;if(on)pn.querySelectorAll('.rv').forEach(r=>r.classList.add('in'))}})};
 tabs.forEach((t,i)=>{t.addEventListener('click',()=>sel(t));t.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();const n=tabs[(i+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length];sel(n);n.focus()}})})});

// toolkit filter: highlight one group, dim the rest
const tf=$('.tk-filt');if(tf){const gs=$$('.tkg');tf.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const g=b.dataset.g;tf.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));gs.forEach(x=>{x.classList.toggle('dim',g!=='all'&&x.dataset.g!==g);x.classList.toggle('hl',g!=='all'&&x.dataset.g===g)});if(g!=='all'){const t=gs.find(x=>x.dataset.g===g);t&&t.scrollIntoView({behavior:RM?'auto':'smooth',block:'nearest'})}})}

// theme toggle (dark by default, remembered per browser)
const setTheme=t=>{document.documentElement.setAttribute('data-theme',t);try{localStorage.setItem('theme',t)}catch(e){}
 $$('.thm').forEach(b=>{b.setAttribute('aria-label',t==='light'?'Switch to dark mode':'Switch to light mode');b.setAttribute('aria-pressed',t==='light')});
 const m=document.querySelector('meta[name=theme-color]');if(m)m.content=t==='light'?'#ffffff':'#09090a'};
setTheme(document.documentElement.getAttribute('data-theme')==='light'?'light':'dark');
document.addEventListener('click',e=>{const b=e.target.closest('.thm');if(!b)return;setTheme(document.documentElement.getAttribute('data-theme')==='light'?'dark':'light')});
}
