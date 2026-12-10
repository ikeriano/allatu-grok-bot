// Plató 3D de «¡Allá tú!» recreado a partir de los fotogramas del DVD interactivo (Jesús Vázquez, 20 cajas, panel morado, teléfono del banquero).
import * as THREE from './three.module.min.js';
import { crearJesus } from './jesus3d.js';
const T = THREE, SNAP = /[?&](auto|cam)/.test(location.search), CAL = localStorage.getItem('allatu_cal') || 'media', LOW = CAL == 'baja';
const cv = document.getElementById('c3d');
const R = new T.WebGLRenderer({ canvas: cv, antialias: false, powerPreference: 'high-performance' });
R.setPixelRatio(Math.min({ baja: 0.7, media: 1.0, alta: 1.4 }[CAL] || 1, devicePixelRatio)); R.outputColorSpace = T.SRGBColorSpace;
const S = new T.Scene(); S.background = new T.Color(0x14062e); S.fog = new T.Fog(0x2a0d5e, 20, 36);
const cam = new T.PerspectiveCamera(48, 1, 0.1, 60);
S.add(new T.HemisphereLight(0xf0e0ff, 0x402080, 1.3));
const dl = new T.DirectionalLight(0xffffff, 1.4); dl.position.set(2, 8, 7); S.add(dl);
const L = c => new T.MeshLambertMaterial({ color: c }), E = (c, i = 1) => new T.MeshBasicMaterial({ color: new T.Color(c).multiplyScalar(i) });
const box = (w, h, d, m, x, y, z, p = S) => { const b = new T.Mesh(new T.BoxGeometry(w, h, d), m); b.position.set(x, y, z); p.add(b); return b; };
function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); draw && draw(g, w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t._g = g; t._c = c; return t; }
const img = u => { const t = new T.TextureLoader().load(u); t.colorSpace = T.SRGBColorSpace; return t; };
// suelo rosa brillante (como el de las animaciones de las cajas)
const floorT = canvasTex(512, 512, (g, w, h) => { const gr = g.createRadialGradient(w/2, h/2, 30, w/2, h/2, w/2); gr.addColorStop(0, '#ff7ab8'); gr.addColorStop(.7, '#d02a78'); gr.addColorStop(1, '#5a0a50'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  g.strokeStyle = '#ffd0e8'; g.lineWidth = 4; for (let r = 90; r < 260; r += 70) { g.beginPath(); g.arc(w/2, h/2, r, 0, 7); g.stroke(); } });
const floor = new T.Mesh(new T.CircleGeometry(16, 40), new T.MeshLambertMaterial({ map: floorT })); floor.rotation.x = -Math.PI / 2; S.add(floor);
// paredes LED moradas con puntos de luz y "edificios" oscuros (fondo del menú del DVD)
const ledT = canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#6a1ac8'; g.fillRect(0, 0, w, h); const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#9a3cf0aa'); gr.addColorStop(1, '#3a0a80aa'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
  for (const [x, y, ww, hh] of [[20, 60, 90, 300], [150, 0, 70, 160], [300, 120, 110, 260], [430, 20, 60, 200], [200, 330, 90, 182]]) { g.fillStyle = '#1a0838'; g.fillRect(x, y, ww, hh); g.fillStyle = '#e8e8ff';
    for (let i = x + 6; i < x + ww - 4; i += 10) for (let j = y + 6; j < y + hh - 4; j += 10) if (Math.random() > .25) g.fillRect(i, j, 3, 3); }
  g.fillStyle = '#ffffff55'; for (let i = 0; i < w; i += 16) for (let j = 0; j < h; j += 16) g.fillRect(i, j, 2, 2); });
ledT.wrapS = ledT.wrapT = T.RepeatWrapping; ledT.repeat.set(2, 1);
for (let i = 0; i < 9; i++) { const a = -1.25 + i * 0.3125, x = Math.sin(a) * 12, z = -Math.cos(a) * 12 + 1;
  const p = new T.Mesh(new T.PlaneGeometry(4.1, 8), new T.MeshBasicMaterial({ map: ledT })); p.position.set(x, 4, z); p.rotation.y = -a; S.add(p); }
// fondo de Jesús: panel con rombos en X (azul, morado, rojo) y tiras de luz blancas/azules
const xT = canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#2a2a9a'; g.fillRect(0, 0, w, h); const tri = (c, pts) => { g.fillStyle = c; g.beginPath(); g.moveTo(...pts[0]); for (const p of pts.slice(1)) g.lineTo(...p); g.fill(); };
  tri('#3a50e0', [[0, 0], [256, 256], [0, 512]]); tri('#5a2ad0', [[512, 0], [256, 256], [512, 512]]); tri('#c02050', [[0, 0], [512, 0], [256, 256]]); tri('#4040c0', [[0, 512], [512, 512], [256, 256]]);
  g.strokeStyle = '#d0e0ff'; g.lineWidth = 14; g.beginPath(); g.moveTo(0, 0); g.lineTo(512, 512); g.moveTo(512, 0); g.lineTo(0, 512); g.stroke(); g.strokeStyle = '#ffffff'; g.lineWidth = 18; g.strokeRect(9, 9, 494, 494); });
const back = new T.Group(); S.add(back); back.position.set(0, 0, -4.2);
box(3.2, 3.2, 0.1, new T.MeshBasicMaterial({ map: xT }), 0, 2.6, 0, back);
for (const s of [-1, 1]) { box(1.6, 5.5, 0.1, L(0x1c2c8a), s * 2.6, 2.75, 0, back); box(1.4, 5.5, 0.1, L(0xb01838), s * 4.1, 2.75, 0.05, back);
  for (let k = 0; k < 7; k++) box(0.07, 5.2, 0.12, E(k % 2 ? 0x9fd8ff : 0xffffff), s * (1.9 + k * 0.22), 2.75, 0.02, back); }
box(9.6, 0.1, 0.3, E(0xffffff), 0, 1.08, 0.1, back);
// mesa blanca de Jesús con el teléfono
const mesa = new T.Group(); S.add(mesa); mesa.position.set(0, 0, -1.2);
const mesaM = L(0xf4f4ff); box(2.4, 1.0, 0.7, mesaM, 0, 0.5, 0, mesa); box(2.6, 0.08, 0.85, E(0xffffff), 0, 1.04, 0, mesa); box(2.42, 0.06, 0.72, E(0x9fd8ff, 1.2), 0, 0.12, 0, mesa);
const tel = new T.Group(); mesa.add(tel); tel.position.set(0.85, 1.08, 0.12);
box(0.34, 0.09, 0.24, L(0x18181c), 0, 0.045, 0, tel); const auric = box(0.38, 0.06, 0.08, L(0x101014), 0, 0.12, 0, tel);
box(0.06, 0.02, 0.06, E(0xff3030), 0.12, 0.1, 0.1, tel);
// 20 cajas rosas con la banda naranja y el número (dos gradas en arco)
function cajaTex(n) { return canvasTex(256, 160, (g, w, h) => { g.fillStyle = '#ff5f9a'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffa21f'; g.fillRect(w * .34, 0, w * .32, h); g.fillStyle = '#fff'; g.font = 'bold 84px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.strokeStyle = '#b05000'; g.lineWidth = 6; g.strokeText(n, w / 2, h / 2 + 4); g.fillText(n, w / 2, h / 2 + 4); }); }
const pinkM = L(0xff5f9a), cornerM = E(0xffffff, 1.1), CJ = [];
const gradas = new T.Group(); S.add(gradas);
for (let r = 0; r < 2; r++) { const st = box(9.2, 0.35 + r * 0.45, 0.9, L(r ? 0xe8e0ff : 0xffffff), 0, (0.35 + r * 0.45) / 2, 0.9 + (1 - r) * 0.95, gradas); }
for (let i = 0; i < 20; i++) { const row = i < 10 ? 1 : 0, k = i % 10, x = (k - 4.5) * 0.86, y = row ? 0.8 : 0.35, z = row ? 0.9 : 1.85;
  const g = new T.Group(); g.position.set(x, y, z); gradas.add(g);
  const mats = [pinkM, pinkM, pinkM, pinkM, new T.MeshLambertMaterial({ map: cajaTex(i + 1) }), pinkM];
  const b = new T.Mesh(new T.BoxGeometry(0.62, 0.42, 0.42), mats); b.position.y = 0.21; g.add(b);
  const tapa = new T.Group(); tapa.position.set(0, 0.42, -0.21); g.add(tapa); box(0.64, 0.05, 0.44, pinkM, 0, 0.025, 0.21, tapa);
  for (const sx of [-1, 1]) box(0.06, 0.06, 0.06, cornerM, sx * 0.3, 0.4, 0.2, g);
  const card = new T.Mesh(new T.PlaneGeometry(0.56, 0.36), new T.MeshBasicMaterial({ transparent: true })); card.position.set(0, 0.25, 0); card.visible = false; g.add(card);
  CJ.push({ g, b, tapa, card, abierta: false }); }
const fmt = v => (v < 1 ? v.toFixed(2).replace('.', ',') : v.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')) + ' €';
function cardTex(v) { const alta = v >= 1500; return canvasTex(256, 160, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); if (alta) { gr.addColorStop(0, '#ff7a7a'); gr.addColorStop(1, '#b0102a'); } else { gr.addColorStop(0, '#fff04a'); gr.addColorStop(1, '#ff8a10'); }
  g.fillStyle = gr; g.fillRect(0, 0, w, h); g.strokeStyle = '#fff'; g.lineWidth = 8; g.strokeRect(4, 4, w - 8, h - 8); g.fillStyle = '#fff'; g.font = 'bold ' + (v >= 100000 ? 50 : 60) + 'px Arial'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.strokeStyle = '#6a2a00'; g.lineWidth = 6; g.strokeText(fmt(v), w / 2, h / 2); g.fillText(fmt(v), w / 2, h / 2); }); }
const anims = [];
function abre(i, v) { const c = CJ[i]; if (!c || c.abierta) return; c.abierta = true; c.card.material.map = cardTex(v); c.card.material.needsUpdate = true; c.card.visible = true; const t0 = performance.now();
  anims.push(t => { const k = Math.min(1, (t - t0) / 900); c.tapa.rotation.x = -k * 1.9; c.card.position.y = 0.25 + k * 0.45; c.card.scale.setScalar(0.6 + k * 0.6); return k < 1; }); }
function apaga(i) { const c = CJ[i]; if (c) c.g.visible = false; }
function mia(i, on) { CJ.forEach((c, k) => { c.b.scale.setScalar(k == i && on ? 1.12 : 1); }); }
function reset() { CJ.forEach(c => { c.abierta = false; c.g.visible = true; c.tapa.rotation.x = 0; c.card.visible = false; c.card.position.y = 0.25; c.card.scale.setScalar(1); c.b.scale.setScalar(1); }); }
// pantalla grande con el panel morado ¡ALLÁ TÚ!
const panT = canvasTex(512, 640); const pan = new T.Mesh(new T.PlaneGeometry(2.6, 3.25), new T.MeshBasicMaterial({ map: panT })); pan.position.set(4.6, 2.9, -3.2); pan.rotation.y = -0.45; S.add(pan);
box(2.75, 3.4, 0.08, E(0xc890ff), 4.63, 2.9, -3.26).rotation.y = -0.45;
const AMS = [0.1, 0.5, 1, 5, 30, 50, 100, 300, 600, 900, 1500, 3000, 6000, 12000, 24000, 30000, 60000, 120000, 240000, 600000];
function panel(quedan, oferta) { const g = panT._g, W = 512, H = 640; const bg = g.createRadialGradient(W/2, H/2, 40, W/2, H/2, 380); bg.addColorStop(0, '#8a2ae0'); bg.addColorStop(1, '#3a0a80'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
  g.fillStyle = '#eee'; g.font = 'bold 54px Arial Black,Arial'; g.textAlign = 'center'; g.fillStyle = '#ffe600'; g.fillText('¡', 150, 70); g.fillText('!', 370, 70); g.fillStyle = '#f0f0f0'; g.fillText('ALLÁ TÚ', 260, 70);
  AMS.forEach((v, k) => { const R = k >= 10, j = k % 10, on = !quedan || quedan.includes(v), y = 100 + j * 52, w = on ? 190 : 40, x = R ? W - 30 - w : 30;
    const gr = g.createLinearGradient(x, 0, x + w, 0); if (R) { gr.addColorStop(0, '#ff9a9a'); gr.addColorStop(1, '#d81e3a'); } else { gr.addColorStop(0, '#ffe600'); gr.addColorStop(1, '#ff9a1f'); }
    g.fillStyle = gr; g.fillRect(x, y, w, 44); if (on) { g.fillStyle = '#fff'; g.font = 'bold 26px Arial'; g.textAlign = 'right'; g.fillText(fmt(v), x + w - 10, y + 32); } });
  if (oferta) { g.fillStyle = '#dde4ff'; g.beginPath(); g.roundRect(120, 250, 272, 70, 35); g.fill(); g.fillStyle = '#1a1a40'; g.font = 'bold 40px Arial'; g.textAlign = 'center'; g.fillText(fmt(oferta), 256, 300); }
  panT.needsUpdate = true; }
panel(null);
// focos de colores
const conoG = new T.ConeGeometry(1.1, 7, 14, 1, true); conoG.translate(0, -3.5, 0);
const conos = [[-5, 0xff4fd8], [0, 0xb07fff], [5, 0x7fd6ff], [-2.5, 0xffe600], [2.5, 0xff4f9a]].map(([x, c]) => { const m = new T.Mesh(conoG, new T.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.12, blending: T.AdditiveBlending, depthWrite: false, side: T.DoubleSide })); m.position.set(x, 7.5, -1); S.add(m); return m; });
// Jesús Vázquez: personaje 3D modelado (js/jesus3d.js), sin fotos pegadas
const jes = crearJesus(T); jes.root.position.set(0, 0, -1.75); S.add(jes.root);
let enTel = false; const v3 = new T.Vector3();
function telefono(on) { enTel = on; auric.visible = !on; jes.telefono(on); }
let lastJ = performance.now();
function caraSigue() { const n = performance.now(); jes.update(Math.min(0.1, (n - lastJ) / 1000)); lastJ = n; }
// fiesta del menú: confeti y globos rosas, morados y amarillos
const FIE = new T.Group(); S.add(FIE); const mtx = new T.Matrix4();
const nConf = LOW ? 120 : 280, conf = new T.InstancedMesh(new T.PlaneGeometry(0.09, 0.05), new T.MeshBasicMaterial({ side: T.DoubleSide }), nConf), CC = [0xff2f8a, 0xa23cf0, 0xffe600, 0xffffff, 0xff9a1f], cf = [];
{ const c = new T.Color(); for (let i = 0; i < nConf; i++) { cf.push({ x: (Math.random() - .5) * 16, y: Math.random() * 9, z: (Math.random() - .5) * 12, v: .6 + Math.random() * .8, r: Math.random() * 6, w: 1 + Math.random() * 3 }); conf.setColorAt(i, c.setHex(CC[i % 5])); } }
FIE.add(conf);
const globos = []; const ballG = new T.SphereGeometry(0.3, 12, 10); ballG.scale(1, 1.2, 1); const hiloG = new T.CylinderGeometry(0.006, 0.006, 0.9, 3); hiloG.translate(0, -0.75, 0);
for (let i = 0; i < (LOW ? 8 : 18); i++) { const col = [0xff2f8a, 0xa23cf0, 0xffe600, 0xff9a1f][i % 4]; const m = i % 3 == 2 ? new T.Mesh(new T.BoxGeometry(0.5, 0.36, 0.36), L(0xff5f9a)) : new T.Mesh(ballG, new T.MeshLambertMaterial({ color: col, emissive: col, emissiveIntensity: 0.25 }));
  m.add(new T.Mesh(hiloG, E(0xffffff, .8))); m.position.set((Math.random() - .5) * 18, Math.random() * 10 - 2, -4 - Math.random() * 6 + (i % 3) * 3); m.userData = { v: .35 + Math.random() * .4, ph: Math.random() * 6 }; FIE.add(m); globos.push(m); }
let fiestaOn = true, lastS = 0; function fiesta(on) { fiestaOn = on; }
function animaFiesta(s) { const dt = Math.min(.1, s - lastS); lastS = s; FIE.visible = fiestaOn && camA == 'menu'; if (!FIE.visible) return;
  for (let i = 0; i < nConf; i++) { const c = cf[i]; c.y -= c.v * dt; c.r += c.w * dt; if (c.y < 0) { c.y = 8 + Math.random() * 2; c.x = (Math.random() - .5) * 16; } mtx.makeRotationFromEuler(new T.Euler(c.r, c.r * .7, 0)); mtx.setPosition(c.x + Math.sin(c.r) * .2, c.y, c.z); conf.setMatrixAt(i, mtx); }
  conf.instanceMatrix.needsUpdate = true; for (const g of globos) { g.position.y += g.userData.v * dt; g.rotation.y = Math.sin(s * .8 + g.userData.ph) * .5; if (g.position.y > 10) g.position.y = -2; } }
// cámaras
const CAMS = { retrato: [[0, 1.75, -0.9], [0, 1.68, -1.75]], cuerpo: [[0.6, 1.4, 0.6], [0, 1.2, -1.75]], menu: [[0, 6, 13], [0, 1.5, -2]], general: [[0, 3.6, 8.5], [0, 1.3, -1]], jesus: [[0.15, 1.85, 0.9], [0, 1.62, -1.75]], cajas: [[0, 3.2, 5.6], [0, 0.7, 1.2]],
  panel: [[1.6, 2.9, 1.8], [4.6, 2.9, -3.2]], telefono: [[-0.5, 1.85, -0.2], [0, 1.75, -1.75]] };
let camA = 'menu', tPos = new T.Vector3(...CAMS.menu[0]), tLook = new T.Vector3(...CAMS.menu[1]), look = tLook.clone(); cam.position.copy(tPos);
function camara(n, inst) { if (!CAMS[n]) return; camA = n; tPos.set(...CAMS[n][0]); tLook.set(...CAMS[n][1]); if (inst) { cam.position.copy(tPos); look.copy(tLook); } }
function caja(i) { const c = CJ[i]; if (!c) return; c.g.getWorldPosition(v3); camA = 'caja'; tPos.set(v3.x * 0.8, v3.y + 1.1, v3.z + 1.6); tLook.set(v3.x, v3.y + 0.4, v3.z); }
// bucle (30 fps máx.)
function rs() { const w = innerWidth, h = innerHeight; R.setSize(w, h, false); cam.aspect = w / h; cam.fov = w < h ? 70 : 48; cam.updateProjectionMatrix(); } addEventListener('resize', rs); rs();
let last = 0; const t0 = performance.now(); const FR = [];
function loop(t) { requestAnimationFrame(loop); if (t - last < 32) return; last = t; const s = (t - t0) / 1000;
  if (camA == 'menu') { const a = s * 0.12; tPos.set(Math.sin(a) * 11, 5 + Math.sin(s * 0.3), Math.cos(a) * 11 + 1); }
  if (!window.__camLibre) { cam.position.lerp(tPos, SNAP ? 1 : 0.06); look.lerp(tLook, SNAP ? 1 : 0.08); cam.lookAt(look); }
  for (const f of FR) { try { f(s, t); } catch (e) { } }
  for (let i = anims.length - 1; i >= 0; i--) if (!anims[i](t)) anims.splice(i, 1);
  animaFiesta(s); conos.forEach((c, i) => { c.rotation.z = Math.sin(s * 0.6 + i) * 0.35; c.rotation.x = Math.cos(s * 0.5 + i * 2) * 0.2; if (camA == 'menu') c.material.color.setHSL((s * .05 + i * .2) % 1, 1, .6); });
  caraSigue(); R.render(S, cam); }
requestAnimationFrame(loop);
window.ESC = { camara, caja, abre, apaga, mia, reset, panel, telefono, fiesta, habla: on => { jes.setHabla(on); }, gesto: g => jes.gesto(g), get camA() { return camA; }, listo: true,
  /* v1.1: acceso para extras (multijugador, casting, escenas, cámara libre, tienda) */
  T, S, R, cam, CAMS, jes, mesa, CJ, conos, onFrame: f => FR.push(f), mirar: (p, l, inst) => { camA = 'x'; tPos.set(...p); tLook.set(...l); if (inst) { cam.position.copy(tPos); look.copy(tLook); } } };
window.dispatchEvent(new Event('esc-listo'));
{ const qs = new URLSearchParams(location.search); if (qs.get('cam')) { document.getElementById('menu').style.display = 'none'; fiesta(false); if (qs.get('habla')) jes.setHabla(true); if (qs.get('tel')) telefono(true); if (qs.get('gesto')) setInterval(() => jes.gesto(qs.get('gesto')), 2000); setTimeout(() => camara(qs.get('cam'), true), 200); } }
