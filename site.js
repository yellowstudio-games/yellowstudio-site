document.getElementById('lang').onchange=function(){location.href=this.value};
(function(){
var v=document.querySelector('.game video'),b=document.querySelector('.pause');
var off=matchMedia('(prefers-reduced-motion:reduce)').matches,seen=false;
function show(){b.classList.toggle('off',v.paused);b.setAttribute('aria-label',v.paused?b.dataset.play:b.dataset.pause)}
function sync(){
  if(seen&&!off){if(!v.src)v.src=innerWidth<=760?v.dataset.small:v.dataset.large;var p=v.play();if(p)p.catch(show)}
  else v.pause();
}
v.addEventListener('play',show);v.addEventListener('pause',show);show();
new IntersectionObserver(function(e){seen=e[0].isIntersecting;sync()},{rootMargin:'200px'}).observe(v);
b.onclick=function(){off=!v.paused;seen=true;sync()};
})();
