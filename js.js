
const dot = document.querySelector(".cursor-dot");
const outline = document.querySelector(".cursor-outline");

let mouseX = 0, mouseY = 0;
let outlineX = 0, outlineY = 0;

// mouse move par position lo
window.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  
  // dot direct follow karega
  dot.style.left = `${mouseX}px`;
  dot.style.top = `${mouseY}px`;
});

// outline smooth follow karega - yehi asal effect hai
function animateOutline() {
  // lerp = smooth karne ke liye
  outlineX += (mouseX - outlineX) * 0.15;
  outlineY += (mouseY - outlineY) * 0.15;

  outline.style.left = `${outlineX - 15}px`;
  outline.style.top = `${outlineY - 15}px`;
  
  requestAnimationFrame(animateOutline);
}
animateOutline();

// hover effect
document.querySelectorAll("a, button").forEach(el => {
  el.addEventListener("mouseenter", () => outline.classList.add("hover"));
  el.addEventListener("mouseleave", () => outline.classList.remove("hover"));
});
gsap.registerPlugin(ScrollTrigger);

gsap.from("#card1", {
  y: 80,
  opacity: 0,
  duration: 0.5,
  ease: "power3.out",

  scrollTrigger: {
    trigger: "#card1",
    scroller: "body",
    start: "top 80%",
    end: "top 40%",
    scrub: -1,
   
  }
});
gsap.from("#card2", {
  y: 80,
  opacity: 0,
  duration: 0.5,
  ease: "power3.out",

  scrollTrigger: {
    trigger: "#card2",
    scroller: "body",
    start: "top 80%",
    end: "top 40%",
    scrub: -1,
   
  }
});
gsap.from("#card3", {
  y: 80,
  opacity: 0,
  duration: 0.5,
  ease: "power3.out",

  scrollTrigger: {
    trigger: "#card3",
    scroller: "body",
    start: "top 80%",
    end: "top 40%",
    scrub: -1,
    
  }
});
gsap.from("#card4", {
  y: 80,
  opacity: 0,
  duration: 0.5,
  ease: "power3.out",

  scrollTrigger: {
    trigger: "#card4",
    scroller: "body",
    start: "top 80%",
    end: "top 40%",
    scrub: -1,
    
  }
});


gsap.registerPlugin(ScrollTrigger);

gsap.from("#learn1", {
  x: -80,
  opacity: 0,
  duration: 0.5,
  ease: "power3.out",

  scrollTrigger: {
    trigger: "#learn1",
    scroller: "body",
    start: "top 80%",
    end: "top 40%",
    scrub: 1,
   
  }
});

gsap.registerPlugin(ScrollTrigger);

gsap.from("#learn2", {
  x: -80,
  opacity: 0,
  duration: 0.5,
  ease: "power3.out",

  scrollTrigger: {
    trigger: "#learn2",
    scroller: "body",
    start: "top 80%",
    end: "top 40%",
    scrub: 1,
    
  }
});

gsap.registerPlugin(ScrollTrigger);

gsap.from("#learn3", {
  x: -80,
  opacity: 0,
  duration: 0.5,
  ease: "power3.out",

  scrollTrigger: {
    trigger: "#learn3",
    scroller: "body",
    start: "top 80%",
    end: "top 40%",
    scrub: 1,
    
  }
});

gsap.registerPlugin(ScrollTrigger);

gsap.from("#learn4", {
  x: -80,
  opacity: 0,
  duration: 0.5,
  ease: "power3.out",

  scrollTrigger: {
    trigger: "#learn4",
    scroller: "body",
    start: "top 80%",
    end: "top 40%",
    scrub: 1,
  
  }
});
gsap.from(".skillp", {
  y: 30,
  opacity: 0,
  duration: 1,
  ease: "power3.out",
  stagger:1
});


  gsap.from("nav.navbar", {
  y: -30,
  opacity: 0,
  delay:0.1,
  duration: 0.8,
  ease: "power3.out"
});
