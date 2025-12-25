// TYPING
new Typed(".typing", {strings:["Web Developer","IoT Developer","Hackathon Winner"],typeSpeed:140,backSpeed:40,loop:true});

// PAGE LOADER
window.addEventListener("load", ()=>{
  gsap.to("#loader",{opacity:0,duration:1,onComplete:()=>document.getElementById("loader").remove()});
});

// GSAP INTRO TIMELINE
gsap.registerPlugin(ScrollTrigger);
const intro = gsap.timeline();
intro.from(".navbar",{y:-60,opacity:0})
     .from(".hero-content h1",{y:40,opacity:0})
     .from(".hero-content h3",{y:40,opacity:0})
     .from(".hero-content p",{y:40,opacity:0})
     .from(".btn",{scale:.8,opacity:0});

// SECTION REVEAL
gsap.utils.toArray(".section").forEach(sec=>{
  gsap.from(sec,{opacity:0,y:60,scrollTrigger:{trigger:sec,start:"top 80%"}});
});

// SCROLL PROGRESS
window.addEventListener("scroll",()=>{
  const scroll=document.documentElement.scrollTop;
  const height=document.documentElement.scrollHeight-window.innerHeight;
  document.getElementById("progress-bar").style.width=`${(scroll/height)*100}%`;
});

// MAGNETIC BUTTONS
document.querySelectorAll(".magnetic").forEach(btn=>{
  btn.addEventListener("mousemove",e=>{
    const r=btn.getBoundingClientRect();
    btn.style.transform=`translate(${(e.clientX-r.left-r.width/2)*0.3}px, ${(e.clientY-r.top-r.height/2)*0.3}px)`;
  });
  btn.addEventListener("mouseleave",()=>btn.style.transform="translate(0,0)");
});

// PARALLAX HERO
document.addEventListener("mousemove", e => {
  const layers = document.querySelectorAll(".parallax-layer");
  layers.forEach((layer, index)=>{
    const speed = (index + 1) * 0.02;
    layer.style.transform = `translateX(${(window.innerWidth/2 - e.clientX) * speed}px) translateY(${(window.innerHeight/2 - e.clientY) * speed}px)`;
  });
});

// Achievements & Skills Grid Fade-in
gsap.from(".achievement-card", {
  y:50, opacity:0, stagger:0.2, duration:1, scrollTrigger:{
    trigger:".achievement-grid", start:"top 80%"
  }
});
gsap.from(".skill-card", {
  y:50, opacity:0, stagger:0.2, duration:1, scrollTrigger:{
    trigger:".skills-grid", start:"top 80%"
  }
});

// THEME TOGGLE
const toggle = document.getElementById("theme-toggle");
toggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  toggle.textContent = document.body.classList.contains("light") ? "🌙" : "🌞";
});
// Slide in hero image from left
gsap.from(".hero-image", { x: -200, opacity: 0, duration: 1.5, ease: "power3.out" });
