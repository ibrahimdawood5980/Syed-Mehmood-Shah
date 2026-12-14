const menuButton=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav-links');menuButton?.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});nav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuButton?.setAttribute('aria-expanded','false');}));document.querySelector('#year').textContent=new Date().getFullYear();const journeyStages=[{kicker:'THE STARTING POINT',title:'Web Foundations',description:'Building a strong understanding of how the web works and how to create structured, accessible pages.',skills:['HTML','CSS','WEB STRUCTURE']},{kicker:'LAYOUT & ADAPTABILITY',title:'Responsive Layouts',description:'Learning to create flexible layouts that feel clear and usable across desktop, tablet and mobile screens.',skills:['FLEXBOX','GRID','RESPONSIVE DESIGN']},{kicker:'BRINGING PAGES TO LIFE',title:'Interactive Experiences',description:'Exploring JavaScript and interface interactions to make websites feel more intuitive and engaging.',skills:['JAVASCRIPT','DOM','INTERACTIONS']},{kicker:'BUILDING WITH PLATFORMS',title:'CMS & Website Tools',description:'Working with modern website tools and content platforms to create and manage polished web experiences.',skills:['WORDPRESS','ELEMENTOR','WEB TOOLS']},{kicker:'LEARNING BY DOING',title:'Real-World Projects',description:'Applying new skills through practical builds, refining details and learning from each iteration.',skills:['PRACTICE','PROBLEM SOLVING','QUALITY']},{kicker:'THE ROAD AHEAD',title:'What's Next',description:'Continuing to strengthen development fundamentals, explore modern workflows and take on more challenging projects.',skills:['ADVANCED CSS','FRONT-END','CONTINUOUS LEARNING']}];const tabs=[...document.querySelectorAll('.journey-tab')];const content=document.querySelector('#journey-content');function setStage(index){const stage=journeyStages[index];tabs.forEach((tab,i)=>{tab.classList.toggle('active',i===index);tab.setAttribute('aria-selected',String(i===index));});content.innerHTML='<p class="panel-kicker">'+stage.kicker+'</p><h3>'+stage.title+'</h3><p class="panel-description">'+stage.description+'</p><div class="panel-skills">'+stage.skills.map(skill=>'<span>'+skill+'</span>').join('')+'</div>';document.querySelector('.panel-index').textContent='STAGE 0'+(index+1);}tabs.forEach(tab=>tab.addEventListener('click',()=>setStage(Number(tab.dataset.stage))));const track=document.querySelector('#project-track');document.querySelector('.project-next')?.addEventListener('click',()=>track.scrollBy({left:track.clientWidth*.8,behavior:'smooth'}));document.querySelector('.project-prev')?.addEventListener('click',()=>track.scrollBy({left:-track.clientWidth*.8,behavior:'smooth'}));const revealItems=document.querySelectorAll('.reveal');if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target);}}),{threshold:.12});revealItems.forEach(item=>observer.observe(item));}else revealItems.forEach(item=>item.classList.add('visible'));


/* ===== INTERACTIVE NETWORK PARTICLES ===== */

const canvas = document.createElement("canvas");
canvas.id = "mouse-particles";
canvas.setAttribute("aria-hidden", "true");
document.body.prepend(canvas);

const ctx = canvas.getContext("2d");

let particles = [];
let width = 0;
let height = 0;
let mouse = { x: null, y: null };

const maxDistance = 145;
const mouseDistance = 190;

function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(110, Math.max(45, Math.floor((width * height) / 14000)));
    particles = [];
    for (let i = 0; i < count; i++) {
        particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.65,
            vy: (Math.random() - 0.5) * 0.65,
            radius: Math.random() * 1.7 + 0.8
        });
    }
}

window.addEventListener("resize", resizeCanvas);
window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});
window.addEventListener("mouseout", (e) => {
    if (!e.relatedTarget) {
        mouse.x = null;
        mouse.y = null;
    }
});

function animateParticles() {
    ctx.clearRect(0, 0, width, height);

    particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        if (mouse.x !== null && mouse.y !== null) {
            const dx = mouse.x - p.x;
            const dy = mouse.y - p.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            if (distance < mouseDistance && distance > 0) {
                const force = (mouseDistance - distance) / mouseDistance;
                p.x -= (dx / distance) * force * 0.45;
                p.y -= (dy / distance) * force * 0.45;
            }
        }
    });

    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            const p1 = particles[i];
            const p2 = particles[j];
            const dx = p1.x - p2.x;
            const dy = p1.y - p2.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            if (distance < maxDistance) {
                const opacity = 1 - distance / maxDistance;
                ctx.beginPath();
                ctx.moveTo(p1.x, p1.y);
                ctx.lineTo(p2.x, p2.y);
                ctx.strokeStyle = `rgba(100, 180, 255, ${opacity * 0.38})`;
                ctx.lineWidth = 0.7;
                ctx.stroke();
            }
        }
    }

    if (mouse.x !== null && mouse.y !== null) {
        particles.forEach((p) => {
            const dx = mouse.x - p.x;
            const dy = mouse.y - p.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            if (distance < mouseDistance) {
                const opacity = 1 - distance / mouseDistance;
                ctx.beginPath();
                ctx.moveTo(mouse.x, mouse.y);
                ctx.lineTo(p.x, p.y);
                ctx.strokeStyle = `rgba(70, 170, 255, ${opacity * 0.65})`;
                ctx.lineWidth = 0.9;
                ctx.stroke();
            }
        });
    }

    particles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(170, 215, 255, 0.9)";
        ctx.shadowBlur = 9;
        ctx.shadowColor = "#168cff";
        ctx.fill();
    });
    ctx.shadowBlur = 0;
    requestAnimationFrame(animateParticles);
}

if (ctx) {
    resizeCanvas();
    animateParticles();
}
