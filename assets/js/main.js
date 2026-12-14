const menuButton=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav-links');menuButton?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuButton?.setAttribute('aria-expanded','false');}));document.querySelector('#year').textContent=new Date().getFullYear();const journeyStages=[{kicker:'THE STARTING POINT',title:'Web Foundations',description:'Building a strong understanding of how the web works and how to create structured, accessible pages.',skills:['HTML','CSS','WEB STRUCTURE']},{kicker:'LAYOUT & ADAPTABILITY',title:'Responsive Layouts',description:'Learning to create flexible layouts that feel clear and usable across desktop, tablet and mobile screens.',skills:['FLEXBOX','GRID','RESPONSIVE DESIGN']},{kicker:'BRINGING PAGES TO LIFE',title:'Interactive Experiences',description:'Exploring JavaScript and interface interactions to make websites feel more intuitive and engaging.',skills:['JAVASCRIPT','DOM','INTERACTIONS']},{kicker:'BUILDING WITH PLATFORMS',title:'CMS & Website Tools',description:'Working with modern website tools and content platforms to create and manage polished web experiences.',skills:['WORDPRESS','ELEMENTOR','WEB TOOLS']},{kicker:'LEARNING BY DOING',title:'Real-World Projects',description:'Applying new skills through practical builds, refining details and learning from each iteration.',skills:['PRACTICE','PROBLEM SOLVING','QUALITY']},{kicker:'THE ROAD AHEAD',title:'What's Next',description:'Continuing to strengthen development fundamentals, explore modern workflows and take on more challenging projects.',skills:['ADVANCED CSS','FRONT-END','CONTINUOUS LEARNING']}];const tabs=[...document.querySelectorAll('.journey-tab')];const content=document.querySelector('#journey-content');function setStage(index){const stage=journeyStages[index];tabs.forEach((tab,i)=>{tab.classList.toggle('active',i===index);tab.setAttribute('aria-selected',String(i===index));});content.innerHTML='<p class="panel-kicker">'+stage.kicker+'</p><h3>'+stage.title+'</h3><p class="panel-description">'+stage.description+'</p><div class="panel-skills">'+stage.skills.map(skill=>'<span>'+skill+'</span>').join('')+'</div>';document.querySelector('.panel-index').textContent='STAGE 0'+(index+1);}tabs.forEach(tab=>tab.addEventListener('click',()=>setStage(Number(tab.dataset.stage))));const track=document.querySelector('#project-track');document.querySelector('.project-next')?.addEventListener('click',()=>track.scrollBy({left:track.clientWidth*.8,behavior:'smooth'}));document.querySelector('.project-prev')?.addEventListener('click',()=>track.scrollBy({left:-track.clientWidth*.8,behavior:'smooth'}));const revealItems=document.querySelectorAll('.reveal');if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.12});revealItems.forEach(item=>observer.observe(item));}else revealItems.forEach(item=>item.classList.add('visible'));

/* Lightweight animated particle network background */
(()=>{
 const canvas=document.getElementById('particle-network');
 if(!canvas) return;
 const ctx=canvas.getContext('2d',{alpha:true});
 if(!ctx) return;
 let w=0,h=0,dpr=1,particles=[],raf=0;
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const pointer={x:-1000,y:-1000};
 function resize(){
  dpr=Math.min(window.devicePixelRatio||1,2);w=window.innerWidth;h=window.innerHeight;
  canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
  canvas.style.width=w+'px';canvas.style.height=h+'px';
  ctx.setTransform(dpr,0,0,dpr,0,0);
  const count=Math.min(115,Math.max(38,Math.round(w*h/14500)));
  particles=Array.from({length:count},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.34,vy:(Math.random()-.5)*.34,r:Math.random()*1.5+.65}));
 }
 function draw(){
  ctx.clearRect(0,0,w,h);
  for(let i=0;i<particles.length;i++){
   const p=particles[i];
   if(!reduced){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;}
   const dx=p.x-pointer.x,dy=p.y-pointer.y,dist=Math.hypot(dx,dy);
   if(dist<115&&!reduced){p.x+=dx/dist*.12;p.y+=dy/dist*.12;}
   ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle='rgba(126,190,244,.62)';ctx.fill();
   for(let k=i+1;k<particles.length;k++){
    const q=particles[k],x=p.x-q.x,y=p.y-q.y,d=Math.hypot(x,y);
    if(d<135){ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.strokeStyle='rgba(105,171,229,'+((1-d/135)*.19)+')';ctx.lineWidth=.7;ctx.stroke();}
   }
  }
  if(!reduced)raf=requestAnimationFrame(draw);
 }
 window.addEventListener('resize',resize,{passive:true});
 window.addEventListener('pointermove',e=>{pointer.x=e.clientX;pointer.y=e.clientY;},{passive:true});
 window.addEventListener('pointerleave',()=>{pointer.x=-1000;pointer.y=-1000;},{passive:true});
 resize();draw();
 if(reduced){ctx.clearRect(0,0,w,h);draw();}
})();
