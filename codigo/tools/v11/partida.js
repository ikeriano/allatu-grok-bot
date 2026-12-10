// Partida automática de «El videojuego» con capturas por estado y vídeo (CDP screencast)
const puppeteer = require('/workspace/menu_unificado/node_modules/puppeteer-core');
const fs=require('fs'); const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const prof='/tmp/atpar_'+process.pid, FD='/workspace/allatu_v11/vid_frames'; fs.rmSync(FD,{recursive:true,force:true}); fs.mkdirSync(FD);
  const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new', userDataDir:prof, timeout:180000, protocolTimeout:300000,
    args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--mute-audio','--autoplay-policy=no-user-gesture-required']});
  const p = await b.newPage(); await p.setViewport({width:1024, height:576});
  const errs=[]; p.on('pageerror', e=>errs.push(String(e).slice(0,300))); p.on('console', m=>{if(m.type()==='error')errs.push('console: '+m.text().slice(0,200))});
  await p.evaluateOnNewDocument(()=>{ window.__audlog=[]; });
  await p.goto('http://localhost:8741/index.html',{waitUntil:'domcontentloaded',timeout:60000}); await sleep(5000);
  const cdp=await p.target().createCDPSession(); let n=0, t0=Date.now(); const ts=[];
  cdp.on('Page.screencastFrame', async f=>{ const k=String(n++).padStart(5,'0'); fs.writeFileSync(`${FD}/f${k}.jpg`,Buffer.from(f.data,'base64')); ts.push(f.metadata.timestamp); try{await cdp.send('Page.screencastFrameAck',{sessionId:f.sessionId})}catch(e){} });
  await cdp.send('Page.startScreencast',{format:'jpeg',quality:80,maxWidth:1024,maxHeight:576,everyNthFrame:1});
  await p.evaluate(()=>{ localStorage.setItem('allatu_perfiles',JSON.stringify([{id:1,nombre:'IKER',dinero:5200,tokens:1,partidas:[],visto:true}])); localStorage.setItem('allatu_perfil','1'); VJ.menu(true); });
  await sleep(3500); await p.evaluate(()=>[...document.querySelectorAll('.vjmaletin')][1].click()); await sleep(2200);
  await p.evaluate(()=>{ document.querySelector('.vjmodo').click(); window.__ofs=0; window.__st=[]; 
    window.__bot=setInterval(()=>{ const d=document.querySelector('#vjdec'); const big=document.querySelector('#vjbig'); if(big&&big.style.display==='flex') return;
      if(d&&d.style.display==='flex'){ const bs=[...d.querySelectorAll('button')]; const t=bs.map(b=>b.textContent).join('|');
        if(/VOLVER AL MEN/.test(t)) return; if(window.__lastd===t&&Date.now()-window.__lt<2600) return; if(window.__lastd!==t){window.__lastd=t;window.__lt=Date.now();return;}
        let b=bs[0]; if(/RECHAZAR/.test(t)){ window.__ofs++; b= window.__ofs>=3? bs.find(x=>/ACEPTAR/.test(x.textContent)) : bs.find(x=>/RECHAZAR/.test(x.textContent)); } b.click(); window.__lastd=null; return; }
      const g=[...document.querySelectorAll('#vjgrid button:not([disabled])')].filter(x=>getComputedStyle(x).visibility!=='hidden'); if(g.length) g[Math.floor(Math.random()*g.length)].click(); },1400); });
  const shot=async n=>{ await p.screenshot({path:'/workspace/allatu_v11/shots/'+n+'.png'}); console.log('shot',n, errs.splice(0).join(' || ')); };
  const want={b1:'#vjban', big:'#vjbig[style*="flex"] .abierta.girada', of:'#vjdec .of', sello:'#vjsello.on', abrir:'#vjdec.abajo button', fin:'#vjdec.final'};
  const done={}; await shot('g00_tablero'); const T=Date.now();
  while(Date.now()-T<420000){ for(const [k,s] of Object.entries(want)){ if(done[k]) continue; if(k==='b1'&&!await p.$('#vjpod .mia')) continue; if(k==='of'&&!(await p.$('#vjhist b'))) continue; if(await p.$(s)){ done[k]=1; await shot('g_'+k); } }
    if(done.fin){ await sleep(3000); await shot('g_fin2'); break; } await sleep(250); }
  await cdp.send('Page.stopScreencast'); fs.writeFileSync(FD+'/ts.json',JSON.stringify(ts)); fs.writeFileSync(FD+'/audlog.json',JSON.stringify(await p.evaluate(()=>window.__audlog)));
  console.log('frames',n,'errs',errs.join(' || '), JSON.stringify(await p.evaluate(()=>JSON.parse(localStorage.allatu_perfiles||'[]').map(x=>({n:x.nombre,d:x.dinero,t:x.tokens,p:x.partidas})))).slice(0,500));
  await b.close(); fs.rmSync(prof,{recursive:true,force:true});
})();
