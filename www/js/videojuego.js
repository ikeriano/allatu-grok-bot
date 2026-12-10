'use strict';
/* ¡Allá tú! EL VIDEOJUEGO 🆕 · hecho a partir de las capturas y vídeos del videojuego de Adrián Vega (@adrianvegatv) que Iker nos pasó:
   rayas de colores, JUGAR, maletines AJUSTES / EMPEZAR EL JUEGO, placa con el perfil, tablero de 22 cajas con COMBA, HULA-HOOP y DIÁBOLO,
   HISTORIAL DE OFERTAS, ACEPTAR / RECHAZAR, «VENDE», ABRIR TU CAJA, ¡HAS GANADO...!. Más tokens (1 token = 5.000 €) y 7 modos para desbloquear.
   Código y gráficos propios (no es su código). Se maneja con el dedo, ratón o con las flechas + OK del mando de la tele. */
(function(){
const $=s=>document.querySelector(s), E=()=>window.ESC||{camara(){},telefono(){},habla(){},gesto(){},fiesta(){}};
const el=(t,c,h,p)=>{ const e=document.createElement(t); if(c) e.className=c; if(h!=null) e.innerHTML=h; if(p) p.appendChild(e); return e; };
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const LS=(k,d)=>{ try{ const v=JSON.parse(localStorage.getItem(k)||'null'); return v==null?d:v; }catch(e){ return d; } };
const SV=(k,v)=>{ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(e){} };
const sleep=ms=>new Promise(r=>setTimeout(r,ms)), pick=a=>a[Math.floor(Math.random()*a.length)];
const opc=()=>(typeof OPC!=='undefined'?OPC:{});
const fmtN=v=>(v<1?v.toFixed(2).replace('.',','):String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g,'.'))+' €';
const OBJ={COMBA:0,'HULA-HOOP':0,'DIÁBOLO':0};
const fmt=v=>typeof v==='string'?v:fmtN(v);
const eur=v=>typeof v==='string'?(OBJ[v]!=null?OBJ[v]:0):v;
const TOKEN=5000;
const CFG=()=>LS('allatu_vj_cfg',{sonido:true,vozJesus:false});
let AC=null; const ac=()=>{ if(!AC){ try{ AC=new (window.AudioContext||window.webkitAudioContext)(); }catch(e){} } if(AC&&AC.state==='suspended') AC.resume(); return AC; };
const on=()=>CFG().sonido!==false&&opc().sfx!==false;
/* ===== SONIDO 🆕 v1.2 — solo grabaciones ORIGINALES (nada sintetizado) =====
   · audio/vj/*.mp3  → sacadas del audio del vídeo del videojuego de Adrián Vega (grabación de pantalla, ref. 8557): menú, VENDE, pase, caja final, ¡has ganado!
   · audio/sfx/*.mp3 → del DVD interactivo original: sintonia (música del plató), oferta, abre_XX (revelación de cada premio), tecla (clic).
   Todo pasa por AUD: WebAudio, bucles sin cortes, y un registro de eventos (?rec) para poder montar el sonido de los vídeos. */
const AUD=(function(){ const C={}, V={}; let ID=0, MU=null, MUN=null, DK=0; const LOG=()=>window.__audlog; const now=()=>performance.timeOrigin+performance.now();
  const log=o=>{ const l=LOG(); if(l) l.push(Object.assign({t:now()/1000},o)); };
  async function buf(f){ if(C[f]) return C[f]; const a=ac(); C[f]=fetch(f).then(r=>r.arrayBuffer()).then(b=>new Promise((ok,ko)=>a.decodeAudioData(b,ok,ko))).catch(e=>{ log({e:'fail',f}); delete C[f]; return null; }); return C[f]; }
  function gset(v,to,ramp){ const a=ac(); if(!a||!v.g) return; const t=a.currentTime; try{ v.g.gain.cancelScheduledValues(t); v.g.gain.setValueAtTime(v.g.gain.value,t); v.g.gain.linearRampToValueAtTime(to,t+(ramp||0.01)); }catch(e){} v.vol=to; log({e:'gain',id:v.id,to,ramp:ramp||0.01}); }
  function play(f,o){ o=o||{}; const a=ac(); if(!a) return null; const v={id:++ID,f,vol:o.vol==null?0.9:o.vol,music:!!o.music,off:o.off||0,dur:o.dur||0,loop:!!o.loop}; V[v.id]=v;
    log({e:'start',id:v.id,f,vol:v.vol,off:v.off,dur:v.dur,loop:v.loop,music:v.music});
    if(!on()) return v;
    buf(f).then(b=>{ if(!b||v.parado) return; const s=a.createBufferSource(); s.buffer=b; s.loop=v.loop; const g=a.createGain(); g.gain.value=v.vol; s.connect(g).connect(a.destination); v.s=s; v.g=g; v.ini=a.currentTime;
      if(v.dur&&!v.loop) s.start(0,v.off,v.dur); else s.start(0,v.off); s.onended=()=>{ delete V[v.id]; if(o.fin) o.fin(); }; if(DK&&!v.music&&o.duck!==false) duck(1); });
    return v; }
  function stop(v,fade){ if(!v||v.parado) return; v.parado=true; log({e:'stop',id:v.id,fade:fade||0}); if(v.g&&v.s){ const a=ac(), t=a.currentTime; try{ v.g.gain.cancelScheduledValues(t); v.g.gain.setValueAtTime(v.g.gain.value,t); v.g.gain.linearRampToValueAtTime(0,t+(fade||0.02)); v.s.stop(t+(fade||0.02)+0.02); }catch(e){} } delete V[v.id]; }
  function duck(on_){ DK=on_?1:0; if(MU&&MU.g) gset(MU,on_?MU.base*0.18:MU.base,on_?0.25:0.6); }
  const vivos=()=>Object.values(V).filter(v=>!v.music&&!v.parado&&!v.corto);
  return { play, stop, buf, duck, get musica(){ return MUN; },
    sfx(f,vol,o){ o=Object.assign({vol},o||{}); const v=play(f,o); if(v&&!o.corto){ if(MU) duck(true); const d=o.dur||0; v.corto=!!o.corto; if(!o.noRestaura) buf(f).then(b=>{ if(!b) return; const len=(d||Math.max(0,b.duration-(o.off||0)))*1000; setTimeout(()=>{ if(!vivos().some(x=>x!==v)) duck(false); },len+300); }); } return v; },
    musica(n){ if(n===MUN) return; if(MU){ stop(MU,0.4); MU=null; } MUN=n||null; if(!n||!on()){ if(!on()) MUN=null; return; } if(window.musMenu) try{ musMenu(false); }catch(e){}
      const M={menu:['audio/vj/menu_loop.mp3',0.55],tablero:['audio/sfx/sintonia.mp3',0.2]}[n]; if(!M) return; MU=play(M[0],{vol:M[1],music:true,loop:true}); MU.base=M[1]; },
    todoOff(){ Object.values(V).forEach(v=>stop(v,0.1)); if(MU){ stop(MU,0.1); MU=null; } MUN=null; DK=0; } }; })();
const TECLA='audio/sfx/abre_00.mp3';
const SFX={ whoosh:()=>AUD.sfx('audio/vj/pase.mp3',0.7,{corto:true}), clic:()=>AUD.sfx(TECLA,0.35,{off:4.2,dur:0.35,corto:true,duck:false}) };
function musica(si){ AUD.musica(si?'menu':null); }
function perfiles(){ let L=LS('allatu_perfiles',null); if(!L||!L.length){ L=[nuevoP((opc().nombre1&&opc().nombre1!=='Jugador 1'?opc().nombre1:'IKER').toUpperCase())]; SV('allatu_perfiles',L); } return L; }
function nuevoP(n){ return {id:Date.now()+Math.floor(Math.random()*999),nombre:n,dinero:0,tokens:0,partidas:[],visto:false}; }
function actual(){ const L=perfiles(); const id=LS('allatu_perfil',L[0].id); return L.find(p=>p.id===id)||L[0]; }
function guardaP(p){ const L=perfiles(); const i=L.findIndex(x=>x.id===p.id); if(i>=0) L[i]=p; else L.push(p); SV('allatu_perfiles',L); }
function borraP(p){ let L=perfiles().filter(x=>x.id!==p.id); if(!L.length) L=[nuevoP('IKER')]; SV('allatu_perfiles',L); SV('allatu_perfil',L[0].id); }
const nivel=p=>1+Math.floor(Math.sqrt(p.partidas.length*2)+p.dinero/100000);
const au=new Audio();
function voz(id,carpeta,forzar){ return new Promise(r=>{ if(!(forzar||CFG().vozJesus)||opc().voz===false){ r(); return; } const fin=()=>{ E().habla(false); r(); }; au.onended=au.onerror=fin; au.src='audio/'+(carpeta||'x')+'/'+id+'.mp3'; E().habla(true); au.play().catch(fin); }); }
const callar=()=>{ au.pause(); E().habla(false); };
addEventListener('keydown',e=>{ const c=$('#vj'); if(!c) return; const k=e.key; if(!/^Arrow|^Enter$|^ $/.test(k)) return;
  const bs=[...c.querySelectorAll('button:not([disabled])')].filter(b=>b.offsetParent!==null); if(!bs.length) return;
  const md=c.querySelector('.vjmodal'); const pool=md?bs.filter(b=>md.contains(b)):bs;
  let f=document.activeElement; if(!pool.includes(f)){ ((md||c).querySelector('.vjdef')||pool[0]).focus({preventScroll:true}); e.preventDefault(); return; }
  if(k==='Enter'||k===' ') return; e.preventDefault(); const r=f.getBoundingClientRect(), cx=r.x+r.width/2, cy=r.y+r.height/2; let best=null,bd=1e9;
  for(const b of pool){ if(b===f) continue; const q=b.getBoundingClientRect(), x=q.x+q.width/2-cx, y=q.y+q.height/2-cy;
    const ok=k==='ArrowRight'?x>5:k==='ArrowLeft'?x<-5:k==='ArrowDown'?y>5:y<-5; if(!ok) continue; const d=(k==='ArrowRight'||k==='ArrowLeft')?Math.abs(x)+Math.abs(y)*2.5:Math.abs(y)+Math.abs(x)*2.5; if(d<bd){ bd=d; best=b; } }
  if(best){ best.focus({preventScroll:true}); SFX.clic(); } });
const MODOS=[
 {id:'clasico',n:'22 cajas',d:'Como en las capturas: de 0,10 € a 300.000 €, con COMBA, HULA-HOOP y DIÁBOLO',t:0,ic:'📦'},
 {id:'negra',n:'La caja negra',d:'Una caja esconde un importe secreto',t:3,ic:'⬛'},
 {id:'comunidad',n:'La comunidad de la suerte',d:'Al final, cambia tus cajas por adivinar una comunidad',t:5,ic:'🗺️'},
 {id:'c26',n:'Especial 26 cajas',d:'26 cajas y más rondas',t:8,ic:'🎁'},
 {id:'reloj',n:'Contrarreloj',d:'10 segundos para cada decisión',t:12,ic:'⏱️'},
 {id:'loco',n:'Banquero loco',d:'Ofertas imposibles de adivinar',t:16,ic:'🤪'},
 {id:'millon',n:'El millón',d:'La caja más alta tiene 1.000.000 €',t:20,ic:'💎'},
 {id:'todo',n:'Todo o nada',d:'Una sola oferta, al final',t:25,ic:'🎲'}];
const IZQ=[0.1,'COMBA',1,'HULA-HOOP',10,'DIÁBOLO',50,100,200,300,600], DER=[1000,2000,3000,6000,9000,12000,15000,30000,60000,120000,300000];
const CCAA=['Andalucía','Aragón','Asturias','Illes Balears','Canarias','Cantabria','Castilla-La Mancha','Castilla y León','Cataluña','Comunitat Valenciana','Extremadura','Galicia','La Rioja','Madrid','Murcia','Navarra','País Vasco','Ceuta','Melilla'];
function capa(cls){ let c=$('#vj'); if(c) c.remove(); c=el('div',cls||'',null,document.body); c.id='vj'; c.onclick=e=>e.stopPropagation(); return c; }
function fuera(){ callar(); const c=$('#vj'); if(c) c.remove(); }
function modal(html){ const o=$('#vj .vjmodal'); if(o) o.remove(); return el('div','vjmodal','<div class="in">'+html+'</div>',$('#vj')); }
function rayas(c){ const r=el('div','vjrayas','',c); for(let i=0;i<14;i++) el('i','',null,r); el('div','vjsuelo','',c); return r; }
function logo(c,peq){ return el('div','vjlogo'+(peq?' peq':''),'<span class="a">¡ALLÁ</span><span class="b">TÚ!</span>',c); }
const VJ={};
VJ.portada=()=>{ fuera(); E().camara&&E().camara('menu'); const c=capa('vjbg'); rayas(c); logo(c); el('div','vjsub2','EL VIDEOJUEGO',c);
  const j=el('button','vjazul vjdef vjgrande','JUGAR',c); j.onclick=e=>{ e.stopPropagation(); ac(); SFX.whoosh(); const p=actual(); p.visto?VJ.menu():VJ.tokens(); };
  const m=el('button','vjmenu','☰ Menú completo (como ¡Ahora Caigo!): DVD, multijugador, casting, making of…',c); m.onclick=e=>{ e.stopPropagation(); fuera(); AUD.todoOff(); MENU.ir('main'); };
  el('div','vjver','v1.2 PRUEBA · Ikeriano',c); setTimeout(()=>j.focus({preventScroll:true}),100);
  c.addEventListener('pointerdown',()=>{ ac(); if($('#vj.vjbg')&&AUD.musica!=='menu') musica(true); },{once:true}); if(AC&&AC.state==='running') musica(true); };

/* ARRANQUE 🆕 — como el vídeo «El arranque de ¡Allá tú! es lo más» de Adrián Vega: rayas + CARGANDO… → PULSA AQUÍ PARA COMENZAR →
   burbuja «SHOWTIME TV ESPAÑA · PRESENTA» → las rayas giran y se inclinan → una caja roja se abre con rayos y sale el logo 3D → menú con los maletines. */
let ARR=0;
VJ.titulo=async(op)=>{ op=op||{}; const g=++ARR; AUD.todoOff(); const vivo=()=>g===ARR&&$('#vj.arranque'); fuera(); E().camara&&E().camara('menu');
  const c=capa('vjbg arranque'); const r=rayas(c); r.classList.add('gira');
  const m=el('button','vjmenu','☰ Menú completo (como ¡Ahora Caigo!)',c); m.onclick=e=>{ e.stopPropagation(); ARR++; fuera(); AUD.todoOff(); MENU.ir('main'); };
  el('div','vjver','v1.2 PRUEBA · Ikeriano',c);
  const salta=()=>{ if(g!==ARR) return; ARR++; ac(); SFX.whoosh(); fin(); };
  const fin=()=>{ const p=actual(); if(!p.visto) VJ.tokens(); else VJ.menu(true); };
  // 1 · CARGANDO…
  const ld=el('div','vjcarga','<span>CARGANDO…</span><div class="bar"><i></i></div>',c);
  const pre=['audio/x/vj_tokens.mp3','img/jesus.jpg'].map(u=>fetch(u).catch(()=>0)); await Promise.race([Promise.all(pre),sleep(2500)]); await sleep(op.rapido?300:1800); if(!vivo()) return;
  ld.remove();
  // 2 · PULSA AQUÍ PARA COMENZAR (desbloquea el audio en móviles y teles)
  const pul=el('button','vjpulsa vjdef','PULSA AQUÍ PARA COMENZAR',c); setTimeout(()=>pul.focus({preventScroll:true}),50);
  await new Promise(res=>{ const go=e=>{ if(e){ e.stopPropagation(); } removeEventListener('keydown',kd,true); res(); }; const kd=e=>{ if(/Enter| |OK|Select/.test(e.key)||e.keyCode===13){ e.preventDefault(); go(); } };
    pul.onclick=go; c.addEventListener('pointerdown',ev=>{ if(ev.target===m) return; go(); },{once:true}); addEventListener('keydown',kd,true); if(op.auto) setTimeout(go,1200); });
  if(!vivo()) return; ac(); pul.remove(); musica(true);
  c.onclick=e=>{ e.stopPropagation(); if(c.classList.contains('fase3')) salta(); };
  addEventListener('keydown',function sk(e){ if(g!==ARR){ removeEventListener('keydown',sk,true); return; } if(/Enter| |Escape|Backspace/.test(e.key)&&c.classList.contains('fase3')){ e.preventDefault(); e.stopPropagation(); removeEventListener('keydown',sk,true); salta(); } },true);
  // 3 · SHOWTIME TV ESPAÑA PRESENTA
  setTimeout(()=>c.classList.add('fase3'),700);
  const st=el('div','vjshow','<div class="bola"><div class="aro"></div><b>SHOW</b><b class="t2">TIME</b><small>TV ESPAÑA</small></div><div class="pres">'+[...'PRESENTA'].map((l,i)=>`<i style="animation-delay:${0.55+i*0.07}s">${l}</i>`).join('')+'</div>',c);
  SFX.whoosh(); await sleep(2900); if(!vivo()) return;
  // 4 · las rayas giran / se inclinan, caja roja, rayos y logo
  st.classList.add('sale'); r.classList.add('vuelta'); SFX.whoosh(); await sleep(900); if(!vivo()) return; st.remove();
  const cj=el('div','vjcajaA','<div class="ray"></div><div class="cuerpo"><span class="tapa"></span></div>',c); await sleep(1000); if(!vivo()) return;
  cj.classList.add('abre'); AUD.sfx('audio/vj/pase.mp3',0.95,{corto:true}); const lg=logo(c); lg.classList.add('sale3d'); await sleep(2600); if(!vivo()) return;
  // 5 · el logo sube y entran los maletines
  cj.classList.add('fuera'); lg.classList.add('sube'); await sleep(800); if(!vivo()) return; ARR++; const p=actual(); if(!p.visto) VJ.tokens(); else VJ.menu(true); };
VJ.tokens=()=>{ const c=capa('vjbg'); rayas(c); el('div','vjtk',`<div class="pre">Os presentamos…</div><div class="big">¡LOS TOKENS!</div><div class="coin"><i class="tok xl"></i></div>
  <div class="eq"><b>1X</b> <i class="tok"></i> = <b>5.000 €</b></div><p>Acumula <b>TOKENS</b> y dinero ganando partidas: cada 5.000 € que te lleves es un token. Con ellos desbloquearás <b>7 modos</b> nuevos 🆕</p>`,c);
  const b=el('button','vjazul vjdef','EMPEZAR EL JUEGO',c); b.onclick=e=>{ e.stopPropagation(); SFX.whoosh(); const p=actual(); p.visto=true; guardaP(p); VJ.menu(true); }; setTimeout(()=>b.focus({preventScroll:true}),100); voz('vj_tokens','x',true); };
VJ.menu=(entra)=>{ const c=capa('vjbg'+(entra?' entra':'')); rayas(c); const p=actual(); logo(c,true); musica(true);
  const cont=el('div','vjcont','<span>0 €</span>',c); const tgt=p.dinero, t0=performance.now(); const sp=()=>{ const k=Math.min(1,(performance.now()-t0)/1400); cont.firstChild.textContent=fmtN(Math.round(tgt*(1-Math.pow(1-k,3)))); if(k<1&&cont.isConnected) requestAnimationFrame(sp); }; sp();
  const mal=el('div','vjmal','',c);
  const m1=el('button','vjmaletin','<span class="asa"></span><span class="cierre l"></span><span class="cierre r"></span><span class="ico">⚙&#xFE0E;</span><span class="lb">AJUSTES</span>',mal), m2=el('button','vjmaletin vjdef','<span class="asa"></span><span class="cierre l"></span><span class="cierre r"></span><span class="ico">€</span><span class="lb">EMPEZAR EL JUEGO</span>',mal);
  m1.onclick=e=>{ e.stopPropagation(); SFX.clic(); VJ.ajustes(); }; m2.onclick=e=>{ e.stopPropagation(); SFX.whoosh(); VJ.modos(); };
  const pl=el('button','vjplaca',`<b>${esc(p.nombre)}</b><small>GANADO: ${fmtN(p.dinero)}</small><span class="tk"><i class="tok"></i>${p.tokens}</span>`,c); pl.onclick=e=>{ e.stopPropagation(); VJ.perfil(); };
  const i=el('button','vji','i',c); i.onclick=e=>{ e.stopPropagation(); VJ.creditos(); };
  const mm=el('button','vjmenu','☰ Menú completo',c); mm.onclick=e=>{ e.stopPropagation(); fuera(); AUD.todoOff(); MENU.ir('main'); };
  setTimeout(()=>m2.focus({preventScroll:true}),100); };
VJ.creditos=()=>{ const m=modal(`<h3>¡ALLÁ TÚ! · EL VIDEOJUEGO</h3><p>Este videojuego es una adaptación no oficial del concurso televisivo <b>¡ALLÁ TÚ!</b> (Telecinco, Gestmusic; formato <i>Deal or No Deal</i> de Endemol).</p>
  <p>Hecho por <b>Ikeriano</b> con Grok Bot, inspirado en el videojuego de ¡Allá tú! que está preparando <b>Adrián Vega</b> (Showtime TV España). Código y gráficos propios.</p><p class="nt">Sonido: música y efectos grabados del videojuego de Adrián Vega (menú, VENDE, caja final, ¡has ganado!) y del DVD interactivo de ¡Allá tú! (sintonía, oferta, apertura de cajas, clic). Las voces son Piper es_ES.</p><p class="nt">Juego de fans, sin ánimo de lucro. Las marcas pertenecen a sus dueños.</p>`);
  const b=el('button','vjazul vjdef','VOLVER',m.firstChild); b.onclick=e=>{ e.stopPropagation(); m.remove(); }; b.focus({preventScroll:true}); };
VJ.ajustes=()=>{ const cf=CFG(); const m=modal('<h3>AJUSTES</h3>'); const w=m.firstChild;
  const fila=(t,k)=>{ const r=el('div','vjaj','<span>'+t+'</span>',w); const si=el('button','tbtn'+(cf[k]?' sel':''),'SÍ',r), no=el('button','tbtn'+(!cf[k]?' sel':''),'NO',r);
    const pon=v=>{ cf[k]=v; SV('allatu_vj_cfg',cf); si.classList.toggle('sel',v); no.classList.toggle('sel',!v); if(k==='sonido') musica(v); }; si.onclick=e=>{ e.stopPropagation(); pon(true); }; no.onclick=e=>{ e.stopPropagation(); pon(false); }; };
  fila('SONIDO','sonido'); fila('VOZ DE JESÚS 🆕','vozJesus');
  const b=el('button','vjrojo','BORRAR PERFIL',w); b.onclick=e=>{ e.stopPropagation(); VJ.borrar(); };
  const o=el('button','tbtn','⚙ Más opciones (rótulos, tienda, gráficos…)',w); o.onclick=e=>{ e.stopPropagation(); fuera(); AUD.todoOff(); MENU.ir('options'); };
  const x=el('button','vjazul vjdef','CERRAR',w); x.onclick=e=>{ e.stopPropagation(); m.remove(); }; x.focus({preventScroll:true}); };
VJ.borrar=()=>{ const p=actual(); const m=modal(`<h3>¿BORRAR EL PERFIL ${esc(p.nombre)}?</h3><p>Se borran sus partidas, su dinero y sus tokens de este móvil.</p>`); const r=el('div','row','',m.firstChild);
  const s=el('button','vjrojo','SÍ, BORRAR',r), n=el('button','vjazul vjdef','NO',r); s.onclick=e=>{ e.stopPropagation(); borraP(p); VJ.menu(); }; n.onclick=e=>{ e.stopPropagation(); m.remove(); }; n.focus({preventScroll:true}); };
const gE=x=>x.ganaE!=null?x.ganaE:eur(x.gana), eE=x=>x.enE!=null?x.enE:eur(x.en);
function stats(p){ const P=p.partidas, g=P.map(gE); return {n:P.length,total:p.dinero,max:g.length?Math.max(...g):0,min:g.length?Math.min(...g):0,oferta:Math.max(0,...P.filter(x=>x.vend).map(gE)),masQue:P.filter(x=>gE(x)>eE(x)).length}; }
VJ.perfil=()=>{ const p=actual(), s=stats(p); const m=modal(`<div class="vjnivel">NIVEL<b>${nivel(p)}</b></div><h3>${esc(p.nombre)}</h3><table class="vjst">
  <tr><td>PARTIDAS JUGADAS</td><td>${s.n}</td></tr><tr><td>DINERO TOTAL GANADO</td><td>${fmtN(s.total)}</td></tr><tr><td>PREMIO MÁS ALTO GANADO</td><td>${fmtN(s.max)}</td></tr>
  <tr><td>PREMIO MÁS BAJO GANADO</td><td>${fmtN(s.min)}</td></tr><tr><td>OFERTA MÁS ALTA ACEPTADA</td><td>${fmtN(s.oferta)}</td></tr><tr><td>VECES QUE HAS GANADO MÁS QUE TU CAJA</td><td>${s.masQue}</td></tr>
  <tr><td>TOKENS 🆕</td><td>${p.tokens} <i class="tok"></i></td></tr></table>`); const w=m.firstChild; const r=el('div','row','',w);
  const cn=el('button','vjazul','CAMBIAR NOMBRE',r), bp=el('button','vjrojo','BORRAR TU PERFIL',r);
  cn.onclick=e=>{ e.stopPropagation(); const n=(prompt('Nuevo nombre',p.nombre)||'').trim(); if(n){ p.nombre=n.toUpperCase().slice(0,14); guardaP(p); VJ.menu(); } }; bp.onclick=e=>{ e.stopPropagation(); VJ.borrar(); };
  const r2=el('div','row','',w); const ot=el('button','tbtn','👤 Cambiar de perfil / crear otro 🆕',r2); ot.onclick=e=>{ e.stopPropagation(); VJ.perfiles(); };
  const h=el('button','tbtn','📜 Partidas guardadas',r2); h.onclick=e=>{ e.stopPropagation(); VJ.historial(p); };
  const x=el('button','vjazul vjdef','CERRAR',w); x.onclick=e=>{ e.stopPropagation(); m.remove(); }; x.focus({preventScroll:true}); };
VJ.perfiles=()=>{ const L=perfiles(), cur=actual(); const m=modal('<h3>PERFILES</h3><p class="nt">Se guardan en este móvil o tele entre partidas.</p>'); const w=m.firstChild;
  L.forEach(p=>{ const r=el('div','vjaj','<span>'+esc(p.nombre)+'<small> · '+p.partidas.length+' partidas · '+fmtN(p.dinero)+'</small></span>',w); const u=el('button','tbtn'+(p.id===cur.id?' sel':''),p.id===cur.id?'EN USO':'USAR',r); u.onclick=e=>{ e.stopPropagation(); SV('allatu_perfil',p.id); VJ.menu(); }; });
  if(L.length<6){ const r=el('div','vjaj','',w); const i=el('input','','',r); i.placeholder='Nombre nuevo'; i.maxLength=14; i.onclick=e=>e.stopPropagation(); const a=el('button','tbtn','＋ CREAR',r);
    a.onclick=e=>{ e.stopPropagation(); const n=i.value.trim(); if(!n) return; const p=nuevoP(n.toUpperCase()); p.visto=true; guardaP(p); SV('allatu_perfil',p.id); VJ.menu(); }; }
  const x=el('button','vjazul vjdef','CERRAR',w); x.onclick=e=>{ e.stopPropagation(); m.remove(); }; x.focus({preventScroll:true}); };
VJ.historial=p=>{ const m=modal(`<h3>PARTIDAS DE ${esc(p.nombre)}</h3>`); const w=m.firstChild;
  if(!p.partidas.length) el('p','nt','Todavía no hay partidas guardadas.',w); else { const t=el('table','vjst','<tr><td>Fecha</td><td>Modo</td><td>Caja</td><td>Había</td><td>Te llevas</td><td>Tokens</td></tr>',w);
    p.partidas.slice(-12).reverse().forEach(x=>el('tr','',`<td>${esc(x.f)}</td><td>${esc(x.modo)}</td><td>${x.caja}</td><td>${fmt(x.en)}</td><td><b>${fmt(x.gana)}</b>${x.vend?' (vendida)':''}</td><td>+${x.tk}</td>`,t)); }
  const x=el('button','vjazul vjdef','CERRAR',w); x.onclick=e=>{ e.stopPropagation(); m.remove(); }; x.focus({preventScroll:true}); };
VJ.modos=()=>{ const p=actual(); const m=modal('<h3>EMPEZAR EL JUEGO</h3><p class="nt">Tienes <b>'+p.tokens+'</b> <i class="tok"></i> · 1 token = 5.000 € ganados</p>'); const w=m.firstChild; w.classList.add('modos');
  MODOS.forEach((md,k)=>{ const ok=p.tokens>=md.t; const b=el('button','vjmodo'+(ok?'':' lock')+(k?'':' vjdef'),`<span class="ic">${ok?md.ic:'🔒'}</span><span class="tx">${md.n}${k?' <span class="xnew">🆕 INVENTADO</span>':''}<small>${md.d}</small></span><span class="req">${md.t?'<i class="tok"></i>'+md.t:'LIBRE'}</span>`,w);
    b.onclick=e=>{ e.stopPropagation(); if(!ok){ b.classList.add('shake'); setTimeout(()=>b.classList.remove('shake'),500); voz('vj_bloq'); return; } VJ.partida(md.id); }; });
  const x=el('button','vjazul','VOLVER',w); x.onclick=e=>{ e.stopPropagation(); m.remove(); }; setTimeout(()=>(w.querySelector('.vjdef')||x).focus({preventScroll:true}),50); };
let G=null, ABORT=0; const chk=g=>{ if(g!==ABORT) throw 'abort'; };
const RONDAS={22:[5,3,3,3,3,2,1],26:[6,5,4,3,2,2,1,1]};
const valor=i=>G.am[i]==='NEGRA'?G.negra:G.am[i];
const quedan=()=>G.am.map((v,i)=>i).filter(i=>!G.ab.includes(i)).map(valor);
function ofertaV(){ const q=quedan().map(eur), m=q.reduce((a,b)=>a+b,0)/q.length; let f=[0.14,0.22,0.32,0.45,0.58,0.72,0.85,0.92][G.r]||0.92; if(G.modo==='loco') f=0.05+Math.random()*1.25;
  const v=m*f*(0.92+Math.random()*0.16); return v<100?Math.max(1,Math.round(v)):v<10000?Math.round(v/100)*100:Math.round(v/1000)*1000; }
function lista(){ const fuera=G.ab.map(i=>G.am[i]); const it=(v,c)=>`<div class="pz ${c}${fuera.includes(v)?' off':''}"><span>${v==='NEGRA'?'CAJA NEGRA':fmt(v)}</span></div>`;
  $('#vjL').innerHTML=G.izq.map(v=>it(v,'lo')).join(''); $('#vjR').innerHTML=G.der.map(v=>it(v,'hi')).join(''); }
function grid(){ const g=$('#vjgrid'); g.innerHTML=''; g.style.gridTemplateColumns='repeat('+(G.N>22?7:6)+',1fr)';
  for(let i=0;i<G.N;i++){ const ab=G.ab.includes(i), mia=i===G.mia; const b=el('button','vjcaja'+(ab?' ab':'')+(mia?' fuera':''),`<span class="tapa"></span><span class="n">${i+1}</span>`,g); b.disabled=ab||mia;
    b.onclick=e=>{ e.stopPropagation(); if(G.esperando) G.esperando(i); }; }
  const pod=$('#vjpod'); pod.innerHTML=(G.mia>=0?`<div class="vjcaja mia"><span class="tapa"></span><span class="n">${G.mia+1}</span></div>`:'<div class="vjcaja vacia"></div>')+'<div class="lbl">TU CAJA</div>'; }
function arriba(t){ const b=$('#vjban'); if(b){ b.innerHTML=t; b.style.display=t?'block':'none'; } }
function timer(s){ const t=$('#vjtimer'); if(!t) return; clearInterval(G.ti); if(!s){ t.style.display='none'; return; } let k=s; t.style.display='block'; t.textContent=k; G.ti=setInterval(()=>{ k--; t.textContent=Math.max(0,k); if(k<=0) clearInterval(G.ti); },1000); }
function elegir(){ return new Promise(r=>{ G.esperando=i=>{ G.esperando=null; clearTimeout(G.tm); timer(0); SFX.clic(); r(i); }; setTimeout(()=>{ const b=$('#vjgrid button:not([disabled])'); b&&b.focus({preventScroll:true}); },50);
  if(G.modo==='reloj'){ timer(10); G.tm=setTimeout(()=>{ const l=[...Array(G.N).keys()].filter(i=>!G.ab.includes(i)&&i!==G.mia); G.esperando&&G.esperando(pick(l)); },10000); } }); }
async function vuela(desde,hacia,ms,mudo){ const a=desde.getBoundingClientRect(), b=hacia.getBoundingClientRect(); const f=desde.cloneNode(true); f.classList.add('vuela'); f.style.cssText=`left:${a.left}px;top:${a.top}px;width:${a.width}px;height:${a.height}px`; $('#vj').appendChild(f);
  if(!mudo) SFX.whoosh(); await sleep(30); f.style.transform=`translate(${b.left+b.width/2-a.left-a.width/2}px,${b.top+b.height/2-a.top-a.height/2}px) scale(${Math.min(3,b.height/a.height)})`; await sleep(ms||600); f.remove(); }
const AMS_DVD=[0.1,0.5,1,5,30,50,100,300,600,900,1500,3000,6000,12000,24000,30000,60000,120000,240000,600000];
function idxDVD(v){ const x=eur(v); if(v==='NEGRA') return 10; let b=0,bd=1e9; AMS_DVD.forEach((a,i)=>{ const d=Math.abs(Math.log((a+0.01)/(x+0.01))); if(d<bd){ bd=d; b=i; } }); return b; }
/* Abrir caja: las normales suenan con la revelación original del DVD (abre_XX, un clip por premio); TU CAJA con la grabación larga original del videojuego de Adrián (whoosh · campanas · cuerdas · revelación) */
async function abre(i,g,esMia){ const src=esMia?$('#vjpod .vjcaja'):$('#vjgrid').children[i]; const big=$('#vjbig'); big.innerHTML=`<div class="vjcaja grande"><span class="tapa"></span><span class="n">${i+1}</span><div class="carta"><div class="f">?</div><div class="b"></div></div></div>`;
  if(G.vv){ AUD.stop(G.vv,0.35); G.vv=null; } const v=valor(i);
  const clip=esMia?{f:'audio/vj/caja_final.mp3',lid:4800,flip:7250,fin:8300}:{f:'audio/sfx/abre_'+String(idxDVD(v)).padStart(2,'0')+'.mp3',lid:1800,flip:2400,fin:4300};
  const snd=AUD.sfx(clip.f,0.9,{}); const t0=performance.now(); setTimeout(()=>AUD.stop(snd,0.45),clip.fin-450);
  big.style.display='flex'; big.style.visibility='hidden'; await vuela(src,big.firstChild,650,true); chk(g); big.style.visibility='visible'; const cj=big.firstChild; $('.carta .b',cj).textContent=fmt(v); if(G.am[i]==='NEGRA') cj.classList.add('negra'); if(eur(v)>=15000) cj.classList.add('alto');
  await sleep(Math.max(0,clip.lid-(performance.now()-t0))); chk(g); cj.classList.add('abierta'); await sleep(650); cj.classList.add('girada'); await sleep(Math.max(0,clip.fin-(performance.now()-t0))); chk(g); big.style.display='none'; big.innerHTML=''; }
VJ.partida=async modo=>{ const g=++ABORT; fuera(); $('#menu').classList.add('hide'); E().fiesta(false); E().camara('general');
  let izq=IZQ.slice(), der=DER.slice(); if(modo==='c26'){ izq=[0.01].concat(izq.slice(0,6),[25],izq.slice(6)); der=[500].concat(der.slice(0,9),[90000],der.slice(9)).concat([200000]).sort((a,b)=>a-b); izq=izq.slice(0,13); der=der.slice(0,13); }
  if(modo==='millon') der[der.length-1]=1000000; const N=izq.length+der.length; let am=izq.concat(der); if(modo==='negra'){ const k=Math.floor(Math.random()*N); const quita=am[k]; am[k]='NEGRA'; izq=izq.filter(v=>v!==quita); der=der.filter(v=>v!==quita); der.push('NEGRA'); }
  am.sort(()=>Math.random()-.5);
  G={modo,N,izq,der,am,negra:pick([0.01,3,500,20000,150000]),ab:[],mia:-1,r:0,ofs:[],vend:null,com:null};
  const c=capa('vjbg juego entra3d'); SFX.whoosh(); AUD.musica('tablero'); c.innerHTML=`<div class="vjoscuro"></div><div id="vjban"></div><div id="vjtimer"></div><div id="vjhist"></div>
   <div class="vjmesa"><div id="vjL" class="vjcol"></div><div class="vjc"><div id="vjgrid"></div><div id="vjpod" class="vjpod"></div></div><div id="vjR" class="vjcol"></div></div>
   <div id="vjvend"></div><div id="vjbig"></div><div id="vjdec"></div><div id="vjsello"></div>`;
  const x=el('button','xexit','✕',c); x.onclick=e=>{ e.stopPropagation(); ABORT++; clearTimeout(G.tm); clearInterval(G.ti); fuera(); VJ.menu(); };
  try{ lista(); grid(); arriba('ESCOGE LA CAJA QUE QUIERAS MANTENER'); voz('vj_elige');
    const i0=await elegir(); chk(g); await vuela($('#vjgrid').children[i0],$('#vjpod .vjcaja'),700); chk(g); G.mia=i0; grid();
    const R=RONDAS[N]||RONDAS[22];
    for(G.r=0;G.r<R.length;G.r++){ let k=R[G.r];
      while(k>0){ arriba(`<b>${k}</b> ${k==1?'CAJA':'CAJAS'} POR ABRIR PARA LA PRÓXIMA OFERTA`); const i=await elegir(); chk(g); $('#vjgrid').children[i].style.visibility='hidden'; await abre(i,g); G.ab.push(i); lista(); grid(); k--;
        if(window.TiendaMonedas&&eur(valor(i))<1000) try{ TiendaMonedas.evento('acierto'); }catch(e){} }
      if(quedan().length<=2) break; if(modo==='todo'&&G.r<R.length-2) continue;
      arriba('☎ LLAMA EL BANQUERO'); G.ov=AUD.sfx('audio/sfx/oferta.mp3',0.8,{}); await sleep(1500); chk(g); const of=ofertaV(); G.ofs.push(of);
      $('#vjhist').innerHTML='<b>HISTORIAL DE OFERTAS</b>'+G.ofs.map((o,n)=>`<span>Nº ${n+1}: ${fmtN(o)}</span>`).join('');
      if((window.OFERTAS||[]).includes(of)) voz('of_'+of,'voz');
      const sig=R[G.r+1]||1; const bots=[['ACEPTAR OFERTA',1,'vjazul'],['RECHAZAR OFERTA',0,'vjrojo']]; if(modo==='comunidad'&&quedan().length<=7) bots.splice(1,0,['🗺️ COMUNIDAD DE LA SUERTE',2,'vjoro']);
      arriba(''); const d=await decide(`<div class="t">SI RECHAZAS LA OFERTA DEBERÁS ABRIR ${sig} ${sig==1?'CAJA':'CAJAS'}</div><div class="of">${fmtN(of)}</div>`,bots); chk(g);
      if(d===1){ G.vend=of; await sello(); $('#vjvend').innerHTML='HAS VENDIDO POR <b>'+fmtN(of)+'</b>'; break; } if(d===2){ G.com=await comunidad(g); break; } }
    if(G.vend==null&&G.com==null){ const otra=[...Array(N).keys()].find(i=>!G.ab.includes(i)&&i!==G.mia); arriba('¿TE QUEDAS TU CAJA O LA CAMBIAS?'); voz('dos','voz');
      const cb=await decide(`<div class="t">QUEDAN DOS CAJAS: LA TUYA (${G.mia+1}) Y LA ${otra+1}</div>`,[[`ME QUEDO LA ${G.mia+1}`,0,'vjazul'],[`CAMBIO POR LA ${otra+1}`,1,'vjrojo']]); chk(g);
      if(cb){ await vuela($('#vjgrid').children[otra],$('#vjpod .vjcaja'),600); G.mia=otra; grid(); } }
    arriba(''); await decide('',[['ABRIR TU CAJA',1,'vjazul']],'abajo'); chk(g); await abre(G.mia,g,true); chk(g); G.ab.push(G.mia); lista();
    const en=valor(G.mia), gana=G.com!=null?G.com:G.vend!=null?G.vend:en, ganaE=eur(gana), enE=eur(en);
    const tk=Math.floor(ganaE/TOKEN); const p=actual(); p.dinero+=ganaE; p.tokens+=tk; const dt=new Date();
    p.partidas.push({f:dt.toLocaleDateString('es-ES')+' '+dt.toLocaleTimeString('es-ES',{hour:'2-digit',minute:'2-digit'}),modo:(MODOS.find(m=>m.id===modo)||{}).n||modo,caja:G.mia+1,en,enE,gana,ganaE,vend:G.vend!=null,tk}); guardaP(p);
    try{ if(window.TiendaMonedas){ TiendaMonedas.evento('programa'); if(ganaE>=30000) TiendaMonedas.evento('victoria'); } }catch(e){}
    const o=$('#vjdec'); o.className='final'; o.style.display='flex'; o.innerHTML=`<div class="gan">¡HAS GANADO...!</div><div class="of">${typeof gana==='string'?'¡'+gana+'!':fmtN(gana)}</div>
      <div class="t2">${G.vend!=null?'Vendiste tu caja. ':''}En tu caja (${G.mia+1}) había ${fmt(en)}</div><div class="eq">+${tk} <i class="tok"></i> tokens · tienes ${p.tokens} <i class="tok"></i></div>`;
    fuegos(); AUD.sfx('audio/vj/gana.mp3',0.9,{}); if(tk>0) voz('vj_tokens_g');
    const v=el('button','vjazul vjdef','VOLVER AL MENÚ',o); v.onclick=e=>{ e.stopPropagation(); fuera(); VJ.menu(); }; v.focus({preventScroll:true});
  }catch(e){ if(e!=='abort') console.error(e); } };
function decide(html,bots,pos){ return new Promise(r=>{ const o=$('#vjdec'); o.className=pos||''; o.innerHTML=html; o.style.display='flex'; const row=el('div','row','',o);
  bots.forEach(([t,v,cls],k)=>{ const b=el('button',cls+(k===0?' vjdef':''),t,row); b.onclick=e=>{ e.stopPropagation(); fin(v); }; }); setTimeout(()=>row.firstChild.focus({preventScroll:true}),50);
  const fin=v=>{ if(G.ov){ AUD.stop(G.ov,0.3); G.ov=null; } clearTimeout(G.tm); timer(0); o.style.display='none'; o.innerHTML=''; r(v); }; if(G.modo==='reloj'){ timer(10); G.tm=setTimeout(()=>fin(bots[bots.length-1][1]),10000); } }); }
async function sello(){ const s=$('#vjsello'); s.textContent='VENDE'; s.className='on'; G.vv=AUD.sfx('audio/vj/vende.mp3',0.9,{}); await sleep(1500); s.className=''; s.textContent=''; }
function fuegos(){ const c=$('#vj'); for(let k=0;k<7;k++){ const f=el('div','vjfw','',c); f.style.left=(10+Math.random()*80)+'%'; f.style.top=(8+Math.random()*40)+'%'; f.style.animationDelay=(k*0.35)+'s'; f.style.setProperty('--c',pick(['#ffd23a','#ff2f8a','#3af0ff','#7aff6a','#fff']));
  for(let i=0;i<14;i++){ const p=el('i','',null,f); p.style.setProperty('--a',(i/14*360)+'deg'); } setTimeout(()=>f.remove(),4500); } }
async function comunidad(g){ const ok=pick(CCAA); voz('vj_comunidad');
  const pide=(t,L)=>new Promise(r=>{ const o=$('#vjdec'); o.className=''; o.style.display='flex'; o.innerHTML='<div class="t">🗺️ LA COMUNIDAD DE LA SUERTE 🆕 INVENTADO</div><div class="t2">'+t+'</div>'; const gr=el('div','vjccaa','',o);
    L.forEach(n=>{ const b=el('button','tbtn',n,gr); b.onclick=e=>{ e.stopPropagation(); o.style.display='none'; r(n); }; }); setTimeout(()=>gr.firstChild.focus({preventScroll:true}),50); });
  let n=await pide('¿Qué comunidad esconde la caja? Primer intento: 10.000 €',CCAA); chk(g); if(n===ok){ voz('vj_com_ok'); return 10000; }
  voz('vj_com_ko'); const cuatro=[ok].concat(CCAA.filter(x=>x!==ok&&x!==n).sort(()=>Math.random()-.5).slice(0,3)).sort(()=>Math.random()-.5);
  n=await pide('¡No era '+n+'! Segundo intento, entre cuatro: 3.000 €',cuatro); chk(g); if(n===ok){ voz('vj_com_ok'); return 3000; } voz('vj_com_fin'); return 0; }
window.VJ=VJ;
})();
