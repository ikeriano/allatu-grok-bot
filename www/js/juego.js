'use strict';
// ¡Allá tú! · El juego v1.0 — mecánica de la edición en DVD: 20 cajas, 6 rondas de 3 cajas, ofertas del banquero por teléfono, cambio final, 1 o 2 jugadores.
const $=s=>document.querySelector(s);
const OPC=Object.assign({musica:true,musVol:0.55,sfx:true,sfxVol:0.85,voz:true,vozVel:'normal',subs:false,rapido:false,pista:false,nombre1:'Jugador 1',nombre2:'Jugador 2'},JSON.parse(localStorage.getItem('allatu_opc')||'{}'));
const QS=new URLSearchParams(location.search), AUTO=QS.get('auto'), TX=window.TX;
const AMS=[0.1,0.5,1,5,30,50,100,300,600,900,1500,3000,6000,12000,24000,30000,60000,120000,240000,600000];
const fmt=v=>(v<1?v.toFixed(2).replace('.',','):String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g,'.'))+' €';
const modo=m=>{ const g=$('#game'); g.classList.toggle('ver3d',m=='3d'); g.classList.toggle('oferta',m=='oferta'); };
const E3=()=>window.ESC||{camara(){},caja(){},abre(){},apaga(){},mia(){},reset(){},panel(){},telefono(){},habla(){},fiesta(){}};
const para=n=>QS.get('para')===n?new Promise(()=>{}):Promise.resolve();
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
let ABORT=0; const chk=g=>{ if(g!==ABORT) throw 'abort'; };
// sonido
const sfxA=new Audio(); function efecto(n){ if(!OPC.sfx) return; sfxA.src='audio/sfx/'+n+'.mp3'; sfxA.volume=OPC.sfxVol; sfxA.play().catch(()=>{}); }
const vz=new Audio();
function habla(id,extra){ const t=TX[id]||extra||''; const sb=$('#sub'); if(OPC.subs||!OPC.voz){ sb.innerHTML='<b>Jesús:</b> '+t; sb.style.display='block'; }
  return new Promise(r=>{ const fin=()=>{ E3().habla(false); sb.style.display='none'; r(); };
    if(!OPC.voz||AUTO){ setTimeout(fin,AUTO?60:Math.max(1600,t.length*55)); return; }
    vz.onended=vz.onerror=fin; vz.src='audio/voz/'+id+'.mp3'; vz.playbackRate=OPC.vozVel=='rapida'?1.2:1; E3().habla(true); vz.play().catch(fin); }); }
const pick=a=>a[Math.floor(Math.random()*a.length)];
function tap(){ return new Promise(r=>{ const t=$('#tap'); t.style.display='block'; t.onclick=e=>{ e.stopPropagation(); t.style.display='none'; r(); }; if(AUTO) setTimeout(t.onclick.bind(null,{stopPropagation(){}}),50); }); }
function msg(h){ $('#msg').innerHTML=h||''; }
// animación real del DVD al abrir una caja (vid/abrir.mp4: 20 animaciones de 5,376 s, de 0,10 € a 600.000 €)
const vid=$('#vid');
function animDVD(k){ return new Promise(r=>{ if(OPC.rapido||AUTO){ setTimeout(r,AUTO?50:1300); return; }
  let done=false; const fin=()=>{ if(done) return; done=true; vid.pause(); vid.style.display='none'; vid.ontimeupdate=null; r(); };
  vid.style.display='block'; try{ vid.currentTime=k*5.376+0.05; }catch(e){} vid.ontimeupdate=()=>{ if(vid.currentTime>=k*5.376+5.25) fin(); };
  vid.play().catch(()=>setTimeout(fin,1500)); setTimeout(fin,6500); vid.onclick=fin; }); }
// estado de cada jugador
function nuevo(n){ const a=AMS.slice().sort(()=>Math.random()-.5); return {n,amts:a,mia:-1,abiertas:[],vendido:null,final:null,cambio:false,ofertas:[],fin:false}; }
const quedan=J=>J.amts.filter((v,i)=>!J.abiertas.includes(i));
function oferta(J,r){ const q=quedan(J), m=q.reduce((a,b)=>a+b,0)/q.length, f=[0.13,0.22,0.34,0.48,0.62][r]||0.7; const v=m*f*(0.9+Math.random()*0.2);
  const O=window.OFERTAS; let best=O[0]; for(const o of O) if(Math.abs(o-v)<Math.abs(best-v)) best=o; return best; }
// pantalla
function pintaPanel(J,of){ const L=$('#panel .L'), R=$('#panel .R'); L.innerHTML=''; R.innerHTML=''; const q=J?quedan(J):AMS;
  AMS.forEach((v,k)=>{ const d=document.createElement('div'); d.className='am'+(q.includes(v)?'':' fuera'); d.textContent=fmt(v); (k<10?L:R).appendChild(d); });
  E3().panel(J?q:null,of); }
function pintaCajas(J,modo,cb){ const c=$('#cajas'); c.innerHTML='';
  for(let i=0;i<20;i++){ const b=document.createElement('button'); b.className='cj'; const ab=J.abiertas.includes(i);
    if(i===J.mia) b.classList.add('mia'); if(ab){ const v=J.amts[i]; b.classList.add('abierta',v>=1500?'alta':'baja'); b.textContent=fmt(v); } else b.textContent=i+1;
    b.onclick=e=>{ e.stopPropagation(); if(ab||(modo=='abrir'&&i===J.mia)||!cb) return; cb(i); }; c.appendChild(b); } }
function nombre(J){ return J.n==1?OPC.nombre1:OPC.nombre2; }
function cabe(J,t){ $('#ronda').textContent=t; $('#mia').textContent=J.mia>=0?'Tu caja: '+(J.mia+1):''; const tu=$('#turno'); if(DOS){ tu.classList.remove('hide'); tu.textContent=nombre(J); } else tu.classList.add('hide'); }
function sync3D(J){ const e=E3(); e.reset(); J.abiertas.forEach(i=>e.apaga(i)); e.mia(J.mia,true); pintaPanel(J); }
let DOS=false;
const elige=(J,modo)=>new Promise(r=>{ pintaCajas(J,modo,i=>r(i)); if(AUTO){ const libres=[...Array(20).keys()].filter(i=>!J.abiertas.includes(i)&&i!==J.mia); setTimeout(()=>r(libres[0]),40); } });
async function eligeMia(J,g){ modo(''); sync3D(J); cabe(J,'Elige tu caja'); E3().camara('cajas');
  await habla(DOS?'elige_j'+J.n:'elige_solo'); chk(g); pintaCajas(J,'mia',()=>{}); await para('elegir');
  const i=await elige(J,'mia'); chk(g); J.mia=i; E3().mia(i,true); E3().caja(i); pintaCajas(J,'ver'); cabe(J,'Tu caja: la '+(i+1));
  await habla('caja_'+(i+1)); chk(g); }
async function abreTres(J,r,g){ modo(''); sync3D(J); cabe(J,'Ronda '+(r+1)+' · Abre 3 cajas'); E3().camara('cajas');
  if(r>0) await habla(DOS?'ronda_j'+J.n+'_'+Math.min(5,r-1+(J.n-1)%2):'ronda_'+((r-1)%7)); chk(g);
  for(let k=0;k<3;k++){ cabe(J,'Ronda '+(r+1)+' · Abre '+(3-k)+(3-k==1?' caja':' cajas'));
    const i=await elige(J,'abrir'); chk(g); J.abiertas.push(i); const v=J.amts[i], idx=AMS.indexOf(v);
    E3().caja(i); E3().abre(i,v); efecto('abre_'+String(idx).padStart(2,'0')); await animDVD(idx); chk(g);
    pintaCajas(J,'ver'); pintaPanel(J); msg(`<div>${fmt(v)}</div><small>Caja ${i+1}</small>`); if(r==1&&k==1) await para('abrir'); await sleep(AUTO?30:1100); msg(''); E3().apaga(i); chk(g); } }
let banI=Math.floor(Math.random()*30);
async function banquero(J,r,g){ const of=oferta(J,r); J.ofertas.push(of); cabe(J,'Llama el banquero');
  const b=banI++%window.NBAN; modo('3d'); E3().camara('jesus'); await habla('ban_'+b+'_a'); chk(g);
  E3().telefono(true); E3().camara('telefono'); if(r==1&&QS.get('para')==='telefono'){ await sleep(2500); await para('telefono'); } await habla('ban_'+b+'_b'); chk(g); E3().telefono(false);
  E3().camara('jesus'); await habla('ban_'+b+'_c'); chk(g);
  modo('oferta'); E3().camara('panel'); efecto('oferta'); pintaPanel(J,of); await sleep(AUTO?30:900);
  const o=$('#oferta'); o.innerHTML=`<div class="pill ofr">${fmt(of)}</div>`+(OPC.pista?`<div class="mtext" style="font-size:12px">Media de lo que queda: ${fmt(Math.round(quedan(J).reduce((a,b)=>a+b,0)/quedan(J).length))}</div>`:''); o.classList.remove('hide');
  $('#panel').style.zIndex=15; await habla('of_'+of,fmt(of)); chk(g); await habla('vendes'); chk(g);
  const d=await new Promise(res=>{ const v=document.createElement('button'); v.className='pill'; v.textContent='VENDER'; const n=document.createElement('button'); n.className='pill no'; n.textContent='NO VENDER';
    v.onclick=e=>{ e.stopPropagation(); res(true); }; n.onclick=e=>{ e.stopPropagation(); res(false); }; o.append(v,n); if(r==2&&QS.get('para')==='banquero') return; if(AUTO) setTimeout(()=>res(AUTO==='vende'),40); });
  o.classList.add('hide'); o.innerHTML=''; pintaPanel(J); modo(''); chk(g);
  if(d){ J.vendido=of; J.fin=true; await habla(DOS?'acepta_j'+J.n:'acepta'); chk(g); await revela(J,g); if(DOS) await habla('espera_j'+J.n); } return d; }
async function revela(J,g){ modo(''); const v=J.amts[J.mia], idx=AMS.indexOf(v); E3().caja(J.mia); E3().abre(J.mia,v); efecto('abre_'+String(idx).padStart(2,'0')); await animDVD(idx); chk(g);
  msg(`<div>${fmt(v)}</div><small>Había en tu caja (${J.mia+1})</small>`); await sleep(AUTO?30:1600); msg(''); }
async function finalCambio(J,g){ cabe(J,'¿Te quedas tu caja o la cambias?'); const otra=[...Array(20).keys()].find(i=>!J.abiertas.includes(i)&&i!==J.mia);
  modo('oferta'); E3().camara('jesus'); await habla('dos'); chk(g); await habla(DOS?'cambio_j'+J.n:'cambio'); chk(g);
  const o=$('#oferta'); o.classList.remove('hide'); $('#panel').style.zIndex=15;
  const c=await new Promise(res=>{ const a=document.createElement('button'); a.className='pill'; a.textContent='ME QUEDO MI CAJA ('+(J.mia+1)+')'; const b=document.createElement('button'); b.className='pill no'; b.textContent='CAMBIO POR LA '+(otra+1);
    a.onclick=e=>{ e.stopPropagation(); res(false); }; b.onclick=e=>{ e.stopPropagation(); res(true); }; o.append(a,b); if(QS.get('para')==='cambio') return; if(AUTO) setTimeout(()=>res(false),40); });
  o.innerHTML=''; o.classList.add('hide'); modo(''); chk(g);
  const vieja=J.mia; if(c){ J.cambio=true; J.mia=otra; } await habla(c?'cambia':'quedo'); chk(g); J.otra=J.amts[c?vieja:otra];
  await habla('final'); chk(g); await revela(J,g); J.final=J.amts[J.mia]; J.fin=true; }
function frase(J){ if(J.vendido!=null){ const v=J.amts[J.mia]; return J.vendido>v?(J.vendido<v*1.3?'fpoco':pick(['fexc','fneg','fsudar'])):'fnodeb'; }
  const v=J.final; if(v===600000) return 'f600'; if(J.cambio) return v>J.otra?'fafort':pick(['fcambio_mal','fvaya']);
  if(v>J.otra) return v>=60000?'fcampeon':'fmas'; return v<100?pick(['fmala','fsuerte']):'fasi'; }
const gana=J=>J.vendido!=null?J.vendido:J.final;
async function partida(dos){ const g=++ABORT; DOS=dos; $('#menu').classList.add('hide'); $('#game').classList.remove('hide'); window.musMenu&&musMenu(false); E3().fiesta(false); msg('');
  const P=dos?[nuevo(1),nuevo(2)]:[nuevo(1)]; window.__P=P;
  try{ modo('3d'); E3().camara('jesus'); E3().gesto('senala'); pintaPanel(null); await habla('bienv'); chk(g);
    for(const J of P) await eligeMia(J,g);
    for(let r=0;r<6;r++) for(const J of P){ if(J.fin) continue; await abreTres(J,r,g);
      if(r<5) await banquero(J,r,g); else await finalCambio(J,g); }
    for(const J of P){ sync3D(J); }
    let res=''; for(const J of P){ res+=`<small>${dos?nombre(J)+': ':''}${J.vendido!=null?'Vendiste tu caja por':'Te llevas'} <b style="color:#ffe600">${fmt(gana(J))}</b> · en tu caja había ${fmt(J.amts[J.mia])}</small>`; }
    modo('3d'); if(!dos){ E3().gesto('aplaude'); await habla(frase(P[0])); chk(g); msg('<div>'+fmt(gana(P[0]))+'</div>'+res); E3().camara('jesus'); await habla('adios'); }
    else { E3().camara('jesus'); await habla('ganador'); chk(g); const w=gana(P[0])>=gana(P[1])?P[0]:P[1]; msg(`<div>¡Gana ${nombre(w)}!</div>`+res); await habla('gana_j'+w.n); chk(g); await habla('adios2'); }
    chk(g); await para('final'); await tap(); chk(g); salir(); }
  catch(e){ if(e!=='abort') console.error(e); } }
function salir(){ ABORT++; vz.pause(); vid.pause(); vid.style.display='none'; msg(''); $('#sub').style.display='none'; $('#tap').style.display='none'; $('#oferta').classList.add('hide'); modo('');
  $('#game').classList.add('hide'); $('#menu').classList.remove('hide'); E3().reset(); E3().telefono(false); E3().fiesta(true); E3().camara('menu'); window.MENU&&MENU.ir('main'); }
$('#bSalir').onclick=e=>{ e.stopPropagation(); salir(); };
window.JUEGO={partida,salir};
