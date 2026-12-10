const puppeteer = require('/workspace/menu_unificado/node_modules/puppeteer-core');
const fs=require('fs'); const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const prof='/tmp/atarr_'+process.pid, FD='/workspace/allatu_v11/vid_arr'; fs.rmSync(FD,{recursive:true,force:true}); fs.mkdirSync(FD);
  const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new', userDataDir:prof, timeout:180000, protocolTimeout:300000,
    args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--mute-audio','--autoplay-policy=no-user-gesture-required']});
  const p = await b.newPage(); await p.setViewport({width:1024, height:576});
  const errs=[]; p.on('pageerror', e=>errs.push(String(e).slice(0,300))); p.on('console', m=>{if(m.type()==='error')errs.push('console: '+m.text().slice(0,200))});
  await p.evaluateOnNewDocument(()=>{ try{ localStorage.setItem('allatu_perfiles',JSON.stringify([{id:1,nombre:'IKER',dinero:5200,tokens:1,partidas:[{f:'10/12/2026',modo:'22 cajas',caja:6,en:30000,enE:30000,gana:5200,ganaE:5200,vend:true,tk:1}],visto:true}])); localStorage.setItem('allatu_perfil','1'); }catch(e){} });
  await p.goto('http://localhost:8741/index.html',{waitUntil:'domcontentloaded',timeout:120000});
  await p.waitForSelector('#vj.arranque',{timeout:120000});
  const cdp=await p.target().createCDPSession(); let n=0;
  const ts=[]; cdp.on('Page.screencastFrame', async f=>{ ts.push(f.metadata.timestamp); fs.writeFileSync(`${FD}/f${String(n++).padStart(5,'0')}.jpg`,Buffer.from(f.data,'base64')); try{await cdp.send('Page.screencastFrameAck',{sessionId:f.sessionId})}catch(e){} });
  await cdp.send('Page.startScreencast',{format:'jpeg',quality:80,maxWidth:1024,maxHeight:576});
  const t0=Date.now(); const shot=async k=>{ await p.screenshot({path:'/workspace/allatu_v11/shots/a_'+k+'.png'}); console.log('a_'+k, ((Date.now()-t0)/1000).toFixed(1)+'s', errs.splice(0).join(' || ')); };
  await sleep(700); await shot('01_cargando');
  await p.waitForSelector('.vjpulsa',{timeout:60000}); await sleep(600); await shot('02_pulsa');
  await p.evaluate(()=>document.querySelector('.vjpulsa').click());
  await sleep(1300); await shot('03_showtime');
  await p.waitForSelector('.vjrayas.vuelta'); await sleep(250); await shot('04_gira');
  await p.waitForSelector('.vjcajaA.abre, #vj.entra',{timeout:30000}); await shot('05_caja_rayos');
  await sleep(1200); await shot('06_logo');
  await p.waitForSelector('#vj.entra',{timeout:30000}); await sleep(1500); await shot('07_menu');
  await p.click('.vjmaletin.vjdef'); await sleep(1200); await shot('08_modos');
  await p.evaluate(()=>{ const b=[...document.querySelectorAll('.vjmodo')][0]; b.click(); }); await sleep(450); await shot('09_entra_tablero'); await sleep(1800); await shot('10_tablero');
  await cdp.send('Page.stopScreencast'); fs.writeFileSync(FD+'/ts.json',JSON.stringify(ts));
  console.log('frames',n,(Date.now()-t0)/1000,'errs',errs.join(' || '));
  await b.close(); fs.rmSync(prof,{recursive:true,force:true});
})();
