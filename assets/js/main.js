const menuButton=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav-links');menuButton?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuButton?.setAttribute('aria-expanded','false');}));document.querySelector('#year').textContent=new Date().getFullYear();const journeyStages=[{kicker:'THE STARTING POINT',title:'Web Foundations',description:'Building a strong understanding of how the web works and how to create structured, accessible pages.',skills:['HTML','CSS','WEB STRUCTURE']},{kicker:'LAYOUT & ADAPTABILITY',title:'Responsive Layouts',description:'Learning to create flexible layouts that feel clear and usable across desktop, tablet and mobile screens.',skills:['FLEXBOX','GRID','RESPONSIVE DESIGN']},{kicker:'BRINGING PAGES TO LIFE',title:'Interactive Experiences',description:'Exploring JavaScript and interface interactions to make websites feel more intuitive and engaging.',skills:['JAVASCRIPT','DOM','INTERACTIONS']},{kicker:'BUILDING WITH PLATFORMS',title:'CMS & Website Tools',description:'Working with modern website tools and content platforms to create and manage polished web experiences.',skills:['WORDPRESS','ELEMENTOR','WEB TOOLS']},{kicker:'LEARNING BY DOING',title:'Real-World Projects',description:'Applying new skills through practical builds, refining details and learning from each iteration.',skills:['PRACTICE','PROBLEM SOLVING','QUALITY']},{kicker:'THE ROAD AHEAD',title:'What's Next',description:'Continuing to strengthen development fundamentals, explore modern workflows and take on more challenging projects.',skills:['ADVANCED CSS','FRONT-END','CONTINUOUS LEARNING']}];const tabs=[...document.querySelectorAll('.journey-tab')];const content=document.querySelector('#journey-content');function setStage(index){const stage=journeyStages[index];tabs.forEach((tab,i)=>{tab.classList.toggle('active',i===index);tab.setAttribute('aria-selected',String(i===index));});content.innerHTML='<p class="panel-kicker">'+stage.kicker+'</p><h3>'+stage.title+'</h3><p class="panel-description">'+stage.description+'</p><div class="panel-skills">'+stage.skills.map(skill=>'<span>'+skill+'</span>').join('')+'</div>';document.querySelector('.panel-index').textContent='STAGE 0'+(index+1);}tabs.forEach(tab=>tab.addEventListener('click',()=>setStage(Number(tab.dataset.stage))));const track=document.querySelector('#project-track');document.querySelector('.project-next')?.addEventListener('click',()=>track.scrollBy({left:track.clientWidth*.8,behavior:'smooth'}));document.querySelector('.project-prev')?.addEventListener('click',()=>track.scrollBy({left:-track.clientWidth*.8,behavior:'smooth'}));const revealItems=document.querySelectorAll('.reveal');if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.12});revealItems.forEach(item=>observer.observe(item));}else revealItems.forEach(item=>item.classList.add('visible'));


/* JavaScript Canvas Particle Network — full-page animated background */
(()=>{
 const canvas=document.createElement('canvas');
 canvas.id='particle-network';
 canvas.setAttribute('aria-hidden','true');
 document.body.prepend(canvas);
 const ctx=canvas.getContext('2d');
 if(!ctx) return;
 let width=0,height=0,particles=[],frame=0;
 const pointer={x:-9999,y:-9999};
 const motionOK=!window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 const random=(min,max)=>Math.random()*(max-min)+min;
 function resize(){
  const dpr=Math.min(window.devicePixelRatio||1,2);
  width=window.innerWidth;height=window.innerHeight;
  canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
  canvas.style.width=width+'px';canvas.style.height=height+'px';
  ctx.setTransform(dpr,0,0,dpr,0,0);
  const total=Math.min(125,Math.max(55,Math.round(width*height/11000)));
  particles=Array.from({length:total},()=>({
   x:random(0,width),y:random(0,height),
   vx:random(-.42,.42),vy:random(-.42,.42),r:random(1,2)
  }));
 }
 function render(){
  ctx.clearRect(0,0,width,height);
  for(let i=0;i<particles.length;i++){
   const p=particles[i];
   if(motionOK){
    p.x+=p.vx;p.y+=p.vy;
    if(p.x<0||p.x>width)p.vx*=-1;
    if(p.y<0||p.y>height)p.vy*=-1;
   }
   const dx=p.x-pointer.x,dy=p.y-pointer.y,dist=Math.hypot(dx,dy);
   if(motionOK&&dist>0&&dist<130){p.x+=dx/dist*.18;p.y+=dy/dist*.18;}
   ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
   ctx.fillStyle='rgba(137,198,255,.8)';ctx.fill();
   for(let k=i+1;k<particles.length;k++){
    const q=particles[k],x=p.x-q.x,y=p.y-q.y,d=Math.hypot(x,y);
    if(d<155){
     ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);
     ctx.strokeStyle='rgba(111,181,244,'+((1-d/155)*.32)+')';
     ctx.lineWidth=.8;ctx.stroke();
    }
   }
  }
  if(motionOK)frame=requestAnimationFrame(render);
 }
 window.addEventListener('resize',resize,{passive:true});
 window.addEventListener('pointermove',e=>{pointer.x=e.clientX;pointer.y=e.clientY;},{passive:true});
 window.addEventListener('pointerleave',()=>{pointer.x=-9999;pointer.y=-9999;},{passive:true});
 resize();render();
})();
