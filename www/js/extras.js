'use strict';
/* ¡Allá tú! 1.1 PRUEBA · paquete de ¡Ahora Caigo! adaptado al plató del DVD (Grok Bot para Ikeriano).
   Multijugador, casting, cámara libre, paseo, escenas (making of, entresijos, entrenamientos, fuera de cámaras,
   tomas falsas, cámara oculta, promos, publicidad, lo mejor), chat del plató, AntenaPlayStation, rótulos de la tele
   y tienda de monedas. Todo lo nuevo va marcado «🆕 INVENTADO» y las opciones nuevas vienen apagadas. */
(function(){
const NEW='<span class="xnew">🆕 INVENTADO</span>';
const $=s=>document.querySelector(s), E=()=>window.ESC;
const el=(t,c,h,p)=>{ const e=document.createElement(t); if(c) e.className=c; if(h!=null) e.innerHTML=h; if(p) p.appendChild(e); return e; };
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const LS=(k,d)=>{ try{ const v=JSON.parse(localStorage.getItem(k)||'null'); return v==null?d:v; }catch(e){ return d; } };
const SV=(k,v)=>{ try{ localStorage.setItem(k,JSON.stringify(v)); }catch(e){} };
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const opc=()=>(typeof OPC!=='undefined'?OPC:{});
/* ---------------- figuras de concursante (cuerpo fundido en 1 malla + 2 brazos: 3 mallas por persona) ---------------- */
const PERSONAJES=[ // 🆕 INVENTADO
 {nombre:'Paco',prov:'Albacete',look:{ropa:'#c0392b',pelo:'#555555',piel:'#e0ac69',pant:'#2c3e50',peinado:'calvo',gafas:true}},
 {nombre:'Lola',prov:'Cádiz',look:{ropa:'#e84393',pelo:'#2a1a10',piel:'#f1c27d',pant:'#222244',peinado:'largo'}},
 {nombre:'Toñi',prov:'Murcia',look:{ropa:'#f39c12',pelo:'#8b5a2b',piel:'#ffdbac',pant:'#1e3a5f',peinado:'coleta'}},
 {nombre:'Manolo',prov:'Lugo',look:{ropa:'#27ae60',pelo:'#111111',piel:'#c68642',pant:'#3b3b3b',peinado:'corto'}},
 {nombre:'Maite',prov:'Navarra',look:{ropa:'#8e44ad',pelo:'#d9b26a',piel:'#ffdbac',pant:'#222222',peinado:'rizado'}},
 {nombre:'Rober',prov:'Madrid',look:{ropa:'#2980b9',pelo:'#2a1a10',piel:'#e0ac69',pant:'#222222',peinado:'corto'}}];
const PROVS=['Álava','Albacete','Alicante','Almería','Asturias','Ávila','Badajoz','Barcelona','Burgos','Cáceres','Cádiz','Cantabria','Castellón','Ceuta','Ciudad Real','Córdoba','A Coruña','Cuenca','Girona','Granada','Guadalajara','Gipuzkoa','Huelva','Huesca','Illes Balears','Jaén','León','Lleida','Lugo','Madrid','Málaga','Melilla','Murcia','Navarra','Ourense','Palencia','Las Palmas','Pontevedra','La Rioja','Salamanca','Santa Cruz de Tenerife','Segovia','Sevilla','Soria','Tarragona','Teruel','Toledo','Valencia','Valladolid','Bizkaia','Zamora','Zaragoza'];
function figura(look){ const T=E().T; look=Object.assign({ropa:'#d0106a',pelo:'#2a1a10',piel:'#e0b08a',pant:'#222244',peinado:'corto',gafas:false},look||{});
  const parts=[]; const C=c=>new T.Color(c);
  const add=(g,c,x,y,z,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0)=>{ const m=new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new T.Vector3(sx,sy,sz)); parts.push([g,C(c),m]); };
  const S=(r,w=12,h=10)=>new T.SphereGeometry(r,w,h), CAP=(r,l)=>new T.CapsuleGeometry(r,l,3,8), CY=(a,b,h)=>new T.CylinderGeometry(a,b,h,10), BX=(a,b,c)=>new T.BoxGeometry(a,b,c);
  // piernas y zapatos
  for(const s of [-1,1]){ add(CAP(0.075,0.72),look.pant,s*0.1,0.52,0); add(BX(0.12,0.07,0.26),'#1a1410',s*0.1,0.035,0.04); }
  add(CY(0.17,0.16,0.16),look.pant,0,0.92,0,1.15,1,0.75);               // caderas
  add(CAP(0.17,0.34),look.ropa,0,1.22,0,1.2,1,0.72);                    // torso
  add(CY(0.07,0.09,0.06),look.ropa,0,1.5,0.0,1,1,1);                     // cuello de la camiseta
  add(CY(0.05,0.055,0.1),look.piel,0,1.55,0);                            // cuello
  add(S(0.12,14,12),look.piel,0,1.69,0,0.95,1.12,1);                     // cabeza
  for(const s of [-1,1]){ add(S(0.025,6,6),look.piel,s*0.115,1.69,0,0.6,1,1);                 // orejas
    add(S(0.018,6,6),'#ffffff',s*0.04,1.71,0.1); add(S(0.01,5,5),'#20140c',s*0.04,1.71,0.115);   // ojos
    add(BX(0.045,0.01,0.01),look.pelo,s*0.042,1.745,0.108); }                                  // cejas
  add(BX(0.022,0.04,0.03),look.piel,0,1.68,0.12);                         // nariz
  add(BX(0.05,0.008,0.01),'#9a4a40',0,1.635,0.112);                       // boca
  const P=look.peinado;
  if(P!=='calvo') add(new T.SphereGeometry(0.128,14,8,0,Math.PI*2,0,1.35),look.pelo,0,1.705,-0.008,0.97,1.08,1.05);
  else add(new T.SphereGeometry(0.125,12,6,0,Math.PI*2,1.2,0.7),look.pelo,0,1.69,-0.01,0.98,1,1.03);
  if(P==='largo') add(BX(0.25,0.3,0.08),look.pelo,0,1.55,-0.08);
  if(P==='coleta') add(CAP(0.045,0.16),look.pelo,0,1.58,-0.15,1,1,1,0.5);
  if(P==='rizado') for(let i=0;i<9;i++){ const a=i/9*Math.PI*2; add(S(0.05,6,5),look.pelo,Math.cos(a)*0.11,1.76+Math.sin(i)*0.02,Math.sin(a)*0.09-0.02); }
  if(look.gafas){ for(const s of [-1,1]) add(new T.TorusGeometry(0.028,0.006,4,10),'#111111',s*0.045,1.71,0.118); add(BX(0.03,0.006,0.006),'#111111',0,1.71,0.12); }
  // fundir en una sola geometría con colores por vértice
  let n=0; const geos=parts.map(([g,c,m])=>{ const q=(g.index?g.toNonIndexed():g).clone(); q.applyMatrix4(m); n+=q.attributes.position.count; return [q,c]; });
  const pos=new Float32Array(n*3), nor=new Float32Array(n*3), col=new Float32Array(n*3); let o=0;
  for(const [q,c] of geos){ const p=q.attributes.position.array, nn=q.attributes.normal.array; pos.set(p,o*3); nor.set(nn,o*3); for(let i=0;i<q.attributes.position.count;i++){ col[(o+i)*3]=c.r; col[(o+i)*3+1]=c.g; col[(o+i)*3+2]=c.b; } o+=q.attributes.position.count; q.dispose(); }
  const G=new T.BufferGeometry(); G.setAttribute('position',new T.BufferAttribute(pos,3)); G.setAttribute('normal',new T.BufferAttribute(nor,3)); G.setAttribute('color',new T.BufferAttribute(col,3));
  const root=new T.Group(); const body=new T.Mesh(G,new T.MeshLambertMaterial({vertexColors:true})); root.add(body);
  const brazo=s=>{ const g=new T.Group(); g.position.set(s*0.235,1.44,0); const m1=new T.MeshLambertMaterial({color:look.ropa}), m2=new T.MeshLambertMaterial({color:look.piel});
    const a=new T.Mesh(CAP(0.055,0.26),m1); a.position.y=-0.17; g.add(a); const b=new T.Mesh(CAP(0.045,0.24),m2); b.position.y=-0.45; g.add(b); const h=new T.Mesh(S(0.05,8,6),m2); h.position.y=-0.6; g.add(h); root.add(g); return g; };
  const bL=brazo(-1), bR=brazo(1); root.userData={bL,bR,gesto:'idle',t0:0,ph:Math.random()*6,look};
  return root; }
function animaFigura(f,s){ const u=f.userData, k=s-u.t0; let lz=0.12,rz=-0.12,lx=Math.sin(s*1.7+u.ph)*0.05,rx=-lx;
  if(u.gesto==='celebra'){ lz=2.6+Math.sin(s*8)*0.2; rz=-lz; lx=rx=0; if(k>3) u.gesto='idle'; }
  else if(u.gesto==='aplaude'){ const c=Math.abs(Math.sin(s*9)); lz=0.5-c*0.3; rz=-lz; lx=rx=-1.1; if(k>2.5) u.gesto='idle'; }
  else if(u.gesto==='piensa'){ rz=-0.5; rx=-2.2; }
  else if(u.gesto==='triste'){ lz=0.05; rz=-0.05; f.rotation.x=0.06; if(k>3){ u.gesto='idle'; f.rotation.x=0; } }
  else if(u.gesto==='saluda'){ rz=-2.5+Math.sin(s*10)*0.3; if(k>2.5) u.gesto='idle'; }
  u.bL.rotation.set(lx,0,lz); u.bR.rotation.set(rx,0,rz); f.position.y=Math.sin(s*1.6+u.ph)*0.004; }
let FIG=null, FIGJ=null;
const gesto=g=>{ if(FIG){ FIG.userData.gesto=g; FIG.userData.t0=performance.now()/1000; } };
function ponFigura(look){ const e=E(); if(!e||!e.T) return; if(FIG){ e.S.remove(FIG); FIG.traverse(o=>{ o.geometry&&o.geometry.dispose(); }); FIG=null; } if(!look) return;
  FIG=figura(look); FIG.position.set(1.65,0,-0.85); FIG.rotation.y=-0.75; e.S.add(FIG); }
let frameOk=false; function engancha(){ const e=E(); if(!e||!e.onFrame||frameOk) return; frameOk=true;
  e.CAMS.duo=[[0.95,1.95,2.7],[0.8,1.3,-1.3]]; e.CAMS.concursante=[[0.9,1.75,0.7],[1.65,1.55,-0.85]];
  e.onFrame(s=>{ if(FIG) animaFigura(FIG,s); if(FREE) FREE.paso(); }); }
addEventListener('esc-listo',engancha); setTimeout(engancha,500);
function castingDe(){ return LS('allatu_cast',{nombre:'',prov:'Madrid',look:{ropa:'#d0106a',pelo:'#2a1a10',piel:'#e0b08a',pant:'#222244',peinado:'corto',gafas:false}}); }
/* ---------------- ganchos de la partida ---------------- */
const X={};
X.inicio=op=>{ engancha(); window.__xJug=op&&op.jug; const c=castingDe(); const conCast=opc().casting&&c.nombre;
  if(!(op&&op.jug)&&conCast){ /* 1 jugador con casting: sales tú */ }
  tv(true); if(op&&op.modo==='entreno') setTimeout(()=>{},0); };
X.turno=J=>{ engancha(); if(!J) return; let look=J.look; if(!look&&!J.cpu&&opc().casting){ const c=castingDe(); if(c.nombre) look=c.look; }
  if(look){ if(FIGJ!==J){ ponFigura(look); FIGJ=J; } } else if(J.cpu||J.nombre){ ponFigura({ropa:'#d0106a'}); FIGJ=J; } else { ponFigura(null); FIGJ=null; } };
X.fin=()=>{ ponFigura(null); FIGJ=null; tv(false); };
X.gesto=gesto;
/* ---------------- rótulos de la tele (Telecinco) · apagados por defecto ---------------- */
let TVO=null; function tv(on){ try{ if(!window.TVOverlay) return; if(!TVO){ TVO=TVOverlay.init({base:'tvoverlay/',hashtag:'#AlláTú',numero:()=>LS('allatu_prog',1),storageKey:'allatu_tvoverlay',
      defaults:{on:true,mosca:'39',blanca:true,inf:'24',tp:'09',tpOn:true,promo:'20'},
      promos:[{logo:null,titulo:'¡Allá tú!',lineas:['Mañana','otra vez','en Telecinco']},{logo:null,titulo:'El Juego',lineas:['Ahora','en tu','móvil']}]}); }
    if(on){ SV('allatu_prog',LS('allatu_prog',0)+1); } TVO.show(!!(on&&opc().tv)); }catch(e){} }
/* ---------------- secuenciador de escenas ---------------- */
let RUN=null; const ax=new Audio();
function stop(){ if(RUN){ RUN.dead=true; RUN=null; } ax.pause(); try{ E().habla(false); E().telefono(false); }catch(e){} }
function voz(k){ return new Promise(r=>{ const t=(window.TX2||{})[k]||'', w=(window.WHO2||{})[k]||'J'; const who={J:'Jesús',B:'El banquero',F:w==='F'&&/^(mk|fu)_/.test(k)&&k!=='fu_1'?'Marga (maquillaje)':'Voz en off',M:'Rober (regidor)'}[w];
  sub(t?'<b>'+who+':</b> '+esc(t):''); const fin=()=>{ if(w==='J') E().habla(false); r(); };
  if(opc().voz===false){ setTimeout(fin,Math.max(1500,t.length*55)); return; }
  ax.onended=ax.onerror=fin; ax.src='audio/x/'+k+'.mp3'; ax.playbackRate=opc().vozVel=='rapida'?1.2:1; if(w==='J') E().habla(true); ax.play().catch(()=>setTimeout(fin,Math.max(1500,t.length*55))); }); }
function sub(h){ const s=$('#xsub'); if(s){ s.innerHTML=h||''; s.style.display=h?'block':'none'; } }
function rot(t,st){ const r=$('#xrot'); if(!r) return; r.innerHTML=t?'<b>'+t+'</b><span>'+(st||'')+'</span>':''; r.style.display=t?'block':'none'; }
function capa(){ let c=$('#xcapa'); if(c) c.remove(); c=el('div','',null,document.body); c.id='xcapa'; el('div','',null,c).id='xrot'; el('div','',null,c).id='xsub'; return c; }
function salirCapa(){ stop(); const c=$('#xcapa'); if(c) c.remove(); window.__camLibre=false; stopFree(); ponFigura(null); X.cartel(null); try{ E().reset(); E().panel(null); E().camara('menu'); E().fiesta(true); }catch(e){}
  $('#menu').classList.remove('hide'); window.musMenu&&musMenu(true); window.MENU&&MENU.ir('main'); }
X.cartel=a=>{ const o=$('#xad'); if(o) o.remove(); if(!a) return; const c=$('#xcapa')||document.body; const d=el('div','',`<div class="inv">${a.inv||'ANUNCIO 🆕 INVENTADO'}</div><div class="em">${a.em}</div><div class="nm">${a.nm}</div><div class="sl">${a.sl}</div>`,c); d.id='xad'; d.style.background=a.bg; };
async function escena(titulo,subt,steps,repetir){ stop(); engancha(); const R={dead:false}; RUN=R; $('#menu').classList.add('hide'); window.musMenu&&musMenu(false); E().fiesta(false); E().reset(); E().panel(null);
  const c=capa(); rot(titulo,subt); const x=el('button','xexit','✕ Salir',c); x.onclick=e=>{ e.stopPropagation(); salirCapa(); };
  for(const s of steps){ if(R.dead) return; try{ s.do&&s.do(); }catch(e){ console.warn(e); } if(s.say) await voz(s.say); if(s.ms) await sleep(s.ms); await sleep(s.gap!=null?s.gap:300); }
  if(R.dead) return; RUN=null; sub(''); const p=el('div','xfin','<h3>Fin de la escena</h3>',c); const a=el('button','tbtn','↺ Repetir',p); a.onclick=e=>{ e.stopPropagation(); (repetir||(()=>escena(titulo,subt,steps)))(); };
  const b=el('button','tbtn sel','Menú',p); b.onclick=e=>{ e.stopPropagation(); salirCapa(); }; }
const cam=n=>E().camara(n), mira=(p,l)=>E().mirar(p,l);
function abreCaja(i,v){ E().caja(i); setTimeout(()=>E().abre(i,v),500); }
const SC={};
SC.making=()=>[{do:()=>cam('general'),say:'mk_1'},{do:()=>cam('cajas'),say:'mk_2'},{say:'mk_3'},{do:()=>{ cam('panel'); E().panel([0.1,5,300,6000,60000,600000]); },say:'mk_4'},
  {do:()=>{ cam('telefono'); E().telefono(true); },say:'mk_5'},{say:'mk_6'},{do:()=>{ E().telefono(false); cam('jesus'); E().gesto('aplaude'); },say:'mk_7'}];
SC.entresijos=()=>[{do:()=>cam('jesus'),say:'en_1'},{do:()=>{ cam('cajas'); },say:'en_2'},{do:()=>mira([0,5,6],[0,0,0]),say:'en_3'},{do:()=>{ cam('panel'); E().panel([0.1,1,30,300,1500,30000,240000,600000],52000); },say:'en_4'},
  {do:()=>{ cam('telefono'); E().telefono(true); },say:'en_5'},{do:()=>E().telefono(false),ms:400}];
SC.entren=()=>[{do:()=>{ cam('general'); ponFigura(PERSONAJES[5].look); },say:'tr_1'},{do:()=>{ cam('jesus'); E().gesto('senala'); },say:'tr_2'},{do:()=>abreCaja(6,15000),ms:1600},
  {do:()=>{ cam('telefono'); E().telefono(true); },say:'tr_3'},{say:'tr_4'},{do:()=>{ E().telefono(false); cam('jesus'); },say:'tr_5'},{say:'tr_6'},{do:()=>{ cam('duo'); gesto('aplaude'); },say:'tr_7'}];
SC.fuera=()=>[{do:()=>{ cam('general'); },say:'fu_1'},{do:()=>{ mira([0.8,1.9,-0.2],[0,1.7,-1.75]); X.cartel({inv:'FUERA DE CÁMARAS 🆕 INVENTADO',em:'💄',nm:'Maquillaje',sl:'Marga y sus polvos mágicos',bg:'linear-gradient(135deg,#ff9ac0cc,#a0105acc)'}); },say:'fu_2'},
  {do:()=>X.cartel(null),say:'fu_3'},{say:'fu_4'},{do:()=>{ cam('general'); },say:'fu_5'},{do:()=>{ cam('jesus'); E().gesto('aplaude'); },say:'fu_6'}];
SC.tomas=()=>[{do:()=>cam('jesus'),say:'tf_1'},{say:'tf_2'},{do:()=>cam('general'),say:'tf_3'},{do:()=>{ E().caja(14); },say:'tf_4'},
  {do:()=>{ cam('telefono'); E().telefono(true); },say:'tf_5'},{say:'tf_6'},{do:()=>{ E().telefono(false); cam('jesus'); },say:'tf_7'},{do:()=>cam('general'),say:'tf_8'}];
SC.oculta=()=>[{do:()=>cam('general'),say:'co_1'},{do:()=>{ cam('telefono'); E().telefono(true); },say:'co_2'},{say:'co_3'},{do:()=>{ cam('jesus'); },say:'co_4'},{do:()=>cam('telefono'),say:'co_5'},
  {do:()=>{ E().telefono(false); cam('jesus'); },say:'co_6'},{do:()=>{ cam('menu'); E().fiesta(true); rot('¡INOCENTE, INOCENTE!','Cámara oculta de ¡Allá tú! 🆕 INVENTADO'); },say:'co_7'},{do:()=>{ E().fiesta(false); cam('jesus'); },say:'co_8'}];
SC.promos=()=>[{do:()=>{ cam('cajas'); X.cartel({inv:'PROMO 🆕 INVENTADO',em:'📦',nm:'20 CAJAS',sl:'Un teléfono. Una pregunta.',bg:'linear-gradient(135deg,#ff5fa8cc,#5a0fa8cc)'}); },say:'pr_1'},
  {do:()=>{ X.cartel(null); cam('jesus'); E().gesto('senala'); },say:'pr_2'},{do:()=>{ cam('menu'); E().fiesta(true); X.cartel({inv:'PROMO 🆕 INVENTADO',em:'📱',nm:'¡ALLÁ TÚ! EL JUEGO',sl:'Ahora en tu móvil',bg:'linear-gradient(135deg,#ffe27acc,#f39a12cc)'}); },say:'pr_3'},
  {do:()=>{ X.cartel({inv:'PROMO 🆕 INVENTADO',em:'🎙️',nm:'CASTING ABIERTO',sl:'Menú → Casting',bg:'linear-gradient(135deg,#a23cf0cc,#2a0a60cc)'}); },say:'pr_4'},{do:()=>{ X.cartel(null); E().fiesta(false); cam('jesus'); E().gesto('aplaude'); },say:'pr_5'}];
const ADS=[{k:'pu_1',em:'📦',nm:'Cajas Cartonsa',sl:'Tan bien cerradas que ni el notario las abre',bg:'linear-gradient(135deg,#ff9a1f,#b04000)'},
 {k:'pu_2',em:'☎️',nm:'Teléfonos Ring Ring',sl:'Para cuando no quieres coger al banquero',bg:'linear-gradient(135deg,#3a5cf5,#101a60)'},
 {k:'pu_3',em:'🧶',nm:'Jerseys El Pico',sl:'El azul que le queda bien a (casi) todo el mundo',bg:'linear-gradient(135deg,#27407e,#0a1430)'}];
SC.publi=()=>{ const s=[{do:()=>{ cam('general'); X.cartel({inv:'🆕 INVENTADO',em:'📺',nm:'PUBLICIDAD',sl:'¡Allá tú! vuelve enseguida',bg:'radial-gradient(#a23cf0,#200040)'}); },say:'pu_0'}];
  ADS.forEach(a=>s.push({do:()=>X.cartel(a),say:a.k,gap:600})); s.push({do:()=>X.cartel({inv:'',em:'📦',nm:'¡VOLVEMOS!',sl:'¡Allá tú!',bg:'radial-gradient(#ffe27a,#c07000)'}),say:'pu_4'},{do:()=>X.cartel(null),ms:200}); return s; };
SC.lm_600=()=>[{do:()=>{ cam('jesus'); },say:'lm_0'},{do:()=>{ cam('panel'); E().panel([5,600000],95000); },say:'lm_1'},{do:()=>{ ponFigura(PERSONAJES[1].look); cam('duo'); gesto('piensa'); },ms:1500},
  {do:()=>{ abreCaja(9,600000); },ms:1800},{do:()=>{ cam('menu'); E().fiesta(true); gesto('celebra'); },say:'lm_2'},{do:()=>{ E().fiesta(false); },ms:800}];
SC.lm_vende=()=>[{do:()=>{ cam('panel'); E().panel([0.1,30,6000,12000],4000); ponFigura(PERSONAJES[0].look); },say:'lm_3'},{do:()=>{ abreCaja(3,0.1); },ms:2000},{do:()=>{ cam('duo'); gesto('celebra'); },ms:2500}];
SC.lm_cambio=()=>[{do:()=>{ ponFigura(PERSONAJES[2].look); cam('duo'); gesto('piensa'); },say:'lm_4'},{do:()=>{ abreCaja(16,5); },ms:2000},{do:()=>{ gesto('celebra'); cam('jesus'); E().gesto('aplaude'); },say:'lm_5'}];
SC.antena=()=>[{do:()=>X.cartel({inv:'CANAL 🆕 INVENTADO',em:'📺',nm:'AntenaPlayStation',sl:'A continuación: ¡Allá tú!',bg:'radial-gradient(#3d6bff,#050c3e)'}),say:'ap_1'},{do:()=>X.cartel(null),ms:100}]
  .concat(SC.promos(),SC.publi(),SC.tomas(),SC.oculta());
const NOMBRE_ESC={making:['🎬 MAKING OF','Cómo se hace ¡Allá tú! 🆕 INVENTADO'],entresijos:['🔍 ENTRESIJOS','Secretos del plató 🆕 INVENTADO'],entren:['🏋️ ENTRENAMIENTOS','El equipo ensaya antes de grabar 🆕 INVENTADO'],
  fuera:['🎥 FUERA DE CÁMARAS','Maquillaje, pausas y el regidor 🆕 INVENTADO'],tomas:['😂 TOMAS FALSAS','Lapsus en el plató 🆕 INVENTADO'],oculta:['🙈 CÁMARA OCULTA','Bromas a Jesús 🆕 INVENTADO'],
  promos:['📣 PROMOS','¡Allá tú! El juego 🆕 INVENTADO'],publi:['📺 PUBLICIDAD','Anuncios inventados 🆕 INVENTADO'],lm_600:['⭐ LO MEJOR','Recreación 🆕 INVENTADO'],lm_vende:['⭐ LO MEJOR','Recreación 🆕 INVENTADO'],lm_cambio:['⭐ LO MEJOR','Recreación 🆕 INVENTADO'],antena:['📺 ANTENAPLAYSTATION','Canal continuo 🆕 INVENTADO']};
X.escena=k=>{ const n=NOMBRE_ESC[k]||[k,'']; if(k==='antena'){ const loop=()=>escena(n[0],n[1],SC.antena(),loop).then(()=>{ if($('#xcapa .xfin')&&$('#xcapa')){ $('#xcapa .xfin').remove(); loop(); } }); return loop(); } return escena(n[0],n[1],SC[k]()); };
/* ---------------- pantallas del menú ---------------- */
const P={}; X.pant=P;
P.multi=(c,U)=>{ c.className='col text'; voz('x_multi'); c.append(el('h2','',`👥 Multijugador ${NEW}`)); el('p','mtext','Tú eliges quién juega: de 1 a 4 personas en este móvil o personajes del programa. Cada uno juega su propia partida por turnos (como en el DVD) y Jesús dice el nombre de cada uno.',c);
  let L=LS('allatu_multi',[{nombre:opc().nombre1||'Iker',cpu:false},{nombre:'Lola',cpu:true}]);
  const box=el('div','ocustom','',c); const pinta=()=>{ box.innerHTML='<div class="olabel">Jugadores ('+L.length+'/4)</div>';
    L.forEach((j,k)=>{ const r=el('div','orow','',box); el('label','',(j.cpu?'🤖 Personaje':'🙋 Persona')+' '+(k+1),r); const t=el('button','tbtn'+(j.cpu?'':' sel'),j.cpu?'Personaje':'Persona',r);
      t.onclick=e=>{ e.stopPropagation(); j.cpu=!j.cpu; if(j.cpu){ const p=PERSONAJES[k%PERSONAJES.length]; j.nombre=p.nombre; } SV('allatu_multi',L); pinta(); };
      if(j.cpu){ const s=el('select','xsel','',r); PERSONAJES.forEach(p=>{ const o=el('option','',p.nombre+' ('+p.prov+')',s); o.value=p.nombre; if(p.nombre===j.nombre) o.selected=true; }); s.onchange=()=>{ j.nombre=s.value; SV('allatu_multi',L); }; s.onclick=e=>e.stopPropagation(); }
      else { const i=el('input','','',r); i.type='text'; i.maxLength=14; i.value=j.nombre||''; i.placeholder='Nombre'; i.onclick=e=>e.stopPropagation(); i.onchange=()=>{ j.nombre=i.value.trim(); SV('allatu_multi',L); }; }
      if(L.length>1){ const x=el('button','tbtn','✕',r); x.onclick=e=>{ e.stopPropagation(); L.splice(k,1); SV('allatu_multi',L); pinta(); }; } });
    if(L.length<4){ const a=el('button','tbtn','＋ Añadir jugador',box); a.onclick=e=>{ e.stopPropagation(); L.push({nombre:'',cpu:false}); SV('allatu_multi',L); pinta(); }; } };
  pinta(); el('p','onote','Los nombres que Jesús sabe decir: más de 140 nombres comunes (Iker, Laura, Paco…). Si no conoce el tuyo, dice «jugador uno», «jugador dos»…',c);
  c.append(U.Bt('¡A jugar!','Empieza la partida con estos jugadores','gold','▶',()=>{ const jug=L.map((j,k)=>{ const p=PERSONAJES.find(x=>x.nombre===j.nombre&&j.cpu); return {nombre:j.nombre||('Jugador '+(k+1)),cpu:j.cpu,look:p?p.look:(k===0&&opc().casting?castingDe().look:{ropa:['#d0106a','#2980b9','#27ae60','#f39c12'][k],peinado:['corto','largo','rizado','coleta'][k]})}; });
    JUEGO.partida(jug.length>1,{jug}); }),U.atras('main')); };
P.casting=(c,U)=>{ c.className='col text'; engancha(); voz('x_casting'); const C=castingDe(); ponFigura(C.look); E().camara('concursante');
  c.append(el('h2','',`🎙️ Casting ${NEW}`)); el('p','mtext','Apúntate y sal tú como concursante, al lado de Jesús. Se guarda en el móvil.',c);
  const box=el('div','ocustom','',c); const fila=(lab,nodo)=>{ const r=el('div','orow','',box); el('label','',lab,r); r.appendChild(nodo); return r; };
  const n=el('input'); n.type='text'; n.maxLength=14; n.value=C.nombre; n.placeholder='Tu nombre'; n.onclick=e=>e.stopPropagation(); fila('Nombre',n);
  const pv=el('select','xsel'); PROVS.forEach(p=>{ const o=el('option','',p,pv); if(p===C.prov) o.selected=true; }); pv.onclick=e=>e.stopPropagation(); fila('Provincia',pv);
  const sw=(lab,key,vals)=>{ const d=el('div','xchips'); vals.forEach(([v,t])=>{ const b=el('button','tbtn'+(C.look[key]===v?' sel':''),t,d); if(/^#/.test(v)) b.style.cssText+=';background:'+v+';min-width:34px'; b.onclick=e=>{ e.stopPropagation(); C.look[key]=v; d.querySelectorAll('.tbtn').forEach(x=>x.classList.toggle('sel',x===b)); ponFigura(C.look); }; }); fila(lab,d); };
  sw('Camiseta','ropa',[['#d0106a',''],['#2980b9',''],['#27ae60',''],['#f39c12',''],['#8e44ad',''],['#111111',''],['#f4f4f4','']]);
  sw('Pantalón','pant',[['#222244',''],['#1e3a5f',''],['#3b3b3b',''],['#6b4a2b',''],['#dddddd','']]);
  sw('Pelo','peinado',[['corto','Corto'],['largo','Largo'],['coleta','Coleta'],['rizado','Rizado'],['calvo','Calvo']]);
  sw('Color de pelo','pelo',[['#2a1a10',''],['#111111',''],['#8b5a2b',''],['#d9b26a',''],['#b03a10',''],['#888888','']]);
  sw('Piel','piel',[['#ffdbac',''],['#f1c27d',''],['#e0b08a',''],['#c68642',''],['#8d5524','']]);
  const g=el('button','tbtn'+(C.look.gafas?' sel':''),C.look.gafas?'Sí':'No'); g.onclick=e=>{ e.stopPropagation(); C.look.gafas=!C.look.gafas; g.textContent=C.look.gafas?'Sí':'No'; g.classList.toggle('sel',C.look.gafas); ponFigura(C.look); }; fila('Gafas',g);
  c.append(U.Bt('Guardar y salir en las partidas','Activa «Salir como concursante» en Opciones','gold','✔',()=>{ C.nombre=n.value.trim(); C.prov=pv.value; SV('allatu_cast',C); OPC.casting=true; if(C.nombre) OPC.nombre1=C.nombre; localStorage.setItem('allatu_opc',JSON.stringify(OPC)); voz('x_casting_ok'); gesto('celebra'); }),U.atras('main')); };
P.lomejor=(c,U)=>{ c.className='col'; c.append(el('h2','',`⭐ Lo mejor de ¡Allá tú! ${NEW}`),
  U.Bt('Los 600.000 € en la caja','Dijo que no al banquero hasta el final','gold','💰',()=>X.escena('lm_600')),
  U.Bt('Vendió por 4.000 €… y tenía 10 céntimos','El mejor negocio','','🤝',()=>X.escena('lm_vende')),
  U.Bt('El cambio que salió bien','Cambió su caja en el último momento','','🔄',()=>X.escena('lm_cambio')),U.atras('main')); };
P.camlibre=(c)=>{ free(true); }; P.paseo=(c)=>{ free(false); };
/* ---------------- cámara libre y paseo ---------------- */
let FREE=null; function stopFree(){ if(FREE){ FREE.off(); FREE=null; } window.__camLibre=false; }
function free(vuela){ stop(); engancha(); $('#menu').classList.add('hide'); window.musMenu&&musMenu(false); E().fiesta(false); const c=capa(); voz(vuela?'x_camlibre':'x_paseo');
  rot(vuela?'🎥 CÁMARA LIBRE':'🚶 PASEO POR EL PLATÓ','Arrastra para mirar · botones para moverte 🆕 INVENTADO');
  const x=el('button','xexit','✕ Salir',c); x.onclick=e=>{ e.stopPropagation(); salirCapa(); };
  const T=E().T, cm=E().cam; window.__camLibre=true; const pos=cm.position.clone(); if(!vuela) pos.set(0,1.6,5); let yaw=Math.PI, pitch=vuela?-0.25:-0.05; const k={f:0,b:0,l:0,r:0,u:0,d:0};
  const pad=el('div','xpad','',c); [['▲','f'],['◀','l'],['▶','r'],['▼','b']].concat(vuela?[['⤒','u'],['⤓','d']]:[]).forEach(([t,key])=>{ const b=el('button','tbtn',t,pad); b.dataset.k=key;
    b.onpointerdown=e=>{ e.stopPropagation(); k[key]=1; }; b.onpointerup=b.onpointerleave=()=>{ k[key]=0; }; });
  const herr=el('div','xherr','',c); const foto=el('button','tbtn','📸 Foto',herr), rec=el('button','tbtn','⏺ Grabar 5 s',herr);
  foto.onclick=e=>{ e.stopPropagation(); E().R.render(E().S,cm); const u=E().R.domElement.toDataURL('image/jpeg',0.9); guarda(u,'allatu_foto.jpg'); };
  rec.onclick=e=>{ e.stopPropagation(); grabar(5,rec); };
  if(!vuela){ const sitios=el('div','xsitios','',c); [['Entrada',[0,1.6,5],Math.PI],['Mesa de Jesús',[0.9,1.6,-0.2],Math.PI+0.5],['Las cajas',[0,1.6,3.4],Math.PI],['El panel',[2.6,1.6,-1.2],Math.PI-0.9],['Detrás del decorado',[0,1.6,-5.5],0]].forEach(([n,p,y])=>{ const b=el('button','tbtn',n,sitios); b.onclick=e=>{ e.stopPropagation(); pos.set(...p); yaw=y; pitch=-0.05; }; }); }
  let drag=null; const cv=E().R.domElement; const pd=e=>{ drag=[e.clientX,e.clientY]; }, pm=e=>{ if(!drag) return; yaw-=(e.clientX-drag[0])*0.005; pitch=Math.max(-1.2,Math.min(1.2,pitch-(e.clientY-drag[1])*0.005)); drag=[e.clientX,e.clientY]; }, pu=()=>{ drag=null; };
  c.addEventListener('pointerdown',pd); addEventListener('pointermove',pm); addEventListener('pointerup',pu);
  const kd=e=>{ const m={ArrowUp:'f',w:'f',ArrowDown:'b',s:'b',ArrowLeft:'l',a:'l',ArrowRight:'r',d:'r',q:'u',e:'d'}[e.key]; if(m) k[m]=1; }, ku=e=>{ const m={ArrowUp:'f',w:'f',ArrowDown:'b',s:'b',ArrowLeft:'l',a:'l',ArrowRight:'r',d:'r',q:'u',e:'d'}[e.key]; if(m) k[m]=0; };
  addEventListener('keydown',kd); addEventListener('keyup',ku);
  FREE={k,paso(){ const sp=0.08, fw=new T.Vector3(Math.sin(yaw),0,Math.cos(yaw)), rt=new T.Vector3(-fw.z,0,fw.x); pos.addScaledVector(fw,(k.f-k.b)*sp).addScaledVector(rt,(k.r-k.l)*sp); pos.y+=(k.u-k.d)*sp*0.7;
      pos.x=Math.max(-13,Math.min(13,pos.x)); pos.z=Math.max(-8,Math.min(13,pos.z)); pos.y=vuela?Math.max(0.3,Math.min(10,pos.y)):1.6;
      cm.position.copy(pos); cm.lookAt(pos.x+Math.sin(yaw)*Math.cos(pitch),pos.y+Math.sin(pitch),pos.z+Math.cos(yaw)*Math.cos(pitch)); },
    off(){ removeEventListener('pointermove',pm); removeEventListener('pointerup',pu); removeEventListener('keydown',kd); removeEventListener('keyup',ku); }}; }
function guarda(url,nombre){ const a=document.createElement('a'); a.href=url; a.download=nombre; document.body.appendChild(a); a.click(); a.remove(); }
function grabar(s,b,cb){ const cv=E().R.domElement; if(!window.MediaRecorder||!cv.captureStream){ b.textContent='⚠ No disponible'; return; } const st=cv.captureStream(30), ch=[]; let rec; try{ rec=new MediaRecorder(st,{mimeType:'video/webm'}); }catch(e){ rec=new MediaRecorder(st); }
  rec.ondataavailable=e=>{ if(e.data.size) ch.push(e.data); }; rec.onstop=()=>{ b.textContent=b.dataset.t||'⏺ Grabar 5 s'; const u=URL.createObjectURL(new Blob(ch,{type:'video/webm'})); if(cb) cb(u); else guarda(u,'allatu_toma.webm'); };
  b.dataset.t=b.dataset.t||b.textContent; rec.start(); b.textContent='⏺ grabando…'; setTimeout(()=>{ if(rec.state==='recording') rec.stop(); },s*1000); }
/* ---------------- chat del plató (conversación natural) ---------------- */
const QUI={J:['Jesús','#ffd23a'],B:['El banquero','#9fc0ff'],M:['Marga · maquillaje','#ff9ac0'],R:['Rober · regidor','#8fe3a0'],T:['Toñi · concursante','#ffb070']};
let CH=LS('allatu_chat',[]); const saveCh=()=>SV('allatu_chat',CH.filter(m=>!m.img&&!m.vid).slice(-50));
const INTRO=[['J','¡Ey! ¿Qué tal? Pasa, que estamos aquí de cháchara antes de grabar 😄'],['M','Hola, guapo. Si vienes a salir en el programa, primero pásate por maquillaje, ¿eh? 💄'],['B','Yo solo digo una cosa: hoy estoy generoso. Bueno, un poco. 📞'],['T','Ay, qué nervios, que hoy me toca a mí abrir cajas 🙈']];
const RESP=[[/hola|buenas|qu[eé] tal|ey/i,[['J','¡Hombre! ¿Qué pasa? ¿Cómo va eso? 😄'],['T','¡Holaaa! Siéntate aquí conmigo, que me tiemblan las piernas 😅']]],
 [/banquero|oferta|vender|vendo/i,[['B','A ver, a ver… ¿cuánto quieres? Dime una cifra y me lo pienso 😏'],['J','Tú no le hagas caso, que el banquero siempre empieza tacaño 😂'],['T','Yo la primera oferta la rechazo seguro. La segunda… ya veremos 🤔']]],
 [/caja|cajas|n[uú]mero/i,[['J','¿Cuál es tu número de la suerte? Yo con el 7 nunca fallo… bueno, casi nunca 🍀'],['T','Yo siempre cojo la 15, la niña bonita 😍'],['R','Las veinte cajas están precintadas, que lo sepáis. Ni yo sé lo que hay 🔒']]],
 [/jes[uú]s|jersey|guap/i,[['J','Jajaja, gracias, hombre. El jersey es el de siempre, el de la suerte 😎'],['M','Que no se le suba, que luego no hay quien le peine 😂']]],
 [/gan|dinero|euro|600/i,[['J','¡Seiscientos mil euros en juego! Que se dice pronto 💶'],['B','Calma, calma, que el dinero es mío hasta que alguien me gane 😏'],['T','Con lo que gane me voy de viaje con mi madre ✈️']]],
 [/jaja|jeje|xd|😂|🤣/i,[['M','Jajajaja, me meo 😂'],['J','¡Qué risas! Así da gusto 😄'],['R','Menos risas, que entramos en dos minutos ⏱️']]],
 [/adi[oó]s|me voy|chao|hasta luego/i,[['J','¡Hasta luego! Vuelve cuando quieras, que aquí siempre hay una caja para ti 👋'],['T','¡Chao! Deséame suerte 🍀']]]];
const FALLBACK=[['J','Jajaja, ¿en serio? Cuéntame más 😄'],['T','Pues yo opino lo mismo, fíjate 🙋‍♀️'],['M','Ay, qué gracia. Eso lo hablamos en la pausa ☕'],['R','Apuntado, apuntado. Ahora seguimos, que me reclaman en el control 🎧'],['B','Hmm… interesante. Muy interesante 🤔']];
function addMsg(w,t,extra){ CH.push(Object.assign({w,t},extra||{})); saveCh(); pintaChat(); }
function pintaChat(){ const b=$('#xchat .msgs'); if(!b) return; b.innerHTML=''; CH.slice(-60).forEach(m=>{ const yo=m.w==='yo'; const d=el('div','m'+(yo?' yo':''),'',b);
  if(!yo){ const q=QUI[m.w]||['?','#fff']; el('b','',q[0],d).style.color=q[1]; } if(m.img) el('img','',null,d).src=m.img; if(m.vid){ const v=el('video','',null,d); v.src=m.vid; v.controls=true; v.playsInline=true; }
  if(m.t) el('span','',esc(m.t),d); }); b.scrollTop=b.scrollHeight; }
function seguido(lista){ lista.forEach((m,i)=>setTimeout(()=>addMsg(m[0],m[1]),900+i*1500)); }
function analizaImg(src){ return new Promise(r=>{ const i=new Image(); i.onload=()=>{ const c=document.createElement('canvas'); c.width=32; c.height=32; const g=c.getContext('2d'); g.drawImage(i,0,0,32,32); const d=g.getImageData(0,0,32,32).data; let R=0,G=0,B=0;
  for(let k=0;k<d.length;k+=4){ R+=d[k]; G+=d[k+1]; B+=d[k+2]; } const n=d.length/4; R/=n; G/=n; B/=n; const L=(R+G+B)/3; r({L,R,G,B,ret:i.height>i.width}); }; i.onerror=()=>r(null); i.src=src; }); }
async function comentaFoto(src,plato){ const a=await analizaImg(src); const L=[];
  if(plato) L.push(['J','¡Anda, si es mi plató! Qué bien ha salido, ¿eh? 📸']); else L.push(['J',pick(['¡Uy, foto nueva! A ver, a ver… 👀','¡Qué bueno! Enséñamela bien, que no veo sin gafas 😂'])]);
  if(a){ if(a.L<60) L.push(['M','Está un poco oscura, cariño. Aquí con los focos del plató saldrías divino 💡']); else if(a.L>200) L.push(['M','¡Qué luz! Parece que la has hecho con los focos del plató ✨']);
    if(a.R>a.G+25&&a.R>a.B+25) L.push(['T','Cuánto rojo, me encanta. Igualito que el lazo de las cajas ❤️']); else if(a.B>a.R+20) L.push(['T','Ese azul… como el jersey de Jesús 💙']); else if(a.G>a.R+15) L.push(['T','Qué verde todo, qué bonito 🌿']);
    if(a.ret) L.push(['R','Foto en vertical… en la tele la ponemos de lado, ¿eh? 😜']); }
  L.push(pick([['B','Por esa foto te doy… 300 euros. ¿Vendes o no vendes? 😏'],['J','Me la guardo para el álbum del programa 🤩'],['R','¡Esta va directa a la pantalla grande en la pausa! 📺']])); seguido(L); }
function comentaVid(src,dur,plato){ const L=[['J',plato?'¡Mira, una toma del plató! Ni el realizador lo hace tan bien 🎬':'¡Un vídeo! Venga, dale al play, que lo vemos todos juntos 🍿']];
  if(dur&&dur<6) L.push(['T','¿Ya está? ¡Si ha durado un suspiro! Queremos más 😆']); else if(dur>30) L.push(['R','Qué largo, ¿eh? Lo cortamos un poco y lo metemos en el resumen ✂️']);
  L.push(pick([['M','Jajaja, me ha encantado. ¿Lo grabas otra vez y salgo yo? 💄'],['B','Te compro los derechos del vídeo. 1.000 euros, ni uno más 😏'],['J','Esto lo ponemos en «Lo mejor de Allá tú», que lo sepas ⭐']])); seguido(L); }
X.chat=()=>{ let c=$('#xchat'); if(c) c.remove(); c=el('div','',`<div class="hd"><b>💬 Chat del plató</b> <span class="xnew">🆕 INVENTADO</span><button class="x tbtn">✕</button></div><div class="msgs"></div>
  <div class="bar"><input placeholder="Escribe algo…" maxlength="200"><button class="s tbtn sel">Enviar</button></div>
  <div class="bar"><button class="f tbtn">📸 Foto del plató</button><button class="v tbtn">🎬 Vídeo 4 s</button><button class="u tbtn">📁 Subir foto o vídeo</button><input type="file" accept="image/*,video/*" class="hide"></div>`,document.body); c.id='xchat';
  c.onclick=e=>e.stopPropagation(); $('.x',c).onclick=()=>c.remove(); const inp=$('.bar input',c);
  const send=()=>{ const t=inp.value.trim(); if(!t) return; inp.value=''; addMsg('yo',t); let hit=null; RESP.forEach(x=>{ if(!hit&&x[0].test(t)) hit=x[1]; });
    const L=hit?[pick(hit)]:[pick(FALLBACK)]; if(Math.random()<0.6){ const otro=pick(hit||FALLBACK); if(otro!==L[0]) L.push(otro); } seguido(L); };
  $('.s',c).onclick=send; inp.onkeydown=e=>{ if(e.key==='Enter') send(); };
  $('.f',c).onclick=()=>{ E().R.render(E().S,E().cam); const u=E().R.domElement.toDataURL('image/jpeg',0.8); CH.push({w:'yo',img:u}); pintaChat(); comentaFoto(u,true); };
  $('.v',c).onclick=()=>{ grabar(4,$('.v',c),u=>{ CH.push({w:'yo',vid:u}); pintaChat(); comentaVid(u,4,true); }); };
  const fi=$('input[type=file]',c); $('.u',c).onclick=()=>fi.click();
  fi.onchange=()=>{ const f=fi.files[0]; if(!f) return; const u=URL.createObjectURL(f); if(/^video/.test(f.type)){ CH.push({w:'yo',vid:u}); pintaChat(); const v=document.createElement('video'); v.preload='metadata'; v.onloadedmetadata=()=>comentaVid(u,v.duration,false); v.onerror=()=>comentaVid(u,0,false); v.src=u; }
    else { CH.push({w:'yo',img:u}); pintaChat(); comentaFoto(u,false); } fi.value=''; };
  pintaChat(); if(!CH.length) seguido(INTRO); };
/* botón de chat también durante la partida */
setInterval(()=>{ let b=$('#xchatmini'); if(!b){ b=el('button','',"💬",document.body); b.id='xchatmini'; b.title='Chat del plató'; b.onclick=e=>{ e.stopPropagation(); X.chat(); }; }
  b.style.display=(window.JUEGO&&JUEGO.enPartida()&&!$('#xchat'))?'block':'none'; },700);
/* ---------------- opciones nuevas ---------------- */
X.opciones=(c,U)=>{ c.appendChild(el('h2','',`Novedades ${NEW}`));
  c.appendChild(U.sw('📺 Rótulos de la tele (Telecinco)','tv','#AlláTú arriba a la izquierda, autopromo arriba a la derecha y mosca de Telecinco con MEDIASET infinity abajo. Apagado = como en el DVD'));
  const tv0=el('div','ocustom','<div class="olabel">📺 Logos de los rótulos</div>',c); try{ tv(false); if(TVO) TVO.panel(el('div','',null,tv0)); }catch(e){}
  c.appendChild(U.sw('🎙️ Salir como concursante','casting','Tu personaje del Casting aparece al lado de Jesús y Jesús dice tu nombre'));
  const t=el('div','','',c); t.id='opt-tienda'; };
/* ---------------- tienda de monedas (apagada por defecto) ---------------- */
function tiendaInit(){ if(!window.TiendaMonedas) return; const Jx=()=>window.JUEGO;
  TiendaMonedas.init({id:'allatu',nombre:'¡Allá tú!',colores:{a:'#5a0fa8',a2:'#a23cf0',b:'#ffd23a',b2:'#1a0028'},THREE:()=>E()&&E().T,
   contextos:()=>{ const e=E(); if(!e||!e.S) return []; return [{scene:e.S,plato:e.S,presentador:[e.jes.root],concursantes:FIG?[FIG]:[]}]; },
   enPartida:()=>!!(Jx()&&Jx().enPartida()), menu:{contenedor:'#mcol',boton:'.mbtn'}, opciones:{contenedor:()=>document.getElementById('opt-tienda')},
   items:[
    {id:'at_v_rojo',cat:'vestuario',slot:'presentador',grupo:'Jesús',nombre:'Jersey rojo',desc:'Rojo como el lazo de las cajas',ropa:'#c0102a',precio:500,pop:7},
    {id:'at_v_rosa',cat:'vestuario',slot:'presentador',grupo:'Jesús',nombre:'Jersey rosa plató',desc:'A juego con el suelo',ropa:'#ff5f9a',precio:700,pop:6},
    {id:'at_v_negro',cat:'vestuario',slot:'presentador',grupo:'Jesús',nombre:'Jersey negro de gala',desc:'Para la caja de los 600.000 €',ropa:'#111116',precio:900,pop:8},
    {id:'at_v_oro',cat:'vestuario',slot:'presentador',grupo:'Jesús',nombre:'Jersey dorado',desc:'Brilla más que el logo',ropa:'#e0a010',brillo:0.25,precio:1500,pop:9},
    {id:'at_p_azul',cat:'plato',slot:'plato',nombre:'Plató azul noche',desc:'Azul profundo en luces y paneles',tono:225,precio:1500,pop:5},
    {id:'at_p_oro',cat:'plato',slot:'plato',nombre:'Plató dorado',desc:'Todo en oro',tono:45,sat:1.1,precio:2500,pop:9},
    {id:'at_p_verde',cat:'plato',slot:'plato',nombre:'Plató verde dólar',desc:'Verde billete',tono:130,precio:1800,pop:3},
    {id:'at_rayos',cat:'comodin',nombre:'Rayos X',desc:'Te chiva lo que hay en una caja cerrada (que no es la tuya)',icono:'🔍',precio:300,pop:9,consumible:true,
     usar:()=>{ const P=Jx()&&Jx().P; if(!P) return false; const J=P.find(j=>!j.fin&&!j.cpu); if(!J||J.mia<0) return false; const l=[...Array(20).keys()].filter(i=>!J.abiertas.includes(i)&&i!==J.mia); if(!l.length) return false; const i=pick(l); return '🔍 En la caja '+(i+1)+' hay '+Jx().fmt(J.amts[i]); }},
    {id:'at_amiga',cat:'comodin',nombre:'Llamada amiga',desc:'El banquero sube un 15 % su próxima oferta',icono:'📞',precio:400,pop:7,consumible:true,usar:()=>{ if(!Jx()||!Jx().enPartida()) return false; Jx().boost(); return '📞 El banquero subirá su próxima oferta'; }},
    {id:'at_calc',cat:'comodin',nombre:'Calculadora',desc:'Te dice la media de lo que queda en el panel',icono:'🧮',precio:150,pop:6,consumible:true,
     usar:()=>{ const P=Jx()&&Jx().P; if(!P) return false; const J=P.find(j=>!j.fin&&!j.cpu); if(!J) return false; const q=Jx().quedan(J); return '🧮 Media de lo que queda: '+Jx().fmt(Math.round(q.reduce((a,b)=>a+b,0)/q.length)); }}
   ]}); }
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',tiendaInit); else tiendaInit();
X.figura=figura; X.ponFigura=ponFigura; X.PERSONAJES=PERSONAJES; X.voz=voz; X.salirCapa=salirCapa; X.capa=capa; X.rot=rot; X.sub=sub; X.grabar=grabar;
window.EXTRAS=X;
})();
