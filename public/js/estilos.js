(function(){
  const views=[...document.querySelectorAll('[data-view]')];
  function arriba(){ var r=document.documentElement; r.style.scrollBehavior='auto'; window.scrollTo(0,0); requestAnimationFrame(function(){ r.style.scrollBehavior=''; }); }
  function route(){
    const h=(location.hash||'').replace('#','').replace(/^mixed$/,'mixed-media');
    const target = ['vox','documental','lujo','biografia','impacto','limpio','reels','premium','finanzas','neon','collage','papel','mixed-media','recursos'].includes(h) ? h : 'estilos';
    if(target!=='estilos' && target!=='recursos') window.__estilo = {vox:'Explicativo',documental:'Documental',lujo:'Lujo',biografia:'Biografía',impacto:'Impacto',limpio:'Limpio',reels:'Reels',premium:'Premium',finanzas:'Finanzas',neon:'Neón',collage:'Collage',papel:'Papel','mixed-media':'Mixed Media'}[target];
    if(h==='crear'){ window.dispatchEvent(new Event('estilo')); views.forEach(v=>v.hidden = v.dataset.view!=='estilos'); requestAnimationFrame(()=>document.getElementById('crear').scrollIntoView({behavior:'smooth'})); return; }
    views.forEach(v=>v.hidden = v.dataset.view!==target);
    if(['vox','documental','lujo','biografia','impacto','limpio','reels','premium','finanzas','neon','collage','papel','mixed-media','recursos','estilos',''].includes(h)) arriba();
  }
  if('scrollRestoration' in history) history.scrollRestoration='manual';
  window.addEventListener('hashchange',route); route();
  window.addEventListener('load',function(){ var h=(location.hash||'').replace('#',''); if(h===''||h==='estilos') arriba(); });

})();

(function(){
  var frase=document.getElementById('c-frase'), out=document.getElementById('c-prompt'), copy=document.getElementById('c-copy');
  if(!frase) return;
  var dur='10 segundos', fondo='completo', estilo='Explicativo';
  function pinta(){
    var f=(frase.value.trim()||'…').replace(/[.\s]+$/,'');
    out.textContent='Usá la skill estilos-de-edicion, Estilo '+estilo+'. Quiero representar esto en un clip de '+dur+': "'+f+'". Dame 5 formas distintas de mostrarlo, en dos líneas cada una.'+(fondo==='transparente'?' Va con fondo transparente, encima de mi video.':'');
  }
  function grupo(id,cb){ var g=document.getElementById(id); g.addEventListener('click',function(e){ var b=e.target.closest('button'); if(!b) return;
    g.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');}); cb(b.dataset.v); pinta(); }); }
  grupo('c-dur',function(v){dur=v;}); grupo('c-fondo',function(v){fondo=v;}); grupo('c-estilo',function(v){estilo=v;});
  window.addEventListener('estilo',function(){ if(!window.__estilo) return; estilo=window.__estilo;
    document.querySelectorAll('#c-estilo button').forEach(function(x){x.setAttribute('aria-pressed',x.dataset.v===estilo?'true':'false');}); pinta(); });
  frase.addEventListener('input',pinta);
  copy.addEventListener('click',function(){
    var t=out.textContent;
    function ok(){ copy.textContent='Copiado'; setTimeout(function(){copy.textContent='Copiar pedido';},1600); }
    function sel(){ var r=document.createRange(); r.selectNodeContents(out); var x=getSelection(); x.removeAllRanges(); x.addRange(r); copy.textContent='Seleccionado: copialo'; }
    if(navigator.clipboard){ navigator.clipboard.writeText(t).then(ok,sel); } else sel();
  });
  pinta();
})();

document.querySelectorAll('.p3 .cp').forEach(function(b){
  b.addEventListener('click',function(){
    var el=document.getElementById(b.dataset.c), t=el.textContent;
    function ok(){ b.classList.add('ok'); setTimeout(function(){b.classList.remove('ok');},1400); }
    function sel(){ var r=document.createRange(); r.selectNodeContents(el); var x=getSelection(); x.removeAllRanges(); x.addRange(r); }
    if(navigator.clipboard){ navigator.clipboard.writeText(t).then(ok,sel); } else sel();
  });
});

/* Los clips se cargan y se reproducen solo cuando se ven; al salir de pantalla se pausan y se silencian. */
(function(){
  var vs=document.querySelectorAll('.frame.vid video');
  function boton(v){ return v.id?document.querySelector('.vsonido[data-v="'+v.id+'"]'):null; }
  function pinta(b,on){ b.setAttribute('aria-pressed',on?'true':'false'); b.textContent=on?'Sonido activado':'Activar sonido'; }
  function corre(v){ var p=v.play(); if(p&&p.catch) p.catch(function(){}); }
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){ es.forEach(function(e){ var v=e.target;
      if(e.isIntersecting) corre(v);
      else { v.pause(); if(!v.muted){ v.muted=true; var b=boton(v); if(b) pinta(b,false); } } }); },{threshold:.15});
    vs.forEach(function(v){ io.observe(v); });
  } else vs.forEach(corre);
  document.querySelectorAll('.hero-frame .vsonido').forEach(function(b){ b.addEventListener('click',function(){
    var v=document.getElementById(b.dataset.v), on=v.muted; v.muted=!on; if(on){ v.currentTime=0; corre(v); } pinta(b,on); }); });
})();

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

/* Vault de recursos: filtro por momento, guardados, mezclar y ficha */
(function(){
  var g=document.querySelector('.filtros'), grid=document.getElementById('vgrid'); if(!g||!grid) return;
  var $=function(i){return document.getElementById(i)}, cs=[].slice.call(grid.children), fi='', act=null, fav={}, d=$('vficha'), v=$('vfv');
  var orden=cs.slice();
  try{ fav=JSON.parse(localStorage.getItem('sfr-recursos')||'{}')||{}; }catch(e){}
  function guardar(){ try{ localStorage.setItem('sfr-recursos',JSON.stringify(fav)); }catch(e){} }
  function visibles(){ return [].slice.call(grid.children).filter(function(c){ return !c.hidden; }); }
  function pinta(){ cs.forEach(function(c){ var on=!!fav[c.dataset.k]; c.querySelector('.vfav').setAttribute('aria-pressed',on); c.hidden=fi==='*'?!on:fi==='~'?!c.dataset.es:!!fi&&c.dataset.m!==fi; });
    $('vnfav').textContent=cs.filter(function(c){return fav[c.dataset.k]}).length; $('vvacio').hidden=!(fi==='*'&&!visibles().length);
    if(act){ var s=!!fav[act.dataset.k]; $('vfg').setAttribute('aria-pressed',s); $('vfg').textContent=s?'Guardado':'Guardar'; } }
  function cambia(c){ if(fav[c.dataset.k]) delete fav[c.dataset.k]; else fav[c.dataset.k]=1; guardar(); pinta(); }
  function subir(){ var y=grid.getBoundingClientRect().top+scrollY-g.offsetHeight-150; if(scrollY>y) window.scrollTo({top:y,behavior:'instant'}); }
  g.addEventListener('click',function(e){ var b=e.target.closest('button'); if(!b) return; fi=b.dataset.f;
    g.querySelectorAll('button').forEach(function(x){ x.setAttribute('aria-pressed',x===b?'true':'false'); }); b.scrollIntoView({inline:'center',block:'nearest'}); pinta(); subir(); });
  $('vmezclar').addEventListener('click',function(){ var m=this.dataset.on!=='1', a=orden.slice();
    if(m) for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)),x=a[i]; a[i]=a[j]; a[j]=x; }
    a.forEach(function(c){ grid.appendChild(c); }); this.dataset.on=m?'1':''; this.textContent=m?'Volver al orden':'Mezclar'; $('vcuenta').textContent=m?'Mezclados, para encontrar algo distinto.':'Ordenados como un guion: del gancho al cierre.'; });
  function abre(c){ act=c; var o=c.dataset, s=c.querySelector('video'); v.poster=s.poster; v.src=s.getAttribute('src').replace('.mp4','-hd.mp4'); $('vfm').textContent=o.n+' · '+o.m+' · '+o.tipo; $('vft').textContent=o.t; $('vfes').hidden=!o.es; if(o.es){ $('vfes').textContent='Ver Estilo '+o.es; $('vfes').href='#'+o.eh; } $('vff').textContent='«'+o.f+'»'; $('vfe').textContent=o.e; $('vfs').textContent=o.s; $('vfc').textContent=o.c; $('vfp').textContent='Copiar pedido para Claude'; if($('vfx1')) $('vfx1').remove(); pinta(); if(!d.open) d.showModal(); d.scrollTop=0; var p=v.play(); if(p&&p.catch) p.catch(function(){}); }
  function paso(n){ var a=visibles(), i=a.indexOf(act); if(a.length) abre(a[(i+n+a.length)%a.length]); }
  grid.addEventListener('click',function(e){ var c=e.target.closest('.vcard'); if(!c) return; if(e.target.closest('.vfav')) cambia(c); else if(e.target.closest('.vabrir')) abre(c); });
  $('vfa').addEventListener('click',function(){ paso(-1); }); $('vfz').addEventListener('click',function(){ paso(1); }); $('vfx').addEventListener('click',function(){ d.close(); });
  $('vfl').addEventListener('click',function(){ d.close(); }); $('vfes').addEventListener('click',function(){ d.close(); }); $('vfg').addEventListener('click',function(){ cambia(act); });
  d.addEventListener('click',function(e){ if(e.target===d) d.close(); });
  d.addEventListener('close',function(){ v.pause(); });
  d.addEventListener('keydown',function(e){ if(e.key==='ArrowRight') paso(1); if(e.key==='ArrowLeft') paso(-1); });
  $('vfp').addEventListener('click',function(){ var o=act.dataset, b=this;
    var t='Usá la skill estilos-de-edicion.\nMi frase: «[escribí acá tu frase]»\nRecurso: '+o.t+' ('+o.tipo.toLowerCase()+'), como en el ejemplo «'+o.f+'».\nEntra: '+o.e+'\nSale: '+o.s+'\nCriterio: '+o.c+'\nEstilo: '+(o.es||'[elegí uno]')+'\nSi te falta un dato, preguntame antes de empezar.';
    function ok(){ b.textContent='Copiado'; setTimeout(function(){ b.textContent='Copiar pedido para Claude'; },1600); }
    function mal(){ var x=$('vfx1')||document.createElement('textarea'); x.id='vfx1'; x.readOnly=true; x.value=t; b.parentNode.after(x); x.focus(); x.select(); }
    if(navigator.clipboard) navigator.clipboard.writeText(t).then(ok,mal); else mal(); });
  /* en la galería se repite solo el tramo del recurso; la ficha lo muestra entero */
  cs.forEach(function(c){ if('full' in c.dataset) return; var x=c.querySelector('video'), A=.25, Z=.8; function ini(){ if(x.duration) x.currentTime=x.duration*A; }
    x.addEventListener('loadedmetadata',ini); x.addEventListener('timeupdate',function(){ if(x.duration&&x.currentTime>x.duration*Z) ini(); }); });
  pinta();
})();
