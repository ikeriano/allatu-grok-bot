// Jesús Vázquez en 3D, modelado a mano (estilo cartoon realista), con el parecido sacado de los fotogramas del DVD:
// pelo castaño oscuro corto con tupé, cejas pobladas, mandíbula marcada, piel morena, jersey azul marino de pico,
// camisa blanca con el cuello abierto, vaqueros oscuros, reloj en la muñeca y micrófono de solapa.
export function crearJesus(T) {
  const M = (c, o = {}) => new T.MeshLambertMaterial(Object.assign({ color: c }, o));
  const piel = M(0xd49a74), pielS = M(0xc0845f), pelo = M(0x2e1d12), jersey = M(0x27407e), jerseyO = M(0x1f3368), camisa = M(0xf6f6fa),
    vaq = M(0x1d2433), zap = M(0x15110e), blanco = M(0xffffff), iris = M(0x4a2e1a), negro = M(0x0a0a0a), labio = M(0xb06a5a), boca = M(0x3a1414), diente = M(0xf4f0e8), barba = M(0x8a6650, { transparent: true, opacity: 0.18 }), metal = M(0xc8c8d0);
  const S = (r, w = 16, h = 12) => new T.SphereGeometry(r, w, h);
  const mesh = (g, m, x = 0, y = 0, z = 0, p) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); p && p.add(o); return o; };
  const root = new T.Group();
  // ---------- piernas ----------
  const caderas = new T.Group(); caderas.position.y = 0.95; root.add(caderas);
  const pierna = s => { const g = new T.Group(); g.position.set(s * 0.1, 0, 0); caderas.add(g);
    const m = mesh(new T.CapsuleGeometry(0.075, 0.78, 4, 10), vaq, 0, -0.45, 0, g); mesh(new T.BoxGeometry(0.12, 0.08, 0.27), zap, 0, -0.92, 0.05, g); return g; };
  const pL = pierna(-1), pR = pierna(1);
  // ---------- tronco: jersey azul marino de pico ----------
  const torso = new T.Group(); torso.position.y = 0.95; root.add(torso);
  const tr = mesh(new T.CapsuleGeometry(0.17, 0.36, 6, 14), jersey, 0, 0.32, 0, torso); tr.scale.set(1.2, 1, 0.7);
  mesh(new T.CylinderGeometry(0.2, 0.17, 0.08, 14), jerseyO, 0, 0.02, 0, torso).scale.z = 0.7; // elástico de abajo
  // pico del jersey con la camisa blanca
  const vg = new T.BufferGeometry(); vg.setAttribute('position', new T.Float32BufferAttribute([-0.085, 0.66, 0, 0.085, 0.66, 0, 0, 0.47, 0], 3)); vg.computeVertexNormals();
  const v = mesh(vg, camisa, 0, 0, 0.122, torso); v.material = new T.MeshLambertMaterial({ color: 0xf6f6fa, side: T.DoubleSide });
  const piel_v = new T.BufferGeometry(); piel_v.setAttribute('position', new T.Float32BufferAttribute([-0.04, 0.66, 0, 0.04, 0.66, 0, 0, 0.585, 0], 3)); piel_v.computeVertexNormals(); mesh(piel_v, new T.MeshLambertMaterial({ color: 0xd49a74, side: T.DoubleSide }), 0, 0, 0.124, torso);
  for (const s of [-1, 1]) { const c = mesh(new T.BoxGeometry(0.075, 0.035, 0.012), camisa, s * 0.055, 0.655, 0.12, torso); c.rotation.z = s * -0.55; }
  for (const s of [-1, 1]) { const b = mesh(new T.BoxGeometry(0.016, 0.2, 0.01), jerseyO, s * 0.047, 0.56, 0.124, torso); b.rotation.z = s * -0.42; }
  mesh(S(0.012, 8, 6), negro, 0.05, 0.5, 0.125, torso); // micrófono de solapa
  // ---------- brazos ----------
  const brazo = s => { const hombro = new T.Group(); hombro.position.set(s * 0.195, 0.6, 0); torso.add(hombro);
    mesh(S(0.052), jersey, 0, 0.005, 0, hombro); mesh(new T.CapsuleGeometry(0.047, 0.24, 4, 10), jersey, 0, -0.15, 0, hombro);
    const codo = new T.Group(); codo.position.y = -0.3; hombro.add(codo);
    mesh(new T.CapsuleGeometry(0.048, 0.22, 4, 10), jersey, 0, -0.13, 0, codo); mesh(new T.CylinderGeometry(0.05, 0.05, 0.03, 10), camisa, 0, -0.26, 0, codo);
    if (s < 0) mesh(new T.CylinderGeometry(0.044, 0.044, 0.03, 12), metal, 0, -0.24, 0, codo); // reloj
    const mano = new T.Group(); mano.position.y = -0.3; codo.add(mano); const pm = mesh(S(0.045), piel, 0, -0.03, 0, mano); pm.scale.set(0.8, 1.15, 0.55);
    mesh(new T.CapsuleGeometry(0.014, 0.03, 3, 6), piel, s * -0.04, -0.02, 0.02, mano).rotation.z = s * 0.6;
    hombro.rotation.z = s * 0.12; return { hombro, codo, mano }; };
  const bL = brazo(-1), bR = brazo(1);
  // ---------- cuello y cabeza ----------
  mesh(new T.CylinderGeometry(0.062, 0.07, 0.1, 12), piel, 0, 0.68, 0, torso);
  const cab = new T.Group(); cab.position.set(0, 0.715, 0.01); torso.add(cab);
  const craneo = mesh(S(0.118, 24, 18), piel, 0, 0.12, -0.005, cab); craneo.scale.set(0.9, 1.07, 1.0);
  const mand = mesh(S(0.1, 20, 14), piel, 0, 0.07, 0.006, cab); mand.scale.set(0.88, 0.85, 0.92); // mandíbula marcada
  const menton = mesh(S(0.038, 12, 10), piel, 0, 0.015, 0.06, cab); menton.scale.set(1.2, 0.75, 0.75);
  for (const s of [-1, 1]) { const o = mesh(S(0.026, 10, 8), pielS, s * 0.104, 0.115, -0.01, cab); o.scale.set(0.45, 1, 0.75); }
  // pelo: castaño oscuro, corto por los lados y tupé hacia arriba (raya a un lado)
  const casco = mesh(new T.SphereGeometry(0.124, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.4), pelo, 0, 0.135, -0.02, cab); casco.scale.set(0.95, 1.12, 1.02); casco.rotation.x = -0.32;
  const tupe = mesh(S(0.07, 16, 10), pelo, 0.008, 0.232, 0.04, cab); tupe.scale.set(1.45, 0.42, 0.85); tupe.rotation.x = -0.25;
  const tupe2 = mesh(S(0.05, 12, 8), pelo, 0.035, 0.226, 0.055, cab); tupe2.scale.set(1.3, 0.4, 0.7);
  mesh(S(0.118, 18, 12), pelo, 0, 0.13, -0.045, cab).scale.set(0.93, 1.02, 0.92); // nuca
  for (const s of [-1, 1]) { mesh(new T.BoxGeometry(0.006, 0.04, 0.022), pelo, s * 0.1, 0.12, 0.022, cab); const l = mesh(S(0.07, 14, 10), pelo, s * 0.058, 0.185, -0.01, cab); l.scale.set(0.75, 0.62, 1.15); } // patillas y lados
  // ojos marrones, párpados para parpadear
  const ojos = [], parp = [];
  for (const s of [-1, 1]) { const e = new T.Group(); e.position.set(s * 0.039, 0.127, 0.093); cab.add(e);
    const bo = mesh(S(0.02, 12, 10), blanco, 0, 0, 0, e); bo.scale.set(1.25, 0.8, 0.6); mesh(S(0.0105, 10, 8), iris, 0, 0, 0.0085, e); mesh(S(0.005, 8, 6), negro, 0, 0, 0.015, e);
    const pa = mesh(new T.SphereGeometry(0.0215, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), piel, 0, 0.001, 0.001, e); pa.scale.set(1.3, 0.2, 0.7); parp.push(pa); ojos.push(e);
    const ce = mesh(new T.BoxGeometry(0.042, 0.011, 0.014), pelo, s * 0.04, 0.152, 0.098, cab); ce.rotation.z = s * 0.1; ojos.push(ce); }
  const cejas = [ojos[1], ojos[3]];
  // nariz recta
  const nar = mesh(new T.ConeGeometry(0.017, 0.055, 10), piel, 0, 0.098, 0.112, cab); nar.rotation.x = 0.35; mesh(S(0.015, 10, 8), piel, 0, 0.078, 0.118, cab).scale.set(1.3, 0.8, 0.9);
  // boca: labios, interior y dientes (sonrisa de presentador)
  const bocaG = new T.Group(); bocaG.position.set(0, 0.045, 0.1); cab.add(bocaG);
  const interior = mesh(S(0.022, 14, 8), boca, 0, -0.002, -0.004, bocaG); interior.scale.set(1.5, 0.2, 0.5);
  const dientes = mesh(new T.BoxGeometry(0.04, 0.008, 0.008), diente, 0, 0.003, 0.003, bocaG);
  const lab1 = mesh(new T.CapsuleGeometry(0.0055, 0.04, 3, 8), labio, 0, 0.007, 0.004, bocaG); lab1.rotation.z = Math.PI / 2;
  const lab2 = mesh(new T.CapsuleGeometry(0.0065, 0.034, 3, 8), labio, 0, -0.008, 0.002, bocaG); lab2.rotation.z = Math.PI / 2;
  for (const s of [-1, 1]) mesh(S(0.005, 6, 6), pielS, s * 0.028, 0.006, 0, bocaG); // comisuras hacia arriba
  // auricular del teléfono en la mano derecha
  const auric = new T.Group(); mesh(new T.BoxGeometry(0.045, 0.2, 0.05), negro, 0, 0, 0, auric); bR.mano.add(auric); auric.position.set(0, -0.06, 0.03); auric.visible = false;
  root.traverse(o => { if (o.isMesh) o.matrixAutoUpdate = true; });
  // ---------- animación ----------
  let gesto = 'idle', tG = 0, tel = false, habla = false, parpT = 2, ph = Math.random() * 9;
  const lerp = (a, b, k) => a + (b - a) * k;
  function pose(b, hz, hx, cx, s = 1) { b.hombro.rotation.z = lerp(b.hombro.rotation.z, hz, 0.2); b.hombro.rotation.x = lerp(b.hombro.rotation.x, hx, 0.2); b.codo.rotation.x = lerp(b.codo.rotation.x, cx, 0.2); }
  function update(dt) { ph += dt; tG += dt; const t = ph;
    torso.position.y = 0.95 + Math.sin(t * 1.6) * 0.004; caderas.rotation.y = 0; torso.rotation.y = Math.sin(t * 0.4) * 0.04;
    cab.rotation.y = Math.sin(t * 0.37) * 0.12 + (habla ? Math.sin(t * 2.3) * 0.06 : 0); cab.rotation.x = Math.sin(t * 0.5) * 0.03 + (habla ? Math.sin(t * 4.1) * 0.035 : 0); cab.rotation.z = Math.sin(t * 0.29) * 0.03;
    // boca al hablar
    const a = habla ? Math.max(0, Math.sin(t * 13) * 0.5 + Math.sin(t * 7.3) * 0.5) : 0;
    interior.scale.y = 0.2 + a * 0.9; lab2.position.y = -0.008 - a * 0.012; mand.position.y = 0.07 - a * 0.006; menton.position.y = 0.015 - a * 0.01; dientes.visible = a > 0.15 || !habla;
    // parpadeo
    parpT -= dt; const pb = parpT < 0.12 ? 1 : 0; if (parpT < 0) parpT = 2 + Math.random() * 3; parp.forEach(p => p.scale.y = pb ? 0.75 : 0.08);
    cejas.forEach((c, i) => c.position.y = 0.152 + (habla ? Math.max(0, Math.sin(t * 3.1 + i)) * 0.006 : 0));
    // brazos
    bR.codo.rotation.z = lerp(bR.codo.rotation.z, tel ? -0.4 : 0, 0.2); if (tel) { pose(bR, 0.38, -2.1, -2.4); pose(bL, 0.15, 0, 0); cab.rotation.z += 0.12; }
    else if (gesto == 'aplaude') { const c = Math.abs(Math.sin(tG * 9)); pose(bL, 0.5 - c * 0.25, -1.1, -0.9); pose(bR, -0.5 + c * 0.25, -1.1, -0.9); if (tG > 2.2) gesto = 'idle'; }
    else if (gesto == 'senala') { pose(bR, -0.3, -1.4, -0.2); pose(bL, 0.15, -0.3, -0.5); if (tG > 1.8) gesto = 'idle'; }
    else if (habla) { pose(bL, 0.25 + Math.sin(t * 2.1) * 0.15, -0.7 + Math.sin(t * 1.7) * 0.25, -0.9 + Math.sin(t * 2.6) * 0.3); pose(bR, -0.25 - Math.sin(t * 1.9 + 1) * 0.15, -0.6 + Math.sin(t * 1.5 + 2) * 0.25, -1.0 + Math.sin(t * 2.2) * 0.3); }
    else { pose(bL, 0.12, -0.25, -0.35); pose(bR, -0.12, -0.25, -0.35); }
    auric.visible = tel; }
  return { root, cabeza: cab, update, setHabla: h => { habla = h; }, telefono: on => { tel = on; }, gesto: g => { gesto = g; tG = 0; } };
}
