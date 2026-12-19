// Animated background particles
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");
let dots = [], w = 0, h = 0;
function resizeCanvas(){
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  w = window.innerWidth; h = window.innerHeight;
  canvas.width = w * dpr; canvas.height = h * dpr;
  canvas.style.width = w + "px"; canvas.style.height = h + "px";
  ctx.setTransform(dpr,0,0,dpr,0,0);
  const count = Math.min(75, Math.floor(w / 17));
  dots = Array.from({length:count},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.28,vy:(Math.random()-.5)*.28,r:Math.random()*1.5+.3}));
}
function drawParticles(){
  ctx.clearRect(0,0,w,h);
  for(let i=0;i<dots.length;i++){
    const p=dots[i]; p.x+=p.vx; p.y+=p.vy;
    if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;
    ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle="rgba(0,245,138,.55)";ctx.fill();
    for(let j=i+1;j<dots.length;j++){
      const q=dots[j],dx=p.x-q.x,dy=p.y-q.y,dist=Math.hypot(dx,dy);
      if(dist<105){ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.strokeStyle=`rgba(0,245,138,${.09*(1-dist/105)})`;ctx.lineWidth=.6;ctx.stroke();}
    }
  }
  requestAnimationFrame(drawParticles);
}
resizeCanvas();window.addEventListener("resize",resizeCanvas);drawParticles();

// Live local clock
const clockEl=document.getElementById("clock");
function updateClock(){clockEl.textContent=new Date().toLocaleTimeString([], {hour12:false});}
updateClock();setInterval(updateClock,1000);
document.getElementById("year").textContent=new Date().getFullYear();

// Typewriter role
const roles=["cybersecurity enthusiast","software developer","lifelong learner","security researcher"];
let roleIndex=0,charIndex=0,deleting=false;
const roleEl=document.getElementById("typedRole");
function typeRole(){
  const word=roles[roleIndex];
  roleEl.textContent=word.slice(0,charIndex);
  if(!deleting&&charIndex<word.length){charIndex++;setTimeout(typeRole,75);}
  else if(!deleting){deleting=true;setTimeout(typeRole,1450);}
  else if(charIndex>0){charIndex--;setTimeout(typeRole,35);}
  else{deleting=false;roleIndex=(roleIndex+1)%roles.length;setTimeout(typeRole,350);}
}
typeRole();

// Terminal command types itself
const commandEl=document.getElementById("terminalCommand");
const command="echo 'Stay curious. Stay ethical.'";
let commandIndex=0;
function typeCommand(){if(commandIndex<=command.length){commandEl.textContent=command.slice(0,commandIndex++);setTimeout(typeCommand,65);}}
setTimeout(typeCommand,900);

// Reveal on scroll and animate skill meters
const revealObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible","in-view");revealObserver.unobserve(entry.target);}});
},{threshold:.14});
document.querySelectorAll(".reveal,.skill-card").forEach(el=>revealObserver.observe(el));

// Reading progress
const progress=document.getElementById("scrollProgress");
window.addEventListener("scroll",()=>{
  const max=document.documentElement.scrollHeight-window.innerHeight;
  progress.style.width=(max>0?window.scrollY/max*100:0)+"%";
},{passive:true});

// Mobile navigation
const menuToggle=document.getElementById("menuToggle"),nav=document.getElementById("nav");
menuToggle.addEventListener("click",()=>nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>nav.classList.remove("open")));
