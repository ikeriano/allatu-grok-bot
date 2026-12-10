// node ses.js <query> "<out>|<waitms>|<evalJS>" ...  — una sola página, pasos encadenados
const puppeteer = require('/workspace/menu_unificado/node_modules/puppeteer-core');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const prof='/tmp/atcap_'+process.pid;
  const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome', headless:'new', userDataDir:prof, timeout:180000, protocolTimeout:300000,
    args:['--no-sandbox','--use-angle=swiftshader','--enable-unsafe-swiftshader','--mute-audio','--autoplay-policy=no-user-gesture-required']});
  const [q,...steps]=process.argv.slice(2);
  const p = await b.newPage(); await p.setViewport({width:+(process.env.W||1024), height:+(process.env.H||576)});
  const errs=[]; p.on('pageerror', e=>errs.push(String(e).slice(0,300))); p.on('console', m=>{if(m.type()==='error')errs.push('console: '+m.text().slice(0,200))});
  await p.goto('http://localhost:8741/index.html'+(q?'?'+q:''),{waitUntil:'domcontentloaded',timeout:60000});
  await p.evaluateOnNewDocument(()=>{});
  for (const s of steps){ const [out,w,ev]=s.split('|'); 
    if(ev){ try{ const r=await p.evaluate(`(async()=>{window.clk=(re)=>{const e=[...document.querySelectorAll('button,.btn,.tbtn,.mbtn')].find(b=>re.test(b.textContent)&&b.offsetParent);if(e)e.click();return e?e.textContent.slice(0,40):null};return (${ev})})()`); if(r!==undefined) console.log('  eval→',JSON.stringify(r).slice(0,300)); }catch(e){errs.push('eval '+String(e).slice(0,200))} }
    await sleep(+w||1500);
    if(out && out!=='-') await p.screenshot({path:'/workspace/allatu_v11/shots/'+out+'.png'});
    console.log(out, errs.splice(0).filter(e=>!/favicon/.test(e)).slice(0,5).join(' || '));
  }
  await b.close(); require('fs').rmSync(prof,{recursive:true,force:true});
})();
