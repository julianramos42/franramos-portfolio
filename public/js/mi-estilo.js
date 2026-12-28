if('scrollRestoration' in history) history.scrollRestoration='manual';
if(!location.hash) window.scrollTo(0,0);
window.addEventListener('load',function(){ if(!location.hash) window.scrollTo(0,0); });

document.querySelectorAll('.vcontrol .vsonido').forEach(function(b){
  var v=document.getElementById(b.dataset.v), r=b.parentNode.querySelector('.vvol');
  v.volume=parseFloat(r.value);
  r.addEventListener('input',function(){ v.volume=parseFloat(r.value); });
  b.addEventListener('click',function(){ var on=v.muted;
    v.muted=!on; if(on){ v.currentTime=0; v.play(); } b.setAttribute('aria-pressed',on); b.textContent=on?'Sonido activado':'Activar sonido'; r.hidden=!on; });
});

/* Entradas con pop chico, de a una y en orden de lectura (sistema Soyfranramos). */
(function(){
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
  var sel = ".hero h1,.hero .lead,.hero .row,.top h1,.top .lead,.top .row-l,.simple h1,.simple .lead,.simple .vmarco,.simple .acciones," +
            ".scard,.rcard,.p3 li,.enfoque li,.sobre h2,.sobre .txt,.palabra span,.cta,.propio,.vbloque,.player";
  var io = new IntersectionObserver(function(es){
    var n = 0;
    es.forEach(function(e){
      if (!e.isIntersecting) return;
      var el = e.target; io.unobserve(el);
      el.style.setProperty("--d", (n++ * 0.12).toFixed(2) + "s");
      el.classList.remove("sfr-wait"); el.classList.add("sfr-in");
    });
  }, { threshold: 0.12 });
  function preparar(){
    document.querySelectorAll(sel).forEach(function(el){
      if (el.dataset.sfr) return; el.dataset.sfr = 1;
      if (el.offsetParent === null) return;          // vistas ocultas: se animan al mostrarse
      el.classList.add("sfr-wait"); io.observe(el);
    });
  }
  preparar();
  window.addEventListener("hashchange", function(){ setTimeout(function(){
    document.querySelectorAll("[data-sfr]").forEach(function(el){ if (!el.classList.contains("sfr-in") && !el.classList.contains("sfr-wait")) delete el.dataset.sfr; });
    preparar(); }, 30); });
})();
