(()=>{'use strict';
const root=document.documentElement;
const palettes=[
 {name:'nebula-violet',accent:'#a28aff',hover:'#b8a6ff',soft:'rgba(143,112,255,.18)',line:'rgba(169,151,255,.38)',nav:'#211b4c',glow:'rgba(126,100,255,.25)',hue:0},
 {name:'cosmic-blue',accent:'#69b9ff',hover:'#91ceff',soft:'rgba(65,154,255,.17)',line:'rgba(111,183,255,.36)',nav:'#142c55',glow:'rgba(57,142,255,.24)',hue:24},
 {name:'aurora-cyan',accent:'#55e5e0',hover:'#8ffff0',soft:'rgba(50,213,210,.16)',line:'rgba(87,226,221,.34)',nav:'#103b50',glow:'rgba(49,208,215,.22)',hue:72},
 {name:'cosmic-magenta',accent:'#f18bdc',hover:'#ffb0ec',soft:'rgba(226,91,196,.16)',line:'rgba(242,137,218,.34)',nav:'#46204e',glow:'rgba(222,76,196,.22)',hue:125},
 {name:'deep-indigo',accent:'#8799ff',hover:'#a8b4ff',soft:'rgba(108,127,255,.17)',line:'rgba(137,153,255,.36)',nav:'#1c2455',glow:'rgba(105,126,255,.23)',hue:185}
];
let current=0,timer=null,raf=0,stars=[],canvas=null,ctx=null,lastFrame=0;
const reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const lowPower=(()=>{const m=navigator.deviceMemory||4;const c=navigator.hardwareConcurrency||4;return m<=4||c<=4})();
function apply(i){
 current=i%palettes.length;const p=palettes[current];
 root.dataset.baiTheme=p.name;
 root.style.setProperty('--bai-accent',p.accent);
 root.style.setProperty('--bai-accent-hover',p.hover);
 root.style.setProperty('--bai-accent-soft',p.soft);
 root.style.setProperty('--bai-accent-line',p.line);
 root.style.setProperty('--bai-nav-accent',p.nav);
 root.style.setProperty('--bai-glow',p.glow);
 root.style.setProperty('--galaxy-hue',p.hue+'deg');
}
function cycle(){if(timer||document.hidden||reduced)return;timer=setInterval(()=>apply(current+1),30000)}
function stopCycle(){if(timer){clearInterval(timer);timer=null}}
function resize(){
 if(!canvas||!ctx)return;
 const dpr=Math.min(window.devicePixelRatio||1,1);
 const w=window.innerWidth,h=window.innerHeight;
 canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);canvas.style.width=w+'px';canvas.style.height=h+'px';
 ctx.setTransform(dpr,0,0,dpr,0,0);
 const count=Math.min(lowPower?18:32,Math.max(12,Math.round(w*h/(lowPower?65000:42000))));
 stars=Array.from({length:count},()=>({x:Math.random()*w,y:Math.random()*h,r:Math.random()*.9+.25,a:Math.random()*.42+.18,p:Math.random()*Math.PI*2}));
}
function draw(t){
 if(!ctx||document.hidden)return;
 const frameGap=lowPower?120:80;
 if(t-lastFrame<frameGap){raf=requestAnimationFrame(draw);return}
 lastFrame=t;
 const w=window.innerWidth,h=window.innerHeight;
 ctx.clearRect(0,0,w,h);
 for(const s of stars){
  s.p+=.012;
  const alpha=s.a*(.78+.22*Math.sin(s.p));
  ctx.beginPath();ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
  ctx.fillStyle='rgba(220,226,255,'+alpha.toFixed(2)+')';ctx.fill();
 }
 raf=requestAnimationFrame(draw);
}
function startStars(){
 if(reduced||canvas||!document.body)return;
 canvas=document.createElement('canvas');canvas.id='galaxy-starfield';canvas.setAttribute('aria-hidden','true');
 document.body.prepend(canvas);ctx=canvas.getContext('2d',{alpha:true,desynchronized:true});
 if(!ctx){canvas.remove();canvas=null;return}
 resize();raf=requestAnimationFrame(draw);
 window.addEventListener('resize',resize,{passive:true});
}
function pause(){stopCycle();if(raf){cancelAnimationFrame(raf);raf=0}}
function resume(){cycle();if(ctx&&!raf&&!document.hidden)raf=requestAnimationFrame(draw)}
apply(0);startStars();cycle();
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause();else resume()});
window.addEventListener('pageshow',resume);
window.addEventListener('pagehide',pause);
})();