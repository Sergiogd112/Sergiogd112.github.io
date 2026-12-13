/* Solar board: 3D view of the two candidate single-board units (C1, B1), from the CAD models of the design study
   (solar-board repo, hardware/v3_common/cad/model_v3_common.py; glTF in metres, x east, y up, -z north).
   Needs three.js r128 and its GLTFLoader. mount(stage, opts) returns a controller:
     show('c1'|'b1') loads that model on first use; select(group) highlights a group of parts; reset() resets the view.
   The unit is fixed and tilted at the site latitude, so its board faces the celestial equator. The Sun runs along its
   equinox path and crosses the 2.8 GHz array's narrow east-west beam around local noon. Rendering pauses off screen. */
(function () {
  'use strict';
  const D2R = Math.PI / 180;
  // F10.7 (2.8 GHz) array half-power beamwidths from the full-board FDTD runs (results/common_sub/*_28.json)
  const BEAM = { c1: { ew: 16, ns: 68 }, b1: { ew: 16, ns: 98 } };
  const GROUPS = {
    f107: /^(f107_patches|wilkinson_arms)$/,
    f30: /^f30_patches$/,
    mon: /^monitor_patch$/,
    gnss: /^gnss_patch$/,
    fe: /^([AB]_|J\d|INJ_|U2\d|injection_|rf_lines|feed_vias)/,
    sdr: /^(sdr_|poe_splitter|pico|coax_|cat6_inside|cat6_patch|usbc_5v|usb_otg_cable|harness_)/,
    box: /^(enclosure|radome_lid|cable_gland|vent|desiccant_breather|board_standoffs|pole_60mm|mount_arms|u_bolt_clamps|strut_channels|cat6_poe_cable)$/,
  };

  function mount(stage, opts) {
    const THREE = window.THREE;
    const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
    const css = getComputedStyle(stage);
    const ink = css.getPropertyValue('--ink').trim() || '#f5f3ef';
    const red = new THREE.Color(css.getPropertyValue('--red').trim() || '#ff5a3c');

    let renderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { return null; }
    if (!renderer.getContext()) return null;
    renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1));
    renderer.outputEncoding = THREE.sRGBEncoding;
    const cv = renderer.domElement;
    cv.className = 'sb3dc';
    stage.appendChild(cv);
    const clock = document.createElement('p');
    clock.className = 'sbclk';
    clock.setAttribute('aria-hidden', 'true');
    stage.appendChild(clock);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.01, 50);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x2a2420, 0.75));
    const key = new THREE.DirectionalLight(0xfff1dc, 0.9);
    scene.add(key, key.target);
    const fill = new THREE.DirectionalLight(0xffffff, 0.35);
    fill.position.set(-2, 1.5, -1.5);
    scene.add(fill);

    const glowTex = (() => {
      const c = document.createElement('canvas'); c.width = c.height = 128;
      const g = c.getContext('2d'), gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
      gr.addColorStop(0, 'rgba(255,244,222,1)'); gr.addColorStop(0.22, 'rgba(255,226,180,.55)'); gr.addColorStop(1, 'rgba(255,200,140,0)');
      g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
      return new THREE.CanvasTexture(c);
    })();
    const sun = new THREE.Group();
    const sunCore = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), new THREE.MeshBasicMaterial({ color: 0xfff3dc }));
    const sunGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, transparent: true, depthWrite: false }));
    sun.add(sunCore, sunGlow);
    scene.add(sun);

    const models = {}, loader = new THREE.GLTFLoader();
    let M = null, cur = null, sel = null, st = 0.5, theta = 0, phi = 0, dist = 1, home = null;
    let visible = true, raf = 0, last = 0, lastMin = -1;
    const target = new THREE.Vector3();

    function build(v, gltf) {
      const root = gltf.scene, meshes = [];
      root.traverse(o => {
        if (!o.isMesh) return;
        o.material = o.material.clone();
        const m = o.material;
        m.userData.base = { color: m.color.clone(), opacity: m.opacity, transparent: m.transparent, depthWrite: m.depthWrite };
        let g = null;
        for (let p = o; p && !g; p = p.parent) for (const [k, re] of Object.entries(GROUPS)) if (p.name && re.test(p.name)) { g = k; break; }
        meshes.push({ o, g });
      });
      scene.add(root);
      root.updateMatrixWorld(true);
      // frame axes from the unit node: column 0 east, column 1 board normal
      const unit = root.getObjectByName('unit') || root, e = unit.matrixWorld.elements;
      const E = new THREE.Vector3(e[0], e[1], e[2]).normalize(), N = new THREE.Vector3(e[4], e[5], e[6]).normalize();
      const NS = new THREE.Vector3().crossVectors(N, E).normalize();
      const lam = root.getObjectByName('laminate') || root;
      const C = new THREE.Box3().setFromObject(lam).getCenter(new THREE.Vector3());
      const box = new THREE.Box3().setFromObject(root);
      const ubox = new THREE.Box3().setFromObject(unit), usize = ubox.getSize(new THREE.Vector3());
      const R = Math.max(usize.x, usize.y, usize.z) * 1.05;
      // the equinox path of the Sun: a great circle through the board normal (hour angle H, west positive)
      const sunAt = H => C.clone().add(N.clone().multiplyScalar(Math.cos(H)).add(E.clone().multiplyScalar(-Math.sin(H))).multiplyScalar(R));
      const pts = [];
      for (let i = 0; i <= 96; i++) pts.push(sunAt((-90 + 180 * i / 96) * D2R));
      const path = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineDashedMaterial({ color: ink, transparent: true, opacity: 0.3, dashSize: R * 0.025, gapSize: R * 0.025 }));
      path.computeLineDistances();
      scene.add(path);
      // the F10.7 beam: a translucent wedge along the board normal, half-power widths east-west and north-south
      const b = BEAM[v], L = R * 0.7, tx = Math.tan(b.ew / 2 * D2R), ty = Math.tan(b.ns / 2 * D2R);
      const corner = (sx, sy) => C.clone().add(N.clone().add(E.clone().multiplyScalar(sx * tx)).add(NS.clone().multiplyScalar(sy * ty)).normalize().multiplyScalar(L));
      const cs = [corner(-1, -1), corner(1, -1), corner(1, 1), corner(-1, 1)], vtx = [];
      for (let i = 0; i < 4; i++) { const a = cs[i], c2 = cs[(i + 1) % 4]; vtx.push(C.x, C.y, C.z, a.x, a.y, a.z, c2.x, c2.y, c2.z); }
      vtx.push(cs[0].x, cs[0].y, cs[0].z, cs[1].x, cs[1].y, cs[1].z, cs[2].x, cs[2].y, cs[2].z, cs[0].x, cs[0].y, cs[0].z, cs[2].x, cs[2].y, cs[2].z, cs[3].x, cs[3].y, cs[3].z);
      const bg = new THREE.BufferGeometry();
      bg.setAttribute('position', new THREE.Float32BufferAttribute(vtx, 3));
      const beamMat = new THREE.MeshBasicMaterial({ color: red, transparent: true, opacity: 0.07, side: THREE.DoubleSide, depthWrite: false });
      const beam = new THREE.Mesh(bg, beamMat);
      const edgeMat = new THREE.LineBasicMaterial({ color: red, transparent: true, opacity: 0.3 });
      beam.add(new THREE.LineSegments(new THREE.EdgesGeometry(bg), edgeMat));
      scene.add(beam);
      // frame the unit, its beam and the middle of the Sun's day; the pole runs out of the bottom of the frame
      const fb = ubox.clone().expandByPoint(sunAt(0)).expandByPoint(sunAt(-40 * D2R)).expandByPoint(sunAt(40 * D2R));
      const fc = fb.getCenter(new THREE.Vector3()), fr = fb.getSize(new THREE.Vector3()).length() / 2;
      return { v, root, meshes, sunAt, path, beam, beamMat, edgeMat, R, C, fc, fr, half: b.ew / 2 };
    }

    function setVisible(m, on) { [m.root, m.path, m.beam].forEach(o => { o.visible = on; }); }

    function size() {
      const w = stage.clientWidth, h = stage.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      if (M) frameDist();
    }
    function frameDist() {
      const t = Math.tan(camera.fov / 2 * D2R);
      dist = M.fr / Math.min(t, t * camera.aspect) * 0.8;
    }
    function place() {
      const t = theta * D2R, p = phi * D2R;
      camera.position.set(target.x + dist * Math.sin(t) * Math.cos(p), target.y + dist * Math.sin(p), target.z + dist * Math.cos(t) * Math.cos(p));
      camera.lookAt(target);
    }
    const fmt = H => { const m = Math.round((12 + H / 15) * 60); return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };
    function aim() {
      if (!M) return;
      const H = (-90 + 180 * st);                       // hour angle, degrees
      const p = M.sunAt(H * D2R);
      sun.position.copy(p);
      const s = M.R * 0.045;
      sunCore.scale.setScalar(s);
      sunGlow.scale.setScalar(s * 7);
      key.position.copy(p);
      key.target.position.copy(M.C);
      const inBeam = Math.abs(H) <= M.half;
      M.beamMat.opacity = inBeam ? 0.2 : 0.07;
      M.edgeMat.opacity = inBeam ? 0.65 : 0.3;
      const min = Math.round(H * 4);
      if (min !== lastMin) { lastMin = min; clock.textContent = 'Local solar time ' + fmt(H) + (inBeam ? ' · Sun in the 2.8 GHz beam' : ''); clock.classList.toggle('on', inBeam); }
    }
    function draw() { place(); renderer.render(scene, camera); }
    function frame(ts) {
      raf = 0;
      const dt = last ? Math.min(0.1, (ts - last) / 1000) : 0;
      last = ts;
      if (!reduce()) st = (st + dt / 48) % 1;            // 06:00 to 18:00 every 48 s
      aim();
      draw();
      if (visible && !document.hidden && !reduce()) raf = requestAnimationFrame(frame);
      else last = 0;
    }
    const kick = () => { if (!raf && visible && !document.hidden) raf = requestAnimationFrame(frame); };
    const redraw = () => { if (!raf) { aim(); draw(); } };

    function apply() {
      if (!M) return;
      for (const { o, g } of M.meshes) {
        const m = o.material, b = m.userData.base, on = sel && g === sel;
        if (!sel) { m.color.copy(b.color); m.opacity = b.opacity; m.transparent = b.transparent; m.depthWrite = b.depthWrite; m.emissive && m.emissive.set(0); }
        else if (on) { m.color.copy(b.color).lerp(red, 0.65); m.opacity = Math.max(b.opacity, 0.9); m.transparent = m.opacity < 1; m.depthWrite = true; m.emissive && m.emissive.copy(red).multiplyScalar(0.35); }
        else { m.color.copy(b.color); m.transparent = true; m.opacity = Math.min(b.opacity, 0.12); m.depthWrite = false; m.emissive && m.emissive.set(0); }
        m.needsUpdate = true;
      }
      redraw();
    }

    function show(v) {
      cur = v;
      const ready = models[v] ? Promise.resolve(models[v]) : new Promise((ok, no) => {
        loader.load(opts.models[v], g => { models[v] = build(v, g); ok(models[v]); }, undefined, no);
      });
      return ready.then(m => {
        if (cur !== v) return;
        Object.values(models).forEach(x => setVisible(x, x === m));
        const first = !M;
        M = m;
        target.copy(m.fc);
        if (first) { theta = 38; phi = 16; home = [theta, phi]; }
        frameDist();
        apply();
        aim();
        draw();
        kick();
      });
    }

    // drag and arrow keys turn the view around the unit
    let drag = null;
    cv.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, t: theta, p: phi }; cv.setPointerCapture(e.pointerId); });
    cv.addEventListener('pointermove', e => {
      if (!drag) return;
      theta = drag.t - (e.clientX - drag.x) * 0.4;
      phi = Math.max(-10, Math.min(75, drag.p + (e.clientY - drag.y) * 0.3));
      redraw();
    });
    const end = () => { drag = null; };
    cv.addEventListener('pointerup', end);
    cv.addEventListener('pointercancel', end);
    cv.addEventListener('keydown', e => {
      const k = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, 6], ArrowDown: [0, -6] }[e.key];
      if (!k) return;
      e.preventDefault();
      theta += k[0];
      phi = Math.max(-10, Math.min(75, phi + k[1]));
      redraw();
    });

    const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) kick(); }, { rootMargin: '100px' });
    io.observe(stage);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) kick(); });
    new ResizeObserver(() => { size(); redraw(); }).observe(stage);
    matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', () => { if (reduce()) st = 0.5; kick(); redraw(); });
    size();

    return {
      canvas: cv,
      show,
      select(g) { sel = g && GROUPS[g] ? g : null; apply(); },
      reset() { if (home) { [theta, phi] = home; redraw(); } },
    };
  }

  window.SolarBoard3D = { mount };
})();
