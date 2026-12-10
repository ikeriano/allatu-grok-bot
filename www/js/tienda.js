/* Tienda de monedas 🆕 INVENTADO · módulo común para todos los juegos de ikeriano (Grok Bot)
   - Apagada por defecto: interruptor «🪙 Tienda de monedas 🆕 INVENTADO» en Opciones.
   - Las monedas sólo se ganan jugando (aciertos, victorias, programas terminados y bonus diario).
   - Sin dinero real, sin conexión, sin stock limitado: todo se puede comprar las veces que quieras.
   - Se guarda en el móvil (localStorage).  API: window.TiendaMonedas
   Uso: <script src="tienda.js"></script> + <script src="tienda_cfg.js"></script> (que llama a TiendaMonedas.init({...})) */
(function(){
'use strict';
if(window.TiendaMonedas)return;
var CSS="/* Tienda de monedas 🆕 INVENTADO · módulo común (ikeriano · Grok Bot) · diseño original */\n#tm-root{position:fixed;inset:0;z-index:2147483200;display:none;font-family:Arial,Roboto,\"Helvetica Neue\",sans-serif;color:#fff;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}\n#tm-root.on{display:block}\n#tm-root *{box-sizing:border-box}\n#tm-root .tm-bg{position:absolute;inset:0;background:radial-gradient(120% 90% at 85% 0%,var(--tm-a2) 0%,transparent 55%),radial-gradient(90% 80% at 0% 100%,var(--tm-b2) 0%,transparent 60%),linear-gradient(160deg,#0b1030f2,#060818f7)}\n#tm-root .tm-win{position:absolute;inset:0;display:flex;flex-direction:column}\n#tm-root .tm-top{flex:0 0 auto;display:flex;align-items:center;gap:10px;padding:8px 14px;background:linear-gradient(180deg,#ffffff14,#ffffff05);border-bottom:1px solid #ffffff1f}\n#tm-root .tm-x{border:0;border-radius:999px;background:#ffffff1c;color:#fff;font:700 14px Arial;padding:8px 14px;cursor:pointer}\n#tm-root .tm-tit{font:900 clamp(16px,2.6vw,24px) Arial;letter-spacing:.5px;white-space:nowrap}\n#tm-root .tm-nuevo{font:700 10px Arial;background:#ff3d7f;color:#fff;border-radius:6px;padding:2px 6px;margin-left:6px;vertical-align:middle}\n#tm-root .tm-sp{flex:1}\n#tm-root .tm-saldo{display:flex;align-items:center;gap:8px;background:#000a;border:2px solid var(--tm-b);border-radius:999px;padding:4px 14px 4px 4px;font:900 clamp(15px,2.4vw,22px) Arial;min-width:120px}\n#tm-root .tm-saldo.pulse{animation:tmPulse .5s}\n.tm-coin{display:inline-block;width:1.25em;height:1.25em;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff7c0 0 12%,#ffd84a 30%,#e09a00 70%,#a86400 100%);box-shadow:inset 0 0 0 .1em #fff3,inset 0 -.12em 0 #0003,0 1px 3px #0008;position:relative;flex:0 0 auto;vertical-align:-.25em}\n.tm-coin:after{content:\"\";position:absolute;inset:22%;border-radius:50%;border:.08em solid #a8640099}\n#tm-root .tm-saldo .tm-coin{width:28px;height:28px;animation:tmSpin 3s linear infinite}\n#tm-root .tm-body{flex:1;display:flex;min-height:0}\n#tm-root .tm-side{flex:0 0 clamp(120px,19vw,170px);overflow-y:auto;padding:8px 6px;border-right:1px solid #ffffff14;background:#0004}\n#tm-root .tm-tab{display:flex;align-items:center;gap:8px;width:100%;border:0;background:transparent;color:#cfd6ff;font:700 clamp(12px,1.7vw,15px) Arial;text-align:left;padding:9px 10px;border-radius:12px;margin-bottom:4px;cursor:pointer}\n#tm-root .tm-tab i{font-style:normal;font-size:1.25em;width:1.4em;text-align:center}\n#tm-root .tm-tab.sel{background:linear-gradient(90deg,var(--tm-a),var(--tm-a2));color:#fff;box-shadow:0 2px 10px #0006}\n#tm-root .tm-main{flex:1;overflow-y:auto;padding:10px 14px 30px;scroll-behavior:smooth}\n#tm-root .tm-sec{margin:4px 0 16px}\n#tm-root .tm-sech{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:0 0 8px}\n#tm-root .tm-sech h3{margin:0;font:900 clamp(15px,2.2vw,20px) Arial;text-shadow:0 2px 0 #0007}\n#tm-root .tm-chip{font:700 12px Arial;background:#ffffff1a;border-radius:999px;padding:4px 10px;white-space:nowrap}\n#tm-root .tm-chip b{color:var(--tm-b);font-variant-numeric:tabular-nums}\n#tm-root .tm-renov{border:0;border-radius:999px;background:var(--tm-b);color:#1b1300;font:900 12px Arial;padding:5px 12px;cursor:pointer;display:flex;align-items:center;gap:5px}\n#tm-root .tm-renov .tm-coin{width:14px;height:14px}\n#tm-root .tm-row{display:flex;gap:10px;overflow-x:auto;padding-bottom:6px}\n#tm-root .tm-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(clamp(118px,17vw,150px),1fr));gap:10px}\n#tm-root .tm-card{position:relative;flex:0 0 clamp(120px,17vw,150px);background:linear-gradient(180deg,#232a5c,#141838);border:1px solid #ffffff22;border-radius:16px;padding:8px;display:flex;flex-direction:column;gap:5px;box-shadow:0 4px 12px #0006;overflow:hidden}\n#tm-root .tm-card.oferta{background:linear-gradient(180deg,#3a2470,#171338)}\n#tm-root .tm-card.tiene{border-color:#7dffb099}\n#tm-root .tm-card.puesto{border:2px solid #7dffb0;box-shadow:0 0 0 3px #7dffb033,0 4px 12px #0006}\n#tm-root .tm-thumb{height:clamp(62px,10vw,86px);border-radius:12px;background:#0006;display:flex;align-items:center;justify-content:center;overflow:hidden;position:relative}\n#tm-root .tm-thumb svg{height:100%;width:100%}\n#tm-root .tm-thumb .tm-emo{font-size:clamp(34px,5.4vw,46px);filter:drop-shadow(0 3px 4px #0008)}\n#tm-root .tm-nom{font:900 clamp(12px,1.6vw,14px) Arial;line-height:1.15;min-height:2.3em}\n#tm-root .tm-des{font:12px Arial;color:#c9cff5;line-height:1.2;min-height:2.4em}\n#tm-root .tm-dto{position:absolute;top:6px;left:6px;z-index:2;background:#ff3d7f;color:#fff;font:900 11px Arial;border-radius:8px;padding:2px 6px;transform:rotate(-6deg)}\n#tm-root .tm-cnt{position:absolute;top:6px;right:6px;z-index:2;background:#000b;color:#fff;font:900 11px Arial;border-radius:8px;padding:2px 6px}\n#tm-root .tm-buy{margin-top:auto;border:0;border-radius:12px;background:linear-gradient(180deg,#5fe08a,#24a552);color:#05250f;font:900 clamp(13px,1.8vw,15px) Arial;padding:7px 6px;display:flex;align-items:center;justify-content:center;gap:6px;cursor:pointer;box-shadow:0 3px 0 #11622d}\n#tm-root .tm-buy:active{transform:translateY(2px);box-shadow:0 1px 0 #11622d}\n#tm-root .tm-buy .tm-coin{width:16px;height:16px}\n#tm-root .tm-buy s{opacity:.6;font-weight:700;font-size:.85em}\n#tm-root .tm-buy.conf{background:linear-gradient(180deg,#ffd84a,#e09a00);color:#2a1a00;box-shadow:0 3px 0 #8a5a00}\n#tm-root .tm-buy.no{background:linear-gradient(180deg,#5a6080,#3a3f5c);color:#dfe3ff;box-shadow:0 3px 0 #22263a}\n#tm-root .tm-buy.eq{background:linear-gradient(180deg,#4aa8ff,#1d6fd0);color:#fff;box-shadow:0 3px 0 #0f3f7a}\n#tm-root .tm-buy.ok{background:#7dffb0;color:#063018;box-shadow:none}\n#tm-root .tm-mini{display:flex;gap:6px}\n#tm-root .tm-mini button{flex:1;border:0;border-radius:10px;background:#ffffff1c;color:#fff;font:700 11px Arial;padding:5px 4px;cursor:pointer}\n#tm-root .tm-raro{position:relative;display:flex;gap:14px;align-items:center;border-radius:20px;padding:12px 14px;background:linear-gradient(120deg,#2b1052,#5a1f8f 45%,#1a0d3a);border:2px solid transparent;background-clip:padding-box;overflow:hidden}\n#tm-root .tm-raro:before{content:\"\";position:absolute;inset:-2px;z-index:-1;border-radius:22px;background:conic-gradient(from 0deg,#ffd84a,#ff3d7f,#7a5cff,#3af0ff,#ffd84a);animation:tmSpin 6s linear infinite}\n#tm-root .tm-raro .tm-shine{position:absolute;inset:0;background:linear-gradient(105deg,transparent 40%,#ffffff2a 50%,transparent 60%);transform:translateX(-100%);animation:tmShine 3.2s ease-in-out infinite;pointer-events:none}\n#tm-root .tm-raro .tm-thumb{flex:0 0 clamp(110px,18vw,150px);height:clamp(90px,14vw,120px)}\n#tm-root .tm-raro .tm-rinfo{flex:1;min-width:0;display:flex;flex-direction:column;gap:6px}\n#tm-root .tm-raro .tm-rtag{align-self:flex-start;font:900 12px Arial;letter-spacing:2px;background:linear-gradient(90deg,#ffd84a,#ff9a3d);color:#2a1300;border-radius:8px;padding:3px 10px}\n#tm-root .tm-raro .tm-nom{font-size:clamp(16px,2.4vw,22px);min-height:0}\n#tm-root .tm-raro .tm-buy{align-self:flex-start;padding:8px 18px;margin-top:2px}\n#tm-root .tm-vacio{color:#c9cff5;font:14px Arial;padding:16px;text-align:center;background:#ffffff0d;border-radius:14px}\n#tm-root .tm-gana{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:8px}\n#tm-root .tm-gana div{background:#ffffff10;border-radius:12px;padding:8px 10px;font:13px Arial;display:flex;align-items:center;gap:8px}\n#tm-root .tm-gana b{color:var(--tm-b)}\n#tm-root .tm-pie{font:11px Arial;color:#9aa3d9;text-align:center;margin-top:10px}\n/* HUD de monedas durante la partida */\n#tm-hud{position:fixed;top:6px;left:50%;transform:translateX(-50%);z-index:2147483100;display:none;align-items:center;gap:6px;background:#000000a6;border:1.5px solid #ffd84acc;border-radius:999px;padding:3px 12px 3px 4px;font:900 15px Arial;color:#fff;pointer-events:none;text-shadow:0 1px 2px #000}\n#tm-hud.on{display:flex}\n#tm-hud .tm-coin{width:20px;height:20px}\n.tm-plus{position:fixed;z-index:2147483300;font:900 20px Arial;color:#ffe066;text-shadow:0 2px 0 #7a4a00,0 0 8px #000;pointer-events:none;animation:tmPlus 1.3s ease-out forwards;display:flex;align-items:center;gap:4px}\n.tm-plus .tm-coin{width:18px;height:18px}\n.tm-toast{position:fixed;left:50%;bottom:12%;transform:translateX(-50%);z-index:2147483400;background:linear-gradient(90deg,#1b2160f2,#3a1f7af2);border:2px solid #ffd84a;color:#fff;font:900 clamp(14px,2.2vw,18px) Arial;padding:10px 18px;border-radius:16px;box-shadow:0 6px 20px #000a;animation:tmToast 2.6s ease forwards;pointer-events:none;text-align:center;max-width:86vw}\n/* botón de comodines durante la partida */\n#tm-com{position:fixed;left:6px;top:42%;z-index:2147483100;display:none;flex-direction:column;align-items:center;gap:2px;border:2px solid #ffd84a;border-radius:16px;background:#1b2160e6;color:#fff;font:900 11px Arial;padding:6px 7px;cursor:pointer;box-shadow:0 4px 12px #0008}\n#tm-com.on{display:flex}\n#tm-com span{font-size:22px;line-height:1}\n#tm-compan{position:fixed;left:62px;top:30%;z-index:2147483150;display:none;flex-direction:column;gap:6px;background:#0d1236f2;border:2px solid #ffd84a;border-radius:16px;padding:10px;max-width:70vw}\n#tm-compan.on{display:flex}\n#tm-compan button{border:0;border-radius:12px;background:#ffffff1a;color:#fff;font:700 13px Arial;padding:8px 12px;text-align:left;cursor:pointer}\n#tm-compan button b{color:#ffd84a}\n/* efectos de ediciones especiales (sólo CSS, sin geometría) */\n#tm-fx{position:fixed;inset:0;z-index:2147482900;pointer-events:none;overflow:hidden;display:none}\n#tm-fx.on{display:block}\n#tm-fx .tm-nieve{position:absolute;left:0;right:0;top:-100%;height:200%;background-image:radial-gradient(3px 3px at 20px 30px,#fff,transparent),radial-gradient(2px 2px at 90px 120px,#fffd,transparent),radial-gradient(3px 3px at 160px 60px,#fff,transparent),radial-gradient(2px 2px at 230px 170px,#fffc,transparent),radial-gradient(2.5px 2.5px at 300px 90px,#fff,transparent),radial-gradient(2px 2px at 60px 200px,#fffb,transparent);background-size:320px 220px;animation:tmCae 9s linear infinite;opacity:.85;will-change:transform}\n#tm-fx .tm-nieve.b{background-size:260px 260px;animation-duration:14s;opacity:.55}\n#tm-fx .tm-flota{position:absolute;font-size:26px;will-change:transform;animation:tmFlota 7s ease-in-out infinite}\n#tm-fx .tm-marco{position:absolute;inset:0;border:7px solid transparent;border-image:linear-gradient(135deg,#fff3b0,#e0a800,#fff3b0,#a86400,#ffe066) 1;box-shadow:inset 0 0 18px #ffcc3388}\n#tm-fx .tm-guirnalda{position:absolute;left:0;right:0;top:0;height:16px;background:repeating-linear-gradient(90deg,#e8202a 0 18px,#1e9e3a 18px 36px,#ffd84a 36px 54px);mask:radial-gradient(9px 8px at 9px 0,#000 98%,transparent) 0 0/18px 16px;-webkit-mask:radial-gradient(9px 8px at 9px 0,#000 98%,transparent) 0 0/18px 16px;opacity:.95}\n.tm-conf{position:fixed;z-index:2147483300;width:9px;height:14px;border-radius:2px;pointer-events:none;will-change:transform,opacity}\n@keyframes tmSpin{to{transform:rotate(360deg)}}\n@keyframes tmShine{0%,30%{transform:translateX(-100%)}70%,100%{transform:translateX(100%)}}\n@keyframes tmPulse{50%{transform:scale(1.12)}}\n@keyframes tmPlus{0%{transform:translate(-50%,0) scale(.6);opacity:0}15%{transform:translate(-50%,-6px) scale(1.15);opacity:1}100%{transform:translate(-50%,-60px) scale(1);opacity:0}}\n@keyframes tmToast{0%{opacity:0;transform:translate(-50%,20px)}10%,82%{opacity:1;transform:translate(-50%,0)}100%{opacity:0;transform:translate(-50%,-10px)}}\n@keyframes tmCae{to{transform:translateY(50%)}}\n@keyframes tmFlota{0%,100%{transform:translate(0,0) rotate(-8deg)}50%{transform:translate(18px,-22px) rotate(8deg)}}\n/* fila del interruptor en Opciones */\n.tm-optrow .tm-nuevo2{font:700 10px Arial;background:#ff3d7f;color:#fff;border-radius:6px;padding:1px 5px;margin-left:4px}\n@media (max-height:420px){#tm-root .tm-top{padding:5px 10px}#tm-root .tm-main{padding:8px 10px 24px}#tm-root .tm-tab{padding:7px 8px}}\n@media (orientation:portrait){#tm-root .tm-body{flex-direction:column}#tm-root .tm-side{flex:0 0 auto;display:flex;overflow-x:auto;border-right:0;border-bottom:1px solid #ffffff14}#tm-root .tm-tab{width:auto;white-space:nowrap}}\n";
var C=null, ST=null, KEY='', KON='', ON=false, ITEMS=[], BYID={}, TAB='destacado', ui={}, lastInput=0, boost=0;
var DEF_GANA={acierto:10,victoria:100,programa:150,diario:250,racha:50};
function $(s,r){return (r||document).querySelector(s);}
function h(tag,cls,html){var e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e;}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function fmt(n){return Math.round(n).toLocaleString('es-ES');}
function hoy(d){d=d||new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2);}
function coin(){return '<i class="tm-coin"></i>';}
function load(){try{ST=JSON.parse(localStorage.getItem(KEY)||'null');}catch(e){ST=null;}
  ST=Object.assign({v:1,m:0,tot:0,p:{},eq:{},dia:'',racha:0,ren:{d:'',n:0},usos:{}},ST||{});}
function save(){try{localStorage.setItem(KEY,JSON.stringify(ST));}catch(e){}}
function isOn(){try{return localStorage.getItem(KON)==='1';}catch(e){return false;}}
/* ---------- sonidos sintetizados (sin archivos) ---------- */
var AC=null;
function beep(seq){try{if(C.sonido===false)return;AC=AC||new (window.AudioContext||window.webkitAudioContext)();var t=AC.currentTime;
  seq.forEach(function(s){var o=AC.createOscillator(),g=AC.createGain();o.type=s[3]||'sine';o.frequency.value=s[0];g.gain.setValueAtTime(0,t+s[1]);g.gain.linearRampToValueAtTime(.16,t+s[1]+.01);g.gain.exponentialRampToValueAtTime(.001,t+s[1]+s[2]);o.connect(g);g.connect(AC.destination);o.start(t+s[1]);o.stop(t+s[1]+s[2]+.02);});}catch(e){}}
var SND={moneda:function(){beep([[1568,0,.12],[2093,.07,.22]]);},compra:function(){beep([[784,0,.1,'triangle'],[1047,.08,.1,'triangle'],[1568,.16,.3,'triangle'],[2093,.2,.35]]);},
  no:function(){beep([[220,0,.18,'square'],[180,.12,.2,'square']]);},tap:function(){beep([[1200,0,.05]]);}};
/* ---------- monedas ---------- */
function setSaldo(){var t=fmt(ST.m);if(ui.saldo)ui.saldo.textContent=t;if(ui.hudN)ui.hudN.textContent=t;
  document.querySelectorAll('.tm-menu-saldo').forEach(function(e){e.textContent=t;});}
function plus(n,x,y){var e=h('div','tm-plus','+'+fmt(n)+' '+coin());e.style.left=(x==null?innerWidth/2:x)+'px';e.style.top=(y==null?44:y)+'px';document.body.appendChild(e);setTimeout(function(){e.remove();},1400);}
function toast(t,ms){var e=h('div','tm-toast',t);if(ms)e.style.animationDuration=ms+'ms';document.body.appendChild(e);setTimeout(function(){e.remove();},(ms||2600)+100);}
var lastG={};
function ganar(n,motivo,opt){if(!ON||!n)return 0;opt=opt||{};var now=Date.now();
  if(!opt.libre){var k=motivo||'x',gap=(C.antiRepeticion&&C.antiRepeticion[k])||(k==='acierto'?1200:8000);if(lastG[k]&&now-lastG[k]<gap)return 0;lastG[k]=now;}
  if(boost>now)n*=2;ST.m+=n;ST.tot+=n;save();setSaldo();SND.moneda();
  if(ui.hud&&!opt.mudo){ui.hud.classList.add('on');plus(n,innerWidth/2,40);}
  emit('ganar',{n:n,motivo:motivo});
  if(motivo==='acierto'&&tieneExtra('confeti'))confeti(18);
  if(motivo==='victoria'&&tieneExtra('lluvia'))lluvia();
  return n;}
var EV={};function on(ev,f){(EV[ev]=EV[ev]||[]).push(f);}function emit(ev,d){(EV[ev]||[]).forEach(function(f){try{f(d);}catch(e){}});}
function evento(tipo){if(!ON)return;var g=Object.assign({},DEF_GANA,C.ganancias||{});
  var now=Date.now();
  if(tipo==='acierto'){if(C.exigirToque!==false&&now-lastInput>6000)return; /* sólo cuenta si has respondido tú */
    if(ganar(g.acierto,'acierto'))lastAc=now;return;}
  /* victorias y programas sólo cuentan si de verdad has jugado (algún acierto tuyo hace poco) */
  if(tipo==='victoria'&&now-lastAc>6*60000)return;
  if(tipo==='programa'&&now-lastAc>25*60000)return;
  if(g[tipo])ganar(g[tipo],tipo);}
var lastAc=0;
function bonusDiario(){if(!ON)return;var d=hoy();if(ST.dia===d)return;var ay=hoy(new Date(Date.now()-864e5));
  ST.racha=(ST.dia===ay)?Math.min(7,(ST.racha||0)+1):1;ST.dia=d;var g=Object.assign({},DEF_GANA,C.ganancias||{});var n=g.diario+(ST.racha-1)*g.racha;
  ST.m+=n;ST.tot+=n;save();setSaldo();SND.compra();
  toast('🎁 Bonus diario: +'+fmt(n)+' '+coin()+(ST.racha>1?'<br><small>🔥 Racha de '+ST.racha+' días</small>':''),3200);}
/* ---------- catálogo ---------- */
var CATS=[['destacado','⭐','Destacado'],['vestuario','👔','Vestuario'],['plato','🏟️','Platós'],['comodin','🃏','Comodines'],['edicion','🎄','Ediciones especiales'],['extra','✨','Extras del programa'],['mio','🎒','Mis cosas'],['ganar','🪙','Cómo ganar monedas']];
function precio(it){return it.precio;}
function tiene(id){return (ST.p[id]||0)>0;}
function equipado(slot){return ST.eq[slot]||null;}
function slotDe(it){return it.slot||it.cat;}
function tieneExtra(efecto){for(var s in ST.eq){var it=BYID[ST.eq[s]];if(it&&it.efecto===efecto)return true;}return false;}
function seed(s){var x=0;for(var i=0;i<s.length;i++)x=(x*31+s.charCodeAt(i))|0;return function(){x=(x*1103515245+12345)&0x7fffffff;return x/0x7fffffff;};}
function ofertas(){var d=hoy();if(ST.ren.d!==d){ST.ren={d:d,n:0};}var r=seed(C.id+d+'#'+ST.ren.n);
  var pool=ITEMS.filter(function(it){return !it.raro&&(it.consumible||!tiene(it.id));});if(pool.length<4)pool=ITEMS.filter(function(it){return !it.raro;});
  var out=[],used={};for(var k=0;k<60&&out.length<4&&out.length<pool.length;k++){var it=pool[Math.floor(r()*pool.length)];if(used[it.id])continue;used[it.id]=1;out.push({it:it,dto:[20,25,30,40,50][Math.floor(r()*5)]});}
  var rp=ITEMS.filter(function(it){return it.raro;});var raro=rp.length?rp[Math.floor(r()*rp.length)]:null;return {lista:out,raro:raro};}
function precioOferta(id){var o=ofertas();for(var i=0;i<o.lista.length;i++)if(o.lista[i].it.id===id)return Math.round(o.lista[i].it.precio*(100-o.lista[i].dto)/100/5)*5;return null;}
function finDia(){var n=new Date();var m=new Date(n.getFullYear(),n.getMonth(),n.getDate()+1);return m-n;}
function hms(ms){var s=Math.max(0,Math.floor(ms/1000));return ('0'+Math.floor(s/3600)).slice(-2)+':'+('0'+Math.floor(s%3600/60)).slice(-2)+':'+('0'+s%60).slice(-2);}
/* ---------- miniaturas (SVG original) ---------- */
function svgTraje(c,a,cam){a=a||'#c8102e';cam=cam||'#f4f4f4';return '<svg viewBox="0 0 100 80"><defs><linearGradient id="g'+c.slice(1)+'" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".25"/><stop offset="1" stop-color="#000" stop-opacity=".25"/></linearGradient></defs>'+
  '<path d="M22 78 L26 30 Q30 16 44 12 L50 22 L56 12 Q70 16 74 30 L78 78 Z" fill="'+c+'"/><path d="M22 78 L26 30 Q30 16 44 12 L50 22 L56 12 Q70 16 74 30 L78 78 Z" fill="url(#g'+c.slice(1)+')"/>'+
  '<path d="M44 12 L50 22 L56 12 L54 10 L46 10Z" fill="'+cam+'"/><path d="M44 12 L50 40 L56 12 L50 22Z" fill="'+cam+'"/><path d="M48.5 22 L51.5 22 L53 44 L50 49 L47 44Z" fill="'+a+'"/>'+
  '<path d="M44 12 L40 34 L50 40Z" fill="#0003"/><path d="M56 12 L60 34 L50 40Z" fill="#0002"/><circle cx="50" cy="56" r="1.8" fill="#0006"/><circle cx="50" cy="64" r="1.8" fill="#0006"/></svg>';}
function svgPlato(h1,h2){var a='hsl('+h1+',85%,55%)',b='hsl('+(h2==null?h1+40:h2)+',85%,60%)';return '<svg viewBox="0 0 100 70"><rect width="100" height="70" fill="hsl('+h1+',45%,12%)"/>'+
  '<path d="M10 70 Q50 18 90 70" fill="none" stroke="'+a+'" stroke-width="4"/><path d="M22 70 Q50 30 78 70" fill="none" stroke="'+b+'" stroke-width="3"/>'+
  '<path d="M0 0 L22 60 L30 60 Z" fill="'+b+'" opacity=".25"/><path d="M100 0 L78 60 L70 60 Z" fill="'+a+'" opacity=".25"/>'+
  '<ellipse cx="50" cy="64" rx="34" ry="6" fill="'+a+'" opacity=".55"/><rect x="40" y="46" width="20" height="14" rx="3" fill="#fff" opacity=".85"/><rect x="43" y="49" width="14" height="3" fill="'+a+'"/></svg>';}
function thumb(it){if(it.thumb)return it.thumb;var bg=it.fondo||'';
  if(it.cat==='vestuario'&&it.ropa)return svgTraje(it.ropa,it.acento,it.camisa);
  if(it.cat==='plato'&&it.tono!=null)return svgPlato(it.tono,it.tono2);
  return '<div style="position:absolute;inset:0;background:'+(bg||'linear-gradient(135deg,var(--tm-a),var(--tm-b2))')+'"></div><span class="tm-emo" style="position:relative">'+(it.icono||'🎁')+'</span>';}
/* ---------- UI de la tienda ---------- */
function build(){if(ui.root)return;var st=h('style');st.id='tm-css';st.textContent=CSS;document.head.appendChild(st);
  var r=h('div','');r.id='tm-root';r.style.setProperty('--tm-a',C.colores.a);r.style.setProperty('--tm-a2',C.colores.a2||C.colores.a);r.style.setProperty('--tm-b',C.colores.b);r.style.setProperty('--tm-b2',C.colores.b2||C.colores.a);
  r.innerHTML='<div class="tm-bg"></div><div class="tm-win"><div class="tm-top"><button class="tm-x" id="tm-x">← Volver</button><div class="tm-tit">🪙 Tienda de monedas<span class="tm-nuevo">🆕 INVENTADO</span></div><div class="tm-sp"></div><div class="tm-saldo" id="tm-saldo">'+coin()+'<span id="tm-saldo-n">0</span></div></div><div class="tm-body"><div class="tm-side" id="tm-side"></div><div class="tm-main" id="tm-main"></div></div></div>';
  ['pointerdown','touchstart','mousedown','keydown','click','wheel'].forEach(function(n){r.addEventListener(n,function(e){e.stopPropagation();},false);});
  document.body.appendChild(r);ui.root=r;ui.main=$('#tm-main',r);ui.side=$('#tm-side',r);ui.saldo=$('#tm-saldo-n',r);ui.saldoBox=$('#tm-saldo',r);
  $('#tm-x',r).onclick=cerrar;
  CATS.forEach(function(c){var b=h('button','tm-tab','<i>'+c[1]+'</i>'+c[2]);b.dataset.t=c[0];b.onclick=function(){SND.tap();TAB=c[0];pinta();};ui.side.appendChild(b);});
  var hud=h('div','');hud.id='tm-hud';hud.innerHTML=coin()+'<span id="tm-hud-n">0</span>';document.body.appendChild(hud);ui.hud=hud;ui.hudN=$('#tm-hud-n',hud);
  var fx=h('div','');fx.id='tm-fx';document.body.appendChild(fx);ui.fx=fx;
  var cb=h('button','');cb.id='tm-com';cb.innerHTML='<span>🃏</span>Comodines';cb.addEventListener('pointerdown',function(e){e.stopPropagation();});cb.onclick=function(e){e.stopPropagation();panelComodines();};document.body.appendChild(cb);ui.com=cb;
  var cp=h('div','');cp.id='tm-compan';cp.addEventListener('pointerdown',function(e){e.stopPropagation();});document.body.appendChild(cp);ui.compan=cp;
  setSaldo();}
function card(it,o){o=o||{};var n=ST.p[it.id]||0,slot=slotDe(it),eq=!it.consumible&&ST.eq[slot]===it.id;var pr=o.oferta?precioOferta(it.id):null;var p=pr!=null?pr:it.precio;
  var c=h('div','tm-card'+(o.oferta?' oferta':'')+(n&&!it.consumible?' tiene':'')+(eq?' puesto':''));
  c.innerHTML=(o.dto?'<div class="tm-dto">-'+o.dto+'%</div>':'')+(it.consumible&&n?'<div class="tm-cnt">Tienes '+n+'</div>':'')+'<div class="tm-thumb">'+thumb(it)+'</div><div class="tm-nom">'+esc(it.nombre)+'</div><div class="tm-des">'+esc(it.desc||'')+'</div>';
  var b=h('button','tm-buy');
  if(!it.consumible&&n){if(eq){b.className='tm-buy ok';b.textContent='✓ Puesto';b.onclick=function(){quitar(slot);};b.title='Toca para quitarlo';}else{b.className='tm-buy eq';b.textContent='Ponérmelo';b.onclick=function(){equipar(it.id);};}}
  else{b.innerHTML=coin()+fmt(p)+(pr!=null?' <s>'+fmt(it.precio)+'</s>':'');if(ST.m<p)b.classList.add('no');b.onclick=function(){comprarBtn(it,p,b);};}
  c.appendChild(b);
  if(!it.consumible&&n&&C.verEnPlato!==false&&it.cat!=='comodin'){var m=h('div','tm-mini');var v=h('button','','👁 Ver en el plató');v.onclick=function(){if(!eq)equipar(it.id,true);verPlato(it);};m.appendChild(v);c.appendChild(m);}
  return c;}
var conf=null;
function comprarBtn(it,p,b){if(ST.m<p){SND.no();toast('Te faltan '+fmt(p-ST.m)+' '+coin()+'<br><small>Gana más jugando: aciertos, victorias y programas completos</small>');return;}
  if(conf!==b){if(conf&&conf.isConnected)pinta();conf=b;b.className='tm-buy conf';b.innerHTML='¿Comprar? '+coin()+fmt(p);SND.tap();setTimeout(function(){if(conf===b&&b.isConnected){conf=null;pinta();}},3500);return;}
  conf=null;comprar(it.id,p);}
function comprar(id,p){var it=BYID[id];if(!it)return false;if(p==null)p=precioOferta(id);if(p==null)p=it.precio;if(ST.m<p)return false;
  ST.m-=p;ST.p[id]=(ST.p[id]||0)+1;save();setSaldo();SND.compra();if(ui.saldoBox){ui.saldoBox.classList.remove('pulse');void ui.saldoBox.offsetWidth;ui.saldoBox.classList.add('pulse');}
  confeti(14);emit('compra',{id:id,precio:p});
  if(!it.consumible){equipar(id,true);toast('¡Comprado! '+esc(it.nombre)+'<br><small>Ya está puesto en el juego ✓</small>');}else toast('¡Comprado! '+esc(it.nombre)+' · tienes '+ST.p[id]);
  pinta();return true;}
function equipar(id,mudo){var it=BYID[id];if(!it||!tiene(id))return;ST.eq[slotDe(it)]=id;save();aplicarTodo(true);if(!mudo){SND.tap();toast('✓ '+esc(it.nombre)+' puesto');}pinta();}
function quitar(slot){delete ST.eq[slot];save();aplicarTodo(true);SND.tap();toast('Quitado · vuelve el original');pinta();}
function sec(t,extra){var s=h('div','tm-sec');var hd=h('div','tm-sech','<h3>'+t+'</h3>');if(extra)extra.forEach(function(x){hd.appendChild(x);});s.appendChild(hd);return s;}
var tmr=null;
function pinta(){if(!ui.main)return;conf=null;ui.side.querySelectorAll('.tm-tab').forEach(function(b){b.classList.toggle('sel',b.dataset.t===TAB);});var M=ui.main;M.innerHTML='';
  if(TAB==='destacado'){var of=ofertas();
    var chip=h('span','tm-chip','⏳ Se renuevan en <b id="tm-cd">'+hms(finDia())+'</b>');var cost=(C.renovar||100);var rb=h('button','tm-renov','🔄 Renovar ya · '+coin()+cost);
    rb.onclick=function(){if(ST.m<cost){SND.no();toast('Te faltan '+fmt(cost-ST.m)+' '+coin());return;}ST.m-=cost;ST.ren.n++;save();setSaldo();SND.compra();toast('🔄 ¡Ofertas nuevas!');pinta();};
    var s1=sec('🔥 Ofertas del día',[chip,rb]);var row=h('div','tm-row');of.lista.forEach(function(o){row.appendChild(card(o.it,{oferta:1,dto:o.dto}));});s1.appendChild(row);M.appendChild(s1);
    if(of.raro){var it=of.raro,n=ST.p[it.id]||0,eq=ST.eq[slotDe(it)]===it.id;var s2=sec('💎 Raro');var rr=h('div','tm-raro');
      rr.innerHTML='<div class="tm-shine"></div><div class="tm-thumb">'+thumb(it)+'</div><div class="tm-rinfo"><span class="tm-rtag">✦ RARO ✦</span><div class="tm-nom">'+esc(it.nombre)+'</div><div class="tm-des">'+esc(it.desc||'')+'</div></div>';
      var bb=h('button','tm-buy');if(n&&!it.consumible){bb.className=eq?'tm-buy ok':'tm-buy eq';bb.textContent=eq?'✓ Puesto':'Ponérmelo';bb.onclick=function(){eq?quitar(slotDe(it)):equipar(it.id);};}else{bb.innerHTML=coin()+fmt(it.precio);if(ST.m<it.precio)bb.classList.add('no');bb.onclick=function(){comprarBtn(it,it.precio,bb);};}
      $('.tm-rinfo',rr).appendChild(bb);s2.appendChild(rr);M.appendChild(s2);}
    var s3=sec('🏆 Lo más vendido');var g=h('div','tm-grid');ITEMS.filter(function(i){return !i.raro;}).sort(function(a,b){return (b.pop||0)-(a.pop||0);}).slice(0,8).forEach(function(i){g.appendChild(card(i));});s3.appendChild(g);M.appendChild(s3);
    M.appendChild(h('div','tm-pie','Sin dinero real · sin límite de compras · todo se gana jugando · 🆕 INVENTADO'));
    clearInterval(tmr);tmr=setInterval(function(){var e=$('#tm-cd');if(!e){clearInterval(tmr);return;}var ms=finDia();e.textContent=hms(ms);if(ms<1000)setTimeout(pinta,1200);},1000);}
  else if(TAB==='mio'){var mine=ITEMS.filter(function(i){return tiene(i.id);});var s=sec('🎒 Mis cosas');if(!mine.length)s.appendChild(h('div','tm-vacio','Aún no has comprado nada. ¡Juega para ganar monedas!'));else{var g2=h('div','tm-grid');mine.forEach(function(i){g2.appendChild(card(i));});s.appendChild(g2);}M.appendChild(s);}
  else if(TAB==='ganar'){var gg=Object.assign({},DEF_GANA,C.ganancias||{});var s4=sec('🪙 Cómo ganar monedas');var gd=h('div','tm-gana');
    gd.innerHTML='<div>✅ Cada acierto <b>+'+gg.acierto+'</b></div><div>🏆 Ganar una partida <b>+'+gg.victoria+'</b></div><div>📺 Terminar un programa <b>+'+gg.programa+'</b></div><div>🎁 Bonus diario <b>+'+gg.diario+'</b></div><div>🔥 Racha de días <b>+'+gg.racha+'/día</b> (hasta 7)</div><div>📈 Llevas ganadas <b>'+fmt(ST.tot)+'</b></div>';
    s4.appendChild(gd);s4.appendChild(h('div','tm-pie','Las monedas no se compran con dinero: esto no es Google Play 😉'));M.appendChild(s4);}
  else{var cat=CATS.filter(function(c){return c[0]===TAB;})[0];var list=ITEMS.filter(function(i){return i.cat===TAB;});var s5=sec(cat[1]+' '+cat[2]);
    var grupos={};list.forEach(function(i){var gk=i.grupo||'';(grupos[gk]=grupos[gk]||[]).push(i);});
    Object.keys(grupos).forEach(function(gk){if(gk)s5.appendChild(h('div','tm-chip',esc(gk))).style.cssText='display:inline-block;margin:4px 0 8px';var g3=h('div','tm-grid');grupos[gk].forEach(function(i){g3.appendChild(card(i));});s5.appendChild(g3);});
    if(!list.length)s5.appendChild(h('div','tm-vacio','Pronto habrá más cosas aquí.'));M.appendChild(s5);}
  M.scrollTop=0;}
function abrir(tab){if(!ON)return;build();TAB=tab||TAB||'destacado';ui.root.classList.add('on');ui.hud.classList.remove('on');pinta();emit('abrir');try{C.alAbrir&&C.alAbrir();}catch(e){}}
function cerrar(){if(!ui.root)return;ui.root.classList.remove('on');clearInterval(tmr);emit('cerrar');try{C.alCerrar&&C.alCerrar();}catch(e){}refrescaMenu();}
function verPlato(it){ui.root.classList.remove('on');try{C.verEnPlato&&typeof C.verEnPlato==='function'&&C.verEnPlato(it);}catch(e){}
  var b=h('div','tm-toast','👁 Así queda: '+esc(it.nombre));b.style.animationDuration='4200ms';document.body.appendChild(b);
  setTimeout(function(){b.remove();if(ON){ui.root.classList.add('on');pinta();}},4300);}
/* ---------- comodines ---------- */
function comodinesUsables(){return ITEMS.filter(function(i){return i.cat==='comodin'&&i.usar&&(ST.p[i.id]||0)>0;});}
function panelComodines(){var p=ui.compan;if(p.classList.contains('on')){p.classList.remove('on');return;}p.innerHTML='';
  var l=comodinesUsables();if(!l.length){p.appendChild(h('div','','No tienes comodines. ¡Cómpralos en la tienda!'));}
  l.forEach(function(i){var b=h('button','',(i.icono||'🃏')+' '+esc(i.nombre)+' <b>×'+ST.p[i.id]+'</b>');b.onclick=function(){usar(i.id);p.classList.remove('on');};p.appendChild(b);});
  p.classList.add('on');}
function usar(id){var it=BYID[id];if(!it||!(ST.p[id]>0))return false;var r=false;try{r=it.usar(API);}catch(e){r=false;}
  if(r===false||r==null){toast('Ahora no se puede usar '+esc(it.nombre));return false;}
  ST.p[id]--;ST.usos[id]=(ST.usos[id]||0)+1;save();SND.compra();if(typeof r==='string')toast(r,3600);else toast((it.icono||'🃏')+' '+esc(it.nombre)+' · te quedan '+ST.p[id]);return true;}
function consumir(id){if(!(ST.p[id]>0))return false;ST.p[id]--;ST.usos[id]=(ST.usos[id]||0)+1;save();return true;}
/* ---------- aplicar en el plató (three.js) ---------- */
function hsl(c){var o={};c.getHSL(o);return o;}
function esPiel(c){var o=hsl(c);var hd=o.h*360;return hd>=8&&hd<=42&&o.s>.2&&o.s<.8&&o.l>.45&&o.l<.88;}
function tocaMat(mesh,cache){var u=mesh.userData;if(!u.tmMat){u.tmMat=mesh.material;}var orig=u.tmMat;if(Array.isArray(orig))return null;
  if(mesh.material===orig){var k=orig.uuid;var cl=cache&&cache[k];if(!cl){cl=orig.clone();cl.userData=Object.assign({},orig.userData,{tmClone:1});if(cache)cache[k]=cl;}mesh.material=cl;}
  return mesh.material;}
function restaura(root){if(!root)return;root.traverse(function(m){var u=m.userData;if(u&&u.tmMat){if(m.material!==u.tmMat){m.material=u.tmMat;}delete u.tmMat;}if(u&&u.tmAdd){u.tmAdd.forEach(function(a){a.parent&&a.parent.remove(a);a.traverse&&a.traverse(function(q){q.geometry&&q.geometry.dispose&&q.geometry.dispose();});});delete u.tmAdd;}});
  if(root.userData&&root.userData.tmUni){root.userData.tmUni.forEach(function(x){x[0].copy(x[1]);});delete root.userData.tmUni;}}
function analizaRopa(g){if(!g)return null;if(g.userData.tmRopa)return g.userData.tmRopa;var THREE=C.THREE&&C.THREE();if(!THREE)return null;
  g.updateMatrixWorld(true);var B=new THREE.Box3().setFromObject(g);var H=B.max.y-B.min.y||1;var pesos={},b=new THREE.Box3(),sz=new THREE.Vector3(),ce=new THREE.Vector3();
  g.traverse(function(m){if(!m.isMesh||!m.visible||Array.isArray(m.material))return;var mat=m.userData.tmMat||m.material;if(!mat.color||mat.map)return;if(esPiel(mat.color))return;
    b.setFromObject(m);b.getSize(sz);b.getCenter(ce);var hy=(ce.y-B.min.y)/H;var w=sz.x*sz.y+sz.y*sz.z+sz.x*sz.z;var hex=mat.color.getHex();
    var zona=hy>.84?'cabeza':hy>.46?'torso':'piernas';var k=zona+':'+hex;pesos[k]=(pesos[k]||0)+w;});
  var best=null,bw=0,sec=null,sw=0,pant=null,pw=0;for(var k in pesos){var z=k.split(':')[0],hx=+k.split(':')[1];if(z==='torso'&&pesos[k]>bw){sec=best;sw=bw;best=hx;bw=pesos[k];}else if(z==='torso'&&pesos[k]>sw){sec=hx;sw=pesos[k];}if(z==='piernas'&&pesos[k]>pw){pant=hx;pw=pesos[k];}}
  var r={ropa:best,acento:null,pantalon:pant};
  /* acento = el color más saturado del torso que no sea la ropa (corbata, pañuelo…) */
  var sat=0;for(var k2 in pesos){var z2=k2.split(':')[0],hx2=+k2.split(':')[1];if(z2!=='torso'||hx2===best)continue;var cc=new THREE.Color(hx2);var o=hsl(cc);if(o.s>sat&&o.s>.35){sat=o.s;r.acento=hx2;}}
  g.userData.tmRopa=r;return r;}
function vestir(g,it,cache){if(!g||!it)return;var info=it.ropaDe?it.ropaDe(g):analizaRopa(g);if(!info||info.ropa==null)return;
  g.traverse(function(m){if(!m.isMesh)return;var mat=m.userData.tmMat||m.material;if(!mat||Array.isArray(mat)||!mat.color||mat.map)return;var hx=mat.color.getHex();
    var nuevo=null;if(hx===info.ropa)nuevo=it.ropa;else if(it.acento&&hx===info.acento)nuevo=it.acento;else if(it.pantalon&&hx===info.pantalon)nuevo=it.pantalon;
    if(nuevo){var cl=tocaMat(m,cache);if(cl){cl.color.set(nuevo);if(it.brillo&&cl.emissive){cl.emissive.set(nuevo);cl.emissiveIntensity=it.brillo;}}}});}
function tonoPlato(root,it,excluir){if(!root||!it)return;var THREE=C.THREE&&C.THREE();var cache={};var ex=new Set();(excluir||[]).forEach(function(g){g&&g.traverse&&g.traverse(function(q){ex.add(q);});});
  var tonos=it.tonos||[it.tono];var mapH=function(hd){if(tonos.length===1)return tonos[0];return tonos[Math.floor(((hd%360)+360)%360/ (360/tonos.length))%tonos.length];};
  var setH=function(col){var o=hsl(col);if(o.s<.16)return false;var nh=mapH(o.h*360);col.setHSL(nh/360,Math.min(1,o.s*(it.sat||1)),Math.min(1,o.l*(it.luz||1)));return true;};
  root.traverse(function(m){if(ex.has(m))return;
    if(m.isMesh||m.isPoints||m.isLine||m.isSprite){var mat=m.userData.tmMat||m.material;if(!mat||Array.isArray(mat))return;
      if(mat.uniforms){for(var u in mat.uniforms){var v=mat.uniforms[u]&&mat.uniforms[u].value;if(v&&v.isColor){root.userData.tmUni=root.userData.tmUni||[];if(!v.userData){}var sv=root.userData.tmUni.filter(function(x){return x[0]===v;})[0];if(!sv)root.userData.tmUni.push([v,v.clone()]);setH(v);}}return;}
      if(!mat.color)return;var test=mat.color.clone();var tieneE=mat.emissive&&hsl(mat.emissive).s>.16&&mat.emissive.getHex()!==0;if(!setH(test)&&!tieneE&&!mat.map)return;
      if(mat.map&&!it.texturas){if(!tieneE&&hsl(mat.color).s<.16)return;}
      var cl=tocaMat(m,cache);if(!cl)return;if(cl.userData.tmTon)return;cl.userData.tmTon=1;setH(cl.color);if(cl.emissive)setH(cl.emissive);}
    else if(m.isLight&&m.color){root.userData.tmUni=root.userData.tmUni||[];if(!root.userData.tmUni.some(function(x){return x[0]===m.color;}))root.userData.tmUni.push([m.color,m.color.clone()]);setH(m.color);}});}
function gorro(g,tipo,cabeza){var THREE=C.THREE&&C.THREE();if(!THREE||!g)return;var head=cabeza||g.head||g;g.updateMatrixWorld(true);
  var B=new THREE.Box3().setFromObject(head);if(head===g){var BB=B.clone();B.min.y=BB.max.y-(BB.max.y-BB.min.y)*.14;}var top=new THREE.Vector3((B.min.x+B.max.x)/2,B.max.y,(B.min.z+B.max.z)/2);var wd=Math.max(.12,Math.min(B.max.x-B.min.x,B.max.z-B.min.z));
  var hat=new THREE.Group();var M=function(c){return new THREE.MeshLambertMaterial({color:c});};
  if(tipo==='navidad'){var cone=new THREE.Mesh(new THREE.ConeGeometry(wd*.55,wd*1.1,10,1,true),M(0xd8202a));cone.position.y=wd*.5;cone.rotation.z=-.35;cone.position.x=wd*.12;
    var brim=new THREE.Mesh(new THREE.TorusGeometry(wd*.5,wd*.12,5,12),M(0xffffff));brim.rotation.x=Math.PI/2;var pom=new THREE.Mesh(new THREE.SphereGeometry(wd*.14,8,6),M(0xffffff));pom.position.set(wd*.33,wd*.98,0);hat.add(cone,brim,pom);}
  else if(tipo==='bruja'){var c2=new THREE.Mesh(new THREE.ConeGeometry(wd*.45,wd*1.3,10),M(0x2a1840));c2.position.y=wd*.62;c2.rotation.z=.18;var ala=new THREE.Mesh(new THREE.CylinderGeometry(wd*.9,wd*.9,wd*.05,14),M(0x2a1840));var cinta=new THREE.Mesh(new THREE.CylinderGeometry(wd*.47,wd*.47,wd*.12,10,1,true),M(0xff8a00));cinta.position.y=wd*.08;hat.add(c2,ala,cinta);}
  else if(tipo==='corona'){var cr=new THREE.Mesh(new THREE.CylinderGeometry(wd*.5,wd*.46,wd*.32,10,1,true),new THREE.MeshLambertMaterial({color:0xffc928,emissive:0x5a3a00,side:THREE.DoubleSide}));cr.position.y=wd*.12;hat.add(cr);
    for(var i=0;i<5;i++){var a=i/5*Math.PI*2;var p=new THREE.Mesh(new THREE.ConeGeometry(wd*.09,wd*.22,4),M(0xffc928));p.position.set(Math.cos(a)*wd*.48,wd*.38,Math.sin(a)*wd*.48);hat.add(p);var gm=new THREE.Mesh(new THREE.SphereGeometry(wd*.05,6,4),M([0xe0103a,0x1e7cff,0x22c060][i%3]));gm.position.set(Math.cos(a)*wd*.5,wd*.14,Math.sin(a)*wd*.5);hat.add(gm);}}
  else if(tipo==='verano'){var c3=new THREE.Mesh(new THREE.CylinderGeometry(wd*.42,wd*.48,wd*.34,12),M(0xf2d27a));c3.position.y=wd*.16;var a3=new THREE.Mesh(new THREE.CylinderGeometry(wd*1.0,wd*1.0,wd*.04,16),M(0xf2d27a));var b3=new THREE.Mesh(new THREE.CylinderGeometry(wd*.485,wd*.485,wd*.1,12,1,true),M(0x1e90ff));b3.position.y=wd*.06;hat.add(c3,a3,b3);}
  else if(tipo==='cuernos'){[-1,1].forEach(function(s){var hn=new THREE.Mesh(new THREE.ConeGeometry(wd*.09,wd*.32,6),new THREE.MeshLambertMaterial({color:0xe0102a,emissive:0x400000}));hn.position.set(s*wd*.26,wd*.05,0);hn.rotation.z=-s*.35;hat.add(hn);});}
  else if(tipo==='fiesta'){var c4=new THREE.Mesh(new THREE.ConeGeometry(wd*.3,wd*.8,10),M(0x7a3cff));c4.position.y=wd*.4;var p4=new THREE.Mesh(new THREE.SphereGeometry(wd*.09,6,4),M(0xffd84a));p4.position.y=wd*.82;hat.add(c4,p4);}
  hat.traverse(function(q){q.castShadow=false;q.receiveShadow=false;});
  head.updateMatrixWorld(true);var inv=new THREE.Matrix4().copy(head.matrixWorld).invert();var lp=top.clone().applyMatrix4(inv);var ws=new THREE.Vector3();head.getWorldScale(ws);
  hat.position.copy(lp);hat.position.y-=wd*.1/ (ws.y||1);hat.scale.set(1/(ws.x||1),1/(ws.y||1),1/(ws.z||1));head.add(hat);(g.userData.tmAdd=g.userData.tmAdd||[]).push(hat);}
function fx(it){var f=ui.fx;if(!f)return;f.innerHTML='';var any=false;
  for(var s in ST.eq){var e=BYID[ST.eq[s]];if(!e||!e.overlay)continue;any=true;var ov=e.overlay;
    if(ov==='nieve'){f.appendChild(h('div','tm-nieve'));f.appendChild(h('div','tm-nieve b'));}
    if(ov==='guirnalda'||ov==='navidad'){f.appendChild(h('div','tm-guirnalda'));if(ov==='navidad'){f.appendChild(h('div','tm-nieve'));}}
    if(ov==='marco')f.appendChild(h('div','tm-marco'));
    var emo={halloween:['🦇','🎃','🦇','👻'],sanvalentin:['💖','💕','💘','💗'],carnaval:['🎭','🎉','🎊','🎭'],verano:['🌞','🏖️','🍉','🌴'],fiesta:['🎉','✨','🎊','🥳']}[ov];
    if(emo)emo.forEach(function(x,i){var sp=h('span','tm-flota',x);sp.style.left=[4,88,10,82][i]+'%';sp.style.top=[16,20,70,66][i]+'%';sp.style.animationDelay=(-i*1.7)+'s';sp.style.opacity='.85';f.appendChild(sp);});}
  f.classList.toggle('on',any&&ON&&!(C.fxSoloEnPlato&&!C.fxSoloEnPlato()));}
function confeti(n){if(!ON)return;var cols=['#ffd84a','#ff3d7f','#3af0ff','#7dffb0','#7a5cff','#fff'];for(var i=0;i<n;i++){(function(){var e=h('div','tm-conf');e.style.background=cols[i%cols.length];var x=innerWidth*(.3+Math.random()*.4),y=innerHeight*.35;e.style.left=x+'px';e.style.top=y+'px';document.body.appendChild(e);
  var dx=(Math.random()-.5)*innerWidth*.7,dy=-(80+Math.random()*160),rot=Math.random()*720;var t0=performance.now();var an=e.animate([{transform:'translate(0,0) rotate(0)',opacity:1},{transform:'translate('+dx*.6+'px,'+dy+'px) rotate('+rot/2+'deg)',opacity:1,offset:.35},{transform:'translate('+dx+'px,'+(innerHeight*.6)+'px) rotate('+rot+'deg)',opacity:0}],{duration:1400+Math.random()*500,easing:'cubic-bezier(.2,.6,.4,1)'});an.onfinish=function(){e.remove();};})();}}
function lluvia(){for(var i=0;i<16;i++){(function(i){var e=h('div','tm-conf');e.style.width=e.style.height='18px';e.style.borderRadius='50%';e.style.background='radial-gradient(circle at 35% 30%,#fff7c0 0 12%,#ffd84a 30%,#e09a00 70%,#a86400)';e.style.left=(Math.random()*innerWidth)+'px';e.style.top='-20px';document.body.appendChild(e);
  var an=e.animate([{transform:'translateY(0)'},{transform:'translateY('+(innerHeight+40)+'px) rotate(540deg)'}],{duration:1600+Math.random()*900,delay:i*70,easing:'ease-in'});an.onfinish=function(){e.remove();};})(i);}}
var firma='';
function aplicarTodo(forzar){if(!C)return;var ctxs=[];try{ctxs=(C.contextos&&C.contextos())||[];}catch(e){ctxs=[];}
  var sig=JSON.stringify(ON?ST.eq:{})+'|'+ctxs.map(function(c){return [c.scene&&c.scene.uuid,(c.presentador||[]).map(function(g){return g&&g.uuid;}).join(','),(c.concursantes||[]).map(function(g){return g&&g.uuid;}).join(','),c.extra||''].join('/');}).join(';');
  if(!forzar&&sig===firma)return;firma=sig;
  ctxs.forEach(function(cx){[cx.plato||cx.scene].concat(cx.presentador||[],cx.concursantes||[]).forEach(function(g){restaura(g);});if(cx.scene&&cx.plato&&cx.scene!==cx.plato)restaura(cx.scene);
    if(!ON)return;var cache={};var chars=(cx.presentador||[]).concat(cx.concursantes||[]);
    var ed=BYID[ST.eq.edicion],pl=BYID[ST.eq.plato];var tema=ed&&ed.tonos?ed:pl;if(tema)tonoPlato(cx.plato||cx.scene,tema,chars.concat(cx.excluir||[]));
    var vp=BYID[ST.eq.presentador];(cx.presentador||[]).forEach(function(g){if(vp)vestir(g,vp,cache);});
    var vc=BYID[ST.eq.concursantes];(cx.concursantes||[]).forEach(function(g){if(vc)vestir(g,vc,{});});
    var gor=ed&&ed.gorro?ed.gorro:null;var acc=BYID[ST.eq.cabeza];if(acc&&acc.gorro)gor=acc.gorro;
    if(gor)(cx.presentador||[]).forEach(function(g,i){try{gorro(g,gor,cx.cabezas&&cx.cabezas[i]);}catch(e){}});
    for(var s in ST.eq){var it=BYID[ST.eq[s]];if(it&&it.aplicar){try{it.aplicar(cx,API);}catch(e){}}}});
  fx();try{C.alAplicar&&C.alAplicar(ON?ST.eq:{},API);}catch(e){}}
/* ---------- integración con el menú y Opciones del juego ---------- */
function txt(e){return (e.innerText||e.textContent||'').replace(/\s+/g,' ').trim();}
function refrescaMenu(){document.querySelectorAll('.tm-menu-btn').forEach(function(b){b.style.display=ON?'':'none';});setSaldo();}
function menuBtn(){var m=C.menu||{};var col=typeof m.contenedor==='function'?m.contenedor():$(m.contenedor||'.mbox .col');if(!col||!col.isConnected)return;
  if(m.esPrincipal&&!m.esPrincipal(col))return;if(col.querySelector('.tm-menu-btn'))return;
  var btns=[].slice.call(col.querySelectorAll(m.boton||'.mbtn'));if(btns.length<2)return;
  var ref=btns.filter(function(b){return /opciones|ajustes/i.test(txt(b));})[0];if(!ref&&m.exigirOpciones!==false)return;
  var tpl=(m.plantilla&&m.plantilla(col))||ref||btns[btns.length-1];var b=tpl.cloneNode(true);b.removeAttribute('id');b.removeAttribute('data-go');b.removeAttribute('onclick');b.classList.remove('y','sel');if(!m.oro)b.classList.remove('gold');b.classList.add('tm-menu-btn');
  var ic=b.querySelector('.ic,.em,i,.icon');var sm=b.querySelector('small');var sub=m.sub?m.sub('<b class="tm-menu-saldo">'+fmt(ST.m)+'</b>'):'Tienes <b class="tm-menu-saldo">'+fmt(ST.m)+'</b> monedas · vestuario, platós, comodines y ediciones especiales';
  if(ic){ic.textContent='🪙';var host=sm?sm.parentNode:ic.parentNode;var tnode=null;for(var i=0;i<host.childNodes.length;i++){var n=host.childNodes[i];if(n.nodeType===3&&n.textContent.trim()){tnode=n;break;}}
    if(tnode)tnode.textContent='Tienda de monedas 🆕 INVENTADO';else if(sm)sm.insertAdjacentText('beforebegin','Tienda de monedas 🆕 INVENTADO');
    if(sm)sm.innerHTML=sub;}
  else b.innerHTML=(m.html?m.html(sub):'<span class="ic">🪙</span><div>Tienda de monedas 🆕 INVENTADO<small>'+sub+'</small></div>');
  if(!sm&&ic){var s2=document.createElement('small');s2.innerHTML=sub;(ic.nextElementSibling||b).appendChild(s2);}
  var go=function(e){if(e){e.stopPropagation();e.preventDefault&&e.preventDefault();}SND.tap();abrir('destacado');};
  b.addEventListener('pointerdown',function(e){e.stopPropagation();},true);b.addEventListener('mousedown',function(e){e.stopPropagation();},true);b.onclick=go;b.style.display=ON?'':'none';
  var pos=m.antesDe?m.antesDe(col):ref;if(pos&&pos.parentNode)pos.parentNode.insertBefore(b,pos);else col.appendChild(b);}
function optRow(){var o=C.opciones||{};var cont=typeof o.contenedor==='function'?o.contenedor():null;
  if(!cont){var cands=[].slice.call(document.querySelectorAll(o.selector||'.col'));cont=cands.filter(function(c){if(!c.isConnected||c.closest('#tm-root'))return false;var hh=c.querySelector('h1,h2,h3');return c.querySelectorAll('.orow').length>=2&&(!hh||/opciones|ajustes/i.test(txt(hh)));})[0];}
  if(!cont||cont.querySelector('#tm-optrow'))return;
  var sel=cont.querySelector('.tbtn.sel')?'sel':(cont.querySelector('.tbtn.on')?'on':(o.claseSel||'sel'));
  var r=document.createElement('div');r.className='orow tm-optrow';r.id='tm-optrow';
  r.innerHTML='<label>🪙 Tienda de monedas <span class="tm-nuevo2">🆕 INVENTADO</span><br><small style="opacity:.75;font-weight:400">Gana monedas jugando y cómpralo todo sin pagar: vestuario, platós, comodines… (No = como el original)</small></label><button class="tbtn" id="tm-opt-b"></button>';
  var b=r.querySelector('button');var paint=function(){b.className='tbtn'+(ON?' '+sel:'');b.textContent=ON?'Sí':'No';};paint();
  b.addEventListener('pointerdown',function(e){e.stopPropagation();},true);
  b.onclick=function(e){e.stopPropagation();setOn(!ON);paint();if(ON)toast('🪙 Tienda de monedas activada<br><small>La tienes en el menú principal</small>');};
  var rows=cont.querySelectorAll('.orow');var anchor=o.despuesDe?o.despuesDe(cont):rows[rows.length-1];if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(r,anchor.nextSibling);else cont.appendChild(r);}
function setOn(v){ON=!!v;try{localStorage.setItem(KON,ON?'1':'0');}catch(e){}if(ON){build();instalarHooks();bonusDiario();}else{if(ui.hud)ui.hud.classList.remove('on');if(ui.com)ui.com.classList.remove('on');}aplicarTodo(true);refrescaMenu();emit('onoff',ON);}
var hooked=false;
function instalarHooks(){if(hooked)return;hooked=true;
  ['pointerdown','keydown','touchstart'].forEach(function(n){addEventListener(n,function(e){if(e.isTrusted!==false)lastInput=Date.now();},true);});
  /* sonidos del juego → monedas (genérico: el juego reproduce 'acierto', 'ok', 'gana'…) */
  if(C.sonidos){var P=HTMLMediaElement.prototype,op=P.play;P.play=function(){try{if(ON){var s=this.currentSrc||this.src||'';for(var k in C.sonidos){if(C.sonidos[k].test(s)){evento(k);break;}}}}catch(e){}return op.apply(this,arguments);};}
  try{C.hooks&&C.hooks(API);}catch(e){console.warn('TIENDA hooks',e);}}
function defPartida(){var m=document.getElementById('menu');if(!m)return false;return m.classList.contains('hidden')||getComputedStyle(m).display==='none';}
function bucle(){try{if(ON){menuBtn();aplicarTodo(false);var jug=C.enPartida?!!C.enPartida():defPartida();var abierta=ui.root&&ui.root.classList.contains('on');
    if(ui.hud)ui.hud.classList.toggle('on',!abierta&&(jug||!!(C.hudSiempre&&C.hudSiempre())));
    if(ui.com){var vis=jug&&!abierta&&comodinesUsables().length>0;ui.com.classList.toggle('on',vis);if(!vis)ui.compan.classList.remove('on');}
    if(ui.fx)ui.fx.classList.toggle('on',ui.fx.childNodes.length>0&&!abierta);}
  else menuBtn();optRow();}catch(e){}}
var API={init:init,abrir:abrir,cerrar:cerrar,ganar:ganar,evento:evento,saldo:function(){return ST?ST.m:0;},tiene:tiene,equipado:equipado,consumir:consumir,usar:usar,comprar:comprar,equipar:equipar,quitar:quitar,
  activa:function(){return ON;},activar:setOn,on:on,toast:toast,confeti:confeti,aplicar:function(){aplicarTodo(true);},estado:function(){return ST;},items:function(){return ITEMS;},
  util:{restaura:restaura,vestir:vestir,tonoPlato:tonoPlato,gorro:gorro,analizaRopa:analizaRopa,hoy:hoy},boost:function(min){boost=Date.now()+min*60000;},cfg:function(){return C;}};
function init(cfg){C=Object.assign({colores:{a:'#1d4fd8',b:'#ffd23a'}},cfg||{});KEY='tm_'+C.id;KON='tm_'+C.id+'_on';load();
  ITEMS=(C.items||[]).concat(C.comunes===false?[]:comunes(C));BYID={};ITEMS.forEach(function(i){BYID[i.id]=i;});
  ON=isOn();if(location.hash.indexOf('tienda=1')>=0&&!ON){ON=true;}
  var start=function(){build();if(ON){instalarHooks();}setInterval(bucle,700);bucle();if(ON)setTimeout(bonusDiario,1500);
    if(/tienda=abrir/.test(location.hash))setTimeout(function(){abrir();},800);};
  if(document.body)start();else document.addEventListener('DOMContentLoaded',start);return API;}
/* catálogo común (todos los juegos): ediciones especiales y extras que funcionan en cualquier plató */
function comunes(c){var L=[
  {id:'ed_navidad',cat:'edicion',slot:'edicion',nombre:'Edición Navidad',desc:'Plató en rojo y verde, nieve, guirnalda y gorro de Papá Noel para el presentador',icono:'🎄',precio:2400,pop:9,tonos:[0,130],sat:1.05,overlay:'navidad',gorro:'navidad',fondo:'linear-gradient(135deg,#b3121f,#0e6b2c)'},
  {id:'ed_halloween',cat:'edicion',slot:'edicion',nombre:'Edición Halloween',desc:'Plató naranja y morado, murciélagos y sombrero de bruja',icono:'🎃',precio:2400,pop:8,tonos:[28,275],sat:1.1,luz:.85,overlay:'halloween',gorro:'bruja',fondo:'linear-gradient(135deg,#ff7a00,#4a1a7a)'},
  {id:'ed_sanvalentin',cat:'edicion',slot:'edicion',nombre:'Edición San Valentín',desc:'Todo en rosa y rojo con corazones flotando',icono:'💘',precio:1800,pop:4,tonos:[335,355],overlay:'sanvalentin',fondo:'linear-gradient(135deg,#ff4f9a,#b3002d)'},
  {id:'ed_carnaval',cat:'edicion',slot:'edicion',nombre:'Edición Carnaval',desc:'Colores de fiesta, máscaras y gorro de fiesta',icono:'🎭',precio:2000,pop:5,tonos:[50,190,300],sat:1.15,overlay:'carnaval',gorro:'fiesta',fondo:'linear-gradient(135deg,#ffd23a,#00b4d8,#c03cff)'},
  {id:'ed_verano',cat:'edicion',slot:'edicion',nombre:'Edición Verano',desc:'Plató turquesa y amarillo, sol, playa y sombrero de paja',icono:'🏖️',precio:2000,pop:6,tonos:[185,48],overlay:'verano',gorro:'verano',fondo:'linear-gradient(135deg,#00c2d1,#ffd23a)'},
  {id:'ed_nochevieja',cat:'edicion',slot:'edicion',nombre:'Edición Nochevieja',desc:'Dorado y morado para despedir el año, con gorro de fiesta',icono:'🥂',precio:2600,pop:7,tonos:[45,270],sat:1.1,overlay:'fiesta',gorro:'fiesta',fondo:'linear-gradient(135deg,#ffcf40,#3a1a6a)'},
  {id:'ex_confeti',cat:'extra',slot:'extra_acierto',nombre:'Confeti en cada acierto',desc:'Cada vez que aciertas sale una lluvia de confeti',icono:'🎊',precio:900,pop:8,efecto:'confeti'},
  {id:'ex_lluvia',cat:'extra',slot:'extra_victoria',nombre:'Lluvia de monedas al ganar',desc:'Cuando ganas una partida caen monedas por la pantalla',icono:'🌧️',precio:1100,pop:6,efecto:'lluvia'},
  {id:'ex_marco',cat:'extra',slot:'extra_marco',nombre:'Marco de tele dorado',desc:'Un marco dorado alrededor de la pantalla, como en las galas',icono:'🖼️',precio:700,pop:3,overlay:'marco'},
  {id:'ex_corona',cat:'extra',slot:'cabeza',nombre:'Corona de campeón',desc:'El presentador lleva una corona dorada',icono:'👑',precio:5000,raro:true,gorro:'corona',fondo:'linear-gradient(135deg,#ffd84a,#a86400)'},
  {id:'ex_cuernos',cat:'extra',slot:'cabeza',nombre:'Cuernos de diablillo',desc:'Dos cuernecitos rojos para el presentador',icono:'😈',precio:6000,raro:true,gorro:'cuernos',fondo:'linear-gradient(135deg,#ff3d3d,#3a0010)'},
  {id:'co_doble',cat:'comodin',nombre:'Monedas dobles (10 min)',desc:'Durante 10 minutos ganas el doble de monedas',icono:'✖️2',precio:400,pop:7,consumible:true,usar:function(T){T.boost(10);return '✖️2 ¡Monedas dobles durante 10 minutos!';}}
 ];return L;}
window.TiendaMonedas=API;
})();
