import { UserVerification } from "./userVerification.js";

//  Phone size menu toggle button
const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    navToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      navToggle.classList.toggle('open');
    }); 

let check=new UserVerification();
let checkDone=await check.verifyToken();

if(checkDone==false){
    window.location.href="./login.html"
}

// Animation in the website code 
(function(){
      // scroll-reveal: fade + rise elements in as they enter the viewport
      const revealEls = document.querySelectorAll('.reveal:not(.in-view)');
      if('IntersectionObserver' in window){
        const io = new IntersectionObserver((entries)=>{
          entries.forEach(entry=>{
            if(entry.isIntersecting){
              entry.target.classList.add('in-view');
              io.unobserve(entry.target);
            }
          });
        }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });
        revealEls.forEach(el=> io.observe(el));
      } else {
        revealEls.forEach(el=> el.classList.add('in-view'));
      }

      // subtle tilt + cursor-glow on the track cards
      const cards = document.querySelectorAll('.track-card');
      cards.forEach(card=>{
        const strength = 8; // max degrees of tilt
        card.addEventListener('pointermove', (e)=>{
          const rect = card.getBoundingClientRect();
          const px = (e.clientX - rect.left) / rect.width;
          const py = (e.clientY - rect.top) / rect.height;
          const rotY = (px - 0.5) * strength * 2;
          const rotX = (py-0.5) * strength * 2;
          card.style.transform = `translateY(-6px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
          card.style.setProperty('--mx', (px*100) + '%');
          card.style.setProperty('--my', (py*100) + '%');
        });
        card.addEventListener('pointerleave', ()=>{
          card.style.transform = '';
        });
      });

      // nav becomes a touch more opaque once the page has scrolled
      const nav = document.querySelector('header.nav');
      const onScroll = ()=>{
        if(window.scrollY > 24){ nav.style.boxShadow = '0 20px 50px -16px rgba(0,0,0,0.75), inset 0 1px 0 rgba(255,255,255,0.08)'; }
        else{ nav.style.boxShadow = ''; }
      };
      window.addEventListener('scroll', onScroll, { passive:true });
    })();

// leaf count increament code
 (function(){
      const leafLayer = document.getElementById('leafLayer');
      const leafCountEl = document.getElementById('leafCount');
      const growBtn = document.getElementById('growBtn');
      const resetBtn = document.getElementById('resetBtn');
      const palette = ['#8fbf82', '#6fa563', '#b7d9a4', '#9bc196', '#c9d9a8', '#7fa37b'];
      let count = 0;
      const maxLeaves = 40;

      // rough branch anchor points to scatter leaves around
      const anchors = [
        [160,170],[130,190],[192,175],[160,200],[188,215],[160,220],
        [110,175],[210,190],[140,155],[180,150],[150,205],[170,235],
        [120,210],[200,215],[160,145],[135,225],[185,225],[100,195],
        [220,205],[145,180]
      ];

      function addLeaf(){
        if(count >= maxLeaves) return;
        const [bx, by] = anchors[count % anchors.length];
        const jitter = 26;
        const x = bx + (Math.random()*jitter - jitter/2);
        const y = by + (Math.random()*jitter - jitter/2) - (Math.floor(count/anchors.length)*14);
        const r = 6 + Math.random()*5;
        const color = palette[Math.floor(Math.random()*palette.length)];
        const delay = Math.random()*0.15;

        const leaf = document.createElementNS('http://www.w3.org/2000/svg','circle');
        leaf.setAttribute('cx', x);
        leaf.setAttribute('cy', y);
        leaf.setAttribute('r', r);
        leaf.setAttribute('fill', color);
        leaf.setAttribute('class', 'tree-leaf');
        leaf.style.animationDelay = delay + 's';
        leafLayer.appendChild(leaf);

        count++;
        leafCountEl.textContent = count;
      }

      function reset(){
        leafLayer.innerHTML = '';
        count = 0;
        leafCountEl.textContent = count;
      }

      growBtn.addEventListener('click', addLeaf);
      resetBtn.addEventListener('click', reset);

      // seed a few leaves on load so it doesn't look bare
      for(let i=0;i<6;i++){ setTimeout(addLeaf, i*90); }
    })();