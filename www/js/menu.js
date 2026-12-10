'use strict';
// Menú de ¡Allá tú! (misma estructura y estilo que el de Ahora Caigo y Agárrate al sillón)
(function(){
const M=$('#mscr'), QS2=new URLSearchParams(location.search);
const guarda=()=>localStorage.setItem('allatu_opc',JSON.stringify(OPC));
const CAJAS='<span class="cajas">'+[7,15,20].map(n=>`<span class="lcj">${n}</span>`).join('')+'</span>';
const LOGO=()=>`<div class="slogo"><span class="l1"><span class="ex">¡</span>ALLÁ TÚ<span class="ex">!</span></span>${CAJAS}</div>`;
const tecla=new Audio('audio/sfx/abre_00.mp3'); const click=()=>{ if(!OPC.sfx) return; tecla.volume=OPC.sfxVol*0.2; tecla.currentTime=4.2; tecla.play().catch(()=>{}); setTimeout(()=>tecla.pause(),350); };
const menuM=new Audio('audio/sfx/sintonia.mp3'); menuM.loop=true;
let musURL=null, musNom=localStorage.getItem('allatu_musnom')||'';
function idb(){ return new Promise((res,rej)=>{ const r=indexedDB.open('allatu',1); r.onupgradeneeded=()=>r.result.createObjectStore('f'); r.onsuccess=()=>res(r.result); r.onerror=rej; }); }
async function idbGet(k){ try{ const db=await idb(); return await new Promise(r=>{ const q=db.transaction('f').objectStore('f').get(k); q.onsuccess=()=>r(q.result); q.onerror=()=>r(null); }); }catch(e){ return null; } }
async function idbPut(k,v){ const db=await idb(); return new Promise(r=>{ const t=db.transaction('f','readwrite'); v==null?t.objectStore('f').delete(k):t.objectStore('f').put(v,k); t.oncomplete=r; t.onerror=r; }); }
function aplicaMus(){ const s=musURL||'audio/sfx/sintonia.mp3'; if(menuM.src.indexOf(s)<0&&menuM.src!==s){ const on=!menuM.paused; menuM.src=s; if(on) musMenu(true); } menuM.volume=OPC.musVol; }
idbGet('musica').then(b=>{ if(b){ musURL=URL.createObjectURL(b); aplicaMus(); } });
window.musMenu=function(on){ menuM.volume=OPC.musVol; if(on&&OPC.musica&&!$('#menu').classList.contains('hide')) menuM.play().catch(()=>{}); else menuM.pause(); };
const vzm=new Audio();
function hablaM(id){ return new Promise(r=>{ if(!OPC.voz){ setTimeout(r,3000); return; } vzm.onended=vzm.onerror=()=>r(); vzm.src='audio/voz/'+id+'.mp3'; vzm.playbackRate=OPC.vozVel=='rapida'?1.2:1; vzm.play().catch(()=>r()); }); }
const el=(t,c,h)=>{ const e=document.createElement(t); if(c) e.className=c; if(h!=null) e.innerHTML=h; return e; };
function Bt(t,sub,cls,ico,fn){ const b=el('button','mbtn '+(cls||''),`<span class="fp">${ico||'€'}</span><span>${t}${sub?`<small>${sub}</small>`:''}</span>`); b.onclick=e=>{ e.stopPropagation(); click(); fn(); }; return b; }
function atras(t){ const b=el('button','tbtn back','⟵ Volver'); b.onclick=e=>{ e.stopPropagation(); click(); vzm.pause(); ir(t); }; return b; }
function sw(lbl,k,sub,on){ const r=el('div','orow'); const l=el('label','',lbl+(sub?`<small>${sub}</small>`:'')); const b=el('button'); const u=()=>{ b.className='tbtn'+(OPC[k]?' sel':''); b.textContent=OPC[k]?'Sí':'No'; };
  b.onclick=e=>{ e.stopPropagation(); OPC[k]=!OPC[k]; u(); guarda(); click(); on&&on(OPC[k]); }; u(); r.append(l,b); return r; }
function swVol(lbl,k,kv,on,prueba){ const r=sw(lbl,k,'',on); const s=el('input'); s.type='range'; s.min=0; s.max=100; s.value=Math.round(OPC[kv]*100); s.oninput=()=>{ OPC[kv]=+s.value/100; guarda(); on&&on(); }; s.onchange=()=>prueba&&prueba(); r.appendChild(s); return r; }
function sel(lbl,vals,get,set){ const r=el('div','orow'); r.appendChild(el('label','',lbl)); for(const [v,n] of vals){ const b=el('button','tbtn'+(get()===v?' sel':''),n); b.onclick=e=>{ e.stopPropagation(); click(); set(v); r.querySelectorAll('.tbtn').forEach(x=>x.classList.toggle('sel',x===b)); }; r.appendChild(b); } return r; }
function caja(){ M.innerHTML=''; const box=el('div','mbox'); const lg=el('div','logo',LOGO()); lg.appendChild(el('div','mtag','EL JUEGO · 3D')); const c=el('div','col'); box.append(lg,c); M.appendChild(box); return c; }
function camMenu(){ const e=window.ESC; if(e){ e.camara('menu'); e.fiesta(true); } }
let pant='title';
function ir(p){ pant=p; camMenu(); vzm.pause(); { const v=document.getElementById('vj'); if(v&&p!=='title') v.remove(); const x=document.getElementById('xcapa'); if(x) x.remove(); }
  if(p=='title'&&window.VJ&&!QS2.get('dvd')){ M.innerHTML=''; VJ.titulo(); return; } if(p=='dvd') p='title';
  const c=p=='title'?null:caja(); const NEW=' <span class="xnew">🆕 INVENTADO</span>'; const U={Bt,atras,el,sw,sel,ir};
  if(c&&p!=='title'){ const bot=el('div','xbot'); const ch=el('button','xpill','💬 Chat · Foto / vídeo'); ch.onclick=e=>{ e.stopPropagation(); click(); window.EXTRAS&&EXTRAS.chat(); };
    const an=el('button','xpill','📺 AntenaPlayStation <span class="xnew">🆕 INVENTADO</span>'); an.onclick=e=>{ e.stopPropagation(); click(); window.EXTRAS&&EXTRAS.escena('antena'); };
    const vj=el('button','xpill gold','🕹️ El videojuego'); vj.onclick=e=>{ e.stopPropagation(); click(); window.VJ&&VJ.titulo(); }; bot.append(ch,an,vj); M.appendChild(bot); }
  if(window.EXTRAS&&EXTRAS.pant[p]) return EXTRAS.pant[p](c,U);
  const esc_=k=>()=>window.EXTRAS&&EXTRAS.escena(k);
  if(p=='title'){ M.innerHTML=''; const t=el('div','title',`<div class="wrapf">${LOGO()}</div><div class="tsub">El juego</div><div class="ttap">Toca para empezar</div>`);
    for(const [x,y,d,ch] of [[8,14,0,'💶'],[86,18,.4,'🎁'],[12,72,.8,'📞'],[88,70,1.2,'💶'],[50,6,.6,'⭐']]){ const h=el('div','corazon',ch); h.style.left=x+'%'; h.style.top=y+'%'; h.style.animationDelay=d+'s'; t.appendChild(h); }
    M.appendChild(t); const go=e=>{ e&&e.stopPropagation&&e.stopPropagation(); removeEventListener('keydown',go); musMenu(true); ir('main'); }; t.addEventListener('pointerup',go); addEventListener('keydown',go); musMenu(true); return; }
  if(p=='main'){ c.id='mcol'; c.append(Bt('Jugar','1 o 2 jugadores como en el DVD, entrenamiento, partida rápida…','red','▶',()=>ir('play')),
      Bt('🕹️ ¡Allá tú! El videojuego'+NEW,'22 cajas, tokens, perfiles y 7 modos para desbloquear','gold','€',()=>VJ.titulo()),
      Bt('👥 Multijugador'+NEW,'Tú eliges quién juega: personajes del juego y de 1 a 4 personas en este móvil, por turnos','','👥',()=>ir('multi')),
      Bt('⭐ Lo mejor de ¡Allá tú!'+NEW,'Recreaciones en el plató: los 600.000 €, la mejor venta, el mejor cambio','','⭐',()=>ir('lomejor')),
      Bt('📣 Promos'+NEW,'Promos en el plató con Jesús','','📣',esc_('promos')),
      Bt('Publicidad'+NEW,'Pausa con anuncios inventados','','📺',esc_('publi')),
      Bt('Cámara oculta'+NEW,'El banquero le gasta una broma a Jesús… ¡Inocente!','','🙈',esc_('oculta')),
      Bt('Tomas falsas'+NEW,'Lapsus, tapas atascadas y la pizzería','','😂',esc_('tomas')),
      Bt('Fuera de cámaras'+NEW,'Maquillaje, la pausa y el regidor','','🎥',esc_('fuera')),
      Bt('Paseo por el plató'+NEW,'Pasea por el plató a pie','','🚶',()=>ir('paseo')),
      Bt('Casting'+NEW,'Apúntate y sal como concursante al lado de Jesús','','🎙️',()=>ir('casting')),
      Bt('Cámara libre'+NEW,'Vuela por el plató, haz fotos y graba tus tomas','','🎥',()=>ir('camlibre')),
      Bt('Opciones','Sonido, voz de Jesús, gráficos, pantalla completa, rótulos, tienda','','⚙',()=>ir('options')),
      Bt('La historia de Allá tú','Jesús te cuenta la historia del programa','gold','📺',()=>ir('hist')),
      Bt('🎬 Making of'+NEW,'Cómo se hace el programa','','🎬',esc_('making')),
      Bt('🔍 Entresijos'+NEW,'Cajas, panel, teléfono y la oferta del banquero','','🔍',esc_('entresijos')),
      Bt('🏋️ Entrenamientos en el plató'+NEW,'El equipo ensaya antes de grabar','','🏋️',esc_('entren')),
      Bt('Cómo se juega','Jesús te explica las reglas del DVD','','?',()=>ir('help')),
      Bt('Créditos','','','★',()=>ir('credits')),
      Bt('📀 Portada del DVD','La portada de la versión 1.0','','📀',()=>ir('dvd'))); return; }
  if(p=='play'){ c.append(el('h2','','Jugar'),
      Bt('1 jugador','Eliges tu caja entre 20, abres cajas y negocias con el banquero','gold','€',()=>JUEGO.partida(false)),
      Bt('2 jugadores','Cada uno juega su propia partida por turnos. Gana quien se lleve más','red','👥',()=>JUEGO.partida(true)),
      Bt('🏋️ Entrenamiento'+NEW,'Jesús te enseña la media de lo que queda en cada oferta. No cuenta para nada','','🏋️',()=>{ JUEGO.partida(false,{modo:'entreno'}); setTimeout(()=>JUEGO.habla('x_entreno'),50); }),
      Bt('⚡ Partida rápida'+NEW,'Las cajas se abren sin animación','','⚡',()=>JUEGO.partida(false,{modo:'rapida'})),
      Bt('👥 Multijugador'+NEW,'De 1 a 4 personas o personajes, por turnos','','👥',()=>ir('multi')),
      Bt('🕹️ El videojuego · 22 cajas'+NEW,'Tokens, perfiles y 7 modos para desbloquear','gold','€',()=>VJ.titulo()),
      atras('main')); return; }
  if(p=='options') return opciones(c);
  if(p=='hist') return historia(c);
  if(p=='help') return como(c);
  if(p=='credits'){ c.className='col text'; c.append(el('h2','','Créditos'), el('div','mtext',`
<p><b>¡Allá tú! · El juego</b> v1.1 PRUEBA — juego de fans hecho por <b>Ikeriano</b>.</p>
<p>Copia de la <b>edición en DVD interactivo de ¡Allá tú!</b>, presentada por <b>Jesús Vázquez</b>: 20 cajas, sus frases, las animaciones de apertura de las cajas, la sintonía y los efectos.</p>
<p>Basado en el concurso <b>¡Allá tú!</b> de <b>Telecinco</b> (Gestmusic), versión española de <i>Deal or No Deal</i> (Endemol).</p>
<p><b>v1.1 PRUEBA</b> 🆕: menú y extras como en ¡Ahora Caigo! (multijugador, casting, cámara libre, escenas, chat, tienda de monedas) y «El videojuego» con tokens y perfiles, inspirado en lo que Iker vio de @adrianvegatv. Todo lo nuevo va marcado 🆕 INVENTADO.</p>
<p>Voz nueva en castellano de España con Piper (es_ES davefx), con las frases reales de Jesús en el DVD. No se ha clonado la voz de nadie.</p>
<p>Plató 3D con Three.js (MIT). Cuerpo del presentador: Microsoft Rocketbox (MIT); cara de Jesús sacada de los fotogramas del DVD.</p>
<p class="small">Juego no oficial, sin ánimo de lucro. Todas las marcas pertenecen a sus dueños.</p>`), atras('main')); return; }
}
function opciones(c){ c.appendChild(el('h2','','Opciones'));
  c.appendChild(swVol('🎵 Música','musica','musVol',()=>{ aplicaMus(); musMenu(OPC.musica); }));
  const oc=el('div','ocustom'); oc.appendChild(el('div','olabel','🎬 Música del menú'));
  const on=el('div','oname'); const pn=()=>on.innerHTML=musNom?`Ahora suena: <b>${musNom}</b>`:'Ahora suena: <b>la sintonía del DVD</b>'; pn(); oc.appendChild(on);
  const ob=el('div','obtns'); const b1=el('button','tbtn','📂 Elegir audio del dispositivo'), b2=el('button','tbtn','▶ Probar'), b3=el('button','tbtn','✕ Quitar');
  b1.onclick=e=>{ e.stopPropagation(); $('#fMus').click(); };
  $('#fMus').onchange=async()=>{ const f=$('#fMus').files[0]; if(!f) return; await idbPut('musica',f); musNom=f.name; localStorage.setItem('allatu_musnom',musNom); if(musURL) URL.revokeObjectURL(musURL); musURL=URL.createObjectURL(f); aplicaMus(); menuM.currentTime=0; musMenu(true); pn(); $('#fMus').value=''; };
  b2.onclick=e=>{ e.stopPropagation(); menuM.currentTime=0; menuM.play().catch(()=>{}); };
  b3.onclick=async e=>{ e.stopPropagation(); await idbPut('musica',null); musNom=''; localStorage.removeItem('allatu_musnom'); if(musURL) URL.revokeObjectURL(musURL); musURL=null; aplicaMus(); musMenu(true); pn(); };
  ob.append(b1,b2,b3); oc.append(ob, el('p','onote','Se usa en el menú en lugar de la sintonía. El audio se queda guardado en el móvil.')); c.appendChild(oc);
  c.appendChild(swVol('🔊 Efectos','sfx','sfxVol',null,click));
  c.appendChild(sw('🎤 Voz de Jesús','voz','Frases del DVD con voz nueva en castellano de España'));
  c.appendChild(sel('⏩ Velocidad de la voz',[['normal','Normal'],['rapida','Rápida']],()=>OPC.vozVel,v=>{ OPC.vozVel=v; guarda(); }));
  c.appendChild(sw('💬 Subtítulos','subs','Lo que dice Jesús, escrito abajo (si quitas la voz salen siempre)'));
  const cn=el('div','ocustom'); cn.appendChild(el('div','olabel','👥 Jugadores'));
  for(const k of ['nombre1','nombre2']){ const nr=el('div','orow'); nr.appendChild(el('label','',(k=='nombre1'?'Jugador 1':'Jugador 2')+'<small>Sale arriba en el modo de 2 jugadores (Jesús dice «jugador 1» y «jugador 2», como en el DVD)</small>')); const ni=el('input'); ni.type='text'; ni.maxLength=14; ni.value=OPC[k];
    ni.onchange=()=>{ OPC[k]=ni.value.trim()||(k=='nombre1'?'Jugador 1':'Jugador 2'); guarda(); }; ni.onclick=e=>e.stopPropagation(); nr.appendChild(ni); cn.appendChild(nr); } c.appendChild(cn);
  const cal=localStorage.getItem('allatu_cal')||'media';
  c.appendChild(sel('✨ Calidad gráfica',[['baja','Baja'],['media','Media'],['alta','Alta']],()=>cal,v=>{ localStorage.setItem('allatu_cal',v); localStorage.setItem('allatu_vuelve','options'); location.reload(); }));
  const fr=el('div','orow'); fr.appendChild(el('label','','⛶ Pantalla completa')); const fb=el('button','tbtn'+(document.fullscreenElement?' sel':''),document.fullscreenElement?'Salir':'Activar');
  fb.onclick=e=>{ e.stopPropagation(); click(); const d=document.documentElement; (document.fullscreenElement?document.exitFullscreen():(d.requestFullscreen?d.requestFullscreen():Promise.reject())).catch(()=>{}).finally(()=>setTimeout(()=>ir('options'),300)); }; fr.appendChild(fb); c.appendChild(fr);
  c.appendChild(el('h2','','Juego'));
  c.appendChild(sw('⚡ Abrir cajas rápido','rapido','Sin la animación del DVD al abrir cada caja'));
  c.appendChild(sw('🧮 Pista del banquero','pista','En cada oferta, enseña la media de lo que queda en el panel'));
  window.EXTRAS&&EXTRAS.opciones(c,{sw,sel,el});
  c.appendChild(atras('main')); }
async function lee(c,titulo,items){ c.className='col text'; c.append(el('h2','',titulo)); c.appendChild(el('div','hpres','<img src="img/jesus.jpg"><b style="color:#ffe600;font:900 16px Arial">Jesús Vázquez te lo cuenta</b>'));
  const tx=el('div','mtext'); const ps=items.map(h=>{ const p=el('p','',h.html); tx.appendChild(p); return p; }); c.append(tx, atras('main'));
  const mine=pant; menuM.volume=OPC.musVol*0.25;
  for(let i=0;i<items.length;i++){ if(pant!==mine) break; ps.forEach(p=>p.classList.remove('on')); ps[i].classList.add('on'); ps[i].scrollIntoView({block:'nearest',behavior:'smooth'}); await hablaM(items[i].id); if(pant!==mine) break; await new Promise(r=>setTimeout(r,350)); }
  ps.forEach(p=>p.classList.remove('on')); menuM.volume=OPC.musVol; }
const historia=c=>lee(c,'La historia de Allá tú',window.HIST);
const como=c=>lee(c,'Cómo se juega',[...Array(window.COMO).keys()].map(i=>({id:'como_'+i,html:TX['como_'+i].replace('¿vendes o no vendes?','<b>¿vendes o no vendes?</b>')})));
window.MENU={ir};
const vuelve=localStorage.getItem('allatu_vuelve'); localStorage.removeItem('allatu_vuelve');
ir(QS2.get('menu')||vuelve||'title'); addEventListener('esc-listo',()=>{ if(!$('#menu').classList.contains('hide')) camMenu(); },{once:true});
document.addEventListener('pointerdown',()=>{ if(menuM.paused) musMenu(true); },{once:true});
if(QS2.get('jugar')) setTimeout(()=>JUEGO.partida(QS2.get('jugar')=='2'),400);
})();
