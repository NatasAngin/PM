(()=>{'use strict';
/* Static Galactic theme: keep colors, avoid continuous canvas animation and GPU compositing. */
const root=document.documentElement;
const p={name:'nebula-violet',accent:'#a28aff',hover:'#b8a6ff',soft:'rgba(143,112,255,.18)',line:'rgba(169,151,255,.38)',nav:'#211b4c',glow:'rgba(126,100,255,.16)',hue:'0deg'};
root.dataset.baiTheme=p.name;
root.style.setProperty('--bai-accent',p.accent);
root.style.setProperty('--bai-accent-hover',p.hover);
root.style.setProperty('--bai-accent-soft',p.soft);
root.style.setProperty('--bai-accent-line',p.line);
root.style.setProperty('--bai-nav-accent',p.nav);
root.style.setProperty('--bai-glow',p.glow);
root.style.setProperty('--galaxy-hue',p.hue);
const old=document.getElementById('galaxy-starfield');if(old)old.remove();
})();