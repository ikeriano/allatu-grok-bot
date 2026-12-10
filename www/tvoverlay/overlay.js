/* TVOverlay 1.0: rótulos de TV reutilizables (hashtag, mosca, logo pequeño, calificación por edad, autopromoción rotativa)
   y su pantalla de opciones para elegir los logos. Autónomo: no necesita nada más que logos.js y la carpeta logos/.
   Uso: ver LEEME.md */
(function(){
const CSS=`#tvov{position:fixed;inset:0;pointer-events:none;z-index:30;display:none}
#tvov.on{display:block}
#tvov .hash{position:absolute;left:1.3vw;top:1.6vh;font:600 2.3vh Arial,Helvetica,sans-serif;color:#fff;text-shadow:0 0 3px #0008;letter-spacing:.02em}
#tvov .mosca{position:absolute;right:2.2vw;bottom:3.4vh;height:4.6vh;max-width:9vh;object-fit:contain;opacity:.78}
#tvov .mosca.blanca,#tvov .inf.blanca{filter:brightness(0) invert(1)}
#tvov .inf{position:absolute;right:1.2vw;bottom:.6vh;height:2.1vh;opacity:.7}
#tvov .tp{position:absolute;left:1.3vw;top:10.5vh;height:4.2vh;transition:opacity .6s}
#tvov .promo{position:absolute;right:1.3vw;top:1.2vh;width:15vh;text-align:center;color:#fff;font:700 1.75vh Arial,Helvetica,sans-serif;line-height:1.3;text-shadow:0 0 3px #000c;transition:opacity .5s}
#tvov .promo img{max-width:13vh;max-height:7vh;display:block;margin:0 auto .5vh;filter:drop-shadow(0 0 2px #000a)}
#tvov .promo .tl{font:900 2.6vh Arial Black,Arial;line-height:1;margin-bottom:.5vh;color:#ffd23a;-webkit-text-stroke:1px #600}
.tvov-panel .slot h3{margin:8px 0 2px;font:800 17px sans-serif;color:#ffd23a}
.tvov-panel .lgrid{display:flex;flex-wrap:wrap;gap:6px;margin:4px 0 10px}
.tvov-panel .lgrid button{width:74px;height:52px;border-radius:10px;border:3px solid #ffffff30;background:#30364a;padding:3px;cursor:pointer;color:#fff;font:700 11px sans-serif}
.tvov-panel .lgrid button img{max-width:100%;max-height:100%;object-fit:contain}
.tvov-panel .lgrid button.sel{border-color:#ffd23a;box-shadow:0 0 8px #ffd23a}
.tvov-panel .row{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:6px 0;color:#fff;font:700 15px sans-serif}
.tvov-panel .row button{font:800 14px sans-serif;border-radius:10px;border:2px solid #ffd23a;background:#30364a;color:#fff;padding:6px 14px;cursor:pointer}
.tvov-panel .row button.sel{background:#ffd23a;color:#222}`;
// Valores por defecto = fotograma real de la emisión de Rueda la letra (Telecinco)
const DEF={on:true,mosca:'39',blanca:true,inf:'24',promo:'20',tp:'09',tpOn:true,logo:'propio'};
const T={cfg:null,opts:null,promoI:0,iv:null,tpT:null};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
T.lista=()=>window.LOGOS||[];
T.logoUrl=id=>{if(!id||id==='no'||id==='propio')return null;const l=T.lista().find(x=>x.id===id);return l?T.cfg.base+'logos/'+l.f:null;};
T.guardar=()=>localStorage.setItem(T.cfg.storageKey,JSON.stringify(T.opts));
T.init=cfg=>{T.cfg=Object.assign({base:'tvoverlay/',hashtag:'#Programa',numero:1,promos:[],defaults:{},storageKey:'tvoverlay',speed:1,rotacion:20000,tpMs:30000},cfg);
  T.opts=Object.assign({},DEF,T.cfg.defaults,JSON.parse(localStorage.getItem(T.cfg.storageKey)||'{}'));
  const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
  const d=document.createElement('div');d.id='tvov';d.innerHTML='<div class="hash"></div><div class="promo"></div><img class="tp" alt=""><img class="mosca" alt=""><img class="inf" alt="">';document.body.appendChild(d);T.el=d;return T;};
function promoSrc(p){if(p.logo==='@promo')return T.logoUrl(T.opts.promo);if(p.logo&&/^\d+$/.test(p.logo))return T.logoUrl(p.logo);return p.logo?T.cfg.base+p.logo:null;}
function pinta(){const ps=T.cfg.promos;if(!ps.length){T.el.querySelector('.promo').innerHTML='';return;}const p=ps[T.promoI%ps.length];const s=promoSrc(p);
  T.el.querySelector('.promo').innerHTML=(s?`<img src="${s}" alt="">`:`<div class="tl">${esc(p.titulo)}</div>`)+p.lineas.map(esc).join('<br>');}
const img=(sel,id,extra)=>{const e=T.el.querySelector(sel);const u=T.logoUrl(id);e.style.display=u&&extra!==false?'':'none';if(u)e.src=u;return e;};
T.show=on=>{on=!!on&&T.opts.on;T.el.classList.toggle('on',on);document.body.classList.toggle('tvon',on);clearInterval(T.iv);clearTimeout(T.tpT);if(!on)return;
  const n=typeof T.cfg.numero==='function'?T.cfg.numero():T.cfg.numero;T.el.querySelector('.hash').textContent=T.cfg.hashtag+(n!=null?n:'');
  img('.mosca',T.opts.mosca).classList.toggle('blanca',!!T.opts.blanca);img('.inf',T.opts.inf).classList.add('blanca');
  const tp=img('.tp',T.opts.tp,T.opts.tpOn);tp.style.opacity=1;T.tpT=setTimeout(()=>tp.style.opacity=0,T.cfg.tpMs/T.cfg.speed);
  /* 1.7: autopromo FIJA todo el programa; solo cambia al empezar otro programa (sin temporizador de rotación) */T.promoI=Math.max(0,(+n||1)-1);pinta();};
T.promoActual=()=>{const ps=T.cfg.promos;return ps.length?ps[T.promoI%ps.length].titulo:null;};
// Pantalla de opciones: T.panel(contenedor,{onLogo}) dibuja todos los huecos con todos los logos
T.panel=(c,o={})=>{c.classList.add('tvov-panel');
  const row=(lab,key,fmt)=>{const r=document.createElement('div');r.className='row';r.innerHTML=`<label>${lab}</label><button id="tvov-${key}"></button>`;const b=r.querySelector('button');
    const p=()=>{b.className=T.opts[key]?'sel':'';b.textContent=T.opts[key]?'Sí':'No';};p();b.onclick=()=>{T.opts[key]=!T.opts[key];T.guardar();p();};c.appendChild(r);};
  const slot=(tit,key,extra)=>{const d=document.createElement('div');d.className='slot';d.innerHTML='<h3>'+tit+'</h3><div class="lgrid"></div>';const g=d.lastChild;
    [...(extra||[]),...T.lista().map(l=>[l.id,l.n])].forEach(([id,n])=>{const b=document.createElement('button');b.className=T.opts[key]===id?'sel':'';const u=T.logoUrl(id);b.innerHTML=u?`<img src="${u}" alt="">`:esc(n);b.title=n;b.id='lg-'+key+'-'+id;
      b.onclick=()=>{T.opts[key]=id;T.guardar();g.querySelectorAll('button').forEach(z=>z.classList.toggle('sel',z===b));if(o.onLogo)o.onLogo(key,id);};g.appendChild(b);});c.appendChild(d);};
  row('📺 Mostrar rótulos de TV durante el programa','on');
  slot('Mosca de la cadena (abajo a la derecha)','mosca',[['no','Ninguna']]);row('Mosca en blanco y transparente, como en la tele','blanca');
  slot('Logo pequeño debajo de la mosca (Mediaset Infinity en la emisión)','inf',[['no','Ninguno']]);
  slot('Logo de la autopromoción (arriba a la derecha)','promo');
  slot('Calificación por edades (arriba a la izquierda, al empezar cada bloque)','tp',[['no','Ninguna']]);row('Mostrar la calificación por edades','tpOn');
  slot('Logo del programa (título, menú y pantalla)','logo',[['propio','Propio']]);
  const r=document.createElement('div');r.className='row';r.innerHTML='<label>Volver a los de la emisión</label><button id="tvov-reset">Restaurar</button>';
  r.querySelector('button').onclick=()=>{T.opts=Object.assign({},DEF,T.cfg.defaults);T.guardar();c.innerHTML='';T.panel(c,o);if(o.onLogo)o.onLogo('logo',T.opts.logo);};c.appendChild(r);};
window.TVOverlay=T;})();
